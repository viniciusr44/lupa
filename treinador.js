/* LUPA · painel do treinador: alunas, check shape mês a mês e avaliação. */
(() => {
  'use strict';
  const NV = window.LupaNuvem;
  const MASCOT = 'lupa-256.jpg';
  const POSES = [{ id: 'frente', label: 'Frente' }, { id: 'lado', label: 'Lado' }, { id: 'costas', label: 'Costas' }];
  const ICONS = {
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>'
  };
  const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shortDate = iso => (iso ? `${iso.slice(8, 10)}/${iso.slice(5, 7)}` : '');
  const fmt1 = n => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
  const diffDays = (a, b) => Math.round((new Date(`${b}T12:00`) - new Date(`${a}T12:00`)) / 864e5);
  const appLink = () => `${location.origin}${location.pathname.replace(/treinador\.html$/, '')}`;

  const T = { step: 'loading', info: null, athletes: [], athlete: null, sessions: [], cmp: { a: '', b: '', pose: 'frente', mode: 'slide', pos: 50 }, evals: {}, draft: {}, error: '', busy: false };
  const URLS = new Map();
  const activation = (location.hash.match(/^#ativar-([A-Z0-9]{24})$/i) || [])[1] || '';

  let toastT = 0;
  function toast(m) { const el = $('#toast'); el.textContent = m; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600); }
  async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { return false; } }

  /* ---------- telas ---------- */
  function band() {
    const name = T.info && T.info.name ? T.info.name : '';
    const title = T.step === 'athlete' && T.athlete ? T.athlete.name || 'Aluna' : name ? `Oi, ${name}` : 'Painel do treinador';
    return `<div class="wrap"><div class="topline"><img class="avatar" src="${MASCOT}" alt="Lupa" width="48" height="48"><div class="who"><p class="eyebrow">LUPA · Treinador</p><h1>${esc(title)}</h1></div></div></div>`;
  }
  function view() {
    if (T.step === 'loading') return `<p class="small muted">Carregando...</p>`;
    if (T.step === 'error') return `<article class="card stack"><p class="status stop">${ic('alert', 'sm')}<span>${esc(T.error || 'Algo deu errado.')}</span></p><button class="btn" data-act="reload">Tentar de novo</button></article>`;
    if (T.step === 'activate') {
      return `<article class="card stack"><h2 class="h2s">Ativar o acesso de treinador</h2><p class="small">Esse link é de uso único. Ele cria o seu acesso de treinador na LUPA neste aparelho.</p>
        <label class="field">Seu nome (as alunas veem)<input id="t-name" data-draft="name" placeholder="ex.: Vinicius" autocomplete="given-name" value="${esc(T.draft.name || '')}"></label>
        <button class="btn primary" data-act="activate" ${T.busy ? 'disabled' : ''}>Ativar</button></article>`;
    }
    if (T.step === 'login') {
      return `<article class="card stack"><h2 class="h2s">Entrar no painel</h2><p class="small">Digite o seu código de acesso de treinador. Ele aparece no painel, no aparelho onde você ativou.</p>
        <label class="field">Código de acesso<input id="t-code" data-draft="code" placeholder="XXXX-XXXX-XXXX-XXXX" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${esc(T.draft.code || '')}"></label>
        ${T.error ? `<p class="status stop">${ic('alert', 'sm')}<span>${esc(T.error)}</span></p>` : ''}
        <button class="btn primary" data-act="login" ${T.busy ? 'disabled' : ''}>Entrar</button></article>`;
    }
    if (T.step === 'notcoach') return `<article class="card stack"><h2 class="h2s">Este aparelho não é de treinador</h2><p class="small">Abra o link de ativação que você recebeu ou entre com o seu código de acesso.</p><button class="btn" data-act="to-login">Entrar com código</button></article>`;
    if (T.step === 'home') return home();
    if (T.step === 'athlete') return athlete();
    return '';
  }
  function home() {
    const link = `${appLink()}#treinador-${T.info.coach_code}`;
    const list = T.athletes.length
      ? T.athletes.map(a => `<button class="card athlete" data-act="open-athlete" data-id="${a.id}"><span class="icotile wine">${esc((a.name || '?').slice(0, 1).toUpperCase())}</span><span class="txt"><b>${esc(a.name || 'Sem nome')}</b><span class="small muted">${a.photos_consent ? (a.last_photo ? `Último check shape em ${shortDate(a.last_photo)} · ${a.photo_days} ${Number(a.photo_days) === 1 ? 'mês' : 'meses'}` : 'Ainda sem fotos') : 'Fotos não liberadas pela aluna'}</span></span>${ic('right', 'sm')}</button>`).join('')
      : `<article class="card empty"><img src="${MASCOT}" alt="" width="64" height="64"><h3>Nenhuma aluna ainda</h3><p class="small muted">Mande o link de cima pra aluna. Quando ela aceitar, aparece aqui.</p></article>`;
    return `<article class="card stack" aria-label="Link para as alunas"><div class="between"><h3>Link para as alunas</h3><span class="codepill num">${esc(T.info.coach_code)}</span></div>
        <p class="small muted">A aluna abre o link e aceita. Se ela usa a LUPA pela tela de início, passe só o código <b>${esc(T.info.coach_code)}</b> pra ela colocar em Ajustes, no campo Treinador.</p>
        <div class="fields"><button class="btn primary" data-act="share-link" data-link="${esc(link)}">${ic('share', 'sm')} Compartilhar</button><button class="btn" data-act="copy-link" data-link="${esc(link)}">${ic('copy', 'sm')} Copiar link</button></div></article>
      <div class="section-title"><h2>Alunas</h2><span class="aside">${T.athletes.length}</span></div>
      <div class="stack g8">${list}</div>
      <details class="disc"><summary>${ic('info', 'sm')} Seu código de acesso</summary><div class="body"><p>Use para abrir este painel em outro aparelho. Não passe pra ninguém.</p><div class="codebox"><span class="tiny muted">Código de acesso</span><b class="num">${esc(NV.code())}</b><button class="btn sm" data-act="copy-code">${ic('copy', 'sm')} Copiar</button></div></div></details>`;
  }
  function athlete() {
    const a = T.athlete, ss = T.sessions, C = T.cmp;
    const back = `<button class="linkbtn" data-act="home">${ic('left', 'sm')} Alunas</button>`;
    if (!a.photos_consent) return `${back}<article class="card stack"><p class="status warn">${ic('alert', 'sm')}<span>${esc(a.name || 'A aluna')} não liberou as fotos do check shape no servidor. Ela pode ligar em Ajustes, no app.</span></p></article>`;
    if (!ss.length) return `${back}<article class="card empty"><img src="${MASCOT}" alt="" width="64" height="64"><h3>Ainda sem check shape</h3><p class="small muted">Quando ${esc(a.name || 'ela')} tirar as fotos do mês, elas aparecem aqui.</p></article>`;
    const last = ss[ss.length - 1];
    if (ss.length === 1) {
      return `${back}<article class="card stack"><h3>Check shape de ${shortDate(last.day)}</h3><div class="trio">${POSES.map(p => `<figure><img data-path="${esc((last.photos[p.id] || {}).path || '')}" alt="${p.label}"><figcaption>${p.label}</figcaption></figure>`).join('')}</div><p class="small muted">A comparação aparece quando ela tirar as fotos do próximo mês.</p>${evalBox(last.day)}</article>`;
    }
    if (!ss.some(s => s.day === C.a)) C.a = ss[ss.length - 2].day;
    if (!ss.some(s => s.day === C.b) || C.b === C.a) C.b = last.day !== C.a ? last.day : ss[ss.length - 2].day;
    const A = ss.find(s => s.day === C.a), B = ss.find(s => s.day === C.b);
    const ok = p => !!(A.photos[p] && B.photos[p]);
    if (!ok(C.pose)) { const f = POSES.find(p => ok(p.id)); if (f) C.pose = f.id; }
    const pa = (A.photos[C.pose] || {}).path || '', pb = (B.photos[C.pose] || {}).path || '';
    const opts = sel => ss.map(s => `<option value="${s.day}" ${s.day === sel ? 'selected' : ''}>${shortDate(s.day)}</option>`).join('');
    const wa = A.weight, wb = B.weight;
    const facts = [`${diffDays(A.day, B.day)} dias entre as fotos`, wa && wb ? `peso ${fmt1(wa)} → ${fmt1(wb)} kg (${wb - wa > 0 ? '+' : ''}${fmt1(wb - wa)})` : ''].filter(Boolean).join(' · ');
    const cmp = C.mode === 'side'
      ? `<div class="cmp2"><figure><img data-path="${esc(pa)}" alt="Antes, ${shortDate(A.day)}"><figcaption>Antes · ${shortDate(A.day)}</figcaption></figure><figure><img data-path="${esc(pb)}" alt="Depois, ${shortDate(B.day)}"><figcaption>Depois · ${shortDate(B.day)}</figcaption></figure></div>`
      : `<div class="cmp" data-cmp style="--pos:${C.pos}%"><img data-path="${esc(pb)}" alt="Depois, ${shortDate(B.day)}"><div class="beforewrap"><img data-path="${esc(pa)}" alt="Antes, ${shortDate(A.day)}"></div><span class="lbl l">Antes · ${shortDate(A.day)}</span><span class="lbl r">Depois · ${shortDate(B.day)}</span><span class="handle" aria-hidden="true"></span></div><p class="tiny muted center">Arraste para os lados para ver o antes e o depois.</p>`;
    return `${back}<article class="card stack" aria-label="Comparação do check shape">
        <div class="fields"><label class="field">Antes<select id="t-a" data-cmp-field="a">${opts(C.a)}</select></label><label class="field">Depois<select id="t-b" data-cmp-field="b">${opts(C.b)}</select></label></div>
        <div class="seg" role="group" aria-label="Pose">${POSES.map(p => `<button data-act="pose" data-v="${p.id}" aria-pressed="${C.pose === p.id}" ${ok(p.id) ? '' : 'disabled'}>${p.label}</button>`).join('')}</div>
        ${cmp}
        <div class="between wrapgap"><span class="small muted">${esc(facts)}</span><div class="seg mini2" role="group" aria-label="Jeito de comparar"><button data-act="mode" data-v="slide" aria-pressed="${C.mode !== 'side'}">Deslizar</button><button data-act="mode" data-v="side" aria-pressed="${C.mode === 'side'}">Lado a lado</button></div></div>
        ${evalBox(B.day)}
      </article>
      <details class="disc"><summary>${ic('camera', 'sm')} Todos os check shapes (${ss.length})</summary><div class="body">${ss.slice().reverse().map(s => `<div class="sessrow"><span class="small"><b>${shortDate(s.day)}</b></span><span class="thumbs">${POSES.map(p => (s.photos[p.id] ? `<img data-path="${esc(s.photos[p.id].path)}" alt="${p.label}, ${shortDate(s.day)}">` : '<i></i>')).join('')}</span><span class="tiny muted">${s.weight ? `${fmt1(s.weight)} kg` : ''}</span></div>`).join('')}</div></details>`;
  }
  function evalBox(day) {
    const cur = T.evals[day];
    const val = T.draft[`eval-${day}`] ?? (cur ? cur.text : '');
    return `<div class="stack g8"><label class="field" for="eval-${day}">Sua avaliação de ${shortDate(day)} (ela vê no app)</label><textarea id="eval-${day}" class="input" data-draft="eval-${day}" placeholder="Como foi a evolução neste mês? O que manter e o que ajustar?">${esc(val)}</textarea><button class="btn primary" data-act="save-eval" data-day="${day}" ${T.busy ? 'disabled' : ''}>${ic('check', 'sm')} Salvar avaliação</button>${cur ? `<p class="tiny muted">Salva em ${new Date(cur.updated_at).toLocaleDateString('pt-BR')}.</p>` : ''}</div>`;
  }
  function render() {
    $('#band').innerHTML = band();
    $('#view').innerHTML = `<div class="wrap stack">${view()}</div>`;
    hydrate();
  }
  function hydrate() {
    document.querySelectorAll('img[data-path]').forEach(async img => {
      const path = img.dataset.path;
      if (!path || img.dataset.done === path) return;
      let u = URLS.get(path);
      if (!u) { try { u = URL.createObjectURL(await NV.download(path)); URLS.set(path, u); } catch (e) { img.classList.add('missing'); return; } }
      if (img.isConnected) { img.src = u; img.dataset.done = path; }
    });
  }

  /* ---------- dados ---------- */
  async function loadHome() {
    T.step = 'loading'; render();
    try {
      T.info = await NV.rpc('my_coach_info');
      if (!T.info || !T.info.is_coach) { T.step = activation ? 'activate' : 'notcoach'; render(); return; }
      T.athletes = (await NV.rpc('my_athletes')) || [];
      T.step = 'home'; render();
    } catch (e) { T.step = 'error'; T.error = e.message; render(); }
  }
  async function openAthlete(id) {
    const a = T.athletes.find(x => x.id === id);
    if (!a) return;
    T.athlete = a; T.step = 'athlete'; T.sessions = []; T.evals = {}; T.cmp = { a: '', b: '', pose: 'frente', mode: 'slide', pos: 50 };
    render();
    try {
      const rows = (await NV.select('shape_photos', `select=day,pose,path,weight&user_id=eq.${id}&order=day.asc`)) || [];
      const by = {};
      rows.forEach(r => { const s = (by[r.day] = by[r.day] || { day: r.day, photos: {}, weight: null }); s.photos[r.pose] = r; if (r.weight) s.weight = Number(r.weight); });
      T.sessions = Object.values(by).sort((x, y) => x.day.localeCompare(y.day));
      ((await NV.select('evaluations', `select=day,text,updated_at&athlete_id=eq.${id}`)) || []).forEach(e => { T.evals[e.day] = e; });
      render();
      window.scrollTo(0, 0);
    } catch (e) { toast('Não deu para carregar as fotos agora.'); }
  }

  /* ---------- ações ---------- */
  const ACT = {
    reload: () => start(),
    'to-login': () => { T.step = 'login'; T.error = ''; render(); },
    activate: async () => {
      const name = String(T.draft.name || '').trim();
      if (!name) { toast('Escreva seu nome.'); return; }
      T.busy = true; render();
      try {
        if (!NV.account()) await NV.create(name);
        await NV.patch('profiles', `id=eq.${NV.account().user_id}`, { name, updated_at: new Date().toISOString() });
        await NV.rpc('claim_coach', { secret: activation });
        try { history.replaceState(null, '', location.pathname); } catch (e) { /* ok */ }
        T.busy = false;
        await loadHome();
        toast('Acesso de treinador ativado');
      } catch (e) { T.busy = false; T.step = 'error'; T.error = /inválido|usado/.test(e.message) ? 'Esse link de ativação já foi usado ou não vale mais.' : e.message; render(); }
    },
    login: async () => {
      T.busy = true; T.error = ''; render();
      try { await NV.login(T.draft.code || ''); T.busy = false; await loadHome(); }
      catch (e) { T.busy = false; T.error = e.message; render(); }
    },
    'open-athlete': el => openAthlete(el.dataset.id),
    home: () => { T.step = 'home'; T.athlete = null; loadHome(); },
    pose: el => { T.cmp.pose = el.dataset.v; render(); },
    mode: el => { T.cmp.mode = el.dataset.v; render(); },
    'copy-link': async el => { toast((await copy(el.dataset.link)) ? 'Link copiado' : 'Não deu para copiar.'); },
    'share-link': async el => {
      try { if (navigator.share) { await navigator.share({ title: 'LUPA', text: 'Me adiciona como seu treinador na LUPA:', url: el.dataset.link }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
      toast((await copy(el.dataset.link)) ? 'Link copiado' : 'Não deu para compartilhar.');
    },
    'copy-code': async () => { toast((await copy(NV.code())) ? 'Código copiado' : 'Não deu para copiar.'); },
    'save-eval': async el => {
      const day = el.dataset.day, text = String(T.draft[`eval-${day}`] ?? (T.evals[day] ? T.evals[day].text : '')).trim();
      if (!text) { toast('Escreva a avaliação antes de salvar.'); return; }
      T.busy = true; render();
      try {
        const row = { athlete_id: T.athlete.id, day, coach_id: NV.account().user_id, text, updated_at: new Date().toISOString() };
        await NV.upsert('evaluations', [row], 'athlete_id,day');
        T.evals[day] = row; delete T.draft[`eval-${day}`];
        toast('Avaliação salva. Ela vê no app.');
      } catch (e) { toast('Não deu para salvar agora. Tente de novo.'); }
      finally { T.busy = false; render(); }
    }
  };
  document.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (!el || el.disabled) return; const f = ACT[el.dataset.act]; if (f) { e.preventDefault(); f(el); } });
  document.addEventListener('input', e => { const el = e.target; if (el.dataset && el.dataset.draft) T.draft[el.dataset.draft] = el.value; });
  document.addEventListener('change', e => { const el = e.target; if (el.dataset && el.dataset.cmpField) { T.cmp[el.dataset.cmpField] = el.value; render(); } });

  /* comparação deslizante */
  let drag = null;
  const setPos = p => { const v = Math.max(0, Math.min(100, Math.round(p))); T.cmp.pos = v; document.querySelectorAll('[data-cmp]').forEach(el => el.style.setProperty('--pos', `${v}%`)); };
  document.addEventListener('pointerdown', e => { const c = e.target.closest('[data-cmp]'); if (!c) return; drag = c; const r = c.getBoundingClientRect(); setPos((e.clientX - r.left) / r.width * 100); });
  document.addEventListener('pointermove', e => { if (!drag) return; const r = drag.getBoundingClientRect(); setPos((e.clientX - r.left) / r.width * 100); });
  ['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, () => { drag = null; }));

  async function start() {
    if (!NV) { T.step = 'error'; T.error = 'Sem conexão com o servidor.'; render(); return; }
    if (!NV.account()) { T.step = activation ? 'activate' : 'login'; render(); return; }
    await loadHome();
  }
  start();
})();
