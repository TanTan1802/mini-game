// Xem lại ván vừa chơi: ghi lại mọi trạng thái game máy này nhận được trong ván
// (đúng góc nhìn của mình, không lộ bài người khác), hết ván thì phát lại bằng chính giao diện game.
// Chạy cho mọi game, cả chế độ server lẫn P2P, không cần sửa phía máy chủ.
(function () {
  const MAX_FRAMES = 500; // ván dài (Tỷ Phú) chỉ giữ đoạn cuối cho nhẹ máy
  const MIN_GAP = 280;
  const MAX_GAP = 2600;
  // game có diễn chuyển động dài (rải sỏi, đi quân) cần chờ diễn xong mới sang nước sau
  const GAME_GAP = { oanquan: 6000, typhu: 4200, cangua: 3200 };
  const SPEEDS = [1, 2, 4];

  let cur = null; // ván đang ghi: { game, frames: [{t, s}], lastJSON, done }
  let last = null; // ván đã xong gần nhất
  let player = null; // trạng thái đang phát

  const outcomeOf = (s) => { try { return window.Stats && window.Stats.outcome(s); } catch (e) { return null; } };

  /** Gọi mỗi khi nhận trạng thái game mới. */
  function capture(s) {
    if (!s || !s.game) return;
    const json = JSON.stringify(s);
    const ended = !!outcomeOf(s);
    // Bắt đầu ván mới: đổi game, hoặc ván trước đã xong mà giờ lại đang chơi
    if (!cur || cur.game !== s.game || (cur.done && !ended)) cur = { game: s.game, frames: [], lastJSON: '', done: false };
    if (json === cur.lastJSON) return;
    cur.lastJSON = json;
    cur.frames.push({ t: Date.now(), s: JSON.parse(json) });
    if (cur.frames.length > MAX_FRAMES) cur.frames.splice(0, cur.frames.length - MAX_FRAMES);
    if (ended && !cur.done) {
      cur.done = true;
      if (cur.frames.length >= 3) last = { game: cur.game, frames: cur.frames, at: Date.now() };
    }
  }

  function has(game) { return !!(last && (!game || last.game === game)); }

  /**
   * Mở trình phát. opts.render(state) vẽ một khung; opts.onExit() khi thoát;
   * opts.liveTurn() → true nếu ngoài ván thật đang tới lượt mình (để nhắc quay lại).
   */
  function start(opts) {
    if (!last) return false;
    stop(true);
    player = { opts, game: last.game, frames: last.frames, k: 0, playing: true, speed: 1, timer: 0 };
    document.body.classList.add('replaying');
    const bar = document.createElement('div');
    bar.id = 'replay-bar';
    bar.className = 'replay-bar';
    bar.innerHTML = `
      <div class="rp-top"><span class="rp-tag">⏮ XEM LẠI VÁN</span><span class="rp-pos"></span>
        <button class="rp-live hidden" data-rp="exit">🔔 Tới lượt bạn!</button>
        <button class="rp-x" data-rp="exit" aria-label="Thoát xem lại">✕</button></div>
      <input class="rp-seek" type="range" min="0" max="${player.frames.length - 1}" value="0" aria-label="Tua ván">
      <div class="rp-btns">
        <button data-rp="first" aria-label="Về đầu ván">⏮</button>
        <button data-rp="prev" aria-label="Lùi một nước">⏪</button>
        <button data-rp="play" class="rp-play" aria-label="Phát / dừng">⏸</button>
        <button data-rp="next" aria-label="Tới một nước">⏩</button>
        <button data-rp="speed" class="rp-speed" aria-label="Tốc độ">1×</button>
      </div>`;
    document.body.appendChild(bar);
    bar.addEventListener('click', (e) => {
      const b = e.target.closest('[data-rp]');
      if (!b) return;
      const a = b.dataset.rp;
      if (a === 'exit') return stop();
      if (a === 'play') { if (player.k >= player.frames.length - 1) player.k = 0; setPlaying(!player.playing); return; }
      if (a === 'speed') { player.speed = SPEEDS[(SPEEDS.indexOf(player.speed) + 1) % SPEEDS.length]; sync(); return; }
      setPlaying(false);
      if (a === 'first') show(0);
      if (a === 'prev') show(player.k - 1);
      if (a === 'next') show(player.k + 1);
    });
    bar.querySelector('.rp-seek').addEventListener('input', (e) => { const k = Number(e.target.value); setPlaying(false); show(k); });
    player.key = (e) => {
      if (e.key === 'Escape') stop();
      else if (e.key === ' ') { e.preventDefault(); setPlaying(!player.playing); }
      else if (e.key === 'ArrowLeft') { setPlaying(false); show(player.k - 1); }
      else if (e.key === 'ArrowRight') { setPlaying(false); show(player.k + 1); }
    };
    document.addEventListener('keydown', player.key);
    show(0);
    schedule();
    return true;
  }

  function show(k) {
    if (!player) return;
    player.k = Math.max(0, Math.min(player.frames.length - 1, k));
    try { player.opts.render(player.frames[player.k].s); } catch (e) { /* một khung lỗi thì bỏ qua */ }
    sync();
  }

  function sync() {
    const bar = document.getElementById('replay-bar');
    if (!bar || !player) return;
    bar.querySelector('.rp-seek').value = player.k;
    bar.querySelector('.rp-pos').textContent = `${player.k + 1}/${player.frames.length}`;
    bar.querySelector('.rp-play').textContent = player.playing ? '⏸' : '▶';
    bar.querySelector('.rp-speed').textContent = `${player.speed}×`;
    const live = player.opts.liveTurn && player.opts.liveTurn();
    bar.querySelector('.rp-live').classList.toggle('hidden', !live);
  }

  function setPlaying(on) {
    player.playing = on;
    clearTimeout(player.timer);
    if (on) schedule();
    sync();
  }

  function schedule() {
    clearTimeout(player.timer);
    if (!player.playing) return;
    const { frames, k } = player;
    if (k >= frames.length - 1) { player.playing = false; sync(); return; }
    const gap = Math.max(MIN_GAP, Math.min(GAME_GAP[player.game] || MAX_GAP, frames[k + 1].t - frames[k].t)) / player.speed;
    player.timer = setTimeout(() => { if (!player) return; show(player.k + 1); schedule(); }, gap);
  }

  function stop(silent) {
    if (!player) return;
    clearTimeout(player.timer);
    document.removeEventListener('keydown', player.key);
    const bar = document.getElementById('replay-bar');
    if (bar) bar.remove();
    document.body.classList.remove('replaying');
    const p = player;
    player = null;
    if (!silent && p.opts.onExit) p.opts.onExit();
  }

  /** Ngoài ván thật có gì mới (vd. tới lượt mình) thì cập nhật nút nhắc. */
  function poke() { if (player) sync(); }

  window.Replay = { capture, has, start, stop, poke, get active() { return !!player; }, _state: () => ({ cur, last }) };
})();
