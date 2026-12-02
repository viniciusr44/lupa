/* LUPA · funciona sem internet depois da primeira visita. Mude VERSAO a cada atualização do app. */
const VERSAO = 'lupa-v8';
const ARQUIVOS = ['./', 'index.html', 'styles.css', 'plano.js', 'app.js', 'lupa-256.jpg', 'lobo.png', 'manifest.webmanifest', 'nuvem.js', 'treinador.html', 'treinador.js', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const fonte = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !fonte) return;
  /* rede primeiro, sempre conferindo com o servidor se há versão nova; cache só sem internet */
  const daRede = fonte ? fetch(req) : fetch(req, { cache: 'no-cache' });
  e.respondWith(
    daRede.then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const copia = res.clone(); caches.open(VERSAO).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
