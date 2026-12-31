// Service worker: cho phép cài lên màn hình chính và mở được khi không có mạng.
// Chiến lược "mạng trước": luôn lấy bản mới nhất khi có mạng (không lo kẹt bản cũ),
// mất mạng / mạng quá chậm thì dùng bản đã lưu. Chơi với máy chạy hoàn toàn offline.
const VERSION = 'dev'; // scripts/build-pages.js thay bằng mã băm nội dung
const CACHE = 'vct-' + VERSION;
const CORE = [
  './', 'index.html', 'manifest.webmanifest',
  'css/style.css', 'css/depth.css', 'css/iso.css', 'js/iso.js', 'img/tham-doc.webp', 'img/tham-ngang.webp',
  'js/ice.js', 'js/net.js', 'js/sound.js', 'js/thu.js', 'js/particles.js', 'js/season.js', 'js/avatar.js', 'js/emotions.js', 'js/art.js', 'js/ui.js', 'js/fx.js', 'js/table3d.js', 'js/chars3d.js', 'models/human.bin', 'js/table3d-engine.js',
  'js/games/tienlen.js', 'js/games/samloc.js', 'js/games/poker.js', 'js/games/cangua.js', 'js/games/typhu.js', 'js/games/baucua.js', 'js/games/xidach.js', 'js/games/phom.js', 'js/games/oanquan.js', 'js/games/loto.js',
  'js/tour.js', 'js/stats.js', 'js/replay.js', 'js/cup.js', 'js/app.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  /* EXTRA */
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
const FONT_CACHE = 'vct-fonts';
const NAV_TIMEOUT = 3500;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('vct-') && k !== CACHE && k !== FONT_CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function fromCache(req) {
  return caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined));
}

function networkFirst(req) {
  // hỏi lại máy chủ xem tệp có đổi không (GitHub Pages cho trình duyệt giữ bản cũ 10 phút, dễ lẫn mã cũ với mới)
  const net = fetch(req, req.mode === 'navigate' ? undefined : { cache: 'no-cache' }).then((res) => {
    if (res.ok && res.type === 'basic') {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
    }
    return res;
  });
  // Trang chính: mạng chập chờn quá lâu thì mở bản đã lưu cho nhanh
  const timed = req.mode === 'navigate'
    ? Promise.race([net, new Promise((resolve, reject) => setTimeout(() => fromCache(req).then((r) => (r ? resolve(r) : net.then(resolve, reject))), NAV_TIMEOUT))])
    : net;
  return timed.catch(() => fromCache(req).then((r) => r || Response.error()));
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (url.pathname.includes('/socket.io/') || url.pathname.endsWith('/version.txt')) return; // kết nối thời gian thực: không đụng tới
    e.respondWith(networkFirst(req));
  } else if (FONT_HOSTS.includes(url.hostname)) {
    // Phông chữ: lưu lần đầu rồi dùng mãi
    e.respondWith(caches.open(FONT_CACHE).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok || res.type === 'opaque') c.put(req, res.clone());
      return res;
    }))));
  }
});
