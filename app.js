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
    { id: 'evolucao', label: 'Evolução', icon: 'trend' },
    { id: 'grupo', label: 'Grupo', icon: 'trophy' }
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
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>',
    ghost: '<path d="M9 10h.01"/><path d="M15 10h.01"/><path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/>',
    bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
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
    return { v: 1, settings: { name: '', waterGoal: 2000, theme: 'system', sound: true, vibrate: true, planB: false, shapeEvery: 30, installHidden: false }, plan: null, days: {}, weeks: {}, loads: {}, shape: { sessions: [] } };
  }
  function normalize(s) {
    const f = freshState();
    if (!s || typeof s !== 'object') return f;
    return { ...f, ...s, settings: { ...f.settings, ...(s.settings || {}) }, days: s.days || {}, weeks: s.weeks || {}, loads: s.loads || {}, shape: s.shape && Array.isArray(s.shape.sessions) ? s.shape : { sessions: [] } };
  }
  function readStore() {
    try { const raw = localStorage.getItem(STORE_KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  let S = normalize(readStore());
  const hadStore = (() => { try { return !!localStorage.getItem(STORE_KEY); } catch (e) { return false; } })();
  let saveTimer = 0;
  function writeNow() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* sem armazenamento: o app segue funcionando nesta visita */ } }
  function save() { S.savedAt = Date.now(); clearTimeout(saveTimer); saveTimer = setTimeout(writeNow, 120); cloudSchedule(); }
  window.addEventListener('pagehide', writeNow);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { writeNow(); cloudPush(true); } });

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

  /* acréscimos rápidos numa refeição (ex.: guacamole no pão com ovo). Porções caseiras, valores aproximados. */
  const EXTRAS = [
    { id: 'guaca', label: 'Guacamole', porcao: '2 colheres', kcal: 50, p: 1, c: 3, g: 4 },
    { id: 'queijo', label: 'Queijo', porcao: '1 fatia', kcal: 60, p: 5, c: 1, g: 5 },
    { id: 'ovo', label: 'Ovo', porcao: '1 unidade', kcal: 70, p: 6, c: 0, g: 5 },
    { id: 'azeite', label: 'Azeite', porcao: '1 colher de sopa', kcal: 70, p: 0, c: 0, g: 8 },
    { id: 'amendoim', label: 'Pasta de amendoim', porcao: '1 colher', kcal: 90, p: 4, c: 3, g: 8 },
    { id: 'mel', label: 'Mel', porcao: '1 colher de chá', kcal: 20, p: 0, c: 5, g: 0 }
  ];
  const extraKey = (t, id) => `${t}:${id}`;
  const extrasOf = (s, t, id) => ((day(s).extras || {})[extraKey(t, id)] || []).map(x => EXTRAS.find(e => e.id === x)).filter(Boolean);
  function withExtras(s, t, m) {
    const ex = extrasOf(s, t, m.id);
    if (!ex.length) return m;
    return ex.reduce((a, e) => ({ ...a, kcal: a.kcal + e.kcal, p: a.p + e.p, c: a.c + e.c, g: a.g + e.g }), { ...m, extras: ex });
  }

  function dayStats(s) {
    const r = day(s), checks = r.checks || {};
    const ex = exercisesFor(s), run = runFor(s), type = dayType(s), meals = mealsFor(s);
    const exDone = ex.filter(e => checks[`ex:${e.id}`]).length;
    const runCounts = !!run && run.kind !== 'pause';
    const runDone = !!checks.run;
    const tItems = ex.length + (runCounts ? 1 : 0);
    const tDone = exDone + (runCounts && runDone ? 1 : 0);
    const eaten = meals.filter(m => checks[mealKey(type, m.id)]).map(m => withExtras(s, type, m));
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
        <button class="iconbtn bellbtn" data-act="open" data-sheet="notices" aria-label="Avisos: ${notices().length}">${ic('bell')}${notices().length ? `<span class="nbadge">${notices().length}</span>` : ''}</button>
        <button class="iconbtn" data-act="open" data-sheet="settings" aria-label="Ajustes">${ic('sliders')}</button>
      </div>
      <div class="minis">
        <button class="mini" data-act="open" data-sheet="points" aria-label="${weekPoints(todayISO())} pontos na semana. Sequência de ${st} ${st === 1 ? 'dia' : 'dias'}. Toque para ver como pontuar"><span class="k">${ic('trophy', 'xs')} Pontos · ${st} ${st === 1 ? 'dia seguido' : 'dias seguidos'}</span><span class="v">${weekPoints(todayISO())} <small>na semana</small></span><span class="wkdots" aria-hidden="true">${[...Array(7)].map((_, i) => `<i class="${anyCheck(addDays(mondayOf(todayISO()), i)) ? 'on' : ''}"></i>`).join('')}</span></button>
        <button class="mini" data-act="water" data-ml="250" aria-label="Água: ${fmt(water)} de ${fmt(goal)} ml. Toque para somar 250 ml"><span class="k">${ic('drop', 'xs')} Água · toque +250</span><span class="v">${fmt(water)} <small>/ ${fmt(goal)} ml</small></span><span class="track"><i style="width:${pct(water, goal)}%"></i></span></button>
      </div>`;
  }
  function viewHoje() {
    const s = UI.date, st = dayStats(s), pd = planDay(s), ty = P().dayTypes[st.type], isToday = s === todayISO();
    const parts = [weekStrip(), cycleBanner(s), installCard()];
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
    if (isToday) parts.push(shapeDueCard());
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
    if (st.exDone) parts.push(`<button class="btn ${st.exDone === st.ex.length ? 'primary' : ''} block" data-act="card-open" data-kind="treino" data-date="${s}">${ic('share', 'sm')} Compartilhar treino no Instagram</button>`);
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
    const ex = extrasOf(s, t, m.id), open = UI.extraOpen === m.id;
    m = withExtras(s, t, m);
    return `<article class="card meal ${done ? 'done' : ''}">
      <div class="body">
        <div class="between"><span class="when">${esc(m.time)}${tm ? ` · ${esc(tm)}` : ''}</span><span class="kcal">${fmt(m.kcal)} kcal</span></div>
        <p class="title">${esc(m.name)}</p>
        <p class="foods">${esc(m.foods)}</p>
        <div class="actions"><span class="macros"><span class="mac p">P ${m.p} g</span><span class="mac c">C ${m.c} g</span><span class="mac g">G ${m.g} g</span></span><button class="linkbtn" data-act="open" data-sheet="swap" data-meal="${m.id}">${ic('swap', 'xs')} Trocar</button><button class="linkbtn" data-act="extra-open" data-meal="${m.id}" aria-expanded="${open}">${ic('plus', 'xs')} Extra</button>${m.subbed ? '<span class="swapped">trocada</span>' : ''}</div>
        ${ex.length ? `<div class="extras">${ex.map((e, i) => `<button class="xpill" data-act="extra-del" data-meal="${m.id}" data-i="${i}" aria-label="Tirar ${esc(e.label.toLowerCase())}">+ ${esc(e.label.toLowerCase())} <small>${e.kcal} kcal</small>${ic('x', 'xs')}</button>`).join('')}</div>` : ''}
        ${open ? `<div class="xpick" role="group" aria-label="Acrescentar na refeição">${EXTRAS.map(e => `<button data-act="extra-add" data-meal="${m.id}" data-x="${e.id}"><b>${esc(e.label)}</b><small>${esc(e.porcao)} · ${e.kcal} kcal</small></button>`).join('')}<p class="tiny muted">Valores aproximados de uma porção caseira. Para pôr mais uma porção, toque em Extra de novo.</p></div>` : ''}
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
    parts.push(`<article class="card stack" aria-label="Atualizar a dieta"><div class="rowx"><span class="icotile wine">${ic('camera')}</span><div class="grow"><h3>Dieta nova?</h3><p class="small muted">Mande a foto ou a planilha da dieta pro Claude e cole a resposta aqui. O cardápio troca sozinho.</p></div></div><button class="btn" data-act="open" data-sheet="diet">${ic('upload', 'sm')} Atualizar a dieta</button>${S.dietBackup ? `<button class="linkbtn" data-act="diet-undo">${ic('undo', 'xs')} Voltar para a dieta anterior</button>` : ''}</article>`);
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
      ${st.runDone ? `<button class="btn block" data-act="card-open" data-kind="corrida" data-date="${s}">${ic('share', 'sm')} Compartilhar corrida</button>` : ''}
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
        ? `<button class="btn main block" data-act="card-open" data-kind="corrida" data-date="${R.date}">${ic('share', 'sm')} Compartilhar no Instagram</button><button class="btn block" data-act="run-close">Fechar</button>`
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
    const parts = [shapeBlock(), pointsCard(w)];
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

  /* ---------- PONTOS: cada coisa finalizada soma ---------- */
  const POINTS = { workout: 10, run: 10, noimpact: 5, diet: 5, water: 2, shape: 20 };
  const POINT_RULES = [
    ['Treino finalizado (todos os exercícios do dia)', POINTS.workout],
    ['Corrida feita', POINTS.run],
    ['Atividade sem impacto (plano B)', POINTS.noimpact],
    ['Dieta do dia completa', POINTS.diet],
    ['Água na meta', POINTS.water],
    ['Check shape do mês (as 3 fotos)', POINTS.shape]
  ];
  function dayPoints(s) {
    const st = dayStats(s), items = [];
    if (st.ex.length && st.exDone === st.ex.length) items.push(['Treino finalizado', POINTS.workout]);
    if (st.run && st.runDone && st.run.kind !== 'pause') items.push(st.run.kind === 'noimpact' ? ['Atividade sem impacto', POINTS.noimpact] : ['Corrida feita', POINTS.run]);
    if (st.meals.length && st.mDone === st.meals.length) items.push(['Dieta completa', POINTS.diet]);
    if (S.settings.waterGoal > 0 && waterTotal(s) >= S.settings.waterGoal) items.push(['Água na meta', POINTS.water]);
    const sess = shapeData().sessions.find(x => x.date === s);
    if (sess && POSES.every(p => sess.photos && sess.photos[p.id])) items.push(['Check shape', POINTS.shape]);
    return { total: items.reduce((a, x) => a + x[1], 0), items };
  }
  const weekPoints = s => [...Array(7)].map((_, i) => addDays(mondayOf(s), i)).reduce((a, d) => a + dayPoints(d).total, 0);
  function pointsSnapshot() { const p = dayPoints(UI.date); return { s: S, date: UI.date, total: p.total, labels: p.items.map(x => x[0]) }; }
  function celebrate(before) {
    if (!before || before.date !== UI.date || before.s !== S) return;
    const now = dayPoints(UI.date);
    if (now.total <= before.total) return;
    const fresh = now.items.filter(x => !before.labels.includes(x[0])).map(x => x[0].toLowerCase());
    toast(`+${now.total - before.total} pontos · ${fresh.join(' e ') || 'boa!'}`);
    buzz([60, 40, 60]);
    announce(`Mais ${now.total - before.total} pontos`);
  }

  /* ---------- CHECK SHAPE: fotos de antes e depois ---------- */
  const POSES = [
    { id: 'frente', label: 'Frente', tip: 'De frente para a câmera, braços soltos ao lado do corpo.' },
    { id: 'lado', label: 'Lado', tip: 'De perfil, com o lado direito virado para a câmera e os braços soltos.' },
    { id: 'costas', label: 'Costas', tip: 'De costas para a câmera, braços soltos ao lado do corpo.' }
  ];
  const SHAPE_TIPS = ['Mesmo lugar e mesma luz todo mês.', 'De manhã, antes de comer.', 'Roupa de treino justa.', 'Celular na altura do umbigo, a uns 2 metros, com o corpo inteiro na tela.'];
  function shapeData() { if (!S.shape || !Array.isArray(S.shape.sessions)) S.shape = { sessions: [] }; return S.shape; }
  const shapeSessions = () => shapeData().sessions.filter(s => s && s.photos && Object.keys(s.photos).length).sort((a, b) => a.date.localeCompare(b.date));
  const shapeToday = () => shapeData().sessions.find(s => s.date === todayISO());
  const sendLabel = () => 'Salvar ou compartilhar';
  const privacyNote = () => (window.LupaNuvem && shapeData().consent ? 'Suas fotos do check shape ficam salvas no servidor da LUPA, para você não perder nada. Você e o seu treinador têm acesso a elas.' : window.LupaNuvem && shapeData().consent === false ? 'As fotos ficam só neste celular. Para salvar no servidor, ligue em Ajustes.' : 'As fotos ficam guardadas só neste celular e não vão para nenhum servidor. Para ter uma cópia na galeria, toque em Salvar ou compartilhar.');
  const shapeEvery = () => Number(S.settings.shapeEvery) || 30;
  function shapeStatus() {
    const ss = shapeSessions(), every = shapeEvery();
    if (!ss.length) return { first: true, due: true, every };
    const last = ss[ss.length - 1].date, days = diffDays(last, todayISO());
    return { first: false, due: days >= every, days, every, last, next: addDays(last, every), left: Math.max(0, every - days) };
  }
  const prevPhotoFor = (pose, before) => { const ss = shapeSessions().filter(s => s.date < before && s.photos[pose]); return ss.length ? ss[ss.length - 1].photos[pose] : null; };
  function weightNear(date) {
    for (let k = 0; k <= 3; k++) for (const d of [addDays(date, -k), addDays(date, k)]) { const v = num(day(d).weight); if (v > 0) return v; }
    return null;
  }
  const cmpState = () => (UI.cmp = UI.cmp || { pose: 'frente', mode: 'slide', pos: 50, a: '', b: '' });

  /* fotos no IndexedDB (localStorage é pequeno demais para imagem) */
  const PHOTO_URLS = new Map();
  let idbP = null;
  function idb() {
    if (!idbP) idbP = new Promise((res, rej) => {
      try {
        const r = indexedDB.open('lupa-fotos', 1);
        r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains('fotos')) r.result.createObjectStore('fotos', { keyPath: 'id' }); };
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      } catch (e) { rej(e); }
    });
    return idbP;
  }
  async function idbDo(mode, fn) {
    const db = await idb();
    return new Promise((res, rej) => {
      const t = db.transaction('fotos', mode), req = fn(t.objectStore('fotos'));
      t.oncomplete = () => res(req ? req.result : undefined);
      t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
    });
  }
  const photoPut = rec => idbDo('readwrite', st => st.put(rec));
  const photoGet = id => idbDo('readonly', st => st.get(id));
  const photoDel = id => idbDo('readwrite', st => st.delete(id));
  async function photoURL(id) {
    if (!id) return '';
    if (PHOTO_URLS.has(id)) return PHOTO_URLS.get(id);
    let blob = null;
    try { const rec = await photoGet(id); blob = rec && rec.blob; } catch (e) { blob = null; }
    if (!blob) blob = await cloudPhoto(id);
    if (!blob) return '';
    const u = URL.createObjectURL(blob); PHOTO_URLS.set(id, u); return u;
  }
  function hydratePhotos(root = document) {
    root.querySelectorAll('img[data-photo]').forEach(async img => {
      const id = img.dataset.photo;
      if (!id || img.dataset.done === id) return;
      const u = await photoURL(id);
      if (!img.isConnected) return;
      if (u) { img.src = u; img.dataset.done = id; } else { img.classList.add('missing'); img.alt = 'Foto não está neste aparelho'; }
    });
  }
  async function wipePhotos() {
    try { const db = await idbP; if (db) db.close(); } catch (e) { /* ok */ }
    idbP = null;
    try { indexedDB.deleteDatabase('lupa-fotos'); } catch (e) { /* ok */ }
    PHOTO_URLS.forEach(u => URL.revokeObjectURL(u)); PHOTO_URLS.clear();
  }

  /* imagem: corta, reduz e vira JPEG */
  function imgFromBlob(blob) { return new Promise((res, rej) => { const u = URL.createObjectURL(blob), img = new Image(); img.onload = () => res({ img, u }); img.onerror = () => { URL.revokeObjectURL(u); rej(new Error('imagem')); }; img.src = u; }); }
  function imgFromURL(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
  const toJpeg = (c, q = 0.86) => new Promise(res => c.toBlob(b => res(b), 'image/jpeg', q));
  async function fitImage(src, sw, sh, crop34) {
    let sx = 0, sy = 0, w = sw, h = sh;
    if (crop34) { if (w / h > 0.75) { const nw = h * 0.75; sx = (w - nw) / 2; w = nw; } else { const nh = w / 0.75; sy = (h - nh) / 2; h = nh; } }
    const k = Math.min(1, 1280 / Math.max(w, h));
    const c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
    c.getContext('2d').drawImage(src, sx, sy, w, h, 0, 0, c.width, c.height);
    return { blob: await toJpeg(c), w: c.width, h: c.height };
  }
  function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

  /* a imagem que vai para o WhatsApp: antes e depois de cada pose */
  async function buildCollage(a, b) {
    const poses = POSES.filter(p => a.photos[p.id] && (!b || b.photos[p.id]));
    if (!poses.length) throw new Error('sem fotos');
    const pairs = !!b, W = 1080, pad = 40, gap = 20, head = 176, foot = 110;
    const cols = pairs ? 2 : poses.length, rows = pairs ? poses.length : 1;
    const cw = Math.floor((W - pad * 2 - (cols - 1) * gap) / cols), ch = Math.round(cw * 4 / 3);
    const H = head + rows * (ch + 60) + foot;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#45131b'); bg.addColorStop(1, '#14070a');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    try { await document.fonts.ready; } catch (e) { /* ok */ }
    try { const lg = await imgFromURL(MASCOT); g.save(); roundRect(g, W - pad - 92, 42, 92, 92, 24); g.clip(); g.drawImage(lg, W - pad - 92, 42, 92, 92); g.restore(); } catch (e) { /* sem logo */ }
    g.fillStyle = '#fbeef0'; g.font = '700 58px "Space Grotesk", system-ui, sans-serif'; g.fillText('Check shape', pad, 94);
    g.fillStyle = '#e2c6c9'; g.font = '500 30px "DM Sans", system-ui, sans-serif';
    const who = S.settings.name ? `${S.settings.name} · ` : '';
    g.fillText(pairs ? `${who}antes ${shortDate(a.date)} e depois ${shortDate(b.date)}` : `${who}${fullDate(a.date)}`, pad, 140);
    const cells = [];
    let y = head;
    if (pairs) poses.forEach(p => { cells.push([p, a, 0, y, 'Antes']); cells.push([p, b, 1, y, 'Depois']); y += ch + 60; });
    else poses.forEach((p, i) => cells.push([p, a, i, y, '']));
    for (const [p, sess, col, yy, tag] of cells) {
      const x = pad + col * (cw + gap);
      g.fillStyle = '#0b0405'; roundRect(g, x, yy, cw, ch, 26); g.fill();
      const rec = await photoGet(sess.photos[p.id]).catch(() => null);
      if (rec && rec.blob) {
        const { img, u } = await imgFromBlob(rec.blob);
        const k = Math.min(cw / img.naturalWidth, ch / img.naturalHeight), dw = img.naturalWidth * k, dh = img.naturalHeight * k;
        g.save(); roundRect(g, x, yy, cw, ch, 26); g.clip(); g.drawImage(img, x + (cw - dw) / 2, yy + (ch - dh) / 2, dw, dh); g.restore();
        URL.revokeObjectURL(u);
      }
      g.fillStyle = '#fbeef0'; g.font = '600 28px "DM Sans", system-ui, sans-serif';
      g.fillText(tag ? `${tag} · ${shortDate(sess.date)} · ${p.label}` : p.label, x + 4, yy + ch + 42);
    }
    const facts = [];
    if (pairs) { facts.push(`${diffDays(a.date, b.date)} dias entre as fotos`); const wa = weightNear(a.date), wb = weightNear(b.date); if (wa && wb) facts.push(`peso ${fmt1(wa)} → ${fmt1(wb)} kg`); }
    g.fillStyle = '#e2c6c9'; g.font = '500 30px "DM Sans", system-ui, sans-serif';
    g.fillText(facts.join(' · ') || 'LUPA · treino, corrida e dieta', pad, H - 52);
    return toJpeg(c, 0.88);
  }
  function sharePair() {
    const ss = shapeSessions();
    if (!ss.length) return [null, null];
    if (ss.length === 1) return [ss[0], null];
    const C = cmpState(), a = ss.find(s => s.date === C.a) || ss[0], b = ss.find(s => s.date === C.b) || ss[ss.length - 1];
    return a.date === b.date ? [a, null] : [a, b];
  }
  const collageKey = (a, b) => [a && a.date, a && JSON.stringify(a.photos), b && b.date, b && JSON.stringify(b.photos), S.settings.name].join('|');
  let collageJob = '';
  function prepareCollageSoon(a, b) {
    if (!a) return;
    const key = collageKey(a, b);
    if ((UI.collage && UI.collage.key === key) || collageJob === key) return;
    collageJob = key;
    setTimeout(() => buildCollage(a, b).then(blob => { if (collageJob === key) { UI.collage = { key, blob }; collageJob = ''; } }).catch(() => { collageJob = ''; }), 250);
  }
  async function shareShape() {
    const [a, b] = sharePair();
    if (!a) return;
    const key = collageKey(a, b);
    let blob = UI.collage && UI.collage.key === key ? UI.collage.blob : null;
    if (!blob) { toast('Montando a imagem...'); try { blob = await buildCollage(a, b); UI.collage = { key, blob }; } catch (e) { toast('Não deu para montar a imagem.'); return; } }
    const file = new File([blob], `check-shape-${(b || a).date}.jpg`, { type: 'image/jpeg' });
    const text = b ? `Check shape: antes ${shortDate(a.date)} e depois ${shortDate(b.date)}` : `Check shape de ${shortDate(a.date)}`;
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    if (UI.shareUrl) URL.revokeObjectURL(UI.shareUrl);
    UI.shareUrl = URL.createObjectURL(blob); UI.shareName = file.name;
    openSheet('shareimg');
  }
  /* ---------- CARTÃO PARA O INSTAGRAM (igual ao do Strava): treino ou corrida em PNG ---------- */
  /* modelos: os 3 que a Paula marcou no Strava (borda, lista, coluna), a linha de números e o cartão com fundo */
  const CARD_MODELS = [
    { id: 'borda', label: 'Borda', hint: 'Os dados correm pela borda e o meio da foto fica livre.' },
    { id: 'lista', label: 'Lista', hint: 'Lista pequena no canto, com pontilhado.' },
    { id: 'coluna', label: 'Coluna', hint: 'Um dado embaixo do outro, no meio.' },
    { id: 'linha', label: 'Linha', hint: 'Os números lado a lado.' },
    { id: 'cartao', label: 'Cartão', hint: 'Com fundo, pronto para o feed ou o story.' }
  ];
  const CARD_CORES = [{ id: 'branco', label: 'Branco' }, { id: 'vinho', label: 'Vinho' }];
  const LOBO = 'lobo.png';
  const paceNum = p => { const m = String(p || '').match(/\d:\d{2}\s*[–-]\s*\d:\d{2}\s*\/km|\d:\d{2}\s*\/km/); return m ? m[0].replace(/\s+/g, '') : ''; };
  function cardData(kind, s) {
    const d = parseISO(s), quando = `${d.getDate()} de ${MONTHS[d.getMonth()]}`;
    if (kind === 'corrida') {
      const r = runFor(s); if (!r) return null;
      const segs = runSegments(r);
      const corre = segs ? segs.filter(x => x.type !== 'walk').reduce((a, x) => a + x.sec, 0) : 0;
      const pace = paceNum(r.pace);
      if (r.kind === 'noimpact') return { kind, eyebrow: `Corrida · ${quando}`, title: r.session, stats: [['sem impacto', 'atividade']], rows: [['Atividade', 'sem impacto']], segs: null };
      const stats = [[`${r.total}`, 'minutos'], [`${fmt1(r.km)}`, 'km estimados']];
      if (pace) stats.push([pace.replace('/km', ''), 'ritmo /km']); else if (corre) stats.push([`${Math.round(corre / 60)}`, 'min correndo']);
      const rows = [['Tempo', `${r.total} min`], ['Distância', `${fmt1(r.km)} km (est.)`]];
      if (pace) rows.push(['Ritmo', pace.replace('/km', ' /km')]);
      if (corre) rows.push(['Correndo', `${Math.round(corre / 60)} min`]);
      return { kind, eyebrow: `Corrida · ${quando}`, title: r.session, stats, rows, segs };
    }
    const st = dayStats(s); if (!st.exDone) return null;
    const w = weekOf(s), k = keyOf(s), feitos = st.ex.filter(e => (day(s).checks || {})[`ex:${e.id}`]);
    let series = 0, volume = 0;
    const list = feitos.map(e => {
      const c = S.loads[loadKey(w, k, e.id)] || {}, load = num(c.load), reps = num(c.reps), n = e.nSets || 0;
      series += n;
      if (load > 0 && reps > 0 && n) volume += load * reps * n;
      return [e.name, `${e.sets ? `${e.sets}×${e.reps}` : e.reps}${load > 0 ? ` · ${fmt1(load)} kg` : ''}`];
    });
    const ex = `${st.exDone}${st.exDone < st.ex.length ? `/${st.ex.length}` : ''}`;
    const vol = volume >= 1000 ? `${fmt1(volume / 1000)} t` : `${fmt(Math.round(volume))} kg`;
    const stats = [[ex, 'exercícios'], [`${series}`, 'séries']];
    const rows = [['Exercícios', ex], ['Séries', `${series}`]];
    if (volume > 0) { stats.push([volume >= 1000 ? `${fmt1(volume / 1000)} t` : fmt(Math.round(volume)), volume >= 1000 ? 'levantadas' : 'kg levantados']); rows.push(['Volume', vol]); }
    else if (st.exDone === st.ex.length) { stats.push([`+${POINTS.workout}`, 'pontos']); rows.push(['Pontos', `+${POINTS.workout}`]); }
    return { kind, eyebrow: `Treino · ${quando}`, title: stripEmoji(planDay(s).focus) || 'Treino', stats, rows, list };
  }
  /* escreve o texto encolhendo a fonte até caber na largura */
  function fitText(g, text, x, y, maxW, size, weight, family) {
    let f = size;
    do { g.font = `${weight} ${f}px ${family}`; f -= 2; } while (g.measureText(text).width > maxW && f > 16);
    g.fillText(text, x, y);
  }
  let loboImg = null;
  async function lobo() { if (!loboImg) loboImg = imgFromURL(LOBO).catch(() => imgFromURL(MASCOT)); return loboImg; }
  async function buildCard(data, model, cor) {
    const DISP = '"Space Grotesk", system-ui, sans-serif', BODY = '"DM Sans", system-ui, sans-serif';
    try { await Promise.all(['700 80px "Space Grotesk"', '500 30px "DM Sans"', '700 30px "DM Sans"'].map(f => document.fonts.load(f))); } catch (e) { /* segue com a fonte do sistema */ }
    const solid = model === 'cartao', W = 1080;
    if (solid) cor = 'branco';
    const list = solid && data.list ? data.list.slice(0, 7) : [];
    const H = solid ? 1350 : model === 'linha' ? (data.segs ? 640 : 580) : 1920;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    const ink = cor === 'vinho' ? '#5c1620' : '#ffffff', soft = cor === 'vinho' ? 'rgba(92,22,32,.72)' : 'rgba(255,255,255,.8)';
    const wolf = await lobo().catch(() => null);
    /* sombra leve no branco para ler em cima de qualquer foto */
    const shadow = on => { if (cor === 'branco' && !solid && on) { g.shadowColor = 'rgba(0,0,0,.32)'; g.shadowBlur = 14; g.shadowOffsetY = 1; } else { g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0; } };
    const drawWolf = (x, y, h) => { if (!wolf) return 0; const w = h * wolf.naturalWidth / wolf.naturalHeight; g.drawImage(wolf, x, y, w, h); return w; };
    /* marca: lobinho e LUPA */
    const marca = (x, y, h, size, align = 'left') => {
      g.font = `700 ${size}px ${DISP}`;
      const tw = g.measureText('LUPA').width, ww = wolf ? h * wolf.naturalWidth / wolf.naturalHeight : 0, gap = h * .22;
      const x0 = align === 'center' ? x - (ww + gap + tw) / 2 : x;
      drawWolf(x0, y, h);
      g.textAlign = 'left'; g.fillStyle = ink; g.fillText('LUPA', x0 + ww + gap, y + h / 2 + size * .36);
    };
    const eyebrow = data.eyebrow.toUpperCase().split('').join(String.fromCharCode(8202));
    const segBar = (gg, x, y, bw, h) => {
      const total = data.segs.reduce((a, s) => a + s.sec, 0), gap = 5, free = bw - gap * (data.segs.length - 1);
      data.segs.forEach(sg => {
        const w = Math.max(4, free * sg.sec / total);
        gg.fillStyle = sg.type === 'walk' ? (cor === 'vinho' ? 'rgba(92,22,32,.3)' : 'rgba(255,255,255,.42)') : sg.type === 'mod' ? '#f2c94c' : ink;
        roundRect(gg, x, y, w, h, h / 2.5); gg.fill(); x += w + gap;
      });
    };
    const pad = 72;

    if (solid) {
      const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#5c1620'); bg.addColorStop(1, '#14070a');
      g.fillStyle = bg; g.fillRect(0, 0, W, H);
      const glow = g.createRadialGradient(W * .85, 120, 0, W * .85, 120, 700); glow.addColorStop(0, 'rgba(220,70,80,.35)'); glow.addColorStop(1, 'rgba(220,70,80,0)');
      g.fillStyle = glow; g.fillRect(0, 0, W, H);
      g.textAlign = 'left'; g.fillStyle = soft; g.font = `700 30px ${BODY}`; g.fillText(eyebrow, pad, 150);
      g.fillStyle = ink; fitText(g, data.title, pad, 226, W - pad * 2 - 140, 66, 700, DISP);
      drawWolf(W - pad - 112, 84, 112);
      /* corpo centralizado: números, blocos da corrida e lista */
      const body = (gg, y) => {
        const n = data.stats.length, colW = (W - pad * 2) / n;
        y += 92;
        data.stats.forEach(([v, l], i) => {
          const x = pad + i * colW;
          gg.textAlign = 'left'; gg.fillStyle = ink; fitText(gg, v, x, y, colW - 28, 92, 700, DISP);
          gg.fillStyle = soft; gg.font = `500 28px ${BODY}`; gg.fillText(l, x, y + 46);
        });
        y += 46;
        if (data.segs) {
          y += 60; segBar(gg, pad, y, W - pad * 2, 26); y += 26;
          y += 52; gg.font = `500 26px ${BODY}`; let lx = pad;
          [['rgba(255,255,255,.42)', 'caminhada'], ['#ffffff', 'corrida leve'], ...(data.segs.some(x => x.type === 'mod') ? [['#f2c94c', 'moderado']] : [])].forEach(([cc, t]) => {
            gg.fillStyle = cc; roundRect(gg, lx, y - 19, 20, 20, 6); gg.fill();
            gg.fillStyle = 'rgba(255,255,255,.72)'; gg.fillText(t, lx + 32, y); lx += 32 + gg.measureText(t).width + 36;
          });
        }
        if (list.length) {
          y += 100; gg.fillStyle = 'rgba(255,255,255,.14)'; gg.fillRect(pad, y - 56, W - pad * 2, 2);
          list.forEach(([nm, det], i) => {
            if (i) y += 60;
            gg.textAlign = 'left'; gg.fillStyle = '#ffffff'; fitText(gg, nm, pad, y, W - pad * 2 - 300, 32, 700, BODY);
            gg.textAlign = 'right'; gg.fillStyle = 'rgba(255,255,255,.72)'; gg.font = `500 29px ${BODY}`; gg.fillText(det, W - pad, y);
          });
          if (data.list.length > list.length) { y += 56; gg.textAlign = 'left'; gg.fillStyle = 'rgba(255,255,255,.55)'; gg.font = `500 26px ${BODY}`; gg.fillText(`e mais ${data.list.length - list.length}`, pad, y); }
        }
        return y;
      };
      /* mede numa tela de rascunho e desenha no meio */
      const fim = body(document.createElement('canvas').getContext('2d'), 0);
      const top = 300, base = H - 170;
      body(g, Math.max(top, top + (base - top - fim) / 2));
      g.textAlign = 'left'; g.fillStyle = '#ffffff'; g.font = `700 40px ${DISP}`; g.fillText('LUPA', pad, H - 78);
      g.fillStyle = 'rgba(255,255,255,.65)'; g.font = `500 27px ${BODY}`; g.fillText(S.settings.name ? `${S.settings.name} · treino, corrida e dieta` : 'treino, corrida e dieta', pad + 128, H - 80);
    } else if (model === 'linha') {
      shadow(true); g.textAlign = 'center';
      g.fillStyle = soft; g.font = `700 28px ${BODY}`; g.fillText(eyebrow, W / 2, 96);
      g.fillStyle = ink; fitText(g, data.title, W / 2, 166, W - pad * 2, 56, 700, DISP);
      const n = data.stats.length, colW = (W - pad * 2) / n;
      let y = 292;
      data.stats.forEach(([v, l], i) => {
        const x = pad + colW * i + colW / 2;
        g.textAlign = 'center'; g.fillStyle = ink; fitText(g, v, x, y, colW - 24, 76, 700, DISP);
        g.fillStyle = soft; g.font = `500 27px ${BODY}`; g.fillText(l, x, y + 44);
      });
      y += 44;
      if (data.segs) { y += 50; segBar(g, pad + 60, y, W - pad * 2 - 120, 18); y += 18; }
      marca(W / 2, H - 112, 64, 40, 'center');
    } else if (model === 'borda') {
      /* como o Strava: lobinho no alto e os dados escritos de lado, na borda direita */
      shadow(true);
      marca(pad, 96, 62, 38);
      g.textAlign = 'left'; g.fillStyle = soft; g.font = `600 26px ${BODY}`; g.fillText(`${data.title} · ${data.eyebrow.split(' · ')[1]}`, pad, 206);
      const rows = data.rows.slice(0, 4), x = W - 64, y0 = 1780, y1 = 240, step = (y0 - y1) / rows.length;
      rows.forEach(([l, v], i) => {
        g.save(); g.translate(x, y0 - i * step); g.rotate(-Math.PI / 2);
        g.textAlign = 'left'; g.fillStyle = soft; g.font = `500 24px ${BODY}`; g.fillText(l, 0, -50);
        g.fillStyle = ink; g.font = `700 38px ${DISP}`; g.fillText(v, 0, -8);
        g.restore();
      });
    } else if (model === 'lista') {
      /* lista pequena no canto de baixo, com pontilhado entre o nome e o valor */
      shadow(true);
      const rows = data.rows, lh = 50, bw = 600, x = pad;
      let y = H - 150 - rows.length * lh;
      marca(x, y - 196, 56, 34);
      g.textAlign = 'left'; g.fillStyle = ink; fitText(g, data.title, x, y - 82, bw, 36, 700, DISP);
      g.fillStyle = soft; g.font = `600 22px ${BODY}`; g.fillText(eyebrow, x, y - 36);
      rows.forEach(([l, v]) => {
        y += lh;
        g.font = `500 27px ${BODY}`; g.textAlign = 'left'; g.fillStyle = ink; g.fillText(l, x, y);
        const lw = g.measureText(l).width;
        g.textAlign = 'right'; g.font = `600 27px ${BODY}`; g.fillText(v, x + bw, y);
        const vw = g.measureText(v).width;
        g.fillStyle = soft; g.font = `500 27px ${BODY}`; g.textAlign = 'left';
        const dot = g.measureText('·').width + 3; let dx = x + lw + 12;
        while (dx < x + bw - vw - 12) { g.fillText('·', dx, y); dx += dot; }
      });
    } else {
      /* coluna: um dado embaixo do outro, no meio */
      shadow(true); g.textAlign = 'center';
      const rows = data.rows, blk = 124, total = 230 + rows.length * blk;
      let y = (H - total) / 2;
      marca(W / 2, y, 62, 38, 'center');
      g.textAlign = 'center';
      y += 128; g.fillStyle = soft; g.font = `600 24px ${BODY}`; g.fillText(eyebrow, W / 2, y);
      y += 44; g.fillStyle = ink; fitText(g, data.title, W / 2, y, W - pad * 4, 40, 700, DISP);
      rows.forEach(([l, v]) => {
        y += blk;
        g.textAlign = 'center'; g.fillStyle = soft; g.font = `500 25px ${BODY}`; g.fillText(l, W / 2, y - 46);
        g.fillStyle = ink; g.font = `700 46px ${DISP}`; g.fillText(v, W / 2, y + 6);
      });
    }
    shadow(false);
    return new Promise(res => c.toBlob(b => res(b), 'image/png'));
  }
  const cardKey = (m, cor) => (m === 'cartao' ? 'cartao' : `${m}-${cor}`);
  function cardOpen(kind, s) {
    const data = cardData(kind, s);
    if (!data) { toast(kind === 'corrida' ? 'Marque a corrida como feita primeiro.' : 'Marque pelo menos um exercício primeiro.'); return; }
    const model = CARD_MODELS.some(x => x.id === S.settings.cardModel) ? S.settings.cardModel : 'borda';
    const cor = CARD_CORES.some(x => x.id === S.settings.cardCor) ? S.settings.cardCor : 'branco';
    UI.card = { kind, date: s, model, cor, data, cache: {} };
    openSheet('card');
    cardRender();
  }
  function cardBlob(model, cor) {
    const C = UI.card; if (!C) return Promise.reject(new Error('sem cartão'));
    model = model || C.model; cor = cor || C.cor;
    const k = cardKey(model, cor);
    if (!C.cache[k]) C.cache[k] = buildCard(C.data, model, cor);
    return C.cache[k];
  }
  async function cardRender() {
    const C = UI.card; if (!C) return;
    const k = cardKey(C.model, C.cor), blob = await cardBlob().catch(() => null);
    if (!UI.card || cardKey(UI.card.model, UI.card.cor) !== k || !blob) return;
    if (C.url) URL.revokeObjectURL(C.url);
    C.url = URL.createObjectURL(blob);
    const im = $('#card-img'); if (im) im.src = C.url;
  }
  const cardName = () => `lupa-${UI.card.kind}-${UI.card.date}-${cardKey(UI.card.model, UI.card.cor)}.png`;
  async function cardCopy() {
    const C = UI.card; if (!C) return;
    try {
      if (!window.ClipboardItem || !navigator.clipboard || !navigator.clipboard.write) throw new Error('sem suporte');
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': cardBlob() })]);
      toast('Copiado. No story, toque em Aa e cole.');
    } catch (e) { toast('Não deu para copiar aqui. Use Compartilhar.'); }
  }
  async function cardShare() {
    const C = UI.card; if (!C) return;
    const blob = await cardBlob().catch(() => null);
    if (!blob) { toast('Não deu para montar a imagem.'); return; }
    const file = new File([blob], cardName(), { type: 'image/png' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = C.url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
  }
  function icsReminder() {
    const st = shapeStatus();
    let start = st.next || addDays(todayISO(), shapeEvery());
    if (Number(start.slice(8)) > 28) start = `${start.slice(0, 8)}28`;
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const url = `${location.href.split('#')[0]}#evolucao`;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LUPA//Check shape//PT-BR', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', `UID:lupa-check-shape-${Date.now()}@lupa`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${start.replace(/-/g, '')}`, 'RRULE:FREQ=MONTHLY', 'SUMMARY:Check shape da LUPA', `DESCRIPTION:Hora das fotos novas de frente\\, lado e costas. Abra a LUPA: ${url}`, `URL:${url}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Check shape da LUPA', 'TRIGGER:PT9H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'check-shape-lupa.ics';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    toast('Abra o arquivo e toque em Adicionar ao Calendário');
  }

  /* cartão de Hoje quando chega a hora das fotos */
  function shapeDueCard() {
    const st = shapeStatus();
    if (!st.due) return '';
    return `<article class="card shapecall" aria-label="Check shape">
      <div class="rowx"><span class="icotile wine">${ic('camera')}</span><div class="grow"><p class="eyebrow muted">Check shape${st.first ? '' : ' do mês'}</p><h3>${st.first ? 'Comece o seu antes e depois' : `Faz ${st.days} dias das últimas fotos`}</h3><p class="small muted">${st.first ? 'Três fotos: frente, lado e costas. Daqui a um mês o app pede as novas e mostra a comparação.' : 'Hora das fotos novas para comparar com o antes.'} Vale ${POINTS.shape} pontos.</p></div></div>
      <button class="btn primary block" data-act="shape-open">${ic('camera', 'sm')} Tirar as fotos agora</button>
    </article>`;
  }

  /* bloco da aba Evolução: comparação de antes e depois */
  function shapeBlock() {
    const ss = shapeSessions(), st = shapeStatus(), C = cmpState();
    const status = st.first ? 'sem fotos ainda' : st.due ? 'fotos novas pendentes' : `próximas em ${shortDate(st.next)}`;
    const head = `<div class="between"><h2 class="h2s">Check shape</h2><span class="small muted">${status}</span></div>`;
    if (!ss.length) {
      return `<section class="card stack" aria-label="Check shape">${head}
        <p class="small">Três fotos (frente, lado e costas) uma vez por mês. O app guarda, pede as novas a cada mês e mostra o antes e depois lado a lado.</p>
        <button class="btn primary block" data-act="shape-open">${ic('camera', 'sm')} Fazer o primeiro check shape</button>
        ${noteLine(privacyNote(), 'info')}</section>`;
    }
    const last = ss[ss.length - 1];
    let body;
    if (ss.length >= 2) {
      if (!ss.some(s => s.date === C.a)) C.a = ss[0].date;
      if (!ss.some(s => s.date === C.b) || C.b === C.a) C.b = (last.date !== C.a ? last : ss[ss.length - 2]).date;
      const A = ss.find(s => s.date === C.a), B = ss.find(s => s.date === C.b);
      const ok = p => !!(A.photos[p] && B.photos[p]);
      if (!ok(C.pose)) { const f = POSES.find(p => ok(p.id)); if (f) C.pose = f.id; }
      const opts = sel => ss.map(s => `<option value="${s.date}" ${s.date === sel ? 'selected' : ''}>${shortDate(s.date)}</option>`).join('');
      const pa = A.photos[C.pose] || '', pb = B.photos[C.pose] || '';
      const view = C.mode === 'side'
        ? `<div class="cmp2"><figure><img data-photo="${pa}" alt="Antes, ${shortDate(A.date)}"><figcaption>Antes · ${shortDate(A.date)}</figcaption></figure><figure><img data-photo="${pb}" alt="Depois, ${shortDate(B.date)}"><figcaption>Depois · ${shortDate(B.date)}</figcaption></figure></div>`
        : `<div class="cmp" data-cmp style="--pos:${C.pos}%"><img data-photo="${pb}" alt="Depois, ${shortDate(B.date)}"><div class="beforewrap"><img data-photo="${pa}" alt="Antes, ${shortDate(A.date)}"></div><span class="lbl l">Antes · ${shortDate(A.date)}</span><span class="lbl r">Depois · ${shortDate(B.date)}</span><span class="handle" aria-hidden="true"></span><input class="sr" id="cmp-range" type="range" min="0" max="100" value="${C.pos}" data-field="cmp.pos" data-norender aria-label="Comparação: mais do antes ou mais do depois"></div><p class="tiny muted center">Arraste para os lados para ver o antes e o depois.</p>`;
      const wa = weightNear(A.date), wb = weightNear(B.date);
      const facts = [`${diffDays(A.date, B.date)} dias entre as fotos`, wa && wb ? `peso ${fmt1(wa)} → ${fmt1(wb)} kg (${wb - wa > 0 ? '+' : ''}${fmt1(wb - wa)})` : ''].filter(Boolean);
      body = `<div class="fields"><label class="field">Antes<select id="cmp-a" data-field="cmp.a">${opts(C.a)}</select></label><label class="field">Depois<select id="cmp-b" data-field="cmp.b">${opts(C.b)}</select></label></div>
        <div class="seg" role="group" aria-label="Pose">${POSES.map(p => `<button data-act="cmp-pose" data-v="${p.id}" aria-pressed="${C.pose === p.id}" ${ok(p.id) ? '' : 'disabled'}>${p.label}</button>`).join('')}</div>
        ${view}
        ${evalCard(B.date)}
        <div class="between wrapgap"><span class="small muted">${esc(facts.join(' · '))}</span><div class="seg mini2" role="group" aria-label="Jeito de comparar"><button data-act="cmp-mode" data-v="slide" aria-pressed="${C.mode !== 'side'}">Deslizar</button><button data-act="cmp-mode" data-v="side" aria-pressed="${C.mode === 'side'}">Lado a lado</button></div></div>`;
      prepareCollageSoon(A, B);
    } else {
      body = `<div class="trio">${POSES.map(p => `<figure><img data-photo="${last.photos[p.id] || ''}" alt="${p.label}, ${shortDate(last.date)}"><figcaption>${p.label}</figcaption></figure>`).join('')}</div>
        <p class="small muted">Fotos do seu antes, em ${shortDate(last.date)}. ${st.due ? 'Já pode tirar as novas.' : `Em ${shortDate(st.next)} o app pede as novas e mostra a comparação.`}</p>`;
      prepareCollageSoon(last, null);
    }
    const list = disc('shape-list', 'calendar', `Fotos guardadas (${ss.length})`, ss.slice().reverse().map(s => `<div class="sessrow"><span class="small"><b>${shortDate(s.date)}</b></span><span class="thumbs">${POSES.map(p => (s.photos[p.id] ? `<img data-photo="${s.photos[p.id]}" alt="${p.label}, ${shortDate(s.date)}">` : '<i></i>')).join('')}</span><button class="iconbtn" data-act="confirm" data-what="shape-del" data-date="${s.date}" aria-label="Apagar as fotos de ${shortDate(s.date)}">${ic('trash', 'sm')}</button></div>`).join(''));
    return `<section class="card stack" aria-label="Check shape">${head}${body}
      <button class="btn primary block" data-act="shape-share">${ic('share', 'sm')} ${esc(sendLabel())}</button>
      <div class="fields"><button class="btn" data-act="shape-open">${ic('camera', 'sm')} ${st.due ? 'Fotos do mês' : 'Tirar fotos'}</button>${canDownload ? `<button class="btn" data-act="shape-ics">${ic('bell', 'sm')} Lembrete</button>` : '<span></span>'}</div>
      ${list}
      ${noteLine(privacyNote(), 'info')}</section>`;
  }

  /* tela cheia das fotos: câmera com a foto do mês passado clarinha por cima */
  let SH = null;
  function shapeOpen() {
    const t = shapeToday();
    SH = { step: 'intro', i: 0, stream: null, facing: 'environment', ghost: true, timer: 10, count: 0, countT: 0, shot: null, camError: '', busy: false };
    if (t) { const k = POSES.findIndex(p => !t.photos[p.id]); SH.i = k < 0 ? 0 : k; }
    document.documentElement.classList.add('locked');
    renderShape();
    const x = $('#shape-root .top .iconbtn'); if (x) x.focus();
  }
  function camStop() { if (SH && SH.stream) { SH.stream.getTracks().forEach(t => t.stop()); SH.stream = null; } }
  async function camStart() {
    if (!SH) return;
    camStop();
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) { SH.camError = 'Aqui a câmera não abre direto. Use o botão de escolher foto: ele também deixa tirar a foto na hora.'; renderShape(); return; }
    SH.camError = ''; renderShape();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: SH.facing, width: { ideal: 1440 }, height: { ideal: 1920 } }, audio: false });
      if (!SH || SH.step !== 'pose' || SH.shot) { stream.getTracks().forEach(t => t.stop()); return; }
      SH.stream = stream;
    } catch (e) { if (SH) SH.camError = 'Não deu para abrir a câmera. Libere o acesso à câmera para este site ou use o botão de escolher foto.'; }
    renderShape();
  }
  function shapeClose() {
    if (SH) { clearInterval(SH.countT); camStop(); if (SH.shot) URL.revokeObjectURL(SH.shot.url); }
    SH = null;
    if (!UI.sheet && !R) document.documentElement.classList.remove('locked');
    renderShape(); render();
  }
  function updateCount() { const el = $('#shape-count'); if (el) el.textContent = SH && SH.count ? String(SH.count) : ''; }
  function shoot() {
    if (!SH || !SH.stream || SH.count) return;
    unlockAudio();
    if (!SH.timer) { capture(); return; }
    SH.count = SH.timer; updateCount(); tone(660, 0.08);
    SH.countT = setInterval(() => {
      if (!SH) return;
      SH.count--;
      if (SH.count <= 0) { clearInterval(SH.countT); SH.count = 0; updateCount(); capture(); }
      else { updateCount(); tone(SH.count <= 3 ? 880 : 660, 0.08); }
    }, 1000);
  }
  async function capture() {
    const v = $('#shape-video');
    if (!SH || !v || !v.videoWidth) return;
    tone(1320, 0.12); buzz([60]);
    const r = await fitImage(v, v.videoWidth, v.videoHeight, true);
    SH.shot = { ...r, url: URL.createObjectURL(r.blob) };
    camStop(); renderShape();
  }
  async function shapeFromFile(file) {
    if (!file || !SH) return;
    try {
      const { img, u } = await imgFromBlob(file);
      const r = await fitImage(img, img.naturalWidth, img.naturalHeight, false);
      URL.revokeObjectURL(u);
      camStop();
      if (SH.shot) URL.revokeObjectURL(SH.shot.url);
      SH.step = 'pose'; SH.shot = { ...r, url: URL.createObjectURL(r.blob) };
      renderShape();
    } catch (e) { toast('Não deu para abrir essa foto. Tente outra.'); }
  }
  async function useShot() {
    if (!SH || !SH.shot || SH.busy) return;
    SH.busy = true;
    const pose = POSES[SH.i].id, today = todayISO(), sd = shapeData();
    let sess = sd.sessions.find(s => s.date === today);
    const before = pointsSnapshot();
    const id = `cs-${today}-${pose}-${Date.now()}`;
    try {
      await photoPut({ id, blob: SH.shot.blob, w: SH.shot.w, h: SH.shot.h, date: today, pose });
      if (!sess) { sess = { id: `cs-${today}`, date: today, photos: {} }; sd.sessions.push(sess); }
      const old = sess.photos[pose];
      sess.photos[pose] = id;
      save();
      if (old && old !== id) { photoDel(old).catch(() => {}); cloudForgetPhotos([old]); const u = PHOTO_URLS.get(old); if (u) { URL.revokeObjectURL(u); PHOTO_URLS.delete(old); } }
      PHOTO_URLS.set(id, SH.shot.url);
      SH.shot = null; SH.busy = false; UI.collage = null;
      syncPhotos();
      const next = POSES.findIndex(p => !sess.photos[p.id]);
      if (next >= 0) { SH.i = next; renderShape(); camStart(); }
      else { SH.step = 'done'; renderShape(); const was = UI.date; UI.date = today; celebrate(before); UI.date = was; }
    } catch (e) { SH.busy = false; renderShape(); toast('Não deu para guardar a foto neste navegador.'); }
  }
  function renderShape() {
    const root = $('#shape-root');
    if (!root) return;
    if (!SH) { root.innerHTML = ''; return; }
    const sess = shapeToday(), photos = (sess && sess.photos) || {}, pose = POSES[SH.i];
    const top = sub => `<div class="top"><div><p class="eyebrow">Check shape</p><p class="tiny">${esc(sub)}</p></div><button class="iconbtn" data-act="shape-close" aria-label="Fechar">${ic('x')}</button></div>`;
    const fileBtn = (cls, inner) => `<label class="${cls}">${inner}<input type="file" accept="image/*" data-shape-file hidden></label>`;
    let html;
    if (SH.step === 'intro') {
      html = `${top(fullDate(todayISO()))}
        <div class="mid scroll"><img class="avatar big" src="${MASCOT}" alt="" width="96" height="96"><h2 class="what sm">Seu antes e depois</h2>
          <p class="detail">Três fotos: frente, lado e costas. A cada mês o app pede as novas e mostra a comparação.</p>
          <ul class="tips">${SHAPE_TIPS.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
          <p class="detail small">${esc(privacyNote())}</p></div>
        <div class="bottom">${window.LupaNuvem && shapeData().consent === undefined ? `<p class="consent">${esc(CONSENT_TEXT)}</p><div class="ctrls two"><button class="btn" data-act="consent-no">Agora não</button><button class="btn main" data-act="consent-yes">Aceito salvar na nuvem</button></div>` : `<button class="btn main block" data-act="shape-go">${ic('camera', 'sm')} Abrir a câmera</button>${fileBtn('btn block', `${ic('image', 'sm')} Escolher ou tirar pelo celular`)}`}</div>`;
    } else if (SH.step === 'pose') {
      const ghostId = prevPhotoFor(pose.id, todayISO());
      let frame;
      if (SH.shot) frame = `<img class="shot" src="${SH.shot.url}" alt="Foto de ${pose.label.toLowerCase()} que você acabou de tirar">`;
      else if (SH.stream) frame = `<video id="shape-video" playsinline muted autoplay></video>${SH.ghost && ghostId ? `<img class="ghost" data-photo="${ghostId}" alt="">` : ''}<div class="count" id="shape-count" aria-live="assertive"></div>`;
      else frame = `<div class="camwait">${SH.camError ? `${ic('alert', 'sm')}<span>${esc(SH.camError)}</span>` : '<span>Abrindo a câmera...</span>'}</div>`;
      const ctrls = SH.shot
        ? `<div class="ctrls two"><button class="btn" data-act="shape-retake">${ic('reset', 'sm')} Tirar de novo</button><button class="btn main" data-act="shape-use" ${SH.busy ? 'disabled' : ''}>${ic('check', 'sm')} Usar esta foto</button></div>`
        : `<div class="camrow">
            <button class="iconbtn" data-act="shape-ghost" aria-pressed="${!!SH.ghost}" ${ghostId ? '' : 'disabled'} aria-label="${SH.ghost ? 'Esconder' : 'Mostrar'} a foto do mês passado por cima">${ic('ghost')}</button>
            <button class="iconbtn" data-act="shape-timer" aria-label="Contagem antes da foto: ${SH.timer ? `${SH.timer} segundos` : 'sem contagem'}. Toque para trocar">${SH.timer ? `${SH.timer}s` : ic('timer')}</button>
            <button class="shutter" data-act="shape-shoot" aria-label="Tirar a foto" ${SH.stream ? '' : 'disabled'}><span></span></button>
            <button class="iconbtn" data-act="shape-flip" aria-label="Trocar entre câmera de trás e da frente">${ic('reset')}</button>
            ${fileBtn('iconbtn', `${ic('image')}<span class="sr">Escolher da galeria</span>`)}
          </div>`;
      html = `${top(`Foto ${SH.i + 1} de 3`)}
        <div class="posetabs" role="group" aria-label="Pose">${POSES.map((p, k) => `<button data-act="shape-pose" data-i="${k}" aria-pressed="${k === SH.i}">${photos[p.id] ? ic('check', 'xs') : ''}${p.label}</button>`).join('')}</div>
        <div class="mid"><div class="frame">${frame}</div><p class="posetip"><b>${pose.label}.</b> ${esc(pose.tip)}${ghostId && SH.stream && SH.ghost ? ' A foto do mês passado aparece clarinha por cima para você repetir a posição.' : ''}</p></div>
        <div class="bottom">${ctrls}</div>`;
    } else {
      const st = shapeStatus(), prev = shapeSessions().filter(s => s.date < todayISO()).pop();
      html = `${top('Fotos guardadas')}
        <div class="mid scroll"><h2 class="what sm">Pronto!</h2>
          <div class="trio dark">${POSES.map(p => `<figure><img data-photo="${photos[p.id] || ''}" alt="${p.label}"><figcaption>${p.label}</figcaption></figure>`).join('')}</div>
          <label class="field dark">Seu peso hoje, se quiser (kg)<input id="shape-weight" inputmode="decimal" data-field="weight" data-date="${todayISO()}" data-norender value="${esc(day(todayISO()).weight || '')}" placeholder="ex.: 60,2"></label>
          <p class="detail small">${prev ? `A comparação com ${shortDate(prev.date)} está na aba Evolução.` : 'Essas são as fotos do seu antes.'} As próximas o app pede em ${shortDate(st.next || addDays(todayISO(), shapeEvery()))}.</p>
          <p class="detail small">${esc(privacyNote())}</p></div>
        <div class="bottom"><button class="btn main block" data-act="shape-share">${ic('share', 'sm')} ${esc(sendLabel())}</button>${canDownload ? `<button class="btn block" data-act="shape-ics">${ic('bell', 'sm')} Lembrete mensal no calendário</button>` : ''}<button class="btn block" data-act="shape-done">Ver na Evolução</button></div>`;
      const [a, b] = sharePair(); prepareCollageSoon(a, b);
    }
    root.innerHTML = `<div class="shape" role="dialog" aria-modal="true" aria-label="Check shape">${html}</div>`;
    const v = $('#shape-video');
    if (v && SH.stream) { v.srcObject = SH.stream; const p = v.play(); if (p && p.catch) p.catch(() => {}); }
    hydratePhotos(root);
  }

  /* comparação deslizante: arrastar com o dedo */
  let cmpDrag = null;
  function setCmpPos(p) {
    const v = Math.max(0, Math.min(100, Math.round(p)));
    cmpState().pos = v;
    document.querySelectorAll('[data-cmp]').forEach(el => el.style.setProperty('--pos', `${v}%`));
    const rg = $('#cmp-range'); if (rg && Number(rg.value) !== v) rg.value = v;
  }
  document.addEventListener('pointerdown', e => { const c = e.target.closest('[data-cmp]'); if (!c) return; cmpDrag = c; const r = c.getBoundingClientRect(); setCmpPos((e.clientX - r.left) / r.width * 100); });
  document.addEventListener('pointermove', e => { if (!cmpDrag) return; const r = cmpDrag.getBoundingClientRect(); setCmpPos((e.clientX - r.left) / r.width * 100); });
  ['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, () => { cmpDrag = null; }));

  /* guardar de verdade: pede ao navegador para não apagar os dados */
  const isInstalled = () => { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } };
  async function askPersist() {
    try { if (navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) UI.persisted = await navigator.storage.persist(); else UI.persisted = true; } catch (e) { UI.persisted = false; }
  }
  function installCard() {
    if (!canDownload || isInstalled() || S.settings.installHidden) return '';
    const mobile = /iphone|ipad|android/i.test(navigator.userAgent);
    if (!mobile) return '';
    return `<article class="card stack" aria-label="Instalar o app">
      <div class="rowx"><span class="icotile wine">${ic('download')}</span><div class="grow"><h3>Instale na tela de início</h3><p class="small muted">Assim a LUPA abre como app e o celular não apaga seus registros. No iPhone: Compartilhar e depois "Adicionar à Tela de Início".</p></div></div>
      <button class="btn ghost" data-act="install-hide">Já instalei</button></article>`;
  }

  function notices() {
    const t = todayISO(), out = [], ds = dayStats(t), st = shapeStatus();
    if (st.due) out.push({ icon: 'camera', title: st.first ? 'Comece o check shape' : 'Fotos do check shape do mês', text: st.first ? 'Três fotos para o seu antes e depois.' : `Faz ${st.days} dias das últimas fotos.`, attrs: 'data-act="shape-open"' });
    if (ds.ex.length && ds.exDone < ds.ex.length) out.push({ icon: 'dumbbell', title: 'Treino de hoje', text: `${stripEmoji(planDay(t).focus)} · ${ds.exDone} de ${ds.ex.length} feitos`, attrs: 'data-act="tab" data-tab="treino"' });
    if (ds.run && ds.run.kind !== 'pause' && !ds.runDone) out.push({ icon: 'footprints', title: `Corrida de hoje: ${ds.run.session}`, text: ds.run.kind ? 'Bike, elíptico ou caminhada rápida' : `${ds.run.total} min · ${fmt1(ds.run.km)} km`, attrs: 'data-act="tab" data-tab="corrida"' });
    const y = addDays(t, -1);
    if (runFor(y) && (day(y).checks || {}).run && typeof (day(y).shin || {}).painAfter !== 'number' && typeof (day(t).shin || {}).painBefore !== 'number') out.push({ icon: 'heart', title: 'Como está a canela hoje?', text: 'Registre a dor do dia seguinte à corrida de ontem.', attrs: `data-act="pick-date" data-date="${y}" data-goto="corrida"` });
    const goal = S.settings.waterGoal, water = waterTotal(t);
    if (goal && new Date().getHours() >= 15 && water < goal / 2) out.push({ icon: 'drop', title: 'Bora beber água', text: `${fmt(water)} de ${fmt(goal)} ml até agora.`, attrs: 'data-act="go-today"' });
    const freeWeek = cycleWeekDates(weekOf(t)).reduce((a, d) => a + freeCount(day(d)), 0), maxFree = (P().tips || {}).freeMealsPerWeek ?? 2;
    if (freeWeek > maxFree) out.push({ icon: 'utensils', title: 'Refeições livres da semana', text: `${freeWeek} de ${maxFree}. ${MSG.freeOver}`, attrs: 'data-act="tab" data-tab="dieta"' });
    if (!inCycle(t) || weekRaw(t) === weeksTotal() - 1) out.push({ icon: 'calendar', title: inCycle(t) ? 'Última semana do ciclo' : 'O ciclo de 4 semanas acabou', text: 'Peça a planilha nova e carregue em Ajustes.', attrs: 'data-act="open" data-sheet="cycle"' });
    return out;
  }
  function pointsCard(w) {
    const per = cycleWeekDates(w).map(d => ({ d, p: dayPoints(d) })), total = per.reduce((a, x) => a + x.p.total, 0), counts = {};
    per.forEach(x => x.p.items.forEach(([l, v]) => { counts[l] = (counts[l] || 0) + v; }));
    return `<article class="card stack" aria-label="Pontos da semana"><div class="between"><h2 class="h2s">Pontos da semana</h2><span class="num bignum">${total}</span></div>
      <div class="ptsbars" aria-hidden="true">${per.map(x => `<div><b>${x.p.total || ''}</b><span class="bar"><i style="height:${Math.min(100, Math.round(x.p.total / 27 * 100))}%"></i></span><small>${esc(planDay(x.d).short)}</small></div>`).join('')}</div>
      ${Object.keys(counts).length ? `<p class="small muted">${Object.entries(counts).map(([l, v]) => `${esc(l)}: ${v}`).join(' · ')}</p>` : '<p class="small muted">Finalize um treino, uma corrida ou a dieta do dia e os pontos aparecem aqui.</p>'}
      ${disc('pts-rules', 'info', 'Como pontuar', `<ul class="rules">${POINT_RULES.map(([l, v]) => `<li><span>${esc(l)}</span><b>${v}</b></li>`).join('')}</ul><p>Os pontos contam por dia e somam na semana. Desmarcar tira os pontos.</p>`)}
    </article>`;
  }

  /* ---------- NUVEM: backup, fotos no servidor, grupo e treinador ---------- */
  const NV = window.LupaNuvem || null;
  const CL = { status: NV ? 'idle' : 'off', lastSync: 0, profile: null, group: null, ranking: null, rankMode: 'semana', evals: {}, coach: null, busy: false, error: '', pushing: false, again: false, syncingPhotos: false };
  const CONSENT_TEXT = 'Suas fotos do check shape sobem para o servidor da LUPA, para você não perder nada. Você e o seu treinador têm acesso a elas.';
  let pushT = 0;
  function cloudSchedule() { if (!NV || !NV.account()) return; clearTimeout(pushT); pushT = setTimeout(() => cloudPush(), 2500); }
  async function ensureAccount(name) {
    if (!NV) throw new Error('sem servidor');
    if (!NV.account()) await NV.create(name ?? S.settings.name ?? '');
    return NV.account();
  }
  async function cloudPush(keepalive) {
    if (!NV || !NV.account()) return;
    if (CL.pushing) { CL.again = true; return; }
    if (!navigator.onLine) { CL.status = 'offline'; return; }
    CL.pushing = true;
    try {
      const uid = NV.account().user_id, now = new Date().toISOString();
      await NV.upsert('app_state', [{ user_id: uid, state: S, updated_at: new Date(S.savedAt || Date.now()).toISOString() }], 'user_id', keepalive);
      const days = [...Array(14)].map((_, i) => addDays(todayISO(), -i));
      await NV.upsert('points', days.map(d => { const p = dayPoints(d); return { user_id: uid, day: d, total: p.total, items: p.items, updated_at: now }; }), 'user_id,day', keepalive);
      if (CL.profile && CL.profile.name !== (S.settings.name || '')) { await NV.patch('profiles', `id=eq.${uid}`, { name: S.settings.name || '', updated_at: now }); CL.profile.name = S.settings.name || ''; }
      CL.status = 'ok'; CL.lastSync = Date.now(); CL.error = '';
    } catch (e) { CL.status = navigator.onLine ? 'error' : 'offline'; CL.error = e.message; }
    finally { CL.pushing = false; if (CL.again) { CL.again = false; cloudSchedule(); } }
  }
  async function cloudPull(force) {
    const rows = await NV.select('app_state', `select=state,updated_at&user_id=eq.${NV.account().user_id}`);
    const r = rows && rows[0];
    if (!r || !r.state || !r.state.days) return false;
    const remoteAt = new Date(r.updated_at).getTime();
    if (!force && remoteAt <= (S.savedAt || 0) + 2000) return false;
    S = normalize(r.state); S.savedAt = remoteAt; writeNow(); applyTheme();
    return true;
  }
  async function cloudRefresh() {
    if (!NV || !NV.account()) return;
    const uid = NV.account().user_id;
    const prof = ((await NV.select('profiles', `select=id,name,group_id,coach_id,photos_consent&id=eq.${uid}`)) || [])[0] || null;
    CL.profile = prof;
    CL.group = prof && prof.group_id ? (((await NV.select('groups', `select=id,name,invite_code&id=eq.${prof.group_id}`)) || [])[0] || null) : null;
    CL.evals = {};
    ((await NV.select('evaluations', `select=day,text,updated_at&athlete_id=eq.${uid}`)) || []).forEach(e => { CL.evals[e.day] = e; });
    const want = shapeData().consent;
    if (prof && typeof want === 'boolean' && prof.photos_consent !== want) await setConsent(want, true);
  }
  async function loadRanking() {
    if (!NV || !NV.account() || !CL.group) return;
    const t = todayISO(), since = CL.rankMode === 'mes' ? `${t.slice(0, 8)}01` : mondayOf(t);
    try { CL.ranking = await NV.rpc('group_ranking', { since, until: t }); } catch (e) { CL.error = e.message; }
  }
  async function cloudInit() {
    if (!NV) return;
    if (!navigator.onLine) { CL.status = 'offline'; render(); return; }
    try {
      if (!NV.account()) {
        if (UI.fresh || UI.pending) return;
        await NV.create(S.settings.name || '');
      }
      const replaced = await cloudPull();
      await cloudRefresh();
      await cloudPush();
      syncPhotos();
      if (UI.tab === 'grupo') await loadRanking();
      render();
      if (replaced) toast('Seus dados foram atualizados pelo servidor');
    } catch (e) { CL.status = 'error'; CL.error = e.message; render(); }
  }
  async function setConsent(on, silent) {
    shapeData().consent = !!on; save();
    if (!NV) return;
    try {
      await ensureAccount();
      await NV.patch('profiles', `id=eq.${NV.account().user_id}`, { photos_consent: !!on, photos_consent_at: on ? new Date().toISOString() : null, updated_at: new Date().toISOString() });
      if (CL.profile) CL.profile.photos_consent = !!on;
      if (on) syncPhotos();
      if (!silent) toast(on ? 'As fotos do check shape vão ficar salvas no servidor' : 'As próximas fotos ficam só neste celular');
    } catch (e) { if (!silent) toast('Sem conexão agora. Tento de novo sozinho.'); }
  }
  async function syncPhotos() {
    if (!NV || !NV.account() || !shapeData().consent || CL.syncingPhotos || !navigator.onLine) return;
    CL.syncingPhotos = true;
    const uid = NV.account().user_id, up = (shapeData().uploaded = shapeData().uploaded || {});
    try {
      for (const sess of shapeSessions()) {
        for (const p of POSES) {
          const id = sess.photos[p.id];
          if (!id || up[id]) continue;
          const rec = await photoGet(id).catch(() => null);
          if (!rec || !rec.blob) continue;
          const path = `${uid}/${id}.jpg`;
          await NV.upload(path, rec.blob);
          await NV.upsert('shape_photos', [{ user_id: uid, day: sess.date, pose: p.id, path, weight: weightNear(sess.date) }], 'user_id,day,pose');
          up[id] = true; save();
        }
      }
    } catch (e) { CL.error = e.message; }
    finally { CL.syncingPhotos = false; }
  }
  function cloudForgetPhotos(ids, date) {
    if (!NV || !NV.account()) return;
    const uid = NV.account().user_id, up = shapeData().uploaded || {};
    const paths = ids.filter(id => up[id]).map(id => `${uid}/${id}.jpg`);
    ids.forEach(id => { delete up[id]; });
    if (paths.length) NV.remove(paths).catch(() => {});
    if (date) NV.del('shape_photos', `user_id=eq.${uid}&day=eq.${date}`).catch(() => {});
  }
  async function cloudPhoto(id) {
    if (!NV || !NV.account()) return null;
    try {
      const blob = await NV.download(`${NV.account().user_id}/${id}.jpg`);
      await photoPut({ id, blob, date: '', pose: '' });
      (shapeData().uploaded = shapeData().uploaded || {})[id] = true;
      return blob;
    } catch (e) { return null; }
  }
  const inviteLink = code => `${location.origin}${location.pathname}#convite-${code}`;
  function hashAction() {
    const h = decodeURIComponent(location.hash.slice(1));
    let m = h.match(/^convite-([A-Z0-9]{6})$/i);
    if (m) return { kind: 'invite', code: m[1].toUpperCase() };
    return null;
  }
  function takeHashAction() {
    const act = hashAction();
    if (!act) return false;
    UI.pending = act; UI.inviteError = ''; UI.draft.name = UI.fresh ? '' : S.settings.name;
    try { history.replaceState(null, '', '#grupo'); } catch (e) { /* ok */ }
    return true;
  }
  function evalCard(date) {
    const e = CL.evals[date];
    if (!e) return '';
    return `<article class="card flat stack evalcard" aria-label="Avaliação do treinador"><p class="eyebrow muted">Avaliação do treinador · ${shortDate(date)}</p><p class="small">${esc(e.text)}</p></article>`;
  }

  /* aba Grupo: ranking das meninas */
  function bandGrupo() {
    return `<div class="topline"><div class="who"><p class="eyebrow">Comunidade</p><h1>${esc(CL.group ? CL.group.name : 'Grupo das meninas')}</h1><p class="sub">${CL.group ? 'Ranking por pontos de treino, corrida e dieta' : 'Crie um grupo e chame as amigas pra competir'}</p></div><span class="glyph-b" aria-hidden="true">🏆</span></div>`;
  }
  function viewGrupo() {
    if (!NV) return `<article class="card empty"><img src="${MASCOT}" alt="" width="64" height="64"><h3>Comunidade só no app</h3><p class="small muted">O grupo e o ranking funcionam pelo link da LUPA instalado no celular.</p></article>`;
    if (!NV.account()) return `<article class="card empty"><img src="${MASCOT}" alt="" width="64" height="64"><h3>${CL.status === 'offline' ? 'Sem internet agora' : 'Conectando ao servidor'}</h3><p class="small muted">${CL.status === 'error' ? esc(CL.error) : 'O grupo aparece assim que conectar.'}</p><button class="btn" data-act="cloud-retry">Tentar de novo</button></article>`;
    if (!CL.group) {
      return `<article class="card stack" aria-label="Criar grupo"><h3>Criar o grupo</h3><p class="small muted">Você cria e manda o convite. Cada treino, corrida e dieta completa vale ponto no ranking.</p>
        <label class="field">Nome do grupo<input id="grp-name" data-field="draft.group" data-norender placeholder="Meninas da LUPA" value="${esc(UI.draft.group || '')}"></label>
        <button class="btn primary" data-act="group-create" ${CL.busy ? 'disabled' : ''}>${ic('trophy', 'sm')} Criar grupo</button></article>
        <article class="card stack" aria-label="Entrar num grupo"><h3>Já tenho um convite</h3>
        <label class="field">Código do convite<input id="grp-code" data-field="draft.joincode" data-norender placeholder="ex.: 6GNGB6" maxlength="6" autocapitalize="characters" autocomplete="off" value="${esc(UI.draft.joincode || '')}"></label>
        <button class="btn" data-act="group-join">Entrar no grupo</button></article>
        <button class="linkbtn" data-act="open" data-sheet="points">${ic('info', 'xs')} Como pontuar</button>`;
    }
    const me = NV.account().user_id, rows = CL.ranking || [];
    return `<article class="card stack" aria-label="Convite"><div class="between"><h3>Chame as amigas</h3><span class="codepill num">${esc(CL.group.invite_code)}</span></div>
        <p class="small muted">Quem abrir o link entra no grupo e já aparece no ranking.</p>
        <div class="fields"><button class="btn primary" data-act="invite-share">${ic('share', 'sm')} Compartilhar</button><button class="btn" data-act="invite-copy">${ic('copy', 'sm')} Copiar link</button></div></article>
      <div class="seg" role="group" aria-label="Período do ranking"><button data-act="rank-mode" data-v="semana" aria-pressed="${CL.rankMode === 'semana'}">Esta semana</button><button data-act="rank-mode" data-v="mes" aria-pressed="${CL.rankMode === 'mes'}">Este mês</button></div>
      <section class="card" aria-label="Ranking">${rows.length ? `<ol class="rank">${rows.map((r, i) => `<li class="${r.user_id === me ? 'me' : ''}"><span class="pos p${i + 1}">${i + 1}</span><span class="who2"><b>${esc(r.name || 'Sem nome')}${r.user_id === me ? ' (você)' : ''}</b><span class="tiny muted">${r.active_days} ${Number(r.active_days) === 1 ? 'dia pontuando' : 'dias pontuando'}</span></span><span class="pts num">${r.total}<small>pts</small></span></li>`).join('')}</ol>` : '<p class="small muted">Carregando o ranking...</p>'}</section>
      <button class="linkbtn" data-act="open" data-sheet="points">${ic('info', 'xs')} Como pontuar</button>
      <button class="btn ghost" data-act="confirm" data-what="group-leave">Sair do grupo</button>`;
  }
  function cloudCards() {
    if (!NV) return '';
    const acc = NV.account(), consent = shapeData().consent;
    const when = CL.lastSync ? new Date(CL.lastSync).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '';
    const status = !acc ? 'Conectando ao servidor...' : CL.status === 'ok' ? `Tudo salvo no servidor${when ? ` às ${when}` : ''}.` : CL.status === 'offline' ? 'Sem internet: fica salvo no celular e sobe sozinho quando voltar.' : CL.status === 'error' ? 'Não deu para salvar no servidor agora. Tento de novo sozinho.' : 'Salvando no servidor...';
    return `<article class="card flat stack"><h3>Backup no servidor</h3><p class="small muted">${esc(status)}</p>
        ${acc ? `<div class="codebox"><span class="tiny muted">Seu código de recuperação</span><b class="num">${esc(NV.code())}</b><button class="btn sm" data-act="code-copy">${ic('copy', 'sm')} Copiar</button></div><p class="tiny muted">Guarde esse código (um print ou uma nota). Com ele você recupera tudo num celular novo. Não mostre pra ninguém.</p>` : ''}
        <button class="btn sm" data-act="open" data-sheet="recover">Já usei a LUPA em outro celular</button></article>
      <article class="card flat stack"><h3>Fotos do check shape na nuvem</h3><button class="tgl" role="switch" aria-checked="${!!consent}" data-act="consent-toggle">Aceito salvar na nuvem, com acesso do treinador<span class="sw" aria-hidden="true"></span></button><p class="tiny muted">${esc(CONSENT_TEXT)} Desligando, as próximas fotos ficam só no celular e o treinador deixa de ver.</p></article>
`;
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
        <article class="card flat stack"><h3>Seus dados</h3><p class="small muted">Tudo é salvo sozinho neste aparelho, a cada toque. Não precisa enviar nada.${isInstalled() ? ' O app está instalado na tela de início.' : ' Instale na tela de início para o celular não apagar os registros.'}</p></article>
        ${cloudCards()}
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
    if (k === 'card') {
      const C = UI.card || {}, cur = CARD_MODELS.find(x => x.id === C.model) || CARD_MODELS[0];
      return { title: C.kind === 'corrida' ? 'Compartilhar corrida' : 'Compartilhar treino', body: `<div class="stack">
        <div class="cardprev ${cur.id !== 'cartao' ? 'clear' : ''} ${cur.id !== 'cartao' && C.cor === 'vinho' ? 'vinho' : ''}"><img id="card-img" alt="Prévia da imagem para o Instagram"${C.url ? ` src="${C.url}"` : ''}></div>
        <div class="seg mini2" role="group" aria-label="Modelo da imagem">${CARD_MODELS.map(x => `<button data-act="card-model" data-v="${x.id}" aria-pressed="${x.id === cur.id}">${x.label}</button>`).join('')}</div>
        ${cur.id !== 'cartao' ? `<div class="seg mini2" role="group" aria-label="Cor">${CARD_CORES.map(x => `<button data-act="card-cor" data-v="${x.id}" aria-pressed="${x.id === C.cor}">${x.label}</button>`).join('')}</div>` : ''}
        <p class="small muted">${esc(cur.hint)}${cur.id !== 'cartao' ? (C.cor === 'vinho' ? ' Vinho fica bom em foto clara.' : ' Branco fica bom em foto escura.') : ''}</p>
        <div class="fields"><button class="btn" data-act="card-copy">${ic('copy', 'sm')} Copiar</button><button class="btn primary" data-act="card-share">${ic('share', 'sm')} Compartilhar</button></div>
        <p class="tiny muted">No story: tire ou escolha a foto, toque em Aa, segure e cole. A imagem vira um adesivo que você move e aumenta.</p>
      </div>` };
    }
    if (k === 'shareimg') {
      return { title: 'Imagem do check shape', body: `<div class="stack"><img class="shareimg" src="${UI.shareUrl || ''}" alt="Antes e depois do check shape"><p class="small">Toque e segure a imagem para salvar no celular.</p>${canDownload ? `<button class="btn primary" data-act="shape-download">${ic('download', 'sm')} Baixar imagem</button>` : ''}</div>` };
    }
    if (k === 'notices') {
      const list = notices();
      return { title: 'Avisos de hoje', body: `<div class="stack g8">${list.length ? list.map(n => `<button class="card notice" ${n.attrs} data-closesheet>${ic(n.icon)}<span class="txt"><b>${esc(n.title)}</b><span class="small muted">${esc(n.text)}</span></span>${ic('right', 'sm')}</button>`).join('') : `<div class="empty"><img src="${MASCOT}" alt="" width="64" height="64"><h3>Tudo em dia</h3><p class="small muted">Quando tiver treino, corrida, fotos ou água pendentes, aparece aqui.</p></div>`}
        <p class="tiny muted">Os avisos aparecem quando você abre o app.</p></div>` };
    }
    if (k === 'welcome') {
      return { title: 'Bem-vinda à LUPA', body: `<div class="stack"><img class="avatar big center-img" src="${MASCOT}" alt="" width="96" height="96"><p class="small">Treino, corrida e dieta num app só. Tudo que você marcar fica salvo sozinho, no celular e no servidor.</p>
        <label class="field">Como você quer ser chamada?<input id="wel-name" data-field="draft.name" data-norender placeholder="Seu nome" autocomplete="given-name" value="${esc(UI.draft.name || '')}"></label>
        <button class="btn primary" data-act="welcome-start">Começar</button><button class="btn ghost" data-act="open" data-sheet="recover">Já usei a LUPA em outro celular</button></div>` };
    }
    if (k === 'recover') {
      return { title: 'Recuperar pelo código', body: `<div class="stack"><p class="small">Digite o código de recuperação que aparece em Ajustes, no outro celular.</p>
        <label class="field">Código<input id="rec-code" data-field="draft.recover" data-norender placeholder="XXXX-XXXX-XXXX-XXXX" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${esc(UI.draft.recover || '')}"></label>
        ${UI.recoverError ? `<p class="status stop" role="alert">${ic('alert', 'sm')}<span>${esc(UI.recoverError)}</span></p>` : ''}
        <p class="tiny muted">Os registros deste aparelho são trocados pelos da conta do código.</p>
        <button class="btn primary" data-act="recover-go">Recuperar</button></div>` };
    }
    if (k === 'invite') {
      const code = (UI.pending && UI.pending.code) || '';
      return { title: 'Convite para o grupo', body: `<div class="stack"><p class="small">Você foi convidada para competir com as meninas na LUPA. Cada treino, corrida e dieta completa vale ponto no ranking do grupo.</p>
        ${UI.fresh ? `<p class="note">${ic('info', 'sm')}<span>Já usa a LUPA pela tela de início? Abra por lá e entre na aba Grupo com o código <b>${esc(code)}</b>.</span></p>` : ''}
        <label class="field">Seu nome no ranking<input id="inv-name" data-field="draft.name" data-norender placeholder="Seu nome" autocomplete="given-name" value="${esc(UI.draft.name ?? '')}"></label>
        ${UI.inviteError ? `<p class="status stop" role="alert">${ic('alert', 'sm')}<span>${esc(UI.inviteError)}</span></p>` : ''}
        <button class="btn primary" data-act="invite-join">Entrar no grupo</button></div>` };
    }
    if (k === 'diet') {
      return { title: 'Atualizar a dieta', body: `<div class="stack">
        <ol class="steps small"><li>Toque em <b>Copiar pedido para o Claude</b>.</li><li>No Claude, cole o pedido e mande junto a foto ou a planilha da dieta.</li><li>Copie a resposta inteira e cole aqui embaixo.</li></ol>
        <button class="btn" data-act="diet-prompt">${ic('copy', 'sm')} Copiar pedido para o Claude</button>
        <label class="field">Resposta do Claude<textarea id="diet-json" class="input mono" data-field="draft.diet" data-norender rows="7" placeholder="Cole aqui o texto que começa com {">${esc(UI.draft.diet || '')}</textarea></label>
        ${UI.dietError ? `<p class="status stop" role="alert">${ic('alert', 'sm')}<span>${esc(UI.dietError)}</span></p>` : ''}
        <button class="btn primary" data-act="diet-apply">Atualizar a dieta</button>
        <p class="tiny muted">Só a dieta muda. Treinos, corridas e registros continuam iguais, e dá pra voltar para a dieta anterior.</p></div>` };
    }
    if (k === 'points') {
      const today = dayPoints(todayISO());
      return { title: 'Pontos', body: `<div class="stack"><div class="tiles"><div class="tile"><b>${weekPoints(todayISO())}</b><span>pontos nesta semana</span></div><div class="tile"><b>${today.total}</b><span>pontos hoje</span></div></div>
        ${today.items.length ? `<p class="small">Hoje: ${today.items.map(([l, v]) => `${esc(l.toLowerCase())} (+${v})`).join(', ')}.</p>` : '<p class="small muted">Nada pontuado hoje ainda.</p>'}
        <ul class="rules">${POINT_RULES.map(([l, v]) => `<li><span>${esc(l)}</span><b>+${v}</b></li>`).join('')}</ul>
        <p class="tiny muted">Os pontos contam por dia e somam na semana. Desmarcar tira os pontos.</p></div>` };
    }
    if (k === 'backup') {
      return { title: 'Seu backup', body: `<div class="stack"><p class="small">Não deu para copiar sozinho. Toque no texto, selecione tudo e copie. Guarde numa nota ou mande para você mesma.</p><textarea id="backup-text" class="input mono" rows="9" readonly>${esc(JSON.stringify(S))}</textarea></div>` };
    }
    if (k === 'confirm') {
      const what = UI.sheet.what;
      const cfg = {
        'reset-day': ['Desmarcar o dia?', `Os checks de ${dayName(s).toLowerCase()} (${shortDate(s)}) voltam a ficar em branco. Água, anotações, cargas e a canela continuam.`, 'Desmarcar'],
        wipe: ['Apagar tudo?', 'Todos os registros somem deste aparelho e do servidor: checks, água, cargas, peso, canela, anotações e as fotos do check shape. Não dá para desfazer. Se quiser, copie um backup antes.', 'Apagar tudo'],
        'cycle-reset': ['Voltar ao ciclo original?', 'O app volta a usar o ciclo de 23/11 a 20/12. Os registros continuam guardados.', 'Voltar'],
        'shape-del': [`Apagar as fotos de ${UI.sheet.date ? shortDate(UI.sheet.date) : ''}?`, 'As três fotos desse dia somem deste celular. Não dá para desfazer.', 'Apagar'],
        'group-leave': ['Sair do grupo?', 'Você sai do ranking. Pode voltar com o mesmo convite.', 'Sair do grupo'],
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
    UI.cycleError = ''; UI.restoreError = ''; UI.dietError = '';
    renderSheet();
    const f = $('#sheet-root .mhead .iconbtn'); if (f) f.focus();
  }
  function closeSheet() {
    const was = UI.sheet && UI.sheet.kind;
    UI.sheet = null;
    if (was === 'card' && UI.card) { if (UI.card.url) URL.revokeObjectURL(UI.card.url); UI.card = null; }
    if (was === 'invite') { UI.pending = null; if (UI.fresh) { openSheet('welcome'); return; } }
    if (was === 'welcome' && UI.fresh) { UI.fresh = false; cloudInit(); }
    render();
    const back = UI.returnFocus;
    if (back && document.body.contains(back)) back.focus();
  }

  /* ---------- montagem ---------- */
  const BANDS = { hoje: bandHoje, treino: bandTreino, dieta: bandDieta, corrida: bandCorrida, evolucao: bandEvolucao, grupo: bandGrupo };
  const VIEWS = { hoje: viewHoje, treino: viewTreino, dieta: viewDieta, corrida: viewCorrida, evolucao: viewEvolucao, grupo: viewGrupo };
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
    $('#tabs').innerHTML = `<div class="in">${TABS.map(t => `<button class="tab" data-act="tab" data-tab="${t.id}" ${UI.tab === t.id ? 'aria-current="page"' : ''}><span class="pill">${ic(t.icon)}${t.id === 'evolucao' && shapeStatus().due && !shapeStatus().first ? '<span class="badge"></span>' : ''}</span>${t.label}${t.id === 'evolucao' && shapeStatus().due && !shapeStatus().first ? '<span class="sr"> (fotos do check shape pendentes)</span>' : ''}</button>`).join('')}</div>`;
    renderSheet();
    hydratePhotos();
    if (fk) { const el = document.querySelector(fk); if (el && el !== document.activeElement) { try { el.focus({ preventScroll: true }); } catch (e) { /* ok */ } } }
  }
  function setTab(tab, opts = {}) {
    if (!VIEWS[tab]) tab = 'hoje';
    const changed = UI.tab !== tab;
    UI.tab = tab;
    try { history.replaceState(null, '', `#${tab}`); } catch (e) { /* ok */ }
    render();
    if (tab === 'grupo' && NV && NV.account()) cloudPush().then(() => loadRanking()).then(() => { if (UI.tab === 'grupo') render(); });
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
  function dietModel() { const p = P(); return { dayTypes: p.dayTypes, menus: p.menus, options: p.options, plateBase: p.plateBase, recipes: p.recipes }; }
  function dietPrompt() {
    return `Vou te mandar a minha dieta nova (foto ou planilha). Transforme ela no formato do meu app LUPA.

Regras:
1. Responda só com um JSON válido, sem nenhum texto antes ou depois.
2. Use exatamente a mesma estrutura do modelo abaixo, com os mesmos nomes de campo.
3. "dayTypes": a meta de cada tipo de dia (A dia leve, B força sem corrida, C dia de corrida), com desc, kcal, p (proteína em g), c (carboidrato em g) e g (gordura em g).
4. "menus": as refeições de cada tipo de dia (A, B e C). Cada refeição tem id (m1, m2...), time (Manhã, Almoço, Lanche, Jantar ou Extra), name, foods (os alimentos com as quantidades), p, c, g e kcal.
5. "options": as opções de troca de cada refeição, com group breakfast (café da manhã), plate (prato completo), snack (lanche), dinner (jantar) ou extra.
6. Se a dieta nova não separa por tipo de dia, repita as mesmas refeições e metas em A, B e C.
7. Se a dieta não traz proteína, carboidrato, gordura ou calorias, calcule pelos alimentos e quantidades.
8. O que não aparece na dieta nova, mantenha igual ao modelo.

Modelo (dieta atual):
${JSON.stringify(dietModel(), null, 1)}`;
  }
  function validateDiet(o) {
    if (!o || typeof o !== 'object') return 'O texto colado não é um JSON válido. Copie a resposta inteira do Claude, do { até o }.';
    const errs = [];
    ['A', 'B', 'C'].forEach(t => {
      const d = o.dayTypes && o.dayTypes[t];
      if (!d || !(Number(d.kcal) > 0)) errs.push(`falta a meta de calorias do Dia ${t}`);
      const m = o.menus && o.menus[t];
      if (!Array.isArray(m) || !m.length) errs.push(`falta o cardápio do Dia ${t}`);
      else if (m.some(x => !x || !x.name)) errs.push(`tem refeição sem nome no Dia ${t}`);
    });
    return errs.length ? `Não deu para atualizar: ${errs.join('; ')}.` : '';
  }
  function cleanDiet(o) {
    const n = v => Math.max(0, Math.round(Number(v) || 0));
    const menus = {}, dayTypes = {};
    ['A', 'B', 'C'].forEach(t => {
      menus[t] = o.menus[t].map((m, i) => ({ id: String(m.id || `m${i + 1}`), time: String(m.time || 'Extra'), name: String(m.name), foods: String(m.foods || ''), p: n(m.p), c: n(m.c), g: n(m.g), kcal: n(m.kcal) }));
      const d = o.dayTypes[t];
      dayTypes[t] = { desc: String(d.desc || (P().dayTypes[t] || {}).desc || ''), kcal: n(d.kcal), p: n(d.p), c: n(d.c), g: n(d.g) };
    });
    const options = Array.isArray(o.options) ? o.options.filter(x => x && x.label && x.group).map((x, i) => ({ id: String(x.id || `opt-${i + 1}`), group: String(x.group), label: String(x.label), foods: String(x.foods || ''), p: n(x.p), c: n(x.c), g: n(x.g), kcal: n(x.kcal), note: String(x.note || '') })) : null;
    return { dayTypes, menus, options };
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
    'extra-open': el => { UI.extraOpen = UI.extraOpen === el.dataset.meal ? null : el.dataset.meal; render(); },
    'extra-add': el => {
      const t = dayType(UI.date), r = dayW(UI.date), k = extraKey(t, el.dataset.meal), e = EXTRAS.find(x => x.id === el.dataset.x);
      if (!e) return;
      r.extras = { ...(r.extras || {}) }; r.extras[k] = [...(r.extras[k] || []), e.id];
      toggleCheck(UI.date, mealKey(t, el.dataset.meal), true);
      UI.extraOpen = null; render(); toast(`+ ${e.label.toLowerCase()} na refeição`);
    },
    'extra-del': el => {
      const t = dayType(UI.date), r = dayW(UI.date), k = extraKey(t, el.dataset.meal);
      r.extras = { ...(r.extras || {}) }; const l = [...(r.extras[k] || [])]; l.splice(Number(el.dataset.i), 1);
      if (l.length) r.extras[k] = l; else delete r.extras[k];
      save(); render();
    },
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
    confirm: el => openSheet('confirm', { what: el.dataset.what, date: el.dataset.date }),
    'shape-open': () => shapeOpen(),
    'shape-go': () => { if (!SH) return; SH.step = 'pose'; renderShape(); camStart(); },
    'shape-pose': el => { if (!SH) return; SH.i = Number(el.dataset.i); if (SH.shot) { URL.revokeObjectURL(SH.shot.url); SH.shot = null; } renderShape(); if (!SH.stream) camStart(); },
    'shape-ghost': () => { if (SH) { SH.ghost = !SH.ghost; renderShape(); } },
    'shape-timer': () => { if (SH) { SH.timer = SH.timer === 10 ? 5 : SH.timer === 5 ? 0 : 10; renderShape(); } },
    'shape-shoot': () => shoot(),
    'shape-flip': () => { if (SH) { SH.facing = SH.facing === 'environment' ? 'user' : 'environment'; camStart(); } },
    'shape-retake': () => { if (!SH) return; if (SH.shot) URL.revokeObjectURL(SH.shot.url); SH.shot = null; renderShape(); camStart(); },
    'shape-use': () => useShot(),
    'shape-close': () => shapeClose(),
    'shape-done': () => { shapeClose(); setTab('evolucao'); },
    'shape-share': () => shareShape(),
    'card-open': el => { const k = el.dataset.kind, d = el.dataset.date || UI.date; if (R && R.done) closeRun(); cardOpen(k, d); },
    'card-model': el => { if (!UI.card) return; UI.card.model = el.dataset.v; S.settings.cardModel = el.dataset.v; save(); renderSheet(); cardRender(); },
    'card-cor': el => { if (!UI.card) return; UI.card.cor = el.dataset.v; S.settings.cardCor = el.dataset.v; save(); renderSheet(); cardRender(); },
    'card-copy': () => cardCopy(),
    'card-share': () => cardShare(),
    'shape-ics': () => icsReminder(),
    'shape-download': () => { if (!UI.shareUrl) return; const a = document.createElement('a'); a.href = UI.shareUrl; a.download = UI.shareName || 'check-shape.jpg'; document.body.appendChild(a); a.click(); a.remove(); },
    'cmp-pose': el => { cmpState().pose = el.dataset.v; render(); },
    'cmp-mode': el => { cmpState().mode = el.dataset.v; render(); },
    'install-hide': () => { S.settings.installHidden = true; save(); render(); },
    'diet-prompt': async () => { const ok = await copyText(dietPrompt()); toast(ok ? 'Pedido copiado. Cole no Claude junto com a foto da dieta.' : 'Não deu para copiar aqui.'); },
    'diet-apply': () => {
      const o = parsePasted(UI.draft.diet), err = validateDiet(o);
      if (err) { UI.dietError = err; renderSheet(); return; }
      const c = cleanDiet(o), base = JSON.parse(JSON.stringify(P()));
      S.dietBackup = { at: todayISO(), dayTypes: base.dayTypes, menus: base.menus, options: base.options, plateBase: base.plateBase, recipes: base.recipes };
      S.plan = { ...base, dayTypes: c.dayTypes, menus: c.menus, options: c.options || base.options, plateBase: typeof o.plateBase === 'string' ? o.plateBase : base.plateBase, recipes: Array.isArray(o.recipes) ? o.recipes : base.recipes };
      UI.draft.diet = ''; UI.dietError = ''; save(); UI.sheet = null; render(); toast('Dieta atualizada');
    },
    'diet-undo': () => {
      const b = S.dietBackup;
      if (!b) return;
      S.plan = { ...JSON.parse(JSON.stringify(P())), dayTypes: b.dayTypes, menus: b.menus, options: b.options, plateBase: b.plateBase, recipes: b.recipes };
      delete S.dietBackup; save(); render(); toast('Voltou para a dieta anterior');
    },
    'cloud-retry': () => { CL.error = ''; render(); cloudInit(); },
    'consent-yes': () => { setConsent(true); renderShape(); },
    'consent-no': () => { setConsent(false); renderShape(); },
    'consent-toggle': () => { setConsent(!shapeData().consent); render(); },
    'code-copy': async () => { const ok = await copyText(NV ? NV.code() : ''); toast(ok ? 'Código copiado. Guarde numa nota.' : 'Não deu para copiar. Tire um print da tela.'); },
    'invite-join': async () => {
      const code = UI.pending && UI.pending.code, name = String(UI.draft.name ?? '').trim();
      if (!code || !NV) return;
      if (!name) { UI.inviteError = 'Escreva seu nome para aparecer no ranking.'; renderSheet(); return; }
      try {
        S.settings.name = name; save(); UI.fresh = false;
        await ensureAccount(name);
        await NV.patch('profiles', `id=eq.${NV.account().user_id}`, { name, updated_at: new Date().toISOString() });
        const g = await NV.rpc('join_group', { code });
        CL.group = { id: g.id, name: g.name, invite_code: g.invite_code };
        UI.pending = null; UI.sheet = null;
        await cloudPush(); await cloudRefresh(); await loadRanking();
        setTab('grupo'); toast(`Você entrou no grupo ${g.name}`);
      } catch (e) { UI.inviteError = /não encontrado/.test(e.message) ? 'Esse convite não existe mais. Peça um novo.' : 'Sem conexão agora. Tente de novo.'; renderSheet(); }
    },
    'group-create': async () => {
      if (!NV) return;
      CL.busy = true; render();
      try {
        await ensureAccount();
        const g = await NV.rpc('create_group', { group_name: String(UI.draft.group || '').trim() });
        CL.group = { id: g.id, name: g.name, invite_code: g.invite_code };
        await cloudPush(); await loadRanking();
        toast('Grupo criado. Agora é só chamar as amigas.');
      } catch (e) { toast('Sem conexão agora. Tente de novo.'); }
      finally { CL.busy = false; render(); }
    },
    'group-join': () => { const code = String(UI.draft.joincode || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (code.length !== 6) { toast('O código do convite tem 6 letras e números.'); return; } UI.pending = { kind: 'invite', code }; UI.inviteError = ''; UI.draft.name = S.settings.name; openSheet('invite'); },
    'invite-copy': async () => { const ok = await copyText(inviteLink(CL.group.invite_code)); toast(ok ? 'Link do convite copiado' : 'Não deu para copiar.'); },
    'invite-share': async () => {
      const url = inviteLink(CL.group.invite_code);
      try { if (navigator.share) { await navigator.share({ title: 'LUPA', text: `Entra no grupo ${CL.group.name} na LUPA e bora competir nos treinos!`, url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
      const ok = await copyText(url); toast(ok ? 'Link do convite copiado' : 'Não deu para compartilhar.');
    },
    'rank-mode': el => { CL.rankMode = el.dataset.v; CL.ranking = null; render(); loadRanking().then(render); },
    'welcome-start': () => { S.settings.name = String(UI.draft.name || '').trim(); save(); UI.draft.name = undefined; UI.sheet = null; UI.fresh = false; render(); cloudInit(); },
    'recover-go': async () => {
      if (!NV) return;
      UI.recoverError = '';
      try {
        await NV.login(UI.draft.recover || '');
        UI.fresh = false;
        const got = await cloudPull(true);
        await cloudRefresh();
        UI.sheet = null; UI.draft.recover = ''; UI.date = todayISO();
        render(); syncPhotos();
        toast(got ? 'Tudo recuperado' : 'Conta conectada');
      } catch (e) { UI.recoverError = e.message; renderSheet(); }
    },
    'do-confirm': el => {
      const what = el.dataset.what;
      if (what === 'reset-day') { const r = dayW(UI.date); r.checks = {}; r.sets = {}; save(); UI.openEx = null; toast('Checks do dia desmarcados'); }
      if (what === 'wipe') { const ids = shapeSessions().flatMap(x => Object.values(x.photos || {})); cloudForgetPhotos(ids); if (NV && NV.account()) NV.del('shape_photos', `user_id=eq.${NV.account().user_id}`).catch(() => {}); const keep = { ...S.settings }; S = freshState(); S.settings = keep; S.plan = null; save(); writeNow(); wipePhotos(); UI.collage = null; UI.date = todayISO(); toast('Registros apagados'); }
      if (what === 'shape-del') { const sd = shapeData(), sess = sd.sessions.find(x => x.date === UI.sheet.date); if (sess) { cloudForgetPhotos(Object.values(sess.photos || {}), sess.date); Object.values(sess.photos || {}).forEach(id => { photoDel(id).catch(() => {}); const u = PHOTO_URLS.get(id); if (u) { URL.revokeObjectURL(u); PHOTO_URLS.delete(id); } }); sd.sessions = sd.sessions.filter(x => x !== sess); save(); UI.collage = null; toast('Fotos apagadas'); } }
      if (what === 'cycle-reset') { S.plan = null; save(); toast('Ciclo original de volta'); }
      if (what === 'water-reset') { dayW(UI.date).water = []; save(); }
      if (what === 'group-leave' && NV) NV.rpc('leave_group').then(() => { CL.group = null; CL.ranking = null; render(); toast('Você saiu do grupo'); }).catch(() => toast('Sem conexão agora. Tente de novo.'));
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
    else if (f === 'cmp.pos') { setCmpPos(Number(v)); return; }
    else if (f === 'cmp.a' || f === 'cmp.b') { cmpState()[f.slice(4)] = v; UI.collage = null; return; }
    else if (f.startsWith('draft.')) { UI.draft[f.slice(6)] = v; return; }
    save();
  }

  /* ---------- eventos ---------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const fn = ACTIONS[el.dataset.act];
    if (fn) {
      e.preventDefault();
      if ('closesheet' in el.dataset && UI.sheet) { UI.sheet = null; renderSheet(); }
      const before = pointsSnapshot(), out = fn(el, e);
      if (out && typeof out.then === 'function') out.then(() => celebrate(before)); else celebrate(before);
    }
  });
  document.addEventListener('input', e => { if (e.target.dataset && e.target.dataset.field) setField(e.target); });
  document.addEventListener('change', e => {
    const el = e.target;
    if (el.matches && el.matches('[data-shape-file]')) { const f = el.files && el.files[0]; el.value = ''; shapeFromFile(f); return; }
    if (!el.dataset || !el.dataset.field) return;
    setField(el);
    if (!('norender' in el.dataset)) render();
    else if (el.dataset.field === 'set.name') { $('#band').innerHTML = `<div class="wrap">${BANDS[UI.tab]()}</div>`; }
  });
  document.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.disc) UI.disc[d.dataset.disc] = d.open; }, true);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (SH) { shapeClose(); return; }
    if (UI.sheet) { closeSheet(); return; }
    if (R && R.done) closeRun();
  });
  window.addEventListener('hashchange', () => {
    if (takeHashAction()) { setTab(location.hash.slice(1)); openSheet('invite'); return; }
    const t = location.hash.slice(1); if (VIEWS[t] && t !== UI.tab) setTab(t);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') { if (SH && SH.stream) camStop(); return; }
    if (SH && SH.step === 'pose' && !SH.shot && !SH.stream) camStart();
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
  askPersist();
  UI.lastToday = todayISO();
  UI.fresh = !!(NV && !hadStore && !NV.account());
  const hadAction = takeHashAction();
  const startTab = location.hash.slice(1);
  UI.tab = VIEWS[startTab] ? startTab : 'hoje';
  render();
  if (hadAction) openSheet('invite');
  else if (UI.fresh) openSheet('welcome');
  cloudInit();
  window.addEventListener('online', () => cloudInit());
  window.LUPA = { state: () => S, cloud: () => CL, version: '3' };
})();
