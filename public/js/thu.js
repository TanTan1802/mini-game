// 1) Tự nhận bản mới: điện thoại hay giữ trang mở nhiều ngày, nên lúc quay lại sảnh mà máy chủ đã có bản khác thì tải lại.
// 2) Bảng thử trên máy thật (mở trang với ?thu): kiểu 2–5 tắt đúng một thành phần, kiểu 6 tắt mọi thứ cùng lúc, để biết cái nào gây chớp hình.
//    Kiểu đã chọn được nhớ trong máy (localStorage 'vct-thu2').
(function () {
  const BUILD = 'dev'; // scripts/build-pages.js thay bằng mã bản dựng
  const MODES = { 1: 'Đầy đủ', 2: 'Bỏ quầng sáng, hạt', 3: 'Bỏ bài 3D', 4: 'Nhân vật đứng yên', 5: 'Bỏ hết 3D', 6: 'Trơn: tắt mọi hiệu ứng' };
  // Safari (iPhone, iPad, Mac): xếp lớp phẳng cạnh lớp nghiêng 3D hay nhầm trước/sau → bàn dùng bản không nghiêng 3D (depth.css, .apple)
  if (/Apple/.test(navigator.vendor || '') || /[?&]phang\b/.test(location.search)) document.documentElement.classList.add('apple');
  const KEY = 'vct-thu2';
  let mode = 1;
  try { mode = Number(localStorage.getItem(KEY)) || 1; } catch (e) { /* */ }
  if (!MODES[mode]) mode = 1;
  const paint = () => { for (const k in MODES) document.documentElement.classList.toggle('thu-' + k, +k === mode && mode > 1); };
  paint();

  window.Thu = {
    build: BUILD,
    get mode() { return mode; },
    get noFx() { return mode === 2 || mode === 6; }, get plain() { return mode === 6; }, get noCards() { return mode === 3; }, get still() { return mode === 4; }, get flat() { return mode === 5 || mode === 6; },
    set(m) {
      mode = MODES[m] ? +m : 1;
      try { localStorage.setItem(KEY, String(mode)); } catch (e) { /* */ }
      paint();
      if (window.Table3D && (mode === 3 || mode >= 5)) Table3D.off();
      if (window.Chars3D) { Chars3D.check(); if (Chars3D.stage) Chars3D.stage.wake(); }
    },
  };

  if (/[?&]thu\b/.test(location.search)) document.addEventListener('DOMContentLoaded', () => {
    const box = document.createElement('div'); box.className = 'thu-box';
    const draw = () => {
      box.innerHTML = Object.keys(MODES).map((k) => `<button type="button" data-k="${k}" class="${+k === mode ? 'on' : ''}">${k}</button>`).join('') + `<span>${mode}. ${MODES[mode]}<br>bản ${BUILD}</span>`;
    };
    box.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) { window.Thu.set(b.dataset.k); draw(); } });
    draw(); document.body.appendChild(box);
  });

  // mã bản ở cuối trang chủ: nhìn là biết máy đang chạy bản nào
  if (BUILD !== 'dev') document.addEventListener('DOMContentLoaded', () => {
    const w = document.querySelector('#screen-home .home-wrap'); if (!w) return;
    const p = document.createElement('p'); p.className = 'ban-so'; p.textContent = 'Bản ' + BUILD; w.appendChild(p);
  });

  async function check() {
    if (BUILD === 'dev' || document.visibilityState !== 'visible') return;
    try {
      const v = (await (await fetch('version.txt', { cache: 'no-store' })).text()).trim();
      const home = document.getElementById('screen-home');
      if (!/^[0-9a-f]{10}$/.test(v) || v === BUILD || !home || home.classList.contains('hidden')) return;
      if (sessionStorage.getItem('vct-ver') === v) return; // đã thử tải lại một lần, không lặp vô hạn
      sessionStorage.setItem('vct-ver', v); location.reload();
    } catch (e) { /* mất mạng: để lần sau */ }
  }
  window.addEventListener('load', check);
  document.addEventListener('visibilitychange', check);
})();
