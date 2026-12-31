'use strict';
/* ================= CENTRAL DE ESTUDOS =================
   Resumo, flashcards e questões por assunto. O conteúdo fica em arquivos próprios (central/<id>.js), carregados só ao abrir.
   Usa as funções do index.html (S, save, render, esc, toast…) e guarda o progresso em S.central[<id do assunto>]:
     q: { idQuestao: { ok, n, e, t, d: dificuldade, g: { pegadinha: vezes } } }   c: { idCard: { i (intervalo em dias), d (próxima revisão), n, t, m: 1 = criado pela pessoa, x: 1 = removido } }   j: { idJogo: { ok (de primeira), n, t } } */
const CENTRAL_DB = {};
const CE = { pn: '', ia: {}, mat: '', nv: null, nvFim: null, nvErro: '', sm: null, sub: [], top: '', aba: 'resumo', erro: '', ses: null, jg: null, rl: null, filtro: 'todas' };
const CE_BANCAS = ['Cebraspe', 'FGV', 'FCC'];
const CE_LOTE_C = 20, CE_TETO_MS = 5 * 60000; /* pausa longa numa questão não vira hora de estudo */

function centralAdd(o) { CENTRAL_DB[o.id] = o; }
function ceMeta(id) { for (const m of CENTRAL_INDICE) { const t = m.topicos.find(x => x.id === id); if (t) return Object.assign({ materia: m.nome }, t); } return null; }
function ceProg(id) { const b = S.central || (S.central = {}); const p = b[id] || (b[id] = {}); if (!p.q) p.q = {}; if (!p.c) p.c = {}; if (!p.j) p.j = {}; return p; }
/* flashcards só existem quando a pessoa cria (botão na questão). Ficam de fora os removidos e os que uma versão antiga criava sozinha ao errar */
function ceVer(id) { const p = (S.central || {})[id] || {}, c = {}; Object.keys(p.c || {}).forEach(k => { const v = p.c[k]; if (!v.x && (v.m || v.n)) c[k] = v; }); return { q: p.q || {}, c, j: p.j || {} }; }

/* ----- banca: manual ou a do Pós-edital ----- */
function ceBancaNorm(s) { s = semAcento(s); return /cebraspe|cespe/.test(s) ? 'Cebraspe' : /\bfgv\b|getulio/.test(s) ? 'FGV' : /\bfcc\b|carlos chagas/.test(s) ? 'FCC' : /vunesp/.test(s) ? 'Vunesp' : ''; }
function ceEditalOn() { return S.fase === 'pos' || !!S.pos.preparando; }
function ceCfg() { return ((S.central || {}).cfg || {}).banca || 'auto'; }
function ceBanca() { const c = ceCfg(); if (c !== 'auto') return c; return (ceEditalOn() && S.pos.edital.banca) || 'todas'; }
function ceSetBanca(v) { if (!S.central) S.central = {}; S.central.cfg = Object.assign({}, S.central.cfg, { banca: v }); CE.ses = null; save(); render(); }
/* questões da banca; se ela ainda não tem questões, usa as de mesmo formato da prova */
function ceQuestoes(db) {
  const b = ceBanca(); if (b === 'todas') return { l: db.questoes, aviso: '' };
  const l = db.questoes.filter(q => q.b === b); if (l.length) return { l, aviso: '' };
  const tipo = S.pos.edital.tipoProva === 'CE' ? 'CE' : 'ME';
  return { l: db.questoes.filter(q => q.tipo === tipo), aviso: `Ainda não há questões no estilo ${b === 'Outra' ? 'da sua banca' : b}. Mostrando as de ${tipo === 'CE' ? 'Certo/Errado' : 'múltipla escolha'}, o formato da sua prova.` };
}
/* questões da banca, já recortadas pelos subtópicos escolhidos (nenhum escolhido = todos) */
function ceLista(db) { const x = ceQuestoes(db); return CE.sub.length ? { l: x.l.filter(q => CE.sub.includes(q.s)), aviso: x.aviso } : x; }
function ceSub(k) { CE.sub = !k ? [] : CE.sub.includes(k) ? CE.sub.filter(x => x !== k) : CE.sub.concat(k); simRenderKeepScroll(); }
function ceVencidos(id) { const h = todayISO(), c = ceVer(id).c; return Object.keys(c).filter(k => c[k].d <= h).length; }
function ceHoje() { let n = 0; CENTRAL_INDICE.forEach(m => m.topicos.forEach(t => { n += ceVencidos(t.id); })); return n; }

/* ----- pegadinhas: como o item errado foi montado. Na questão, pg = uma letra (item errado de Certo/Errado) ou uma letra por alternativa ('-' = correta) ----- */
const CE_PEG = {
  t: ['Trocou um termo', 'Uma expressão da lei virou outra parecida.'],
  i: ['Inverteu a regra', 'O item diz o contrário da lei ou da jurisprudência.'],
  c: ['Confundiu institutos', 'Usou a regra ou a finalidade de outro instituto.'],
  x: ['Errou o alcance', 'Ampliou ou restringiu a regra além do que ela diz.'],
  r: ['Criou regra que não existe', 'Acrescentou um requisito que a norma não traz.'],
  k: ['Usou a conta errada', 'O resultado vem de uma fórmula ou de uma etapa trocada.'],
  m: ['Misturou verdade com erro', 'Uma parte é verdadeira, mas a conclusão não.']
};
function cePeg(q, resp) { return !q.pg ? '' : q.tipo === 'CE' ? q.pg : resp === q.gab ? '' : q.pg[resp]; }
/* em quais pegadinhas a pessoa já caiu, somando todas as tentativas */
function cePegTot(id) { const t = {}; Object.values(ceVer(id).q).forEach(a => Object.entries(a.g || {}).forEach(([k, n]) => { if (CE_PEG[k]) t[k] = (t[k] || 0) + n; })); return Object.entries(t).sort((a, b) => b[1] - a[1]); }
/* ----- fonte oficial: texto literal entre aspas; resumo nosso, sem aspas ----- */
function ceFonte(db, k) { const f = db.fonte[k]; return `<div class="ce-ft"><p>${f.p ? f.t : `“${f.t}”`}</p><small>${f.p ? 'Resumo nosso · ' : ''}<a href="${esc(f.u)}" target="_blank" rel="noopener">${esc(f.r)} ↗</a></small></div>`; }
function ceFontes(db, l) { return !l ? '' : `<div class="ce-fts"><b>📜 Fonte</b>${ceFonte(db, l[0])}${l.length > 1 ? `<details><summary>Ver mais ${l.length - 1}</summary>${l.slice(1).map(k => ceFonte(db, k)).join('')}</details>` : ''}<small class="mu">Conferido em ${fmtDate(db.conferido)}</small></div>`; }

/* ----- navegação ----- */
function ceAbrir(id, aba) {
  if (id) CE.mat = (ceMatDe(id) || {}).id || ''; CE.nv = CE.sm = null; CE.pn = ''; CE.sub = []; CE.top = id; CE.aba = aba || 'resumo'; CE.ses = null; CE.jg = CE.rl = null; CE.erro = '';
  const t = ceMeta(id);
  if (id && !CENTRAL_DB[id] && t && t.v) {
    const s = document.createElement('script'); s.src = `central/${id}.js?v=${t.v}`;
    s.onload = () => { if (!CENTRAL_DB[id]) CE.erro = id; if (UI.page === 'central') render(); };
    s.onerror = () => { s.remove(); CE.erro = id; if (UI.page === 'central') render(); };
    document.head.appendChild(s);
  }
  render(); window.scrollTo(0, 0);
}
function ceSair(fn) {
  if (CE.ses && CE.ses.feitas) confirmar('A sessão em andamento ainda não foi lançada no Diário. Suas respostas já estão salvas.<br><br>Deseja sair sem lançar?', () => { CE.ses = null; fn(); }, 'Sair sem lançar', 'Sair da sessão?');
  else { CE.ses = null; fn(); }
}
function ceVoltar() { ceSair(() => ceAbrir('')); }
function ceAba(a) { if (a === CE.aba) return; ceSair(() => { CE.aba = a; CE.jg = CE.rl = null; render(); }); }
function ceFiltro(f) { CE.filtro = f; render(); }

/* ----- sessões ----- */
function ceIniciar(tipo) {
  const db = CENTRAL_DB[CE.top], p = ceVer(CE.top); let ids, ant = [];
  if (tipo === 'q') {
    let l = ceLista(db).l; const st = q => p.q[q.id], nv = ceNivel(ceMatDe(CE.top).id), ds = q => Math.abs((q.d || 2) - nv);
    if (CE.filtro === 'novas') l = l.filter(q => !st(q)); else if (CE.filtro === 'erradas') l = l.filter(q => st(q) && !st(q).ok);
    /* em "Todas", quem parou no meio continua só com as que faltam; com tudo respondido, recomeça */
    const falta = l.filter(q => !st(q)); if (CE.filtro === 'todas' && falta.length && falta.length < l.length) { ant = l.filter(st).map(q => !!st(q).ok); l = falta; }
    const pr = q => !st(q) ? 0 : !st(q).ok ? 1 : 2; /* novas, depois erradas, depois as mais antigas; em cada grupo, primeiro as do nível da pessoa */
    ids = l.slice().sort((a, b) => pr(a) - pr(b) || ds(a) - ds(b) || ((st(a) || {}).t || 0) - ((st(b) || {}).t || 0)).map(q => q.id);
  } else {
    const h = todayISO();
    ids = db.cards.filter(c => p.c[c.id] && p.c[c.id].d <= h).slice(0, CE_LOTE_C).map(c => c.id);
  }
  if (!ids.length) { toast('Nada a estudar com esse filtro agora.'); return; }
  CE.ses = { tipo, ids, ant, i: 0, resp: null, sel: null, res: {}, virou: false, ok: 0, feitas: 0, ms: 0, t0: Date.now(), banca: ceBanca() };
  render(); window.scrollTo(0, 0);
}
function ceTempo() { const s = CE.ses, n = Date.now(); s.ms += Math.min(n - s.t0, CE_TETO_MS); s.t0 = n; }
/* guarda a resposta no histórico do assunto; vale para a sessão comum e para o simulado geral */
function ceGrava(top, q, r) {
  const ok = r === q.gab, p = ceProg(top), a = p.q[q.id] || { n: 0, e: 0 }, g = Object.assign({}, a.g), pg = ok ? '' : cePeg(q, r), fc = ceVer(top).c[q.k];
  p.q[q.id] = { ok: ok ? 1 : 0, n: a.n + 1, e: a.e + (ok ? 0 : 1), t: Date.now(), d: q.d || 2 }; if (pg) g[pg] = (g[pg] || 0) + 1; if (Object.keys(g).length) p.q[q.id].g = g;
  if (!ok && fc) p.c[q.k] = Object.assign({}, fc, { i: 0, d: todayISO(), t: Date.now() }); /* errou e já tinha criado o flashcard: ele volta hoje */
  return ok;
}
function ceResponder(r) {
  const s = CE.ses; if (!s || s.resp !== null) return;
  const q = CENTRAL_DB[CE.top].questoes.find(x => x.id === s.ids[s.i]), ok = ceGrava(CE.top, q, r);
  ceTempo(); s.resp = r; s.res[s.i] = ok; s.feitas++; if (ok) s.ok++;
  save(); simRenderKeepScroll();
}
/* marcar não corrige: dá para trocar até confirmar */
function ceMarcar(v) { const s = CE.ses; if (!s || s.resp !== null) return; s.sel = v; simRenderKeepScroll(); }
function ceConfirmar() { const s = CE.ses; if (s && s.sel !== null) ceResponder(s.sel); }
/* cria ou remove o flashcard do ponto; questões do mesmo ponto usam o mesmo card */
function ceFlash(k, t) {
  const top = t || CE.top, c = ceProg(top).c, tem = ceVer(top).c[k];
  c[k] = tem ? { x: 1, t: Date.now() } : { i: 0, d: todayISO(), n: 0, m: 1, t: Date.now() };
  save(); simRenderKeepScroll();
  if (tem) toast('Flashcard removido.', 'Desfazer', () => { ceProg(top).c[k] = Object.assign({}, tem, { m: 1, t: Date.now() }); save(); simRenderKeepScroll(); });
  else toast('🃏 Flashcard criado! Ele já está na aba Flashcards.');
}
function ceVirar() { if (CE.ses) { CE.ses.virou = true; simRenderKeepScroll(); } }
/* intervalo em dias: 0 = repete na mesma sessão */
function ceIntervalo(ant, nota) { return nota === 0 ? 0 : nota === 1 ? Math.max(1, Math.round(ant * 1.2)) : nota === 2 ? (ant < 1 ? 1 : ant < 3 ? 3 : Math.round(ant * 2.5)) : (ant < 1 ? 4 : Math.round(ant * 3.5)); }
function ceNota(n) {
  const s = CE.ses; if (!s || !s.virou) return;
  const id = s.ids[s.i], p = ceProg(CE.top), a = p.c[id] || { i: 0, n: 0 }, i = Math.min(365, ceIntervalo(a.i, n));
  ceTempo(); s.feitas++; if (n > 0) s.ok++; else s.ids.push(id);
  p.c[id] = { i, d: addDaysISO(todayISO(), i), n: a.n + 1, m: 1, t: Date.now() };
  save(); ceProx();
}
function ceProx() { const s = CE.ses; s.i++; s.resp = null; s.sel = null; s.virou = false; s.t0 = Date.now(); render(); window.scrollTo(0, 0); }
function ceEncerrar() { const s = CE.ses; if (!s) return; if (!s.feitas) { CE.ses = null; render(); return; } s.i = s.ids.length; render(); window.scrollTo(0, 0); }
function ceLancar() {
  const s = CE.ses, t = ceMeta(CE.top); if (!s || !s.feitas) return;
  const crono = DR.t.run, min = crono ? 0 : Math.max(.1, Math.round(s.ms / 6000) / 10), quest = s.tipo === 'q', materia = canonMateria(t.materia);
  ensureMateria(materia);
  /* 'Anki' é só o código interno do tipo Flashcards no Diário (registros antigos); na tela aparece "Flashcards" */
  S.diario.push({ materia, aula: '', assunto: t.titulo, forma: quest ? 'Avulso' : 'Anki', pi: '', pf: '', vi: '', vf: '', vmin: '', data: todayISO(), min, q: quest ? s.feitas : '', a: quest ? s.ok : '', obs: 'Central de Estudos' + (quest ? ' · ' + (s.banca === 'todas' ? 'todas as bancas' : s.banca) : ` · ${s.feitas} revis${s.feitas === 1 ? 'ão' : 'ões'} de flashcards`), taskId: null, fim: false, ts: Date.now(), id: uid() });
  syncStatus(); CE.ses = null; save(); render();
  toast(crono ? '✅ Lançado no Diário sem tempo: o cronômetro já está contando estes minutos.' : `✅ Lançado no Diário: ${fmt(min, 1)} min de ${materia}.`);
}

/* ----- telas ----- */
function ceBancaSel() {
  const c = ceCfg(), ed = ceEditalOn() && S.pos.edital.banca, op = [['auto', ed ? `Do meu edital (${ed})` : 'Do meu edital'], ['todas', 'Todas as bancas']].concat(CE_BANCAS.map(b => [b, b]));
  return `<label class="ce-banca">🎯 Banca <select class="cell" onchange="ceSetBanca(this.value)">${op.map(([v, l]) => `<option value="${v}"${v === c ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`;
}
function ceBancaDica() { return ceCfg() === 'auto' && !(ceEditalOn() && S.pos.edital.banca) ? '<p class="hint">Sem banca definida no Pós-edital: mostrando todas. Você pode escolher uma acima ou informar a banca em Pós-edital › 1. Edital.</p>' : ''; }
function pageCentral() {
  if (CE.nv) return ceNivTela();
  if (CE.pn) return cePainel();
  const t = CE.top && ceMeta(CE.top), mt = ceMat(CE.mat); if (!t) return mt ? ceMateria(mt) : ceHub();
  const db = CENTRAL_DB[CE.top], topo = `<button type="button" class="btn-sec btn-sm" style="margin-bottom:10px" onclick="ceVoltar()">← ${esc(t.materia)}</button>`;
  if (!db) return `<div class="container">${topo}<div class="empty">${CE.erro ? `Não foi possível carregar este conteúdo. Verifique a internet.<br><br><button class="btn-primary" onclick="ceAbrir('${CE.top}')">Tentar de novo</button>` : 'Carregando conteúdo…'}</div></div>`;
  const abas = [['resumo', '📖 Resumo'], ['questoes', '📝 Questões'], ['cards', '🃏 Flashcards'], ['jogos', '⚡ Relâmpago']];
  const corpo = CE.ses ? ceSessao(db, t) : { resumo: ceResumo, cards: ceCards, jogos: ceJogos, questoes: ceQPainel }[CE.aba](db);
  return `<div class="container">${topo}${head(esc(t.titulo), esc(t.materia) + ' · conteúdo revisado em ' + fmtDate(db.revisado), ceBancaSel())}${CE.ses ? '' : ceNivelBar(mt.id, db)}
  <div class="ds-toolbar"><div class="ds-tabs">${abas.map(([k, l]) => `<button class="${k === CE.aba ? 'on' : ''}" onclick="ceAba('${k}')">${l}</button>`).join('')}</div></div>${corpo}</div>`;
}
/* ----- níveis: mudam a ordem das questões e a forma do resumo, sem esconder conteúdo. Guardados por matéria em S.central['niv-<id>'].j.nivel ----- */
/* ícone, nome, para quem é, o que muda no resumo, o que muda nas questões */
const CE_NIVEIS = [null,
  ['🌱', 'Iniciante', 'Para quem está vendo o assunto pela primeira vez.', 'cada bloco começa com uma explicação em palavras simples.', 'as fáceis vêm primeiro.'],
  ['📘', 'Intermediário', 'Para quem já estudou o assunto e quer fixar.', 'vai direto ao ponto e mostra o que mais derruba na prova.', 'as médias vêm primeiro.'],
  ['🎯', 'Experiente', 'Para quem já domina a base e está treinando para a prova.', 'traz o que mais derruba na prova e a lei seca aberta.', 'as difíceis vêm primeiro.']];
function ceNivelTxt(v) { return `<b>${CE_NIVEIS[v][2]}</b> Resumo: ${CE_NIVEIS[v][3]} Fixar agora e questões: ${CE_NIVEIS[v][4]}`; }
const CE_DIF = ['', 'Fácil', 'Média', 'Difícil'];
/* resultado do nivelamento por assunto (r): 0 errou médio e fácil · 1 só acertou o fácil · 2 acertou o médio · 3 acertou médio e difícil */
const CE_RES = [['Estudar do começo', 'bad'], ['Reforçar', 'warn'], ['Vai bem', 'hi'], ['Ponto forte', 'ok']];
function ceMat(id) { return CENTRAL_INDICE.find(m => m.id === id) || null; }
function ceMatDe(top) { return CENTRAL_INDICE.find(m => m.topicos.some(t => t.id === top)) || null; }
function ceNivel(m) { return (ceVer('niv-' + m).j.nivel || {}).v || 2; }
function ceSetNivel(m, v) { const a = ceVer('niv-' + m).j.nivel; if (a && a.v === +v) return; ceProg('niv-' + m).j.nivel = { v: +v, t: Date.now() }; save(); if (CE.jg) ceJogar(CE.jg.i); else simRenderKeepScroll(); }
/* ----- subir de nível: vale o desempenho nas últimas CE_SOBE.n questões do nível, em pelo menos CE_SOBE.a assuntos, contando só o que foi respondido depois de entrar no nível.
   Questão mais difícil que o nível: acertar conta, errar não atrapalha. Nunca desce sozinho e só sobe com o toque da pessoa. ----- */
const CE_SOBE = { n: 20, min: 16, a: 3 };
function ceSobe(id) {
  const m = ceMat(id), nv = ceNivel(id), t0 = (ceVer('niv-' + id).j.nivel || {}).t || 0, pr = m.topicos.filter(t => t.v);
  const l = pr.flatMap(t => Object.values(ceVer(t.id).q).filter(a => a.t > t0 && ((a.d || 2) === nv || ((a.d || 2) > nv && a.ok))).map(a => ({ ok: a.ok, t: a.t, a: t.id }))).sort((x, y) => y.t - x.t).slice(0, CE_SOBE.n);
  const r = { nv, n: l.length, ok: l.filter(x => x.ok).length, as: new Set(l.map(x => x.a)).size, prontos: pr.length };
  r.pode = nv < 3 && r.n >= CE_SOBE.n && r.ok >= CE_SOBE.min && r.as >= CE_SOBE.a; return r;
}
function ceSubir(id) { const s = ceSobe(id); if (!s.pode) return; ceSetNivel(id, s.nv + 1); toast(`🎉 Você subiu para o nível ${CE_NIVEIS[s.nv + 1][1]}.`); }
function ceSobeCard(id) {
  const s = ceSobe(id); if (s.nv === 3) return '<p class="ce-sb">🏆 Você está no nível mais alto. Continue treinando para manter.</p>';
  if (!s.prontos) return '';
  const px = CE_NIVEIS[s.nv + 1][1];
  if (s.pode) return `<div class="ce-sb ok"><p>🎉 <b>Você está pronto para o nível ${px}.</b> Acertou ${s.ok} das últimas ${s.n} questões do seu nível.</p><button type="button" class="btn-primary" onclick="ceSubir('${id}')">Subir para ${px} →</button></div>`;
  return `<div class="ce-sb"><p><b>Para subir ao ${px}:</b> acerte ${CE_SOBE.min} das últimas ${CE_SOBE.n} questões do seu nível, em pelo menos ${CE_SOBE.a} assuntos.</p><div class="sim-prog"><div style="width:${Math.min(100, Math.round(s.ok / CE_SOBE.min * 100))}%"></div></div><small class="mu">Respondidas: <b>${s.n}/${CE_SOBE.n}</b> · Acertos: <b>${s.ok}</b> · Assuntos: <b>${s.as}/${CE_SOBE.a}</b>${s.prontos < CE_SOBE.a ? ` · Só ${s.prontos === 1 ? '1 assunto está pronto' : s.prontos + ' assuntos estão prontos'}; a subida libera quando houver ${CE_SOBE.a}.` : s.n >= CE_SOBE.n && s.as < CE_SOBE.a ? ` · Suas últimas ${CE_SOBE.n} respostas vieram de ${s.as === 1 ? '1 assunto' : s.as + ' assuntos'}. Responda também questões de outro.` : ''}</small></div>`;
}
function ceNivelBar(m, db) { const n = ceNivel(m); return `<div class="ce-nbar"><div class="ce-nbs" role="group" aria-label="Nível de estudo">${[1, 2, 3].map(v => `<button type="button" class="${v === n ? 'on' : ''}" aria-pressed="${v === n}" onclick="ceSetNivel('${m}',${v})"><span>${CE_NIVEIS[v][0]}</span>${CE_NIVEIS[v][1]}</button>`).join('')}</div><div class="ce-nbx" aria-live="polite">${ceNivelTxt(n, db)}</div></div>`; }

function ceHub() {
  const venc = ceHoje(), meus = new Set(minhasMaterias().map(semAcento)), tem = m => m.topicos.some(t => t.v), mats = CENTRAL_INDICE.slice().sort((a, b) => tem(b) - tem(a) || meus.has(semAcento(b.nome)) - meus.has(semAcento(a.nome)));
  return `<div class="container">${head('📚 Central de Estudos', 'Escolha a matéria, descubra seu nível e estude assunto por assunto.', ceBancaSel())}${ceHubAbas()}${ceBancaDica()}
  ${venc ? `<div class="av-bar"><span>🃏 <b>${venc} flashcard(s) para revisar hoje.</b></span></div>` : ''}
  <div class="sim-grid">${mats.map(m => {
    const pr = m.topicos.filter(t => t.v), nq = pr.reduce((a, t) => a + t.nq, 0), r = pr.reduce((a, t) => a + Object.keys(ceVer(t.id).q).length, 0), v = pr.reduce((a, t) => a + ceVencidos(t.id), 0), fez = ceNivFeito(m);
    return `<div class="sim-hub-card" role="button" tabindex="0" onclick="ceMatAbrir('${m.id}')" onkeydown="if(event.key==='Enter')ceMatAbrir('${m.id}')"><div class="sim-hub-top"><h3 class="sim-hub-title">${m.ico} ${esc(m.nome)}</h3>${v ? `<span class="sim-chip warn">🃏 ${v} hoje</span>` : meus.has(semAcento(m.nome)) ? '<span class="pill b">no seu plano</span>' : ''}</div><p class="sim-hub-sub">${m.topicos.length} assuntos · ${pr.length} ${pr.length === 1 ? 'pronto' : 'prontos'} para estudar</p><div class="sim-prog"><div style="width:${nq ? Math.round(r / nq * 100) : 0}%"></div></div><div class="sim-hub-stats"><span>Questões: <b>${r}/${nq}</b></span><span>Nível: <b>${CE_NIVEIS[ceNivel(m.id)][1]}</b></span></div><small class="mu">${fez ? 'Nivelamento feito em ' + fmtDate(tsISO(fez)) : m.niv ? 'Nivelamento ainda não feito' : 'Nivelamento em preparo'}</small></div>`;
  }).join('')}</div>
  <p class="hint" style="margin-top:18px">Novos assuntos entram aos poucos em todas as matérias.</p></div>`;
}
function tsISO(t) { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function ceMatAbrir(id) { CE.sm = null; CE.pn = ''; CE.mat = id; CE.top = ''; CE.ses = null; CE.nv = null; CE.nvFim = null; if (id && ceMat(id).niv) ceNivCarrega(id); render(); window.scrollTo(0, 0); }
/* página da matéria: nivelamento, nível e assuntos por grupo */
function ceMateria(m) {
  const q = ceVer('niv-' + m.id).q, n = ceNivel(m.id), dd = ceDados(m), gs = [...new Set(m.topicos.map(t => t.g))];
  return `<div class="container"><button type="button" class="btn-sec btn-sm" style="margin-bottom:10px" onclick="ceMatAbrir('')">← Central de Estudos</button>${head(m.ico + ' ' + esc(m.nome), m.niv ? 'Escolha um assunto ou faça o nivelamento para saber por onde começar.' : 'Escolha um assunto para estudar.', ceBancaSel())}
  ${ceComoCard(dd)}${m.niv ? ceNivCard(m) : ''}${m.topicos.some(t => t.v) ? `<div class="av-bar"><span>📝 <b>Simulado completo desta matéria</b>, nos estilos Cebraspe, FGV e FCC.</span><button class="btn-sec btn-sm" onclick="ceSimMenu('${m.id}')">Abrir em Simulados →</button></div>` : ''}
  <div class="card"><h3>Seu nível nesta matéria</h3><p class="mu" style="margin-top:6px">Nenhum nível esconde matéria: muda o jeito de explicar e a ordem das questões. Troque quando quiser.</p><div class="ce-esc ce-escn">${[1, 2, 3].map(v => `<button type="button" class="${v === n ? 'on' : ''}" aria-pressed="${v === n}" onclick="ceSetNivel('${m.id}',${v})"><span>${CE_NIVEIS[v][0]}</span><span><b>${CE_NIVEIS[v][1]}</b><small>${CE_NIVEIS[v][2]}</small><small>📖 ${CE_NIVEIS[v][3]}</small><small>📝 ${CE_NIVEIS[v][4]}</small></span></button>`).join('')}</div>${ceSobeCard(m.id)}</div>
  ${gs.map(g => `<div class="card"><h3>${esc(g)}</h3>${m.topicos.filter(t => t.g === g).map(t => {
    const a = q[t.id], dt = dd.tops.find(x => x.id === t.id), fx = dt && dt.est !== null && dt.alem ? CE_FAIXA[ceFaixa(dt.est)] : a ? CE_RES[a.r] : null, p = t.v && Object.values(ceVer(t.id).q), v = t.v ? ceVencidos(t.id) : 0;
    return `<${t.v ? `button type="button" onclick="ceAbrir('${t.id}')"` : 'div'} class="ce-tp"><span><b>${esc(t.titulo)}</b><small>${esc(t.sub)}</small></span>${v ? `<em class="sim-chip warn">🃏 ${v} hoje</em>` : ''}${fx ? `<em class="sim-chip ${fx[1]}">${fx[0]}</em>` : ''}<i>${t.v ? `${p.length}/${t.nq} questões →` : 'Em preparo'}</i></${t.v ? 'button' : 'div'}>`;
  }).join('')}</div>`).join('')}</div>`;
}

/* ================= NIVELAMENTO =================
   Dois itens por assunto: começa no médio e sobe ou desce conforme a resposta. Cada assunto concluído é salvo na hora, então dá para pausar.
   S.central['niv-<id>']: q[<assunto>] = { r, a: [[item 0-2, acertou], …], t } · j.rodada = { t, ini, fim } */
const CENTRAL_NIV = {};
function nivelAdd(o) { CENTRAL_NIV[o.id] = o; }
function ceNivCarrega(id) {
  if (CENTRAL_NIV[id]) return; CE.nvErro = '';
  const s = document.createElement('script'); s.src = `central/niv-${id}.js?v=${ceMat(id).niv}`;
  s.onload = () => { if (UI.page === 'central') simRenderKeepScroll(); }; s.onerror = () => { s.remove(); CE.nvErro = id; if (UI.page === 'central') simRenderKeepScroll(); };
  document.head.appendChild(s);
}
function ceNivTops(m) { const db = CENTRAL_NIV[m.id]; return db ? m.topicos.filter(t => db.itens[t.id]).map(t => t.id) : []; }
function ceNivFeito(m) { return (ceVer('niv-' + m.id).j.rodada || {}).fim || 0; }
function ceNivFalta(m) { const p = ceVer('niv-' + m.id), r = p.j.rodada; return !r || r.fim ? [] : ceNivTops(m).filter(t => !(p.q[t] && p.q[t].t >= r.ini)); }
function ceNivIniciar(id, novo) {
  const m = ceMat(id), p = ceProg('niv-' + id); let f = novo ? [] : ceNivFalta(m);
  if (!f.length) { f = ceNivTops(m); p.j.rodada = { ini: Date.now(), fim: 0, t: Date.now() }; save(); }
  CE.nvFim = null; CE.nv = { m: id, tops: ceNivTops(m), fila: f, n: 1, a: [], q: 0, ok: 0, ms: 0, t0: Date.now() }; render(); window.scrollTo(0, 0);
}
/* r = 'C', 'E' ou '' (não sei: conta como erro, para o chute não atrapalhar o resultado) */
function ceNivResp(r) {
  const s = CE.nv; if (!s) return; const top = s.fila[0], ok = r === CENTRAL_NIV[s.m].itens[top][s.n][1], ag = Date.now();
  s.ms += Math.min(ag - s.t0, CE_TETO_MS); s.t0 = ag; s.q++; if (ok) s.ok++; s.a.push([s.n, ok ? 1 : 0]);
  if (s.a.length < 2) s.n = ok ? 2 : 0;
  else {
    const p = ceProg('niv-' + s.m), medio = s.a[0][1]; p.q[top] = { r: medio ? (ok ? 3 : 2) : (ok ? 1 : 0), a: s.a, t: ag };
    s.fila.shift(); s.a = []; s.n = 1;
    if (!s.fila.length) { p.j.rodada = { ini: p.j.rodada.ini, fim: ag, t: ag }; CE.nvFim = { m: s.m, q: s.q, ok: s.ok, ms: s.ms }; CE.nv = null; }
    save();
  }
  if (CE.nv) simRenderKeepScroll(); else { render(); window.scrollTo(0, 0); }
}
function ceNivPausar() { const s = CE.nv; CE.nv = null; if (s && s.q > s.a.length) CE.nvFim = { m: s.m, q: s.q, ok: s.ok, ms: s.ms }; render(); window.scrollTo(0, 0); }
function ceNivTela() {
  const s = CE.nv, m = ceMat(s.m), top = s.fila[0], t = m.topicos.find(x => x.id === top), it = CENTRAL_NIV[s.m].itens[top][s.n], p = ceVer('niv-' + s.m).q, feitos = s.tops.length - s.fila.length;
  return `<div class="container"><div class="ce-q">
  <div class="ce-pts">${s.tops.map(k => { const i = s.fila.indexOf(k); return `<i class="${i < 0 ? (p[k].r >= 2 ? 'ok' : 'bad') : i === 0 ? 'on' : ''}"></i>`; }).join('')}</div>
  <div class="card"><div class="ce-qh"><strong>${feitos + 1}</strong><span><b>${esc(t.titulo)}</b><small>Assunto ${feitos + 1} de ${s.tops.length} · Nivelamento de ${esc(m.nome)}</small></span><span class="ce-pl"><button type="button" class="ce-link" onclick="ceNivPausar()">Pausar</button></span></div>
  <div class="ce-enun ce-nvq">${it[0]}</div>
  <div class="ce-nvb"><button type="button" class="ce-tile" onclick="ceNivResp('C')">Certo</button><button type="button" class="ce-tile" onclick="ceNivResp('E')">Errado</button></div>
  <button type="button" class="ce-link ce-nvn" onclick="ceNivResp('')">Não sei</button></div>
  <p class="hint" style="text-align:center">Responda sem chutar: “Não sei” deixa o resultado mais certeiro. As correções aparecem no fim.</p></div></div>`;
}
function ceNivCard(m) {
  const db = CENTRAL_NIV[m.id], p = ceVer('niv-' + m.id), falta = ceNivFalta(m), fez = ceNivFeito(m), n = ceNivTops(m).length;
  if (!db) return `<div class="card"><h3>🧭 Nivelamento</h3><p>${CE.nvErro === m.id ? 'Não foi possível carregar. Verifique a internet e abra a matéria de novo.' : 'Carregando…'}</p></div>`;
  const lanca = CE.nvFim && CE.nvFim.m === m.id ? `<button class="btn-sec" onclick="ceNivLancar()">✅ Lançar no Diário (${CE.nvFim.q} questões)</button>` : '';
  if (falta.length) return `<div class="card ce-nvc"><h3>🧭 Nivelamento em andamento</h3><p>Faltam <b>${falta.length} de ${n}</b> assuntos. O que você já respondeu está salvo.</p><div class="head-actions" style="flex-wrap:wrap"><button class="btn-primary" onclick="ceNivIniciar('${m.id}')">Continuar →</button><button class="btn-sec" onclick="ceNivIniciar('${m.id}',true)">Recomeçar</button>${lanca}</div></div>`;
  if (!fez) return `<div class="card ce-nvc"><h3>🧭 Nivelamento da matéria inteira</h3><p>Um teste só, que passa por todos os ${n} assuntos: duas perguntas rápidas em cada, ${n * 2} no total. Se você acerta, a próxima fica mais difícil; se erra, mais fácil. No fim, você vê seus pontos fortes e o que estudar primeiro.</p><button class="btn-primary" onclick="ceNivIniciar('${m.id}')">Começar nivelamento →</button></div>`;
  const tp = m.topicos.filter(t => p.q[t.id]), med = tp.reduce((a, t) => a + p.q[t.id].r, 0) / tp.length, sug = med < 1.2 ? 1 : med < 2.3 ? 2 : 3, niv = ceNivel(m.id);
  const erros = tp.flatMap(t => p.q[t.id].a.filter(x => !x[1]).map(x => [t, db.itens[t.id][x[0]]]));
  return `<div class="card ce-nvc"><h3>🧭 Seu resultado</h3><p>Pelo nivelamento de ${fmtDate(tsISO(fez))}, seu nível é <b>${CE_NIVEIS[sug][0]} ${CE_NIVEIS[sug][1]}</b>.</p>
  <div class="ce-nvr">${[0, 1, 2, 3].map(r => { const l = tp.filter(t => p.q[t.id].r === r); return l.length ? `<div class="${CE_RES[r][1]}"><b>${CE_RES[r][0]} <span>${l.length}</span></b><ul>${l.map(t => `<li>${t.v ? `<button type="button" onclick="ceAbrir('${t.id}')">${esc(t.titulo)} →</button>` : esc(t.titulo)}</li>`).join('')}</ul></div>` : ''; }).join('')}</div>
  <div class="head-actions" style="flex-wrap:wrap">${sug !== niv ? `<button class="btn-primary" onclick="ceSetNivel('${m.id}',${sug})">Usar o nível ${CE_NIVEIS[sug][1]}</button>` : ''}${lanca}<button class="btn-sec" onclick="ceNivIniciar('${m.id}',true)">Refazer</button></div>
  ${erros.length ? `<details class="ce-lei"><summary><b>Ver o que errei</b> <small>${erros.length} ${erros.length === 1 ? 'item' : 'itens'}</small></summary>${erros.map(([t, x]) => `<div class="ce-ft"><p><b>${esc(t.titulo)}</b><br>${x[0]}</p><p><b>${x[1] === 'C' ? 'Certo' : 'Errado'}.</b> ${x[2]}</p><small>${x[3]}</small></div>`).join('')}</details>` : ''}
  <p class="hint">É uma amostra de dois itens por assunto: serve para escolher por onde começar, não como nota final.</p></div>`;
}
function ceNivLancar() {
  const f = CE.nvFim; if (!f) return; const crono = DR.t.run, min = crono ? 0 : Math.max(.1, Math.round(f.ms / 6000) / 10), materia = canonMateria(ceMat(f.m).nome); ensureMateria(materia);
  S.diario.push({ materia, aula: '', assunto: 'Nivelamento', forma: 'Avulso', pi: '', pf: '', vi: '', vf: '', vmin: '', data: todayISO(), min, q: f.q, a: f.ok, obs: 'Central de Estudos · nivelamento', taskId: null, fim: false, ts: Date.now(), id: uid() });
  syncStatus(); CE.nvFim = null; save(); simRenderKeepScroll(); toast('✅ Nivelamento lançado no Diário.');
}
/* ----- "Fixar agora": afirmações de prova para julgar Certo ou Errado. O texto do bloco fica escondido para a pessoa lembrar em vez de só ler.
   Saem do banco de questões do assunto: o item de Certo/Errado entra como está; na múltipla escolha, o enunciado + uma alternativa vira a afirmação.
   O nível escolhe quais entram: Iniciante começa pelas mais diretas, Experiente pelas mais difíceis. "Mais perguntas" segue para as próximas.
   Não entra no desempenho: aqui é treino de memória. Guarda só o placar do bloco e a rodada de cada nível (rd). ----- */
const CE_FX_N = 4;
/* questões do bloco i: db.blk[i] = flashcards do bloco; sem blk, cada bloco do resumo é o subtópico da mesma posição.
   Entram também os itens difíceis escritos só para o Fixar agora: jogos[i].itens = [{ q, gab, x, com }], que não aparecem na aba Questões */
function ceFxBloco(db, i) {
  const b = db.blk && db.blk[i], s = !db.blk && db.subs && db.subs.length === db.resumo.length && db.subs[i][0], g = (db.jogos || [])[i];
  const l = b && b.length ? db.questoes.filter(q => b.includes(q.k)) : s ? db.questoes.filter(q => q.s === s) : [], pr = ((g && g.itens) || []).map((q, n) => Object.assign({ id: g.id + n, tipo: 'CE', d: 3, esp: 1, k: g.id + n }, q));
  return l.length + pr.length ? l.concat(pr) : db.questoes;
}
/* da mais fácil para a mais difícil (os itens escritos para o Fixar agora, esp, são os mais difíceis); na mesma dificuldade, pesam o estilo (FCC cobra a regra; FGV, o caso) e o tamanho.
   Iniciante começa numa ponta, Experiente na outra e Intermediário no meio: assim, trocar o nível troca as perguntas */
function ceFxPeso(q) { return (q.d || 2) * 10 + (q.esp ? 1 : 0) + (q.b === 'FGV' ? .6 : q.tipo === 'CE' ? .3 : 0) + Math.min(q.q.length, 400) / 1000; }
function ceFxOrdem(l, nv) {
  const o = l.slice().sort((a, b) => ceFxPeso(a) - ceFxPeso(b)), m = (o.length - 1) / 2; if (nv === 1) return o; if (nv === 3) return o.reverse();
  return o.map((q, k) => [q, Math.abs(k - m)]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
}
/* palavras do assunto (enunciados, gabaritos, comentários e resumo), pelo começo de cada uma: alternativa com palavra de fora do assunto não engana ninguém */
function ceFxPal(s) { return (String(s).replace(/<[^>]+>/g, ' ').toLowerCase().match(/[a-zà-ú]{4,}/g) || []).map(w => w.slice(0, 6)); }
function ceFxVoc(db) { return db.voc || (db.voc = new Set(ceFxPal(db.questoes.map(q => q.q + ' ' + (q.alt ? q.alt[q.gab] : '') + ' ' + q.com).join(' ') + ' ' + JSON.stringify(db.resumo)))); }
/* quanto a alternativa v entrega que está errada: 0 = engana de verdade */
function ceFxNota(q, v, voc) {
  const boba = /concord|quis|quer\b|inteir|qualquer|sozinh|sem limite|nunca|jamais|nenhum|sorte|vontade|pedir\b|gost/i, vaga = /não (prev|exig|import|usa|decide|existe|participa)|exigid[oa]\.$/i, p = ceFxPal(q.alt[v]);
  return (vaga.test(q.ex[v]) ? 2 : 0) + (boba.test(q.alt[v]) && !boba.test(q.alt[q.gab]) ? 2 : 0) + ((q.pg || '')[v] === 'r' ? 1 : 0) + (p.length ? 4 * p.filter(w => !voc.has(w)).length / p.length : 0);
}
/* alternativa errada que engana de verdade: termo trocado, regra invertida ou alcance errado, e não a que inventa algo sem relação */
function ceFxErrada(q, voc) {
  const l = q.alt.map((_, v) => v).filter(v => v !== q.gab), m = Math.min(...l.map(v => ceFxNota(q, v, voc)));
  return ceEmbaralha(l.filter(v => ceFxNota(q, v, voc) <= m + .3))[0];
}
/* pode virar uma afirmação certa: a múltipla escolha, com o gabarito, e o item errado, já com a correção (menos quando o comentário fala do erro) */
function ceFxVira(q) { return q.tipo !== 'CE' || (q.gab === 'E' && !!q.x && !/\berr[oa]|faltou|engana|pegadinha|trocad|\bOs \d|\bO 1\/3|costuma/i.test(q.com)); }
function ceFxItem(q, certo, voc) { return q.tipo === 'CE' ? { q, v: null, r: certo || q.gab === 'C', vira: certo && q.gab === 'E' } : { q, v: certo ? q.gab : ceFxErrada(q, voc), r: certo }; }
function ceFxTxt(it, foi) {
  const q = it.q; if (it.v === null) return it.vira ? q.q.replace(q.x[0], () => q.x[1]) : ceEnun(q, foi);
  const lim = v => q.alt[v].replace(/[.;]\s*$/, ''), dois = /:\s*$/.test(q.q), a = lim(it.v), fim = /[?!…]$/.test(a) ? '' : '.';
  return `${q.q} ${foi && !it.r ? `<s>${a}</s> <b class="ce-cor">${lim(q.gab)}</b>` : dois ? `<b>${a}</b>` : a}${fim}`;
}
function ceFxPorque(it) {
  const c = it.vira ? it.q.com.replace(/^<b>O correto seria:<\/b>\s*(<b>)?(.)/, (_, b, l) => (b || '') + l.toUpperCase()) : it.q.com; return it.v !== null && !it.r ? `<span class="ce-mt nao">${it.q.ex[it.v]}</span><span class="ce-mt sim">${c}</span>` : c;
}
/* evita dois seguidos do mesmo ponto quando há outro logo adiante, sem sair muito da ordem de dificuldade */
function ceFxVaria(l) {
  const r = l.slice(), e = []; while (r.length) { const u = e.slice(-3), k = r.slice(0, 3).findIndex(q => !u.some(x => x.k === q.k)); e.push(r.splice(Math.max(0, k), 1)[0]); } return e;
}
/* n afirmações, uma por questão; metade certa e metade errada quando o banco permite */
function ceFxMonta(l, n, db) {
  const e = l.slice(0, n), voc = ceFxVoc(db);
  /* vira afirmação certa primeiro quem não tem alternativa errada que engane */
  const peso = q => (q.tipo === 'CE' ? .5 : Math.min(...q.alt.map((_, v) => v === q.gab ? 9 : ceFxNota(q, v, voc)))) + Math.random();
  const certos = Math.round(e.length / 2 + (Math.random() - .5)) - e.filter(q => q.tipo === 'CE' && q.gab === 'C').length, sim = e.filter(ceFxVira).map(q => [q, peso(q)]).sort((a, b) => b[1] - a[1]).slice(0, Math.max(0, certos)).map(p => p[0]);
  return e.map(q => ceFxItem(q, sim.includes(q), voc));
}
function ceJogar(i) {
  const db = CENTRAL_DB[CE.top], g = db.jogos[i], nv = ceNivel(ceMatDe(CE.top).id), o = ceFxVaria(ceFxOrdem(ceFxBloco(db, i), nv)), rd = (((ceVer(CE.top).j[g.id] || {}).rd || {})[nv] || 0) * CE_FX_N % o.length;
  CE.jg = { i, nv, its: ceFxMonta(o.slice(rd).concat(o.slice(0, rd)), Math.min(CE_FX_N, o.length), db), k: 0, r: [], v: null, fim: false };
  simRenderKeepScroll(); ceJVai(i);
}
function ceJVai(i) { const el = document.getElementById('ceBl' + i); if (el) el.scrollIntoView({ block: 'start' }); }
/* índice: leva ao tópico; se o Fixar agora estiver aberto, fecha antes */
function ceJIr(i) { if (CE.jg) { CE.jg = null; simRenderKeepScroll(); } ceJVai(i); }
function ceJFechar(prox) { if (!CE.jg) return; const i = CE.jg.i; CE.jg = null; simRenderKeepScroll(); ceJVai(prox ? i + 1 : i); }
function ceJResp(v) { const j = CE.jg; if (!j || j.fim || j.v !== null) return; j.v = v; j.r[j.k] = v === j.its[j.k].r; simRenderKeepScroll(); }
function ceJSegue() {
  const j = CE.jg; if (!j || j.fim || j.v === null) return; j.v = null; j.k++;
  if (j.k >= j.its.length) {
    const p = ceProg(CE.top).j, id = CENTRAL_DB[CE.top].jogos[j.i].id, rd = Object.assign({}, (p[id] || {}).rd); rd[j.nv] = (rd[j.nv] || 0) + 1;
    j.fim = true; p[id] = { ok: j.r.filter(Boolean).length, n: j.its.length, t: Date.now(), rd }; save();
  }
  simRenderKeepScroll(); ceJVai(j.i);
}
function ceJogo(ultimo) {
  const j = CE.jg, n = j.its.length, volta = '<button type="button" class="ce-volta" onclick="ceJFechar()">← Voltar ao resumo</button>';
  const topo = `<div class="ce-jt">${volta}<span>${j.fim ? 'Resultado' : `Pergunta <b>${j.k + 1}</b> de ${n}`} · ${CE_NIVEIS[j.nv][1]}</span></div><div class="ce-pts">${j.its.map((_, k) => `<i class="${k in j.r ? (j.r[k] ? 'ok' : 'bad') : k === j.k ? 'on' : ''}"></i>`).join('')}</div>`;
  if (j.fim) {
    const err = j.its.filter((_, k) => !j.r[k]);
    return `<div class="ce-palco">${topo}<p class="ce-jr">${err.length ? `Você acertou <b>${n - err.length} de ${n}</b>.` : `🏆 <b>Acertou as ${n}.</b> Este bloco está na memória.`}</p>
    ${err.length ? `<div class="ce-rever"><b>Vale guardar:</b>${err.map(it => `<div>${ceFxTxt(it, true)}<small>${ceFxPorque(it)}</small></div>`).join('')}</div>` : ''}
    <div class="ce-pes">${ultimo ? `<button class="btn-primary" onclick="ceAba('questoes')">Ir para as questões →</button>` : '<button class="btn-primary" onclick="ceJFechar(true)">Próximo bloco →</button>'}<button class="btn-sec" onclick="ceJogar(${j.i})">Mais perguntas</button></div></div>`;
  }
  const it = j.its[j.k], foi = j.v !== null, ok = foi && j.v === it.r;
  return `<div class="ce-palco">${topo}<div class="ce-jq">${ceFxTxt(it, foi)}</div>
  <div class="ce-tiles duas">${[[true, 'Certo'], [false, 'Errado']].map(([v, l]) => `<button type="button" class="ce-tile ${!foi ? '' : v === it.r ? 'ok' : v === j.v ? 'bad' : 'off'}" ${foi ? 'disabled' : ''} onclick="ceJResp(${v})">${l}</button>`).join('')}</div>
  ${foi ? `<div class="ce-fb" aria-live="polite"><p><b class="${ok ? 'ok' : 'bad'}">${ok ? '✅ Isso!' : '❌ Não foi dessa vez.'} A afirmação está ${it.r ? 'certa' : 'errada'}.</b> ${ceFxPorque(it)}</p><button class="btn-primary" onclick="ceJSegue()">${j.k + 1 < n ? 'Próxima →' : 'Ver resultado →'}</button></div>` : ''}</div>`;
}
/* teclado: número (ou letra, nas questões) escolhe a resposta; Enter confirma ou segue */
document.addEventListener('keydown', ev => {
  if (UI.page === 'central' && CE.nv && !ev.ctrlKey && !ev.altKey && !ev.metaKey && !ev.repeat) { const i = 'c1e2n3'.indexOf(ev.key.toLowerCase()); if (ev.key.length === 1 && i >= 0) ceNivResp(['C', 'E', ''][i >> 1]); return; }
  if (ev.ctrlKey || ev.altKey || ev.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName) || document.querySelector('.modal.active,.modal-overlay.active')) return;
  if (UI.page === 'simulados' && CE.sm) {
    const s = CE.sm, a = s.fase === 'prova' ? ceSimAnd(s.m, s.b) : s.fase === 'corrige' ? ceSimReg(s) : null, x = a && ceSimQ(a.ids[s.i]); if (!a) return;
    const ce = x && x.q.tipo === 'CE', k = !x || ev.key.length !== 1 ? -1 : /^[1-9]$/.test(ev.key) ? +ev.key - 1 : (ce ? 'ce' : 'abcde').indexOf(ev.key.toLowerCase()), ir = ev.key === 'ArrowRight' || (ev.key === 'Enter' && !/^(BUTTON|SUMMARY|A)$/.test(ev.target.tagName)) ? 1 : ev.key === 'ArrowLeft' ? -1 : 0;
    if (ir) { const v = ceSimViz(a, ir); if (v >= 0) ceSimIr(v); } else if (s.fase === 'prova' && !ev.repeat && k >= 0 && k < (ce ? 2 : x.q.alt.length)) ceSimMarcar(ce ? 'CE'[k] : k);
    return;
  }
  if (UI.page !== 'central') return;
  const d = /^[1-9]$/.test(ev.key) ? +ev.key - 1 : -1, j = CE.jg, r = CE.rl, seg = ev.key === 'Enter' && !/^(BUTTON|SUMMARY|A)$/.test(ev.target.tagName);
  const s = CE.ses, q = s && s.tipo === 'q' && CENTRAL_DB[CE.top].questoes.find(x => x.id === s.ids[s.i]);
  if (q) {
    const ce = q.tipo === 'CE', k = d >= 0 ? d : ev.key.length === 1 ? (ce ? 'ce' : 'abcde').indexOf(ev.key.toLowerCase()) : -1;
    if (seg) { if (s.resp === null) ceConfirmar(); else ceProx(); } else if (k >= 0 && k < (ce ? 2 : q.alt.length)) ceMarcar(ce ? 'CE'[k] : k);
  }
  else if (r && !r.fim) { if (seg) ceRaioSegue(); else if (d >= 0 && r.erro === null && d < r.l[r.i].op.length) ceRaioResp(d); }
  else if (j && ev.key === 'Escape') ceJFechar();
  else if (j && !j.fim) { const k = d >= 0 ? d : ev.key.length === 1 ? 'ce'.indexOf(ev.key.toLowerCase()) : -1; if (seg) ceJSegue(); else if (k === 0 || k === 1) ceJResp(!k); }
});
/* resumo: índice com a ideia central de cada bloco (ao lado, em tela larga) e um cartão por bloco. Com o Fixar agora aberto, só o bloco dele aparece. Em cada bloco, av = [o que mais derruba na prova] */
function ceResumo(db) {
  const p = ceVer(CE.top).j, jg = db.jogos || [], feitos = jg.filter(g => p[g.id]).length, nv = ceNivel(ceMatDe(CE.top).id), n = db.resumo.length, tit = s => s.t.replace(/^\S+\s/, ''), ico = s => s.t.split(' ')[0];
  const av = s => { const l = `<ul>${s.av.map(x => `<li>${x}</li>`).join('')}</ul>`, t = '<b>🎯 O que mais derruba na prova</b>'; return nv === 1 ? `<details class="ce-av"><summary>${t}</summary>${l}</details>` : `<div class="ce-av">${t}${l}</div>`; };
  const bloco = (s, i) => { const g = jg[i], b = (db.bizus || [])[i];
    return `${nv === 1 && s.ini ? `<p class="ce-ini">🌱 <b>Em palavras simples:</b> ${s.ini}</p>` : ''}${s.h}${s.av ? av(s) : ''}${b ? `<p class="ce-bizu">💡 <b>Bizu:</b> ${b}</p>` : ''}<div class="ce-pe">${g ? `<button type="button" class="ce-fixar" onclick="ceJogar(${i})">🧠 <b>${p[g.id] ? 'Fixar de novo' : 'Fixar agora'}</b><small>${Math.min(CE_FX_N, ceFxBloco(db, i).length)} afirmações de prova</small></button>` : ''}${ceLei(db, i, nv === 3)}</div>`; };
  return `<div class="ce-res${CE.jg ? ' foco' : ''}"><nav class="ce-ind" aria-label="Blocos do resumo"><b>⚡ O essencial em 1 minuto</b>${db.resumo.map((s, i) => `<button type="button" class="${CE.jg && CE.jg.i === i ? 'on' : ''}" onclick="ceJIr(${i})"><i class="${jg[i] && p[jg[i].id] ? 'ok' : ''}">${jg[i] && p[jg[i].id] ? '✓' : i + 1}</i><span><b>${tit(s)}</b><small>${(db.bizus || [])[i] || ''}</small></span></button>`).join('')}<small class="mu">Blocos fixados: <b>${feitos} de ${jg.length}</b></small></nav>
  <div>${db.resumo.map((s, i) => { if (CE.jg && CE.jg.i !== i) return ''; const r = jg[i] && p[jg[i].id];
    return `<section class="card ce-txt ce-nb" id="ceBl${i}"><h3><i>${i + 1}</i><span>${tit(s)}</span>${r ? `<span class="sim-chip ${r.ok === r.n ? 'ok' : 'warn'}">${r.ok}/${r.n}</span>` : ''}<em>${ico(s)}</em></h3>${CE.jg && CE.jg.i === i ? ceJogo(i === n - 1) : bloco(s, i)}</section>`; }).join('')}
  ${CE.jg ? '' : `<p class="hint">Fontes: ${esc(db.fontes)}. Confira sempre a lei e a jurisprudência atualizadas antes da prova.</p><button class="btn-primary" onclick="ceAba('questoes')">📝 Testar com questões</button>`}</div></div>`;
}
/* lei seca do bloco, para abrir só quando quiser */
function ceLei(db, i, aberta) { const l = (db.lei || [])[i] || []; return l.length ? `<details class="ce-lei" ${aberta ? 'open' : ''}><summary>📜 <b>Lei seca</b> <small>${l.length} ${l.length === 1 ? 'dispositivo' : 'dispositivos'}</small></summary>${l.map(k => ceFonte(db, k)).join('')}<small class="mu">Negritos nossos · conferido em ${fmtDate(db.conferido)}</small></details>` : ''; }
function ceCards(db) {
  const p = ceVer(CE.top).c, h = todayISO(), l = db.cards.filter(c => p[c.id]).sort((a, b) => p[a.id].d < p[b.id].d ? -1 : 1), v = l.filter(c => p[c.id].d <= h).length, prox = l.map(c => p[c.id].d).find(d => d > h);
  if (!l.length) return `<div class="card" style="text-align:center"><div class="ce-gic">🃏</div><h3>Você ainda não criou flashcards</h3><p style="margin:10px auto 16px;max-width:520px;line-height:1.6">Resolva as questões e, quando um ponto merecer revisão, toque em <b>🃏 Flashcards</b>. Só entra aqui o que você escolher.</p><button class="btn-primary" onclick="ceAba('questoes')">📝 Ir para as questões</button></div>`;
  return `<div class="kpi-grid">${kpi('Para revisar hoje', v)}${kpi('Meus flashcards', l.length)}${kpi('Próxima revisão', v ? 'Hoje' : fmtDate(prox))}</div>
  <div class="card">${v ? `<p style="margin-bottom:10px">Tente responder antes de virar. Sua nota define quando o card volta.</p><button class="btn-primary" onclick="ceIniciar('c')">▶️ Revisar agora</button>` : '<p>✅ Tudo em dia! Os cards voltam automaticamente na data certa.</p>'}</div>
  <div class="card"><h3>Meus flashcards</h3>${l.map(c => `<div class="ce-meu"><details><summary>${c.f}</summary><div>${c.v}</div></details><small>${p[c.id].d <= h ? 'hoje' : fmtDate(p[c.id].d)}</small><button type="button" class="btn-x" title="Remover flashcard" aria-label="Remover flashcard" onclick="ceFlash('${c.id}')">✕</button></div>`).join('')}</div>`;
}
function ceQPainel(db) {
  const { l, aviso } = ceLista(db), p = ceVer(CE.top), r = l.filter(q => p.q[q.id]), ok = r.filter(q => p.q[q.id].ok).length, b = ceBanca();
  const f = [['todas', '📚', 'Todas', l.length, r.length && r.length < l.length ? `Você já fez ${r.length}` : r.length ? 'Todas feitas' : 'Pare e continue quando quiser'], ['erradas', '🎯', 'Caderno de erros', r.length - ok, 'Sai daqui quando você acertar']];
  const pt = cePegTot(CE.top).slice(0, 3), tec = db.tec.filter(x => b === 'todas' || x.b === b), n = (f.find(x => x[0] === CE.filtro) || f[0])[3], bt = CE.filtro === 'erradas' ? 'Refazer as que errei →' : !r.length ? 'Começar →' : r.length < l.length ? `Continuar da questão ${r.length + 1} →` : 'Fazer de novo →';
  return `${aviso ? `<div class="av-bar"><span>${esc(aviso)}</span></div>` : ceBancaDica()}
  <div class="card"><h3>Escolha o treino</h3>${db.subs ? `<div class="ce-subs"><button type="button" class="filter-btn ${CE.sub.length ? '' : 'active'}" onclick="ceSub('')">Todos os pontos</button>${db.subs.map(([k, n]) => `<button type="button" class="filter-btn ${CE.sub.includes(k) ? 'active' : ''}" aria-pressed="${CE.sub.includes(k)}" onclick="ceSub('${k}')">${n}</button>`).join('')}</div>` : ''}<div class="ce-esc duas">${f.map(([k, i, t, q, d]) => `<button type="button" class="${CE.filtro === k ? 'on' : ''}" aria-pressed="${CE.filtro === k}" onclick="ceFiltro('${k}')"><span>${i}</span><span><b>${t}</b><small>${d}</small></span><strong>${q}</strong></button>`).join('')}</div>
  <button class="btn-primary" ${n ? '' : 'disabled'} onclick="ceIniciar('q')">${n ? bt : 'Nada por aqui agora'}</button>
  <div class="sim-prog" style="margin:18px 0 8px"><div style="width:${l.length ? Math.round(r.length / l.length * 100) : 0}%"></div></div><small class="mu"><b>${r.length} de ${l.length}</b> questões feitas${r.length ? ` · Acerto na última resposta: <b>${Math.round(ok / r.length * 100)}%</b>` : ''}</small></div>
  ${pt.length ? `<div class="card"><h3>🪤 Onde você mais cai</h3>${pt.map(([k, v]) => `<div class="ce-pt"><span><b>${CE_PEG[k][0]}</b><small>${CE_PEG[k][1]}</small></span><strong>${v} ${v === 1 ? 'vez' : 'vezes'}</strong></div>`).join('')}</div>` : ''}
  ${tec.length ? `<div class="card"><h3>🔗 Treine também no TEC Concursos</h3><p class="hint">Cadernos com questões reais. Abrem no site do TEC, que pode exigir assinatura.</p>${tec.map(x => `<div style="margin-top:6px"><a href="${esc(x.u)}" target="_blank" rel="noopener" style="color:var(--accent)">${esc(x.n)} ↗</a></div>`).join('')}</div>` : ''}`;
}
/* trilha da sessão: um traço por questão, verde ou vermelho conforme a resposta */
function ceTrilha(s) { return `<div class="ce-pts">${(s.ant || []).map(ok => `<i class="${ok ? 'ok' : 'bad'} ja"></i>`).join('')}${s.ids.map((_, k) => `<i class="${k in s.res ? (s.res[k] ? 'ok' : 'bad') : k === s.i ? 'on' : ''}"></i>`).join('')}</div>`; }
/* partes comuns da questão: enunciado (com o erro riscado: q.x = [trecho errado, correção]), alternativas e correção */
function ceEnun(q, foi) { return foi && q.x ? q.q.replace(q.x[0], () => `<s>${q.x[0]}</s> <b class="ce-cor">${q.x[1]}</b>`) : q.q; }
function ceOps(q, foi, resp, sel, fn) {
  const ce = q.tipo === 'CE', certo = resp === q.gab, ops = ce ? [['C', 'Certo'], ['E', 'Errado']] : q.alt.map((a, i) => [i, a]);
  return `<div class="ce-ops ${ce ? 'duas' : ''}">${ops.map(([v, l]) => {
    const c = !foi ? (v === sel ? 'sel' : '') : v === q.gab ? 'ok' : v === resp ? 'bad' : 'off', tag = !foi ? '' : v === q.gab ? (certo ? 'Sua resposta · certa' : 'Gabarito') : v === resp ? 'Sua resposta' : '';
    return `<button type="button" class="ce-op ${c}" ${foi ? 'disabled' : `aria-pressed="${v === sel}"`} onclick="${fn}(${ce ? `'${v}'` : v})"><i>${foi && v === q.gab ? '✓' : foi && v === resp ? '✕' : ce ? v : 'ABCDE'[v]}</i><span>${l}${tag ? ` <em>${tag}</em>` : ''}${foi && !ce && q.ex[v] ? `<small>${q.ex[v]}</small>` : ''}</span></button>`;
  }).join('')}</div>`;
}
function ceVered(db, q, resp) {
  const certo = resp === q.gab, pg = resp !== null && CE_PEG[cePeg(q, resp)];
  return `<div class="ce-pq ${certo ? 'ok' : 'bad'}" aria-live="polite"><b>${certo ? 'Você acertou' : resp === null ? 'Você deixou em branco' : 'Não foi dessa vez'} · Gabarito: ${q.tipo === 'CE' ? (q.gab === 'C' ? 'Certo' : 'Errado') : 'ABCDE'[q.gab]}</b><p>${q.com}</p>${pg ? `<p class="ce-pg">🪤 <b>Pegadinha: ${pg[0].toLowerCase()}.</b> ${pg[1]}</p>` : ''}</div>${ceFontes(db, q.l)}`;
}
/* tela da questão: marca, confirma e só então aparecem gabarito e motivo de cada alternativa */
function ceQuestao(db) {
  const s = CE.ses, n = s.ids.length, q = db.questoes.find(x => x.id === s.ids[s.i]), foi = s.resp !== null, ce = q.tipo === 'CE', erros = s.feitas - s.ok;
  return `<div class="ce-q">${ceTrilha(s)}<div class="card">
  <div class="ce-qh"><strong>${(s.ant || []).length + s.i + 1}<sub>de ${(s.ant || []).length + n}</sub></strong><span><b>Estilo ${q.b}</b><small>Questão inédita · ${ce ? 'Certo ou Errado' : 'Múltipla escolha'}${q.d ? ' · ' + CE_DIF[q.d] : ''}</small></span><span class="ce-pl"><span title="Acertos">✅ ${s.ok}</span><span title="Erros">❌ ${erros}</span><button type="button" class="ce-link" onclick="ceEncerrar()">Encerrar</button></span></div>
  <div class="ce-enun">${ceEnun(q, foi)}</div>${ceOps(q, foi, s.resp, s.sel, 'ceMarcar')}
  ${foi ? ceVered(db, q, s.resp) : ''}
  <div class="ce-qf">${foi ? `${q.k ? `<button class="btn-sec" onclick="ceFlash('${q.k}')">${ceVer(CE.top).c[q.k] ? '✅ Nos seus Flashcards (remover)' : '🃏 Flashcards'}</button>` : '<span></span>'}<button class="btn-primary" onclick="ceProx()">${s.i + 1 < n ? 'Próxima →' : 'Ver resultado'}</button>` : `<small class="mu">${s.sel === null ? 'Marque sua resposta' : 'Pode trocar antes de confirmar'}</small><button class="btn-primary" ${s.sel === null ? 'disabled' : ''} onclick="ceConfirmar()">Responder</button>`}</div></div></div>`;
}
function ceSessao(db, t) {
  const s = CE.ses, n = s.ids.length, quest = s.tipo === 'q';
  if (s.i >= n) return `<div class="card" style="text-align:center"><h3>🏁 Sessão concluída</h3>${quest ? `<div style="margin-top:16px">${ceTrilha(s)}</div>` : ''}<p style="font-size:1.1rem;margin:10px 0">${quest ? `<b>${s.ok} de ${s.feitas}</b> acertos (${Math.round(s.ok / s.feitas * 100)}%)` : `<b>${s.feitas}</b> revis${s.feitas === 1 ? 'ão' : 'ões'} de flashcards`} · ${fmt(s.ms / 60000, 1)} min</p>${quest && ceSobe(ceMatDe(CE.top).id).pode ? ceSobeCard(ceMatDe(CE.top).id) : ''}<div class="head-actions" style="justify-content:center;flex-wrap:wrap"><button class="btn-primary" onclick="ceLancar()">✅ Lançar no Diário</button><button class="btn-sec" onclick="CE.ses=null;render()">Não lançar</button></div></div>`;
  if (quest) return ceQuestao(db);
  const topo = `<div class="ce-sesh"><span>Card <b>${s.i + 1}</b> de ${n}</span><button class="btn-sec btn-sm" onclick="ceEncerrar()">Encerrar sessão</button></div><div class="sim-prog"><div style="width:${Math.round(s.i / n * 100)}%"></div></div>`;
  const c = db.cards.find(x => x.id === s.ids[s.i]), a = ceVer(CE.top).c[c.id] || { i: 0 }, d = k => { const x = ceIntervalo(a.i, k); return x ? x + (x === 1 ? ' dia' : ' dias') : 'hoje'; };
  return `${topo}<div class="card ce-card"><div class="ce-f">${c.f}</div>${s.virou ? `<hr><div class="ce-v">${c.v}</div>` : ''}</div>${s.virou ? `<div class="ce-notas">${[['Errei', 'btn-danger'], ['Difícil', 'btn-sec'], ['Bom', 'btn-primary'], ['Fácil', 'btn-sec']].map(([l, k], i) => `<button class="${k}" onclick="ceNota(${i})">${l}<small>${d(i)}</small></button>`).join('')}</div>` : '<button class="btn-primary" style="width:100%;justify-content:center" onclick="ceVirar()">Mostrar resposta</button>'}`;
}

/* ================= SIMULADO GERAL =================
   Aparece no menu Simulados, em duas abas: "Por matéria" (prova completa) e "Meu edital" (matérias, tópicos e quantidades do Pós-edital).
   Cada estilo de banca tem as suas questões, a sua prova em andamento e as suas notas. O gabarito só aparece depois de entregar.
   S.central['sim-<id da matéria>' ou 'sim-edital']: j['and-<banca>'] = prova em andamento { ids: ['assunto|questão'], r: [respostas], c: [certeza: 'c' tinha, 'p' em parte, 'x' chute], bc, ms, ini, t } (fim: 1 = nenhuma)
     q[<início>] = provas entregues { ids, r, o: '1' certa '0' errada '-' em branco, c: certezas em texto ('-' = não marcou), a: acertos, n, bc, ce: só Certo/Errado, ms, t, l: 1 = já lançada no Diário }
     por matéria: rd = número da rodada. j['rz-<banca>'] = { t }: recomeçou o funil; provas iniciadas antes não contam nele
     só no edital: ed = nome do edital, mt = matérias, w = pesos, g = posição da matéria de cada questão
   Ao entregar, cada resposta entra no histórico do assunto, como numa sessão comum: é assim que ela conta no desempenho, sem somar duas vezes. */
const CE_EST = { Cebraspe: 'Certo ou Errado. A nota líquida mostra o efeito de um erro anular um acerto.', FGV: 'Cinco alternativas, com casos práticos para resolver.', FCC: 'Cinco alternativas, com cobrança mais direta da regra.' };
const CE_CERT = { c: ['Tinha certeza', '💯'], p: ['Sabia em parte', '🤔'], x: ['Chutei', '🎲'] };
function ceSimM(id) { return id === 'edital' ? { id, nome: 'Meu edital', ico: '🧾', topicos: [] } : ceMat(id); }
/* questões do estilo em um assunto (campo p do índice: Cebraspe, FGV, FCC) */
function cePontos(t, b) { return t.p ? t.p[CE_BANCAS.indexOf(b)] : Math.round(t.nq / 3); }
function ceSimTam(m, b) { return m.topicos.filter(t => t.v).reduce((s, t) => s + cePontos(t, b), 0); }
/* estilo: na matéria, o escolhido no menu ou o da banca do edital; no edital, o da banca dele, até a pessoa trocar */
function ceEdChave() { const e = S.pos.edital; return (e.banca || '') + '|' + (e.tipoProva || ''); }
function ceSimEst(id) {
  const g = (S.central || {}).cfg || {}, ce = S.pos.edital.tipoProva === 'CE';
  if (id === 'edital') { const x = g.simEd, b = S.pos.edital.banca; return x && x.de === ceEdChave() && CE_EST[x.b] ? x.b : CE_EST[b] ? b : ce ? 'Cebraspe' : 'FGV'; }
  const b = ceBanca(); return CE_EST[g.sim] ? g.sim : CE_EST[b] ? b : b !== 'todas' && !ce ? 'FGV' : 'Cebraspe';
}
function ceSimSetEst(b, id) { if (!S.central) S.central = {}; S.central.cfg = Object.assign({}, S.central.cfg, id === 'edital' ? { simEd: { b, de: ceEdChave() } } : { sim: b }); save(); simRenderKeepScroll(); }
function ceSimEstBts(on, fn) { return `<div class="ds-tabs" role="group" aria-label="Estilo da banca">${CE_BANCAS.map(b => `<button type="button" class="${b === on ? 'on' : ''}" aria-pressed="${b === on}" onclick="${fn(b)}">${b}</button>`).join('')}</div>`; }
function ceSimAnd(id, b) { const a = ceVer('sim-' + id).j['and-' + b]; return a && !a.fim && a.ids && a.ids.length ? a : null; }
function ceSimFeitos(id, b) { const q = ceVer('sim-' + id).q; return Object.keys(q).map(k => Object.assign({ k }, q[k])).filter(x => !b || x.bc === b).sort((x, y) => +x.k - +y.k); }
function ceSimQ(x) { const [top, id] = x.split('|'), db = CENTRAL_DB[top], q = db && db.questoes.find(y => y.id === id); return q ? { top, db, q } : null; }
function ceCarregar(id) {
  return new Promise((ok, falha) => {
    if (CENTRAL_DB[id]) return ok(); const s = document.createElement('script'); s.src = `central/${id}.js?v=${ceMeta(id).v}`;
    s.onload = () => CENTRAL_DB[id] ? ok() : falha(); s.onerror = () => { s.remove(); falha(); }; document.head.appendChild(s);
  });
}
/* sorteio do edital: divide por igual entre os assuntos; em cada um, primeiro as nunca respondidas, depois as mais antigas e, por último, as já dominadas. Só repete um ponto se faltar questão */
function ceSimSorteia(tops, b, n, usados) {
  const dm = new Set(CENTRAL_INDICE.filter(m => m.topicos.some(t => tops.includes(t.id))).flatMap(m => ceFunil(m.id, b).dom)), ids = [], filas = ceEmbaralha(tops.slice()).map(t => { const p = ceVer(t).q, tm = q => (p[q.id] || {}).t || 0; return ceEmbaralha(CENTRAL_DB[t].questoes.filter(q => q.b === b)).sort((x, y) => dm.has(t + '|' + x.id) - dm.has(t + '|' + y.id) || tm(x) - tm(y)).map(q => [t + '|' + q.id, q.k || t + '|' + q.id]); });
  for (let antes = -1; ids.length < n && ids.length !== antes;) {
    antes = ids.length;
    filas.forEach(f => { if (ids.length >= n || !f.length) return; const j = Math.max(0, f.findIndex(x => !usados.has(x[1]))), x = f.splice(j, 1)[0]; usados.add(x[1]); ids.push(x[0]); });
  }
  return ceEmbaralha(ids);
}
/* rodada: tudo o que a pessoa ainda não domina no estilo; "dif" traz só o que ela já respondeu e não domina */
function ceSimMonta(m, b, dif) {
  const f = ceFunil(m.id, b), dm = new Set(f.dom), df = new Set(f.dif);
  return ceEmbaralha(m.topicos.filter(t => t.v).flatMap(t => CENTRAL_DB[t.id].questoes.filter(q => q.b === b).map(q => t.id + '|' + q.id)).filter(x => dif ? df.has(x) : !dm.has(x)));
}

/* ----- funil da matéria: refaz a história das provas (da matéria e do edital) desde o último recomeço -----
   Sai do simulado a questão cuja última resposta foi certa e com certeza. O resto continua nas próximas rodadas. */
function ceFunil(id, b) {
  const m = ceMat(id), rz = (ceVer('sim-' + id).j['rz-' + b] || {}).t || 0, tp = new Set(m.topicos.map(t => t.id)), ult = {}, rods = [], vale = d => +d.k > rz, conta = () => Object.values(ult).filter(u => u.o === '1' && u.c === 'c').length;
  ceSimFeitos(id, b).filter(vale).map(d => Object.assign({ z: 1 }, d)).concat(ceSimFeitos('edital', b).filter(vale)).sort((x, y) => +x.k - +y.k).forEach(d => {
    d.ids.forEach((x, i) => { if (d.o[i] === '-' || !tp.has(x.split('|')[0])) return; const u = ult[x] || (ult[x] = { e: 0 }); u.o = d.o[i]; u.c = (d.c || '')[i] || '-'; u.r = d.r[i]; if (u.o === '0') u.e++; });
    if (d.z) rods.push({ k: d.k, a: d.a, n: d.n, br: d.o.split('-').length - 1, dom: conta() });
  });
  const l = Object.keys(ult), dom = l.filter(x => ult[x].o === '1' && ult[x].c === 'c'), sd = new Set(dom), dif = l.filter(x => !sd.has(x)), q = fn => dif.filter(x => fn(ult[x])), tot = Math.max(ceSimTam(m, b), l.length), por = {};
  l.forEach(x => { const t = x.split('|')[0], y = por[t] || (por[t] = { dom: 0, dif: 0 }); y[sd.has(x) ? 'dom' : 'dif']++; });
  return { tot, dom, dif, nao: tot - l.length, err: q(u => u.o === '0'), cer: q(u => u.o === '0' && u.c === 'c'), xut: q(u => u.o === '1' && u.c === 'x'), par: q(u => u.o === '1' && u.c === 'p'), sem: q(u => u.o === '1' && u.c === '-'), tei: q(u => u.e > 1), ult, por, rods };
}
function ceFunBarra(f) {
  const w = n => n / f.tot * 100; return `<div class="ce-fu" role="img" aria-label="${f.dom.length} dominadas, ${f.dif.length} para rever, ${f.nao} sem resposta"><i style="width:${w(f.dom.length)}%;background:var(--ok)"></i><i style="width:${w(f.dif.length)}%;background:var(--warning)"></i></div><p class="ce-ful"><span><b>${f.dom.length}</b> dominadas</span><span><b>${f.dif.length}</b> para rever</span><span><b>${f.nao}</b> sem resposta</span></p>`;
}
function ceFunNotas(f) { return f.rods.slice(-6).map((x, i, a) => `R${f.rods.length - a.length + i + 1} <b>${cePct(x.a, x.n)}%</b>`).join(' → '); }
function ceFunAbrir(id) { CE.sm = { m: id, b: ceSimEst(id), k: '', fase: 'funil', i: 0, t0: 0, f: '' }; UI.page = 'simulados'; UI.simAba = 'mat'; SIM_UI.activeId = null; render(); window.scrollTo(0, 0); }
function ceFunZerar(id) { const b = ceSimEst(id); confirmar(`Todas as questões voltam para o simulado de <b>${esc(ceMat(id).nome)}</b>, no estilo ${b}, e a contagem recomeça na rodada 1.<br><br>Meu desempenho não muda.`, () => { const j = ceProg('sim-' + id).j, t = Date.now(); j['rz-' + b] = { t }; j['and-' + b] = { fim: 1, t }; save(); ceFunAbrir(id); }, 'Recomeçar', 'Recomeçar do zero?'); }
/* lista de questões do funil, na mesma tela da correção */
async function ceFunVer(q) {
  const s = CE.sm, f = ceFunil(s.m, s.b), l = f[q]; s.fase = 'carrega'; render();
  try { await Promise.all([...new Set(l.map(x => x.split('|')[0]))].filter(t => (ceMeta(t) || {}).v).map(ceCarregar)); } catch (e) { toast('Não foi possível carregar as questões. Verifique a internet.'); if (CE.sm === s) ceFunAbrir(s.m); return; }
  if (CE.sm !== s) return; const ids = l.filter(ceSimQ); if (!ids.length) { ceFunAbrir(s.m); return; }
  s.v = { ids, r: ids.map(x => f.ult[x].r), o: ids.map(x => f.ult[x].o).join(''), c: ids.map(x => f.ult[x].c).join(''), n: ids.length, bc: s.b }; s.f = ''; ceSimFase('corrige');
}
/* sugestões automáticas, sem IA */
function ceFunDicas(m, f) {
  const d = [], n = (q, a, b) => `<b>${q} ${q === 1 ? a : b}</b>`, ver = (k, t) => ` <button type="button" class="ce-link" onclick="ceFunVer('${k}')">${t}</button>`;
  if (!f.dif.length && !f.nao) return ['🏆 Você dominou todas as questões deste estilo. Para manter, recomece daqui a algumas semanas ou troque o estilo.'];
  if (f.tei.length) d.push(`🔁 ${n(f.tei.length, 'questão errada', 'questões erradas')} em 2 provas ou mais. Repetir não está resolvendo: leia o resumo do assunto antes da próxima rodada.${ver('tei', 'Ver questões')}`);
  if (f.cer.length) d.push(`💯 ${n(f.cer.length, 'erro', 'erros')} com certeza. A regra foi aprendida de um jeito errado: corrija isso primeiro.${ver('cer', 'Ver questões')}`);
  if (f.xut.length) d.push(`🎲 ${n(f.xut.length, 'acerto', 'acertos')} no chute. A questão volta até você acertar sabendo.${ver('xut', 'Ver questões')}`);
  if (f.sem.length) d.push(`❔ ${n(f.sem.length, 'acerto', 'acertos')} sem marcar o quanto sabia. Sem a marca, a questão continua nas rodadas.`);
  if (f.nao && f.dif.length) d.push(f.nao > f.tot * .3 ? `⬜ ${n(f.nao, 'questão ainda sem resposta', 'questões ainda sem resposta')}. Passe por elas antes de insistir nas difíceis: pode haver assunto novo aí.` : `⬜ ${n(f.nao, 'questão ainda sem resposta', 'questões ainda sem resposta')}.`);
  return d;
}
function ceFunTela(m) {
  const s = CE.sm, f = ceFunil(m.id, s.b), a = ceSimAnd(m.id, s.b), r = a ? a.r.filter(x => x !== null).length : 0, pend = f.dif.length + f.nao, u = f.rods[f.rods.length - 1], dc = f.rods.length ? ceFunDicas(m, f) : [];
  const tp = m.topicos.filter(t => f.por[t.id]).map(t => { const y = f.por[t.id]; return { t, dif: y.dif, dom: y.dom, p: cePct(y.dom, y.dom + y.dif) }; }).sort((x, y) => y.dif - x.dif || x.p - y.p), li = x => `<button type="button" class="ce-dl" onclick="ceSimAssunto('${x.t.id}')"><span class="ce-dl1"><b>${esc(x.t.titulo)}</b><em class="sim-chip ${x.dif ? '' : 'ok'}">${x.dif ? x.dif + ' para rever' : 'Dominado'}</em></span><span class="sim-bi-track"><span class="sim-bi-fill" style="display:block;width:${x.p}%;background:var(--ok)"></span></span><small>${x.dom} de ${x.dom + x.dif} respondidas estão dominadas</small></button>`;
  return `<button type="button" class="btn-sec btn-sm" style="margin-bottom:10px" onclick="ceSimPausar()">← Simulados</button>
  <div class="card"><h3>${m.ico} Funil · ${esc(m.nome)}</h3><div class="ce-est" style="margin:14px 0">${ceSimEstBts(s.b, x => `ceSimSetEst('${x}');ceFunAbrir('${m.id}')`)}</div>${ceFunBarra(f)}
  <p class="hint">A questão sai das rodadas quando você acerta e marca <b>Tinha certeza</b>. As outras voltam até você dominar.</p>
  <div class="head-actions" style="flex-wrap:wrap">${r ? `<button class="btn-primary" onclick="ceSimAbrir('${m.id}')">Continuar a rodada →</button>` : pend ? `<button class="btn-primary" onclick="ceSimAbrir('${m.id}')">Rodada ${f.rods.length + 1}: ${pend} ${pend === 1 ? 'questão' : 'questões'} →</button>${f.dif.length && f.nao ? `<button class="btn-sec" onclick="ceSimAbrir('${m.id}','',1)">Só as ${f.dif.length} para rever</button>` : ''}` : ''}${u ? `<button class="btn-sec" onclick="ceSimAbrir('${m.id}','${u.k}')">Último resultado</button>` : ''}${f.dom.length ? ' <button class="btn-sec" onclick="ceFunVer(\'dom\')">Ver as dominadas</button>' : ''}${f.rods.length || f.dom.length ? `<button type="button" class="ce-link" onclick="ceFunZerar('${m.id}')">Recomeçar do zero</button>` : ''}</div></div>
  ${dc.length ? `<div class="card"><h3>💡 O que fazer agora</h3>${dc.map(x => `<p style="margin-top:12px;line-height:1.6">${x}</p>`).join('')}</div>` : ''}
  ${f.rods.length ? `<div class="card"><h3>📈 Rodada a rodada</h3>${f.rods.map((x, i) => `<div class="ce-pt"><span><b>Rodada ${i + 1}</b><small>${fmtDate(tsISO(+x.k))} · ${x.n - x.br} respondidas de ${x.n} · ${cePct(x.a, x.n - x.br)}% de acerto</small></span><strong>${x.dom} dominadas</strong></div>`).join('')}<p class="hint">As rodadas seguintes só têm o que você não domina. Por isso, a nota pode cair: o que mostra avanço é o número de dominadas.</p></div>` : ''}
  ${tp.length ? `<div class="card"><h3>📌 Onde o funil está preso</h3>${tp.slice(0, 6).map(li).join('')}${tp.length > 6 ? `<details class="ce-lei"><summary><b>Outros assuntos</b> <small>${tp.length - 6}</small></summary>${tp.slice(6).map(li).join('')}</details>` : ''}</div>${ceIaCard(m.id)}` : ''}`;
}
/* o que está na tela: lista do funil, prova entregue ou prova em andamento */
function ceSimReg(s) { return s.v || (s.k ? ceVer('sim-' + s.m).q[s.k] : ceSimAnd(s.m, s.b)); }

/* ----- simulado do edital: lê o Pós-edital e diz o que dá para montar ----- */
/* assuntos da Central que uma linha do edital cita: a linha costuma juntar vários. Vale a melhor correspondência de cada trecho, a palavra que só existe no título de um assunto e o trecho curto coberto por título e subtítulo */
function ceEdLiga(m, C) {
  const dono = ceDono(m, C), l = m.topicos.filter(t => t.v).map(t => { const a = C.prepText(t.titulo).toksSet, z = C.prepText(t.sub).toksSet; return { id: t.id, a, ab: new Set([...a, ...z]) }; }), na = {}, nab = {};
  l.forEach(x => { x.a.forEach(w => { na[w] = (na[w] || 0) + 1; }); x.ab.forEach(w => { nab[w] = (nab[w] || 0) + 1; }); });
  const bom = w => w.length > 3 && !RX_GENERIC_1W.has(w) && !/^(lei|art|conceit|gera|regra|tipo|publi|fisca|contab|tribut|admin|direit|crime|outr|norma|analis|sistem|teori|nacion|financ)/.test(w);
  return (linha, partes) => {
    const s = new Set(), lrf = /responsabilidade fiscal|101\/2000|\blrf\b/i.test(linha), tk = C.prepText(linha).toksSet; partes.forEach(p => { const id = dono(p); if (id) s.add(id); });
    l.forEach(x => {
      if ([...x.a].some(w => na[w] === 1 && bom(w) && tk.has(w))) s.add(x.id);
      else if (partes.some(p => { const y = [...C.prepText(p).toksSet], h = y.filter(w => x.ab.has(w)); return y.length < 5 && h.length * 2 >= y.length && h.some(w => nab[w] === 1 && bom(w)); })) s.add(x.id);
      else if ((lrf && x.a.has('lrf')) || (x.a.size > 1 && [...x.a].every(w => tk.has(w)))) s.add(x.id);
    });
    return s;
  };
}
let CE_EDP = { k: '', v: null };
function ceEdPlano(b) {
  const ed = S.pos.edital, on = S.fase === 'pos' || !!S.pos.preparando, rows = on ? (ed.rows || []).filter(r => (r.materia || '').trim()) : [], em = ed.ementas || {}, k = b + JSON.stringify([rows.map(r => [r.materia, r.qtd, r.peso]), rows.map(r => (em[r.materia] || []).map(x => x.texto))]);
  if (CE_EDP.k === k) return CE_EDP.v;
  const C = rxEnsureCache(), l = rows.map(r => {
    const q = Math.max(0, Math.round(num(r.qtd))), ms = CENTRAL_INDICE.filter(m => ceNomes(m, [r.materia]).length), its = (em[r.materia] || []).map(x => String(x.texto || '').trim()).filter(Boolean), todos = ms.flatMap(m => m.topicos.filter(t => t.v)), ach = new Set(), fora = [];
    const ligas = ms.map(m => ceEdLiga(m, C));
    its.forEach(tx => { const ps = [tx, ...tx.split(/[;:,•]|\.\s|\s[–-]\s/).map(x => x.trim()).filter(x => x.length > 2 && x !== tx)]; let ok = 0; ligas.forEach(f => f(tx, ps).forEach(id => { ach.add(id); ok = 1; })); if (!ok) fora.push(tx); });
    const parte = its.length > 0 && fora.length <= its.length * 2 / 3, tops = parte ? todos.filter(t => ach.has(t.id)) : todos, disp = tops.reduce((s, t) => s + cePontos(t, b), 0);
    return { nome: r.materia.trim(), q, w: isNum(r.peso) && num(r.peso) > 0 ? num(r.peso) : 1, tem: ms.length > 0, parte, its: its.length, fora: parte ? fora : [], tops: tops.map(t => t.id), n: Math.min(q, disp) };
  });
  CE_EDP = { k, v: { l, n: l.reduce((s, x) => s + x.n, 0), q: l.reduce((s, x) => s + x.q, 0) } }; return CE_EDP.v;
}
function ceEdMonta(b) {
  const l = ceEdPlano(b).l.filter(x => x.n), us = new Set(), a = { ids: [], g: [], mt: l.map(x => x.nome), w: l.map(x => x.w), ed: S.pos.edital.nome || '' };
  l.forEach((x, i) => ceSimSorteia(x.tops, b, x.n, us).forEach(q => { a.ids.push(q); a.g.push(i); })); return a;
}

/* k vazio: começa ou continua a prova do estilo escolhido; k preenchido: abre uma prova já entregue */
async function ceSimAbrir(id, k, dif) {
  const b = ceSimEst(id), ed = id === 'edital', m = ceSimM(id), d = k ? ceVer('sim-' + id).q[k] : ceSimAnd(id, b);
  if (!ed && !d) { const f = ceFunil(id, b); if (!(f.dif.length + f.nao)) { ceFunAbrir(id); return; } }
  if (ed && !d && !ceEdPlano(b).n) { toast('Preencha no Pós-edital as matérias e a quantidade de questões.'); return; }
  const tops = d ? [...new Set(d.ids.map(x => x.split('|')[0]))].filter(t => (ceMeta(t) || {}).v) : ed ? [...new Set(ceEdPlano(b).l.filter(x => x.n).flatMap(x => x.tops))] : m.topicos.filter(t => t.v).map(t => t.id);
  const s = { m: id, b, k: k || '', fase: 'carrega', i: 0, t0: 0, f: '' }; CE.sm = s; UI.page = 'simulados'; UI.simAba = ed ? 'ed' : 'mat'; SIM_UI.activeId = null; render(); window.scrollTo(0, 0);
  try { await Promise.all(tops.map(ceCarregar)); } catch (e) { s.fase = 'erro'; if (CE.sm === s && UI.page === 'simulados') render(); return; }
  if (CE.sm !== s) return;
  if (!k) {
    const j = ceProg('sim-' + id).j; let a = ceSimAnd(id, b);
    if (a) { const v = a.ids.map((x, i) => ceSimQ(x) ? i : -1).filter(i => i >= 0); if (v.length < a.ids.length) { ['r', 'c', 'g', 'ids'].forEach(z => { if (a[z]) a[z] = v.map(i => a[z][i]); }); a = ceSimAnd(id, b); } } /* questão que saiu do site */
    if (!a) { const x = ed ? ceEdMonta(b) : { ids: ceSimMonta(m, b, dif), rd: ceFunil(id, b).rods.length + 1 }, t = Date.now(); if (!x.ids.length) { ceFunAbrir(id); return; } a = j['and-' + b] = Object.assign(x, { r: x.ids.map(() => null), c: x.ids.map(() => null), bc: b, ms: 0, ini: t, t }); save(); }
    s.i = Math.max(0, a.r.indexOf(null)); s.t0 = Date.now();
  }
  s.fase = k ? 'fim' : 'prova'; if (UI.page === 'simulados') { render(); window.scrollTo(0, 0); }
}
function ceSimTempo(a) { const s = CE.sm, n = Date.now(); a.ms += Math.min(n - s.t0, CE_TETO_MS); s.t0 = n; a.t = n; }
function ceSimMarcar(v) { const s = CE.sm, a = s && s.fase === 'prova' && ceSimAnd(s.m, s.b); if (!a) return; ceSimTempo(a); a.r[s.i] = a.r[s.i] === v ? null : v; if (a.r[s.i] === null && a.c) a.c[s.i] = null; save(); simRenderKeepScroll(); }
/* grau de certeza: opcional, só depois de responder; tocar de novo desmarca */
function ceSimCerteza(v) { const s = CE.sm, a = s && s.fase === 'prova' && ceSimAnd(s.m, s.b); if (!a || a.r[s.i] === null) return; if (!a.c) a.c = a.ids.map(() => null); ceSimTempo(a); a.c[s.i] = a.c[s.i] === v ? null : v; save(); simRenderKeepScroll(); }
function ceSimIr(i) { const s = CE.sm, a = s && s.fase === 'prova' && ceSimAnd(s.m, s.b); if (!s) return; if (a) { ceSimTempo(a); save(); } s.i = i; render(); window.scrollTo(0, 0); }
/* na correção dá para ver só uma parte das questões */
const CE_SIMF = { '': ['Todas', () => true], err: ['Erradas', (o) => o === '0'], cerr: ['Errei com certeza', (o, c) => o === '0' && c === 'c'], xac: ['Acertei no chute', (o, c) => o === '1' && c === 'x'], br: ['Em branco', (o) => o === '-'] };
function ceSimLista(a, f) { return a.ids.map((_, i) => i).filter(i => !f || CE_SIMF[f][1](a.o[i], (a.c || '')[i])); }
function ceSimViz(a, d) { const s = CE.sm, l = ceSimLista(a, s.fase === 'corrige' ? s.f : ''), v = l[l.indexOf(s.i) + d]; return v === undefined ? -1 : v; }
function ceSimRever(f) { const s = CE.sm, d = ceSimReg(s), l = ceSimLista(d, f); s.f = f; ceSimFase('corrige', l[0]); }
/* sai da prova guardando o tempo; ao trocar de menu também */
function ceSimSolta() { const s = CE.sm, a = s && ceSimAnd(s.m, s.b); if (a && s.fase === 'prova') { ceSimTempo(a); save(); } CE.sm = null; }
function ceSimPausar() { ceSimSolta(); render(); window.scrollTo(0, 0); }
function ceSimFase(f, i) { CE.sm.fase = f; CE.sm.i = i || 0; render(); window.scrollTo(0, 0); }
function ceSimEntregar() {
  const s = CE.sm, a = s && s.fase === 'prova' && ceSimAnd(s.m, s.b); if (!a) return; const br = a.r.filter(x => x === null).length;
  if (br === a.r.length) { toast('Responda pelo menos uma questão antes de entregar.'); return; }
  confirmar(`${br ? `Você deixou <b>${br} ${br === 1 ? 'questão' : 'questões'} em branco</b>. Em branco não vale ponto na nota.<br><br>` : ''}Depois de entregar, não dá para mudar as respostas.`, ceSimFechar, 'Entregar', 'Entregar o simulado?');
}
function ceSimFechar() {
  const s = CE.sm, a = s && s.fase === 'prova' && ceSimAnd(s.m, s.b); if (!a) return; ceSimTempo(a);
  const l = a.ids.map(ceSimQ), o = l.map((x, i) => !x || a.r[i] === null ? '-' : ceGrava(x.top, x.q, a.r[i]) ? '1' : '0').join(''), p = ceProg('sim-' + s.m), t = Date.now();
  p.q[a.ini] = Object.assign({ ids: a.ids, r: a.r, o, c: a.ids.map((_, i) => (a.c || [])[i] || '-').join(''), a: o.split('1').length - 1, n: o.length, bc: a.bc, ce: l.every(x => x && x.q.tipo === 'CE') ? 1 : 0, ms: a.ms, t }, a.mt ? { mt: a.mt, w: a.w, g: a.g, ed: a.ed } : { rd: a.rd || 1 }); p.j['and-' + s.b] = { fim: 1, t };
  s.k = String(a.ini); save(); ceSimFase('fim');
}
function ceSimDescartar(id) { confirmar('As respostas desta prova serão apagadas e não contam no desempenho.', () => { ceProg('sim-' + id).j['and-' + ceSimEst(id)] = { fim: 1, t: Date.now() }; save(); simRenderKeepScroll(); }, 'Descartar', 'Descartar o simulado?'); }
/* acertos e total por matéria do edital */
function ceSimPorMat(d) { const l = d.mt.map((nome, i) => ({ nome, w: d.w[i], a: 0, n: 0, br: 0 })); d.g.forEach((g, i) => { l[g].n++; if (d.o[i] === '1') l[g].a++; if (d.o[i] === '-') l[g].br++; }); return l.filter(x => x.n); }
function ceSimLancar() {
  const s = CE.sm, d = s && ceProg('sim-' + s.m).q[s.k]; if (!d || d.l) return; const crono = DR.t.run, tot = crono ? 0 : d.ms / 60000, l = d.mt ? ceSimPorMat(d) : [{ nome: ceMat(s.m).nome, a: d.a, n: d.n, br: d.o.split('-').length - 1 }], rot = d.mt ? 'Simulado do edital' : 'Simulado geral';
  l.filter(x => x.n > x.br).forEach(x => {
    const materia = canonMateria(x.nome); ensureMateria(materia);
    S.diario.push({ materia, aula: '', assunto: rot, forma: 'Avulso', pi: '', pf: '', vi: '', vf: '', vmin: '', data: todayISO(), min: crono ? 0 : Math.max(.1, Math.round(tot * x.n / d.n * 10) / 10), q: x.n - x.br, a: x.a, obs: 'Central de Estudos · ' + rot.toLowerCase(), taskId: null, fim: false, ts: Date.now(), id: uid() });
  });
  d.l = 1; d.t = Date.now(); syncStatus(); save(); simRenderKeepScroll(); toast('✅ Simulado lançado no Diário.');
}
function ceSimNotas(l) { return l.slice(-5).map(x => `<b>${cePct(x.a, x.n)}%</b> <small class="mu">(${fmtDate(tsISO(+x.k))})</small>`).join(' → '); }
/* troca de estilo durante a prova: a atual fica salva e abre a do outro estilo */
function ceSimTroca(b) { const s = CE.sm, a = s && ceSimAnd(s.m, s.b); if (!s || s.b === b) return; if (a) ceSimTempo(a); ceSimSetEst(b, s.m); ceSimAbrir(s.m); }
/* do resultado para o assunto, na Central */
function ceSimAssunto(id) { CE.sm = null; nav('central'); ceAbrir(id); }
/* da página da matéria para o cartão dela no menu Simulados */
function ceSimMenu(id) { CE.sm = null; SIM_UI.activeId = null; UI.simAba = 'mat'; nav('simulados'); const el = document.getElementById('ceSm-' + id); if (el) el.scrollIntoView({ block: 'center' }); }

/* ----- certeza × acerto: soma das provas entregues ----- */
function ceCertSoma(ds, tops) { const z = { c: { q: 0, a: 0 }, p: { q: 0, a: 0 }, x: { q: 0, a: 0 } }; ds.forEach(d => d.ids.forEach((id, i) => { const y = z[(d.c || '')[i]]; if (!y || d.o[i] === '-' || (tops && !tops.has(id.split('|')[0]))) return; y.q++; if (d.o[i] === '1') y.a++; })); return z; }
function ceCertDe(m) { return ceCertSoma((m ? [m.id] : CENTRAL_INDICE.map(x => x.id)).concat('edital').flatMap(id => ceSimFeitos(id)), m && new Set(m.topicos.map(t => t.id))); }
function ceCertCard(z, rever) {
  if (!(z.c.q + z.p.q + z.x.q)) return ''; const ec = z.c.q - z.c.a, xa = z.x.a, bt = (f, t) => rever ? ` <button type="button" class="ce-link" onclick="ceSimRever('${f}')">${t}</button>` : '';
  return `<div class="card"><h3>🧠 Certeza e acerto</h3>${Object.keys(CE_CERT).filter(k => z[k].q).map(k => { const p = cePct(z[k].a, z[k].q); return `<div class="sim-bi-bar" style="margin-top:12px"><div class="sim-bi-bar-top"><b>${CE_CERT[k][1]} ${CE_CERT[k][0]}</b><span>${p}% · ${z[k].a} de ${z[k].q}</span></div><div class="sim-bi-track"><div class="sim-bi-fill" style="width:${p}%;background:${CE_COR[ceFaixa(p)]}"></div></div></div>`; }).join('')}
  ${ec ? `<p style="margin-top:14px"><b>${ec} ${ec === 1 ? 'erro' : 'erros'} com certeza.</b> É o que mais merece revisão: você aprendeu a regra de um jeito errado.${bt('cerr', 'Rever agora')}</p>` : ''}${xa ? `<p style="margin-top:10px"><b>${xa} ${xa === 1 ? 'acerto' : 'acertos'} no chute.</b> Contam na nota, mas o assunto ainda não está firme.${bt('xac', 'Conferir')}</p>` : ''}</div>`;
}

/* aba "Por matéria" do menu Simulados */
function ceSimBts(id, r, u) { return `<div class="head-actions" style="flex-wrap:wrap;margin-top:auto"><button class="btn-primary btn-sm" onclick="ceSimAbrir('${id}')">${r ? 'Continuar' : u ? 'Fazer outro' : 'Começar'} →</button>${r ? `<button class="btn-sec btn-sm" onclick="ceSimDescartar('${id}')">Descartar</button>` : ''}${u ? `<button class="btn-sec btn-sm" onclick="ceSimAbrir('${id}','${u.k}')">Último resultado</button>` : ''}</div>`; }
function ceSimProg(r, n) { return r ? `<div class="sim-prog"><div style="width:${Math.round(r / n * 100)}%"></div></div><p class="mu" style="margin:0">Em andamento: <b>${r} de ${n}</b> respondidas</p>` : ''; }
function ceSimHub() {
  const b = ceSimEst(), meus = new Set(minhasMaterias().map(semAcento)), mats = CENTRAL_INDICE.filter(m => m.topicos.some(t => t.v)).sort((x, y) => meus.has(semAcento(y.nome)) - meus.has(semAcento(x.nome)));
  return `<div class="card"><div class="ce-est"><b>Estilo da prova</b>${ceSimEstBts(b, x => `ceSimSetEst('${x}')`)}</div><p style="margin-top:12px"><b>${b}:</b> ${CE_EST[b]}</p><p class="hint" style="margin:6px 0 0">A primeira rodada traz todas as questões da matéria neste estilo. O que você acerta com certeza sai, e a rodada seguinte fica só com o que falta dominar. É longa, então pause e continue quando quiser.</p></div>
  <div class="sim-grid">${mats.map(m => {
    const f = ceFunil(m.id, b), a = ceSimAnd(m.id, b), r = a ? a.r.filter(x => x !== null).length : 0, pend = f.dif.length + f.nao, feito = f.dom.length + f.dif.length > 0;
    return `<div class="sim-hub-card" id="ceSm-${m.id}" style="cursor:default"><div class="sim-hub-top"><h3 class="sim-hub-title">${m.ico} ${esc(m.nome)}</h3>${meus.has(semAcento(m.nome)) ? '<span class="pill b">no seu plano</span>' : ''}</div><p class="sim-hub-sub">${f.tot} questões · ${m.topicos.filter(t => t.v).length} assuntos · estilo ${b}</p>
    ${feito ? `<div>${ceFunBarra(f)}</div>` : ''}${r ? ceSimProg(r, a.ids.length) : ''}<p style="margin:0">${f.rods.length ? ceFunNotas(f) : feito || r ? '' : '<span class="mu">Ainda não feito neste estilo</span>'}</p>
    <div class="head-actions" style="flex-wrap:wrap;margin-top:auto">${r || pend ? `<button class="btn-primary btn-sm" onclick="ceSimAbrir('${m.id}')">${r ? 'Continuar' : f.rods.length ? `Rodada ${f.rods.length + 1} (${pend})` : 'Começar'} →</button>` : '<span class="pill b">🏆 Tudo dominado</span>'}${feito ? `<button class="btn-sec btn-sm" onclick="ceFunAbrir('${m.id}')">Ver funil</button>` : ''}${r ? `<button class="btn-sec btn-sm" onclick="ceSimDescartar('${m.id}')">Descartar</button>` : ''}</div></div>`;
  }).join('')}</div>`;
}/* aba "Meu edital" */
function ceEdHub() {
  const e = S.pos.edital, b = ceSimEst('edital'), p = ceEdPlano(b), a = ceSimAnd('edital', b), r = a ? a.r.filter(x => x !== null).length : 0, l = ceSimFeitos('edital', b), u = l[l.length - 1], ir = `<button class="btn-sec btn-sm" onclick="UI.tab.pos='edital';nav('pos')">${p.l.length ? 'Ajustar no Pós-edital' : 'Abrir o Pós-edital'}</button>`;
  if (!p.l.length && !r && !u) return `<div class="card" style="text-align:center"><div class="ce-gic">🧾</div><h3>Monte um simulado igual à sua prova</h3><p style="margin:10px auto 16px;max-width:560px;line-height:1.6">Preencha no Pós-edital as matérias, a quantidade de questões de cada uma e os tópicos. O simulado sai com essa mesma divisão.</p>${ir}</div>`;
  const fora = p.l.filter(x => x.fora.length), out = e.banca && !CE_EST[e.banca];
  return `<div class="card"><div class="ce-dl1"><h3>🧾 ${esc(e.nome || 'Simulado do meu edital')}</h3>${ir}</div><div class="ce-est" style="margin-top:14px"><b>Estilo da prova</b>${ceSimEstBts(b, x => `ceSimSetEst('${x}','edital')`)}</div><p style="margin-top:12px"><b>${b}:</b> ${CE_EST[b]}${out ? ` Ainda não há questões no estilo ${e.banca === 'Outra' ? 'da sua banca' : esc(e.banca)}, por isso vale o formato mais próximo.` : ''}</p>
  ${r ? `<div style="margin:14px 0">${ceSimProg(r, a.ids.length)}</div>` : `<p style="margin:14px 0"><b>${p.n} ${p.n === 1 ? 'questão' : 'questões'}</b>${p.n < p.q ? ` das ${p.q} do edital. A tabela mostra o que falta.` : ', como no edital.'}</p>`}
  ${l.length ? `<p>${l.length === 1 ? 'Sua nota' : 'Suas notas'}: ${ceSimNotas(l)}</p>` : ''}${p.n || r || u ? ceSimBts('edital', r, u) : ''}</div>
  ${p.l.length ? `<div class="card"><h3>📋 Como o simulado é dividido</h3>${p.l.map(x => `<div class="ce-pt"><span><b>${esc(x.nome)}</b><small>${!x.tem ? 'Matéria ainda sem questões na Central' : !x.q ? 'Falta informar a quantidade de questões no Pós-edital' : `${x.parte ? `${x.tops.length} ${x.tops.length === 1 ? 'assunto ligado' : 'assuntos ligados'} aos tópicos do edital` : x.its ? 'Matéria inteira: poucos tópicos do edital foram reconhecidos' : 'Matéria inteira: não há tópicos cadastrados'}${x.n < x.q ? `. Só há ${x.n} questões neste estilo` : ''}`}</small></span><strong>${x.q ? `${x.n} de ${x.q}` : '—'}</strong></div>`).join('')}
  ${fora.length ? `<details class="ce-lei" style="margin-top:14px"><summary><b>Tópicos do edital não reconhecidos</b> <small>${fora.reduce((s, x) => s + x.fora.length, 0)}</small></summary><p class="hint">Não têm assunto correspondente na Central, ou o nome é diferente demais. Eles não entram no simulado.</p>${fora.map(x => `<p><b>${esc(x.nome)}</b></p><ul>${x.fora.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`).join('')}</details>` : ''}</div>` : ''}`;
}
function ceSimTela() {
  const s = CE.sm, m = ceSimM(s.m), a = ceSimReg(s), topo = `<button type="button" class="btn-sec btn-sm" style="margin-bottom:10px" onclick="ceSimPausar()">← Simulados</button>`;
  if (s.fase === 'erro') return `<div class="container">${topo}<div class="empty">Não foi possível carregar o simulado. Verifique a internet.<br><br><button class="btn-primary" onclick="ceSimAbrir('${s.m}','${s.k}')">Tentar de novo</button></div></div>`;
  if (s.fase === 'carrega') return `<div class="container">${topo}<div class="empty">Preparando o simulado…</div></div>`;
  if (s.fase === 'funil') return `<div class="container">${ceFunTela(m)}</div>`;
  if (!a) { CE.sm = null; return pageSimulados(); } /* entregue ou descartado em outro aparelho */
  return `<div class="container">${s.fase === 'fim' ? topo + ceSimFim(m, a) : ceSimQuestao(m, a, s.fase === 'corrige')}</div>`;
}
/* a mesma tela serve para a prova e para a correção; os números aparecem de 30 em 30 */
function ceSimQuestao(m, a, cor) {
  const s = CE.sm, l = ceSimLista(a, cor ? s.f : ''), pos = Math.max(0, l.indexOf(s.i)), n = l.length, x = ceSimQ(a.ids[s.i]), r = a.r[s.i], ult = pos + 1 >= n, feitas = a.r.filter(v => v !== null).length, tp = ceMeta(a.ids[s.i].split('|')[0]), bl = Math.floor(pos / 30) * 30, mat = a.mt ? a.mt[a.g[s.i]] : m.nome, ct = (a.c || [])[s.i], volta = s.v ? `ceFunAbrir('${s.m}')` : "ceSimFase('fim')";
  const num = l.slice(bl, bl + 30).map(i => { const st = cor ? { 1: 'ok', 0: 'bad' }[a.o[i]] || '' : a.r[i] !== null ? 'feita' : ''; return `<button type="button" class="${st}${i === s.i ? ' on' : ''}" ${i === s.i ? 'aria-current="true"' : ''} aria-label="Questão ${i + 1}: ${cor ? { 1: 'certa', 0: 'errada' }[a.o[i]] || 'em branco' : a.r[i] !== null ? 'respondida' : 'sem resposta'}" onclick="ceSimIr(${i})">${i + 1}</button>`; }).join('');
  const vz = cor ? -1 : a.r.indexOf(null, s.i + 1) >= 0 ? a.r.indexOf(null, s.i + 1) : a.r.indexOf(null), blocos = n > 30 ? `<div class="ce-bl"><button type="button" class="btn-sec btn-sm" ${bl ? '' : 'disabled'} aria-label="30 anteriores" onclick="ceSimIr(${l[bl - 30]})">‹</button><span>${bl + 1} a ${Math.min(n, bl + 30)} de ${n}</span><button type="button" class="btn-sec btn-sm" ${bl + 30 < n ? '' : 'disabled'} aria-label="30 seguintes" onclick="ceSimIr(${l[bl + 30]})">›</button>${feitas && vz >= 0 && vz !== s.i ? `<button type="button" class="ce-link" onclick="ceSimIr(${vz})">Próxima sem resposta</button>` : ''}</div>` : '';
  const filt = cor ? `<div class="ce-est"><div class="ds-tabs" style="flex-wrap:wrap" role="group" aria-label="Quais questões ver">${Object.keys(CE_SIMF).map(f => [f, ceSimLista(a, f).length]).filter(y => !y[0] || y[1]).map(([f, q]) => `<button type="button" class="${f === s.f ? 'on' : ''}" aria-pressed="${f === s.f}" onclick="ceSimRever('${f}')">${CE_SIMF[f][0]} (${q})</button>`).join('')}</div></div>` : `<div class="ce-est">${ceSimEstBts(s.b, y => `ceSimTroca('${y}')`)}<small class="mu">Trocar o estilo abre outra prova. Esta fica salva.</small></div>`;
  const cert = !x ? '' : cor ? (CE_CERT[ct] ? `<p class="ce-cr">${CE_CERT[ct][1]} Você marcou: <b>${CE_CERT[ct][0].toLowerCase()}</b></p>` : '') : `<div class="ce-cert"><span>${r === null ? 'Depois de responder, diga o quanto você sabia:' : 'O quanto você sabia?'}</span><div>${Object.keys(CE_CERT).map(k => `<button type="button" class="${ct === k ? 'on' : ''}" aria-pressed="${ct === k}" ${r === null ? 'disabled' : ''} onclick="ceSimCerteza('${k}')">${CE_CERT[k][1]} ${CE_CERT[k][0]}</button>`).join('')}</div>${a.mt ? '' : '<small>Se acertar com certeza, a questão sai das próximas rodadas.</small>'}</div>`;
  const meio = !x ? '<div class="ce-enun">Esta questão foi retirada do site depois do seu simulado.</div>' : `<div class="ce-enun">${ceEnun(x.q, cor)}</div>${ceOps(x.q, cor, r, r, 'ceSimMarcar')}${cert}${cor ? ceVered(x.db, x.q, r) : ''}`;
  const ant = `<button class="btn-sec" ${pos ? '' : 'disabled'} onclick="ceSimIr(${pos ? l[pos - 1] : 0})">← Anterior</button>`, fc = cor && x && x.q.k ? `<button class="btn-sec" onclick="ceFlash('${x.q.k}','${x.top}')">${ceVer(x.top).c[x.q.k] ? '✅ Nos seus Flashcards (remover)' : '🃏 Flashcards'}</button>` : '';
  return `<div class="ce-q">${filt}${blocos}<div class="ce-num">${num}</div><div class="card">
  <div class="ce-qh"><strong>${s.i + 1}<sub>de ${a.ids.length}</sub></strong><span><b>${cor ? (a.mt ? esc(mat) + ' · ' : '') + esc(tp ? tp.titulo : '') : (a.mt ? 'Simulado do edital · ' : `Rodada ${a.rd || 1} · `) + esc(mat)}</b><small>${x ? `Questão inédita · Estilo ${x.q.b} · ${x.q.tipo === 'CE' ? 'Certo ou Errado' : 'Múltipla escolha'}` : ''}</small></span><span class="ce-pl">${cor ? `<button type="button" class="ce-link" onclick="${volta}">${s.v ? 'Voltar ao funil' : 'Ver resultado'}</button>` : `<span>${feitas}/${a.ids.length} respondidas</span><button type="button" class="ce-link" onclick="ceSimPausar()">Pausar</button>`}</span></div>
  ${meio}
  <div class="ce-qf">${ant}${fc}${cor ? (ult ? `<button class="btn-primary" onclick="${volta}">${s.v ? 'Voltar ao funil' : 'Ver resultado'}</button>` : `<button class="btn-primary" onclick="ceSimIr(${l[pos + 1]})">Próxima →</button>`) : `${ult ? '' : '<button type="button" class="ce-link" onclick="ceSimEntregar()">Entregar agora</button>'}${ult ? '<button class="btn-primary" onclick="ceSimEntregar()">Entregar simulado</button>' : `<button class="btn-primary" onclick="ceSimIr(${l[pos + 1]})">Próxima →</button>`}`}</div></div>
  ${cor ? '' : '<p class="hint" style="text-align:center">Para deixar em branco, toque de novo na opção marcada. Dá para trocar qualquer resposta até entregar.</p>'}</div>`;
}
function ceSimFim(m, d) {
  const p = cePct(d.a, d.n), f = ceFaixa(p), br = d.o.split('-').length - 1, er = d.n - d.a - br, l = ceSimFeitos(m.id, d.bc), g = {}, pg = {}, z = ceCertSoma([d]), xa = z.x.a, fu = d.mt ? null : ceFunil(m.id, d.bc), sai = d.ids.filter((_, i) => d.o[i] === '1' && (d.c || '')[i] === 'c').length, pend = fu ? fu.dif.length + fu.nao : 0;
  d.ids.forEach((x, i) => { const t = x.split('|')[0], y = g[t] || (g[t] = { t, a: 0, n: 0 }), q = ceSimQ(x), k = d.o[i] === '0' && q && cePeg(q.q, d.r[i]); y.n++; if (d.o[i] === '1') y.a++; if (k) pg[k] = (pg[k] || 0) + 1; });
  const pc = t => cePct(g[t.id].a, g[t.id].n), ts = Object.keys(g).map(ceMeta).filter(Boolean).sort((a, b) => pc(a) - pc(b) || g[b.id].n - g[a.id].n), cx = [['Rever primeiro', 'bad', 0], ['Acertou uma parte', 'warn', 1], ['Está bem', 'ok', 2]], pm = d.mt ? ceSimPorMat(d) : [], pesos = new Set(pm.map(x => x.w)).size > 1, pt = Object.entries(pg).sort((a, b) => b[1] - a[1]).slice(0, 3);
  return `<div class="card ce-nvc"><div class="ce-dl1"><h3>🏁 ${d.mt ? 'Resultado' : `Rodada ${d.rd || 1}`}: ${esc(d.mt ? d.ed || 'simulado do edital' : m.nome)}</h3><em class="sim-chip ${CE_FAIXA[f][1]}">${CE_FAIXA[f][0]}</em></div>
  <div class="ce-nota"><strong>${p}%</strong><span><b>${d.a} de ${d.n} acertos</b><small>${er} ${er === 1 ? 'errada' : 'erradas'} · ${br} em branco · ${fmt(d.ms / 60000, 0)} min · estilo ${esc(d.bc)}</small>${d.ce ? `<small>Nota líquida, com um erro anulando um acerto: <b>${d.a - er} de ${d.n}</b></small>` : ''}${pesos ? `<small>Com os pesos do edital: <b>${cePct(pm.reduce((s, x) => s + x.a * x.w, 0), pm.reduce((s, x) => s + x.n * x.w, 0))}%</b></small>` : ''}${xa ? `<small>Sem contar os chutes: <b>${cePct(d.a - xa, d.n)}%</b></small>` : ''}</span></div>
  ${d.mt && l.length > 1 ? `<p>Suas notas no estilo ${esc(d.bc)}: ${ceSimNotas(l)}</p>` : ''}
  <div class="head-actions" style="flex-wrap:wrap"><button class="btn-primary" onclick="ceSimRever('${er ? 'err' : ''}')">${er ? 'Ver as erradas' : 'Ver a correção'} →</button>${er ? '<button class="btn-sec" onclick="ceSimRever(\'\')">Ver todas</button>' : ''}${d.l ? '' : '<button class="btn-sec" onclick="ceSimLancar()">✅ Lançar no Diário</button>'}</div></div>
  ${fu ? `<div class="card"><h3>🔻 Funil do simulado</h3><p style="margin:10px 0 14px">${sai ? `<b>${sai} ${sai === 1 ? 'questão saiu' : 'questões saíram'}</b> nesta rodada: você acertou com certeza.` : 'Nenhuma questão saiu nesta rodada. Sai a que você acerta e marca <b>Tinha certeza</b>.'}</p>${ceFunBarra(fu)}<div class="head-actions" style="flex-wrap:wrap;margin-top:14px">${pend ? `<button class="btn-primary btn-sm" onclick="ceSimAbrir('${m.id}')">${ceSimAnd(m.id, d.bc) ? 'Continuar a rodada' : `Rodada ${fu.rods.length + 1} (${pend})`} →</button>` : '<span class="pill b">🏆 Tudo dominado</span>'}<button class="btn-sec btn-sm" onclick="ceFunAbrir('${m.id}')">Ver a análise do funil</button></div></div>` : ''}
  ${pm.length ? `<div class="card"><h3>📚 Por matéria</h3>${pm.slice().sort((a, b) => a.a / a.n - b.a / b.n).map(x => { const y = cePct(x.a, x.n); return `<div class="sim-bi-bar" style="margin-top:12px"><div class="sim-bi-bar-top"><b>${esc(x.nome)}</b><span>${y}% · ${x.a} de ${x.n}</span></div><div class="sim-bi-track"><div class="sim-bi-fill" style="width:${y}%;background:${CE_COR[ceFaixa(y)]}"></div></div></div>`; }).join('')}</div>` : ''}
  ${ceCertCard(z, 1)}
  <div class="card ce-nvc"><h3>📌 O que corrigir, por assunto</h3><div class="ce-nvr">${cx.map(([nome, c, fx]) => { const y = ts.filter(t => ceFaixa(pc(t)) === fx); return y.length ? `<div class="${c}"><b>${nome} <span>${y.length}</span></b><ul>${y.map(t => `<li><button type="button" onclick="ceSimAssunto('${t.id}')">${esc(t.titulo)} (${g[t.id].a}/${g[t.id].n}) →</button></li>`).join('')}</ul></div>` : ''; }).join('')}</div>
  ${pt.length ? `<p><b>Pegadinhas em que você mais caiu:</b> ${pt.map(([k, v]) => `${CE_PEG[k][0].toLowerCase()} (${v})`).join(', ')}.</p>` : ''}
  <p class="hint">${d.mt ? 'Com poucas questões em um assunto, a nota da matéria diz mais do que a do assunto. ' : ''}O que você respondeu já entrou em Meu desempenho.${z.c.q + z.p.q + z.x.q ? '' : ' No próximo, marque o quanto você sabia em cada questão: a análise mostra os erros com certeza e os acertos no chute.'}</p></div>`;
}

/* ================= MEU DESEMPENHO =================
   Junta o que a pessoa já fez no site: questões da Central, nivelamento, Diário e a estatística do TEC importada no Raio X.
   Os simulados específicos do menu Simulados ficam de fora: cada um cobre só um recorte (jurisprudência, um concurso), não a matéria inteira.
   As fontes aparecem separadas. O Diário só entra na estimativa quando não há TEC, porque a pessoa costuma lançar lá as mesmas questões. */
const CE_FAIXA = [['Dar mais atenção', 'bad'], ['Reforçar', 'warn'], ['Vai bem', 'ok'], ['Sem dados', '']];
const CE_COR = ['var(--danger)', 'var(--warning)', 'var(--ok)', 'var(--border)'];
const CE_NIVPCT = [25, 50, 75, 95];
const CE_GENERICAS = { contabilidade: 'cg', administracao: '', direito: '', legislacao: '', matematica: '' }; /* nome solto demais para valer em várias matérias */
function ceFaixa(p) { return p === null ? 3 : p < 60 ? 0 : p < 80 ? 1 : 2; }
function cePct(a, q) { return q ? Math.round(Math.min(1, a / q) * 100) : null; }
/* média ponderada: cada fonte pesa pelo número de questões, até um teto; abaixo de 5 não dá para dizer nada */
function ceEstima(l) { l = l.filter(x => x[0] !== null && x[1] > 0); const w = l.reduce((s, x) => s + x[1], 0); return w < 5 ? null : Math.round(l.reduce((s, x) => s + x[0] * x[1], 0) / w); }
function ceNomes(m, nomes) {
  const l = new Set(rxMatsRelacionadas(m.nome, nomes)); nomes.forEach(n => { if (rxMatsRelacionadas(n, [m.nome]).length) l.add(n); });
  const sigla = (m.nome.match(/\(([^)]+)\)/) || [])[1]; if (sigla) nomes.forEach(n => { if (rxNorm(n) === rxNorm(sigla)) l.add(n); });
  return [...l].filter(n => { const k = rxNorm(n); return !(k in CE_GENERICAS) || CE_GENERICAS[k] === m.id; }).filter(n => m.id !== 'const' || !/reforma/i.test(n)).filter(n => m.id !== 'cp' || /publica/.test(rxNorm(n))).filter(n => m.id !== 'cc' || /custo/i.test(n)).filter(n => m.id === 'cc' || m.id === 'cg' || !/custos/i.test(n) || !/^contabilidade/i.test(n));
}
/* cada assunto do TEC ou do Diário conta para um só assunto da Central: o que divide com ele as palavras mais raras da matéria */
function ceDono(m, C) {
  const l = m.topicos.filter(t => t.v).map(t => ({ id: t.id, a: C.prepText(t.titulo), b: C.prepText(t.sub) })), n = {}; l.forEach(x => new Set([...x.a.toksSet, ...x.b.toksSet]).forEach(w => { n[w] = (n[w] || 0) + 1; }));
  return txt => {
    const p = C.prepText(txt); let id = '', mx = 0;
    l.forEach(x => { const sa = rxScorePrepped(x.a, p), sb = rxScorePrepped(x.b, p); let ig = 0; p.toksSet.forEach(w => { if (x.a.toksSet.has(w)) ig++; }); if (sa < (ig > 1 ? .5 : .6) && sb < .7) return; let s = 0; p.toksSet.forEach(w => { const r = Math.log(1 + l.length / (n[w] || 1)); if (x.a.toksSet.has(w)) s += r; else if (x.b.toksSet.has(w)) s += r * .6; }); if (s && sa >= .96) s += 9; if (s > mx) { mx = s; id = x.id; } });
    return id;
  };
}
function ceDados(m) {
  const sg = ceSimFeitos(m.id).pop() || null;
  const C = rxEnsureCache(), nv = ceVer('niv-' + m.id).q, tecs = (S.raiox && S.raiox.tec && S.raiox.tec.materias) || [], custom = ((S.raiox || {}).tecMap || {})[rxNorm(m.nome)];
  const tn = Array.isArray(custom) && custom.length ? custom : ceNomes(m, tecs.map(x => x.nome)), tm = tecs.filter(x => tn.includes(x.nome));
  const dia = typeof DIAR === 'function' ? DIAR() : DIA(), dn = new Set(ceNomes(m, [...new Set(dia.map(e => e.materia).filter(Boolean))])), meu = dia.filter(e => dn.has(e.materia)), ag = {};
  const fora = meu.filter(e => !/^Central de Estudos/.test(e.obs || '') && num(e.q) > 0);
  fora.forEach(e => { const k = String(e.assunto || e.aula || '').trim(); if (k) { const x = ag[k] || (ag[k] = { q: 0, a: 0 }); x.q += num(e.q); x.a += num(e.a); } });
  const d = { m, tec: { q: 0, a: 0 }, dia: { q: 0, a: 0, h: meu.reduce((s, e) => s + num(e.min), 0) / 60, l: meu }, cen: { q: 0, a: 0 }, sg, dif: [0, 1, 2, 3].map(() => ({ q: 0, a: 0 })), peg: {} };
  tm.forEach(x => { d.tec.q += num(x.q); d.tec.a += num(x.a); }); fora.forEach(e => { d.dia.q += num(e.q); d.dia.a += num(e.a); });
  const dono = ceDono(m, C), casT = {}, casD = {};
  tm.forEach(x => (x.topics || []).forEach(k => { const id = num(k.q) > 0 && dono(k.n); if (id) (casT[id] = casT[id] || []).push(Object.assign({ mat: x.nome }, k)); }));
  /* no TEC o assunto-pai já soma os filhos: fica só o de cima */
  Object.keys(casT).forEach(id => { casT[id] = casT[id].filter(k => !casT[id].some(p => p !== k && p.mat === k.mat && String(k.h).startsWith(p.h + '.'))); });
  Object.keys(ag).forEach(k => { const id = dono(k); if (id) (casD[id] = casD[id] || []).push(k); });
  d.tops = m.topicos.filter(t => t.v).map(t => {
    const r = Object.values(ceVer(t.id).q), x = { id: t.id, t: t.titulo, q: r.length, a: r.filter(v => v.ok).length, tot: t.nq, nv: nv[t.id] ? nv[t.id].r : null, tec: null, dia: { q: 0, a: 0 } };
    r.forEach(v => { const f = d.dif[v.d || 2]; f.q++; if (v.ok) f.a++; }); cePegTot(t.id).forEach(([k, n]) => { d.peg[k] = (d.peg[k] || 0) + n; }); d.cen.q += x.q; d.cen.a += x.a;
    const ts = casT[t.id]; if (ts) x.tec = { n: ts.map(k => k.n).join(', '), q: ts.reduce((s, k) => s + num(k.q), 0), a: ts.reduce((s, k) => s + num(k.a), 0) };
    (casD[t.id] || []).forEach(k => { x.dia.q += ag[k].q; x.dia.a += ag[k].a; });
    const te = x.tec && x.tec.q >= 10, di = !te && x.dia.q >= 10; x.alem = x.q >= 5 || te || di;
    x.est = ceEstima([[cePct(x.a, x.q), Math.min(x.q, 24)], [x.nv === null ? null : CE_NIVPCT[x.nv], 6], [te ? cePct(x.tec.a, x.tec.q) : null, te ? Math.min(x.tec.q, 60) : 0], [di ? cePct(x.dia.a, x.dia.q) : null, Math.min(x.dia.q, 40)]]);
    return x;
  });
  const nl = d.tops.filter(x => x.nv !== null), soDia = !d.tec.q;
  d.ext = ceEstima([[cePct(d.tec.a, d.tec.q), Math.min(d.tec.q, 100)], [soDia ? cePct(d.dia.a, d.dia.q) : null, Math.min(d.dia.q, 60)]]); d.extq = d.tec.q + (soDia ? d.dia.q : 0);
  d.est = ceEstima([[cePct(d.cen.a, d.cen.q), Math.min(d.cen.q, 60)], [d.ext, d.ext === null ? 0 : Math.min(d.extq, 100)], [nl.length ? nl.reduce((s, x) => s + CE_NIVPCT[x.nv], 0) / nl.length : null, Math.min(nl.length * 2, 30)]]);
  d.tem = d.est !== null || d.dia.h > 0 || d.cen.q > 0 || d.extq > 0; return d;
}
/* de onde saiu o número, em uma linha */
function ceBase(x) {
  const l = []; if (x.q) l.push(`Central: ${x.a} de ${x.q}`); if (x.nv !== null) l.push(`Nivelamento: ${CE_RES[x.nv][0].toLowerCase()}`);
  if (x.tec) l.push(`TEC: ${cePct(x.tec.a, x.tec.q)}% em ${fmt(x.tec.q, 0)}${x.tec.q < 10 ? ' (pouco para contar)' : ''}`); if (x.dia.q) l.push(`Diário: ${cePct(x.dia.a, x.dia.q)}% em ${fmt(x.dia.q, 0)}`); return l.join(' · ');
}
function ceBaseM(d) {
  const l = []; if (d.cen.q) l.push(`Central: ${cePct(d.cen.a, d.cen.q)}% em ${d.cen.q}`); if (d.tec.q) l.push(`TEC: ${cePct(d.tec.a, d.tec.q)}% em ${fmt(d.tec.q, 0)}`);
  if (d.dia.q) l.push(`Diário: ${cePct(d.dia.a, d.dia.q)}% em ${fmt(d.dia.q, 0)}`); if (d.dia.h) l.push(`${fmt(d.dia.h, 1)} h estudadas`); if (d.sg) l.push(`Simulado ${d.sg.bc}, rodada ${d.sg.rd || 1}: ${cePct(d.sg.a, d.sg.n)}%`); return l.join(' · ') || 'Nada registrado ainda';
}
function ceLinha(nome, est, sub, fn) { const f = ceFaixa(est); return `<button type="button" class="ce-dl" onclick="${fn}"><span class="ce-dl1"><b>${esc(nome)}</b><em class="sim-chip ${CE_FAIXA[f][1]}">${CE_FAIXA[f][0]}${est === null ? '' : ` · ${est}%`}</em></span><span class="sim-bi-track"><span class="sim-bi-fill" style="display:block;width:${est || 0}%;background:${CE_COR[f]}"></span></span><small>${sub}</small></button>`; }
function ceHubAbas() { return `<div class="ds-toolbar"><div class="ds-tabs"><button class="${CE.pn ? '' : 'on'}" onclick="ceMatAbrir('')">📚 Matérias</button><button class="${CE.pn && !CE.pv ? 'on' : ''}" onclick="cePnAbrir('all')">📊 Meu desempenho</button><button class="${CE.pn && CE.pv ? 'on' : ''}" onclick="cePnAbrir('all',1)">🤖 Análise com IA</button></div></div>`; }
function cePnAbrir(k, ia) { CE.pn = k; CE.pv = ia ? 1 : 0; CE.sm = null; CE.top = ''; CE.ses = null; CE.nv = null; render(); window.scrollTo(0, 0); }
/* resumo na página da matéria; sem nenhum registro, não aparece */
function ceComoCard(d) {
  if (!d.tem) return ''; const f = ceFaixa(d.est), sug = d.ext !== null && d.extq >= 30 && !ceNivFeito(d.m) ? (d.ext < 60 ? 1 : d.ext < 80 ? 2 : 3) : 0;
  return `<div class="card"><div class="ce-dl1"><h3>📊 Como você está</h3><em class="sim-chip ${CE_FAIXA[f][1]}">${CE_FAIXA[f][0]}${d.est === null ? '' : ` · ${d.est}%`}</em></div><p style="margin:8px 0 12px">${ceBaseM(d)}</p>
  ${sug && sug !== ceNivel(d.m.id) ? `<p style="margin-bottom:12px">Pelas questões que você já registrou, o nível indicado é <b>${CE_NIVEIS[sug][0]} ${CE_NIVEIS[sug][1]}</b>. O nivelamento confirma assunto por assunto.</p>` : ''}
  <div class="head-actions" style="flex-wrap:wrap"><button class="btn-sec" onclick="cePnAbrir('${d.m.id}')">Ver meu desempenho →</button>${sug && sug !== ceNivel(d.m.id) ? `<button class="btn-sec" onclick="ceSetNivel('${d.m.id}',${sug})">Usar o nível ${CE_NIVEIS[sug][1]}</button>` : ''}</div></div>`;
}
function cePainel() {
  const tec = S.raiox && S.raiox.tec && S.raiox.tec.totalQ > 0, dicaTec = tec ? `<p class="hint">TEC: estatística importada em ${fmtDate(S.raiox.tec.updatedAt)}. Para atualizar, importe a planilha de novo no Raio X.</p>` : `<div class="av-bar"><span>Importe sua estatística do TEC para ela contar aqui.</span><button class="btn-sec btn-sm" onclick="nav('raiox')">Abrir o Raio X</button></div>`;
  const como = '<p class="hint">A estimativa junta questões da Central, nivelamento e TEC. Quanto mais questões, maior o peso. O Diário só entra quando não há TEC, para não contar a mesma questão duas vezes. As respostas dos simulados por matéria e do simulado do edital contam como questões da Central. Os simulados específicos não entram, porque cada um cobre só uma parte da matéria.</p>';
  if (CE.pn !== 'all') return cePainelMat(ceMat(CE.pn), dicaTec, como);
  const ds = CENTRAL_INDICE.map(ceDados), l = ds.filter(d => d.tem), meus = new Set(minhasMaterias()), noPlano = d => ceNomes(d.m, [...meus]).length > 0;
  const topo = `<div class="container">${head('📚 Central de Estudos', CE.pv ? 'O que priorizar, a partir dos seus números.' : 'Como você está em cada matéria e onde vale estudar primeiro.')}${ceHubAbas()}`;
  if (CE.pv) return `${topo}${ceIaCard('all')}</div>`;
  if (!l.length) return `${topo}<div class="card" style="text-align:center"><div class="ce-gic">📊</div><h3>Ainda não há o que mostrar</h3><p style="margin:10px auto 16px;max-width:540px;line-height:1.6">Resolva questões da Central, faça um nivelamento, registre seus estudos ou importe a estatística do TEC. O painel se monta sozinho.</p><button class="btn-primary" onclick="ceMatAbrir('')">Escolher uma matéria</button></div>${tec ? '' : dicaTec}</div>`;
  const s = k => l.reduce((a, d) => a + d.cen[k], 0), h = [...new Set(l.flatMap(d => d.dia.l))].reduce((a, e) => a + num(e.min), 0) / 60, plano = l.filter(noPlano), base = plano.some(d => d.tops.some(t => t.est !== null && t.est < 80)) ? plano : l;
  const at = ceFracos(base).slice(0, 6), or = l.slice().sort((a, b) => (a.est === null) - (b.est === null) || a.est - b.est);
  return `${topo}<div class="kpi-grid">${kpi('Questões na Central', s('q'), s('q') ? `${cePct(s('a'), s('q'))}% de acerto` : 'Nenhuma ainda')}${kpi('Tempo registrado', fmt(h, 1) + ' h', 'Nas matérias da Central')}${kpi('Questões no TEC', tec ? fmt(S.raiox.tec.totalQ, 0) : '—', tec ? `${cePct(S.raiox.tec.totalA, S.raiox.tec.totalQ)}% de acerto` : 'Não importado')}${kpi('Matérias com dados', `${l.length} de ${ds.length}`)}</div>
  ${at.length ? `<div class="card"><h3>🎯 Onde dar mais atenção</h3><p class="mu" style="margin:4px 0 8px">${base === plano ? 'Assuntos mais fracos das matérias do seu plano.' : 'Assuntos mais fracos entre os que têm registro.'}</p>${at.map(x => ceLinha(x.t, x.est, `${esc(x.mat)} · ${ceBase(x)}`, `ceAbrir('${x.id}')`)).join('')}</div>` : ''}
  ${ceCertCard(ceCertDe())}
  <div class="card"><h3>📚 Por matéria</h3>${or.map(d => ceLinha(d.m.ico + ' ' + d.m.nome, d.est, ceBaseM(d), `cePnAbrir('${d.m.id}')`)).join('')}</div>
  ${dicaTec}${como}</div>`;
}
function ceFracos(ds) { return ds.flatMap(d => d.tops.filter(t => t.est !== null && t.est < 80).map(t => Object.assign({ mat: d.m.nome }, t))).sort((a, b) => a.est - b.est || (b.tec ? b.tec.q : 0) - (a.tec ? a.tec.q : 0)); }
function cePainelMat(m, dicaTec, como) {
  const d = ceDados(m), pg = Object.entries(d.peg).sort((a, b) => b[1] - a[1]).slice(0, 4), f = ceFaixa(d.est), or = d.tops.slice().sort((a, b) => (a.est === null) - (b.est === null) || a.est - b.est), com = or.filter(t => t.est !== null), sem = or.filter(t => t.est === null);
  return `<div class="container"><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button type="button" class="btn-sec btn-sm" onclick="cePnAbrir('all')">← Meu desempenho</button><button type="button" class="btn-sec btn-sm" onclick="ceMatAbrir('${m.id}')">Estudar esta matéria →</button></div>${head(m.ico + ' ' + esc(m.nome), CE.pv ? 'O que priorizar nesta matéria' : 'Seu desempenho nesta matéria')}<div class="ds-toolbar"><div class="ds-tabs"><button class="${CE.pv ? '' : 'on'}" onclick="cePnAbrir('${m.id}')">📊 Desempenho</button><button class="${CE.pv ? 'on' : ''}" onclick="cePnAbrir('${m.id}',1)">🤖 Análise com IA</button></div></div>${CE.pv ? ceIaCard(m.id) + '</div>' : `
  <div class="kpi-grid">${kpi('Estimativa geral', d.est === null ? '—' : d.est + '%', CE_FAIXA[f][0])}${kpi('Questões na Central', `${d.cen.q} de ${d.tops.reduce((s, t) => s + t.tot, 0)}`, d.cen.q ? cePct(d.cen.a, d.cen.q) + '% de acerto' : 'Nenhuma ainda')}${kpi('Tempo registrado', fmt(d.dia.h, 1) + ' h', d.dia.q ? `Diário: ${cePct(d.dia.a, d.dia.q)}% em ${fmt(d.dia.q, 0)} questões` : 'No Diário')}${kpi('Questões no TEC', d.tec.q ? fmt(d.tec.q, 0) : '—', d.tec.q ? cePct(d.tec.a, d.tec.q) + '% de acerto' : 'Sem dados')}${d.sg ? kpi(`Simulado ${d.sg.bc}, rodada ${d.sg.rd || 1}`, cePct(d.sg.a, d.sg.n) + '%', `${d.sg.a} de ${d.sg.n} em ${fmtDate(tsISO(+d.sg.k))}`) : ''}</div>
  ${d.cen.q ? `<div class="ce-dg"><div class="card"><h3>📝 Acerto por dificuldade</h3>${[1, 2, 3].map(k => { const x = d.dif[k], p = cePct(x.a, x.q); return `<div class="sim-bi-bar" style="margin-top:12px"><div class="sim-bi-bar-top"><b>${CE_DIF[k]}</b><span>${x.q ? `${p}% · ${x.a} de ${x.q}` : 'Nenhuma ainda'}</span></div><div class="sim-bi-track"><div class="sim-bi-fill" style="width:${p || 0}%;background:${CE_COR[ceFaixa(p)]}"></div></div></div>`; }).join('')}</div>
  <div class="card"><h3>🪤 Onde você mais cai</h3>${pg.length ? pg.map(([k, v]) => `<div class="ce-pt"><span><b>${CE_PEG[k][0]}</b><small>${CE_PEG[k][1]}</small></span><strong>${v} ${v === 1 ? 'vez' : 'vezes'}</strong></div>`).join('') : '<p class="mu" style="margin-top:10px">Nenhuma pegadinha registrada até agora.</p>'}</div></div>` : ''}
  ${ceCertCard(ceCertDe(m))}
  <div class="card"><h3>📌 Por assunto</h3>${com.length ? com.map(t => ceLinha(t.t, t.est, ceBase(t), `ceAbrir('${t.id}')`)).join('') : '<p class="mu" style="margin-top:10px">Ainda não há questões suficientes para avaliar os assuntos. O nivelamento é o jeito mais rápido de começar.</p>'}
  ${sem.length ? `<details class="ce-lei"><summary><b>Ainda sem dados</b> <small>${sem.length} ${sem.length === 1 ? 'assunto' : 'assuntos'}</small></summary>${sem.map(t => `<p><button type="button" class="ce-link" onclick="ceAbrir('${t.id}')">${esc(t.t)} →</button></p>`).join('')}</details>` : ''}</div>
  ${dicaTec}${como}</div>`}`;
}
/* ----- análise por IA: usa a ação "mentor" do servidor. Só vão números, nomes de matérias e de assuntos ----- */
const CE_IA_KEY = 'et_ia_central_v1';
function ceIaLe() { try { const o = JSON.parse(localStorage.getItem(CE_IA_KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
/* certeza marcada nos simulados e última prova do edital, no formato enviado para a IA */
function ceIaCert(m) { const z = ceCertDe(m), y = x => x.q ? { questoes: x.q, acertoPct: cePct(x.a, x.q) } : null; return z.c.q + z.p.q + z.x.q ? { tinhaCerteza: y(z.c), sabiaEmParte: y(z.p), chutou: y(z.x) } : null; }
/* funil de cada estilo já iniciado na matéria */
function ceIaFun(m) {
  return CE_BANCAS.map(b => [b, ceFunil(m.id, b)]).filter(x => x[1].dom.length + x[1].dif.length).map(([b, f]) => ({ estilo: b, total: f.tot, dominadas: f.dom.length, paraRever: { erradas: f.err.length, errosComCerteza: f.cer.length, acertosNoChute: f.xut.length, sabiaEmParte: f.par.length, certasSemMarcar: f.sem.length }, semResposta: f.nao, erradasEm2ProvasOuMais: f.tei.length,
    rodadas: f.rods.slice(-5).map((x, i, a) => ({ rodada: f.rods.length - a.length + i + 1, questoes: x.n, acertoPct: cePct(x.a, x.n), dominadasAoFim: x.dom })), assuntosPresos: m.topicos.filter(t => f.por[t.id] && f.por[t.id].dif).sort((x, y) => f.por[y.id].dif - f.por[x.id].dif).slice(0, 4).map(t => ({ assunto: t.titulo, paraRever: f.por[t.id].dif })) }));
}
function ceIaEd() { const d = ceSimFeitos('edital').pop(); return d ? { questoes: d.n, acertoPct: cePct(d.a, d.n), estilo: d.bc, data: tsISO(+d.k), porMateria: ceSimPorMat(d).map(x => ({ materia: x.nome, questoes: x.n, acertos: x.a, peso: x.w })) } : null; }
function ceIaSnap(k) {
  const pt = (o) => o.q ? { questoes: Math.round(o.q), acertoPct: cePct(o.a, o.q) } : null, ds = (k === 'all' ? CENTRAL_INDICE : [ceMat(k)]).map(ceDados), meus = minhasMaterias(), peg = {};
  ds.forEach(d => Object.entries(d.peg).forEach(([x, n]) => { peg[x] = (peg[x] || 0) + n; }));
  return { origem: 'Central de Estudos', pedido: 'Avalie o desempenho usando só estes números e cite-os. Em "materia", escreva a matéria e o assunto. Dê prioridade ao que está no plano e tem estimativa baixa com muitas questões. Quando houver poucas questões, diga que a amostra é pequena. Não invente dados. Em "certeza", o aluno disse nos simulados se tinha certeza, sabia em parte ou chutou: erro com certeza é conceito aprendido errado e vem antes; acerto no chute não é domínio. Em "funil", a questão dominada sai das rodadas e só ficam as difíceis: nota menor numa rodada seguinte não é piora, compare as dominadas. Use assuntosPresos e erradasEm2ProvasOuMais para sugerir o que ler antes da próxima rodada.', dataHoje: todayISO(), certeza: ceIaCert(k === 'all' ? null : ceMat(k)), ultimoSimuladoDoEdital: k === 'all' ? ceIaEd() : null,
    materias: ds.filter(d => d.tem).map(d => ({ materia: d.m.nome, noPlano: ceNomes(d.m, meus).length > 0, nivel: CE_NIVEIS[ceNivel(d.m.id)][1], estimativaPct: d.est, horas: Math.round(d.dia.h * 10) / 10, central: pt(d.cen), ultimoSimuladoGeral: d.sg ? { questoes: d.sg.n, acertoPct: cePct(d.sg.a, d.sg.n), estilo: d.sg.bc, rodada: d.sg.rd || 1, data: tsISO(+d.sg.k) } : null, funil: ceIaFun(d.m), tec: pt(d.tec), diario: pt(d.dia) })),
    assuntosFracos: ceFracos(ds).slice(0, k === 'all' ? 15 : 20).map(t => ({ materia: t.mat, assunto: t.t, estimativaPct: t.est, base: ceBase(t) })),
    assuntosFortes: ds.flatMap(d => d.tops.filter(t => t.est >= 80).map(t => t.t)).slice(0, 10), pegadinhasMaisFrequentes: Object.entries(peg).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([x, n]) => ({ tipo: CE_PEG[x][0], vezes: n })) };
}
function ceIaSig(o) { const s = JSON.stringify(Object.assign({}, o, { dataHoje: '' })); let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return s.length + '.' + h; }
function ceIaCard(k) {
  const c = ceIaLe()[k], st = CE.ia[k] || {}, sn = ceIaSnap(k), tem = sn.materias.some(m => m.estimativaPct !== null), velha = c && c.sig !== ceIaSig(sn);
  return `<div class="card"><div class="ce-dl1"><h3>🤖 Análise com IA</h3>${tem ? `<button type="button" class="btn-primary btn-sm" ${st.on ? 'disabled' : ''} onclick="ceIaRun('${k}')">${st.on ? '⏳ Analisando…' : c ? '🔄 Atualizar análise' : '✨ Analisar meu desempenho'}</button>` : ''}</div>
  <p class="mu" style="margin:8px 0 12px">${tem ? 'A IA lê os números da aba de desempenho e sugere o que priorizar nos próximos dias. Só vão os números e os nomes das matérias e dos assuntos.' : 'Responda pelo menos 5 questões ou faça o nivelamento para liberar a análise.'}</p>${tem ? IA_DISCLAIMER : ''}
  ${st.on ? '<div class="ia-load"><div class="ia-spin"></div><span>Analisando seu desempenho…</span></div>' : st.err ? `<div class="ia-warn" style="border-color:var(--danger)"><span>❌</span><div>${esc(st.err)}</div></div>` : ''}
  ${c && c.data && !st.on ? `${velha ? '<p class="hint">Seus números mudaram depois desta análise. Toque em Atualizar análise para refazer.</p>' : ''}${iaMentorRenderHtml(c.data, 0)}<small class="mu">Análise de ${fmtDate(tsISO(c.ts))}</small>` : ''}</div>`;
}
async function ceIaRun(k) {
  if ((CE.ia[k] || {}).on) return; CE.ia[k] = { on: true }; simRenderKeepScroll(); const sn = ceIaSnap(k);
  try { const data = await iaCallAsync('mentor', { snapshot: sn }); if (!data || typeof data !== 'object') throw new Error('A IA não respondeu. Tente de novo.'); const o = ceIaLe(); o[k] = { data, ts: Date.now(), sig: ceIaSig(sn) }; try { localStorage.setItem(CE_IA_KEY, JSON.stringify(o)); } catch (e) { } CE.ia[k] = {}; }
  catch (e) { CE.ia[k] = { err: (e && e.message) || 'Não foi possível gerar a análise.' }; }
  if (UI.page === 'central' || (CE.sm && CE.sm.fase === 'funil')) simRenderKeepScroll();
}

/* ================= ABA RELÂMPAGO ================= */
function ceJogos(db) {
  if (CE.rl) return ceRaio(db);
  const rec = ceVer(CE.top).j[CE.top + '-raio2'];
  return `<div class="card ce-rl"><div class="ce-gic">⚡</div><h3>Relâmpago</h3><p style="margin:8px auto 14px;max-width:440px;line-height:1.6">60 segundos para julgar afirmações de prova, no seu nível. Errou? O relógio para e você vê o porquê.</p><p class="mu" style="margin-bottom:16px">${rec ? `🏆 Seu recorde: <b>${rec.ok} acerto${rec.ok === 1 ? '' : 's'}</b>` : 'Ainda sem recorde'}</p><button class="btn-primary" onclick="ceRaioIni()">Começar →</button></div>`;
}

/* ----- Relâmpago: as mesmas afirmações do Fixar agora, do assunto inteiro; só as curtas, que dá para ler com o relógio correndo ----- */
const CE_RAIO_MS = 60000; let ceRaioTmr = 0;
function ceEmbaralha(a) { for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }
function ceRaioItens(db) {
  const l = ceFxOrdem(db.questoes.filter(q => q.q.replace(/<[^>]+>/g, '').length + (q.alt ? Math.max(...q.alt.map(a => a.length)) : 0) <= 190), ceNivel(ceMatDe(CE.top).id)).slice(0, 24);
  return ceEmbaralha(ceFxMonta(l, l.length, db)).map(it => ({ q: ceFxTxt(it, false), f: ceFxTxt(it, true), op: ['Certo', 'Errado'], r: it.r ? 0 : 1, e: ceFxPorque(it) }));
}
function ceRaioIni() { CE.rl = { l: ceRaioItens(CENTRAL_DB[CE.top]), i: 0, ok: 0, n: 0, seq: 0, melhor: 0, resta: CE_RAIO_MS, t0: Date.now(), erro: null, fim: false }; clearInterval(ceRaioTmr); ceRaioTmr = setInterval(ceRaioTick, 200); render(); }
function ceRaioResta() { const r = CE.rl; return Math.max(0, r.resta - (r.erro === null && !r.fim ? Date.now() - r.t0 : 0)); }
function ceRaioTick() {
  const r = CE.rl; if (!r || r.fim) { clearInterval(ceRaioTmr); return; }
  if (UI.page !== 'central') { CE.rl = null; clearInterval(ceRaioTmr); return; }
  const ms = ceRaioResta(); if (!ms) { ceRaioFim(); return; }
  const a = $('ceRt'), b = $('ceRb'); if (a) a.textContent = Math.ceil(ms / 1000) + 's'; if (b) { b.style.width = ms / CE_RAIO_MS * 100 + '%'; b.style.background = ms < 10000 ? 'var(--danger)' : ''; }
}
function ceRaioFim() {
  const r = CE.rl; r.resta = ceRaioResta(); r.fim = true; clearInterval(ceRaioTmr);
  const p = ceProg(CE.top).j, k = CE.top + '-raio2', ant = (p[k] || {}).ok || 0; r.novo = r.ok > ant;
  if (r.n) { p[k] = { ok: Math.max(ant, r.ok), n: r.n, t: Date.now() }; save(); }
  render();
}
function ceRaioResp(v) {
  const r = CE.rl; if (!r || r.fim || r.erro !== null) return;
  if (!ceRaioResta()) { ceRaioFim(); return; }
  r.n++;
  if (v === r.l[r.i].r) { r.ok++; r.seq++; r.melhor = Math.max(r.melhor, r.seq); r.i++; if (r.i >= r.l.length) { ceRaioFim(); return; } }
  else { r.resta = ceRaioResta(); r.erro = v; r.seq = 0; }
  simRenderKeepScroll();
}
function ceRaioSegue() { const r = CE.rl; if (!r || r.erro === null) return; r.erro = null; r.i++; r.t0 = Date.now(); if (r.i >= r.l.length) ceRaioFim(); else simRenderKeepScroll(); }
function ceRaio() {
  const r = CE.rl;
  if (r.fim) return `<div class="card ce-rl"><div class="ce-gic">${r.novo ? '🏆' : '⚡'}</div><h3>${r.novo ? 'Novo recorde!' : 'Fim da rodada!'}</h3><p class="ce-rq">${r.ok} acerto${r.ok === 1 ? '' : 's'} em ${r.n} resposta${r.n === 1 ? '' : 's'}</p><p>🔥 Maior sequência: <b>${r.melhor}</b></p><div class="head-actions" style="justify-content:center;flex-wrap:wrap"><button class="btn-primary" onclick="ceRaioIni()">Mais uma rodada</button><button class="btn-sec" onclick="CE.rl=null;render()">Voltar</button></div></div>`;
  const it = r.l[r.i], ms = ceRaioResta(), er = r.erro !== null;
  return `<div class="card ce-rl"><div class="ce-sesh"><span>✅ <b>${r.ok}</b> · 🔥 <b>${r.seq}</b></span><b id="ceRt">${Math.ceil(ms / 1000)}s</b></div><div class="sim-prog"><div id="ceRb" style="width:${ms / CE_RAIO_MS * 100}%"></div></div>
  <div class="ce-jq">${er ? it.f : it.q}</div><div class="ce-r2">${it.op.map((o, x) => `<button type="button" class="ce-op ${er ? (x === it.r ? 'ok' : 'bad') : ''}" ${er ? 'disabled' : ''} onclick="ceRaioResp(${x})">${esc(o)}</button>`).join('')}</div>
  ${er ? `<div class="ce-com bad" style="text-align:left"><b>❌ Resposta: ${esc(it.op[it.r])}.</b><p>${it.e}</p></div><button class="btn-primary" onclick="ceRaioSegue()">Continuar ▶️</button>` : ''}</div>`;
}

(() => {
  const st = document.createElement('style');
  st.textContent = `.ce-banca{display:flex;align-items:center;gap:8px;font-size:.84rem;font-weight:600;white-space:nowrap}.ce-banca select{width:auto;min-width:170px}
.ce-txt{line-height:1.6;font-size:.92rem}.ce-txt h3{margin-bottom:10px}.ce-txt ul,.ce-txt ol{padding-left:20px;margin:3px 0 6px}.ce-txt li{margin-bottom:2px}.ce-txt p{margin:6px 0}.ce-tw{overflow-x:auto;margin:8px 0}.ce-nb .tbl td,.ce-nb .tbl th{padding-top:6px;padding-bottom:6px}.ce-tw th{white-space:normal}@media(max-width:700px){.ce-tw table{font-size:.78rem}.ce-tw th,.ce-tw td{padding:8px 4px;hyphens:auto}.ce-tw th{letter-spacing:0;font-size:.64rem}}.ce-tw td{vertical-align:top;white-space:normal}
.ce-nbar{margin:0 0 12px}.ce-nbs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:5px;border-radius:13px;background:var(--bg-input)}.ce-nbs button{display:flex;align-items:center;justify-content:center;gap:8px;min-width:0;padding:8px 6px;border:0;border-radius:9px;background:none;color:var(--text-muted);font:inherit;font-size:.94rem;font-weight:600;cursor:pointer;transition:background-color .15s,color .15s}.ce-nbs button:hover{color:var(--text-main)}.ce-nbs .on,.ce-nbs .on:hover{background:var(--primary);color:var(--on-primary)}.ce-nbx{margin-top:7px;padding:0 4px;color:var(--text-muted);font-size:.86rem;line-height:1.5}.ce-nbx b{color:var(--text-main)}
.ce-esc.duas{grid-template-columns:repeat(2,1fr)}.ce-esc.ce-escn button{align-items:flex-start}.ce-escn small+small{margin-top:6px}.ce-qh>strong sub{display:block;margin-top:3px;font-size:.68rem;font-weight:600;color:var(--text-muted);vertical-align:0;white-space:nowrap}.ce-pts i.ja{opacity:.4}
.ce-dl{display:block;width:100%;padding:13px 4px;border:0;border-top:1px solid var(--border);background:none;color:var(--text-main);font:inherit;text-align:left;cursor:pointer}.ce-dl:hover b{color:var(--accent)}.ce-dl1{display:flex;align-items:center;justify-content:space-between;gap:12px}.ce-dl1 em{font-style:normal;white-space:nowrap}.ce-dl .sim-bi-track{display:block;margin:8px 0 6px}.ce-dl small{display:block;color:var(--text-muted);font-size:.82rem;line-height:1.45}h3+.ce-dl{margin-top:10px}.ce-dg{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:800px){.ce-dg{grid-template-columns:1fr;gap:0}}
.ce-res{display:grid;grid-template-columns:280px minmax(0,1fr);gap:22px;align-items:start}.ce-ind{position:sticky;top:14px;max-height:calc(100vh - 28px);overflow-y:auto}.ce-ind>b{display:block;margin:4px 6px 8px}.ce-ind button{display:flex;gap:10px;width:100%;padding:7px 6px;border:0;border-radius:9px;background:none;color:var(--text-main);font:inherit;font-size:.88rem;line-height:1.4;text-align:left;cursor:pointer}.ce-ind button:hover,.ce-ind button.on{background:color-mix(in srgb,var(--primary) 10%,transparent)}.ce-ind button span{flex:1;min-width:0}.ce-ind button small{display:block;color:var(--text-muted);font-size:.8rem}.ce-ind>small{display:block;margin:8px 6px 0}.ce-ind i,.ce-nb h3 i{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:var(--primary);color:var(--on-primary);font-style:normal;font-size:.84rem;font-weight:700}.ce-ind i{width:22px;height:22px;background:color-mix(in srgb,var(--text-main) 12%,transparent);color:var(--text-main);font-size:.76rem}.ce-ind i.ok{background:var(--primary);color:var(--on-primary)}
.ce-nb.card{padding:0 24px 20px;margin:0 0 22px;overflow:hidden;scroll-margin-top:14px;font-size:.96rem;line-height:1.55}.ce-nb>h3{display:flex;align-items:center;gap:11px;margin:0 -24px 14px;padding:12px 24px;border-bottom:1px solid var(--border);background:color-mix(in srgb,var(--primary) 9%,var(--bg-card));font-size:1.1rem}.ce-nb>h3 span:not(.sim-chip){flex:1}.ce-nb>h3 em{font-style:normal}.ce-nb h4{margin:12px 0 4px;font-size:.96rem}
.ce-cp{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));overflow-wrap:break-word;gap:8px 24px;margin:8px 0}.ce-cp>div{border-top:3px solid var(--c,var(--primary));padding:6px 0 0;min-width:0}.ce-cp>div>b:first-child{display:block}.ce-cp>div>small{display:block;margin-bottom:4px;color:var(--text-muted)}.ce-txt .ce-cp ul{margin:0;padding-left:18px}.ce-cp li:last-child{margin-bottom:0}
.ce-az{--c:#4a90d9}.ce-vd{--c:var(--ok)}.ce-vm{--c:var(--danger)}.ce-am{--c:var(--warning)}
.ce-fx{display:flex;align-items:stretch;overflow-wrap:break-word;gap:30px;margin:8px 0}.ce-fx>div{position:relative;flex:1;display:flex;flex-direction:column;justify-content:center;min-width:0;padding:7px 12px;border:1.5px solid color-mix(in srgb,var(--c,var(--text-main)) 40%,transparent);border-radius:12px;background:color-mix(in srgb,var(--c,var(--text-main)) 9%,var(--bg-card));text-align:center;line-height:1.45}.ce-fx>div+div::before{content:'→';position:absolute;left:-30px;top:50%;width:28px;transform:translateY(-50%);color:var(--text-muted);font-size:1.15rem;text-align:center}.ce-fx small{display:block;color:var(--text-muted);font-size:.8rem}
.ce-pa{counter-reset:p;margin:6px 0 10px}.ce-pa>div{position:relative;padding:0 0 6px 32px;line-height:1.5}.ce-pa>div::before{counter-increment:p;content:counter(p);position:absolute;left:0;top:1px;display:grid;place-items:center;width:21px;height:21px;border-radius:50%;border:1.5px solid var(--primary);font-size:.74rem;font-weight:700}.ce-pa>div:last-child{padding-bottom:0}
.ce-cx{margin:10px 0;padding:1px 0 1px 13px;border-left:3px solid var(--c,var(--accent))}.ce-cx>b:first-child{display:block}.ce-cx p:last-child,.ce-txt .ce-cx ul:last-child{margin-bottom:0}.ce-nb .tbl td:first-child{background:color-mix(in srgb,var(--text-main) 5%,transparent)}
.ce-av{margin:12px 0 8px;padding:9px 14px;border-radius:10px;background:color-mix(in srgb,var(--danger) 8%,var(--bg-card))}.ce-av summary{cursor:pointer}.ce-txt .ce-av ul{margin:4px 0 0}
@media(max-width:700px){.ce-fx+.ce-fx{margin-top:26px}.ce-nbs button{flex-direction:column;gap:2px;padding:9px 2px;font-size:.8rem}.ce-esc.duas{grid-template-columns:1fr}.ce-nb.card{padding:0 15px 18px}.ce-nb>h3{margin:0 -15px 12px;padding:11px 15px}.ce-fx{flex-direction:column;gap:26px}.ce-fx>div+div::before{content:'↓';left:50%;top:-14px;transform:translate(-50%,-50%)}}
.ce-meu{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--border);font-size:.9rem;line-height:1.55}.ce-meu details{flex:1;min-width:0}.ce-meu summary{cursor:pointer}.ce-meu details>div{margin-top:8px;padding:8px 12px;border-left:3px solid var(--accent)}.ce-meu small{white-space:nowrap;color:var(--text-muted)}
.ce-sesh{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.ce-card{padding:34px 22px;text-align:center;font-size:1.08rem;line-height:1.65}.ce-f,.ce-v{display:table;margin:0 auto;text-align:left}.ce-sesh+.sim-prog{margin-bottom:14px}.container>.hint{margin:0 0 14px}.ce-card hr{border:0;border-top:1px solid var(--border);margin:20px 0}
.ce-notas{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.ce-notas button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:10px 4px}.ce-notas small{font-weight:400;opacity:.8}
.ce-op{display:flex;gap:10px;text-align:left;padding:11px 14px;border:1px solid var(--border);border-radius:10px;background:var(--bg-input);color:var(--text-main);font:inherit;font-size:.92rem;line-height:1.5;cursor:pointer}.ce-op:not(:disabled):hover{border-color:var(--accent)}.ce-op:disabled{cursor:default}.ce-op.ok{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--bg-card))}.ce-op.bad{border-color:var(--danger);background:color-mix(in srgb,var(--danger) 14%,var(--bg-card))}.ce-op.off{opacity:.8}.ce-op small{display:block;margin-top:4px;color:var(--text-muted)}
.ce-com{border-left:3px solid var(--ok);padding:10px 14px;margin-bottom:14px;background:var(--bg-input);border-radius:0 10px 10px 0;line-height:1.6}.ce-com.bad{border-left-color:var(--danger)}.ce-com p{margin-top:6px}
.ce-txt .ce-bizu{margin:8px 0 12px}.ce-bizu>b{color:var(--warning)}
.ce-pe{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px}.ce-fixar,.ce-volta{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border:0;border-radius:10px;background:var(--primary);color:var(--on-primary);font:inherit;cursor:pointer}.ce-fixar small{font-size:.8rem;opacity:.9}.ce-volta{font-weight:700}.ce-fixar:hover,.ce-volta:hover{filter:brightness(1.08)}.ce-pe .ce-lei{margin:0;padding:0;border:0}.ce-pe .ce-lei[open]{flex:1 1 100%}
.ce-palco{max-width:760px;margin:0 auto}.ce-jt{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;margin-bottom:12px;font-size:.9rem;color:var(--text-muted)}.ce-jt .ce-volta{font-size:.95rem}.ce-jt b{color:var(--text-main)}.ce-palco .ce-pts i{flex:1}.ce-palco .ce-pts i.on{background:var(--primary)}.ce-jq{margin:14px 0;font-size:1.08rem;line-height:1.65;text-align:left}.ce-jq s,.ce-rever s{color:var(--danger)}.ce-cor{color:var(--ok)}.ce-jr{font-size:1.1rem}.ce-pts{display:flex;justify-content:center;gap:7px;margin-bottom:12px}.ce-pts i{width:28px;height:5px;border-radius:9px;background:color-mix(in srgb,var(--text-main) 16%,transparent)}.ce-pts i.ok{background:var(--ok)}.ce-pts i.bad{background:var(--danger)}
.ce-tiles{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}.ce-tile{flex:0 1 200px;min-height:58px;padding:10px 12px;border:1.5px solid var(--border);border-radius:14px;background:var(--bg-input);color:var(--text-main);font:inherit;font-size:.95rem;font-weight:600;cursor:pointer;transition:transform .1s,border-color .15s}.ce-tiles.duas .ce-tile{flex:1 1 0;min-height:50px;font-size:1.02rem}.ce-tile:not(:disabled):hover{border-color:var(--primary);transform:translateY(-2px)}.ce-tile:disabled{cursor:default}.ce-tile.ok{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 22%,var(--bg-card))}.ce-tile.bad{border-color:var(--danger);background:color-mix(in srgb,var(--danger) 20%,var(--bg-card))}.ce-tile.off{opacity:.35}
.ce-fb{padding-top:10px}.ce-fb p{margin-bottom:12px}.ce-fb .ok{color:var(--ok)}.ce-fb .bad{color:var(--danger)}.ce-link{border:0;background:none;color:var(--text-muted);font:inherit;font-size:.82rem;cursor:pointer;padding:6px}.ce-link:hover{color:var(--text-main)}
.ce-rever{margin:10px 0}.ce-rever>div{padding:8px 0;border-top:1px solid var(--border)}.ce-rever>b{display:block;margin-bottom:6px}.ce-rever small{display:block;margin-top:3px;color:var(--text-muted);font-size:.86rem}.ce-pes{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
@media(max-width:560px){.ce-tile{flex:1 1 42%}}
.ce-gic{font-size:2.2rem;line-height:1.2}
.ce-num{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 14px}.ce-num button{width:36px;height:34px;padding:0;border:1.5px solid var(--border);border-radius:9px;background:var(--bg-input);color:var(--text-muted);font:inherit;font-size:.84rem;font-weight:600;cursor:pointer}.ce-num .feita{background:color-mix(in srgb,var(--primary) 26%,var(--bg-card));color:var(--text-main)}.ce-num .ok{background:color-mix(in srgb,var(--ok) 26%,var(--bg-card));color:var(--text-main)}.ce-num .bad{background:color-mix(in srgb,var(--danger) 26%,var(--bg-card));color:var(--text-main)}.ce-num .on{border-color:var(--primary);box-shadow:0 0 0 2px color-mix(in srgb,var(--primary) 45%,transparent);color:var(--text-main)}
.ce-est{display:flex;align-items:center;gap:10px 16px;flex-wrap:wrap}.ce-q>.ce-est{margin-bottom:12px}
.ce-bl{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 8px;font-size:.86rem;color:var(--text-muted)}.ce-cert{margin:0;padding:14px 16px 18px;border-top:1px solid var(--border)}.ce-cert>span{display:block;margin-bottom:8px;font-size:.86rem;color:var(--text-muted)}.ce-cert>div{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ce-cert button{padding:10px 6px;border:1.5px solid var(--border);border-radius:11px;background:var(--bg-input);color:var(--text-main);font:inherit;font-size:.86rem;font-weight:600;cursor:pointer}.ce-cert button:disabled{opacity:.45;cursor:default}.ce-cert .on{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 16%,var(--bg-card))}.ce-cert small{display:block;margin-top:10px;color:var(--text-muted);font-size:.8rem}.ce-fu{display:flex;height:10px;border-radius:9px;overflow:hidden;background:color-mix(in srgb,var(--text-main) 14%,transparent)}.ce-fu i{display:block;height:100%}.ce-ful{display:flex;flex-wrap:wrap;gap:4px 16px;margin:8px 0 0;font-size:.84rem;color:var(--text-muted)}.ce-ful b{color:var(--text-main)}
.ce-cr{margin:0;padding:0 16px 14px;font-size:.92rem}
.ce-nota{display:flex;align-items:center;gap:20px;margin:16px 0 18px}.ce-nota strong{font-size:2.9rem;line-height:1}.ce-nota small{display:block;margin-top:4px;color:var(--text-muted);font-size:.88rem;line-height:1.5}
.ce-rl{text-align:center;max-width:680px;margin:0 auto}.ce-rq{font-size:1.25rem;font-weight:600;line-height:1.5;margin:10px 0 20px}.ce-r2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}.ce-r2 .ce-op{justify-content:center;padding:18px 8px;font-size:1.05rem;font-weight:700}
.ce-esc{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0 16px}.ce-esc button{display:flex;align-items:center;gap:12px;padding:14px;border:1.5px solid var(--border);border-radius:14px;background:var(--bg-input);color:var(--text-main);font:inherit;text-align:left;cursor:pointer}.ce-esc button:hover,.ce-esc .on{border-color:var(--primary)}.ce-esc .on{background:color-mix(in srgb,var(--primary) 12%,var(--bg-card))}.ce-esc span:nth-child(1){font-size:1.3rem}.ce-esc span:nth-child(2){flex:1;min-width:0}.ce-esc small{display:block;color:var(--text-muted);font-size:.78rem;line-height:1.35}.ce-esc strong{font-size:1.35rem}
.ce-q{max-width:860px;margin:0 auto}.ce-q .ce-pts{margin:4px 0 14px}.ce-pts i.on{background:var(--primary)}.ce-q .ce-pts i{flex:1;max-width:60px}.ce-q>.card{padding:0;overflow:hidden}
.ce-qh{display:flex;align-items:center;gap:14px;padding:14px 24px;border-bottom:1px solid var(--border);background:color-mix(in srgb,var(--text-main) 4%,transparent)}.ce-qh>strong{font-size:1.7rem;line-height:1;color:var(--primary)}.ce-qh small{display:block;color:var(--text-muted);font-size:.78rem}.ce-pl{display:flex;align-items:center;gap:12px;margin-left:auto;font-size:.88rem;font-weight:600;white-space:nowrap}
.ce-enun{padding:24px 24px 20px;font-size:1.06rem;line-height:1.75}.ce-enun s{color:var(--danger)}.ce-enun .ce-cor{color:var(--ok)}
.ce-ops{display:flex;flex-direction:column;gap:6px;padding:0 14px 18px}.ce-ops.duas{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 24px 22px}.ce-q .ce-op{align-items:flex-start;gap:14px;padding:11px 10px;border:1.5px solid transparent;border-radius:12px;background:none;font-size:.97rem;line-height:1.6}.ce-q .duas .ce-op{align-items:center;padding:14px;border-color:var(--border);font-weight:600}
.ce-q .ce-op i{flex:none;display:grid;place-items:center;width:30px;height:30px;border:1.5px solid color-mix(in srgb,var(--text-main) 35%,transparent);border-radius:50%;font-style:normal;font-size:.84rem;font-weight:700}.ce-q .ce-op>span{flex:1;padding-top:3px}.ce-q .duas .ce-op>span{padding:0}.ce-q .ce-op:not(:disabled):hover{border-color:transparent;background:color-mix(in srgb,var(--text-main) 6%,transparent)}.ce-q .duas .ce-op:not(:disabled):hover{border-color:var(--primary)}
.ce-q .ce-op.sel,.ce-q .ce-op.sel:not(:disabled):hover{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 12%,var(--bg-card))}.ce-q .ce-op.sel i{background:var(--primary);border-color:var(--primary);color:var(--on-primary)}.ce-q .ce-op.ok{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--bg-card))}.ce-q .ce-op.ok i{background:var(--ok);border-color:var(--ok);color:var(--bg-card)}.ce-q .ce-op.bad{border-color:var(--danger);background:color-mix(in srgb,var(--danger) 13%,var(--bg-card))}.ce-q .ce-op.bad i{background:var(--danger);border-color:var(--danger);color:#fff}.ce-q .ce-op.off{opacity:1}.ce-q .ce-op.off i{opacity:.55}
.ce-op em{font-style:normal;font-size:.72rem;font-weight:700;white-space:nowrap;margin-left:4px}.ce-op.ok em{color:var(--ok)}.ce-op.bad em{color:var(--danger)}.ce-q .ce-op small{font-size:.86rem;line-height:1.5}
.ce-pq{margin:0 24px 20px;padding:14px 18px;border-radius:12px;background:color-mix(in srgb,var(--ok) 10%,var(--bg-card));line-height:1.65}.ce-pq.bad{background:color-mix(in srgb,var(--warning) 11%,var(--bg-card))}.ce-pq>b{display:block;margin-bottom:4px}.ce-pq.ok>b{color:var(--ok)}
.ce-qf{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:14px 24px;border-top:1px solid var(--border)}.ce-qf button:disabled,.ce-esc+button:disabled{opacity:.45;cursor:not-allowed}
.ce-pg{margin-top:10px;padding-top:10px;border-top:1px solid color-mix(in srgb,var(--text-main) 12%,transparent)}.ce-fts{margin:0 24px 20px;font-size:.9rem}.ce-fts>b{font-size:.86rem}.ce-ft{margin:8px 0;padding:10px 16px;border-left:3px solid color-mix(in srgb,var(--text-main) 28%,transparent);background:color-mix(in srgb,var(--text-main) 4%,transparent);border-radius:0 10px 10px 0;line-height:1.65}.ce-ft p{margin:0 0 4px}.ce-ft a{color:var(--accent)}.ce-ft small{font-size:.8rem;color:var(--text-muted)}.ce-fts summary,.ce-lei summary{cursor:pointer}.ce-fts summary{font-size:.84rem;color:var(--text-muted);padding:4px 0}
.ce-sb{margin-top:16px;padding-top:14px;border-top:1px solid var(--border);line-height:1.6}.ce-sb p{margin:0 0 10px}.ce-sb small{display:block;margin-top:8px}.ce-sb.ok{padding:14px 16px;margin-bottom:16px;border:1px solid var(--ok);border-radius:12px;background:color-mix(in srgb,var(--ok) 10%,var(--bg-card))}.ce-sels{display:flex;flex-wrap:wrap;gap:10px 16px}.ce-subs{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.ce-txt .ce-ini{margin:0 0 10px;padding:8px 14px;border-radius:10px;background:color-mix(in srgb,var(--ok) 9%,var(--bg-card))}
.ce-tp{display:flex;align-items:center;gap:12px;width:100%;padding:13px 8px;border:0;border-top:1px solid var(--border);background:none;color:var(--text-main);font:inherit;text-align:left}.ce-tp:first-of-type{margin-top:8px}button.ce-tp{cursor:pointer}button.ce-tp:hover{background:color-mix(in srgb,var(--primary) 9%,transparent)}.ce-tp>span{flex:1;min-width:0}.ce-tp small{display:block;color:var(--text-muted);font-size:.82rem;line-height:1.45}.ce-tp em,.ce-tp i{font-style:normal;white-space:nowrap}.ce-tp i{font-size:.82rem;color:var(--text-muted)}button.ce-tp i{color:var(--primary);font-weight:600}div.ce-tp>span b{font-weight:500;color:var(--text-soft)}
.ce-nvc{border-color:color-mix(in srgb,var(--primary) 55%,var(--border))}.ce-nvc>p{margin:8px 0 14px;line-height:1.6;max-width:760px}.ce-nvc>.hint{margin:10px 0 0}.ce-nvr{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:16px}.ce-nvr>div{padding:12px 14px;border-radius:12px;border-top:3px solid var(--accent);background:var(--bg-input);font-size:.88rem;line-height:1.55}.ce-nvr>.ok{border-color:var(--ok)}.ce-nvr>.warn{border-color:var(--warning)}.ce-nvr>.bad{border-color:var(--danger)}.ce-nvr b span{color:var(--text-muted)}.ce-nvr ul{list-style:none;margin:6px 0 0;padding:0}.ce-nvr li{padding:3px 0}.ce-nvr button{border:0;padding:0;background:none;color:var(--accent);font:inherit;text-align:left;cursor:pointer}
.ce-nvq{text-align:center;font-size:1.2rem;font-weight:600;min-height:9.5em;display:flex;align-items:center;justify-content:center}.ce-nvb{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 24px}.ce-nvb .ce-tile{min-height:68px;font-size:1.05rem}.ce-nvn{display:block;margin:12px auto 18px;font-size:.92rem;padding:8px 18px}
.ce-lei{margin:12px 0;padding:10px 16px;border:1px solid var(--border);border-radius:10px}.ce-lei summary small{color:var(--text-muted);margin-left:4px}.ce-pt{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--border)}.ce-pt:first-of-type{margin-top:8px}.ce-pt span{flex:1}.ce-pt small{display:block;color:var(--text-muted);font-size:.82rem}.ce-pt strong{white-space:nowrap}
.ce-mt{display:block;margin-top:4px}.ce-mt.nao::before{content:"✗ ";font-weight:700;color:var(--danger)}.ce-mt.sim::before{content:"✓ ";font-weight:700;color:var(--ok)}@media(max-width:1050px){.ce-res{grid-template-columns:minmax(0,1fr);gap:12px}.ce-ind{position:static;max-height:none}.foco .ce-ind{display:none}.ce-ind button{padding:4px 6px}}@media(max-width:640px){.ce-ind button small{display:none}.ce-jt .ce-volta{width:100%;justify-content:center;padding:12px}.ce-fixar{width:100%;justify-content:center}.ce-fb .btn-primary,.ce-pes button{width:100%;justify-content:center}}
@media(max-width:640px){.ce-tp{flex-wrap:wrap;gap:6px 10px}.ce-tp>span{flex:1 1 100%}.ce-nvb{padding:0 16px}.ce-nvq{font-size:1.08rem}.ce-fts{margin:0 16px 16px}.ce-esc{grid-template-columns:1fr}.ce-qh{padding:12px 16px;gap:10px;flex-wrap:wrap}.ce-enun{padding:18px 16px 14px;font-size:1rem}.ce-ops{padding:0 6px 14px}.ce-ops.duas{padding:0 16px 18px}.ce-pq{margin:0 16px 16px}.ce-qf{padding:12px 16px}.ce-qf>:nth-child(2):not(:last-child){order:3;flex:1 1 100%;justify-content:center}}`;
  document.head.appendChild(st);
  PAGES.central = pageCentral;
})();
