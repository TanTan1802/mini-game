{
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let prefs = {}; try { prefs = JSON.parse(localStorage.getItem('tet')) || {}; } catch { /* bỏ qua */ }
prefs.av = AVATARS.includes(prefs.av) ? prefs.av : AVATARS[Math.floor(Math.random() * 12)];
prefs.sound ??= true; prefs.name = cleanText(prefs.name, 16);
const save = () => { try { localStorage.setItem('tet', JSON.stringify(prefs)); } catch { /* bỏ qua */ } };

let net = null, S = null, me = null, ends = 0, chip = 5, status = null, solo = false, myAns = {}, seen = {}, synced = false;
const invited = cleanText(new URLSearchParams(location.search).get('phong'), 8).toUpperCase().replace(/[^A-Z0-9]/g, '');

/* ---------- âm thanh & pháo hoa ---------- */
let ac;
const tone = (f, at = 0, d = .18, type = 'triangle', v = .12) => {
  if (!prefs.sound || !ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d);
};
const sfx = {
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .25)),
  lose: () => [330, 262].forEach((f, i) => tone(f, i * .15, .25)),
  shake: () => { for (let i = 0; i < 16; i++) tone(180 + Math.random() * 500, i * .13, .05, 'square', .04); },
  tap: () => tone(620, 0, .07), boom: () => { tone(90, .05, .4, 'sine', .25); tone(1400, .1, .3, 'sine', .03); },
};
addEventListener('pointerdown', () => { ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); });

const cv = $('#fw'), cx = cv.getContext('2d'); let sparks = [], raf = 0;
const boom = (x = .2 + Math.random() * .6, y = .15 + Math.random() * .3) => {
  sfx.boom(); if (calm) return;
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
  net = S = me = null; status = null; dlg.open && dlg.close();
  app.className = 'home';
  app.innerHTML = `<header>${HERO}</header><section class="door"><h1>Tết Vui 2027</h1><p id="cd" class="cd">${countdown()}</p>
    ${note ? `<p class="note" role="alert">${esc(note)}</p>` : ''}
    <form id="join"><label for="name">Tên của bạn</label><input id="name" maxlength="16" autocomplete="nickname" placeholder="Ví dụ: Tí" value="${esc(prefs.name)}">
    <fieldset><legend>Chọn con giáp</legend><div class="avs">${AVATARS.map(a => `<button type="button" data-a="av" data-v="${a}" aria-pressed="${a === prefs.av}">${a}</button>`).join('')}</div></fieldset>
    ${window.TET_DEMO ? '<button type="button" class="btn big" data-a="solo">Chơi thử</button><p class="fine">Đây là bản xem trước để chơi một mình. Chơi chung cần mở app từ GitHub Pages.</p>' : invited ? `<button class="btn big" data-k="go">Vào phòng ${esc(invited)}</button><button type="button" class="link" data-a="host">Tự mở phòng mới</button>`
      : `<button type="button" class="btn big" data-a="host">Mở phòng mời bạn bè</button><div class="code"><input id="code" maxlength="5" autocapitalize="characters" autocomplete="off" aria-label="Mã phòng" placeholder="Mã phòng"><button class="btn alt">Vào phòng</button></div>`}
    ${window.TET_DEMO ? '' : '<button type="button" class="link" data-a="solo">Chơi thử một mình</button>'}</form>
    <p class="fine">Mỗi phòng tối đa ${MAX_PLAYERS} người. Hạt dưa chỉ là điểm chơi cho vui, không quy đổi thành tiền.</p></section>`;
}
const cb = {
  me: id => { me = id; draw(); },
  state: s => { const old = S; S = s; ends = s.left ? Date.now() + s.left : 0; react(old, s); draw(); },
  event: e => e.e === 'fire' && boom(e.x, e.y),
  status: t => { status = t; draw(); },
  fail: t => { store.del('guest'); home(t); },
};
function readMe() {
  prefs.name = cleanText($('#name').value, 16);
  if (!prefs.name) { toast('Bạn nhập tên trước nhé'); $('#name').focus(); return null; }
  save(); return { name: prefs.name, av: prefs.av };
}
function start(kind, code, saved = null) {
  const who = readMe(); if (!who) return;
  if (kind !== 'solo' && !window.RTCPeerConnection) return home('Trình duyệt này không hỗ trợ chơi chung. Hãy mở link bằng Chrome hoặc Safari.');
  S = me = null; synced = false; seen = {}; myAns = {}; solo = kind === 'solo';
  app.className = 'room'; app.innerHTML = '<div id="top"></div><div id="players"></div><nav id="tabs"></nav><section id="stage"><p class="loading">Đang vào phòng…</p></section><section id="chat"><div id="feed" aria-live="polite"></div><div id="quick"></div><form id="wish"><input id="wishx" maxlength="100" autocomplete="off" aria-label="Lời chúc" placeholder="Gửi lời chúc cho cả phòng"><button class="btn">Gửi</button></form></section>';
  $('#quick').innerHTML = `<button data-a="fire" class="fire">Bắn pháo hoa</button>` + WISHES.map(w => `<button data-a="wish" data-v="${esc(w)}">${esc(w)}</button>`).join('');
  scrollTo(0, 0);
  if (kind === 'guest') { store.set('guest', code); net = new GuestNet(code, who, cb); } else net = new HostNet(who, cb, { solo, saved });
  draw();
}
const link = () => location.origin + location.pathname + '?phong=' + S.code;

/* ---------- phản ứng khi trạng thái đổi ---------- */
function react(old, s) {
  if (s.bau.phase !== old?.bau.phase || s.bau.round !== old?.bau.round) {
    if (s.bau.phase === 'roll') { sfx.shake(); const p = $('.plate'); if (p && p.getBoundingClientRect().top < 0) p.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); }
    if (s.bau.phase === 'done' && old?.bau.phase === 'roll' && s.game === 'bau') { const d = s.bau.delta[me]; if (d > 0) { sfx.win(); boom(); } else if (d < 0) sfx.lose(); }
  }
  if (s.quiz.n !== old?.quiz.n || s.quiz.phase === 'idle') myAns = {};
  if (s.quiz.phase === 'reveal' && old?.quiz.phase === 'ask') s.quiz.gain[me] ? sfx.win() : sfx.lose();
  if (s.quiz.phase === 'end' && old?.quiz.phase === 'reveal') { boom(.3); setTimeout(() => boom(.7), 400); }
  const mine = s.loc.slots.find(x => x?.pid === me), key = 'loc' + s.loc.season;
  const first = !synced; synced ||= !!me; // vừa vào hoặc vừa tải lại thì không bật lại bao đã mở
  if (mine && !seen[key]) { seen[key] = 1; if (!first && s.game === 'loc') { showLoc(mine); sfx.win(); boom(); } }
}
const showLoc = g => modal(`<div class="gift"><p class="amt">+${g.seeds} hạt dưa</p><h2>${esc(LOC[g.i][0])}</h2><p><b>Thử thách:</b> ${esc(LOC[g.i][1])}</p></div>`);

/* ---------- vẽ phòng chơi ---------- */
const cache = new WeakMap();
const put = (sel, html) => { // chỉ thay khi nội dung thật sự đổi, để không ngắt hiệu ứng và ô đang gõ
  const el = $(sel); if (!el || cache.get(el) === html) return;
  const k = el.contains(document.activeElement) && document.activeElement.dataset.k;
  el.innerHTML = html; cache.set(el, html);
  if (k) el.querySelector(`[data-k="${k}"]`)?.focus({ preventScroll: true });
};
const nm = id => S.players[id] ? `${S.players[id].av} ${esc(S.players[id].name)}` : 'Khách';
const timer = '<b class="timer" data-timer></b>';
function draw() {
  if (app.className !== 'room') return;
  put('#top', `<button class="ghost" data-a="leave">Thoát</button><div class="rc">${solo ? '<b>Chơi một mình</b>' : S ? `Phòng<b>${esc(S.code)}</b>` : ''}</div><button class="ghost" data-a="sound" aria-pressed="${prefs.sound}">${prefs.sound ? 'Tắt tiếng' : 'Bật tiếng'}</button>${solo || !S ? '' : '<button class="btn" data-a="invite">Mời bạn</button>'}${status ? `<p class="st" role="status">${esc(status)}</p>` : ''}`);
  if (!S || !me || !S.players[me]) return;
  const host = me === S.host;
  const ps = Object.entries(S.players).sort((a, b) => b[1].seeds - a[1].seeds);
  put('#players', ps.map(([id, p]) => `<div class="pl${id === me ? ' me' : ''}${p.on ? '' : ' off'}"><span>${p.av}</span><b>${esc(p.name)}</b><i>${p.on ? p.seeds + ' hạt' : 'mất kết nối'}</i>${id === S.host && !solo ? '<em>Chủ phòng</em>' : ''}</div>`).join(''));
  put('#tabs', [['bau', 'Bầu cua'], ['quiz', 'Đố vui Tết'], ['loc', 'Hái lộc']].map(([g, t]) => `<button data-a="game" data-v="${g}" data-k="${g}" ${g === S.game ? 'aria-current="true"' : ''} ${host ? '' : 'disabled'}>${t}</button>`).join(''));
  put('#stage', ({ bau, quiz, loc })[S.game](host));
  put('#feed', S.feed.slice(-6).reverse().map(f => `<p class="${f.kind}"><b>${nm(f.pid)}</b> ${esc(f.text)}</p>`).join('') || '<p class="info">Lời chúc của cả phòng sẽ hiện ở đây.</p>');
  tick();
}
const waitHost = t => `<p class="hint">${t}</p>`;
function bau(host) {
  const b = S.bau, my = b.bets[me] || {}, bet = b.phase === 'bet', all = {};
  for (const x of Object.values(b.bets)) for (const k in x) all[k] = (all[k] || 0) + x[k];
  const d = b.delta[me];
  const say = { idle: host ? 'Bấm “Mở ván” để cả phòng đặt hạt dưa.' : 'Chờ chủ phòng mở ván.', bet: `Đặt hạt dưa đi nào! ${timer}`, roll: 'Lắc, lắc, lắc…', done: d === undefined ? 'Ván này bạn không đặt.' : d > 0 ? `Trúng rồi! Bạn được thêm ${d} hạt dưa.` : d < 0 ? `Tiếc quá, bạn mất ${-d} hạt dưa.` : 'Hòa vốn, chơi tiếp thôi!' }[b.phase];
  const dice = b.phase === 'done' && b.dice ? b.dice.map(x => `<span class="die">${sym(x)}</span>`).join('') : '';
  const others = Object.entries(b.delta).filter(([id]) => id !== me && S.players[id]).map(([id, x]) => `<span>${nm(id)} <b>${x > 0 ? '+' + x : x}</b></span>`).join('');
  return `<div class="plate ${b.phase}"><div class="dice">${dice}</div>${b.phase === 'done' ? '' : '<div class="bowl"></div>'}</div>
    <p class="hint" role="status">${say}</p>
    <div class="mat">${SYMBOLS.map(([k, t]) => `<button data-a="bet" data-v="${k}" data-k="${k}" ${bet ? '' : 'disabled'} class="${b.phase === 'done' && b.dice?.includes(k) ? 'hit' : ''}">${sym(k)}<b>${t}</b>${all[k] ? `<i>${my[k] ? `Bạn ${my[k]}` : ''}${my[k] && all[k] > my[k] ? ' / ' : ''}${all[k] > (my[k] || 0) ? `Tổng ${all[k]}` : ''}</i>` : ''}</button>`).join('')}</div>
    <div class="row"><span>Mỗi lần đặt</span>${[5, 10, 20].map(n => `<button class="chip" data-a="chip" data-v="${n}" data-k="c${n}" aria-pressed="${n === chip}">${n}</button>`).join('')}${bet && Object.keys(my).length ? '<button class="ghost" data-a="unbet">Rút lại</button>' : ''}</div>
    ${host ? (bet ? '<button class="btn big" data-a="roll" data-k="roll">Lắc luôn</button>' : `<button class="btn big" data-a="bau" data-k="roll" ${b.phase === 'roll' ? 'disabled' : ''}>${b.round ? 'Ván mới' : 'Mở ván'}</button>`) : ''}
    ${others && b.phase === 'done' ? `<div class="res">${others}</div>` : ''}`;
}
function quiz(host) {
  const q = S.quiz, go = t => host ? `<button class="btn big" data-a="quiz">${t}</button>` : waitHost('Chờ chủ phòng bắt đầu.');
  const board = sc => `<ol class="board">${Object.entries(S.players).map(([id]) => [id, sc[id] || 0]).sort((a, b) => b[1] - a[1]).map(([id, n]) => `<li class="${id === me ? 'me' : ''}"><span>${nm(id)}</span><b>${n}</b></li>`).join('')}</ol>`;
  if (q.phase === 'idle') return `<div class="intro"><h2>Đố vui Tết</h2><p>${QUIZ_LEN} câu, mỗi câu 15 giây. Đúng được 10 điểm, trả lời càng nhanh càng được cộng thêm. Điểm đổi thành hạt dưa.</p>${go('Bắt đầu')}</div>`;
  if (q.phase === 'end') { const top = Object.entries(q.score).filter(([id]) => S.players[id]).sort((a, b) => b[1] - a[1])[0]; return `<div class="intro"><h2>${top ? `Trạng nguyên: ${nm(top[0])}` : 'Chưa ai ghi điểm!'}</h2>${board(q.score)}${go('Chơi lượt mới')}</div>`; }
  const rev = q.phase === 'reveal', mine = rev ? q.picks[me] : myAns[q.n];
  return `<div class="quiz"><p class="hint">Câu ${q.n + 1}/${q.total} ${rev ? '' : timer}</p><h2>${esc(q.text)}</h2>
    <div class="opts">${q.opts.map((o, i) => `<button data-a="ans" data-v="${i}" data-k="o${i}" ${rev || mine !== undefined ? 'disabled' : ''} class="${rev && i === q.right ? 'ok' : rev && i === mine ? 'no' : i === mine ? 'mine' : ''}">${esc(o)}${rev ? `<i>${Object.entries(q.picks).filter(([id, x]) => x === i && S.players[id]).map(([id]) => S.players[id].av).join(' ')}</i>` : ''}</button>`).join('')}</div>
    <p class="hint">${rev ? (q.gain[me] ? `Chính xác! +${q.gain[me]} điểm` : mine === undefined ? 'Hết giờ mất rồi.' : 'Chưa đúng rồi.') : `${q.answered.length} người đã trả lời`}</p></div>`;
}
function loc(host) {
  const l = S.loc, mine = l.slots.find(x => x?.pid === me);
  return `<h2 class="c">Hái lộc đầu xuân</h2><p class="hint">${mine ? 'Bạn đã hái lộc. Bấm vào bao đã mở để xem lại.' : 'Mỗi người chọn một bao, bên trong có lời chúc, hạt dưa và một thử thách.'}</p>
    <div class="tree">${l.slots.map((x, i) => x ? `<button class="open" data-a="see" data-v="${i}" data-k="l${i}"><b>${nm(x.pid)}</b><i>+${x.seeds}</i></button>` : `<button data-a="pick" data-v="${i}" data-k="l${i}" ${mine ? 'disabled' : ''} aria-label="Bao lì xì số ${i + 1}">${envelope}</button>`).join('')}</div>
    ${host ? '<button class="btn alt big" data-a="loc">Treo lộc mới</button>' : ''}`;
}
function tick() {
  const el = $('[data-timer]'); if (el) el.textContent = Math.max(0, Math.ceil((ends - Date.now()) / 1000)) + ' giây';
  const cd = $('#cd'); if (cd) cd.innerHTML = countdown();
}
setInterval(tick, 250);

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
    sound() { prefs.sound = !prefs.sound; save(); draw(); },
    invite, close: () => dlg.close(),
    share: () => navigator.share({ title: 'Tết Vui 2027', text: `Vào phòng ${S.code} chơi Tết cùng mình!`, url: link() }).catch(() => {}),
    copy: () => (navigator.clipboard?.writeText(link()) ?? Promise.reject()).then(() => toast('Đã chép link'), () => toast('Không chép được, bạn giữ vào link để chép')),
    game: () => send({ t: 'game', g: v }), chip() { chip = +v; draw(); },
    bet() { if (S.players[me].seeds < chip) return toast('Không đủ hạt dưa'); sfx.tap(); send({ t: 'bet', s: v, n: chip }); },
    unbet: () => send({ t: 'unbet' }), bau: () => send({ t: 'bau' }), roll: () => send({ t: 'roll' }), quiz: () => send({ t: 'quiz' }),
    ans() { sfx.tap(); myAns[S.quiz.n] = +v; send({ t: 'ans', i: +v, n: S.quiz.n }); draw(); },
    pick: () => send({ t: 'pick', i: +v }), loc: () => send({ t: 'loc' }), see: () => showLoc(S.loc.slots[+v]),
    fire: () => send({ t: 'fire' }), wish: () => send({ t: 'wish', x: v }),
  })[b.dataset.a]?.();
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'wish') { const x = $('#wishx'); if (x.value.trim()) net?.send({ t: 'wish', x: x.value }); x.value = ''; return; }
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
