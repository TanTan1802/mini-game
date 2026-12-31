{
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let prefs = {}; try { prefs = JSON.parse(localStorage.getItem('tet')) || {}; } catch { /* bỏ qua */ }
prefs.av = AVATARS.includes(prefs.av) ? prefs.av : AVATARS[Math.floor(Math.random() * 12)];
prefs.sound ??= true; prefs.name = cleanText(prefs.name, 14); Snd.on = prefs.sound;
const save = () => { try { localStorage.setItem('tet', JSON.stringify(prefs)); } catch { /* bỏ qua */ } };
let net = null, S = null, me = null, status = null, solo = false, arena = null, full = null, table = null;
const invited = cleanText(new URLSearchParams(location.search).get('phong'), 8).toUpperCase().replace(/[^A-Z0-9]/g, '');
addEventListener('pointerdown', () => Snd.wake()); addEventListener('keydown', () => Snd.wake());

/* ---------- pháo hoa ---------- */
const cv = $('#fw'), cx = cv.getContext('2d'); let sparks = [], raf = 0;
const boom = (x = .2 + Math.random() * .6, y = .15 + Math.random() * .3) => {
  Snd.boom(); if (calm) return;
  if (cv.width !== innerWidth || cv.height !== innerHeight) { cv.width = innerWidth; cv.height = innerHeight; }
  const c = ['#ffd84a', '#ff9db0', '#fff', '#ff6a3d', '#8fe388'], a = c[Math.floor(Math.random() * 5)], b = c[Math.floor(Math.random() * 5)];
  for (let i = 0; i < 70 && sparks.length < 700; i++) { const t = Math.random() * 6.283, v = 1.5 + Math.random() * 5; sparks.push({ x: x * cv.width, y: y * cv.height, vx: Math.cos(t) * v, vy: Math.sin(t) * v, l: 1, c: i % 2 ? a : b }); }
  if (!raf) raf = requestAnimationFrame(frame);
};
function frame() {
  cx.clearRect(0, 0, cv.width, cv.height);
  sparks = sparks.filter(p => (p.l -= .016) > 0);
  for (const p of sparks) { p.x += p.vx; p.y += p.vy; p.vx *= .98; p.vy = p.vy * .98 + .06; cx.globalAlpha = p.l; cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 2.6, 0, 6.3); cx.fill(); }
  raf = sparks.length ? requestAnimationFrame(frame) : 0;
}

let toastT;
const toast = t => { $('#toast').textContent = t; $('#toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('#toast').classList.remove('on'), 2600); };
const dlg = $('#dlg');
const modal = html => { dlg.innerHTML = html + '<button class="btn" data-a="close">Đóng</button>'; if (!dlg.open) dlg.showModal(); };

/* ---------- màn hình ngoài ---------- */
const countdown = () => {
  const d = GIAO_THUA - Date.now();
  if (d <= 0) return '<strong>Chúc mừng năm mới Đinh Mùi!</strong>';
  const s = Math.floor(d / 1000), p = n => String(n).padStart(2, '0');
  return `Còn <strong>${Math.floor(s / 86400)}</strong> ngày <strong>${p(Math.floor(s / 3600) % 24)}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}</strong> nữa là giao thừa`;
};
function home(note = '') {
  endPlay(); closeTable(); net = S = me = full = null; status = null; dlg.open && dlg.close();
  app.className = 'home';
  app.innerHTML = `<header>${HERO}</header><section class="door"><h1>Xì dách Tết</h1><p class="sub">Nặn bài, xét bài, chọc nhau cả phòng.</p><p id="cd" class="cd">${countdown()}</p>
    ${note ? `<p class="note" role="alert">${esc(note)}</p>` : ''}
    <form id="join"><label for="name">Tên của bạn</label><input id="name" maxlength="14" autocomplete="nickname" placeholder="Ví dụ: Tí" value="${esc(prefs.name)}">
    <fieldset><legend>Chọn con giáp</legend><div class="avs">${AVATARS.map(a => `<button type="button" data-a="av" data-v="${a}" aria-pressed="${a === prefs.av}">${a}</button>`).join('')}</div></fieldset>
    ${window.TET_DEMO ? '<button type="button" class="btn big" data-a="solo">Chơi ngay với máy</button><p class="fine">Đây là bản xem trước để chơi một mình. Chơi chung cần mở app từ GitHub Pages.</p>' : invited ? `<button class="btn big" data-k="go">Vào phòng ${esc(invited)}</button><button type="button" class="link" data-a="host">Tự mở phòng mới</button>`
      : `<button type="button" class="btn big" data-a="host">Mở phòng mời bạn bè</button><div class="code"><input id="code" maxlength="5" autocapitalize="characters" autocomplete="off" aria-label="Mã phòng" placeholder="Mã phòng"><button class="btn alt">Vào phòng</button></div>`}
    ${window.TET_DEMO ? '' : '<button type="button" class="link" data-a="solo">Chơi với máy</button>'}</form>
    <p class="fine">Mỗi phòng tối đa ${MAX_PLAYERS} người. Chỉ tính điểm cho vui, không dùng tiền.</p></section>`;
}
const cb = {
  me: id => { me = id; draw(); },
  state(s) { const old = S?.phase; S = s; if (s.phase !== 'play') endPlay(); if (s.phase === 'end' && (old === 'play' || old === 'xi')) { Snd.win(); boom(.3); setTimeout(() => boom(.7), 350); setTimeout(() => boom(.5), 700); } draw(); },
  tick(k) { if (k.xi) table?.fun(k); else if (k.full) { full = k; play(); } else arena?.tick(k); },
  status: t => { status = t; draw(); },
  fail: t => { store.del('guest'); home(t); },
};
function readMe() {
  prefs.name = cleanText($('#name').value, 14);
  if (!prefs.name) { toast('Bạn nhập tên trước nhé'); $('#name').focus(); return null; }
  save(); return { name: prefs.name, av: prefs.av };
}
function start(kind, code, saved = null) {
  const who = readMe(); if (!who) return;
  if (kind !== 'solo' && !window.RTCPeerConnection) return home('Trình duyệt này không hỗ trợ chơi chung. Hãy mở link bằng Chrome hoặc Safari.');
  endPlay(); closeTable(); S = me = full = null; solo = kind === 'solo'; app.className = 'room'; app.innerHTML = '<div id="top"></div><section id="stage"><p class="loading">Đang vào phòng…</p></section>';
  scrollTo(0, 0);
  if (kind === 'guest') { store.set('guest', code); net = new GuestNet(code, who, cb); } else net = new HostNet(who, cb, { solo, saved });
  if (solo) net.send({ t: 'go' }); draw();
}
const link = () => location.origin + location.pathname + '?phong=' + S.code;

/* ---------- sân đấu ---------- */
function play() {
  if (!me || !full) return;
  if (!arena) {
    dlg.open && dlg.close(); document.body.classList.add('playing'); app.className = 'game';
    app.innerHTML = `<header id="hud"><button class="ghost" data-a="leave">Thoát</button><ul id="rank"></ul><div id="time">80</div></header><div id="view"><canvas aria-label="Sân đấu lì xì"></canvas></div>
      <div id="pad"><div id="says">${TAUNTS.map((t, i) => `<button data-g="y" data-v="${i}">${t}</button>`).join('')}</div><p class="keys">Chạy: phím mũi tên hoặc WASD. Húc: phím cách. Dùng đồ: E. Chọc: 1 đến 5.</p><p class="drag">Kéo ngón tay<br>để chạy</p><button id="bu" data-g="u"><b>Chưa có đồ</b></button><button id="bd" data-g="d">Húc!</button></div><div id="knob" hidden><i></i></div>`;
    arena = new Arena(app, m => net?.send(m), calm);
  }
  arena.reset(full, me);
}
function endPlay() { if (!arena) { full = null; return; } arena.stop(); arena = null; full = null; document.body.classList.remove('playing'); app.className = 'room'; app.innerHTML = '<div id="top"></div><section id="stage"></section>'; scrollTo(0, 0); }

function closeTable() { table?.stop(); table = null; }

/* ---------- phòng chờ và kết quả ---------- */
const cache = new WeakMap();
const put = (sel, html) => { const el = $(sel); if (!el || cache.get(el) === html) return; const k = el.contains(document.activeElement) && document.activeElement.dataset.k; el.innerHTML = html; cache.set(el, html); if (k) el.querySelector(`[data-k="${k}"]`)?.focus({ preventScroll: true }); };
function draw() {
  if (arena) return;
  if (S?.phase === 'xi' && S.xi && me) {
    if (!table) { dlg.open && dlg.close(); app.className = 'xi'; table = new Table(app, m => net?.send(m), { solo, calm, boom }); scrollTo(0, 0); }
    return table.update(S.xi, S, me, status);
  }
  if (table && S?.phase !== 'xi') { closeTable(); app.className = 'room'; app.innerHTML = '<div id="top"></div><section id="stage"></section>'; scrollTo(0, 0); }
  if (full && me && S?.phase === 'play') return play();
  if (app.className !== 'room') return;
  put('#top', `<button class="ghost" data-a="leave">Thoát</button><div class="rc">${solo ? '<b>Chơi với máy</b>' : S ? `Phòng<b>${esc(S.code)}</b>` : ''}</div><button class="ghost" data-a="sound" aria-pressed="${prefs.sound}">${prefs.sound ? 'Tắt tiếng' : 'Bật tiếng'}</button>${solo || !S ? '' : '<button class="btn" data-a="invite">Mời bạn</button>'}${status ? `<p class="st" role="status">${esc(status)}</p>` : ''}`);
  if (!S || !me || !S.players[me]) return;
  put('#stage', S.phase === 'end' && S.res ? result() : lobby());
}
const go = t => me === S.host ? `<button class="btn big" data-a="go" data-k="go">${t}</button>` : `<p class="hint">Chờ ${esc(S.players[S.host]?.name || 'chủ phòng')} bắt đầu…</p>`;
const bots = () => me !== S.host || solo ? '' : `<div class="row bots"><span>Thêm máy cho đông vui</span><button class="chip" data-a="bots" data-v="-1" data-k="b-" aria-label="Bớt máy">−</button><b>${S.bots}</b><button class="chip" data-a="bots" data-v="1" data-k="b+" aria-label="Thêm máy">+</button></div>`;
const lobby = () => `<div class="yard">${Object.entries(S.players).map(([id, p]) => `<div class="pl${id === me ? ' me' : ''}${p.on ? '' : ' off'}"><span>${p.av}</span><b>${esc(p.name)}</b><i>${!p.on ? 'mất kết nối' : id === S.host ? 'Chủ phòng' : p.wins ? `Thắng ${p.wins}` : 'Sẵn sàng'}</i></div>`).join('')}</div>
  ${host() ? `<div class="modes">${MODES.map(([k, a, b]) => `<button data-a="mode" data-v="${k}" data-k="${k}" aria-pressed="${S.mode === k}"><b>${a}</b>${b}</button>`).join('')}</div>` : `<p class="hint">Trò đang chọn: ${MODES.find(m => m[0] === S.mode)[1]}</p>`}${bots()}${go(S.mode === 'xi' ? 'Chia bài' : 'Bắt đầu trận 80 giây')}
  ${S.mode === 'xi' ? HOWXI : HOWLI()}`;
const MODES = [['xi', 'Xì dách', 'Nặn bài, xét bài'], ['lixi', 'Đại chiến lì xì', 'Chạy nhảy giải lao']], host = () => me === S.host;
const HOWXI = `<div class="how"><h2>Luật nhanh</h2><p>Rút bài sao cho gần 21 điểm nhất mà không quá. Mỗi ván một người làm cái, xoay vòng.</p><p>Người chơi đủ 16 điểm mới được dằn. Cái đủ 15 điểm mới được xét.</p><p>Át tính 11, 10 hoặc 1 khi có 2 lá; 10 hoặc 1 khi có 3 lá; từ 4 lá trở lên tính 1.</p><p><span><b>Xì bàn</b> (2 Át) ăn 3 lần cược. <b>Xì dách</b> (Át và lá 10 hoặc hình) và <b>ngũ linh</b> (5 lá không quá 21) ăn 2 lần.</span></p><p>Quắc thì cứ giữ mặt tỉnh: cái chưa xét thì chưa ai biết. Cái cũng quắc là hoà.</p><p>Chạm vào một người để ném dép, pháo hay bánh chưng.</p></div>`;
const HOWLI = () => `  <div class="how"><h2>Cách chơi</h2><p><span class="ic">${pic('e1')}</span>Nhặt lì xì. Ôm càng nhiều chạy càng chậm. Bao vàng được 5, giấy nợ mất 3.</p><p><span class="ic">${pic('co')}</span>Né cô Bảy. Cô tóm được là đứng nghe hỏi thăm và mất lì xì.</p>${Object.entries(ITEMS).map(([k, [a, b]]) => `<p><span class="ic">${pic(k)}</span><span><b>${a}:</b> ${b}.</span></p>`).join('')}</div>`;
function result() {
  const r = S.res, w = r.row[0], big = Math.max(1, w.score), xi = S.mode === 'xi', title = xi ? 'thần bài năm mới' : 'đại gia năm mới';
  const f = !r.cards ? '' : r.done != null ? `<div class="pen"><h2>Hình phạt cho ${esc(r.loseName)}</h2><p class="deal">${FORFEITS[r.cards[r.done]]}</p></div>`
    : r.win === me ? `<div class="pen"><h2>Chọn hình phạt cho ${esc(r.loseName)}</h2><div class="opts">${r.cards.map((c, i) => `<button data-a="pick" data-v="${i}" data-k="f${i}">${FORFEITS[c]}</button>`).join('')}</div></div>`
    : `<div class="pen"><h2>${r.lose === me ? 'Bạn đội sổ!' : `${esc(r.loseName)} đội sổ!`}</h2><p>${esc(r.winName)} đang chọn hình phạt…</p></div>`;
  return `<div class="champ"><span>${w.av}</span><h2>${w.pid === me ? `Bạn là ${title}!` : `${esc(w.name)} là ${title}!`}</h2></div>
    <ol class="board">${r.row.map((p, i) => `<li class="${p.pid === me ? 'me' : ''}"><span class="no">${i + 1}</span><span class="nm">${p.av} ${esc(p.name)}</span><span class="bar"><i style="width:${Math.max(0, Math.round(p.score / big * 100))}%"></i></span><b>${p.score}</b></li>`).join('')}</ol>
    ${f}${r.tags.length ? `<div class="tags">${r.tags.map(([t, n, a, x, u]) => `<p><b>${t}</b>${a} ${esc(n)} <i>${x} ${u}</i></p>`).join('')}</div>` : ''}${bots()}${go('Chơi lại từ đầu')}${host() ? '<button class="link" data-a="mode" data-v="' + S.mode + '">Về phòng chờ, đổi trò</button>' : ''}`;
}
setInterval(() => { const cd = $('#cd'); if (cd) cd.innerHTML = countdown(); }, 500);

/* ---------- thao tác ---------- */
function invite() {
  const q = qrcode(0, 'M'); q.addData(link()); q.make();
  modal(`<h2>Mời bạn vào phòng ${esc(S.code)}</h2><div class="qr">${q.createSvgTag({ cellSize: 5, margin: 10, scalable: true })}</div><p class="url">${esc(link())}</p>
    <div class="row">${navigator.share ? '<button class="btn" data-a="share">Gửi link</button>' : ''}<button class="btn alt" data-a="copy">Chép link</button></div><p class="fine">Bạn là chủ phòng thì giữ app mở trong lúc chơi, vì phòng chạy trên máy của bạn.</p>`);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  const v = b.dataset.v, send = m => net?.send(m);
  ({
    av() { prefs.av = v; document.querySelectorAll('.avs button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
    host: () => start('host'), solo: () => start('solo'),
    leave() {
      if (solo) { net.close(); return home(); }
      modal(`<h2>${me && me === S?.host ? 'Đóng phòng này?' : 'Rời phòng?'}</h2><p>${me && me === S?.host ? 'Mọi người trong phòng cũng sẽ dừng chơi.' : 'Bạn có thể vào lại bằng mã phòng.'}</p><button class="btn danger" data-a="quit">${me && me === S?.host ? 'Đóng phòng' : 'Rời phòng'}</button>`);
    },
    quit() { net?.close(); store.del('guest'); home(); },
    sound() { prefs.sound = Snd.on = !prefs.sound; save(); draw(); },
    invite, close: () => dlg.close(),
    share: () => navigator.share({ title: 'Xì dách Tết', text: `Vào phòng ${S.code} chơi xì dách Tết cùng mình!`, url: link() }).catch(() => {}),
    copy: () => (navigator.clipboard?.writeText(link()) ?? Promise.reject()).then(() => toast('Đã chép link'), () => toast('Không chép được, bạn giữ vào link để chép')),
    go: () => send({ t: 'go' }), mode: () => send({ t: 'mode', m: v }), chot: () => modal('<h2>Chốt sổ tại đây?</h2><p>Cả phòng xem bảng điểm, người nhất chọn hình phạt cho người chót.</p><button class="btn danger" data-a="chotok">Chốt sổ</button>'), chotok() { dlg.close(); send({ t: 'chot' }); }, bots: () => send({ t: 'bots', d: +v }), pick: () => send({ t: 'pick', i: +v }),
  })[b.dataset.a]?.();
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const code = invited || $('#code').value.trim().toUpperCase();
  if (code.length < 5) return toast('Mã phòng gồm 5 ký tự');
  start('guest', code);
});
addEventListener('input', e => { if (e.target.id === 'name') prefs.name = e.target.value; });
document.addEventListener('visibilitychange', () => { if (!document.hidden) net?.wake?.(); });

/* ---------- mở app ---------- */
home();
const saved = store.get('host'), back = store.get('guest');
// Tải lại trang giữa chừng: chủ phòng mở lại đúng phòng cũ, khách tự vào lại
if (saved?.players && prefs.name && (!invited || invited === saved.code)) start('host', null, saved);
else if (back && prefs.name && (!invited || invited === back)) start('guest', back);
}
