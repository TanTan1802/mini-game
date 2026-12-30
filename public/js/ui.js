// Tiện ích giao diện dùng chung
window.GameViews = {};

const UI = {
  esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },

  SUIT_SYMBOL: { S: '♠', C: '♣', D: '♦', H: '♥' },

  /** HTML của một lá bài. card = "10H" … ; opts: {selected, small, back, clickable, highlight} */
  card(card, opts = {}) {
    const cls = ['playing-card'];
    if (opts.small) cls.push('small');
    if (opts.selected) cls.push('selected');
    if (opts.highlight) cls.push('highlight');
    if (opts.clickable) cls.push('clickable');
    const extra = (opts.key ? ` data-key="${opts.key}"` : '') + (opts.flip ? ` data-flip="${opts.flip}"` : '') + (opts.from ? ` data-flip-from="${opts.from}"` : '')
      + (opts.arc !== undefined ? ` data-flip-arc="${opts.arc}"` : '') + (opts.delay ? ` data-flip-delay="${opts.delay}"` : '') + (opts.style ? ` style="${opts.style}"` : '');
    // Lá bài 3D: khối lật (.pc-flip) gồm mặt trước + lưng bài; bóng đổ là ::before của .playing-card
    if (opts.back || !card) {
      return `<div class="${cls.join(' ')} back"${extra}><div class="pc-flip"><div class="pc-front"></div><div class="pc-back"></div></div></div>`;
    }
    const rank = card.slice(0, -1);
    const suit = card.slice(-1);
    const red = suit === 'H' || suit === 'D';
    const sym = UI.SUIT_SYMBOL[suit];
    const face = ['J', 'Q', 'K'].includes(rank);
    const center = face
      ? ART.courtSVG(rank, red)
      : rank === 'A' ? `<span class="c-ace">${sym}</span>` : `<span class="c-big">${sym}</span>`;
    return `<div class="${cls.join(' ')} ${red ? 'red' : 'black'}" data-card="${card}"${extra}><div class="pc-flip">
      <div class="pc-front"><span class="c-idx"><b>${rank}</b><i>${sym}</i></span>${center}<span class="c-idx br"><b>${rank}</b><i>${sym}</i></span></div>
      <div class="pc-back"></div></div></div>`;
  },

  cardText(card) {
    return card.slice(0, -1) + UI.SUIT_SYMBOL[card.slice(-1)];
  },

  /** Chuyển markdown đơn giản (tiêu đề, danh sách, in đậm, bảng) thành HTML. */
  markdown(md) {
    const inline = (s) => UI.esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/_(.+?)_/g, '<i>$1</i>');
    const lines = md.split('\n');
    let html = '';
    let list = null;
    let table = null;
    const closeList = () => { if (list) { html += `</${list}>`; list = null; } };
    const closeTable = () => { if (table) { html += '</tbody></table></div>'; table = null; } };
    for (const raw of lines) {
      const line = raw.trimEnd();
      if (/^\|/.test(line)) {
        closeList();
        const cells = line.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        if (cells.every((c) => /^:?-+:?$/.test(c))) continue;
        if (!table) { html += '<div class="table-wrap"><table><thead><tr>' + cells.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>'; table = true; continue; }
        html += '<tr>' + cells.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>';
        continue;
      }
      closeTable();
      let m;
      if ((m = line.match(/^(#{1,4})\s+(.*)/))) { closeList(); const lv = Math.min(m[1].length + 1, 5); html += `<h${lv}>${inline(m[2])}</h${lv}>`; }
      else if ((m = line.match(/^\s*[-*]\s+(.*)/))) { if (list !== 'ul') { closeList(); html += '<ul>'; list = 'ul'; } html += `<li>${inline(m[1])}</li>`; }
      else if ((m = line.match(/^\s*\d+\.\s+(.*)/))) { if (list !== 'ol') { closeList(); html += '<ol>'; list = 'ol'; } html += `<li>${inline(m[1])}</li>`; }
      else if ((m = line.match(/^>\s?(.*)/))) { closeList(); html += `<blockquote>${inline(m[1])}</blockquote>`; }
      else if (!line.trim()) closeList();
      else { closeList(); html += `<p>${inline(line)}</p>`; }
    }
    closeList();
    closeTable();
    return html;
  },

  toastTimer: null,
  toast(msg, type = 'info', ms = 2600) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.className = `toast ${type}`;
    clearTimeout(UI.toastTimer);
    UI.toastTimer = setTimeout(() => el.classList.add('hidden'), ms);
  },

  money(n) { return Number(n).toLocaleString('vi-VN'); },

  logHTML(log) {
    // Khoá theo nội dung + lần xuất hiện: dòng mới được chèn lên đầu, các dòng cũ giữ nguyên (không viết lại cả danh sách)
    const seen = {};
    const rows = log.map((l) => { seen[l] = (seen[l] || 0) + 1; return `<div data-key="lg${seen[l]}-${UI.esc(l)}">${UI.esc(l)}</div>`; });
    return `<div class="game-log">${rows.reverse().join('')}</div>`;
  },

  /** Vị trí ghế thứ k (0 = mình, ở dưới cùng) trong n ghế quanh bàn oval, tính theo % */
  seatPos(k, n) {
    const ang = ((90 + (k * 360) / n) * Math.PI) / 180;
    const x = 50 + 45 * Math.cos(ang);
    const y = 50 + 44 * Math.sin(ang);
    return { x: Math.min(91, Math.max(9, x)), y: Math.min(92, Math.max(9, y)) };
  },
  lerp(a, b, t) { return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }; },

  /** Rung nhẹ trên điện thoại khi tới lượt */
  buzz(kind = 'turn') { Sound.haptic(kind); },

  // kiểu 6 của bảng ?thu cũng tắt mọi chuyển động chạy bằng JS
  get reducedMotion() { return !!(window.Thu && Thu.plain) || !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); },

  // ================= Chế độ hiệu ứng: 'auto' | 'high' (Đẹp) | 'lite' (Nhẹ) =================
  qualityPref: (() => { try { return localStorage.getItem('vct-quality') || 'auto'; } catch (e) { return 'auto'; } })(),
  autoLite: false,
  isLite() { return document.body.classList.contains('lite'); },
  setQuality(q) {
    UI.qualityPref = q;
    try { localStorage.setItem('vct-quality', q); } catch (e) { /* bỏ qua */ }
    UI.applyQuality();
  },
  // ================= Chế độ chữ to ("ông bà"): chữ, lá bài, nút to hơn; bớt chữ phụ; hiệu ứng nhẹ =================
  big: (() => { try { return localStorage.getItem('vct-big') === '1'; } catch (e) { return false; } })(),
  setBig(on) {
    UI.big = !!on;
    try { localStorage.setItem('vct-big', on ? '1' : '0'); } catch (e) { /* bỏ qua */ }
    document.documentElement.classList.toggle('big-mode', UI.big);
    UI.applyQuality();
  },
  applyQuality() {
    document.documentElement.classList.toggle('big-mode', UI.big);
    // Chữ to + "Tự động" → dùng hiệu ứng Nhẹ cho dễ nhìn, máy cũ chạy mượt (chọn "Đẹp" thì vẫn giữ Đẹp)
    const lite = UI.qualityPref === 'lite' || (UI.qualityPref === 'auto' && (UI.autoLite || UI.reducedMotion || UI.big));
    document.body.classList.toggle('lite', lite);
  },
  /** Tự động: đo FPS ~2 giây sau khi mở trang; dưới 45 FPS thì chuyển sang chế độ Nhẹ. */
  detectQuality() {
    UI.applyQuality();
    if (UI.qualityPref !== 'auto' || UI.reducedMotion) return;
    let n = 0;
    let t0 = 0;
    const step = (t) => {
      if (!t0) t0 = t;
      n++;
      if (t - t0 < 2000) { requestAnimationFrame(step); return; }
      const fps = (n / (t - t0)) * 1000;
      if (fps < 45) { UI.autoLite = true; UI.applyQuality(); }
    };
    setTimeout(() => requestAnimationFrame(step), 800);
  },

  // ================= Cập nhật DOM mượt (morph) =================
  // Thay vì xoá và vẽ lại toàn bộ (gây nháy, mất trạng thái), chỉ sửa những phần thay đổi.
  // Phần tử có data-key được ghép theo khoá; phần tử có data-flip được trượt từ vị trí cũ tới vị trí mới.
  render(root, html) {
    const P = window.__perf; let t0 = P ? performance.now() : 0; const mark = (k) => { if (P) { const t = performance.now(); P.push([k, t - t0]); t0 = t; } };
    const before = new Map();
    // Lá trong quạt bài được đặt bằng transform → lấy vị trí thật (kể cả transform)
    // Bàn 3D đang vẽ lá bài (lá DOM ẩn) → khỏi đo/trượt lá DOM
    const flip = !UI.reducedMotion && !root.classList.contains('g3d');
    if (flip) root.querySelectorAll('[data-flip]').forEach((el) => before.set(el.dataset.flip, UI.rectIn(el) || (el.closest('.hand-fan') ? el.getBoundingClientRect() : UI.layoutRect(el))));
    mark('đo-trước');
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    mark('parse');
    UI.morphChildren(root, tpl.content);
    if (window.Avatar) Avatar.hydrate(root);
    UI.holdPanel(root);
    mark('morph');
    if (!flip) return;
    // Bước 1: ĐO tất cả trước (chỉ đọc) — tránh "layout thrashing" khi đo/animate xen kẽ
    const jobs = [];
    root.querySelectorAll('[data-flip]').forEach((el) => {
      if (el.closest('.hand-fan')) return; // bài trên tay tự trượt bằng CSS transition
      let from = before.get(el.dataset.flip);
      let fromAnchor = false;
      if (!from && el.dataset.flipFrom) {
        const anchor = root.querySelector(`[data-anchor="${el.dataset.flipFrom}"]`);
        if (anchor) { from = UI.rectIn(anchor) || UI.layoutRect(anchor); fromAnchor = true; }
      }
      if (!from) return;
      const to = UI.rectIn(el);
      if (!!to !== !!from.local) return; // khác hệ toạ độ (trong/ngoài bàn nghiêng) → bỏ qua cho an toàn
      jobs.push({ el, from, fromAnchor, to: to || UI.layoutRect(el) });
    });
    mark('đo-sau');
    // Bước 2: rồi mới chạy animation (chỉ ghi)
    for (const { el, from, fromAnchor, to } of jobs) {
      const dx = from.left + from.width / 2 - (to.left + to.width / 2);
      const dy = from.top + from.height / 2 - (to.top + to.height / 2);
      if (Math.abs(dx) < 2 && Math.abs(dy) < 2) continue;
      const sc = fromAnchor ? 0.45 : from.width && to.width ? from.width / to.width : 1;
      const delay = Number(el.dataset.flipDelay || 0);
      if (el.hasAttribute('data-flip-arc')) {
        UI.throwCard(el, { dx, dy, sc, delay, rot: Number(el.dataset.flipArc) || 0, flipOver: fromAnchor });
      } else {
        el.animate(
          [{ transform: `translate(${dx}px, ${dy}px) scale(${sc})` }, { transform: 'translate(0,0) scale(1)' }],
          { duration: 420, delay, easing: 'cubic-bezier(.2,.8,.2,1)', composite: 'add', fill: 'backwards' }
        );
      }
    }
  },

  /**
   * Ném lá bài 3D từ vị trí cũ (dx, dy so với chỗ đáp) tới chỗ đáp:
   * nhấc lên (bóng giãn xa, nhạt) → bay vòng cung, nghiêng mặt → đáp nảy nhẹ (bóng co lại, đậm lên).
   * flipOver: lá bay úp rồi lật ngửa giữa không trung (bài của đối thủ).
   */
  throwCard(el, { dx, dy, sc = 1, delay = 0, rot = 0, flipOver = false, duration }) {
    const dur = duration || Number(el.dataset.flipDur || 600);
    const lift = -Math.min(120, Math.hypot(dx, dy) * 0.32);
    el.animate([
      { transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${sc})`, easing: 'cubic-bezier(.3,.1,.4,1)' },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 + lift}px) perspective(600px) rotateX(18deg) rotate(${rot / 2}deg) scale(${((sc + 1) / 2) * 1.12})`, offset: 0.5, easing: 'cubic-bezier(.5,0,.8,.6)' },
      { transform: 'translate(0, 2.5px) scale(.97)', offset: 0.84, easing: 'cubic-bezier(.2,.9,.3,1.25)' },
      { transform: 'translate(0, 0) scale(1)' },
    ], { duration: dur, delay, composite: 'add', fill: 'backwards' });
    if (document.body.classList.contains('lite')) return;
    try {
      el.animate([
        { transform: 'translate(10px, 16px) scale(1.15)', opacity: 0.3 },
        { transform: 'translate(26px, 46px) scale(1.3)', opacity: 0.12, offset: 0.5 },
        { transform: 'translate(2px, 3px) scale(.98)', opacity: 0.95, offset: 0.84 },
        { opacity: 1 },
      ], { duration: dur, delay, fill: 'backwards', pseudoElement: '::before' });
    } catch (e) { /* trình duyệt cũ không animate được ::before — bỏ qua */ }
    const flip = flipOver && el.querySelector('.pc-flip');
    if (flip && !el.classList.contains('back')) {
      el.classList.add('flipping');
      setTimeout(() => el.classList.remove('flipping'), delay + dur);
      flip.animate([
        { transform: 'rotateY(180deg)' }, { transform: 'rotateY(180deg)', offset: 0.2 }, { transform: 'rotateY(0deg)' },
      ], { duration: dur * 0.8, delay, easing: 'cubic-bezier(.3,.6,.3,1)', fill: 'backwards' });
    }
  },

  /**
   * Vị trí trong "không gian bàn" (phần tử tổ tiên có data-space, ví dụ bàn cờ nghiêng 3D):
   * cộng dồn offsetLeft/Top nên không bị phép chiếu phối cảnh làm lệch. Ngoài bàn → null.
   */
  rectIn(el) {
    const sp = el.closest('[data-space]');
    if (!sp) return null;
    let x = 0, y = 0, n = el;
    while (n && n !== sp) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    if (n !== sp) return null;
    return { left: x, top: y, width: el.offsetWidth, height: el.offsetHeight, local: true };
  },
  /** Tâm phần tử: trong bàn nghiêng thì theo toạ độ bàn, ngoài thì theo màn hình */
  centerIn(el) {
    const r = UI.rectIn(el) || el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  },

  /** Vị trí bố cục (bỏ qua transform đang áp dụng, để lá bài đang "nhô lên" không bị tính là di chuyển). */
  layoutRect(el) {
    const r = el.getBoundingClientRect();
    const t = getComputedStyle(el).transform;
    if (!t || t === 'none') return r;
    const m = new DOMMatrixReadOnly(t);
    return { left: r.left - m.m41, top: r.top - m.m42, width: r.width / (m.a || 1), height: r.height / (m.d || 1) };
  },

  /**
   * Bảng bài của mình giữ chiều cao lớn nhất từng có: nút, lời nhắc hiện rồi mất theo lượt không kéo bàn co giãn, trang không nhảy.
   * Bảng kết quả / hỏi báo Sâm cao hơn hẳn thì không tính.
   */
  holdPanel(root) {
    const p = root.querySelector('.ct-wrap > .my-panel');
    if (!p) return;
    const key = document.body.dataset.game + '/' + window.innerWidth + '/' + UI.big;
    const H = UI._panel && UI._panel.key === key ? UI._panel : (UI._panel = { key, h: 0 });
    if (p.querySelector('.result-box, .sam-ask, table')) { root.style.setProperty('--panel-h', '0px'); return; }
    const h = Math.ceil(p.getBoundingClientRect().height);
    if (h > H.h && h < window.innerHeight * 0.62) H.h = h;
    root.style.setProperty('--panel-h', H.h + 'px');
  },

  nodeKey(n) { return n.nodeType === 1 ? n.getAttribute('data-key') : null; },

  morphChildren(from, to) {
    const toKids = Array.from(to.childNodes);
    // Xoá trước các phần tử có khoá không còn xuất hiện → phần còn lại thẳng hàng, không phải di chuyển (tránh chạy lại animation)
    const toKeys = new Set(toKids.map(UI.nodeKey).filter(Boolean));
    Array.from(from.childNodes).forEach((n) => { const k = UI.nodeKey(n); if (k && !toKeys.has(k)) from.removeChild(n); });
    const keyed = new Map();
    from.childNodes.forEach((n) => { const k = UI.nodeKey(n); if (k) keyed.set(k, n); });
    let i = 0;
    for (const t of toKids) {
      const k = UI.nodeKey(t);
      const cur = from.childNodes[i] || null;
      let match = null;
      if (k) {
        const m = keyed.get(k);
        if (m && m.nodeName === t.nodeName) { match = m; keyed.delete(k); }
      } else if (cur && !UI.nodeKey(cur) && cur.nodeType === t.nodeType && cur.nodeName === t.nodeName) {
        match = cur;
      }
      if (match) {
        if (match !== cur) from.insertBefore(match, cur);
        UI.morphNode(match, t);
      } else {
        from.insertBefore(t, cur);
      }
      i++;
    }
    while (from.childNodes.length > i) from.removeChild(from.lastChild);
  },

  morphNode(a, b) {
    if (a.nodeType === 3 || a.nodeType === 8) {
      if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue;
      return;
    }
    if (a.nodeType !== 1) return;
    // Đường tắt: cả nhánh giống hệt (so sánh gốc trong trình duyệt, nhanh hơn duyệt bằng JS) → bỏ qua
    if (a.isEqualNode(b)) return;
    const focused = a === document.activeElement;
    for (const { name } of Array.from(a.attributes)) {
      if (b.hasAttribute(name)) continue;
      if (name === 'open' && a.nodeName === 'DETAILS') continue; // giữ trạng thái mở/đóng
      a.removeAttribute(name);
    }
    for (const { name, value } of Array.from(b.attributes)) {
      if (name === 'value' && focused) continue;
      if (a.getAttribute(name) !== value) {
        if (name === 'data-bump' && !UI.reducedMotion) UI.bump(a);
        a.setAttribute(name, value);
      }
    }
    if (a.nodeName === 'INPUT') {
      if (!focused && b.hasAttribute('value') && a.value !== b.getAttribute('value')) a.value = b.getAttribute('value');
      if (a.disabled !== b.hasAttribute('disabled')) a.disabled = b.hasAttribute('disabled');
      return;
    }
    if (a.nodeName === 'BUTTON') a.disabled = b.hasAttribute('disabled');
    if (a.hasAttribute('data-morph-skip')) return;
    UI.morphChildren(a, b);
  },

  /** Hiệu ứng "nảy" khi số liệu (tiền, chip, điểm) thay đổi */
  bump(el) {
    el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)', filter: 'brightness(1.4)' }, { transform: 'scale(1)' }],
      { duration: 450, easing: 'ease-out' });
  },

  /**
   * Nhịp đi n bước: bước đầu và bước cuối chậm hơn (lấy đà / hãm lại), các bước giữa nhanh.
   * Trả về { durs, times, total } (ms); times[k] = lúc tới điểm thứ k.
   */
  walkPlan(n, stepMs = 140) {
    const durs = Array.from({ length: n }, (_, k) => stepMs * (1 + 0.45 * Math.max(0, 1 - Math.min(k, n - 1 - k) / 2)));
    const times = [0];
    durs.forEach((d) => times.push(times[times.length - 1] + d));
    return { durs, times, total: times[n] };
  },

  /**
   * Cho phần tử đi qua lần lượt các điểm (toạ độ tâm), kết thúc ở vị trí hiện tại.
   * Mỗi bước tăng tốc rồi hãm đúng tâm ô, nhảy theo đường cong, chạm đất nhún nhẹ.
   * onLand(k, ms): gọi khi chạm điểm thứ k (ms tính từ lúc gọi, đã gồm delay).
   */
  walk(el, points, { stepMs = 140, delay = 0, hop = 9, onLand } = {}) {
    if (UI.reducedMotion || !el || points.length < 2) return 0;
    el.getAnimations().forEach((a) => a.cancel());
    const { x: ex, y: ey } = UI.centerIn(el);
    const n = points.length - 1;
    const { durs, times, total } = UI.walkPlan(n, stepMs);
    const ease = 'cubic-bezier(.42,0,.38,1)';
    const frames = points.map((p, k) => ({
      transform: k === n ? 'translate(0,0)' : `translate(${p.x - ex}px, ${p.y - ey}px)`,
      offset: times[k] / total, easing: ease,
    }));
    el.animate(frames, { duration: total, delay, fill: 'backwards' });
    // Bàn nhìn chéo: nhấc phần "đứng" (data-lift) lên theo phương thẳng đứng của màn hình thay vì trượt trên mặt bàn
    const lifter = (el.closest('.iso-iso') && el.querySelector('[data-lift]')) || el;
    const bf = [];
    const sf = [];
    for (let k = 0; k < n; k++) {
      const t0 = times[k] / total, dt = durs[k] / total;
      bf.push({ transform: 'translateY(0) scale(1, 1)', offset: t0, easing: 'cubic-bezier(.2,.6,.4,1)' },
        { transform: `translateY(${-hop}px) scale(.9, 1.14)`, offset: t0 + dt * 0.45, easing: 'cubic-bezier(.6,0,.8,.4)' },
        { transform: 'translateY(0) scale(1.2, .76)', offset: t0 + dt * 0.88, easing: 'ease-out' });
      sf.push({ transform: 'translateY(0) scale(1)', opacity: 1, offset: t0 },
        { transform: `translateY(${hop * 0.6}px) scale(.62)`, opacity: 0.45, offset: t0 + dt * 0.45 },
        { transform: 'translateY(0) scale(1.08)', opacity: 1, offset: t0 + dt * 0.88 });
    }
    bf.push({ transform: 'translateY(0) scale(1, 1)', offset: 1 });
    sf.push({ transform: 'translateY(0) scale(1)', opacity: 1, offset: 1 });
    lifter.animate(bf, { duration: total, delay, composite: 'add' });
    // Bóng nằm lại trên mặt bàn: co nhỏ, nhạt đi khi quân nhấc lên
    if (el.dataset.shadow !== undefined) {
      try { el.animate(sf, { duration: total, delay, pseudoElement: '::before' }); } catch (e) { /* */ }
    }
    if (onLand) for (let k = 1; k <= n; k++) onLand(k, delay + times[k] - durs[k - 1] * 0.12);
    return total + delay;
  },

  center(el) {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  },

  // ================= Xúc xắc =================
  PIPS: { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] },
  pipsHTML(v) {
    const pips = UI.PIPS[v] || [];
    let html = '';
    for (let i = 0; i < 9; i++) html += pips.includes(i) ? `<span class="pip ${v === 1 ? 'red' : ''}"></span>` : '<span></span>';
    return html;
  },
  diceHTML(v, cls = '', key = 'dice') {
    return `<div class="dice ${cls}" data-key="${key}" data-morph-skip data-value="${v}">${UI.pipsHTML(v)}</div>`;
  },
  /** Lăn xúc xắc: đổi mặt liên tục rồi dừng ở mặt cuối */
  tumble(el, final, ms = 650) {
    if (!el) return;
    if (UI.reducedMotion) { el.innerHTML = UI.pipsHTML(final); return; }
    let t = 0;
    const iv = setInterval(() => {
      t += 70;
      el.innerHTML = UI.pipsHTML(t >= ms ? final : 1 + Math.floor(Math.random() * 6));
      if (t >= ms) clearInterval(iv);
    }, 70);
    el.animate([
      { transform: 'rotate(0) scale(.7)' }, { transform: 'rotate(200deg) scale(1.15)', offset: .5 },
      { transform: 'rotate(330deg) scale(.95)', offset: .8 }, { transform: 'rotate(360deg) scale(1)' },
    ], { duration: ms, easing: 'ease-out' });
  },
  /** Đồng bộ mặt xúc xắc (vì data-morph-skip nên morph không tự sửa bên trong) */
  syncDice(root) {
    root.querySelectorAll('.dice[data-value]').forEach((d) => {
      if (d.dataset.shown !== d.dataset.value && !d.dataset.rolling) { d.innerHTML = UI.pipsHTML(Number(d.dataset.value)); d.dataset.shown = d.dataset.value; }
    });
  },

  // ================= Âm thanh: chuyển cho sound.js =================
  get muted() { return Sound.muted; },
  setMuted(m) { Sound.setMuted(m); },
  sfx(type) { Sound.play(type); },
};
window.UI = UI; // `const` ở ngoài cùng không tự thành window.UI; table3d.js / chars3d.js hỏi qua window
