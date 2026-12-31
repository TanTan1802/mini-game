'use strict';
// ===================== LÔ TÔ =====================
// Luật chi tiết: docs/luat-choi/lo-to.md
//
// Mỗi người một tờ dò 9 hàng × 9 cột, mỗi hàng 5 số (cột đầu 1–9, cột hai 10–19 … cột cuối 80–90).
// Máy bốc số từ 1 tới 90 theo nhịp; ai dò đủ 5 số trên một hàng thì hô "KINH" và thắng.
// Mỗi người thua trả STAKE điểm cho mỗi người kinh nên tổng cả bàn luôn bằng 0.

const STAKE = 5;
const SPEEDS = { slow: 7500, mid: 5500, fast: 3200 }; // ms giữa hai lần bốc số
const START_MS = 3500; // chờ xúc túi trước số đầu tiên
const LAST_MS = 15000; // hết 90 số: chờ ai còn sót thì kinh nốt

function shuffle(a, rng) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Tờ dò: 9 hàng × 9 cột, 0 là ô trống. Hàng nào cũng 5 số, cột nào cũng 5 số, trong cột số tăng dần từ trên xuống. */
function makeSheet(rng) {
  // vòng xoay 5/9 cho mọi hàng, mọi cột đúng 5 ô; rồi xáo hàng và cột
  const on = new Set(shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8], rng).slice(0, 5));
  const rows = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8], rng);
  const cols = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8], rng);
  const sheet = rows.map((r) => cols.map((c) => (on.has((r + c) % 9) ? 1 : 0)));
  for (let c = 0; c < 9; c++) {
    const from = c ? c * 10 : 1;
    const to = c === 8 ? 90 : c * 10 + 9;
    const pool = shuffle(Array.from({ length: to - from + 1 }, (_, i) => from + i), rng).slice(0, 5).sort((a, b) => a - b);
    for (let r = 0; r < 9; r++) if (sheet[r][c]) sheet[r][c] = pool.shift();
  }
  return sheet;
}

class LoTo {
  static meta = { id: 'loto', name: 'Lô Tô', minPlayers: 2, maxPlayers: 10 };

  constructor(players, opts = {}) {
    this.rng = opts.rng || Math.random;
    this.players = players.map((p) => ({ id: p.id, name: p.name, score: 0, delta: 0, items: [], ready: false, auto: false, marks: [], sheet: null, no: 0 }));
    this.players.forEach((p) => this.deal(p));
    this.speed = 'mid';
    this.paused = false;
    this.log = [];
    this.roundNo = 0;
    this.newRound();
  }

  addLog(m) { this.log.push(m); if (this.log.length > 60) this.log.shift(); }

  deal(p) {
    p.sheet = makeSheet(this.rng);
    p.no = 1 + Math.floor(this.rng() * 99); // số của tờ: chỉ để gọi tên và chọn màu giấy
  }

  newRound() {
    this.roundNo++;
    this.phase = 'pick';
    this.bag = shuffle(Array.from({ length: 90 }, (_, i) => i + 1), this.rng);
    this.called = [];
    this.result = null;
    this.paused = false;
    this.players.forEach((p) => Object.assign(p, { ready: false, delta: 0, items: [], marks: [] }));
    this.addLog(`— Ván ${this.roundNo} — Chọn tờ dò nào!`);
  }

  find(id) {
    const p = this.players.find((x) => x.id === id);
    if (!p) throw new Error('Bạn không ở trong ván này.');
    return p;
  }

  /** Các hàng của p đã ra đủ 5 số. */
  fullRows(p) { return p.sheet.map((_, r) => r).filter((r) => p.sheet[r].every((n) => !n || this.called.includes(n))); }

  /** Còn thiếu ít nhất mấy số thì đủ một hàng (tính theo số đã ra). */
  need(p) { return Math.min(...p.sheet.map((row) => row.filter((n) => n && !this.called.includes(n)).length)); }

  has(p, n) { return p.sheet.some((row) => row.includes(n)); }

  action(playerId, a) {
    const p = this.find(playerId);
    switch (a && a.type) {
      case 'swap':
        if (this.phase !== 'pick' || p.ready) throw new Error('Chỉ đổi tờ được trước khi bấm chơi.');
        this.deal(p);
        return;
      case 'ready':
        if (this.phase !== 'pick') throw new Error('Ván đã bắt đầu rồi.');
        p.ready = true;
        if (this.players.every((q) => q.ready)) {
          this.phase = 'call';
          this.addLog('🎒 Xúc túi — bắt đầu bốc số!');
        }
        return;
      case 'auto':
        p.auto = !!a.on;
        return;
      case 'mark': {
        const n = Number(a.n);
        if (this.phase !== 'call') throw new Error('Chưa tới lúc dò số.');
        if (!Number.isInteger(n) || !this.has(p, n)) throw new Error('Số này không có trên tờ của bạn.');
        if (!this.called.includes(n)) throw new Error(`Số ${n} chưa ra.`);
        if (!p.marks.includes(n)) p.marks.push(n);
        return;
      }
      case 'kinh':
        if (this.phase !== 'call') throw new Error('Ván đã xong rồi.');
        if (!this.fullRows(p).length) throw new Error('Chưa đủ 5 số trên một hàng — dò lại nhé!');
        this.settle(p);
        return;
      case 'speed':
        if (!a._host) throw new Error('Chỉ chủ phòng chỉnh được nhịp bốc số.');
        if (!Object.prototype.hasOwnProperty.call(SPEEDS, a.v)) throw new Error('Nhịp không hợp lệ.');
        this.speed = a.v;
        return;
      case 'pause':
        if (!a._host) throw new Error('Chỉ chủ phòng tạm dừng được.');
        if (this.phase !== 'call') throw new Error('Chưa bốc số.');
        this.paused = !!a.on;
        return;
      case 'next':
        if (this.phase !== 'ended') throw new Error('Ván chưa kết thúc.');
        this.newRound(); // giữ tờ cũ (ai thích tờ hên thì giữ), muốn đổi thì bấm đổi
        return;
      default:
        throw new Error('Thao tác không hợp lệ.');
    }
  }

  // ---------- Bốc số theo nhịp: phòng hẹn giờ theo clock() rồi gọi tick() ----------
  clock() {
    if (this.phase !== 'call' || this.paused) return null;
    const n = this.called.length;
    return { key: `${this.roundNo}:${n}`, ms: !n ? START_MS : n === 90 ? LAST_MS : SPEEDS[this.speed] };
  }

  tick() {
    if (this.phase !== 'call' || this.paused) return;
    if (this.called.length === 90) { this.settle(null); return; }
    const was = new Set(this.players.filter((p) => this.need(p) === 1).map((p) => p.id));
    const n = this.bag[this.called.length];
    this.called.push(n);
    const fresh = this.players.filter((p) => !was.has(p.id) && this.need(p) === 1);
    this.addLog(`🔢 Số ${n}${fresh.length ? ` — ${fresh.map((p) => p.name).join(', ')} đang CHỜ!` : ''}`);
  }

  settle(first) {
    const last = this.called[this.called.length - 1];
    // Người hô trước thắng; ai cũng vừa đủ hàng nhờ đúng số cuối này thì cùng kinh
    const winners = !first ? [] : this.players.filter((p) => p === first || this.fullRows(p).some((r) => p.sheet[r].includes(last)));
    const losers = this.players.filter((p) => !winners.includes(p));
    for (const w of winners) {
      for (const l of losers) {
        w.delta += STAKE; w.score += STAKE; l.delta -= STAKE; l.score -= STAKE;
        l.items.push({ label: `Trả ${w.name}`, pts: -STAKE });
      }
      if (losers.length) w.items.push({ label: `KINH — thu ${losers.length} người`, pts: STAKE * losers.length });
    }
    this.addLog(winners.length ? `🎉 KINH! ${winners.map((p) => p.name).join(' và ')} thắng sau ${this.called.length} số.` : 'Hết 90 số mà không ai hô kinh — ván hoà.');
    const rowOf = (p) => { const f = this.fullRows(p); const r = f.find((x) => p.sheet[x].includes(last)); return p.sheet[r === undefined ? f[0] : r].filter(Boolean); };
    this.phase = 'ended';
    this.result = {
      winners: winners.map((p) => ({ id: p.id, row: rowOf(p), no: p.no })),
      count: this.called.length,
      ranking: this.players.map((p) => ({
        id: p.id, name: p.name, delta: p.delta, total: p.score, items: p.items, need: this.need(p), place: !winners.length ? 0 : winners.includes(p) ? 1 : 2,
      })).sort((a, b) => a.place - b.place || a.need - b.need || b.total - a.total),
    };
  }

  getState(playerId) {
    const me = this.players.find((p) => p.id === playerId);
    return {
      game: 'loto', phase: this.phase, roundNo: this.roundNo, turn: null, stake: STAKE,
      called: this.called, speed: this.speed, paused: this.paused,
      mySheet: me ? me.sheet : null, myNo: me ? me.no : 0,
      myMarks: !me ? [] : me.auto ? this.called.filter((n) => this.has(me, n)) : me.marks,
      players: this.players.map((p) => ({
        id: p.id, name: p.name, score: p.score, delta: p.delta, ready: p.ready, auto: p.auto, no: p.no,
        wait: this.phase === 'call' && this.need(p) <= 1, // đang chờ một số (không nói số nào)
      })),
      result: this.result,
      log: this.log.slice(-30),
    };
  }

  playerLeft() {}
}

module.exports = { LoTo, makeSheet, STAKE, SPEEDS };
