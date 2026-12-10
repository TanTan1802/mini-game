'use strict';
// ===================== BẦU CUA TÔM CÁ =====================
// Luật chi tiết: docs/luat-choi/bau-cua.md
//
// Mỗi ván một người làm nhà cái (xoay vòng), những người còn lại đặt cược
// lên 6 linh vật. Nhà cái lắc 3 xúc xắc trong bát rồi mở:
//   - linh vật ra k mặt (k = 1..3): người đặt thắng tiền cược × k, nhà cái trả
//   - linh vật không ra: nhà cái ăn tiền cược
// Điểm chỉ chuyển giữa người chơi với nhau nên tổng cả bàn luôn bằng 0.

const SYMS = ['bau', 'cua', 'tom', 'ca', 'ga', 'nai'];
const SYM_NAMES = { bau: 'Bầu', cua: 'Cua', tom: 'Tôm', ca: 'Cá', ga: 'Gà', nai: 'Nai' };
const CHIPS = [1, 2, 5];
const MAX_BET = 10; // tổng cược tối đa của mỗi người mỗi ván

const sumBets = (b) => Object.values(b || {}).reduce((a, x) => a + x, 0);

class BauCua {
  static meta = { id: 'baucua', name: 'Bầu Cua Tôm Cá', minPlayers: 2, maxPlayers: 6 };

  constructor(players, opts = {}) {
    this.rng = opts.rng || Math.random;
    this.players = players.map((p) => ({
      id: p.id, name: p.name, score: 0, delta: 0, items: [], bets: {}, ready: false, lastBets: null,
    }));
    this.log = [];
    this.hist = []; // các lần mở bát gần đây
    this.roundNo = 0;
    this.rollId = 0;
    this.dealer = Math.floor(this.rng() * this.players.length);
    this.newRound();
  }

  addLog(m) { this.log.push(m); if (this.log.length > 60) this.log.shift(); }

  get dealerP() { return this.players[this.dealer]; }

  bettors() { return this.players.filter((p, i) => i !== this.dealer); }

  newRound() {
    this.roundNo++;
    this.phase = 'bet';
    this.dice = null;
    this.result = null;
    this.players.forEach((p) => { p.bets = {}; p.ready = false; p.delta = 0; p.items = []; });
    this.addLog(`— Ván ${this.roundNo} — ${this.dealerP.name} làm nhà cái. Mời cả nhà đặt cược!`);
  }

  find(id) {
    const p = this.players.find((x) => x.id === id);
    if (!p) throw new Error('Bạn không ở trong ván này.');
    return p;
  }

  checkBets(bets) {
    const out = {};
    for (const [k, v] of Object.entries(bets || {})) {
      if (!SYMS.includes(k)) throw new Error('Linh vật không hợp lệ.');
      const n = Math.floor(Number(v));
      if (!(n > 0)) continue;
      out[k] = n;
    }
    if (sumBets(out) > MAX_BET) throw new Error(`Mỗi ván chỉ được đặt tối đa ${MAX_BET} điểm.`);
    return out;
  }

  action(playerId, a) {
    const p = this.find(playerId);
    const isDealer = p === this.dealerP;
    switch (a && a.type) {
      case 'bet': case 'unbet': case 'clear': case 'repeat': case 'ready': {
        if (this.phase !== 'bet') throw new Error('Chưa tới lúc đặt cược.');
        if (isDealer) throw new Error('Nhà cái không đặt cược.');
        if (p.ready && a.type !== 'ready') throw new Error('Bạn đã chốt cược rồi.');
        if (a.type === 'bet') {
          if (!SYMS.includes(a.sym)) throw new Error('Linh vật không hợp lệ.');
          const amt = Number(a.amount) || 1;
          if (!CHIPS.includes(amt)) throw new Error('Mệnh giá không hợp lệ.');
          if (sumBets(p.bets) + amt > MAX_BET) throw new Error(`Mỗi ván chỉ được đặt tối đa ${MAX_BET} điểm.`);
          p.bets[a.sym] = (p.bets[a.sym] || 0) + amt;
        } else if (a.type === 'unbet') {
          delete p.bets[a.sym];
        } else if (a.type === 'clear') {
          p.bets = {};
        } else if (a.type === 'repeat') {
          if (!p.lastBets) throw new Error('Chưa có ván trước để đặt lại.');
          p.bets = { ...p.lastBets };
        } else {
          if (p.ready) return;
          if (a.bets) p.bets = this.checkBets(a.bets);
          p.ready = true;
          if (this.bettors().every((q) => q.ready)) this.shake();
        }
        return;
      }
      case 'open':
        if (this.phase !== 'open') throw new Error('Bát chưa lắc xong.');
        if (!isDealer) throw new Error('Chỉ nhà cái được mở bát.');
        this.settle();
        return;
      case 'next':
        if (this.phase !== 'result') throw new Error('Ván chưa kết thúc.');
        this.dealer = (this.dealer + 1) % this.players.length;
        this.newRound();
        return;
      default:
        throw new Error('Thao tác không hợp lệ.');
    }
  }

  /** Mọi người đã chốt cược: nhà cái lắc bát (kết quả có ngay nhưng úp kín tới khi mở). */
  shake() {
    this.dice = [0, 1, 2].map(() => SYMS[Math.floor(this.rng() * 6)]);
    this.phase = 'open';
    this.rollId++;
    this.addLog(`${this.dealerP.name} đã lắc bát xong — chờ mở…`);
  }

  settle() {
    const d = this.dealerP;
    const count = (s) => this.dice.filter((x) => x === s).length;
    this.addLog(`🥣 Mở bát: ${this.dice.map((s) => SYM_NAMES[s]).join(' · ')}`);
    for (const p of this.bettors()) {
      let net = 0;
      for (const [s, amt] of Object.entries(p.bets)) {
        const k = count(s);
        const pts = k ? amt * k : -amt;
        net += pts;
        p.items.push({ label: k ? `${SYM_NAMES[s]} ra ${k} mặt (đặt ${amt})` : `${SYM_NAMES[s]} không ra (đặt ${amt})`, pts });
      }
      p.score += net;
      p.delta += net;
      d.score -= net;
      d.delta -= net;
      if (net) d.items.push({ label: net > 0 ? `Trả ${p.name}` : `Ăn của ${p.name}`, pts: -net });
      if (sumBets(p.bets)) p.lastBets = { ...p.bets };
    }
    const wins = this.bettors().filter((p) => p.delta > 0).map((p) => `${p.name} +${p.delta}`);
    this.addLog(wins.length ? `Thắng: ${wins.join(', ')}.` : `Nhà cái ${d.name} ăn cả bàn!`);
    this.hist.push(this.dice.slice());
    if (this.hist.length > 12) this.hist.shift();
    this.phase = 'result';
    this.result = {
      dice: this.dice.slice(),
      ranking: this.players.map((q) => ({
        id: q.id, name: q.name, delta: q.delta, total: q.score, items: q.items, dealer: q === d, bet: sumBets(q.bets),
      })).sort((a, b) => (b.delta - a.delta) || (b.total - a.total)),
    };
  }

  getState(playerId) {
    const d = this.dealerP;
    const me = this.players.find((p) => p.id === playerId);
    return {
      game: 'baucua',
      phase: this.phase,
      // Kết quả bị úp kín trong bát cho tới khi nhà cái mở
      dice: this.phase === 'result' ? this.dice : null,
      rollId: this.rollId,
      dealer: d.id,
      turn: this.phase === 'open' ? d.id : null,
      roundNo: this.roundNo,
      maxBet: MAX_BET,
      chips: CHIPS,
      players: this.players.map((p) => ({
        id: p.id, name: p.name, score: p.score, delta: p.delta, bets: p.bets, total: sumBets(p.bets),
        ready: p.ready, dealer: p === d,
      })),
      canRepeat: !!(me && me.lastBets && me !== d),
      result: this.result,
      hist: this.hist.slice(-8),
      log: this.log.slice(-30),
    };
  }

  playerLeft() {}
}

module.exports = { BauCua, SYMS, SYM_NAMES, CHIPS, MAX_BET };
