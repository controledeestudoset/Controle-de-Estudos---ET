'use strict';
/* ================= CENTRAL DE ESTUDOS =================
   Resumo, flashcards e questões por assunto. O conteúdo fica em arquivos próprios (central/<id>.js), carregados só ao abrir.
   Usa as funções do index.html (S, save, render, esc, toast…) e guarda o progresso em S.central[<id do assunto>]:
     q: { idQuestao: { ok, n, e, t } }   c: { idCard: { i (intervalo em dias), d (próxima revisão), n, t, m: 1 = criado pela pessoa, x: 1 = removido } }   j: { idJogo: { ok (de primeira), n, t } } */
const CENTRAL_DB = {};
const CE = { top: '', aba: 'resumo', erro: '', ses: null, jg: null, cz: null, rl: null, filtro: 'todas' };
const CE_BANCAS = ['Cebraspe', 'FGV', 'FCC'];
const CE_LOTE_Q = 10, CE_LOTE_C = 20, CE_TETO_MS = 5 * 60000; /* pausa longa numa questão não vira hora de estudo */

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
function ceSetBanca(v) { if (!S.central) S.central = {}; S.central.cfg = { banca: v }; CE.ses = null; save(); render(); }
/* questões da banca; se ela ainda não tem questões, usa as de mesmo formato da prova */
function ceQuestoes(db) {
  const b = ceBanca(); if (b === 'todas') return { l: db.questoes, aviso: '' };
  const l = db.questoes.filter(q => q.b === b); if (l.length) return { l, aviso: '' };
  const tipo = S.pos.edital.tipoProva === 'CE' ? 'CE' : 'ME';
  return { l: db.questoes.filter(q => q.tipo === tipo), aviso: `Ainda não há questões no estilo ${b === 'Outra' ? 'da sua banca' : b}. Mostrando as de ${tipo === 'CE' ? 'Certo/Errado' : 'múltipla escolha'}, o formato da sua prova.` };
}
function ceVencidos(id) { const h = todayISO(), c = ceVer(id).c; return Object.keys(c).filter(k => c[k].d <= h).length; }
function ceHoje() { let n = 0; CENTRAL_INDICE.forEach(m => m.topicos.forEach(t => { n += ceVencidos(t.id); })); return n; }

/* ----- navegação ----- */
function ceAbrir(id, aba) {
  CE.top = id; CE.aba = aba || 'resumo'; CE.ses = null; CE.jg = CE.cz = CE.rl = null; CE.erro = '';
  const t = ceMeta(id);
  if (id && !CENTRAL_DB[id] && t) {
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
  const db = CENTRAL_DB[CE.top], p = ceVer(CE.top); let ids;
  if (tipo === 'q') {
    let l = ceQuestoes(db).l; const st = q => p.q[q.id];
    if (CE.filtro === 'novas') l = l.filter(q => !st(q)); else if (CE.filtro === 'erradas') l = l.filter(q => st(q) && !st(q).ok);
    const pr = q => !st(q) ? 0 : !st(q).ok ? 1 : 2; /* novas, depois erradas, depois as mais antigas */
    ids = l.slice().sort((a, b) => pr(a) - pr(b) || ((st(a) || {}).t || 0) - ((st(b) || {}).t || 0)).slice(0, CE_LOTE_Q).map(q => q.id);
  } else {
    const h = todayISO();
    ids = db.cards.filter(c => p.c[c.id] && p.c[c.id].d <= h).slice(0, CE_LOTE_C).map(c => c.id);
  }
  if (!ids.length) { toast('Nada a estudar com esse filtro agora.'); return; }
  CE.ses = { tipo, ids, i: 0, resp: null, virou: false, ok: 0, feitas: 0, ms: 0, t0: Date.now(), banca: ceBanca() };
  render(); window.scrollTo(0, 0);
}
function ceTempo() { const s = CE.ses, n = Date.now(); s.ms += Math.min(n - s.t0, CE_TETO_MS); s.t0 = n; }
function ceResponder(r) {
  const s = CE.ses; if (!s || s.resp !== null) return;
  const q = CENTRAL_DB[CE.top].questoes.find(x => x.id === s.ids[s.i]), ok = r === q.gab, p = ceProg(CE.top), a = p.q[q.id] || { n: 0, e: 0 };
  ceTempo(); s.resp = r; s.feitas++; if (ok) s.ok++;
  p.q[q.id] = { ok: ok ? 1 : 0, n: a.n + 1, e: a.e + (ok ? 0 : 1), t: Date.now() };
  const fc = ceVer(CE.top).c[q.k]; if (!ok && fc) p.c[q.k] = Object.assign({}, fc, { i: 0, d: todayISO(), t: Date.now() }); /* errou e já tinha criado o flashcard: ele volta hoje */
  save(); simRenderKeepScroll();
}
/* cria ou remove o flashcard do ponto; questões do mesmo ponto usam o mesmo card */
function ceFlash(k) {
  const top = CE.top, c = ceProg(top).c, tem = ceVer(top).c[k];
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
function ceProx() { const s = CE.ses; s.i++; s.resp = null; s.virou = false; s.t0 = Date.now(); render(); window.scrollTo(0, 0); }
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
  const t = CE.top && ceMeta(CE.top); if (!t) return ceHub();
  const db = CENTRAL_DB[CE.top], topo = `<button type="button" class="btn-sec btn-sm" style="margin-bottom:10px" onclick="ceVoltar()">← Central de Estudos</button>`;
  if (!db) return `<div class="container">${topo}<div class="empty">${CE.erro ? `Não foi possível carregar este conteúdo. Verifique a internet.<br><br><button class="btn-primary" onclick="ceAbrir('${CE.top}')">Tentar de novo</button>` : 'Carregando conteúdo…'}</div></div>`;
  const abas = [['resumo', '📖 Resumo'], ['questoes', '📝 Questões'], ['cards', '🃏 Flashcards'], ['jogos', '🎮 Jogos']];
  const corpo = CE.ses ? ceSessao(db, t) : { resumo: ceResumo, cards: ceCards, jogos: ceJogos, questoes: ceQPainel }[CE.aba](db);
  return `<div class="container">${topo}${head(esc(t.titulo), esc(t.materia) + ' · conteúdo revisado em ' + fmtDate(db.revisado), ceBancaSel())}
  <div class="ds-toolbar"><div class="ds-tabs">${abas.map(([k, l]) => `<button class="${k === CE.aba ? 'on' : ''}" onclick="ceAba('${k}')">${l}</button>`).join('')}</div></div>${corpo}</div>`;
}
function ceHub() {
  const venc = ceHoje(), meus = new Set(minhasMaterias().map(semAcento)), mats = CENTRAL_INDICE.slice().sort((a, b) => meus.has(semAcento(b.nome)) - meus.has(semAcento(a.nome)));
  return `<div class="container">${head('📚 Central de Estudos', 'Leia o resumo, jogue, resolva questões no estilo da sua banca e crie seus flashcards.', ceBancaSel())}${ceBancaDica()}
  ${venc ? `<div class="av-bar"><span>🃏 <b>${venc} flashcard(s) para revisar hoje.</b></span></div>` : ''}
  ${mats.map(m => `<div class="card"><h3>${m.ico} ${esc(m.nome)}${meus.has(semAcento(m.nome)) ? ' <span class="pill b">no seu plano</span>' : ''}</h3><div class="sim-grid">${m.topicos.map(t => {
    const p = ceVer(t.id), r = Object.values(p.q), ok = r.filter(x => x.ok).length, v = ceVencidos(t.id);
    return `<div class="sim-hub-card" role="button" tabindex="0" onclick="ceAbrir('${t.id}')" onkeydown="if(event.key==='Enter')ceAbrir('${t.id}')"><div class="sim-hub-top"><h3 class="sim-hub-title">${esc(t.titulo)}</h3>${v ? `<span class="sim-chip warn">🃏 ${v} hoje</span>` : ''}</div><p class="sim-hub-sub">${esc(t.sub)}</p><div class="sim-prog"><div style="width:${Math.round(r.length / t.nq * 100)}%"></div></div><div class="sim-hub-stats"><span>Questões: <b>${r.length}/${t.nq}</b></span>${r.length ? `<span>Acerto: <b>${Math.round(ok / r.length * 100)}%</b></span>` : ''}<span>Flashcards: <b>${Object.keys(p.c).length}</b></span></div><small class="mu">${t.bancas.join(' · ')}</small></div>`;
  }).join('')}</div></div>`).join('')}</div>`;
}
/* ----- "Fixar agora": uma pergunta por vez, um toque só. O texto do bloco fica escondido para a pessoa lembrar em vez de só ler.
   Acertou: segue sozinho. Errou: mostra o porquê e a pergunta volta no fim da fila. O placar conta só a primeira tentativa. ----- */
const CE_SEGUE_MS = 1500;
function ceJFrase(q) { const m = q.match(/^(.*?)\[(.+?)\]([^\s]*)(.*)$/), sp = s => s.trim().split(/\s+/).filter(Boolean); const a = sp(m[1]), f = sp(m[4]); return { w: a.concat(m[2] + m[3], f), k: a.length, alvo: m[2], pt: m[3] }; } /* pt: pontuação colada, para não denunciar a palavra */
function ceJCerta(g, it) { return g.tipo === 'caca' ? ceJFrase(it.q).k : it.r; }
function ceJogar(i) {
  const g = CENTRAL_DB[CE.top].jogos[i]; CE.jg = { i, ord: ceEmbaralha(g.itens.map((_, k) => k)), r: {}, v: null, ok: false, fim: false }; CE.jg.fila = CE.jg.ord.slice();
  simRenderKeepScroll(); ceJVai(i);
}
function ceJVai(i) { const el = document.getElementById('ceBl' + i); if (el) el.scrollIntoView({ block: el.offsetHeight < window.innerHeight ? 'center' : 'start' }); }
function ceJFechar(prox) { const i = CE.jg.i; CE.jg = null; simRenderKeepScroll(); ceJVai(prox ? i + 1 : i); }
function ceJResp(v) {
  const j = CE.jg; if (!j || j.fim || j.v !== null) return;
  const g = CENTRAL_DB[CE.top].jogos[j.i], k = j.fila[0]; j.v = v; j.ok = v === ceJCerta(g, g.itens[k]); if (!j.r[k]) j.r[k] = { ok: j.ok };
  simRenderKeepScroll();
  if (j.ok) setTimeout(() => { if (UI.page === 'central' && CE.jg === j && j.v !== null && j.fila[0] === k) ceJSegue(); }, CE_SEGUE_MS);
}
function ceJSegue() {
  const j = CE.jg; if (!j || j.v === null) return;
  const g = CENTRAL_DB[CE.top].jogos[j.i], k = j.fila.shift(); if (!j.ok) j.fila.push(k); j.v = null;
  if (!j.fila.length) { j.fim = true; ceProg(CE.top).j[g.id] = { ok: j.ord.filter(x => j.r[x].ok).length, n: j.ord.length, t: Date.now() }; save(); }
  simRenderKeepScroll();
}
function ceJogo(g, ultimo) {
  const j = CE.jg, n = j.ord.length, pontos = `<div class="ce-pts">${j.ord.map(k => `<i class="${j.r[k] ? (j.r[k].ok ? 'ok' : 'bad') : ''}"></i>`).join('')}</div>`;
  if (j.fim) {
    const err = j.ord.filter(k => !j.r[k].ok), oks = n - err.length, resp = it => g.tipo === 'caca' ? it.q.replace(/\[.+?\]/, `<b>${it.c}</b>`) : `${it.q}: <b>${esc(g.op[it.r])}</b>`;
    return `<div class="ce-palco">${pontos}<div class="ce-gic">${err.length ? '👍' : '🏆'}</div><p class="ce-rq" style="margin-bottom:6px">${err.length ? `${oks} de ${n} de primeira` : 'Tudo certo de primeira!'}</p>
    ${err.length ? `<div class="ce-rever"><b>Vale guardar:</b>${err.map(k => `<p>${resp(g.itens[k])}<small>${g.itens[k].e}</small></p>`).join('')}</div>` : '<p class="mu">Este bloco está na memória.</p>'}
    <div class="ce-pes">${ultimo ? `<button class="btn-primary" onclick="ceAba('questoes')">Ir para as questões →</button>` : '<button class="btn-primary" onclick="ceJFechar(true)">Próximo bloco →</button>'}<button class="btn-sec" onclick="ceJogar(${j.i})">Refazer</button><button class="btn-sec" onclick="ceJFechar()">Rever o texto</button></div></div>`;
  }
  const it = g.itens[j.fila[0]], foi = j.v !== null, certa = ceJCerta(g, it), cls = x => !foi ? '' : x === certa ? 'ok' : x === j.v ? 'bad' : 'off'; let meio;
  if (g.tipo === 'caca') { const f = ceJFrase(it.q); meio = `<p class="ce-rq ce-fr">${f.w.map((w, x) => foi ? (x === f.k ? `<s>${f.alvo}</s> <b>${it.c}</b>${f.pt}` : x === j.v ? `<u>${w}</u>` : w) : `<button type="button" onclick="ceJResp(${x})">${w}</button>`).join(' ')}</p>`; }
  else meio = `<p class="ce-rq">${it.q}</p><div class="ce-tiles ${g.op.length === 2 ? 'duas' : ''}">${g.op.map((o, x) => `<button type="button" class="ce-tile ${cls(x)}" ${foi ? 'disabled' : ''} onclick="ceJResp(${x})">${esc(o)}</button>`).join('')}</div>`;
  return `<div class="ce-palco">${pontos}<p class="mu">${g.t}</p>${meio}
  <div class="ce-fb" aria-live="polite">${foi ? `<p>${j.ok ? '<b class="ok">✅ Isso!</b>' : `<b class="bad">Resposta: ${esc(g.tipo === 'caca' ? it.c : g.op[it.r])}.</b>`} ${it.e}</p>${j.ok ? '' : '<button class="btn-primary" onclick="ceJSegue()">Entendi →</button>'}` : ''}</div>
  <button type="button" class="ce-link" onclick="ceJFechar()">← Voltar ao texto</button></div>`;
}
/* teclado: 1 a 9 escolhe a resposta; Enter segue depois do erro */
document.addEventListener('keydown', ev => {
  if (UI.page !== 'central' || ev.ctrlKey || ev.altKey || ev.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName) || document.querySelector('.modal.active,.modal-overlay.active')) return;
  const d = /^[1-9]$/.test(ev.key) ? +ev.key - 1 : -1, j = CE.jg, r = CE.rl, seg = ev.key === 'Enter' && ev.target.tagName !== 'BUTTON';
  if (r && !r.fim) { if (seg) ceRaioSegue(); else if (d >= 0 && r.erro === null && d < r.l[r.i].op.length) ceRaioResp(d); }
  else if (j && !j.fim) { const g = CENTRAL_DB[CE.top].jogos[j.i]; if (seg) ceJSegue(); else if (d >= 0 && g.tipo !== 'caca' && d < g.op.length) ceJResp(d); }
});
function ceResumo(db) {
  const p = ceVer(CE.top).j, jg = db.jogos || [], feitos = jg.filter(g => p[g.id]).length;
  return `${jg.length ? `<div class="card"><p>🧠 Leia um bloco e toque em <b>Fixar agora</b>: o texto se esconde e você responde de memória, um toque por pergunta.</p><div class="sim-prog" style="margin:10px 0"><div style="width:${Math.round(feitos / jg.length * 100)}%"></div></div><small class="mu">Blocos fixados: <b>${feitos} de ${jg.length}</b></small></div>` : ''}
  ${db.resumo.map((s, i) => { const g = jg[i], r = g && p[g.id], b = (db.bizus || [])[i], on = g && CE.jg && CE.jg.i === i;
    return `<div class="card ce-txt" id="ceBl${i}"><h3>${s.t}${r ? ` <span class="sim-chip ${r.ok === r.n ? 'ok' : 'warn'}">${r.ok === r.n ? '🏆' : '🧠'} ${r.ok}/${r.n}</span>` : ''}</h3>${on ? ceJogo(g, i === db.resumo.length - 1) : `${s.h}${b ? `<div class="ce-bizu">💡 <b>Bizu:</b> ${b}</div>` : ''}${g ? `<button type="button" class="ce-fixar" onclick="ceJogar(${i})"><span>🧠</span><span><b>${r ? 'Fixar de novo' : 'Fixar agora'}</b><small>${g.itens.length} perguntas de um toque, sem olhar o texto</small></span><span>→</span></button>` : ''}`}</div>`; }).join('')}
  <p class="hint">Fontes: ${esc(db.fontes)}. Confira sempre a lei e a jurisprudência atualizadas antes da prova.</p><button class="btn-primary" onclick="ceAba('questoes')">📝 Testar com questões</button>`;
}
function ceCards(db) {
  const p = ceVer(CE.top).c, h = todayISO(), l = db.cards.filter(c => p[c.id]).sort((a, b) => p[a.id].d < p[b.id].d ? -1 : 1), v = l.filter(c => p[c.id].d <= h).length, prox = l.map(c => p[c.id].d).find(d => d > h);
  if (!l.length) return `<div class="card" style="text-align:center"><div class="ce-gic">🃏</div><h3>Você ainda não criou flashcards</h3><p style="margin:10px auto 16px;max-width:520px;line-height:1.6">Resolva as questões e, quando um ponto merecer revisão, toque em <b>🃏 Flashcards</b>. Só entra aqui o que você escolher.</p><button class="btn-primary" onclick="ceAba('questoes')">📝 Ir para as questões</button></div>`;
  return `<div class="kpi-grid">${kpi('Para revisar hoje', v)}${kpi('Meus flashcards', l.length)}${kpi('Próxima revisão', v ? 'Hoje' : fmtDate(prox))}</div>
  <div class="card">${v ? `<p style="margin-bottom:10px">Tente responder antes de virar. Sua nota define quando o card volta.</p><button class="btn-primary" onclick="ceIniciar('c')">▶️ Revisar agora</button>` : '<p>✅ Tudo em dia! Os cards voltam automaticamente na data certa.</p>'}</div>
  <div class="card"><h3>Meus flashcards</h3>${l.map(c => `<div class="ce-meu"><details><summary>${c.f}</summary><div>${c.v}</div></details><small>${p[c.id].d <= h ? 'hoje' : fmtDate(p[c.id].d)}</small><button type="button" class="btn-x" title="Remover flashcard" aria-label="Remover flashcard" onclick="ceFlash('${c.id}')">✕</button></div>`).join('')}</div>`;
}
function ceQPainel(db) {
  const { l, aviso } = ceQuestoes(db), p = ceVer(CE.top), r = l.filter(q => p.q[q.id]), ok = r.filter(q => p.q[q.id].ok).length, b = ceBanca();
  const f = [['todas', `Todas (${l.length})`], ['novas', `Não respondidas (${l.length - r.length})`], ['erradas', `Caderno de erros (${r.length - ok})`]];
  const tec = db.tec.filter(x => b === 'todas' || x.b === b);
  return `${aviso ? `<div class="av-bar"><span>${esc(aviso)}</span></div>` : ceBancaDica()}<div class="kpi-grid">${kpi('Respondidas', `${r.length} / ${l.length}`)}${kpi('Acerto', r.length ? Math.round(ok / r.length * 100) + '%' : '—', 'na última resposta')}${kpi('Para corrigir', r.length - ok)}</div>
  <div class="card"><div class="head-actions" style="margin-bottom:12px;flex-wrap:wrap">${f.map(([k, t]) => `<button class="filter-btn ${CE.filtro === k ? 'active' : ''}" onclick="ceFiltro('${k}')">${t}</button>`).join('')}</div><button class="btn-primary" onclick="ceIniciar('q')">▶️ Resolver até ${CE_LOTE_Q} questões</button><p class="hint" style="margin-top:10px">Depois de responder, toque em <b>🃏 Flashcards</b> para guardar só os pontos que você quiser revisar.</p></div>
  ${tec.length ? `<div class="card"><h3>🔗 Treine também no TEC Concursos</h3><p class="hint">Cadernos com questões reais. Abrem no site do TEC, que pode exigir assinatura.</p>${tec.map(x => `<div style="margin-top:6px"><a href="${esc(x.u)}" target="_blank" rel="noopener" style="color:var(--accent)">${esc(x.n)} ↗</a></div>`).join('')}</div>` : ''}`;
}
function ceSessao(db, t) {
  const s = CE.ses, n = s.ids.length, quest = s.tipo === 'q';
  if (s.i >= n) return `<div class="card" style="text-align:center"><h3>🏁 Sessão concluída</h3><p style="font-size:1.1rem;margin:10px 0">${quest ? `<b>${s.ok} de ${s.feitas}</b> acertos (${Math.round(s.ok / s.feitas * 100)}%)` : `<b>${s.feitas}</b> revis${s.feitas === 1 ? 'ão' : 'ões'} de flashcards`} · ${fmt(s.ms / 60000, 1)} min</p><div class="head-actions" style="justify-content:center;flex-wrap:wrap"><button class="btn-primary" onclick="ceLancar()">✅ Lançar no Diário</button><button class="btn-sec" onclick="CE.ses=null;render()">Não lançar</button></div></div>`;
  const topo = `<div class="ce-sesh"><span>${quest ? 'Questão' : 'Card'} <b>${s.i + 1}</b> de ${n}</span><button class="btn-sec btn-sm" onclick="ceEncerrar()">Encerrar sessão</button></div><div class="sim-prog"><div style="width:${Math.round(s.i / n * 100)}%"></div></div>`;
  if (!quest) {
    const c = db.cards.find(x => x.id === s.ids[s.i]), a = ceVer(CE.top).c[c.id] || { i: 0 }, d = k => { const x = ceIntervalo(a.i, k); return x ? x + (x === 1 ? ' dia' : ' dias') : 'hoje'; };
    return `${topo}<div class="card ce-card"><div class="ce-f">${c.f}</div>${s.virou ? `<hr><div class="ce-v">${c.v}</div>` : ''}</div>${s.virou ? `<div class="ce-notas">${[['Errei', 'btn-danger'], ['Difícil', 'btn-sec'], ['Bom', 'btn-primary'], ['Fácil', 'btn-sec']].map(([l, k], i) => `<button class="${k}" onclick="ceNota(${i})">${l}<small>${d(i)}</small></button>`).join('')}</div>` : '<button class="btn-primary" style="width:100%;justify-content:center" onclick="ceVirar()">Mostrar resposta</button>'}`;
  }
  const q = db.questoes.find(x => x.id === s.ids[s.i]), foi = s.resp !== null, ce = q.tipo === 'CE';
  const ops = ce ? [['C', 'Certo'], ['E', 'Errado']] : q.alt.map((a, i) => [i, a]);
  return `${topo}<div class="card"><div style="margin-bottom:10px"><span class="sim-chip hi">Estilo ${q.b}</span> <span class="sim-chip">${ce ? 'Certo/Errado' : 'Múltipla escolha'}</span></div><div class="ce-enun">${q.q}</div>
  <div class="ce-ops">${ops.map(([v, l]) => { const cls = !foi ? '' : v === q.gab ? 'ok' : v === s.resp ? 'bad' : 'off'; return `<button type="button" class="ce-op ${cls}" ${foi ? 'disabled' : ''} onclick="ceResponder(${ce ? `'${v}'` : v})">${ce ? '' : `<b>${'ABCDE'[v]}</b>`}<span>${l}${foi && !ce && q.ex[v] ? `<small>${q.ex[v]}</small>` : ''}</span></button>`; }).join('')}</div>
  ${foi ? `<div class="ce-com ${s.resp === q.gab ? 'ok' : 'bad'}"><b>${s.resp === q.gab ? '✅ Você acertou!' : '❌ Você errou.'} Gabarito: ${ce ? (q.gab === 'C' ? 'Certo' : 'Errado') : 'ABCDE'[q.gab]}.</b><p>${q.com}</p></div><div class="head-actions" style="flex-wrap:wrap"><button class="btn-primary" onclick="ceProx()">${s.i + 1 < n ? 'Próxima →' : 'Ver resultado'}</button>${q.k ? `<button class="btn-sec" onclick="ceFlash('${q.k}')">${ceVer(CE.top).c[q.k] ? '✅ Nos seus Flashcards (remover)' : '🃏 Flashcards'}</button>` : ''}</div>` : ''}</div>`;
}

/* ================= ABA JOGOS ================= */
function ceJogos(db) {
  if (CE.rl) return ceRaio(db);
  if (CE.cz && CE.cz.on) return ceCruz(db);
  const p = ceVer(CE.top).j, cz = db.cruzadinha, rec = p[CE.top + '-raio'], c = cz && p[cz.id], bl = (db.jogos || []).filter(g => p[g.id]).length;
  const card = (ic, t, d, info, bt, fn) => `<div class="card ce-gcard"><div class="ce-gic">${ic}</div><h3>${t}</h3><p>${d}</p><small class="mu">${info}</small><button class="btn-primary" onclick="${fn}">${bt}</button></div>`;
  return `<div class="ce-gg">${card('⚡', 'Relâmpago', '60 segundos, uma decisão por vez. Errou? O relógio para e você vê o porquê.', rec ? `🏆 Seu recorde: <b>${rec.ok} acertos</b>` : 'Ainda sem recorde', '▶️ Começar', 'ceRaioIni()')}
  ${cz ? card('🧩', 'Cruzadinha', `${cz.palavras.length} palavras-chave do assunto. Cada acerto entrega letras das outras.`, c ? `Último resultado: <b>${c.ok}/${c.n}</b> de primeira` : 'Ainda não jogada', CE.cz ? '▶️ Continuar' : '▶️ Começar', 'ceCruzIni()') : ''}
  ${card('📖', 'Fixação por bloco', 'Perguntas de um toque sobre cada bloco do resumo, para responder de memória.', `Feitos: <b>${bl}/${(db.jogos || []).length}</b>`, 'Ir para o resumo', "ceAba('resumo')")}</div>`;
}

/* ----- Relâmpago: reaproveita os itens dos jogos do resumo ----- */
const CE_RAIO_MS = 60000; let ceRaioTmr = 0;
function ceEmbaralha(a) { for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }
function ceRaioItens(db) {
  const l = [];
  (db.jogos || []).forEach(g => g.itens.forEach(it => {
    if (g.tipo === 'separa') l.push({ t: g.t, q: it.q, op: g.op, r: it.r, e: it.e });
    if (g.tipo === 'caca') { const certa = Math.random() < .5; l.push({ t: 'Certo ou errado?', q: certa ? it.q.replace(/\[.+?\]/, it.c) : it.q.replace(/[\[\]]/g, ''), op: ['Certo', 'Errado'], r: certa ? 0 : 1, e: it.e }); }
  }));
  return ceEmbaralha(l);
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
  const p = ceProg(CE.top).j, k = CE.top + '-raio', ant = (p[k] || {}).ok || 0; r.novo = r.ok > ant;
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
  if (r.fim) return `<div class="card ce-rl"><div class="ce-gic">${r.novo ? '🏆' : '⚡'}</div><h3>${r.novo ? 'Novo recorde!' : 'Fim da rodada!'}</h3><p class="ce-rq">${r.ok} acerto${r.ok === 1 ? '' : 's'} em ${r.n} resposta${r.n === 1 ? '' : 's'}</p><p>🔥 Maior sequência: <b>${r.melhor}</b></p><div class="head-actions" style="justify-content:center;flex-wrap:wrap"><button class="btn-primary" onclick="ceRaioIni()">Mais uma rodada</button><button class="btn-sec" onclick="CE.rl=null;render()">Voltar aos jogos</button></div></div>`;
  const it = r.l[r.i], ms = ceRaioResta(), er = r.erro !== null;
  return `<div class="card ce-rl"><div class="ce-sesh"><span>✅ <b>${r.ok}</b> · 🔥 <b>${r.seq}</b></span><b id="ceRt">${Math.ceil(ms / 1000)}s</b></div><div class="sim-prog"><div id="ceRb" style="width:${ms / CE_RAIO_MS * 100}%"></div></div>
  <p class="mu" style="margin-top:22px">${it.t}</p><p class="ce-rq">${it.q}</p><div class="ce-r2">${it.op.map((o, x) => `<button type="button" class="ce-op ${er ? (x === it.r ? 'ok' : 'bad') : ''}" ${er ? 'disabled' : ''} onclick="ceRaioResp(${x})">${esc(o)}</button>`).join('')}</div>
  ${er ? `<div class="ce-com bad" style="text-align:left"><b>❌ Resposta: ${esc(it.op[it.r])}.</b><p>${it.e}</p></div><button class="btn-primary" onclick="ceRaioSegue()">Continuar ▶️</button>` : ''}</div>`;
}

/* ----- Cruzadinha: monta a grade a partir da lista de palavras ----- */
const ceLetras = s => semAcento(s).toUpperCase().replace(/[^A-Z]/g, '');
/* testa começar por cada palavra e fica com a grade que usa mais palavras e tem menos altura */
function ceCruzMonta(palavras) { return palavras.map((_, k) => ceCruzTenta(palavras, k)).sort((a, b) => b.l.length - a.l.length || a.h - b.h || a.w - b.w)[0]; }
function ceCruzTenta(palavras, ini) {
  const ps = palavras.map((x, i) => ({ i, w: ceLetras(x.p) })).sort((a, b) => (b.i === ini) - (a.i === ini) || b.w.length - a.w.length || a.i - b.i), MAX = 13, g = {}, out = [], K = (x, y) => x + ',' + y;
  const caixa = l => { const x0 = Math.min(...l.map(o => o.x)), y0 = Math.min(...l.map(o => o.y)); return { x0, y0, w: Math.max(...l.map(o => o.h ? o.x + o.w.length : o.x + 1)) - x0, h: Math.max(...l.map(o => o.h ? o.y + 1 : o.y + o.w.length)) - y0 }; };
  const cabe = (w, x, y, h) => {
    const dx = h ? 1 : 0, dy = h ? 0 : 1; let c = 0;
    if (g[K(x - dx, y - dy)] || g[K(x + dx * w.length, y + dy * w.length)]) return 0;
    for (let k = 0; k < w.length; k++) { const X = x + dx * k, Y = y + dy * k, v = g[K(X, Y)]; if (v) { if (v !== w[k]) return 0; c++; } else if (g[K(X + dy, Y + dx)] || g[K(X - dy, Y - dx)]) return 0; }
    return c;
  };
  const poe = (o, x, y, h) => { out.push({ i: o.i, w: o.w, x, y, h }); for (let k = 0; k < o.w.length; k++) g[K(x + (h ? k : 0), y + (h ? 0 : k))] = o.w[k]; };
  let falta = ps.slice(1); if (ps[0]) poe(ps[0], 0, 0, true);
  for (let mudou = true; mudou && falta.length;) {
    mudou = false;
    for (const o of falta) {
      let best = null;
      out.forEach(q => { for (let a = 0; a < q.w.length; a++) for (let b = 0; b < o.w.length; b++) if (q.w[a] === o.w[b]) {
        const h = !q.h, x = q.h ? q.x + a : q.x - b, y = q.h ? q.y - b : q.y + a, c = cabe(o.w, x, y, h); if (!c) continue;
        const bx = caixa(out.concat({ w: o.w, x, y, h })); if (bx.w > MAX) continue;
        const s = c * 12 - bx.w * bx.h / 4 - Math.max(0, bx.h - 13) * 15; if (!best || s > best.s) best = { s, x, y, h };
      } });
      if (best) { poe(o, best.x, best.y, best.h); falta = falta.filter(z => z !== o); mudou = true; break; }
    }
  }
  const b = caixa(out); out.forEach(o => { o.x -= b.x0; o.y -= b.y0; });
  /* numeração de cima para baixo e da esquerda para a direita */
  out.sort((a, c) => a.y - c.y || a.x - c.x); let n = 0, ult = ''; out.forEach(o => { const k = K(o.x, o.y); if (k !== ult) { n++; ult = k; } o.n = n; });
  return { l: out, w: b.w, h: b.h };
}
function ceCruzIni(novo) { if (novo || !CE.cz) CE.cz = { g: ceCruzMonta(CENTRAL_DB[CE.top].cruzadinha.palavras), sel: 0, r: {}, ajuda: {}, dica: {}, txt: '', msg: '', fim: false }; CE.cz.on = true; render(); window.scrollTo(0, 0); }
function ceCruzCel(z, o) { return [...o.w].map((_, k) => (o.x + (o.h ? k : 0)) + ',' + (o.y + (o.h ? 0 : k))); }
/* letras já conhecidas: palavras resolvidas + letras reveladas */
function ceCruzSabe(z) { const m = {}; z.g.l.forEach((o, j) => ceCruzCel(z, o).forEach((c, k) => { if (z.r[j] || (z.dica[j] || []).includes(k)) m[c] = o.w[k]; })); return m; }
function ceCruzFoco() { const e = $('ceCz'); if (e) { e.focus({ preventScroll: true }); e.setSelectionRange(e.value.length, e.value.length); } }
function ceCruzSel(j) { const z = CE.cz; z.sel = j; z.txt = ''; z.msg = ''; simRenderKeepScroll(); if (!z.r[j]) ceCruzFoco(); }
function ceCruzCelula(c) { const z = CE.cz, js = z.g.l.map((o, j) => j).filter(j => ceCruzCel(z, z.g.l[j]).includes(c)), a = js.indexOf(z.sel); ceCruzSel(js[(a + 1) % js.length]); } /* no cruzamento, outro toque troca de palavra */
function ceCruzProx(d) { const z = CE.cz, n = z.g.l.length; for (let k = 1; k <= n; k++) { const j = (z.sel + d * k + n * k) % n; if (!z.r[j]) { ceCruzSel(j); return; } } }
function ceCruzPinta() { const z = CE.cz, o = z.g.l[z.sel], sabe = ceCruzSabe(z); ceCruzCel(z, o).forEach((c, k) => { const e = document.querySelector(`[data-cz="${c}"] span`); if (e) e.textContent = z.txt[k] || sabe[c] || ''; }); }
function ceCruzDigita(el) {
  const z = CE.cz, o = z.g.l[z.sel], v = ceLetras(el.value).slice(0, o.w.length); el.value = z.txt = v;
  if (v.length < o.w.length) { ceCruzPinta(); return; }
  if (v === o.w) { ceCruzCerta(); return; }
  z.ajuda[z.sel] = 1; z.msg = '❌ Ainda não. Apague e tente de novo, ou revele uma letra.'; simRenderKeepScroll(); ceCruzFoco();
}
function ceCruzCerta() {
  const z = CE.cz, db = CENTRAL_DB[CE.top], j = z.sel, o = z.g.l[j]; z.r[j] = { ok: !z.ajuda[j] }; z.txt = '';
  z.msg = `✅ <b>${db.cruzadinha.palavras[o.i].p}</b>: ${db.cruzadinha.palavras[o.i].e}`;
  const n = z.g.l.length; if (Object.keys(z.r).length === n) { z.fim = true; ceProg(CE.top).j[db.cruzadinha.id] = { ok: Object.values(z.r).filter(x => x.ok).length, n, t: Date.now() }; save(); simRenderKeepScroll(); return; }
  for (let k = 1; k <= n; k++) if (!z.r[(j + k) % n]) { z.sel = (j + k) % n; break; }
  simRenderKeepScroll(); ceCruzFoco();
}
function ceCruzDica() {
  const z = CE.cz, j = z.sel, o = z.g.l[j]; if (z.r[j]) return; const sabe = ceCruzSabe(z), k = ceCruzCel(z, o).findIndex(c => !sabe[c]);
  z.ajuda[j] = 1; z.txt = ''; if (k >= 0) (z.dica[j] || (z.dica[j] = [])).push(k);
  const s2 = ceCruzSabe(z); if (ceCruzCel(z, o).every(c => s2[c])) { ceCruzCerta(); return; }
  z.msg = ''; simRenderKeepScroll(); ceCruzFoco();
}
function ceCruz(db) {
  const z = CE.cz, G = z.g, sabe = ceCruzSabe(z), pal = j => db.cruzadinha.palavras[G.l[j].i], o = G.l[z.sel], sel = z.fim ? [] : ceCruzCel(z, o), feitas = Object.keys(z.r).length;
  const cel = {}; G.l.forEach((p, j) => ceCruzCel(z, p).forEach((c, k) => { const e = cel[c] || (cel[c] = { n: 0, ok: false }); if (!k) e.n = p.n; if (z.r[j]) e.ok = true; }));
  const grade = Object.keys(cel).map(c => { const [x, y] = c.split(',').map(Number), k = sel.indexOf(c); return `<button type="button" tabindex="-1" data-cz="${c}" class="ce-cel ${cel[c].ok ? 'ok' : ''} ${k >= 0 ? 'sel' : ''}" style="grid-column:${x + 1};grid-row:${y + 1}" onclick="ceCruzCelula('${c}')">${cel[c].n ? `<i>${cel[c].n}</i>` : ''}<span>${(k >= 0 && z.txt[k]) || sabe[c] || ''}</span></button>`; }).join('');
  const seta = p => p.h ? '→' : '↓', oks = Object.values(z.r).filter(x => x.ok).length;
  const painel = z.fim ? `<div style="text-align:center"><div class="ce-gic">${oks === G.l.length ? '🏆' : '🏁'}</div><h3>Cruzadinha completa!</h3><p style="margin:8px 0 14px"><b>${oks} de ${G.l.length}</b> de primeira, sem ajuda.</p><button class="btn-primary" onclick="ceCruzIni(true)">Mais uma rodada</button></div>`
    : `<small class="mu">${o.n} ${seta(o)} · ${o.w.length} letras</small><p class="ce-pista">${pal(z.sel).d}</p>${z.r[z.sel] ? `<p>✅ <b>${pal(z.sel).p}</b>: ${pal(z.sel).e}</p>` : `<input id="ceCz" class="cell" maxlength="${o.w.length + 4}" value="${z.txt}" placeholder="Digite a palavra inteira" aria-label="Resposta" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" oninput="if(!event.isComposing)ceCruzDigita(this)" oncompositionend="ceCruzDigita(this)">`}
    <div class="head-actions" style="margin-top:10px;flex-wrap:wrap">${z.r[z.sel] ? '' : '<button class="btn-sec btn-sm" onclick="ceCruzDica()">💡 Revelar letra</button>'}<button class="btn-sec btn-sm" onclick="ceCruzProx(1)">Próxima →</button></div>`;
  return `<div class="ce-sesh"><span>🧩 <b>${feitas}</b> de ${G.l.length} palavras</span><button class="btn-sec btn-sm" onclick="CE.cz.on=false;render()">Voltar aos jogos</button></div><div class="sim-prog"><div style="width:${Math.round(feitas / G.l.length * 100)}%"></div></div>
  <div class="ce-czw"><div class="card ce-czp">${painel}<div class="ce-czm" aria-live="polite">${z.msg}</div></div>
  <div class="card ce-czg"><div class="ce-grade" style="grid-template-columns:repeat(${G.w},minmax(0,1fr));max-width:${G.w * 42}px">${grade}</div></div></div>
  <div class="card"><h3>Pistas</h3>${G.l.map((p, j) => `<button type="button" class="ce-pl ${j === z.sel && !z.fim ? 'on' : ''} ${z.r[j] ? 'ok' : ''}" ${z.fim ? 'disabled' : ''} onclick="ceCruzSel(${j});window.scrollTo(0,0)"><b>${p.n} ${seta(p)}</b> <span>${pal(j).d}${z.r[j] ? ` <b>${pal(j).p}</b>` : ''}</span></button>`).join('')}</div>`;
}

(() => {
  const st = document.createElement('style');
  st.textContent = `.ce-banca{display:flex;align-items:center;gap:8px;font-size:.84rem;font-weight:600;white-space:nowrap}.ce-banca select{width:auto;min-width:170px}
.ce-txt{line-height:1.6;font-size:.92rem}.ce-txt h3{margin-bottom:10px}.ce-txt ul,.ce-txt ol{padding-left:22px;margin:6px 0 10px}.ce-txt li{margin-bottom:6px}.ce-txt p{margin:6px 0}.ce-tw{overflow-x:auto;margin:8px 0}.ce-tw table{min-width:560px}.ce-tw td{vertical-align:top;white-space:normal}
.ce-meu{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--border);font-size:.9rem;line-height:1.55}.ce-meu details{flex:1;min-width:0}.ce-meu summary{cursor:pointer}.ce-meu details>div{margin-top:8px;padding:8px 12px;border-left:3px solid var(--accent)}.ce-meu small{white-space:nowrap;color:var(--text-muted)}
.ce-sesh{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.ce-card{padding:34px 22px;text-align:center;font-size:1.08rem;line-height:1.65}.ce-f,.ce-v{display:table;margin:0 auto;text-align:left}.ce-sesh+.sim-prog{margin-bottom:14px}.container>.hint{margin:0 0 14px}.ce-card hr{border:0;border-top:1px solid var(--border);margin:20px 0}
.ce-notas{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.ce-notas button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:10px 4px}.ce-notas small{font-weight:400;opacity:.8}
.ce-enun{line-height:1.65;font-size:1rem;margin-bottom:14px}.ce-ops{display:flex;flex-direction:column;gap:8px;margin-bottom:14px}.ce-op{display:flex;gap:10px;text-align:left;padding:11px 14px;border:1px solid var(--border);border-radius:10px;background:var(--bg-input);color:var(--text-main);font:inherit;font-size:.92rem;line-height:1.5;cursor:pointer}.ce-op:not(:disabled):hover{border-color:var(--accent)}.ce-op:disabled{cursor:default}.ce-op.ok{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--bg-card))}.ce-op.bad{border-color:var(--danger);background:color-mix(in srgb,var(--danger) 14%,var(--bg-card))}.ce-op.off{opacity:.8}.ce-op small{display:block;margin-top:4px;color:var(--text-muted)}
.ce-com{border-left:3px solid var(--ok);padding:10px 14px;margin-bottom:14px;background:var(--bg-input);border-radius:0 10px 10px 0;line-height:1.6}.ce-com.bad{border-left-color:var(--danger)}.ce-com p{margin-top:6px}
.ce-bizu{margin:12px 0;padding:10px 14px;border-radius:10px;border:1px solid color-mix(in srgb,var(--warning) 45%,transparent);background:color-mix(in srgb,var(--warning) 12%,var(--bg-card))}
.ce-fixar{display:flex;align-items:center;gap:14px;width:100%;max-width:460px;margin-top:14px;padding:12px 16px;border:1px solid color-mix(in srgb,var(--primary) 45%,transparent);border-radius:14px;background:color-mix(in srgb,var(--primary) 9%,var(--bg-card));color:var(--text-main);font:inherit;text-align:left;cursor:pointer;transition:border-color .15s,background-color .15s}.ce-fixar:hover{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 16%,var(--bg-card))}.ce-fixar span:nth-child(1){font-size:1.4rem}.ce-fixar span:nth-child(2){flex:1}.ce-fixar small{display:block;color:var(--text-muted);font-size:.8rem}
.ce-palco{max-width:640px;margin:0 auto;padding:10px 0 4px;text-align:center}.ce-palco .ce-rq{margin:8px 0 22px;min-height:3em;display:flex;align-items:center;justify-content:center}.ce-pts{display:flex;justify-content:center;gap:7px;margin-bottom:18px}.ce-pts i{width:28px;height:5px;border-radius:9px;background:color-mix(in srgb,var(--text-main) 16%,transparent)}.ce-pts i.ok{background:var(--ok)}.ce-pts i.bad{background:var(--danger)}
.ce-tiles{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}.ce-tile{flex:0 1 200px;min-height:58px;padding:10px 12px;border:1.5px solid var(--border);border-radius:14px;background:var(--bg-input);color:var(--text-main);font:inherit;font-size:.95rem;font-weight:600;cursor:pointer;transition:transform .1s,border-color .15s}.ce-tiles.duas .ce-tile{flex:1 1 0;min-height:68px;font-size:1.05rem}.ce-tile:not(:disabled):hover{border-color:var(--primary);transform:translateY(-2px)}.ce-tile:disabled{cursor:default}.ce-tile.ok{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 22%,var(--bg-card))}.ce-tile.bad{border-color:var(--danger);background:color-mix(in srgb,var(--danger) 20%,var(--bg-card))}.ce-tile.off{opacity:.35}
.ce-fb{min-height:104px;padding-top:16px}.ce-fb p{margin-bottom:12px}.ce-fb .ok{color:var(--ok)}.ce-fb .bad{color:var(--danger)}.ce-link{border:0;background:none;color:var(--text-muted);font:inherit;font-size:.82rem;cursor:pointer;padding:6px}.ce-link:hover{color:var(--text-main)}
.ce-rever{text-align:left;margin:14px 0;padding:12px 16px;border-radius:12px;background:var(--bg-input)}.ce-rever small{display:block;color:var(--text-muted)}.ce-pes{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:16px}
.ce-palco .ce-fr{display:block;line-height:2}.ce-fr button{background:none;border:0;border-radius:6px;color:inherit;font:inherit;padding:1px 3px;cursor:pointer}.ce-fr button:hover{background:color-mix(in srgb,var(--primary) 28%,transparent)}.ce-fr s{color:var(--danger)}.ce-fr u{text-decoration-color:var(--danger)}.ce-fr b{color:var(--ok)}@media(max-width:560px){.ce-tile{flex:1 1 42%}}
.ce-gg{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}.ce-gcard{display:flex;flex-direction:column;gap:8px;margin:0}.ce-gcard .btn-primary{margin-top:auto;justify-content:center}.ce-gcard p{line-height:1.5;font-size:.9rem}.ce-gic{font-size:2.2rem;line-height:1.2}
.ce-rl{text-align:center;max-width:680px;margin:0 auto}.ce-rq{font-size:1.25rem;font-weight:600;line-height:1.5;margin:10px 0 20px}.ce-r2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}.ce-r2 .ce-op{justify-content:center;padding:18px 8px;font-size:1.05rem;font-weight:700}
.ce-czw{display:grid;grid-template-columns:320px 1fr;gap:14px;align-items:start}.ce-czw>*{min-width:0;margin:0}.ce-czw{margin-bottom:14px}.ce-czp{position:sticky;top:8px;z-index:3}.ce-pista{font-size:1.05rem;font-weight:600;line-height:1.5;margin:6px 0 12px}.ce-czp input{text-transform:uppercase;letter-spacing:.12em;font-weight:700;font-size:1rem}.ce-czp input::placeholder{text-transform:none;letter-spacing:0;font-weight:400}.ce-czm{min-height:3em;margin-top:12px;font-size:.88rem;line-height:1.5}
.ce-grade{display:grid;gap:3px;margin:0 auto}.ce-cel{position:relative;aspect-ratio:1;min-width:0;padding:0;border:1px solid var(--border);border-radius:5px;background:var(--bg-input);color:var(--text-main);font:inherit;font-weight:700;font-size:clamp(.7rem,2.6vw,1.05rem);cursor:pointer}.ce-cel i{position:absolute;top:0;left:2px;font-size:.52rem;font-style:normal;font-weight:600;color:var(--text-muted)}.ce-cel.ok{background:color-mix(in srgb,var(--ok) 20%,var(--bg-card));border-color:var(--ok)}.ce-cel.sel{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);background:color-mix(in srgb,var(--accent) 18%,var(--bg-card))}
.ce-pl{display:flex;gap:10px;width:100%;text-align:left;padding:8px 10px;border:0;border-radius:8px;background:none;color:var(--text-main);font:inherit;font-size:.88rem;line-height:1.45;cursor:pointer}.ce-pl>b{white-space:nowrap}.ce-pl:hover,.ce-pl.on{background:color-mix(in srgb,var(--primary) 12%,transparent)}.ce-pl.ok span b{color:var(--ok)}@media(max-width:900px){.ce-czw{grid-template-columns:minmax(0,1fr)}.ce-czg{padding:10px}.ce-czm{min-height:0}}`;
  document.head.appendChild(st);
  PAGES.central = pageCentral;
})();
