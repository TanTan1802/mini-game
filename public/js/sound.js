/* Âm thanh + rung (Phase 4: game feel).
 * Tiếng được tổng hợp bằng Web Audio (không cần tải file): mô phỏng vật liệu thật
 * — lá bài lướt/đập nỉ, chip đất sét va nhau, xúc xắc nảy trên gỗ, xu kim loại ngân.
 * Mỗi lần phát, cao độ lệch ngẫu nhiên ±5% để nghe không bị lặp máy móc.
 */
(function () {
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* */ } },
  };
  let ac = null, master = null, noiseBuf = null;

  function ctx() {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const comp = ac.createDynamicsCompressor();
      comp.threshold.value = -16; comp.ratio.value = 4;
      master = ac.createGain(); master.gain.value = 0.9;
      master.connect(comp).connect(ac.destination);
      // 1 giây nhiễu trắng tạo một lần rồi dùng lại (nhẹ hơn tạo mới mỗi tiếng)
      noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }

  // ---------- Viên gạch âm thanh ----------
  /** Nốt có đường bao (attack nhanh, tắt dần theo hàm mũ), có thể trượt cao độ */
  function tone(t, freq, dur, vol, o = {}) {
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = o.wave || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || dur));
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + (o.attack || 0.004));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(master);
    osc.start(t); osc.stop(t + dur + 0.03);
  }
  /** Tiếng nhiễu qua bộ lọc: lướt, đập, va chạm */
  function noise(t, dur, vol, freq, o = {}) {
    const src = ac.createBufferSource(); src.buffer = noiseBuf;
    const f = ac.createBiquadFilter(); f.type = o.type || 'bandpass'; f.Q.value = o.q || 1;
    f.frequency.setValueAtTime(freq, t);
    if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + dur);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + (o.attack || 0.003));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(master);
    src.start(t, Math.random() * 0.7, dur + 0.05);
  }
  /** Kim loại: các họa âm không nguyên (giống xu, chuông nhỏ) */
  function metal(t, base, dur, vol) {
    [[1, 1], [2.76, 0.5], [5.4, 0.28], [8.93, 0.14]].forEach(([m, a]) => tone(t, base * m, dur * (1.1 - a * 0.4), vol * a));
  }

  // ---------- Từng tiếng (j = hệ số cao độ ngẫu nhiên ±5%) ----------
  const LIB = {
    card(t, j) { noise(t, 0.05, 0.3, 4200 * j, { q: 0.8 }); noise(t + 0.03, 0.04, 0.12, 900 * j, { type: 'lowpass' }); },
    land(t, j) { noise(t, 0.07, 0.38, 520 * j, { type: 'lowpass' }); noise(t, 0.018, 0.16, 2600 * j, { q: 2 }); },
    deal(t, j) { for (let k = 0; k < 4; k++) LIB.card(t + k * 0.075, j * (0.97 + Math.random() * 0.06)); },
    shuffle(t, j) { // xào kiểu riffle: tiếng tách nhanh dần
      let x = 0;
      for (let k = 0; k < 20; k++) { noise(t + x, 0.025, 0.16 + Math.random() * 0.08, (3000 + Math.random() * 2200) * j, { q: 1.4 }); x += 0.034 - k * 0.0009; }
      noise(t + x + 0.02, 0.09, 0.3, 700 * j, { type: 'lowpass' });
    },
    chip(t, j) { // chip đất sét: tiếng "tách" cao, khô
      noise(t, 0.022, 0.35, 3400 * j, { q: 7 }); noise(t, 0.03, 0.2, 5600 * j, { q: 9 });
      tone(t, 2950 * j, 0.06, 0.05, { wave: 'triangle' });
    },
    chips(t, j) { let x = 0; for (let k = 0; k < 6; k++) { LIB.chip(t + x, j * (0.92 + Math.random() * 0.16)); x += 0.03 + Math.random() * 0.045; } },
    coin(t, j) { metal(t, 1750 * j, 0.45, 0.08); noise(t, 0.015, 0.2, 6000, { q: 3 }); metal(t + 0.09, 2050 * j, 0.35, 0.05); },
    dice(t, j) { // xúc xắc nảy trên gỗ: khoảng cách và lực giảm dần
      let x = 0, v = 0.55;
      for (let k = 0; k < 6; k++) {
        noise(t + x, 0.04, v, (1100 + Math.random() * 600) * j, { q: 2.5 });
        tone(t + x, (190 + Math.random() * 40) * j, 0.05, v * 0.4, { to: 120 });
        x += 0.13 * Math.pow(0.78, k) + Math.random() * 0.02; v *= 0.72;
      }
    },
    step(t, j) { tone(t, 520 * j, 0.07, 0.07, { wave: 'triangle', to: 380 }); noise(t, 0.03, 0.12, 1500 * j, { q: 3 }); },
    turn(t, j) { [[784, 0], [1175, 0.12]].forEach(([f, d]) => { tone(t + d, f * j, 0.5, 0.07); tone(t + d, f * 2.01 * j, 0.25, 0.02); }); },
    kick(t, j) { // vút + đập
      noise(t, 0.18, 0.3, 400, { to: 2400 * j, q: 2 });
      tone(t + 0.14, 140 * j, 0.25, 0.3, { to: 55 }); noise(t + 0.14, 0.1, 0.4, 600, { type: 'lowpass' });
    },
    chop(t, j) { // bộ chặt đập xuống, nảy 2 lần
      [[0, 1], [0.13, 0.45]].forEach(([d, a]) => {
        tone(t + d, 95 * j, 0.35 * a + 0.1, 0.45 * a, { to: 40 });
        noise(t + d, 0.16, 0.55 * a, 380, { type: 'lowpass' });
        noise(t + d, 0.03, 0.3 * a, 3200 * j, { q: 1.2 });
      });
    },
    boom(t, j) { LIB.chop(t, j); noise(t, 0.6, 0.25, 160, { type: 'lowpass' }); },
    buy(t, j) { [523, 659, 784].forEach((f, k) => { tone(t + k * 0.08, f * j, 0.3, 0.09, { wave: 'triangle' }); }); LIB.coin(t + 0.2, j); },
    win(t, j) { [523, 659, 784, 1047].forEach((f, k) => { tone(t + k * 0.11, f * j, 0.45, 0.09, { wave: 'triangle' }); tone(t + k * 0.11, f * 2 * j, 0.2, 0.02); }); },
    bad(t, j) { tone(t, 330 * j, 0.18, 0.1, { wave: 'square', to: 300 }); tone(t + 0.14, 220 * j, 0.32, 0.1, { wave: 'square', to: 180 }); },
    whoosh(t, j) { noise(t, 0.28, 0.26, 300, { to: 1600 * j, q: 1.5 }); },
    fanfare(t, j) {
      [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36], [784, 0.52], [1047, 0.64]].forEach(([f, d]) => {
        tone(t + d, f * j, 0.38, 0.09, { wave: 'triangle' }); tone(t + d, f / 2 * j, 0.38, 0.05); tone(t + d, f * 3 * j, 0.15, 0.012);
      });
      metal(t + 0.64, 2400, 0.9, 0.04);
    },
  };

  // ---------- Rung: bảng nhịp theo sự kiện ----------
  const HAPTIC = {
    turn: [40],           // tới lượt mình
    hit: [60, 50, 60],    // chặt heo, đá ngựa, bị chặt
    win: [30, 40, 30, 40, 30],
    error: [25],
  };

  const Sound = {
    muted: store.get('vct-muted') === '1',
    hapticOn: store.get('vct-haptic') !== '0',
    setMuted(m) { Sound.muted = m; store.set('vct-muted', m ? '1' : '0'); },
    setHaptic(on) { Sound.hapticOn = on; store.set('vct-haptic', on ? '1' : '0'); if (on) Sound.haptic('turn'); },
    play(type) {
      if (Sound.muted || !LIB[type]) return;
      try { ctx(); LIB[type](ac.currentTime + 0.005, 0.95 + Math.random() * 0.1); } catch (e) { /* trình duyệt chặn âm thanh */ }
    },
    haptic(kind) {
      if (!Sound.hapticOn || !HAPTIC[kind]) return;
      try { navigator.vibrate && navigator.vibrate(HAPTIC[kind]); } catch (e) { /* */ }
    },
    kinds: Object.keys(LIB),
  };
  window.Sound = Sound;
})();
