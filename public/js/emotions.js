/* Cảm xúc nhân vật: suy ra từ diễn biến game + chớp mắt khi rảnh.
 * 5 cảm xúc: happy (Vui), nervous (Hồi hộp), sad (Buồn), smug (Đắc ý), thinking (Suy nghĩ).
 * - Cảm xúc "sự kiện" (chặt heo, đá ngựa, thắng ván...) giữ vài giây rồi hết.
 * - Cảm xúc "trạng thái" (còn 1 lá, all-in, ở tù, đang tới lượt) suy ra từ state hiện tại.
 */
(function () {
  // Động tác làm một lần (chỉ nhân vật 3D diễn được): đánh bài, đặt tiền / gõ bàn, đổ xúc xắc, bỏ lượt
  const ACTS = { play: 950, put: 900, roll: 1250, pass: 1500, talk: 2200 };
  const timed = new Map(); // id -> { emo, until }
  let timer = null;
  let onChange = () => {};
  let prev = null;

  function set(id, emo, ms = 3200) {
    if (!id) return;
    timed.set(id, { emo, until: Date.now() + ms });
    schedule();
  }
  function act(id, kind) {
    if (!id || !window.Avatar || !Avatar.use3d) return;
    const t = timed.get(id);
    if (t && !ACTS[t.emo] && t.until > Date.now()) return; // đang vui / buồn thì thôi
    set(id, kind, ACTS[kind] + 40);
  }

  /** So hai state liên tiếp: ai vừa làm gì trên bàn */
  function observeActs(s, p0, old) {
    if (s.result && !p0.result) return;
    const each = (fn) => s.players.forEach((p) => { const o = old.get(p.id); if (o) fn(p, o); });
    switch (s.game) {
      case 'tienlen': case 'samloc':
        if (s.gameNo !== p0.gameNo) return;
        each((p, o) => { if (p.count < o.count) act(p.id, 'play'); else if (p.passed && !o.passed) act(p.id, 'pass'); }); break;
      case 'phom':
        if (s.dealId !== p0.dealId) return;
        each((p, o) => { if (p.made > o.made) act(p.id, 'play'); else if (p.count > o.count) act(p.id, 'put'); }); break;
      case 'poker':
        each((p, o) => { if (p.lastAction && p.lastAction !== o.lastAction && !p.allIn) act(p.id, /Úp/.test(p.lastAction) ? 'pass' : 'put'); }); break;
      case 'xidach':
        if (s.dealId !== p0.dealId) return;
        each((p, o) => { if (p.count > o.count) act(p.id, 'put'); else if (p.stood && !o.stood) act(p.id, 'pass'); }); break;
      case 'cangua': case 'typhu':
        if (s.rollId && s.rollId !== p0.rollId) act(p0.turn || s.turn, 'roll'); break;
      case 'oanquan':
        if (s.lastMove && s.lastMove.by && (!p0.lastMove || s.lastMove.id !== p0.lastMove.id)) act(s.lastMove.by, 'put'); break;
    }
  }

  function schedule() {
    clearTimeout(timer);
    let next = Infinity;
    for (const v of timed.values()) next = Math.min(next, v.until);
    if (next < Infinity) timer = setTimeout(() => { expire(); onChange(); }, Math.max(30, next - Date.now() + 20));
  }
  function expire() {
    const now = Date.now();
    for (const [k, v] of timed) if (v.until <= now) timed.delete(k);
    schedule();
  }
  function clear() { timed.clear(); clearTimeout(timer); prev = null; }

  /** Cảm xúc hiện tại của người chơi id trong state s */
  function get(id, s) {
    const t = timed.get(id);
    if (t && t.until > Date.now() && (!ACTS[t.emo] || Avatar.use3d)) return t.emo;
    if (!s || !s.players) return null;
    const p = s.players.find((x) => x.id === id);
    if (!p) return null;
    switch (s.game) {
      case 'tienlen': case 'samloc': if (s.phase === 'playing' && p.count === 1 && !p.finished) return 'nervous'; break;
      case 'poker': if (p.allIn && !p.folded && s.phase === 'betting') return 'nervous'; break;
      case 'loto': if (p.wait) return 'nervous'; break;
      case 'typhu':
        if (p.bankrupt) return 'sad';
        if (p.inJail) return 'sad';
        if (p.money < 0) return 'nervous';
        break;
    }
    if (s.turn === id && !s.result) return 'thinking';
    return null;
  }

  const key = (r) => (r ? JSON.stringify(r.ranking || r.pots || r) : '');

  /** So state cũ - mới để bắt sự kiện gây cảm xúc */
  function observe(s) {
    const p0 = prev && prev.game === s.game ? prev : null;
    prev = s;
    if (!p0 || !s.players) return;
    const old = new Map(p0.players.map((p) => [p.id, p]));
    observeActs(s, p0, old);

    // Kết quả ván mới: người được điểm vui, người mất điểm buồn
    if (s.result && key(s.result) !== key(p0.result) && s.result.ranking) {
      const rk = s.result.ranking;
      const best = Math.max(...rk.map((r) => r.delta || 0));
      for (const r of rk) {
        const d = r.delta || 0;
        if (d > 0) set(r.id, d === best ? 'happy' : 'smug', 4500); // thắng nhất thì ăn mừng, thắng nhẹ thì đắc ý
        else if (d < 0 || r.burned) set(r.id, 'sad', 4500);
      }
      if (s.game === 'tienlen' || s.game === 'samloc') rk.forEach((r) => { if (r.place === 1) set(r.id, 'happy', 4500); });
      return;
    }

    switch (s.game) {
      case 'tienlen': case 'samloc':
      case 'cangua': {
        // Điểm đổi giữa ván = chặt heo / đá ngựa
        if (s.result) break;
        for (const p of s.players) {
          const o = old.get(p.id);
          if (!o) continue;
          const d = (p.score || 0) - (o.score || 0);
          if (d > 0) set(p.id, 'smug');
          else if (d < 0) set(p.id, 'sad');
        }
        break;
      }
      case 'phom': { // ăn được lá: người ăn đắc ý, người bị ăn tiếc
        const t = s.lastTake;
        if (t && t.eat && (!p0.lastTake || p0.lastTake.n !== t.n)) { set(t.id, 'smug', 2600); set(t.from, 'sad', 2600); }
        break;
      }
      case 'xidach': { // vừa được xét bài
        for (const p of s.players) { const o = old.get(p.id); if (o && p.settled && !o.settled && !p.dealer && p.delta) set(p.id, p.delta > 0 ? 'happy' : 'sad', 3000); }
        break;
      }
      case 'poker': {
        for (const p of s.players) {
          const o = old.get(p.id);
          if (o && p.allIn && !o.allIn) set(p.id, 'smug', 2200);
        }
        break;
      }
      case 'typhu': {
        if (s.winner && !p0.winner) {
          s.players.forEach((p) => set(p.id, p.id === s.winner || p.name === s.winner ? 'happy' : 'sad', 6000));
          break;
        }
        const gain = [], loss = [];
        for (const p of s.players) {
          const o = old.get(p.id);
          if (!o) continue;
          if (p.bankrupt && !o.bankrupt) { set(p.id, 'sad', 5000); continue; }
          if (p.inJail && !o.inJail) continue; // trạng thái tù tự buồn
          const d = p.money - o.money;
          if (d >= 20) gain.push(p.id); else if (d <= -20) loss.push(p.id);
        }
        // Có người được - có người mất cùng lúc: trả tiền thuê
        if (gain.length && loss.length) { gain.forEach((id) => set(id, 'happy')); loss.forEach((id) => set(id, 'sad')); }
        // Mua đất: tiền giảm + có thêm đất
        else if (loss.length === 1 && s.board && p0.board) {
          const id = loss[0];
          const own = (b) => b.filter((q) => q && q.owner === id).length;
          if (own(s.board) > own(p0.board)) set(id, 'happy', 2500);
        } else if (gain.length === 1 && !loss.length) set(gain[0], 'happy', 2000);
        break;
      }
    }
  }

  // ---------- Chớp mắt ----------
  const BLINK_SEL = '.lu-fig .avatar-svg, .ae-preview .avatar-svg, .seat-av .avatar-svg, .pill-av .avatar-svg, .cn-av .avatar-svg, .profile-avatar .avatar-svg, .tl-me-av .avatar-svg, .pk-me-av .avatar-svg';
  setInterval(() => {
    if (document.hidden || document.body.classList.contains('lite')) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // nhân vật 3D tự chớp mắt trong hình, chỉ hình phẳng mới cần class.
    // Tên phải riêng (av-blink): class .blink chung làm mờ cả phần tử → cả người chớp tối mỗi lần chớp mắt
    const list = [...document.querySelectorAll(BLINK_SEL)].filter((e) => !e.classList.contains('c3d') && !e.closest('.c3d'));
    if (!list.length) return;
    // Mỗi nhịp chỉ 1 nhân vật chớp → trông tự nhiên, không đồng loạt
    if (Math.random() < 0.45) return;
    const el = list[(Math.random() * list.length) | 0];
    el.classList.add('av-blink');
    setTimeout(() => el.classList.remove('av-blink'), 150);
  }, 420);

  window.Emo = {
    set, get, clear, observe,
    /** Nhân vật 3D làm một động tác (vd. 'talk' khi gửi tin nhắn); trả về false nếu đang bận cảm xúc */
    act,
    onChange(fn) { onChange = fn; },
    redraw() { onChange(); },
  };
})();
