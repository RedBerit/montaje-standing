// service worker de la app de montaje · versión 1-09f57361
const V = 'montaje-1-09f57361', BASE = ["./", "index.html", "datos.json", "manifest.webmanifest", "icono-192-06687c81.png", "icono-180-e718b43e.png", "miniatura.png", "planos/city360-monrabal-plano16.jpg", "planos/city360-semac-plano16.jpg", "planos/enomaq27-donaldson-01.jpg", "planos/enomaq27-donaldson-02.jpg", "planos/enomaq27-donaldson-03.jpg", "planos/enomaq27-donaldson-04.jpg", "planos/enomaq27-donaldson-05.jpg", "planos/enomaq27-donaldson-06.jpg", "planos/enomaq27-donaldson-07.jpg", "planos/enomaq27-donaldson-08.jpg", "planos/enomaq27-foss-iberia-01.jpg", "planos/enomaq27-foss-iberia-02.jpg", "planos/enomaq27-foss-iberia-03.jpg", "planos/enomaq27-foss-iberia-04.jpg", "planos/enomaq27-foss-iberia-05.jpg", "planos/enomaq27-foss-iberia-06.jpg", "planos/enomaq27-foss-iberia-07.jpg", "planos/enomaq27-foss-iberia-08.jpg", "planos/enomaq27-foss-iberia-09.jpg", "planos/enomaq27-foss-iberia-10.jpg", "planos/enomaq27-foss-iberia-11.jpg", "planos/enomaq27-inoxpa-01.jpg", "planos/enomaq27-inoxpa-02.jpg", "planos/enomaq27-inoxpa-03.jpg", "planos/enomaq27-inoxpa-04.jpg", "planos/enomaq27-inoxpa-05.jpg", "planos/enomaq27-inoxpa-06.jpg", "planos/enomaq27-inoxpa-07.jpg", "planos/smagua27-collados-gh-plano16.jpg", "planos/smagua27-porteca-plano16.jpg"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(BASE))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== 'montaje-ficheros').map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url), datos = u.origin === location.origin && (r.mode === 'navigate' || /\/(index\.html|datos\.json)?$/.test(u.pathname) || u.pathname.endsWith('datos.json'));
  if (datos) {                                         // la red primero: una versión nueva se ve en cuanto hay cobertura
    e.respondWith(fetch(r).then(x => { const y = x.clone(); caches.open(V).then(c => c.put(r, y)); return x; }).catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(x => x || fetch(r).then(y => {   // lo demás, del teléfono si ya está
    if (y.ok && (u.origin === location.origin || /jsdelivr|gstatic|googleapis/.test(u.host))) { const z = y.clone(); caches.open('montaje-ficheros').then(c => c.put(r, z)); }
    return y;
  })));
});
