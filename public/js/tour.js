// Hướng dẫn chơi thử lần đầu: bong bóng chỉ thẳng vào từng phần của bàn chơi (3 bước mỗi game).
// Chỉ hiện một lần cho mỗi game (lưu trên máy); mở lại được từ menu ☰ → "Hướng dẫn".
(function () {
  const STEPS = {
    tienlen: [
      { el: '#tl-hand', text: 'Đây là bài của bạn. Tới lượt, <b>chạm một lá sáng</b> là chọn nhanh cả bộ đè được. Lá mờ là không đè được.' },
      { el: '[data-act="hint"]', text: 'Bí quá thì bấm <b>💡</b> — máy gợi ý bộ nhỏ nhất đánh được.' },
      { el: '[data-act="play"]', text: 'Bấm <b>Đánh</b> để ra bài, hoặc <b>Bỏ lượt</b> nếu không chặn. Ai hết bài trước thì thắng!' },
    ],
    samloc: [
      { el: '#tl-hand', text: 'Đây là <b>10 lá</b> của bạn. Sâm Lốc <b>không so chất</b>, chỉ so số: 3 nhỏ nhất … A, 2 (heo) lớn nhất.' },
      { el: '.sam-ask, .tl-actions', text: 'Mới chia bài, ai chắc chắn đánh hết bài không bị chặn thì <b>Báo Sâm</b> để ăn đậm. Không chắc thì bấm <b>Không báo</b>.' },
      { el: '.ct-center, .tl-actions', text: 'Đánh như Tiến Lên: rác, đôi, sám, tứ quý, sảnh. <b>Ai hết bài trước là thắng ngay</b>, người khác bị phạt theo số lá còn lại.' },
    ],
    poker: [
      { el: '.my-panel .playing-card, .my-panel', text: '2 lá này là <b>bài tẩy</b> của bạn — ghép với 5 lá giữa bàn để có bộ 5 lá mạnh nhất.' },
      { el: '.pk-guide, .pk-pre, .my-panel', text: 'Dòng này luôn ghi <b>bạn cần làm gì</b> và bài bạn đang mạnh hay yếu. Chưa tới lượt thì có thể chọn trước.' },
      { el: '.pk-main, .my-panel', text: '<b>Úp</b> = bỏ ván. <b>Xem/Theo</b> = đi tiếp. <b>Tố</b> = tăng cược. Ván mới tự chia sau vài giây.' },
    ],
    cangua: [
      { el: '.cn-dice-wrap', text: 'Tới lượt thì <b>chạm xúc xắc</b> để đổ. Ra <b>1 hoặc 6</b> mới được xuất ngựa; ra 6 được đổ thêm.' },
      { el: '#cn-board', text: 'Chạm <b>con ngựa đang nhún</b> để đi (số trên bàn là ô sẽ tới). Chỉ có một cách đi thì máy tự đi giúp. Đi trúng ngựa đối thủ là <b>đá về chuồng</b>!' },
      { el: '.cn-players', text: 'Đưa đủ <b>4 ngựa</b> lên chuồng đích trước là thắng. Điểm cộng/trừ hiện ở đây.' },
    ],
    typhu: [
      { el: '.tp-dock', text: 'Khung này luôn ghi <b>Bước 1/3…</b> và nút cần bấm. Chỉ cần làm theo là chơi được.' },
      { el: '#tp-board', text: 'Dừng ở <b>đất trống</b> thì được mua. Người khác dừng ở đất của bạn phải trả <b>tiền thuê</b>. Đủ bộ màu thì xây nhà để thuê cao hơn.' },
      { el: '.tp-hud', text: 'Tiền và tài sản của mọi người ở đây. Hết tiền mà không bán được gì là <b>phá sản</b>.' },
    ],
    baucua: [
      { el: '.bc-controls, .bc-board', text: 'Chọn mệnh giá <b>1 · 2 · 5</b>, rồi <b>chạm vào linh vật</b> để đặt. Mỗi ván tối đa 10 điểm.' },
      { el: '.bc-plate-wrap', text: 'Ai cũng chốt cược thì nhà cái lắc bát. Linh vật ra <b>mấy mặt</b> thì bạn thắng <b>gấp bấy nhiêu</b>; không ra thì nhà cái ăn.' },
      { el: '.bc-dealer', text: 'Nhà cái <b>đổi người mỗi ván</b>. Tới lượt bạn làm nhà cái thì chỉ cần chạm vào bát để mở.' },
    ],
    oanquan: [
      { el: '.oq-cell.mine', text: 'Năm ô phía dưới là <b>ô dân của bạn</b>. Chạm một ô có sỏi, rồi chọn <b>◀ hoặc ▶</b> để rải mỗi ô một viên theo chiều đó.' },
      { el: '.oq-board', text: 'Rải hết mà ô kế tiếp còn sỏi thì <b>bốc rải tiếp</b>. Gặp <b>một ô trống rồi tới ô có sỏi</b> thì <b>ăn</b> ô đó (ăn được liền nhiều ô)! Gặp ô quan hoặc hai ô trống là mất lượt.' },
      { el: '.oq-quan', text: 'Hai đầu là <b>ô quan</b> — mỗi quan <b>10 điểm</b>, dân 1 điểm. Hết quan thì mỗi bên thu sỏi còn trên phần mình; ai nhiều điểm hơn thắng.' },
    ],
    loto: [
      { el: '.lt-sheet', text: 'Đây là <b>tờ dò</b> của bạn. Số nào vừa ra mà có trên tờ thì <b>chạm vào</b> để đặt hạt.' },
      { el: '.lt-now', text: 'Máy tự bốc số và hò ở đây. Lỡ sót thì mở <b>Các số đã ra</b> để dò lại.' },
      { el: '.lt-act', text: 'Đủ <b>5 hạt trên một hàng ngang</b> thì bấm <b>KINH!</b> thật nhanh. Ông bà hay em nhỏ có thể bật <b>✨ Dò giúp</b>.' },
    ],
    phom: [
      { el: '#ph-hand', text: 'Bài của bạn được <b>xếp sẵn theo phỏm</b> (cùng màu viền là một phỏm). Phỏm = 3 lá <b>cùng số</b> hoặc 3 lá <b>liên tiếp cùng chất</b>.' },
      { el: '.ph-stock, .tl-actions', text: 'Mỗi lượt: <b>Ăn</b> lá người trước vừa đánh (nếu ghép được phỏm) hoặc <b>Bốc</b> ở nọc, rồi <b>đánh</b> một lá. Bị ăn bài là phải trả điểm!' },
      { el: '.ph-pond', text: 'Ai cũng đánh đủ <b>4 lá</b> thì hạ phỏm. <b>Ít điểm lẻ nhất</b> về Nhất (A=1 … K=13); không có phỏm là <b>Móm</b>. Toàn phỏm là <b>Ù</b>!' },
    ],
    xidach: [
      { el: '.xd-controls, .xd-me', text: 'Chọn mức cược <b>1 · 2 · 5</b> — chạm là đặt. Ai cũng cược xong thì mỗi người được chia <b>2 lá</b>.' },
      { el: '.xd-me', text: 'Bài của bạn và <b>số điểm</b> ở đây. Rút cho gần <b>21</b> nhất; phải đủ <b>16 điểm</b> mới được dằn, quá 21 là <b>quắc</b>. A + 10/J/Q/K là <b>Xì Dách</b>!' },
      { el: '.xd-dealer', text: 'Nhà cái rút cuối và <b>đổi người mỗi ván</b>. Làm nhà cái thì đủ 15 điểm là được <b>🔍 Xét</b> từng người hoặc <b>Lật hết</b>.' },
    ],
  };
  const KEY = (g) => 'vct-tour-' + g;
  const seen = (g) => { try { return localStorage.getItem(KEY(g)) === '1'; } catch (e) { return true; } };
  const markSeen = (g) => { try { localStorage.setItem(KEY(g), '1'); } catch (e) { /* */ } };

  let layer = null;
  let cur = null; // { game, i, steps }

  function find(sel) {
    for (const s of sel.split(',')) {
      const el = document.querySelector('#screen-game ' + s.trim());
      if (el && el.getBoundingClientRect().width > 0) return el;
    }
    return null;
  }

  function close() {
    if (cur) markSeen(cur.game);
    cur = null;
    if (layer) { layer.remove(); layer = null; }
    window.removeEventListener('resize', place);
  }

  function place() {
    if (!cur || !layer) return;
    const step = cur.steps[cur.i];
    const el = find(step.el);
    const spot = layer.querySelector('.tour-spot');
    const bub = layer.querySelector('.tour-bubble');
    if (!el) { spot.style.opacity = 0; bub.style.top = '30%'; bub.style.left = '50%'; bub.style.transform = 'translateX(-50%)'; bub.dataset.dir = ''; return; }
    el.scrollIntoView({ block: 'nearest', behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
    const r = el.getBoundingClientRect();
    const pad = 6;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const top = Math.max(4, r.top - pad);
    const h = Math.min(vh - 8, r.bottom + pad) - top;
    Object.assign(spot.style, { opacity: 1, left: `${Math.max(4, r.left - pad)}px`, top: `${top}px`, width: `${Math.min(vw - 8, r.width + pad * 2)}px`, height: `${Math.max(20, h)}px` });
    const bw = Math.min(320, vw - 24);
    bub.style.width = bw + 'px';
    bub.style.transform = 'none';
    const left = Math.min(vw - bw - 12, Math.max(12, r.left + r.width / 2 - bw / 2));
    bub.style.left = left + 'px';
    bub.style.setProperty('--ax', `${Math.min(bw - 22, Math.max(22, r.left + r.width / 2 - left))}px`);
    const bh = bub.offsetHeight;
    if (r.top - bh - 18 > 8 && (r.top > vh - r.bottom || r.bottom + bh + 18 > vh)) { bub.style.top = `${top - bh - 14}px`; bub.dataset.dir = 'up'; }
    else { bub.style.top = `${Math.min(vh - bh - 8, top + h + 14)}px`; bub.dataset.dir = 'down'; }
  }

  function show() {
    const step = cur.steps[cur.i];
    const last = cur.i === cur.steps.length - 1;
    layer.querySelector('.tour-text').innerHTML = step.text;
    layer.querySelector('.tour-count').textContent = `${cur.i + 1}/${cur.steps.length}`;
    layer.querySelector('[data-tour="next"]').textContent = last ? 'Đã hiểu, chơi thôi!' : 'Tiếp ›';
    place();
  }

  function start(game) {
    const steps = STEPS[game];
    if (!steps) return false;
    close();
    cur = { game, i: 0, steps };
    layer = document.createElement('div');
    layer.className = 'tour-layer';
    layer.innerHTML = `<div class="tour-spot"></div>
      <div class="tour-bubble" role="dialog" aria-label="Hướng dẫn">
        <div class="tour-text"></div>
        <div class="tour-foot"><span class="tour-count"></span>
          <button class="btn btn-ghost btn-small" data-tour="skip">Bỏ qua</button>
          <button class="btn btn-primary btn-small" data-tour="next"></button></div>
      </div>`;
    document.body.appendChild(layer);
    layer.addEventListener('click', (e) => {
      const b = e.target.closest('[data-tour]');
      if (!b) return;
      if (b.dataset.tour === 'skip' || cur.i === cur.steps.length - 1) close();
      else { cur.i++; show(); }
    });
    window.addEventListener('resize', place);
    show();
    return true;
  }

  /** Gọi mỗi khi bàn chơi hiện lên: lần đầu vào game này thì mở hướng dẫn (sau khi chia bài xong). */
  let pending = 0;
  function maybe(game) {
    if (cur || pending || seen(game) || !STEPS[game]) return;
    pending = setTimeout(() => {
      pending = 0;
      if (!cur && !seen(game) && document.body.dataset.screen === 'game') start(game);
    }, 1800);
  }

  window.Tour = { start, maybe, close, active: () => !!cur };
})();
