#!/usr/bin/env node
'use strict';
// Tạo bản web tĩnh (chơi P2P) để đưa lên GitHub Pages.
//   node scripts/build-pages.js [thư-mục-ra]   (mặc định: dist-pages)
// Bản này không cần server: máy chủ phòng chạy luật chơi ngay trong trình duyệt,
// người chơi kết nối với nhau qua WebRTC (PeerJS).
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'dist-pages'));

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}

// 1. Giao diện
fs.rmSync(OUT, { recursive: true, force: true });
copyDir(path.join(ROOT, 'public'), OUT);

// 2. Thư viện PeerJS (đóng gói kèm, không phụ thuộc CDN)
const peerSrc = require.resolve('peerjs/dist/peerjs.min.js', { paths: [ROOT] });
fs.mkdirSync(path.join(OUT, 'js', 'vendor'), { recursive: true });
fs.copyFileSync(peerSrc, path.join(OUT, 'js', 'vendor', 'peerjs.min.js'));

// 3. Bộ máy luật chơi: gói server/rooms.js + server/games/*.js (CommonJS) thành 1 file cho trình duyệt
const modules = ['public/js/season', 'rooms', 'bots', 'cup', 'games/cards', 'games/tienlen', 'games/samloc', 'games/poker', 'games/cangua', 'games/typhu', 'games/baucua', 'games/xidach', 'games/phom', 'games/oanquan', 'games/loto'];
let bundle = `// Tự động tạo từ server/rooms.js và server/games/*.js — đừng sửa tay\n(function () {
  var defs = {}, cache = {};
  function norm(from, req) {
    var parts = from.split('/'); parts.pop();
    req.split('/').forEach(function (p) { if (p === '.' || p === '') return; if (p === '..') parts.pop(); else parts.push(p); });
    return parts.join('/').replace(/\\.js$/, '');
  }
  function load(id) {
    if (cache[id]) return cache[id].exports;
    if (!defs[id]) throw new Error('Không có module ' + id);
    var m = { exports: {} }; cache[id] = m;
    defs[id](m, m.exports, function (r) { return load(norm(id, r)); });
    return m.exports;
  }\n`;
for (const id of modules) {
  const file = id.startsWith('public/') ? path.join(ROOT, id + '.js') : path.join(ROOT, 'server', id + '.js');
  const src = fs.readFileSync(file, 'utf8');
  bundle += `  defs[${JSON.stringify(id)}] = function (module, exports, require) {\n${src}\n};\n`;
}
bundle += `  window.Engine = load('rooms');\n})();\n`;
fs.writeFileSync(path.join(OUT, 'js', 'engine.js'), bundle);

// 3b. Máy chủ chuyển tiếp (TURN) gắn sẵn: biến môi trường VCT_TURN = {"urls":"turn:…","username":"…","credential":"…"}
//     (trên GitHub: Settings → Secrets → Actions → VCT_TURN). Lưu ý: bản web công khai nên ai mở trang cũng đọc được.
if (process.env.VCT_TURN) {
  let turn;
  try { turn = require(path.join(ROOT, 'public', 'js', 'ice.js')).clean(JSON.parse(process.env.VCT_TURN)); } catch (e) { turn = null; }
  if (!turn) throw new Error('VCT_TURN không hợp lệ — cần JSON {"urls":"turn:…","username":"…","credential":"…"}');
  const icePath = path.join(OUT, 'js', 'ice.js');
  const ice = fs.readFileSync(icePath, 'utf8');
  if (!ice.includes('/* BUILD_TURN */ null')) throw new Error('ice.js thiếu chỗ đánh dấu BUILD_TURN');
  fs.writeFileSync(icePath, ice.replace('/* BUILD_TURN */ null', JSON.stringify(turn)));
  console.log('  + gắn sẵn máy chủ chuyển tiếp TURN');
}

// 4. Luật chơi
const RULES = { poker: 'poker.md', tienlen: 'tien-len.md', samloc: 'sam-loc.md', cangua: 'ca-ngua.md', typhu: 'co-ty-phu.md', baucua: 'bau-cua.md', xidach: 'xi-dach.md', phom: 'phom.md', oanquan: 'o-an-quan.md', loto: 'lo-to.md' };
fs.mkdirSync(path.join(OUT, 'rules'), { recursive: true });
for (const [id, f] of Object.entries(RULES)) {
  fs.copyFileSync(path.join(ROOT, 'docs', 'luat-choi', f), path.join(OUT, 'rules', id + '.md'));
}

// 5. index.html: thay Socket.io bằng PeerJS + bộ máy luật chơi
const indexPath = path.join(OUT, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');
const ioTag = '<script src="socket.io/socket.io.js"></script>';
if (!html.includes(ioTag)) throw new Error('Không tìm thấy thẻ socket.io trong index.html');
html = html.replace(ioTag, '<script src="js/vendor/peerjs.min.js"></script>\n  <script src="js/engine.js"></script>');
fs.writeFileSync(indexPath, html);

// 6. Service worker: lưu thêm bộ máy luật chơi + luật, đổi phiên bản theo nội dung để máy khách cập nhật
const swPath = path.join(OUT, 'sw.js');
let sw = fs.readFileSync(swPath, 'utf8');
const extra = ['js/vendor/peerjs.min.js', 'js/engine.js', ...Object.keys(RULES).map((id) => `rules/${id}.md`)];
if (!sw.includes('/* EXTRA */') || !sw.includes("const VERSION = 'dev';")) throw new Error('sw.js thiếu chỗ đánh dấu EXTRA/VERSION');
sw = sw.replace('/* EXTRA */', extra.map((f) => `'${f}',`).join(' '));
const hash = require('crypto').createHash('sha1');
(function walk(dir) {
  for (const f of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f !== 'sw.js') hash.update(f).update(fs.readFileSync(p));
  }
})(OUT);
const ver = hash.digest('hex').slice(0, 10);
sw = sw.replace("const VERSION = 'dev';", `const VERSION = '${ver}';`);
// mã bản dựng: trang tự so với máy chủ để tải lại khi có bản mới
const thuPath = path.join(OUT, 'js', 'thu.js');
const thu = fs.readFileSync(thuPath, 'utf8');
if (!thu.includes("const BUILD = 'dev';")) throw new Error('thu.js thiếu chỗ đánh dấu BUILD');
fs.writeFileSync(thuPath, thu.replace("const BUILD = 'dev';", `const BUILD = '${ver}';`));
fs.writeFileSync(path.join(OUT, 'version.txt'), ver + '\n');
fs.writeFileSync(swPath, sw);

// 7. GitHub Pages: không xử lý Jekyll
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

console.log('✅ Đã tạo bản web tĩnh tại', path.relative(process.cwd(), OUT) || '.');
