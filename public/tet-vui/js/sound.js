// Âm thanh tạo bằng Web Audio, không cần tệp nhạc.
const Snd = {
  on: true, ac: null, loop: 0,
  wake() { this.ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (this.ac.state === 'suspended') this.ac.resume(); },
  tone(f, at = 0, d = .15, type = 'triangle', v = .12, to = f) {
    if (!this.on || !this.ac) return;
    const o = this.ac.createOscillator(), g = this.ac.createGain(), t = this.ac.currentTime + at;
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(this.ac.destination); o.start(t); o.stop(t + d);
  },
  noise(d = .3, v = .3, f = 900) {
    if (!this.on || !this.ac) return;
    const n = this.ac.sampleRate * d, b = this.ac.createBuffer(1, n, this.ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const s = this.ac.createBufferSource(), l = this.ac.createBiquadFilter(), g = this.ac.createGain(); s.buffer = b; l.frequency.value = f; g.gain.value = v; s.connect(l).connect(g).connect(this.ac.destination); s.start();
  },
  coin(n = 0) { this.tone(880 + n * 60, 0, .07, 'square', .04); this.tone(1320 + n * 60, .05, .1, 'square', .04); },
  gold() { [988, 1319, 1568].forEach((f, i) => this.tone(f, i * .05, .12, 'square', .05)); },
  dash() { this.noise(.14, .12, 2200); }, hit() { this.noise(.16, .4, 700); this.tone(220, 0, .18, 'sawtooth', .12, 60); },
  ouch() { this.tone(520, 0, .3, 'sawtooth', .12, 130); this.noise(.25, .45, 900); }, boom() { this.noise(.6, .7, 500); this.tone(120, 0, .4, 'sine', .4, 35); },
  item() { [660, 880, 1100].forEach((f, i) => this.tone(f, i * .04, .08)); }, nag() { [420, 520, 390, 560].forEach((f, i) => this.tone(f, i * .09, .09, 'sawtooth', .08, f * 1.2)); },
  beep(hi) { this.tone(hi ? 1047 : 523, 0, hi ? .4 : .14, 'square', .08); }, gong() { this.tone(196, 0, .9, 'triangle', .25, 185); this.noise(.3, .2, 1500); },
  win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.tone(f, i * .11, .22)); },
  // nhạc nền ngũ cung, nhanh dần ở 15 giây cuối
  music(fast) {
    clearInterval(this.loop); let i = 0; const sc = [392, 440, 494, 587, 659, 784, 880, 988], mel = [4, 5, 3, 4, 2, 3, 1, 2, 4, 5, 6, 5, 4, 3, 2, 0];
    this.loop = setInterval(() => { const b = i % 16; if (b % 4 === 0) this.tone(110, 0, .12, 'sine', .2, 50); if (b % 4 === 2) this.noise(.05, .07, 5000); if (i % 2 === 0) this.tone(sc[mel[(i / 2) % 16]] * (i % 64 > 31 ? 1.122 : 1), 0, .16, 'triangle', .045); i++; }, fast ? 95 : 125);
  },
  quiet() { clearInterval(this.loop); this.loop = 0; },
};
