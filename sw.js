/* Приложение «Свято-Пантелеимонов монастырь» (ставится прямо с сайта, без магазина приложений).
   Здесь хранится только оболочка: заставка, герб, значки. Сам сайт (Google) и снимки идут мимо — они всегда свежие.
   Без связи открывается сохранённая оболочка или страница «Нет связи с интернетом». */
const CACHE = 'filox-shell-v6';   // Папа 10.12: v6 — главная для приложения из сети
const SITE = 'filox-site-v1';   // файлы самого сайта (/s/…): у каждого в имени отпечаток
/* у каждой части сайта держим две последние копии (нынешнюю и прежнюю), остальные — удаляем */
const prune = (c, path) => {
  const base = path.replace(/\.[0-9a-f]{10}\.bin$/, '');
  return c.keys().then(ks => { const same = ks.filter(q => new URL(q.url).pathname.replace(/\.[0-9a-f]{10}\.bin$/, '') === base); return Promise.all(same.slice(0, Math.max(0, same.length - 2)).map(q => c.delete(q))); }).catch(() => {});
};
const APPS = { '/arch/': 1, '/sluzhba/': 1, '/workers/': 1 };   // рабочие приложения братии: открываются и без связи
const APP_WAIT = 3000;
const KEEP = ['filox-off'];   // копии экранов архондарика и службы для работы без связи — их кладут сами приложения
const SHELL = ['/', '/app/', '/logo.webp', '/manifest.webmanifest', '/app/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/icon-maskable-512.png', '/apple-touch-icon.png', '/favicon-32.png', '/offline.html'];
/* страницы-оболочки: главная и приложения (/app/, /arch/, /sluzhba/, /workers/) — без связи открываются сохранённые */
const SHELL_PAGE = { '/': '/', '/index.html': '/', '/el/': '/el/', '/el/index.html': '/el/', '/en/': '/en/', '/en/index.html': '/en/', '/uk/': '/uk/', '/uk/index.html': '/uk/', '/sr/': '/sr/', '/sr/index.html': '/sr/', '/ro/': '/ro/', '/ro/index.html': '/ro/', '/de/': '/de/', '/de/index.html': '/de/', '/fr/': '/fr/', '/fr/index.html': '/fr/', '/ka/': '/ka/', '/ka/index.html': '/ka/', '/app/': '/app/', '/app/index.html': '/app/', '/arch/': '/arch/', '/arch/index.html': '/arch/',
  '/sluzhba/': '/sluzhba/', '/sluzhba/index.html': '/sluzhba/', '/workers/': '/workers/', '/workers/index.html': '/workers/' };
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== SITE && KEEP.indexOf(k) < 0).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return;
  if (r.mode === 'navigate' || SHELL_PAGE[u.pathname]) {   // Папа 10.12: и запрос страницы из приложения (/app/ → fetch('/')) — из сети
    // страница — всегда из сети (свежая); без связи — сохранённая оболочка
    const key = SHELL_PAGE[u.pathname];
    /* Папа 22.12, 08:09: с Google открывалась пустая страница и стояла. С 21.12 страница отдавалась браузеру только ПОСЛЕ того,
       как вся (2,6 МБ) скачается и ляжет в память, — до тех пор экран пустой. Теперь — как раньше: страница сразу идёт на экран,
       а копия в память кладётся параллельно (sw живёт, пока не положит). */
    let saved_ = null; e.waitUntil(new Promise(ok => { saved_ = ok; }));
    const net = fetch(r).then(res => {
      if (res.ok && key) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {}).then(saved_); }
      else saved_();
      return res;
    }, err => { saved_(); throw err; });
    const saved = () => (key ? caches.match(key) : Promise.resolve(null)).catch(() => null);
    if (APPS[key]) {
      /* Папа 21.12: в архондарике нет интернета, сигнал слабый — телефон «в сети», а ответа нет, и приложение не открывалось.
         Рабочие приложения: ждём сеть не дольше 3 секунд, дальше — сохранённая копия; свежая, если дойдёт, сама ляжет в память.
         Сервер ответил ошибкой — тоже сохранённая копия. */
      e.respondWith(new Promise(resolve => {
        let done = false, tm = 0;
        const give = x => { if (!done && x) { done = true; clearTimeout(tm); resolve(x); } };
        tm = setTimeout(() => saved().then(give), APP_WAIT);
        net.then(res => (res.ok || res.type === 'opaqueredirect' || (res.status >= 300 && res.status < 400) ? give(res) : saved().then(m => give(m || res))),
          () => saved().then(m => m || caches.match('/offline.html')).then(m => give(m || Response.error())));
      }));
      return;
    }
    e.respondWith(net.catch(() => saved().then(m => m || caches.match('/offline.html'))));
    return;
  }
  if (u.pathname.indexOf('/s/') === 0) {
    /* части сайта: раз скачанный файл больше не меняется — сразу из памяти, без сети */
    e.respondWith(caches.open(SITE).then(c => c.match(r).then(m => m || fetch(r).then(res => {
      if (res.ok) c.put(r, res.clone()).then(() => prune(c, u.pathname));
      return res;
    }))));
    return;
  }
  if (SHELL.indexOf(u.pathname) < 0) return;
  e.respondWith(caches.match(r).then(m => m || fetch(r)));
});
