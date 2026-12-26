'use strict';
/* ================= CENTRAL DE ESTUDOS =================
   Resumo, flashcards e questões por assunto. O conteúdo fica em arquivos próprios (central/<id>.js), carregados só ao abrir.
   Usa as funções do index.html (S, save, render, esc, toast…) e guarda o progresso em S.central[<id do assunto>]:
     q: { idQuestao: { ok, n, e, t } }   c: { idCard: { i (intervalo em dias), d (próxima revisão), n, t } } */
const CENTRAL_DB = {};
const CE = { top: '', aba: 'resumo', erro: '', ses: null, filtro: 'todas' };
const CE_BANCAS = ['Cebraspe', 'FGV', 'FCC'];
const CE_LOTE_Q = 10, CE_LOTE_C = 20, CE_TETO_MS = 5 * 60000; /* pausa longa numa questão não vira hora de estudo */

function centralAdd(o) { CENTRAL_DB[o.id] = o; }
function ceMeta(id) { for (const m of CENTRAL_INDICE) { const t = m.topicos.find(x => x.id === id); if (t) return Object.assign({ materia: m.nome }, t); } return null; }
function ceProg(id) { const b = S.central || (S.central = {}); const p = b[id] || (b[id] = {}); if (!p.q) p.q = {}; if (!p.c) p.c = {}; return p; }
function ceVer(id) { const p = (S.central || {})[id] || {}; return { q: p.q || {}, c: p.c || {} }; }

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
  CE.top = id; CE.aba = aba || 'resumo'; CE.ses = null; CE.erro = '';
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
function ceAba(a) { if (a === CE.aba) return; ceSair(() => { CE.aba = a; render(); }); }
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
    const h = todayISO(), venc = db.cards.filter(c => p.c[c.id] && p.c[c.id].d <= h), nov = db.cards.filter(c => !p.c[c.id]);
    ids = venc.concat(nov).slice(0, CE_LOTE_C).map(c => c.id);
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
  if (!ok && q.k) p.c[q.k] = { i: 0, d: todayISO(), n: (p.c[q.k] || {}).n || 0, t: Date.now() }; /* errou: o flashcard do ponto volta hoje */
  save(); simRenderKeepScroll();
}
function ceVirar() { if (CE.ses) { CE.ses.virou = true; simRenderKeepScroll(); } }
/* intervalo em dias: 0 = repete na mesma sessão */
function ceIntervalo(ant, nota) { return nota === 0 ? 0 : nota === 1 ? Math.max(1, Math.round(ant * 1.2)) : nota === 2 ? (ant < 1 ? 1 : ant < 3 ? 3 : Math.round(ant * 2.5)) : (ant < 1 ? 4 : Math.round(ant * 3.5)); }
function ceNota(n) {
  const s = CE.ses; if (!s || !s.virou) return;
  const id = s.ids[s.i], p = ceProg(CE.top), a = p.c[id] || { i: 0, n: 0 }, i = Math.min(365, ceIntervalo(a.i, n));
  ceTempo(); s.feitas++; if (n > 0) s.ok++; else s.ids.push(id);
  p.c[id] = { i, d: addDaysISO(todayISO(), i), n: a.n + 1, t: Date.now() };
  save(); ceProx();
}
function ceProx() { const s = CE.ses; s.i++; s.resp = null; s.virou = false; s.t0 = Date.now(); render(); window.scrollTo(0, 0); }
function ceEncerrar() { const s = CE.ses; if (!s) return; if (!s.feitas) { CE.ses = null; render(); return; } s.i = s.ids.length; render(); window.scrollTo(0, 0); }
function ceLancar() {
  const s = CE.ses, t = ceMeta(CE.top); if (!s || !s.feitas) return;
  const crono = DR.t.run, min = crono ? 0 : Math.max(.1, Math.round(s.ms / 6000) / 10), quest = s.tipo === 'q', materia = canonMateria(t.materia);
  ensureMateria(materia);
  S.diario.push({ materia, aula: '', assunto: t.titulo, forma: quest ? 'Avulso' : 'Anki', pi: '', pf: '', vi: '', vf: '', vmin: '', data: todayISO(), min, q: quest ? s.feitas : '', a: quest ? s.ok : '', obs: 'Central de Estudos' + (quest ? ' · ' + (s.banca === 'todas' ? 'todas as bancas' : s.banca) : ` · ${s.feitas} revisões de flashcards`), taskId: null, fim: false, ts: Date.now(), id: uid() });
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
  const abas = [['resumo', '📖 Resumo'], ['bizus', '💡 Bizus'], ['cards', '🃏 Flashcards'], ['questoes', '📝 Questões']];
  const corpo = CE.ses ? ceSessao(db, t) : { resumo: ceResumo, bizus: ceBizus, cards: ceCards, questoes: ceQPainel }[CE.aba](db);
  return `<div class="container">${topo}${head(esc(t.titulo), esc(t.materia) + ' · conteúdo revisado em ' + fmtDate(db.revisado), ceBancaSel())}
  <div class="ds-toolbar"><div class="ds-tabs">${abas.map(([k, l]) => `<button class="${k === CE.aba ? 'on' : ''}" onclick="ceAba('${k}')">${l}</button>`).join('')}</div></div>${corpo}</div>`;
}
function ceHub() {
  const venc = ceHoje(), meus = new Set(minhasMaterias().map(semAcento)), mats = CENTRAL_INDICE.slice().sort((a, b) => meus.has(semAcento(b.nome)) - meus.has(semAcento(a.nome)));
  return `<div class="container">${head('📚 Central de Estudos', 'Leia o resumo, revise os flashcards e resolva questões no estilo da sua banca.', ceBancaSel())}${ceBancaDica()}
  ${venc ? `<div class="av-bar"><span>🃏 <b>${venc} flashcard(s) para revisar hoje.</b></span></div>` : ''}
  ${mats.map(m => `<div class="card"><h3>${m.ico} ${esc(m.nome)}${meus.has(semAcento(m.nome)) ? ' <span class="pill b">no seu plano</span>' : ''}</h3><div class="sim-grid">${m.topicos.map(t => {
    const p = ceVer(t.id), r = Object.values(p.q), ok = r.filter(x => x.ok).length, v = ceVencidos(t.id);
    return `<div class="sim-hub-card" role="button" tabindex="0" onclick="ceAbrir('${t.id}')" onkeydown="if(event.key==='Enter')ceAbrir('${t.id}')"><div class="sim-hub-top"><h3 class="sim-hub-title">${esc(t.titulo)}</h3>${v ? `<span class="sim-chip warn">🃏 ${v} hoje</span>` : ''}</div><p class="sim-hub-sub">${esc(t.sub)}</p><div class="sim-prog"><div style="width:${Math.round(r.length / t.nq * 100)}%"></div></div><div class="sim-hub-stats"><span>Questões: <b>${r.length}/${t.nq}</b></span>${r.length ? `<span>Acerto: <b>${Math.round(ok / r.length * 100)}%</b></span>` : ''}<span>Cards: <b>${Object.keys(p.c).length}/${t.nc}</b></span></div><small class="mu">${t.bancas.join(' · ')}</small></div>`;
  }).join('')}</div></div>`).join('')}</div>`;
}
function ceResumo(db) { return db.resumo.map(s => `<div class="card ce-txt"><h3>${s.t}</h3>${s.h}</div>`).join('') + `<p class="hint">Fontes: ${esc(db.fontes)}. Confira sempre a lei e a jurisprudência atualizadas antes da prova.</p><button class="btn-primary" onclick="ceAba('cards')">🃏 Fixar com flashcards</button>`; }
function ceBizus(db) { return `<div class="card ce-txt"><h3>💡 Bizus de última hora</h3><ul>${db.bizus.map(b => `<li>${b}</li>`).join('')}</ul></div>`; }
function ceCards(db) {
  const p = ceVer(CE.top), h = todayISO(), v = db.cards.filter(c => p.c[c.id] && p.c[c.id].d <= h).length, n = db.cards.filter(c => !p.c[c.id]).length, prox = Object.values(p.c).map(x => x.d).filter(d => d > h).sort()[0];
  return `<div class="kpi-grid">${kpi('Para revisar hoje', v)}${kpi('Novos', n)}${kpi('Agendados', db.cards.length - v - n, prox ? 'próximo em ' + fmtDate(prox) : '')}</div>
  <div class="card">${v + n ? `<p>Tente responder antes de virar. Sua nota define quando o card volta.</p><button class="btn-primary" onclick="ceIniciar('c')">▶️ Estudar flashcards</button>` : '<p>✅ Tudo em dia! Os cards voltam automaticamente na data certa.</p>'}</div>`;
}
function ceQPainel(db) {
  const { l, aviso } = ceQuestoes(db), p = ceVer(CE.top), r = l.filter(q => p.q[q.id]), ok = r.filter(q => p.q[q.id].ok).length, b = ceBanca();
  const f = [['todas', `Todas (${l.length})`], ['novas', `Não respondidas (${l.length - r.length})`], ['erradas', `Caderno de erros (${r.length - ok})`]];
  const tec = db.tec.filter(x => b === 'todas' || x.b === b);
  return `${aviso ? `<div class="av-bar"><span>${esc(aviso)}</span></div>` : ceBancaDica()}<div class="kpi-grid">${kpi('Respondidas', `${r.length} / ${l.length}`)}${kpi('Acerto', r.length ? Math.round(ok / r.length * 100) + '%' : '—', 'na última resposta')}${kpi('Para corrigir', r.length - ok)}</div>
  <div class="card"><div class="head-actions" style="margin-bottom:12px;flex-wrap:wrap">${f.map(([k, t]) => `<button class="filter-btn ${CE.filtro === k ? 'active' : ''}" onclick="ceFiltro('${k}')">${t}</button>`).join('')}</div><button class="btn-primary" onclick="ceIniciar('q')">▶️ Resolver até ${CE_LOTE_Q} questões</button><p class="hint" style="margin-top:10px">Ao errar, o flashcard daquele ponto entra na revisão de hoje.</p></div>
  ${tec.length ? `<div class="card"><h3>🔗 Treine também no TEC Concursos</h3><p class="hint">Cadernos com questões reais. Abrem no site do TEC, que pode exigir assinatura.</p>${tec.map(x => `<div style="margin-top:6px"><a href="${esc(x.u)}" target="_blank" rel="noopener" style="color:var(--accent)">${esc(x.n)} ↗</a></div>`).join('')}</div>` : ''}`;
}
function ceSessao(db, t) {
  const s = CE.ses, n = s.ids.length, quest = s.tipo === 'q';
  if (s.i >= n) return `<div class="card" style="text-align:center"><h3>🏁 Sessão concluída</h3><p style="font-size:1.1rem;margin:10px 0">${quest ? `<b>${s.ok} de ${s.feitas}</b> acertos (${Math.round(s.ok / s.feitas * 100)}%)` : `<b>${s.feitas}</b> revisões de flashcards`} · ${fmt(s.ms / 60000, 1)} min</p><div class="head-actions" style="justify-content:center;flex-wrap:wrap"><button class="btn-primary" onclick="ceLancar()">✅ Lançar no Diário</button><button class="btn-sec" onclick="CE.ses=null;render()">Não lançar</button></div></div>`;
  const topo = `<div class="ce-sesh"><span>${quest ? 'Questão' : 'Card'} <b>${s.i + 1}</b> de ${n}</span><button class="btn-sec btn-sm" onclick="ceEncerrar()">Encerrar sessão</button></div><div class="sim-prog"><div style="width:${Math.round(s.i / n * 100)}%"></div></div>`;
  if (!quest) {
    const c = db.cards.find(x => x.id === s.ids[s.i]), a = ceVer(CE.top).c[c.id] || { i: 0 }, d = k => { const x = ceIntervalo(a.i, k); return x ? x + (x === 1 ? ' dia' : ' dias') : 'hoje'; };
    return `${topo}<div class="card ce-card"><div class="ce-f">${c.f}</div>${s.virou ? `<hr><div class="ce-v">${c.v}</div>` : ''}</div>${s.virou ? `<div class="ce-notas">${[['Errei', 'btn-danger'], ['Difícil', 'btn-sec'], ['Bom', 'btn-primary'], ['Fácil', 'btn-sec']].map(([l, k], i) => `<button class="${k}" onclick="ceNota(${i})">${l}<small>${d(i)}</small></button>`).join('')}</div>` : '<button class="btn-primary" style="width:100%;justify-content:center" onclick="ceVirar()">Mostrar resposta</button>'}`;
  }
  const q = db.questoes.find(x => x.id === s.ids[s.i]), foi = s.resp !== null, ce = q.tipo === 'CE';
  const ops = ce ? [['C', 'Certo'], ['E', 'Errado']] : q.alt.map((a, i) => [i, a]);
  return `${topo}<div class="card"><div style="margin-bottom:10px"><span class="sim-chip hi">Estilo ${q.b}</span> <span class="sim-chip">${ce ? 'Certo/Errado' : 'Múltipla escolha'}</span></div><div class="ce-enun">${q.q}</div>
  <div class="ce-ops">${ops.map(([v, l]) => { const cls = !foi ? '' : v === q.gab ? 'ok' : v === s.resp ? 'bad' : 'off'; return `<button type="button" class="ce-op ${cls}" ${foi ? 'disabled' : ''} onclick="ceResponder(${ce ? `'${v}'` : v})">${ce ? '' : `<b>${'ABCDE'[v]}</b>`}<span>${l}${foi && !ce && q.ex[v] ? `<small>${q.ex[v]}</small>` : ''}</span></button>`; }).join('')}</div>
  ${foi ? `<div class="ce-com ${s.resp === q.gab ? 'ok' : 'bad'}"><b>${s.resp === q.gab ? '✅ Você acertou!' : '❌ Você errou.'} Gabarito: ${ce ? (q.gab === 'C' ? 'Certo' : 'Errado') : 'ABCDE'[q.gab]}.</b><p>${q.com}</p></div><button class="btn-primary" onclick="ceProx()">${s.i + 1 < n ? 'Próxima →' : 'Ver resultado'}</button>` : ''}</div>`;
}

(() => {
  const st = document.createElement('style');
  st.textContent = `.ce-banca{display:flex;align-items:center;gap:8px;font-size:.84rem;font-weight:600;white-space:nowrap}.ce-banca select{width:auto;min-width:170px}
.ce-txt{line-height:1.6;font-size:.92rem}.ce-txt h3{margin-bottom:10px}.ce-txt ul,.ce-txt ol{padding-left:22px;margin:6px 0 10px}.ce-txt li{margin-bottom:6px}.ce-txt p{margin:6px 0}.ce-tw{overflow-x:auto;margin:8px 0}.ce-tw table{min-width:560px}.ce-tw td{vertical-align:top;white-space:normal}
.ce-sesh{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.ce-card{padding:34px 22px;text-align:center;font-size:1.08rem;line-height:1.65}.ce-f,.ce-v{display:table;margin:0 auto;text-align:left}.ce-sesh+.sim-prog{margin-bottom:14px}.container>.hint{margin:0 0 14px}.ce-card hr{border:0;border-top:1px solid var(--border);margin:20px 0}
.ce-notas{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.ce-notas button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:10px 4px}.ce-notas small{font-weight:400;opacity:.8}
.ce-enun{line-height:1.65;font-size:1rem;margin-bottom:14px}.ce-ops{display:flex;flex-direction:column;gap:8px;margin-bottom:14px}.ce-op{display:flex;gap:10px;text-align:left;padding:11px 14px;border:1px solid var(--border);border-radius:10px;background:var(--bg-input);color:var(--text-main);font:inherit;font-size:.92rem;line-height:1.5;cursor:pointer}.ce-op:not(:disabled):hover{border-color:var(--accent)}.ce-op:disabled{cursor:default}.ce-op.ok{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--bg-card))}.ce-op.bad{border-color:var(--danger);background:color-mix(in srgb,var(--danger) 14%,var(--bg-card))}.ce-op.off{opacity:.8}.ce-op small{display:block;margin-top:4px;color:var(--text-muted)}
.ce-com{border-left:3px solid var(--ok);padding:10px 14px;margin-bottom:14px;background:var(--bg-input);border-radius:0 10px 10px 0;line-height:1.6}.ce-com.bad{border-left-color:var(--danger)}.ce-com p{margin-top:6px}`;
  document.head.appendChild(st);
  PAGES.central = pageCentral;
})();
