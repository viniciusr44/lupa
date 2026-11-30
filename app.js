/* LUPA · app de treino, corrida e dieta da Paula. Sem dependências: lê window.LUPA_PLANO e guarda tudo no navegador. */
(() => {
  'use strict';

  const DEFAULT_PLAN = window.LUPA_PLANO;
  const MASCOT = window.LUPA_MASCOTE || 'lupa-256.jpg';
  const STORE_KEY = 'lupa-app-v1';
  const WD = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const LEVELS = ['Sem extra', 'Moderado', 'Mais que o habitual'];
  const MODES = [
    { id: 'normal', label: 'Normal', icon: 'sun' },
    { id: 'plantao', label: 'Plantão', icon: 'briefcase' },
    { id: 'atipico', label: 'Dia atípico', icon: 'calendar' },
    { id: 'viagem', label: 'Viagem', icon: 'plane' }
  ];
  const THEMES = [
    { id: 'day', label: 'Dia' },
    { id: 'night', label: 'Noite' },
    { id: 'system', label: 'Sistema' },
    { id: 'schedule', label: '19h às 7h' }
  ];
  const PRESETS = [45, 60, 90, 120];
  const TABS = [
    { id: 'hoje', label: 'Hoje', icon: 'home' },
    { id: 'treino', label: 'Treino', icon: 'dumbbell' },
    { id: 'dieta', label: 'Dieta', icon: 'utensils' },
    { id: 'corrida', label: 'Corrida', icon: 'footprints' },
    { id: 'evolucao', label: 'Evolução', icon: 'trend' }
  ];
  const WHAT = { walk: 'Caminhe', run: 'Corra leve', mod: 'Moderado' };

  /* Textos da planilha e do app original: mantidos como a Paula escreveu. */
  const MSG = {
    shin: {
      pause: 'Pause impacto. Não corra com dor; procure avaliação profissional, especialmente com dor pontual, noturna ou ao caminhar. Água e descanso não substituem avaliação.',
      B: 'Plano B recomendado: 2 corridas leves, sem fartlek. Reduza volume; pare se houver piora.',
      A: 'Plano A: mantenha ritmo confortável e aquecimento, somente se não houver sinais de alerta.',
      none: 'Registre sua percepção de 0 a 10. A orientação não substitui avaliação profissional.'
    },
    pauseRun: 'Não corra com dor. Procure avaliação profissional, especialmente com dor pontual, noturna ou dificuldade para caminhar. Atividade sem impacto apenas se não provocar dor.',
    energyOn: 'Se os sinais persistirem, converse com seu profissional: a planilha orienta subir 25–50 g de carboidrato/dia quando peso cai rápido ou rendimento piora, em vez de apertar a restrição. Não alteramos sua meta automaticamente.',
    energyOff: 'Observe sono, disposição, rendimento e fome. Seu descanso também faz parte do progresso.',
    prehab: 'Sem forçar dor. Mantenha as séries prescritas no treino; para novos exercícios, confirme dose e técnica com seu profissional.',
    alcohol: 'Beba água, descanse e não dirija após beber. Água não neutraliza o álcool. Amanhã, retome sua rotina sem compensações.',
    freeMeal: 'Uma refeição não define sua semana. Mantenha a hidratação e retome sua rotina, sem precisar compensar.',
    steady: 'Sua constância vale mais que um dia isolado. Hidrate-se e respeite sua fome.',
    freeOver: 'Acima das 2 refeições previstas: apenas observe a semana e retome sua rotina, sem culpa.',
    freeOk: 'Até 2 por semana, de preferência não consecutivas.',
    modeTrip: 'Na viagem, adapte horários ao fuso local e escolha as opções disponíveis no cardápio.',
    modeOther: 'Ajuste os horários das refeições e das sessões ao seu dia.',
    modeTail: 'Preserve proteína, água e descanso. O plano continua acessível, sem compensações.',
    deload: 'Semana de deload: priorize recuperação e confirme com seu profissional como reduzir volume/carga.',
    keep: 'Mantenha a carga e progrida repetições dentro da faixa. Aumente só ao atingir o topo em todas as séries com boa técnica.',
    week: 'Constância, não perfeição. Refeições livres e bebidas não descontam seu progresso. Priorize água, descanso e a retomada da rotina sem compensações.',
    review: 'Revise peso médio, medidas, recuperação e rendimento a cada 3–4 semanas com seu profissional. Uma pesagem isolada não define progresso. As metas não mudam automaticamente.',
    weigh: 'Pese no mesmo horário. Só valores preenchidos entram na média.'
  };

  /* ---------- ícones (traço no estilo Lucide) ---------- */
  const ICONS = {
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    dumbbell: '<path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"/><path d="m21.5 21.5-1.4-1.4"/><path d="M3.9 3.9 2.5 2.5"/><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    footprints: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/>',
    trend: '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
    sliders: '<path d="M14 17H5"/><path d="M19 7h-9"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    minus: '<path d="M5 12h14"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
    reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    timer: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
    drop: '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
    pause: '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
    skip: '<path d="M21 4v16"/><path d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    heart: '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
    wine: '<path d="M8 22h8"/><path d="M7 10h10"/><path d="M12 15v7"/><path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z"/>',
    swap: '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    note: '<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
    scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    upload: '<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
    download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    stop: '<path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"/><path d="M8 12h8"/>'
  };
  const ic = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;

  /* ---------- utilidades ---------- */
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = n => Number(n || 0).toLocaleString('pt-BR');
  const fmt1 = n => Number(n || 0).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
  const fmt2 = n => Number(n || 0).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 2 });
  const num = v => { const n = Number(String(v ?? '').replace(',', '.').replace(/\s*kg\s*$/i, '')); return Number.isFinite(n) ? n : NaN; };
  const pct = (a, b) => (b ? Math.min(100, Math.round(a / b * 100)) : 0);
  const kg = v => `${String(v).replace('.', ',')} kg`;
  const mmss = sec => { sec = Math.max(0, Math.round(sec)); return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`; };
  const minTxt = sec => { const m = sec / 60; return Number.isInteger(m) ? `${m} min` : `${fmt1(m)} min`; };
  const pad = n => String(n).padStart(2, '0');

  /* ---------- datas ---------- */
  const isoOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseISO = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1, 12); };
  const todayISO = () => isoOf(new Date());
  const addDays = (s, n) => { const d = parseISO(s); d.setDate(d.getDate() + n); return isoOf(d); };
  const diffDays = (a, b) => Math.round((parseISO(b) - parseISO(a)) / 864e5);
  const keyOf = s => WD[parseISO(s).getDay()];
  const mondayOf = s => addDays(s, -((parseISO(s).getDay() + 6) % 7));
  const shortDate = s => { const d = parseISO(s); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };

  /* ---------- estado ---------- */
  function freshState() {
    return { v: 1, settings: { name: 'Paula', waterGoal: 2000, theme: 'system', sound: true, vibrate: true, planB: false }, plan: null, days: {}, weeks: {}, loads: {} };
  }
  function normalize(s) {
    const f = freshState();
    if (!s || typeof s !== 'object') return f;
    return { ...f, ...s, settings: { ...f.settings, ...(s.settings || {}) }, days: s.days || {}, weeks: s.weeks || {}, loads: s.loads || {} };
  }
  function readStore() {
    try { const raw = localStorage.getItem(STORE_KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  let S = normalize(readStore());
  let saveTimer = 0;
  function writeNow() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* sem armazenamento: o app segue funcionando nesta visita */ } }
  function save() { clearTimeout(saveTimer); saveTimer = setTimeout(writeNow, 120); }
  window.addEventListener('pagehide', writeNow);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') writeNow(); });

  const P = () => S.plan || DEFAULT_PLAN;
  const day = s => S.days[s] || {};
  const dayW = s => (S.days[s] = S.days[s] || {});

  /* ---------- ciclo e plano ---------- */
  const planDayByKey = k => P().days.find(d => d.key === k) || { key: k, label: '', short: k.toUpperCase(), focus: '', type: 'A', obs: '', exercises: [] };
  const planDay = s => planDayByKey(keyOf(s));
  const dayName = s => planDay(s).label;
  const fullDate = s => { const d = parseISO(s); return `${dayName(s)}, ${d.getDate()} de ${MONTHS[d.getMonth()]}`; };
  const weekRaw = s => Math.floor(diffDays(P().start, s) / 7);
  const weeksTotal = () => P().weeks || (P().runs || []).length || 4;
  const inCycle = s => { const w = weekRaw(s); return w >= 0 && w < weeksTotal(); };
  const weekOf = s => Math.min(Math.max(weekRaw(s), 0), weeksTotal() - 1);
  const cycleWeekDates = w => [...Array(7)].map((_, i) => addDays(P().start, w * 7 + i));
  const cycleWeekLabel = w => shortDate(addDays(P().start, w * 7));
  const stripEmoji = t => String(t || '').replace(/[\p{Extended_Pictographic}‍️]/gu, '').replace(/\s{2,}/g, ' ').replace(/^\s*[·:-]\s*/, '').trim();
  const leadEmoji = t => { const m = String(t || '').match(/^\s*((?:\p{Extended_Pictographic}|‍|️)+)/u); return m ? m[1] : ''; };
  const isDeload = s => !!(S.weeks[weekKey(weekOf(s))] || {}).deload;
  const loadKey = (w, k, id) => `${P().id}|${w}|${k}|${id}`;
  const weekKey = w => `${P().id}|${w}`;

  /* canela: mesma regra do app original */
  function painMax(sh) {
    if (!sh) return null;
    const v = ['painBefore', 'painDuring', 'painAfter'].map(k => sh[k]).filter(x => typeof x === 'number' && Number.isFinite(x));
    return v.length ? Math.max(...v) : null;
  }
  function shinStatus(sh) {
    sh = sh || {};
    const m = painMax(sh);
    if (sh.pointPain || sh.nightPain || sh.worsening || (m !== null && m >= 5)) return 'pause';
    if (m === null) return null;
    return m >= 3 ? 'B' : 'A';
  }

  function plannedType(s) {
    const pd = planDay(s), st = shinStatus(day(s).shin);
    if (pd.key === 'qui' && (S.settings.planB || st === 'B' || st === 'pause')) return 'B';
    return pd.type;
  }
  function dayType(s) {
    const t = day(s).type;
    return t && P().dayTypes[t] ? t : plannedType(s);
  }

  function runFor(s) {
    const p = P(), k = keyOf(s);
    if (!(p.runDays || []).includes(k)) return null;
    const w = weekOf(s), st = shinStatus(day(s).shin);
    const useB = S.settings.planB || st === 'B';
    const week = (p.runs || [])[w] || {};
    let r = useB && k === 'qui' ? { ...p.noImpact, kind: 'noimpact' } : (week[k] ? { ...week[k] } : null);
    if (!r) return null;
    r.w = w; r.key = k;
    if (st === 'pause') return { ...r, kind: 'pause', session: 'Pausa de impacto · recuperação', pace: 'Sem corrida', total: 0, km: 0, structure: MSG.pauseRun };
    if (st === 'B' && /fartlek/i.test(r.session || '') && week.ter) r = { ...week.ter, session: 'Corrida leve · Plano B', w, key: k };
    if (/^igual à terça/i.test(r.structure || '') && week.ter) { r.sameAs = 'terça'; r.structure = week.ter.structure; }
    return r;
  }

  /* "5 min caminhada + 4 × (5 min corrida leve + 1 min caminhada)" vira etapas cronometradas */
  function splitTop(str, sep) {
    const out = []; let depth = 0, cur = '';
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === '(') depth++;
      if (ch === ')') depth--;
      if (depth === 0 && str.startsWith(sep, i)) { out.push(cur); cur = ''; i += sep.length - 1; continue; }
      cur += ch;
    }
    out.push(cur);
    return out.map(x => x.trim()).filter(Boolean);
  }
  function oneSeg(part) {
    const m = String(part).trim().match(/^(\d+(?:[.,]\d+)?)\s*min\s*(.*)$/i);
    if (!m) return null;
    const label = m[2].trim();
    const type = /caminhada/i.test(label) ? 'walk' : /moderad/i.test(label) ? 'mod' : 'run';
    return { type, label: label || 'corrida', sec: Math.round(parseFloat(m[1].replace(',', '.')) * 60) };
  }
  function parseStructure(str) {
    if (!str) return null;
    const segs = [];
    for (const part of splitTop(str, ' + ')) {
      const m = part.match(/^(\d+)\s*[×x]\s*\((.+)\)$/);
      if (m) {
        const inner = splitTop(m[2], ' + ').map(oneSeg);
        if (inner.some(x => !x)) return null;
        for (let i = 0; i < +m[1]; i++) inner.forEach(x => segs.push({ ...x, round: i + 1, rounds: +m[1] }));
      } else {
        const x = oneSeg(part);
        if (!x) return null;
        segs.push(x);
      }
    }
    return segs.length ? segs : null;
  }
  const runSegments = r => (r && !r.kind ? parseStructure(r.structure) : null);

  function exercisesFor(s) {
    return (planDay(s).exercises || []).map((e, i) => {
      const [name, scheme, rest, tip] = Array.isArray(e) ? e : [e.name, e.scheme, e.rest, e.tip];
      const m = String(scheme || '').match(/^(\d+)\s*x\s*(.+)$/i);
      return { id: `e${i + 1}`, idx: i, name, sets: m ? m[1] : '', reps: m ? m[2].trim() : String(scheme || ''), nSets: m ? Number(m[1]) : 0, rest: rest || '', restSec: parseRest(rest), tip: tip || '' };
    });
  }
  function parseRest(r) {
    if (!r || r === '—') return 0;
    const t = String(r).replace(',', '.');
    let m = t.match(/^(\d+):(\d{2})/);
    if (m) return Number(m[1]) * 60 + Number(m[2]);
    m = t.match(/^(\d+(?:\.\d+)?)\s*(?:[–-]\s*\d+(?:\.\d+)?\s*)?(min|s)/);
    if (m) return Math.round(Number(m[1]) * (m[2] === 'min' ? 60 : 1));
    return 0;
  }

  /* refeições */
  const mealKey = (t, id) => `meal:${t}:${id}`;
  function groupOf(m) {
    const n = String(m.name).toLowerCase();
    return n.startsWith('café') ? 'breakfast' : n.includes('prato completo') ? 'plate' : m.time === 'Lanche' ? 'snack' : m.time === 'Jantar' ? 'dinner' : 'extra';
  }
  function optionsFor(m, t) {
    const g = groupOf(m);
    return (P().options || [])
      .filter(o => o.group === g || (g === 'dinner' && o.group === 'plate'))
      .sort((a, b) => Number(b.label.endsWith(`Dia ${t}`)) - Number(a.label.endsWith(`Dia ${t}`)));
  }
  function applyOption(m, optId) {
    if (!optId) return m;
    const o = (P().options || []).find(x => x.id === optId);
    if (!o) return m;
    const foods = o.group === 'plate' ? `${P().plateBase} + ${o.foods.replace('Base do prato + ', '')}` : o.foods;
    return { ...m, name: o.label, foods, kcal: o.kcal, p: o.p, c: o.c, g: o.g, subbed: o.id };
  }
  function mealsFor(s) {
    const t = dayType(s), subs = day(s).subs || {};
    return (P().menus[t] || []).map(m => applyOption(m, subs[`${t}:${m.id}`]));
  }
  const sum = list => list.reduce((a, m) => ({ kcal: a.kcal + m.kcal, p: a.p + m.p, c: a.c + m.c, g: a.g + m.g }), { kcal: 0, p: 0, c: 0, g: 0 });

  function dayStats(s) {
    const r = day(s), checks = r.checks || {};
    const ex = exercisesFor(s), run = runFor(s), type = dayType(s), meals = mealsFor(s);
    const exDone = ex.filter(e => checks[`ex:${e.id}`]).length;
    const runCounts = !!run && run.kind !== 'pause';
    const runDone = !!checks.run;
    const tItems = ex.length + (runCounts ? 1 : 0);
    const tDone = exDone + (runCounts && runDone ? 1 : 0);
    const eaten = meals.filter(m => checks[mealKey(type, m.id)]);
    return { ex, exDone, run, runDone, tItems, tDone, tPct: tItems ? pct(tDone, tItems) : null, type, meals, mDone: eaten.length, mPct: pct(eaten.length, meals.length), eaten: sum(eaten), planned: sum(meals) };
  }
  function anyCheck(s) { return Object.values(day(s).checks || {}).some(Boolean); }
  function dayStatus(s) {
    if (!anyCheck(s)) return '';
    const st = dayStats(s);
    return (st.tPct === null || st.tPct === 100) && st.mPct === 100 ? 'full' : 'part';
  }
  function streak() {
    let s = todayISO(), n = 0;
    if (!anyCheck(s)) s = addDays(s, -1);
    while (anyCheck(s) && n < 500) { n++; s = addDays(s, -1); }
    return n;
  }
  const waterTotal = s => (day(s).water || []).reduce((a, b) => a + b, 0);
  const freeCount = r => (typeof r.freeMeals === 'number' ? r.freeMeals : ((r.free || {}).freeMeal > 0 ? 1 : 0));
  function progression(load, reps, range, deload) {
    if (deload) return { kind: 'deload' };
    const top = String(range).match(/^\d+\s*[–-]\s*(\d+)/);
    const a = num(load), o = Number(reps);
    if (!top || !String(reps).trim() || o < Number(top[1]) || !(a > 0)) return { kind: 'keep' };
    return { kind: 'increase', min: Math.round(a * 1.025 * 100) / 100, max: Math.round(a * 1.05 * 100) / 100 };
  }
  const paceOf = (km, minutes) => {
    const k = num(km), t = num(minutes);
    if (!(k > 0) || !(t > 0)) return null;
    const secPerKm = Math.round(t / k * 60);
    return `${Math.floor(secPerKm / 60)}:${pad(secPerKm % 60)}/km`;
  };
  const avgWeight = dates => {
    const v = dates.map(d => num(day(d).weight)).filter(x => x > 0);
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
  };

  /* ---------- interface ---------- */
  const UI = { tab: 'hoje', date: todayISO(), openEx: null, sheet: null, evoWeek: null, draft: {}, disc: {}, cycleError: '', restoreError: '', confirmEnd: false };
  const canDownload = (() => { try { return window.self === window.top; } catch (e) { return false; } })();

  /* tema */
  let themeTouched = false;
  function applyTheme() {
    const m = S.settings.theme, root = document.documentElement;
    if (m === 'day') root.setAttribute('data-theme', 'light');
    else if (m === 'night') root.setAttribute('data-theme', 'dark');
    else if (m === 'schedule') { const h = new Date().getHours(); root.setAttribute('data-theme', h >= 19 || h < 7 ? 'dark' : 'light'); }
    else { if (themeTouched) root.removeAttribute('data-theme'); return; }
    themeTouched = true;
  }

  /* som, vibração e tela ligada */
  let audio = null;
  function unlockAudio() {
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume && audio.resume(); } catch (e) { audio = null; }
  }
  function tone(freq, dur, at = 0, vol = 0.18) {
    if (!S.settings.sound || !audio) return;
    try {
      const t0 = audio.currentTime + at, o = audio.createOscillator(), g = audio.createGain();
      o.type = 'sine'; o.frequency.value = freq; o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) { /* sem som */ }
  }
  const buzz = pattern => { if (S.settings.vibrate && navigator.vibrate) { try { navigator.vibrate(pattern); } catch (e) { /* sem vibração */ } } };
  let wake = null;
  async function keepAwake(on) {
    try {
      if (on && 'wakeLock' in navigator && !wake) { wake = await navigator.wakeLock.request('screen'); wake.addEventListener && wake.addEventListener('release', () => { wake = null; }); }
      if (!on && wake) { await wake.release(); wake = null; }
    } catch (e) { wake = null; }
  }

  function announce(msg) { const el = $('#sr-live'); if (el) { el.textContent = ''; setTimeout(() => { el.textContent = msg; }, 30); } }
  let toastTimer = 0;
  function toast(msg) {
    const el = $('#toast'); if (!el) return;
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; }
  }

  /* ---------- pedaços reaproveitados ---------- */
  function weekStrip() {
    const mon = mondayOf(UI.date), t = todayISO();
    let days = '';
    for (let i = 0; i < 7; i++) {
      const s = addDays(mon, i), st = dayStatus(s), d = parseISO(s);
      const lbl = `${fullDate(s)}${s === t ? ', hoje' : ''}${st === 'full' ? ', dia completo' : st === 'part' ? ', em andamento' : ''}`;
      days += `<button class="dayp ${s === t ? 'today' : ''}" data-act="pick-date" data-date="${s}" aria-pressed="${s === UI.date}" aria-label="${esc(lbl)}"><span class="dl">${esc(planDay(s).short)}</span><span class="dn">${d.getDate()}</span><span class="dot ${st}"></span></button>`;
    }
    const w = weekRaw(UI.date);
    const label = inCycle(UI.date) ? `Semana ${w + 1} de ${weeksTotal()}` : 'Fora do ciclo atual';
    return `<div class="weekbar"><button class="nav" data-act="week-shift" data-d="-7" aria-label="Semana anterior">${ic('left')}</button><div class="strip" role="group" aria-label="Dias da semana">${days}</div><button class="nav" data-act="week-shift" data-d="7" aria-label="Próxima semana">${ic('right')}</button></div>
      <div class="weekmeta"><span>${esc(label)} · ${S.settings.planB ? 'Plano B' : 'Plano A'}</span>${UI.date !== t ? `<button class="todaylink" data-act="go-today">Voltar para hoje</button>` : ''}</div>`;
  }
  const noteLine = (text, icon = 'info') => (text ? `<p class="note">${ic(icon, 'sm')}<span>${esc(text)}</span></p>` : '');
  const cycleBanner = s => (inCycle(s) ? '' : `<p class="banner">${ic('calendar', 'sm')}<span>${parseISO(s) < parseISO(P().start) ? 'Este dia é antes do ciclo atual.' : 'O ciclo de 4 semanas acabou. Carregue a planilha nova em Ajustes, no botão "Carregar o próximo ciclo".'} Enquanto isso, o app mostra a semana mais próxima.</span></p>`);

  function ring(value, total, label) {
    const C = 251.33, p = total ? Math.min(1, value / total) : 0;
    return `<svg class="ring" viewBox="0 0 100 100" role="img" aria-label="${esc(label)}"><circle class="bgc" cx="50" cy="50" r="40" fill="none" stroke-width="10"/>${p > 0 ? `<circle class="fgc" cx="50" cy="50" r="40" fill="none" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${(C * (1 - p)).toFixed(1)}" transform="rotate(-90 50 50)"/>` : ''}<text x="50" y="52" text-anchor="middle" font-size="21">${Math.round(p * 100)}%</text><text x="50" y="68" text-anchor="middle" font-size="10.5" class="lbl">da meta</text></svg>`;
  }
  function macroBars(eaten, ty) {
    const row = (name, have, goal, cls) => `<div class="macbar"><div class="between"><span>${name}</span><span class="num">${fmt(have)} / ${fmt(goal)} g</span></div><div class="track2 ${cls}" role="progressbar" aria-label="${name}" aria-valuenow="${pct(have, goal)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct(have, goal)}%"></i></div></div>`;
    return `<div class="macbars">${row('Proteína', eaten.p, ty.p, 'ember')}${row('Carboidrato', eaten.c, ty.c, 'tide')}${row('Gordura', eaten.g, ty.g, 'sage')}</div>`;
  }
  function runMini(s, st) {
    const r = st.run;
    const sub = r.kind === 'pause' ? 'Canela pediu pausa de impacto' : r.kind === 'noimpact' ? 'Bike, elíptico ou caminhada rápida' : `${r.total} min · ${fmt1(r.km)} km · ${r.pace}`;
    return `<article class="card"><div class="rowx">
      <span class="icotile">${ic('footprints')}</span>
      <button class="grow plain" data-act="tab" data-tab="corrida"><span class="eyebrow muted">Corrida da ${esc(P().runTime || 'manhã')}</span><span class="h3">${esc(r.session)}</span><span class="small muted">${esc(sub)}</span></button>
      ${r.kind === 'pause' ? '' : `<button class="check cardio" role="checkbox" aria-checked="${st.runDone}" aria-label="${st.runDone ? 'Desmarcar' : 'Marcar'} corrida como feita" data-act="check-run" data-date="${s}">${ic('check')}</button>`}
    </div></article>`;
  }
  function waterCard(s) {
    const total = waterTotal(s), goal = S.settings.waterGoal || 0;
    return `<article class="card water" aria-label="Água de hoje">
      <div class="between"><div><p class="eyebrow muted">Água</p><p class="amt">${fmt(total)} <small>/ ${fmt(goal)} ml</small></p></div><span class="icotile">${ic('drop')}</span></div>
      <div class="track2 tide" role="progressbar" aria-label="Água" aria-valuenow="${pct(total, goal)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct(total, goal)}%"></i></div>
      <div class="btns"><button class="btn" data-act="water" data-ml="250">${ic('plus', 'sm')} 250 ml</button><button class="btn" data-act="water" data-ml="500">${ic('plus', 'sm')} 500 ml</button><button class="btn" data-act="water-undo" aria-label="Desfazer o último copo" ${total ? '' : 'disabled'}>${ic('undo', 'sm')}</button></div>
    </article>`;
  }
  function freeCard(s) {
    const f = { freeMeal: 0, portions: 0, mealType: '', alcohol: 0, doses: 0, drinkType: '', ...(day(s).free || {}) };
    const block = kind => {
      const meal = kind === 'freeMeal', val = f[kind];
      return `<div class="stack g8"><h3 class="rowx g8">${ic(meal ? 'utensils' : 'wine', 'sm')} ${meal ? 'Refeição livre' : 'Bebida alcoólica'}</h3>
        <div class="chips" role="group" aria-label="${meal ? 'Refeição livre' : 'Bebida alcoólica'}">${LEVELS.map((l, i) => `<button class="chip" data-act="free-level" data-kind="${kind}" data-v="${i}" aria-pressed="${val === i}">${l}</button>`).join('')}</div>
        ${val > 0 ? `<div class="fields"><label class="field">${meal ? 'Porções' : 'Doses'}<input id="f-${kind}-n" type="number" inputmode="decimal" min="0" step="0.5" data-field="${meal ? 'free.portions' : 'free.doses'}" value="${esc(meal ? f.portions : f.doses)}"></label><label class="field">${meal ? 'O que foi' : 'Qual bebida'}<input id="f-${kind}-t" data-field="${meal ? 'free.mealType' : 'free.drinkType'}" data-norender value="${esc(meal ? f.mealType : f.drinkType)}" placeholder="${meal ? 'ex.: pizza' : 'ex.: chopp, vinho'}"></label></div>` : ''}</div>`;
    };
    const msg = f.alcohol > 0 ? MSG.alcohol : f.freeMeal > 0 ? MSG.freeMeal : MSG.steady;
    return `<article class="card stack" aria-label="Como foi o dia"><h2 class="h2s">Como foi ${esc(dayName(s).toLowerCase())}?</h2>${block('freeMeal')}${block('alcohol')}${noteLine(msg, 'heart')}</article>`;
  }
  function modeBlock(s) {
    const mode = day(s).mode || 'normal';
    return `<div class="stack g8"><p class="small"><b>Rotina do dia</b></p><div class="chips" role="group" aria-label="Rotina do dia">${MODES.map(m => `<button class="chip" data-act="mode" data-mode="${m.id}" aria-pressed="${mode === m.id}">${ic(m.icon, 'xs')} ${m.label}</button>`).join('')}</div>${mode !== 'normal' ? noteLine(`${mode === 'viagem' ? MSG.modeTrip : MSG.modeOther} ${MSG.modeTail} Os horários de cada refeição aparecem na aba Dieta.`) : ''}</div>`;
  }

  /* ---------- HOJE ---------- */
  function bandHoje() {
    const s = UI.date, water = waterTotal(s), goal = S.settings.waterGoal || 0, st = streak();
    const weekActive = [...Array(7)].map((_, i) => addDays(mondayOf(todayISO()), i)).filter(anyCheck).length;
    return `<div class="topline">
        <img class="avatar" src="${MASCOT}" alt="Lupa" width="48" height="48">
        <div class="who"><p class="eyebrow">${esc(fullDate(s))}</p><h1>Oi, ${esc(S.settings.name || 'você')}</h1></div>
        <button class="iconbtn" data-act="open" data-sheet="settings" aria-label="Ajustes">${ic('sliders')}</button>
      </div>
      <div class="minis">
        <div class="mini" role="group" aria-label="Sequência: ${st} ${st === 1 ? 'dia seguido' : 'dias seguidos'} com check. ${weekActive} de 7 dias nesta semana"><span class="k">${ic('flame', 'xs')} Sequência</span><span class="v">${st} <small>${st === 1 ? 'dia seguido' : 'dias seguidos'}</small></span><span class="wkdots" aria-hidden="true">${[...Array(7)].map((_, i) => `<i class="${anyCheck(addDays(mondayOf(todayISO()), i)) ? 'on' : ''}"></i>`).join('')}</span></div>
        <button class="mini" data-act="water" data-ml="250" aria-label="Água: ${fmt(water)} de ${fmt(goal)} ml. Toque para somar 250 ml"><span class="k">${ic('drop', 'xs')} Água · toque +250</span><span class="v">${fmt(water)} <small>/ ${fmt(goal)} ml</small></span><span class="track"><i style="width:${pct(water, goal)}%"></i></span></button>
      </div>`;
  }
  function viewHoje() {
    const s = UI.date, st = dayStats(s), pd = planDay(s), ty = P().dayTypes[st.type], isToday = s === todayISO();
    const parts = [weekStrip(), cycleBanner(s)];
    const eyebrow = `${isToday ? 'Hoje' : dayName(s)} · Dia ${st.type}`;
    if (st.ex.length) {
      const p = pct(st.exDone, st.ex.length);
      const cta = st.exDone === 0 ? 'Começar treino' : st.exDone === st.ex.length ? 'Ver treino' : 'Continuar treino';
      parts.push(`<section class="hero" aria-label="Treino do dia">
        <span class="glyph" aria-hidden="true">${leadEmoji(pd.focus)}</span>
        <p class="eyebrow">${esc(eyebrow)}</p>
        <h2>${esc(stripEmoji(pd.focus))}</h2>
        <p class="meta">${st.ex.length} exercícios · ${esc(ty.desc)}</p>
        <div class="track" role="progressbar" aria-label="Treino" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>
        <div class="foot"><span class="small">${st.exDone === st.ex.length ? 'Treino completo. Boa!' : `${st.exDone} de ${st.ex.length} feitos`}</span><button class="btn light sm" data-act="tab" data-tab="treino">${ic('play', 'xs')} ${cta}</button></div>
      </section>`);
      if (st.run) parts.push(runMini(s, st));
    } else {
      const r = st.run;
      parts.push(`<section class="hero" aria-label="Dia de hoje">
        <span class="glyph" aria-hidden="true">${leadEmoji(pd.focus)}</span>
        <p class="eyebrow">${esc(eyebrow)}</p>
        <h2>${esc(stripEmoji(pd.focus))}</h2>
        <p class="meta">${r ? (r.kind ? esc(r.session) : `${esc(r.session)} · ${r.total} min · ${fmt1(r.km)} km`) : 'Dia de descanso'}</p>
        <div class="foot"><span class="small">${r ? (st.runDone ? 'Corrida feita. Boa!' : esc(r.pace)) : esc(ty.desc)}</span>${r ? `<button class="btn light sm" data-act="tab" data-tab="corrida">${ic('play', 'xs')} Abrir corrida</button>` : ''}</div>
      </section>`);
    }
    const next = st.meals.find(m => !(day(s).checks || {})[mealKey(st.type, m.id)]);
    parts.push(`<article class="card stack" aria-label="Dieta do dia">
      <div class="rowx">${ring(st.eaten.kcal, ty.kcal, `${st.eaten.kcal} de ${ty.kcal} kcal`)}<div class="grow"><p class="eyebrow muted">Dieta · Dia ${st.type}</p><p class="bigline"><b class="num">${fmt(st.eaten.kcal)}</b> de ${fmt(ty.kcal)} kcal</p><p class="small muted">${st.mDone} de ${st.meals.length} refeições</p></div></div>
      ${macroBars(st.eaten, ty)}
      ${next ? `<div class="rowx nextmeal"><div class="grow"><p class="eyebrow muted">Próxima refeição</p><p><b>${esc(next.time)} · ${esc(next.name)}</b></p><p class="tiny muted">${fmt(next.kcal)} kcal · P ${next.p} g · C ${next.c} g · G ${next.g} g</p></div><button class="check diet" role="checkbox" aria-checked="false" aria-label="Marcar ${esc(next.time)}: ${esc(next.name)}" data-act="check-meal" data-meal="${next.id}">${ic('check')}</button></div>` : `<p class="note">${ic('ok', 'sm')}<span>Todas as refeições do dia marcadas.</span></p>`}
      <button class="btn block" data-act="tab" data-tab="dieta">Ver refeições e trocas</button>
    </article>`);
    parts.push(waterCard(s));
    const sh = day(s).shin, ss = shinStatus(sh), r = day(s);
    const energyOn = Object.values(r.energy || {}).some(Boolean);
    const f = r.free || {};
    const mode = MODES.find(m => m.id === (r.mode || 'normal'));
    const quick = [
      { attrs: 'data-act="tab" data-tab="corrida" data-focus="shin"', icon: 'heart', b: 'Canela', span: ss === 'pause' ? 'Pausar impacto' : ss === 'B' ? 'Plano B' : ss === 'A' ? `${painMax(sh)}/10 · ok` : 'Registrar dor' },
      { attrs: 'data-act="open" data-sheet="energy"', icon: 'zap', b: 'Energia', span: r.energyAt ? (energyOn ? 'Com sinais' : 'Tudo bem') : 'Check-in' },
      { attrs: 'data-act="open" data-sheet="weight"', icon: 'scale', b: 'Peso', span: r.weight ? kg(r.weight) : 'Registrar' },
      { attrs: 'data-act="open" data-sheet="free"', icon: 'wine', b: 'Livre e bebida', span: f.freeMeal > 0 || f.alcohol > 0 ? [f.freeMeal > 0 ? 'Livre' : '', f.alcohol > 0 ? 'Bebida' : ''].filter(Boolean).join(' e ') : 'Sem extra' },
      { attrs: 'data-act="open" data-sheet="mode"', icon: mode.icon, b: 'Rotina', span: mode.label },
      { attrs: 'data-act="open" data-sheet="note"', icon: 'note', b: 'Anotação', span: r.note ? 'Escrita' : 'Como foi?' }
    ];
    parts.push(`<div class="section-title"><h2>Registro rápido</h2></div><div class="quick">${quick.map(q => `<button class="qa" ${q.attrs}>${ic(q.icon, 'sm')}<b>${q.b}</b><span>${esc(q.span)}</span></button>`).join('')}</div>`);
    if (pd.key === 'sab' && plannedType(s) === 'A' && !r.type && st.exDone > 0) {
      parts.push(`<article class="card stack"><p class="note">${ic('bulb', 'sm')}<span>Você fez o bônus de sábado: pela planilha, o dia vira B (mais carboidrato).</span></p><button class="btn primary" data-act="set-type" data-type="B">Usar o cardápio do Dia B</button></article>`);
    }
    parts.push(noteLine(pd.obs, 'bulb'));
    return parts.join('');
  }

  /* ---------- TREINO ---------- */
  function bandTreino() {
    const s = UI.date, pd = planDay(s), st = dayStats(s);
    return `<div class="topline"><div class="who"><p class="eyebrow">${esc(fullDate(s))} · Dia ${st.type}</p><h1>${esc(stripEmoji(pd.focus) || 'Treino')}</h1></div><span class="glyph-b" aria-hidden="true">${leadEmoji(pd.focus)}</span></div>
      <div class="bandchips"><span class="bchip">${ic('dumbbell', 'xs')} ${st.ex.length ? `${st.ex.length} exercícios` : 'Sem musculação'}</span>${st.ex.length ? `<span class="bchip">${st.exDone} de ${st.ex.length} feitos</span>` : ''}<span class="bchip">Semana ${weekOf(s) + 1}${isDeload(s) ? ' · deload' : ''}</span></div>`;
  }
  function exCard(s, e) {
    const r = day(s), done = !!(r.checks || {})[`ex:${e.id}`], open = UI.openEx === e.id;
    const w = weekOf(s), k = keyOf(s);
    const cur = S.loads[loadKey(w, k, e.id)] || {};
    const prev = w > 0 ? S.loads[loadKey(w - 1, k, e.id)] : null;
    const last = cur.load ? `Esta semana: ${kg(cur.load)}${cur.reps ? ` × ${cur.reps}` : ''}` : prev && prev.load ? `Semana passada: ${kg(prev.load)}${prev.reps ? ` × ${prev.reps}` : ''}` : e.nSets ? 'Carga ainda sem registro' : 'Sem carga';
    const sets = (r.sets || {})[e.id] || [];
    const facts = e.nSets ? `<span><b>${e.sets}</b> séries</span><span><b>${esc(e.reps)}</b> reps</span>` : `<span><b>${esc(e.reps)}</b></span>`;
    let body = '';
    if (open) {
      const prog = progression(cur.load || '', cur.reps || '', e.reps, isDeload(s));
      const progMsg = prog.kind === 'deload' ? MSG.deload : prog.kind === 'increase' ? `Topo da faixa atingido: considere +2,5–5% (${fmt2(prog.min)} a ${fmt2(prog.max)} kg), apenas com boa técnica e sem dor. Arredonde à carga disponível.` : MSG.keep;
      const hist = [...Array(weeksTotal())].map((_, i) => { const x = S.loads[loadKey(i, k, e.id)]; return `<div class="${i === w ? 'cur' : ''}">S${i + 1}<b>${x && x.load ? esc(String(x.load).replace('.', ',')) : '·'}</b></div>`; }).join('');
      body = `${e.tip ? `<p class="tip">${ic('bulb', 'sm')}<span>${esc(e.tip)}</span></p>` : ''}
        ${e.nSets ? `<div class="stack g8"><p class="small muted">Toque em cada série quando terminar. O descanso de ${esc(e.rest)} começa sozinho.</p><div class="sets" role="group" aria-label="Séries">${[...Array(e.nSets)].map((_, i) => `<button class="set" data-act="set" data-id="${e.id}" data-i="${i}" aria-pressed="${!!sets[i]}" aria-label="Série ${i + 1}${sets[i] ? ', feita' : ''}">${sets[i] ? ic('check', 'sm') : i + 1}</button>`).join('')}</div></div>
        <div class="fields"><label class="field">Carga da semana (kg)<input id="load-${e.id}" inputmode="decimal" data-field="load" data-id="${e.id}" value="${esc(cur.load || '')}" placeholder="ex.: 25"></label><label class="field">Menor nº de reps<input id="reps-${e.id}" inputmode="numeric" data-field="reps" data-id="${e.id}" value="${esc(cur.reps || '')}" placeholder="ex.: 8"></label></div>
        <div class="hist" aria-label="Carga em cada semana do ciclo">${hist}</div>
        <p class="hint">${ic('trend', 'xs')}<span>${esc(progMsg)}</span></p>` : ''}`;
    }
    return `<article class="card ex ${done ? 'done' : ''} ${open ? 'open' : ''}" id="ex-${e.id}">
      <div class="head">
        <span class="n" aria-hidden="true">${done ? ic('check', 'sm') : e.idx + 1}</span>
        <button class="exbtn" data-act="toggle-ex" data-id="${e.id}" aria-expanded="${open}">
          <span class="nm">${esc(e.name)}</span>
          <span class="facts">${facts}${e.restSec ? `<span>descanso <b>${esc(e.rest)}</b></span>` : ''}</span>
          <span class="last">${ic('clock', 'xs')} ${esc(last)}</span>
        </button>
        <button class="check" role="checkbox" aria-checked="${done}" aria-label="${done ? 'Desmarcar' : 'Concluir'} ${esc(e.name)}" data-act="check-ex" data-id="${e.id}">${ic('check')}</button>
      </div>${body}</article>`;
  }
  function viewTreino() {
    const s = UI.date, st = dayStats(s), pd = planDay(s);
    const parts = [weekStrip(), cycleBanner(s)];
    if (st.run) parts.push(runMini(s, st));
    if (!st.ex.length) {
      parts.push(`<article class="card empty"><img src="${MASCOT}" alt="" width="64" height="64"><h3>Descanso da musculação</h3><p class="small muted">Recupere-se! ${esc(pd.obs || '')}</p></article>`);
    } else {
      parts.push(noteLine(pd.obs, 'bulb'));
      st.ex.forEach(e => parts.push(exCard(s, e)));
    }
    parts.push(`<article class="card stack g8"><label class="h3" for="note-${s}">Como foi o treino?</label><textarea id="note-${s}" class="input" data-field="note" data-norender placeholder="Aumentar carga? Trocou alguma refeição?">${esc(day(s).note || '')}</textarea></article>`);
    if (anyCheck(s)) parts.push(`<button class="btn ghost" data-act="confirm" data-what="reset-day">${ic('reset', 'sm')} Desmarcar os checks de ${esc(dayName(s).toLowerCase())}</button>`);
    return parts.join('');
  }

  /* barra do descanso */
  const T = { dur: 60, endAt: 0, left: 60, running: false, done: false };
  function dockVisible() { return UI.tab === 'treino' && exercisesFor(UI.date).length > 0; }
  function renderDock() {
    const el = $('#dock');
    if (!dockVisible()) { el.innerHTML = ''; el.className = 'dock'; document.documentElement.style.setProperty('--dock-h', '0px'); return; }
    document.documentElement.style.setProperty('--dock-h', '78px');
    el.className = `dock ${T.done ? 'done' : ''}`;
    el.innerHTML = `<div class="bar" role="region" aria-label="Descanso entre séries">
      <div class="clock">${dockRing()}<div><div class="t" data-timer="t">${mmss(T.running ? Math.ceil((T.endAt - Date.now()) / 1000) : T.left)}</div><div class="lb" data-timer="lb">${T.done ? 'Descanso concluído!' : T.running ? 'Descansando' : 'Descanso'}</div></div></div>
      <div class="pre"><button data-act="timer-preset" aria-label="Tempo do descanso: ${T.dur} segundos. Toque para trocar">${T.dur === 120 ? '2 min' : `${T.dur} s`} ${ic('swap', 'xs')}</button></div>
      <div class="act"><button class="iconbtn" data-act="timer-reset" aria-label="Zerar descanso">${ic('reset', 'sm')}</button><button class="iconbtn go" data-act="timer-toggle" aria-label="${T.running ? 'Pausar descanso' : 'Iniciar descanso'}">${ic(T.running ? 'pause' : 'play', 'sm')}</button></div>
    </div>`;
  }
  function dockRing() {
    const C = 125.66, left = T.running ? Math.max(0, (T.endAt - Date.now()) / 1000) : T.left;
    const p = T.dur ? Math.min(1, left / T.dur) : 0;
    return `<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="bgc" cx="24" cy="24" r="20" fill="none" stroke-width="4"/><circle class="fgc" data-timer="ring" cx="24" cy="24" r="20" fill="none" stroke-width="4" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${(C * (1 - p)).toFixed(1)}" transform="rotate(-90 24 24)"/></svg>`;
  }
  function timerStart(sec) {
    unlockAudio();
    if (sec) T.dur = sec;
    T.left = T.dur; T.endAt = Date.now() + T.dur * 1000; T.running = true; T.done = false;
    renderDock();
  }
  function timerToggle() {
    if (T.running) { T.left = Math.max(0, Math.ceil((T.endAt - Date.now()) / 1000)); T.running = false; }
    else { unlockAudio(); if (T.left <= 0 || T.done) T.left = T.dur; T.endAt = Date.now() + T.left * 1000; T.running = true; T.done = false; }
    renderDock();
  }
  function timerTick() {
    if (!T.running) return;
    const leftMs = Math.max(0, T.endAt - Date.now());
    if (leftMs <= 0) {
      T.running = false; T.done = true; T.left = 0;
      tone(880, 0.8); buzz([200, 100, 200]); announce('Descanso concluído!');
      renderDock(); return;
    }
    const t = $('[data-timer="t"]'), rg = $('[data-timer="ring"]');
    if (t) t.textContent = mmss(Math.ceil(leftMs / 1000));
    if (rg) rg.setAttribute('stroke-dashoffset', (125.66 * (1 - Math.min(1, leftMs / 1000 / T.dur))).toFixed(1));
  }

  /* ---------- DIETA ---------- */
  function bandDieta() {
    const s = UI.date, st = dayStats(s), ty = P().dayTypes[st.type];
    return `<div class="topline"><div class="who"><p class="eyebrow">${esc(fullDate(s))}</p><h1>Dieta · Dia ${st.type}</h1><p class="sub">${esc(ty.desc)}</p></div><button class="bchip" data-act="open" data-sheet="type" aria-label="Trocar o tipo do dia">${ic('swap', 'xs')} Trocar</button></div>
      <div class="minis">
        <div class="mini"><span class="k">${ic('flame', 'xs')} Calorias</span><span class="v">${fmt(st.eaten.kcal)} <small>/ ${fmt(ty.kcal)}</small></span><span class="track"><i style="width:${pct(st.eaten.kcal, ty.kcal)}%"></i></span></div>
        <div class="mini"><span class="k">${ic('utensils', 'xs')} Refeições</span><span class="v">${st.mDone} <small>de ${st.meals.length}</small></span><span class="track"><i style="width:${st.mPct}%"></i></span></div>
      </div>`;
  }
  function mealCard(s, t, m) {
    const r = day(s), done = !!(r.checks || {})[mealKey(t, m.id)], mode = r.mode || 'normal', tm = (r.mealTimes || {})[m.id] || '';
    return `<article class="card meal ${done ? 'done' : ''}">
      <div class="body">
        <div class="between"><span class="when">${esc(m.time)}${tm ? ` · ${esc(tm)}` : ''}</span><span class="kcal">${fmt(m.kcal)} kcal</span></div>
        <p class="title">${esc(m.name)}</p>
        <p class="foods">${esc(m.foods)}</p>
        <div class="actions"><span class="macros"><span class="mac p">P ${m.p} g</span><span class="mac c">C ${m.c} g</span><span class="mac g">G ${m.g} g</span></span><button class="linkbtn" data-act="open" data-sheet="swap" data-meal="${m.id}">${ic('swap', 'xs')} Trocar</button>${m.subbed ? '<span class="swapped">trocada</span>' : ''}</div>
        ${mode !== 'normal' ? `<label class="field mt8">Horário ajustado<input type="time" id="mt-${t}-${m.id}" data-field="mealTime" data-meal="${m.id}" value="${esc(tm)}"></label>` : ''}
      </div>
      <button class="check diet" role="checkbox" aria-checked="${done}" aria-label="${done ? 'Desmarcar' : 'Marcar'} ${esc(m.time)}: ${esc(m.name)}" data-act="check-meal" data-meal="${m.id}">${ic('check')}</button>
    </article>`;
  }
  function freeWeekCard(s) {
    const w = weekOf(s), count = cycleWeekDates(w).reduce((a, d) => a + freeCount(day(d)), 0);
    const max = (P().tips || {}).freeMealsPerWeek ?? 2, n = freeCount(day(s));
    return `<article class="card stack" aria-label="Refeições livres da semana">
      <div class="between"><h3>Refeições livres da semana</h3><span class="num bignum ${count > max ? 'warn' : ''}">${count}/${max}</span></div>
      <div class="between"><span class="small">Neste dia</span><span class="stepper"><button data-act="free-count" data-d="-1" aria-label="Uma refeição livre a menos" ${n <= 0 ? 'disabled' : ''}>${ic('minus', 'sm')}</button><b aria-live="polite">${n}</b><button data-act="free-count" data-d="1" aria-label="Uma refeição livre a mais">${ic('plus', 'sm')}</button></span></div>
      <p class="small muted">${esc(count > max ? MSG.freeOver : MSG.freeOk)} ${esc((P().tips || {}).proteinFloor || '')}</p>
    </article>`;
  }
  function disc(id, icon, title, inner) {
    return `<details class="disc" data-disc="${id}" ${UI.disc[id] ? 'open' : ''}><summary>${ic(icon, 'sm')} ${title} ${ic('down', 'sm chev')}</summary><div class="body">${inner}</div></details>`;
  }
  function viewDieta() {
    const s = UI.date, st = dayStats(s), t = st.type, r = day(s), ty = P().dayTypes[t], tips = P().tips || {};
    const parts = [weekStrip(), cycleBanner(s)];
    parts.push(`<article class="card stack" aria-label="Resumo da dieta">
      <div class="rowx">${ring(st.eaten.kcal, ty.kcal, `${st.eaten.kcal} de ${ty.kcal} kcal`)}<div class="grow"><p class="bigline"><b class="num">${fmt(st.eaten.kcal)}</b> de ${fmt(ty.kcal)} kcal</p><p class="small muted">Meta do Dia ${t}: P ${ty.p} · C ${ty.c} · G ${ty.g} g</p><p class="tiny muted">As refeições do plano somam ${fmt(st.planned.kcal)} kcal</p></div></div>
      ${macroBars(st.eaten, ty)}
    </article>`);
    if (r.type) parts.push(`<p class="banner">${ic('info', 'sm')}<span>Você trocou este dia para Dia ${r.type}. O planejado era Dia ${plannedType(s)}. <button class="linkbtn" data-act="set-type" data-type="">Voltar ao planejado</button></span></p>`);
    if (planDay(s).key === 'sab' && plannedType(s) === 'A' && !r.type) parts.push(noteLine('Sábado vira Dia B se você fizer o bônus. Para trocar o cardápio, toque em Trocar no topo.', 'bulb'));
    parts.push(modeBlock(s));
    parts.push(`<div class="section-title"><h2>Refeições</h2><span class="aside">${st.mDone} de ${st.meals.length} marcadas</span></div>`);
    st.meals.forEach(m => parts.push(mealCard(s, t, m)));
    parts.push(freeCard(s));
    parts.push(freeWeekCard(s));
    parts.push(disc('eq', 'swap', 'Equivalências rápidas', `<p>${esc(tips.carbs)}</p><p>${esc(tips.protein)}</p><p>${esc(tips.swaps)}</p>`));
    parts.push(disc('out', 'utensils', 'Hambúrguer e pedir fora', `${(P().recipes || []).map(x => `<div><h4>${esc(x.label)}</h4><p>${esc(x.foods)}</p></div>`).join('')}<p>${esc(tips.eatingOut)}</p>`));
    return parts.join('');
  }

  /* ---------- CORRIDA ---------- */
  function runDaysLabel() {
    const names = (P().runDays || []).map(k => planDayByKey(k).label.toLowerCase());
    if (!names.length) return '';
    const txt = names.length > 1 ? `${names.slice(0, -1).join(', ')} e ${names[names.length - 1]}` : names[0];
    return txt.charAt(0).toUpperCase() + txt.slice(1);
  }
  function bandCorrida() {
    const s = UI.date, w = weekOf(s), st = shinStatus(day(s).shin);
    const stTxt = st === 'pause' ? 'Canela: pausar impacto' : st === 'B' ? 'Canela: plano B' : st === 'A' ? 'Canela: tudo certo' : 'Canela: sem registro';
    return `<div class="topline"><div class="who"><p class="eyebrow">Semana ${w + 1} de ${weeksTotal()} · começa ${esc(cycleWeekLabel(w))}</p><h1>Corrida</h1><p class="sub">${esc(runDaysLabel())}, de ${esc(P().runTime || 'manhã')}</p></div></div>
      <div class="bandchips"><span class="bchip">${S.settings.planB ? 'Plano B · 2 corridas' : 'Plano A · 3 corridas'}</span><span class="bchip">${ic('heart', 'xs')} ${stTxt}</span></div>`;
  }
  function nextRunDate(s) {
    for (let i = 1; i <= 7; i++) { const d = addDays(s, i); if ((P().runDays || []).includes(keyOf(d))) return d; }
    return null;
  }
  function runBig(s, st) {
    const r = st.run;
    if (!r) {
      const nx = nextRunDate(s);
      return `<article class="card empty"><img src="${MASCOT}" alt="" width="64" height="64"><h3>${s === todayISO() ? 'Hoje' : esc(dayName(s))} não tem corrida</h3><p class="small muted">${esc(planDay(s).obs || '')}</p>${nx ? `<button class="btn sm" data-act="pick-date" data-date="${nx}">Ver a próxima: ${esc(dayName(nx).toLowerCase())}, ${shortDate(nx)}</button>` : ''}</article>`;
    }
    if (r.kind === 'pause') return `<article class="card stack"><p class="eyebrow muted">${esc(dayName(s))}, ${shortDate(s)}</p><h2 class="h2l">${esc(r.session)}</h2><p class="status stop">${ic('stop', 'sm')}<span>${esc(r.structure)}</span></p></article>`;
    const segs = runSegments(r);
    const legend = segs ? `<div class="segs" aria-hidden="true">${segs.map(x => `<i class="${x.type}" style="flex:${x.sec}"></i>`).join('')}</div><p class="legend"><span style="--c:var(--sage)">Caminhada</span><span style="--c:var(--wine)">Corrida leve</span>${segs.some(x => x.type === 'mod') ? '<span style="--c:var(--amber)">Moderado</span>' : ''}</p>` : '';
    return `<article class="card runcard">
      <div class="between"><p class="eyebrow muted">${esc(dayName(s))}, ${shortDate(s)} · ${esc(P().runTime || 'manhã')}</p><button class="check cardio" role="checkbox" aria-checked="${st.runDone}" aria-label="${st.runDone ? 'Desmarcar' : 'Marcar'} corrida como feita" data-act="check-run" data-date="${s}">${ic('check')}</button></div>
      <h2 class="h2l">${esc(r.session)}</h2>
      ${r.kind === 'noimpact' ? `<p class="small">${esc(r.structure)}</p>` : `<div class="big"><div><b>${r.total}</b><span>minutos</span></div><div><b>${fmt1(r.km)}</b><span>km estimados</span></div></div>`}
      <p class="small"><b>Ritmo:</b> ${esc(r.pace)}</p>
      ${legend}
      ${r.kind ? '' : `<p class="small muted">${esc(r.structure)}${r.sameAs ? ' (igual à terça)' : ''}</p>`}
      ${segs ? `<button class="btn primary block" data-act="run-start" data-date="${s}">${ic('play', 'sm')} Começar corrida guiada</button><p class="tiny muted">O app avisa com bipe na hora de trocar entre caminhar e correr. Deixe a tela ligada.</p>` : ''}
    </article>`;
  }
  function weekRuns(s) {
    const dates = cycleWeekDates(weekOf(s)).filter(d => (P().runDays || []).includes(keyOf(d)));
    const counted = dates.filter(d => { const r = runFor(d); return r && r.kind !== 'pause'; });
    const done = counted.filter(d => (day(d).checks || {}).run).length;
    return `<div class="section-title"><h2>Corridas da semana</h2><span class="aside">${done} de ${counted.length} feitas</span></div>
      <div class="weekruns">${dates.map(d => { const r = runFor(d), ok = !!(day(d).checks || {}).run; return `<button class="card wr" data-act="pick-date" data-date="${d}" aria-current="${d === s}"><span class="d"><small>${esc(planDay(d).short)}</small>${parseISO(d).getDate()}</span><span class="wrtxt"><b>${esc(r ? r.session : 'Sem corrida')}</b><span class="tiny muted">${r ? (r.kind ? esc(r.pace) : `${r.total} min · ${fmt1(r.km)} km`) : ''}</span></span><span>${ok ? '<span class="mac g">feita</span>' : ''}</span></button>`; }).join('')}</div>`;
  }
  function shinCard(s) {
    const sh = day(s).shin || {}, st = shinStatus(sh), m = painMax(sh);
    const scale = (field, label) => {
      const v = sh[field];
      return `<div class="stack g6"><div class="scalehead"><span>${label} <span class="muted small">${typeof v === 'number' ? `${v}/10` : ''}</span></span>${typeof v === 'number' ? `<button data-act="pain-clear" data-f="${field}">limpar</button>` : ''}</div>
        <div class="scale" role="group" aria-label="Dor ${label.toLowerCase()}, de 0 a 10">${[...Array(11)].map((_, i) => `<button class="lv${i >= 5 ? 2 : i >= 3 ? 1 : 0}" data-act="pain" data-f="${field}" data-v="${i}" aria-pressed="${v === i}" aria-label="${label}: ${i}">${i}</button>`).join('')}</div></div>`;
    };
    const cls = st === 'pause' ? 'stop' : st === 'B' ? 'warn' : st === 'A' ? 'ok' : 'idle';
    const icon = st === 'pause' ? 'stop' : st === 'B' ? 'alert' : st === 'A' ? 'ok' : 'info';
    return `<section class="card stack" id="shin" aria-labelledby="shin-h">
      <div class="between"><h2 id="shin-h" class="h2s">Semáforo da canela</h2><span class="num muted">${m === null ? 'sem registro' : `pico ${m}/10`}</span></div>
      <p class="small muted">Sua dor de 0 a 10. A corrida do dia se ajusta sozinha: de 3 a 4 vira Plano B, de 5 em diante pausa o impacto.</p>
      ${scale('painBefore', 'Antes')}${scale('painDuring', 'Durante')}${scale('painAfter', 'Dia seguinte')}
      <div class="toggles">${[['pointPain', 'Dor pontual'], ['nightPain', 'Dor noturna'], ['worsening', 'Piora durante a corrida']].map(([f, l]) => `<button class="tgl" role="switch" aria-checked="${!!sh[f]}" data-act="shin-flag" data-f="${f}">${l}<span class="sw" aria-hidden="true"></span></button>`).join('')}</div>
      <p class="status ${cls}" role="status">${ic(icon, 'sm')}<span>${esc(MSG.shin[st || 'none'])}</span></p>
    </section>`;
  }
  function gapCard(s) {
    const sh = day(s).shin || {};
    const toMin = v => (/^\d{2}:\d{2}$/.test(v || '') ? Number(v.slice(0, 2)) * 60 + Number(v.slice(3)) : null);
    const a = toMin(sh.runTime), b = toMin(sh.strengthTime);
    const gap = a !== null && b !== null ? Math.abs(a - b) / 60 : null;
    const gapTxt = gap === null ? '' : gap.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
    return `<article class="card stack" aria-label="Intervalo entre corrida e musculação">
      <h3 class="rowx g8">${ic('clock', 'sm')} Intervalo corrida e musculação</h3>
      <div class="fields"><label class="field">Horário da corrida<input type="time" id="rt-${s}" data-field="shin.runTime" value="${esc(sh.runTime || '')}"></label><label class="field">Horário da musculação<input type="time" id="stt-${s}" data-field="shin.strengthTime" value="${esc(sh.strengthTime || '')}"></label></div>
      ${gap === null ? `<p class="small muted">${esc(planDay(s).obs || 'Deixe pelo menos 6 h entre as sessões.')}</p>` : `<p class="status ${gap < 6 ? 'warn' : 'ok'}" role="status">${ic(gap < 6 ? 'alert' : 'ok', 'sm')}<span>${gap < 6 ? `Intervalo de ${gapTxt} h: reorganize para pelo menos 6 h entre as sessões.` : `Intervalo de ${gapTxt} h: pelo menos 6 h entre as sessões.`}</span></p>`}
    </article>`;
  }
  function prehabCard(s) {
    const ph = day(s).prehab || {}, items = P().prehab || [], done = items.filter(x => ph[x]).length;
    return `<article class="card stack" aria-label="Circuito de pré-hab">
      <div class="between"><h3>Circuito de pré-hab</h3><span class="num muted">${done}/${items.length}</span></div>
      <div class="toggles">${items.map(x => `<button class="tgl" role="checkbox" aria-checked="${!!ph[x]}" data-act="prehab" data-k="${esc(x)}">${esc(x)}<span class="sw" aria-hidden="true"></span></button>`).join('')}</div>
      <p class="tiny muted">${esc(MSG.prehab)}</p>
    </article>`;
  }
  function viewCorrida() {
    const s = UI.date, st = dayStats(s);
    const parts = [weekStrip(), cycleBanner(s)];
    parts.push(`<div class="seg" role="group" aria-label="Plano de corrida"><button data-act="planb" data-v="0" aria-pressed="${!S.settings.planB}">Plano A · 3 corridas</button><button data-act="planb" data-v="1" aria-pressed="${!!S.settings.planB}">Plano B · 2 corridas</button></div>`);
    parts.push(runBig(s, st));
    parts.push(weekRuns(s));
    parts.push(shinCard(s));
    if (st.run && st.ex.length && st.run.kind !== 'pause') parts.push(gapCard(s));
    parts.push(prehabCard(s));
    return parts.join('');
  }

  /* corrida guiada */
  let R = null;
  function startRun(date) {
    const run = runFor(date), segs = runSegments(run);
    if (!segs) return;
    unlockAudio();
    const now = Date.now();
    R = { date, title: run.session, pace: run.pace, segs, i: 0, segEnd: now + segs[0].sec * 1000, paused: false, remain: 0, total: segs.reduce((a, x) => a + x.sec, 0), done: false, lastTick: -1, confirmEnd: false };
    keepAwake(true);
    cue(segs[0].type);
    document.documentElement.classList.add('locked');
    renderRunner();
  }
  function cue(type) {
    if (type === 'walk') { tone(660, 0.18); tone(660, 0.18, 0.25); buzz([300]); }
    else if (type === 'mod') { tone(990, 0.15); tone(990, 0.15, 0.2); tone(990, 0.15, 0.4); buzz([150, 80, 150, 80, 150]); }
    else { tone(880, 0.15); tone(1175, 0.25, 0.2); buzz([150, 80, 300]); }
    if (R && R.segs[R.i]) announce(`${WHAT[R.segs[R.i].type]} por ${minTxt(R.segs[R.i].sec)}`);
  }
  function runElapsed() {
    if (!R) return 0;
    const before = R.segs.slice(0, R.i).reduce((a, x) => a + x.sec, 0);
    const seg = R.segs[R.i];
    if (!seg) return R.total;
    const left = R.paused ? R.remain / 1000 : Math.max(0, (R.segEnd - Date.now()) / 1000);
    return before + (seg.sec - left);
  }
  function runTick() {
    if (!R || R.paused || R.done) return;
    const now = Date.now();
    let changed = false;
    while (R && !R.done && now >= R.segEnd) {
      R.i++;
      if (R.i >= R.segs.length) { finishRun(); return; }
      R.segEnd += R.segs[R.i].sec * 1000;
      changed = true;
    }
    if (changed) { cue(R.segs[R.i].type); renderRunner(); return; }
    const left = Math.ceil((R.segEnd - now) / 1000);
    if (left <= 3 && left >= 1 && left !== R.lastTick) { R.lastTick = left; tone(520, 0.08, 0, 0.12); }
    updateRunner();
  }
  function finishRun() {
    R.done = true; R.i = R.segs.length - 1;
    const r = dayW(R.date); r.checks = r.checks || {}; r.checks.run = true; save();
    tone(784, 0.2); tone(988, 0.2, 0.22); tone(1319, 0.5, 0.44); buzz([200, 100, 200, 100, 400]);
    announce('Corrida concluída!');
    keepAwake(false);
    renderRunner(); render();
  }
  function closeRun() {
    R = null; keepAwake(false);
    document.documentElement.classList.remove('locked');
    renderRunner(); render();
  }
  function renderRunner() {
    const root = $('#runner-root');
    if (!R) { root.innerHTML = ''; return; }
    const seg = R.segs[Math.min(R.i, R.segs.length - 1)], next = R.segs[R.i + 1];
    root.innerHTML = `<div class="runner ${R.done ? '' : seg.type}" role="dialog" aria-modal="true" aria-label="Corrida guiada">
      <div class="top"><div><p class="eyebrow">${esc(R.title)}</p><p class="tiny">${R.done ? 'Fim' : `Etapa ${R.i + 1} de ${R.segs.length}`}</p></div><button class="iconbtn" data-act="run-close" aria-label="${R.done ? 'Fechar' : 'Encerrar corrida guiada'}">${ic('x')}</button></div>
      <div class="mid">${R.done
        ? `<img class="avatar big" src="${MASCOT}" alt="" width="96" height="96"><p class="what">Corrida concluída!</p><p class="detail">Marquei a corrida de ${esc(dayName(R.date).toLowerCase())} como feita. Anote como foi a canela na aba Corrida.</p>`
        : `<p class="what">${WHAT[seg.type]}</p><p class="detail">${esc(seg.label)}${seg.rounds ? ` · bloco ${seg.round} de ${seg.rounds}` : ''}${seg.type !== 'walk' && R.pace ? `<br>${esc(R.pace)}` : ''}</p><p class="left" data-r="left">${mmss(seg.sec)}</p><div class="bar"><i data-r="bar"></i></div><p class="next">${next ? `Depois: ${WHAT[next.type].toLowerCase()} ${minTxt(next.sec)}` : 'Última etapa'}</p>`}</div>
      <div class="bottom">${R.done
        ? `<button class="btn main block" data-act="run-close">Fechar</button>`
        : `<div class="totals"><span data-r="elapsed"></span><span data-r="remaining"></span></div><div class="ctrls"><button class="btn" data-act="run-end">${R.confirmEnd ? 'Encerrar?' : 'Encerrar'}</button><button class="btn main" data-act="run-pause">${ic(R.paused ? 'play' : 'pause', 'sm')} ${R.paused ? 'Continuar' : 'Pausar'}</button><button class="btn" data-act="run-skip">${ic('skip', 'sm')} Pular</button></div>`}</div>
    </div>`;
    updateRunner();
  }
  function updateRunner() {
    if (!R || R.done) return;
    const seg = R.segs[R.i];
    const leftMs = R.paused ? R.remain : Math.max(0, R.segEnd - Date.now());
    const el = $('[data-r="left"]'), bar = $('[data-r="bar"]'), e = $('[data-r="elapsed"]'), rem = $('[data-r="remaining"]');
    const elapsed = runElapsed();
    if (el) el.textContent = mmss(Math.ceil(leftMs / 1000));
    if (bar) bar.style.width = `${Math.min(100, (1 - leftMs / 1000 / seg.sec) * 100)}%`;
    if (e) e.textContent = `${mmss(elapsed)} feitos`;
    if (rem) rem.textContent = `faltam ${mmss(R.total - elapsed)}`;
  }

  /* ---------- EVOLUÇÃO ---------- */
  const evoWeek = () => (UI.evoWeek ?? weekOf(UI.date));
  function bandEvolucao() {
    const w = evoWeek();
    return `<div class="topline"><div class="who"><p class="eyebrow">${esc(P().name || 'Ciclo atual')}</p><h1>Evolução</h1><p class="sub">${esc(P().reference || '')}</p></div></div>
      <div class="bandchips" role="group" aria-label="Semana do ciclo">${[...Array(weeksTotal())].map((_, i) => `<button class="bchip" data-act="evo-week" data-w="${i}" aria-pressed="${i === w}">S${i + 1} · ${esc(cycleWeekLabel(i))}</button>`).join('')}</div>`;
  }
  function weightChart() {
    const p = P(), n = weeksTotal() * 7, pts = [];
    for (let i = 0; i < n; i++) { const d = addDays(p.start, i), v = num(day(d).weight); if (v > 0) pts.push({ i, v }); }
    if (pts.length < 2) return '<p class="small muted">O gráfico de peso aparece a partir de 2 pesagens no ciclo.</p>';
    const W = 340, H = 160, L = 40, Rr = 14, Tt = 14, B = 26;
    let lo = Math.min(...pts.map(x => x.v)), hi = Math.max(...pts.map(x => x.v));
    if (hi - lo < 1) { const mid = (hi + lo) / 2; lo = mid - 0.5; hi = mid + 0.5; }
    const padv = (hi - lo) * 0.15; lo -= padv; hi += padv;
    const x = i => L + (i / (n - 1)) * (W - L - Rr), y = v => Tt + (1 - (v - lo) / (hi - lo)) * (H - Tt - B);
    const ticks = [lo, (lo + hi) / 2, hi];
    const grid = ticks.map(t => `<line class="grid" x1="${L}" x2="${W - Rr}" y1="${y(t).toFixed(1)}" y2="${y(t).toFixed(1)}"/><text class="lbl" x="${L - 6}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end">${fmt1(t)}</text>`).join('');
    const weeks = [...Array(weeksTotal())].map((_, k) => `<text class="lbl" x="${x(k * 7 + 3).toFixed(1)}" y="${H - 6}" text-anchor="middle">S${k + 1}</text>${k ? `<line class="grid" x1="${x(k * 7 - 0.5).toFixed(1)}" x2="${x(k * 7 - 0.5).toFixed(1)}" y1="${Tt}" y2="${H - B}" stroke-dasharray="3 4"/>` : ''}`).join('');
    const line = pts.map((q, k) => `${k ? 'L' : 'M'}${x(q.i).toFixed(1)} ${y(q.v).toFixed(1)}`).join(' ');
    const area = `${line} L${x(pts[pts.length - 1].i).toFixed(1)} ${H - B} L${x(pts[0].i).toFixed(1)} ${H - B} Z`;
    const last = pts[pts.length - 1];
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Peso ao longo do ciclo, de ${fmt1(pts[0].v)} a ${fmt1(last.v)} kg">${grid}${weeks}<path class="area" d="${area}" opacity=".7"/><path class="line" d="${line}"/>${pts.map(q => `<circle class="pt" cx="${x(q.i).toFixed(1)}" cy="${y(q.v).toFixed(1)}" r="3.5"/>`).join('')}<text class="endlbl" x="${Math.min(x(last.i), W - Rr - 2).toFixed(1)}" y="${(y(last.v) - 9).toFixed(1)}" text-anchor="end">${fmt1(last.v)} kg</text></svg>`;
  }
  function spark(vals) {
    const v = vals.map(x => (x > 0 ? x : null)), have = v.filter(x => x !== null);
    if (have.length < 2) return '';
    const lo = Math.min(...have), hi = Math.max(...have), W = 84, H = 30, n = v.length;
    const xx = i => 4 + (i / (n - 1)) * (W - 8), yy = q => (hi === lo ? H / 2 : 4 + (1 - (q - lo) / (hi - lo)) * (H - 8));
    let d = '', started = false;
    v.forEach((q, i) => { if (q === null) return; d += `${started ? 'L' : 'M'}${xx(i).toFixed(1)} ${yy(q).toFixed(1)} `; started = true; });
    const li = v.map((q, i) => (q === null ? -1 : i)).filter(i => i >= 0).pop();
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="${d}"/><circle cx="${xx(li).toFixed(1)}" cy="${yy(v[li]).toFixed(1)}" r="3"/></svg>`;
  }
  function viewEvolucao() {
    const w = evoWeek(), dates = cycleWeekDates(w), stats = dates.map(d => ({ d, ...dayStats(d) }));
    const trainDays = stats.filter(x => x.ex.length), trainFull = trainDays.filter(x => x.exDone === x.ex.length).length;
    const dietFull = stats.filter(x => x.meals.length && x.mDone === x.meals.length).length;
    const runs = stats.filter(x => x.run && !x.run.kind), runsDone = runs.filter(x => x.runDone).length;
    const doses = dates.reduce((a, d) => a + (num((day(d).free || {}).doses) || 0), 0);
    const free = dates.reduce((a, d) => a + freeCount(day(d)), 0);
    const peaks = dates.map(d => painMax(day(d).shin)).filter(x => x !== null);
    const wk = S.weeks[weekKey(w)] || {};
    const avg = avgWeight(dates);
    const parts = [];
    parts.push(`<div class="tiles">
      <div class="tile"><b>${trainFull}/${trainDays.length}</b><span>dias de treino completos</span></div>
      <div class="tile"><b>${dietFull}/7</b><span>dias de dieta completos</span></div>
      <div class="tile"><b>${runsDone}/${runs.length}</b><span>corridas feitas</span></div>
      <div class="tile"><b>${peaks.length ? `${Math.max(...peaks)}/10` : '·'}</b><span>pico de dor na canela</span></div>
      <div class="tile"><b>${free}/${(P().tips || {}).freeMealsPerWeek ?? 2}</b><span>refeições livres</span></div>
      <div class="tile"><b>${fmt1(doses)}</b><span>doses registradas</span></div>
    </div>`);
    parts.push(`<div class="section-title"><h2>Dia a dia</h2><span class="aside">S${w + 1}</span></div><div class="daygrid">${stats.map(x => {
      const r = day(x.d), f = r.free || {}, pk = painMax(r.shin);
      const flags = [x.run ? (x.run.kind === 'pause' ? 'impacto pausado' : x.runDone ? 'corrida feita' : 'corrida pendente') : '', pk !== null ? `canela ${pk}/10` : '', f.freeMeal > 0 ? `livre: ${LEVELS[f.freeMeal].toLowerCase()}` : '', f.alcohol > 0 ? `álcool: ${f.doses || 0} doses` : ''].filter(Boolean);
      return `<button class="card dg" data-act="pick-date" data-date="${x.d}" data-goto="hoje"><span class="d">${esc(planDay(x.d).short)}<small>${shortDate(x.d)}</small></span>
        <span class="m">Treino ${x.tPct === null ? '·' : `${x.tPct}%`}<span class="track2"><i style="width:${x.tPct || 0}%"></i></span></span>
        <span class="m">Dieta ${x.mPct}%<span class="track2 sage"><i style="width:${x.mPct}%"></i></span></span>
        ${flags.length ? `<span class="flags">${flags.map(t => `<span>${esc(t)}</span>`).join('')}</span>` : ''}</button>`;
    }).join('')}</div>`);
    parts.push(`<article class="card stack" aria-label="Peso da semana"><div class="between"><h3>Peso da semana</h3><span class="num bignum">${avg ? `${fmt2(avg)} kg` : '·'}</span></div>
      <div class="weights">${dates.map(d => `<label for="w-${d}">${esc(planDay(d).short)}<input id="w-${d}" inputmode="decimal" data-field="weight" data-date="${d}" value="${esc(day(d).weight || '')}" aria-label="Peso de ${esc(fullDate(d))}, em kg"></label>`).join('')}</div>
      <p class="tiny muted">${esc(MSG.weigh)}</p></article>`);
    const pace = paceOf(wk.longKm, wk.longMinutes);
    parts.push(`<article class="card stack" aria-label="Medidas e longão"><h3>Medidas e longão · S${w + 1}</h3>
      <div class="fields">${[['waist', 'Cintura (cm)'], ['hip', 'Quadril (cm)'], ['thigh', 'Coxa (cm)']].map(([f, l]) => `<label class="field">${l}<input id="wk-${w}-${f}" inputmode="decimal" data-field="week.${f}" value="${esc(wk[f] || '')}"></label>`).join('')}<span></span>
      <label class="field">Longão (km)<input id="wk-${w}-km" inputmode="decimal" data-field="week.longKm" value="${esc(wk.longKm || '')}"></label><label class="field">Tempo do longão (min)<input id="wk-${w}-min" inputmode="decimal" data-field="week.longMinutes" value="${esc(wk.longMinutes || '')}"></label></div>
      ${pace ? `<p class="status ok">${ic('footprints', 'sm')}<span>Pace do longão: ${pace}</span></p>` : ''}
      <div class="toggles"><button class="tgl" role="switch" aria-checked="${!!wk.deload}" data-act="deload">Esta semana é de deload<span class="sw" aria-hidden="true"></span></button></div></article>`);
    const rows = [...Array(weeksTotal())].map((_, i) => { const x = S.weeks[weekKey(i)] || {}, a = avgWeight(cycleWeekDates(i)); return `<tr><td>S${i + 1}</td><td>${a ? fmt2(a) : '·'}</td><td>${esc(x.waist || '·')}</td><td>${esc(x.hip || '·')}</td><td>${esc(x.thigh || '·')}</td><td>${esc(x.longKm || '·')}</td><td>${paceOf(x.longKm, x.longMinutes) || '·'}</td></tr>`; }).join('');
    parts.push(`<article class="card stack"><h3>Ciclo inteiro</h3>${weightChart()}<div class="table-wrap"><table><thead><tr><th>Sem.</th><th>Peso</th><th>Cintura</th><th>Quadril</th><th>Coxa</th><th>Longão</th><th>Pace</th></tr></thead><tbody>${rows}</tbody></table></div></article>`);
    const loadRows = [];
    P().days.forEach(d => (d.exercises || []).forEach((e, i) => {
      const id = `e${i + 1}`, vals = [...Array(weeksTotal())].map((_, k) => num((S.loads[loadKey(k, d.key, id)] || {}).load));
      if (vals.some(v => v > 0)) loadRows.push(`<div class="loadrow"><div class="grow"><p class="small"><b>${esc(Array.isArray(e) ? e[0] : e.name)}</b></p><p class="tiny muted">${esc(d.label)} · ${vals.map((v, k) => `S${k + 1} ${v > 0 ? fmt1(v) : '·'}`).join(' · ')}</p></div>${spark(vals)}</div>`);
    }));
    parts.push(`<article class="card stack"><h3>Cargas por exercício</h3>${loadRows.length ? loadRows.join('') : '<p class="small muted">Registre a carga da semana dentro de cada exercício, na aba Treino. A evolução aparece aqui.</p>'}</article>`);
    const notes = [...Array(weeksTotal() * 7)].map((_, i) => addDays(P().start, i)).filter(d => (day(d).note || '').trim()).reverse();
    parts.push(`<article class="card stack"><h3>Anotações do ciclo</h3>${notes.length ? notes.map(d => `<div class="diary"><p class="tiny muted">${esc(fullDate(d))}</p><p class="small">${esc(day(d).note)}</p></div>`).join('') : '<p class="small muted">O que você escrever em "Como foi o treino?" aparece aqui, por data.</p>'}</article>`);
    parts.push(noteLine(MSG.week, 'heart'));
    parts.push(noteLine(`${MSG.review} ${P().reference || ''}`, 'info'));
    return parts.join('');
  }

  /* ---------- gavetas ---------- */
  function sheetBody() {
    const k = UI.sheet && UI.sheet.kind, s = UI.date;
    if (k === 'settings') {
      const st = S.settings;
      return { title: 'Ajustes', body: `<div class="stack">
        <label class="field">Seu nome<input id="set-name" data-field="set.name" data-norender value="${esc(st.name)}" autocomplete="given-name"></label>
        <label class="field">Meta de água por dia (ml)<input id="set-water" type="number" inputmode="numeric" min="0" step="100" data-field="set.waterGoal" value="${esc(st.waterGoal)}"></label>
        <div class="stack g6"><span class="field">Tema</span><div class="seg" role="group" aria-label="Tema">${THEMES.map(t => `<button data-act="theme" data-v="${t.id}" aria-pressed="${st.theme === t.id}">${t.label}</button>`).join('')}</div></div>
        <div class="toggles"><button class="tgl" role="switch" aria-checked="${!!st.sound}" data-act="setting" data-k="sound">Som nos avisos<span class="sw" aria-hidden="true"></span></button><button class="tgl" role="switch" aria-checked="${!!st.vibrate}" data-act="setting" data-k="vibrate">Vibrar nos avisos (Android)<span class="sw" aria-hidden="true"></span></button></div>
        <article class="card flat stack"><h3>Ciclo atual</h3><p class="small muted">${esc(P().name)} · ${weeksTotal()} semanas a partir de ${shortDate(P().start)}</p><button class="btn" data-act="open" data-sheet="cycle">${ic('upload', 'sm')} Carregar o próximo ciclo</button></article>
        <article class="card flat stack"><h3>Backup</h3><p class="small muted">Seus registros ficam guardados neste aparelho. Copie um backup de vez em quando, principalmente antes de trocar de celular.</p><div class="chips"><button class="btn sm" data-act="backup-copy">${ic('copy', 'sm')} Copiar backup</button><button class="btn sm" data-act="open" data-sheet="restore">${ic('upload', 'sm')} Restaurar</button>${canDownload ? `<button class="btn sm" data-act="backup-file">${ic('download', 'sm')} Baixar arquivo</button>` : ''}</div></article>
        <article class="card flat stack"><h3>Usar como aplicativo</h3><p class="small muted">No iPhone, abra o link no Safari, toque em Compartilhar e depois em "Adicionar à Tela de Início". No Android, no menu do Chrome, toque em "Instalar app".</p></article>
        <button class="btn danger" data-act="confirm" data-what="wipe">${ic('trash', 'sm')} Apagar todos os registros</button>
        <p class="tiny muted center">LUPA vem de loba, em latim. Feito a partir da planilha da Paula.</p>
      </div>` };
    }
    if (k === 'cycle') {
      return { title: 'Próximo ciclo', body: `<div class="stack">
        <p class="small">A planilha muda a cada 4 semanas. Para trocar sem mexer no app:</p>
        <ol class="steps small"><li>Toque em <b>Copiar pedido para o Claude</b>.</li><li>No Claude, cole o pedido e anexe a planilha nova.</li><li>Copie a resposta inteira e cole aqui embaixo.</li></ol>
        <button class="btn" data-act="cycle-prompt">${ic('copy', 'sm')} Copiar pedido para o Claude</button>
        <label class="field">Resposta do Claude<textarea id="cycle-json" class="input mono" data-field="draft.cycle" data-norender rows="7" placeholder="Cole aqui o texto que começa com {">${esc(UI.draft.cycle || '')}</textarea></label>
        ${UI.cycleError ? `<p class="status stop" role="alert">${ic('alert', 'sm')}<span>${esc(UI.cycleError)}</span></p>` : ''}
        <button class="btn primary" data-act="cycle-load">Carregar ciclo</button>
        ${S.plan ? `<button class="btn ghost" data-act="confirm" data-what="cycle-reset">Voltar ao ciclo de 23/11</button>` : ''}
        <p class="tiny muted">Os registros antigos continuam guardados. Cargas e medidas ficam separadas por ciclo.</p>
      </div>` };
    }
    if (k === 'restore') {
      return { title: 'Restaurar backup', body: `<div class="stack">
        <p class="small">Cole o backup que você copiou antes. Isso substitui os registros deste aparelho.</p>
        <label class="field">Backup<textarea id="restore-json" class="input mono" data-field="draft.restore" data-norender rows="7" placeholder="Cole aqui o texto do backup">${esc(UI.draft.restore || '')}</textarea></label>
        ${UI.restoreError ? `<p class="status stop" role="alert">${ic('alert', 'sm')}<span>${esc(UI.restoreError)}</span></p>` : ''}
        <button class="btn primary" data-act="restore">Restaurar backup</button>
      </div>` };
    }
    if (k === 'backup') {
      return { title: 'Seu backup', body: `<div class="stack"><p class="small">Não deu para copiar sozinho. Toque no texto, selecione tudo e copie. Guarde numa nota ou mande para você mesma.</p><textarea id="backup-text" class="input mono" rows="9" readonly>${esc(JSON.stringify(S))}</textarea></div>` };
    }
    if (k === 'confirm') {
      const what = UI.sheet.what;
      const cfg = {
        'reset-day': ['Desmarcar o dia?', `Os checks de ${dayName(s).toLowerCase()} (${shortDate(s)}) voltam a ficar em branco. Água, anotações, cargas e a canela continuam.`, 'Desmarcar'],
        wipe: ['Apagar tudo?', 'Todos os registros deste aparelho somem: checks, água, cargas, peso, canela e anotações. Não dá para desfazer. Se quiser, copie um backup antes.', 'Apagar tudo'],
        'cycle-reset': ['Voltar ao ciclo original?', 'O app volta a usar o ciclo de 23/11 a 20/12. Os registros continuam guardados.', 'Voltar'],
        'water-reset': ['Zerar a água de hoje?', 'Só o registro de água deste dia é apagado.', 'Zerar']
      }[what] || ['Confirmar?', '', 'Confirmar'];
      return { title: cfg[0], body: `<div class="stack"><p class="small">${esc(cfg[1])}</p><div class="fields"><button class="btn" data-act="close-sheet">Cancelar</button><button class="btn ${what === 'wipe' ? 'danger' : 'primary'}" data-act="do-confirm" data-what="${what}">${esc(cfg[2])}</button></div></div>` };
    }
    if (k === 'swap') {
      const t = dayType(s), base = (P().menus[t] || []).find(m => m.id === UI.sheet.meal);
      if (!base) return null;
      const cur = (day(s).subs || {})[`${t}:${base.id}`] || '', opts = optionsFor(base, t);
      const opt = (id, title, foods, extra, m, note, tag) => `<div class="opt" aria-current="${cur === id}"><div class="body"><p class="t">${esc(title)}${tag ? `<span class="tag">${tag}</span>` : ''}</p><p class="small muted">${esc(foods)}</p>${extra}<p class="small"><b>${fmt(m.kcal)} kcal</b> · P ${m.p} g · C ${m.c} g · G ${m.g} g</p>${note ? `<p class="tiny muted">${esc(note)}</p>` : ''}</div><button class="check" role="radio" aria-checked="${cur === id}" data-act="swap" data-opt="${esc(id)}" aria-label="Escolher ${esc(title)}">${ic('check')}</button></div>`;
      return { title: `Trocar · ${base.time}`, body: `<div class="stack g8">
        <p class="tiny muted">Cardápio do Dia ${t}. A opção escolhida entra nos totais do dia; as metas e a refeição original ficam guardadas. Valores estimados da planilha; os ajustes por tipo de dia aparecem nas notas, sem somar porções sozinho.</p>
        <div class="opts" role="radiogroup" aria-label="Opções para ${esc(base.time)}">
          ${opt('', 'Refeição original', `${base.name}: ${base.foods}`, '', base, '', '')}
          ${opts.length ? opts.map(o => opt(o.id, o.label, o.foods, `${o.group === 'plate' ? `<p class="tiny muted">Base do prato: ${esc(P().plateBase)}</p>` : ''}${/hamb[úu]rguer caseiro/i.test(o.label) ? (P().recipes || []).map(x => `<p class="tiny muted">${esc(x.label)}: ${esc(x.foods)}</p>`).join('') : ''}`, o, o.note, o.label.endsWith(`Dia ${t}`) ? 'dia atual' : '')).join('') : '<p class="small muted">Sem opção alternativa cadastrada na planilha.</p>'}
        </div></div>` };
    }
    if (k === 'energy') {
      const r = day(s), e = r.energy || {}, any = Object.values(e).some(Boolean);
      return { title: 'Check-in de energia', body: `<div class="stack"><p class="small muted">${esc(fullDate(s))}${r.energyAt ? ' · já registrado' : ''}</p>
        <div class="toggles">${(P().energySignals || []).map(x => `<button class="tgl" role="checkbox" aria-checked="${!!e[x]}" data-act="energy" data-k="${esc(x)}">${esc(x)}<span class="sw" aria-hidden="true"></span></button>`).join('')}</div>
        ${noteLine(any ? MSG.energyOn : MSG.energyOff)}
        <button class="btn primary" data-act="energy-save">Registrar check-in</button></div>` };
    }
    if (k === 'weight') {
      return { title: 'Peso do dia', body: `<div class="stack"><label class="field">${esc(fullDate(s))} (kg)<input id="weight-one" inputmode="decimal" data-field="weight" data-date="${s}" value="${esc(day(s).weight || '')}" placeholder="ex.: 60,2"></label><p class="tiny muted">${esc(MSG.weigh)}</p><button class="btn primary" data-act="close-sheet">Salvar</button></div>` };
    }
    if (k === 'free') return { title: 'Livre e bebida', body: freeCard(s) };
    if (k === 'mode') return { title: 'Rotina do dia', body: `<div class="stack">${modeBlock(s)}<button class="btn primary" data-act="close-sheet">Pronto</button></div>` };
    if (k === 'note') {
      return { title: 'Anotação do dia', body: `<div class="stack"><label class="field" for="note-sheet">${esc(fullDate(s))}</label><textarea id="note-sheet" class="input" data-field="note" data-norender placeholder="Como foi o treino? Aumentar carga? Trocou alguma refeição?">${esc(day(s).note || '')}</textarea><button class="btn primary" data-act="close-sheet">Salvar</button></div>` };
    }
    if (k === 'type') {
      const cur = dayType(s), planned = plannedType(s);
      return { title: 'Tipo do dia', body: `<div class="stack g8"><p class="small muted">O tipo define a meta de calorias e o cardápio. Pela planilha, ${esc(dayName(s).toLowerCase())} é Dia ${planned}.</p>
        <div class="opts" role="radiogroup" aria-label="Tipo do dia">${['A', 'B', 'C'].filter(t => P().dayTypes[t]).map(t => { const ty = P().dayTypes[t]; return `<div class="opt" aria-current="${cur === t}"><div class="body"><p class="t">Dia ${t}${t === planned ? '<span class="tag">planejado</span>' : ''}</p><p class="small muted">${esc(ty.desc)}</p><p class="small"><b>${fmt(ty.kcal)} kcal</b> · P ${ty.p} · C ${ty.c} · G ${ty.g} g</p></div><button class="check" role="radio" aria-checked="${cur === t}" data-act="set-type" data-type="${t === planned ? '' : t}" aria-label="Usar Dia ${t}">${ic('check')}</button></div>`; }).join('')}</div></div>` };
    }
    return null;
  }
  function renderSheet() {
    const root = $('#sheet-root');
    const content = UI.sheet ? sheetBody() : null;
    if (!content) { root.innerHTML = ''; if (!R) document.documentElement.classList.remove('locked'); return; }
    document.documentElement.classList.add('locked');
    root.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mtitle"><div class="scrim" data-act="close-sheet"></div><div class="panel"><div class="grab" aria-hidden="true"></div><div class="mhead"><h2 id="mtitle">${esc(content.title)}</h2><button class="iconbtn" data-act="close-sheet" aria-label="Fechar">${ic('x')}</button></div>${content.body}</div></div>`;
  }
  function openSheet(kind, extra = {}) {
    UI.returnFocus = document.activeElement;
    UI.sheet = { kind, ...extra };
    UI.cycleError = ''; UI.restoreError = '';
    renderSheet();
    const f = $('#sheet-root .mhead .iconbtn'); if (f) f.focus();
  }
  function closeSheet() {
    UI.sheet = null;
    render();
    const back = UI.returnFocus;
    if (back && document.body.contains(back)) back.focus();
  }

  /* ---------- montagem ---------- */
  const BANDS = { hoje: bandHoje, treino: bandTreino, dieta: bandDieta, corrida: bandCorrida, evolucao: bandEvolucao };
  const VIEWS = { hoje: viewHoje, treino: viewTreino, dieta: viewDieta, corrida: viewCorrida, evolucao: viewEvolucao };
  function focusKey(el) {
    if (!el || el === document.body) return null;
    if (el.id) return `#${CSS.escape(el.id)}`;
    if (!el.dataset || !el.dataset.act) return null;
    return Object.entries(el.dataset).map(([k, v]) => `[data-${k.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)}="${CSS.escape(v)}"]`).join('');
  }
  function render() {
    const fk = focusKey(document.activeElement);
    const band = $('#band');
    band.innerHTML = `<div class="wrap">${BANDS[UI.tab]()}</div>`;
    band.scrollLeft = 0;
    $('#view').innerHTML = `<div class="wrap stack">${VIEWS[UI.tab]()}</div>`;
    renderDock();
    $('#tabs').innerHTML = `<div class="in">${TABS.map(t => `<button class="tab" data-act="tab" data-tab="${t.id}" ${UI.tab === t.id ? 'aria-current="page"' : ''}><span class="pill">${ic(t.icon)}</span>${t.label}</button>`).join('')}</div>`;
    renderSheet();
    if (fk) { const el = document.querySelector(fk); if (el && el !== document.activeElement) { try { el.focus({ preventScroll: true }); } catch (e) { /* ok */ } } }
  }
  function setTab(tab, opts = {}) {
    if (!VIEWS[tab]) tab = 'hoje';
    const changed = UI.tab !== tab;
    UI.tab = tab;
    try { history.replaceState(null, '', `#${tab}`); } catch (e) { /* ok */ }
    render();
    if (opts.focus) { const el = document.getElementById(opts.focus); if (el) { el.scrollIntoView({ block: 'start' }); return; } }
    if (changed) window.scrollTo(0, 0);
  }

  /* ---------- ações ---------- */
  function toggleCheck(s, key, val) {
    const r = dayW(s); r.checks = r.checks || {};
    r.checks[key] = val === undefined ? !r.checks[key] : val;
    save();
    return r.checks[key];
  }
  function nextOpenAfter(id) {
    const ex = exercisesFor(UI.date), checks = day(UI.date).checks || {};
    const i = ex.findIndex(e => e.id === id);
    const after = ex.slice(i + 1).concat(ex.slice(0, i)).find(e => !checks[`ex:${e.id}`]);
    return after ? after.id : null;
  }
  function scrollToEx(id) {
    if (!id) return;
    requestAnimationFrame(() => {
      const el = document.getElementById(`ex-${id}`);
      if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    });
  }
  function parsePasted(text) {
    let t = String(text || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
    const a = t.indexOf('{'), b = t.lastIndexOf('}');
    if (a >= 0 && b > a) t = t.slice(a, b + 1);
    try { return JSON.parse(t); } catch (e) { return null; }
  }
  function validatePlan(o) {
    if (!o || typeof o !== 'object') return 'O texto colado não é um JSON válido. Copie a resposta inteira do Claude, do { até o }.';
    const errs = [];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(o.start || '')) errs.push('falta "start" com a data de início (AAAA-MM-DD)');
    if (!Array.isArray(o.days) || o.days.length !== 7) errs.push('"days" precisa ter os 7 dias');
    else if (o.days.map(d => d.key).sort().join() !== ['dom', 'qua', 'qui', 'sab', 'seg', 'sex', 'ter'].join()) errs.push('os dias precisam ser seg, ter, qua, qui, sex, sab e dom');
    ['A', 'B', 'C'].forEach(t => {
      if (!o.dayTypes || !o.dayTypes[t]) errs.push(`falta a meta do Dia ${t} em "dayTypes"`);
      if (!o.menus || !Array.isArray(o.menus[t])) errs.push(`falta o cardápio do Dia ${t} em "menus"`);
    });
    if (!Array.isArray(o.runs) || !o.runs.length) errs.push('"runs" precisa ter as corridas de cada semana');
    if (Array.isArray(o.days) && o.days.some(d => !['A', 'B', 'C'].includes(d.type))) errs.push('cada dia precisa de "type" A, B ou C');
    return errs.length ? `Não deu para carregar: ${errs.join('; ')}.` : '';
  }
  function cyclePrompt() {
    const model = JSON.stringify(P(), null, 1);
    return `Vou te mandar a minha planilha nova de treino, dieta e corrida (4 semanas). Transforme ela no formato do meu app LUPA.

Regras:
1. Responda só com um JSON válido, sem nenhum texto antes ou depois.
2. Use exatamente a mesma estrutura do modelo abaixo, com os mesmos nomes de campo.
3. "start" é a segunda-feira em que o ciclo começa (AAAA-MM-DD). "id" fica "ciclo-" + essa data. "name" fica "Ciclo de DD/MM a DD/MM".
4. "days": os 7 dias, de seg a dom. Cada exercício é ["nome", "séries x reps" (ex.: "4x6–8"), "descanso" (ex.: "2 min" ou "1:30 min"), "dica"]. "type" é A, B ou C.
5. "runs": uma entrada por semana, com ter, qui e dom. "structure" sempre no formato "5 min caminhada + 4 × (5 min corrida leve + 1 min caminhada) + 5 min caminhada"; "total" em minutos; "km" estimado.
6. "menus" A, B e C com as refeições do dia; "options" com as opções de troca (group: breakfast, plate, snack, dinner ou extra); "dayTypes" com as metas de kcal, proteína (p), carboidrato (c) e gordura (g).
7. Não invente nada. O que não mudou na planilha, mantenha igual ao modelo.

Modelo (ciclo atual):
${model}`;
  }

  const ACTIONS = {
    tab: el => { setTab(el.dataset.tab, { focus: el.dataset.focus }); },
    'pick-date': el => { UI.date = el.dataset.date; UI.openEx = null; UI.evoWeek = null; if (el.dataset.goto) setTab(el.dataset.goto); else render(); },
    'week-shift': el => { UI.date = addDays(UI.date, Number(el.dataset.d)); UI.openEx = null; render(); },
    'go-today': () => { UI.date = todayISO(); UI.openEx = null; render(); },
    open: el => openSheet(el.dataset.sheet, { meal: el.dataset.meal }),
    'close-sheet': () => closeSheet(),
    water: el => { const r = dayW(UI.date); r.water = (r.water || []).concat(Number(el.dataset.ml)); save(); render(); toast(`+${el.dataset.ml} ml de água`); },
    'water-undo': () => { const r = dayW(UI.date); r.water = (r.water || []).slice(0, -1); save(); render(); },
    'check-run': el => { const on = toggleCheck(el.dataset.date || UI.date, 'run'); render(); if (on) toast('Corrida marcada como feita'); },
    'check-meal': el => { const on = toggleCheck(UI.date, mealKey(dayType(UI.date), el.dataset.meal)); render(); if (on) toast('Refeição marcada'); },
    'check-ex': el => {
      const id = el.dataset.id, ex = exercisesFor(UI.date).find(e => e.id === id);
      const on = toggleCheck(UI.date, `ex:${id}`);
      const r = dayW(UI.date); r.sets = r.sets || {};
      if (ex && ex.nSets) r.sets[id] = on ? [...Array(ex.nSets)].map(() => true) : [];
      save();
      if (on) { UI.openEx = nextOpenAfter(id); render(); scrollToEx(UI.openEx); } else render();
    },
    'toggle-ex': el => { UI.openEx = UI.openEx === el.dataset.id ? null : el.dataset.id; render(); },
    set: el => {
      const id = el.dataset.id, i = Number(el.dataset.i), ex = exercisesFor(UI.date).find(e => e.id === id);
      if (!ex) return;
      const r = dayW(UI.date); r.sets = r.sets || {}; r.checks = r.checks || {};
      const arr = (r.sets[id] = (r.sets[id] || []).slice());
      arr[i] = !arr[i];
      const done = [...Array(ex.nSets)].filter((_, j) => arr[j]).length;
      const wasDone = !!r.checks[`ex:${id}`];
      r.checks[`ex:${id}`] = done >= ex.nSets;
      save();
      const workoutDone = exercisesFor(UI.date).every(e => r.checks[`ex:${e.id}`]);
      if (arr[i] && ex.restSec && !workoutDone) timerStart(ex.restSec);
      if (done >= ex.nSets && !wasDone) {
        UI.openEx = nextOpenAfter(id);
        render();
        if (workoutDone) { toast('Treino completo. Boa!'); announce('Treino completo'); } else { toast(`${ex.name}: feito`); scrollToEx(UI.openEx); }
      } else render();
    },
    'timer-toggle': () => timerToggle(),
    'timer-reset': () => { T.running = false; T.done = false; T.left = T.dur; renderDock(); },
    'timer-preset': () => { const i = PRESETS.indexOf(T.dur); T.dur = PRESETS[(i + 1) % PRESETS.length]; if (!T.running) { T.left = T.dur; T.done = false; } renderDock(); },
    'open-swap': el => openSheet('swap', { meal: el.dataset.meal }),
    swap: el => {
      const t = dayType(UI.date), r = dayW(UI.date); r.subs = r.subs || {};
      const key = `${t}:${UI.sheet.meal}`;
      if (el.dataset.opt) r.subs[key] = el.dataset.opt; else delete r.subs[key];
      save(); closeSheet(); toast(el.dataset.opt ? 'Refeição trocada' : 'Voltou para a original');
    },
    mode: el => { const r = dayW(UI.date); r.mode = el.dataset.mode; save(); render(); },
    'set-type': el => { const r = dayW(UI.date); if (el.dataset.type) r.type = el.dataset.type; else delete r.type; save(); if (UI.sheet) closeSheet(); else render(); toast(el.dataset.type ? `Agora é Dia ${el.dataset.type}` : 'Voltou ao planejado'); },
    'free-level': el => {
      const r = dayW(UI.date), f = (r.free = { freeMeal: 0, portions: 0, mealType: '', alcohol: 0, doses: 0, drinkType: '', ...(r.free || {}) });
      const v = Number(el.dataset.v), kind = el.dataset.kind;
      f[kind] = v;
      if (kind === 'freeMeal') { if (v === 0) { f.portions = 0; f.mealType = ''; r.freeMeals = 0; } else if (!r.freeMeals) r.freeMeals = 1; }
      if (kind === 'alcohol' && v === 0) { f.doses = 0; f.drinkType = ''; }
      save(); render();
    },
    'free-count': el => { const r = dayW(UI.date); r.freeMeals = Math.max(0, freeCount(r) + Number(el.dataset.d)); save(); render(); },
    planb: el => { S.settings.planB = el.dataset.v === '1'; save(); render(); toast(S.settings.planB ? 'Plano B: 2 corridas, quinta sem impacto' : 'Plano A: 3 corridas'); },
    pain: el => { const r = dayW(UI.date); r.shin = { ...(r.shin || {}), [el.dataset.f]: Number(el.dataset.v) }; save(); render(); },
    'pain-clear': el => { const r = dayW(UI.date); r.shin = { ...(r.shin || {}) }; delete r.shin[el.dataset.f]; save(); render(); },
    'shin-flag': el => { const r = dayW(UI.date); r.shin = { ...(r.shin || {}) }; r.shin[el.dataset.f] = !r.shin[el.dataset.f]; save(); render(); },
    prehab: el => { const r = dayW(UI.date); r.prehab = { ...(r.prehab || {}) }; r.prehab[el.dataset.k] = !r.prehab[el.dataset.k]; save(); render(); },
    energy: el => { const r = dayW(UI.date); r.energy = { ...(r.energy || {}) }; r.energy[el.dataset.k] = !r.energy[el.dataset.k]; save(); render(); },
    'energy-save': () => { dayW(UI.date).energyAt = todayISO(); save(); closeSheet(); toast('Check-in registrado'); },
    deload: () => { const k = weekKey(evoWeek()); S.weeks[k] = { ...(S.weeks[k] || {}), deload: !(S.weeks[k] || {}).deload }; save(); render(); },
    'evo-week': el => { UI.evoWeek = Number(el.dataset.w); render(); },
    theme: el => { S.settings.theme = el.dataset.v; save(); applyTheme(); render(); },
    setting: el => { S.settings[el.dataset.k] = !S.settings[el.dataset.k]; save(); render(); },
    'run-start': el => startRun(el.dataset.date || UI.date),
    'run-pause': () => { if (!R) return; if (R.paused) { R.segEnd = Date.now() + R.remain; R.paused = false; unlockAudio(); } else { R.remain = Math.max(0, R.segEnd - Date.now()); R.paused = true; } renderRunner(); },
    'run-skip': () => { if (!R || R.done) return; if (R.paused) { R.paused = false; } R.segEnd = Date.now(); runTick(); },
    'run-end': () => {
      if (!R) return;
      if (!R.confirmEnd) { R.confirmEnd = true; renderRunner(); setTimeout(() => { if (R && R.confirmEnd) { R.confirmEnd = false; renderRunner(); } }, 3000); return; }
      closeRun(); toast('Corrida guiada encerrada');
    },
    'run-close': () => { if (R && !R.done && !R.confirmEnd) { ACTIONS['run-end'](); return; } closeRun(); },
    confirm: el => openSheet('confirm', { what: el.dataset.what }),
    'do-confirm': el => {
      const what = el.dataset.what;
      if (what === 'reset-day') { const r = dayW(UI.date); r.checks = {}; r.sets = {}; save(); UI.openEx = null; toast('Checks do dia desmarcados'); }
      if (what === 'wipe') { const keep = { ...S.settings }; S = freshState(); S.settings = keep; S.plan = null; writeNow(); UI.date = todayISO(); toast('Registros apagados'); }
      if (what === 'cycle-reset') { S.plan = null; save(); toast('Ciclo original de volta'); }
      if (what === 'water-reset') { dayW(UI.date).water = []; save(); }
      closeSheet();
    },
    'backup-copy': async () => { const ok = await copyText(JSON.stringify(S)); if (ok) toast('Backup copiado. Guarde numa nota.'); else openSheet('backup'); },
    'backup-file': () => {
      try {
        const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `lupa-backup-${todayISO()}.json`;
        document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      } catch (e) { openSheet('backup'); }
    },
    restore: () => {
      const o = parsePasted(UI.draft.restore);
      if (!o || typeof o !== 'object' || !o.days || !o.settings) { UI.restoreError = 'Esse texto não parece um backup da Lupa. Copie de novo em Ajustes > Copiar backup.'; renderSheet(); return; }
      S = normalize(o); writeNow(); UI.draft.restore = ''; applyTheme(); UI.sheet = null; render(); toast('Backup restaurado');
    },
    'cycle-prompt': async () => { const ok = await copyText(cyclePrompt()); toast(ok ? 'Pedido copiado. Cole no Claude com a planilha nova.' : 'Não deu para copiar aqui. Tente pelo navegador do celular.'); },
    'cycle-load': () => {
      const o = parsePasted(UI.draft.cycle), err = validatePlan(o);
      if (err) { UI.cycleError = err; renderSheet(); return; }
      const base = DEFAULT_PLAN;
      const plan = { ...o };
      plan.id = plan.id || `ciclo-${plan.start}`;
      plan.name = plan.name || `Ciclo que começa em ${shortDate(plan.start)}`;
      plan.weeks = plan.weeks || plan.runs.length;
      ['options', 'recipes', 'prehab', 'energySignals', 'runDays'].forEach(k => { if (!Array.isArray(plan[k])) plan[k] = base[k]; });
      ['plateBase', 'runTime', 'reference'].forEach(k => { if (typeof plan[k] !== 'string') plan[k] = base[k]; });
      plan.tips = { ...base.tips, ...(plan.tips || {}) };
      plan.noImpact = plan.noImpact || base.noImpact;
      S.plan = plan; UI.draft.cycle = ''; UI.date = todayISO(); save();
      UI.sheet = null; render(); toast('Ciclo novo carregado');
    }
  };

  /* campos de texto: grava ao digitar, redesenha ao sair do campo */
  function setField(el) {
    const f = el.dataset.field, v = el.value, s = el.dataset.date || UI.date;
    if (f === 'note') { dayW(s).note = v; }
    else if (f === 'weight') { dayW(s).weight = v.replace(',', '.').trim(); }
    else if (f === 'load' || f === 'reps') { const k = loadKey(weekOf(UI.date), keyOf(UI.date), el.dataset.id); S.loads[k] = { ...(S.loads[k] || {}), [f]: v.replace(',', '.').trim() }; }
    else if (f.startsWith('week.')) { const k = weekKey(evoWeek()); S.weeks[k] = { ...(S.weeks[k] || {}), [f.slice(5)]: v.replace(',', '.').trim() }; }
    else if (f.startsWith('shin.')) { const r = dayW(s); r.shin = { ...(r.shin || {}), [f.slice(5)]: v }; }
    else if (f === 'mealTime') { const r = dayW(s); r.mealTimes = { ...(r.mealTimes || {}), [el.dataset.meal]: v }; }
    else if (f.startsWith('free.')) { const r = dayW(s); const k = f.slice(5); r.free = { freeMeal: 0, portions: 0, mealType: '', alcohol: 0, doses: 0, drinkType: '', ...(r.free || {}), [k]: ['portions', 'doses'].includes(k) ? Math.max(0, Number(v) || 0) : v }; }
    else if (f === 'set.name') { S.settings.name = v.trim(); }
    else if (f === 'set.waterGoal') { S.settings.waterGoal = Math.max(0, Math.round(Number(v) || 0)); }
    else if (f.startsWith('draft.')) { UI.draft[f.slice(6)] = v; return; }
    save();
  }

  /* ---------- eventos ---------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const fn = ACTIONS[el.dataset.act];
    if (fn) { e.preventDefault(); fn(el, e); }
  });
  document.addEventListener('input', e => { if (e.target.dataset && e.target.dataset.field) setField(e.target); });
  document.addEventListener('change', e => {
    const el = e.target;
    if (!el.dataset || !el.dataset.field) return;
    setField(el);
    if (!('norender' in el.dataset)) render();
    else if (el.dataset.field === 'set.name') { $('#band').innerHTML = `<div class="wrap">${BANDS[UI.tab]()}</div>`; }
  });
  document.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.disc) UI.disc[d.dataset.disc] = d.open; }, true);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (UI.sheet) { closeSheet(); return; }
    if (R && R.done) closeRun();
  });
  window.addEventListener('hashchange', () => { const t = location.hash.slice(1); if (VIEWS[t] && t !== UI.tab) setTab(t); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    if (R && !R.done) keepAwake(true);
    const t = todayISO();
    if (UI.lastToday && UI.lastToday !== t && UI.date === UI.lastToday) { UI.date = t; render(); }
    UI.lastToday = t;
    timerTick(); runTick();
  });

  setInterval(() => { timerTick(); runTick(); }, 250);
  setInterval(() => { if (S.settings.theme === 'schedule') applyTheme(); }, 60000);

  /* ---------- início ---------- */
  applyTheme();
  UI.lastToday = todayISO();
  const startTab = location.hash.slice(1);
  UI.tab = VIEWS[startTab] ? startTab : 'hoje';
  render();
  window.LUPA = { state: () => S, version: '1.0' };
})();
