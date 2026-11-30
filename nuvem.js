/* LUPA · conexão com o servidor (Supabase), sem bibliotecas.
   Usado pelo app (index.html) e pelo painel do treinador (treinador.html).
   Cada pessoa tem uma conta criada pelo próprio app: ninguém digita e-mail nem senha.
   O "código de recuperação" é a chave da conta: com ele, a conta abre em qualquer aparelho. */
(() => {
  'use strict';
  const CFG = window.LUPA_NUVEM;
  if (!CFG || !CFG.url || !CFG.key || !window.fetch || !window.crypto || !crypto.subtle) { window.LupaNuvem = null; return; }

  const KEY = CFG.accountKey || 'lupa-conta-v1';
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const enc = new TextEncoder();
  const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');

  const normalize = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const valid = c => /^[A-HJ-NP-Z2-9]{16}$/.test(normalize(c));
  const pretty = c => (normalize(c).match(/.{1,4}/g) || []).join('-');
  function newCode() {
    const r = crypto.getRandomValues(new Uint8Array(16));
    let s = '';
    for (const b of r) s += ABC[b % 32];
    return s;
  }
  async function creds(code) {
    const c = normalize(code);
    return { email: `${(await sha(`lupa-id:${c}`)).slice(0, 24)}@contas.lupa.app`, password: await sha(`lupa-pw:${c}`) };
  }

  let acc = null;
  try { acc = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { acc = null; }
  const write = () => { try { if (acc) localStorage.setItem(KEY, JSON.stringify(acc)); else localStorage.removeItem(KEY); } catch (e) { /* sem armazenamento */ } };

  async function authCall(path, body) {
    const r = await fetch(`${CFG.url}/auth/v1/${path}`, { method: 'POST', headers: { apikey: CFG.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(j.msg || j.error_description || j.message || `erro ${r.status}`); e.status = r.status; throw e; }
    return j;
  }
  function keep(s, code) {
    acc = { code: normalize(code || (acc && acc.code)), user_id: s.user.id, access_token: s.access_token, refresh_token: s.refresh_token, expires_at: Date.now() + ((s.expires_in || 3600) - 120) * 1000 };
    write();
    return acc;
  }
  async function create(name) {
    const code = newCode(), { email, password } = await creds(code);
    const s = await authCall('signup', { email, password, data: { name: name || '' } });
    if (!s.access_token) throw new Error('a conta não abriu');
    return keep(s, code);
  }
  async function login(code) {
    if (!valid(code)) throw new Error('Esse código não está certo. Confira as letras e os números.');
    const { email, password } = await creds(code);
    try { return keep(await authCall('token?grant_type=password', { email, password }), code); }
    catch (e) { if (e.status === 400) throw new Error('Não achei nenhuma conta com esse código.'); throw e; }
  }
  let refreshing = null;
  async function token() {
    if (!acc) throw new Error('sem conta');
    if (Date.now() < acc.expires_at) return acc.access_token;
    if (!refreshing) {
      refreshing = (async () => {
        try { keep(await authCall('token?grant_type=refresh_token', { refresh_token: acc.refresh_token })); }
        catch (e) { await login(acc.code); }
      })().finally(() => { refreshing = null; });
    }
    await refreshing;
    return acc.access_token;
  }

  async function rest(path, opts = {}) {
    const t = await token();
    const r = await fetch(`${CFG.url}/rest/v1/${path}`, {
      method: opts.method || 'GET', keepalive: !!opts.keepalive,
      headers: { apikey: CFG.key, Authorization: `Bearer ${t}`, 'Content-Type': 'application/json', ...(opts.headers || {}) },
      body: opts.body === undefined ? undefined : JSON.stringify(opts.body)
    });
    const txt = await r.text();
    let j = null;
    try { j = txt ? JSON.parse(txt) : null; } catch (e) { j = txt; }
    if (!r.ok) { const e = new Error((j && (j.message || j.hint)) || `erro ${r.status}`); e.status = r.status; throw e; }
    return j;
  }
  const select = (table, query) => rest(`${table}?${query}`);
  const upsert = (table, rows, onConflict, keepalive) => rest(`${table}${onConflict ? `?on_conflict=${onConflict}` : ''}`, { method: 'POST', body: rows, keepalive, headers: { Prefer: 'resolution=merge-duplicates,return=minimal' } });
  const patch = (table, query, body) => rest(`${table}?${query}`, { method: 'PATCH', body, headers: { Prefer: 'return=minimal' } });
  const del = (table, query) => rest(`${table}?${query}`, { method: 'DELETE', headers: { Prefer: 'return=minimal' } });
  const rpc = (fn, args = {}) => rest(`rpc/${fn}`, { method: 'POST', body: args });

  async function upload(path, blob) {
    const t = await token();
    const r = await fetch(`${CFG.url}/storage/v1/object/checkshape/${path}`, { method: 'POST', headers: { apikey: CFG.key, Authorization: `Bearer ${t}`, 'Content-Type': 'image/jpeg', 'x-upsert': 'true' }, body: blob });
    if (!r.ok) throw new Error(`a foto não subiu (${r.status})`);
  }
  async function download(path) {
    const t = await token();
    const r = await fetch(`${CFG.url}/storage/v1/object/authenticated/checkshape/${path}`, { headers: { apikey: CFG.key, Authorization: `Bearer ${t}` } });
    if (!r.ok) throw new Error(`a foto não baixou (${r.status})`);
    return r.blob();
  }
  async function remove(paths) {
    const t = await token();
    await fetch(`${CFG.url}/storage/v1/object/checkshape`, { method: 'DELETE', headers: { apikey: CFG.key, Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ prefixes: paths }) });
  }

  window.LupaNuvem = {
    account: () => acc,
    code: () => (acc ? pretty(acc.code) : ''),
    create, login, token,
    forget: () => { acc = null; write(); },
    select, upsert, patch, del, rpc, upload, download, remove,
    normalize, valid, pretty
  };
})();
