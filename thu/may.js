// phục vụ bản tĩnh + nhận nhật ký; trang tự vào ván và tự đánh
const http = require('http'); const fs = require('fs'); const path = require('path'); const D = path.join(__dirname, '..', 'dist-pages');
const T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json', '.webmanifest': 'application/json' };
http.createServer((q, r) => { const u = new URL(q.url, 'http://x'); if (q.method === 'POST') { let b = ''; q.on('data', (x) => { b += x; }); q.on('end', () => { fs.appendFileSync(path.join(__dirname, 'kq', 'log.txt'), b + '\n'); r.end('ok'); }); return; }
  const f = path.join(D, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname)); if (!f.startsWith(D) || !fs.existsSync(f)) { r.statusCode = 404; r.end(); return; }
  r.setHeader('Content-Type', T[path.extname(f)] || 'application/octet-stream'); let b = fs.readFileSync(f); if (f.endsWith('index.html')) b = b.toString().replace('</body>', '<script>' + fs.readFileSync(path.join(__dirname, 'trang.js')) + '</script></body>'); r.end(b); }).listen(4950);
