'use strict';
// ===================== XÌ DÁCH =====================
// Luật chi tiết: docs/luat-choi/xi-dach.md
//
// Mỗi ván một người làm nhà cái (xoay vòng). Người chơi đặt cược, mỗi người 2 lá.
// Lần lượt từng người rút thêm (tối đa 5 lá) hoặc dằn (phải đủ 16 điểm).
// Nhà cái rút cuối; đủ 15 điểm mới được "xét" (so bài) từng người hoặc lật hết.
// Hạng bài: Xì Bàn (2 lá A) > Xì Dách (A + lá 10/J/Q/K) > Ngũ Linh (5 lá ≤ 21) > điểm thường.
// Quá 21 là quắc (thua); nhà cái và người chơi cùng quắc thì hoà.
// Điểm chỉ chuyển giữa người chơi với nhà cái nên tổng cả bàn luôn bằng 0.

const { newDeck, shuffle } = require('./cards');

const CHIPS = [1, 2, 5];
const PLAYER_MIN = 16; // người chơi phải "đủ tuổi" mới được dằn
const DEALER_MIN = 15; // nhà cái đủ 15 mới được xét bài
const MAX_CARDS = 5;
const KIND_NAMES = { xiban: 'Xì Bàn', xidach: 'Xì Dách', ngulinh: 'Ngũ Linh', quac: 'Quắc', normal: '' };
const KIND_RANK = { xiban: 5, xidach: 4, ngulinh: 3, normal: 2, quac: 0 };
const KIND_MULT = { xiban: 3, xidach: 2, ngulinh: 2, normal: 1 };

const rankOf = (c) => c.slice(0, -1);
const isTen = (c) => ['10', 'J', 'Q', 'K'].includes(rankOf(c));

/** Điểm tốt nhất của bộ bài (A linh hoạt theo số lá), quá 21 thì trả về điểm nhỏ nhất. */
function points(hand) {
  let base = 0;
  let aces = 0;
  for (const c of hand) {
    const r = rankOf(c);
    if (r === 'A') aces++;
    else base += ['J', 'Q', 'K', '10'].includes(r) ? 10 : Number(r);
  }
  const opts = hand.length <= 2 ? [11, 10, 1] : hand.length === 3 ? [10, 1] : [1];
  let sums = [base];
  for (let i = 0; i < aces; i++) sums = sums.flatMap((s) => opts.map((o) => s + o));
  const ok = sums.filter((s) => s <= 21);
  return ok.length ? Math.max(...ok) : Math.min(...sums);
}

/** Loại bài: xiban | xidach | ngulinh | quac | normal */
function kind(hand) {
  if (hand.length === 2) {
    const a = hand.filter((c) => rankOf(c) === 'A').length;
    if (a === 2) return 'xiban';
    if (a === 1 && hand.some(isTen)) return 'xidach';
  }
  const p = points(hand);
  if (p > 21) return 'quac';
  if (hand.length >= MAX_CARDS) return 'ngulinh';
  return 'normal';
}

/** So bài: >0 người chơi thắng, <0 nhà cái thắng, 0 hoà. */
function compare(playerHand, dealerHand) {
  const kp = kind(playerHand);
  const kd = kind(dealerHand);
  if (kp === 'quac' && kd === 'quac') return 0;
  if (kp === 'quac') return -1;
  if (kd === 'quac') return 1;
  if (KIND_RANK[kp] !== KIND_RANK[kd]) return KIND_RANK[kp] - KIND_RANK[kd];
  if (kp === 'normal') return points(playerHand) - points(dealerHand);
  if (kp === 'ngulinh') return points(dealerHand) - points(playerHand); // hai Ngũ Linh: ít điểm hơn thắng
  return 0;
}

const describe = (hand) => {
  const k = kind(hand);
  return k === 'normal' ? `${points(hand)} điểm` : k === 'quac' ? `Quắc (${points(hand)})` : `${KIND_NAMES[k]}${k === 'ngulinh' ? ` (${points(hand)})` : ''}`;
};

class XiDach {
  static meta = { id: 'xidach', name: 'Xì Dách', minPlayers: 2, maxPlayers: 6 };

  constructor(players, opts = {}) {
    this.rng = opts.rng || Math.random;
    this.players = players.map((p) => ({
      id: p.id, name: p.name, score: 0, delta: 0, items: [], hand: [], bet: 0, lastBet: 2,
      stood: false, settled: false, outcome: null,
    }));
    this.log = [];
    this.roundNo = 0;
    this.dealer = Math.floor(this.rng() * this.players.length);
    this.newRound();
  }

  addLog(m) { this.log.push(m); if (this.log.length > 60) this.log.shift(); }
  get dealerP() { return this.players[this.dealer]; }
  bettors() { return this.players.filter((p, i) => i !== this.dealer); }
  find(id) {
    const p = this.players.find((x) => x.id === id);
    if (!p) throw new Error('Bạn không ở trong ván này.');
    return p;
  }

  newRound() {
    this.roundNo++;
    this.phase = 'bet';
    this.turn = -1;
    this.deck = [];
    this.revealed = false;
    this.result = null;
    this.dealId = (this.dealId || 0) + 1;
    this.players.forEach((p) => { p.hand = []; p.bet = 0; p.stood = false; p.settled = false; p.outcome = null; p.delta = 0; p.items = []; });
    this.addLog(`— Ván ${this.roundNo} — ${this.dealerP.name} làm nhà cái. Mời cả nhà đặt cược!`);
  }

  action(playerId, a) {
    const p = this.find(playerId);
    const isDealer = p === this.dealerP;
    switch (a && a.type) {
      case 'bet': {
        if (this.phase !== 'bet') throw new Error('Chưa tới lúc đặt cược.');
        if (isDealer) throw new Error('Nhà cái không đặt cược.');
        if (p.bet) throw new Error('Bạn đã đặt cược rồi.');
        const amt = Number(a.amount);
        if (!CHIPS.includes(amt)) throw new Error('Mức cược không hợp lệ.');
        p.bet = amt;
        p.lastBet = amt;
        if (this.bettors().every((q) => q.bet)) this.deal();
        return;
      }
      case 'draw': {
        if (this.phase === 'play') {
          if (this.players[this.turn] !== p) throw new Error('Chưa tới lượt bạn.');
        } else if (this.phase === 'dealer') {
          if (!isDealer) throw new Error('Đang tới lượt nhà cái.');
        } else throw new Error('Chưa tới lúc rút bài.');
        if (p.hand.length >= MAX_CARDS) throw new Error('Đã đủ 5 lá.');
        if (points(p.hand) > 21) throw new Error('Đã quắc, không rút thêm được.');
        p.hand.push(this.deck.pop());
        this.lastDraw = { id: p.id, n: p.hand.length };
        if (isDealer) this.afterDealerDraw();
        else if (p.hand.length >= MAX_CARDS || points(p.hand) > 21) this.stand(p, true);
        return;
      }
      case 'stand': {
        if (this.phase !== 'play' || this.players[this.turn] !== p) throw new Error('Chưa tới lượt bạn.');
        if (points(p.hand) < PLAYER_MIN && p.hand.length < MAX_CARDS) throw new Error(`Chưa đủ ${PLAYER_MIN} điểm (non), phải rút thêm.`);
        this.stand(p, false);
        return;
      }
      case 'check': case 'checkAll': {
        if (this.phase !== 'dealer' || !isDealer) throw new Error('Chỉ nhà cái được xét bài, vào lượt của nhà cái.');
        if (points(p.hand) < DEALER_MIN && p.hand.length < MAX_CARDS) throw new Error(`Nhà cái chưa đủ ${DEALER_MIN} điểm, phải rút thêm.`);
        if (a.type === 'check') {
          const t = this.players.find((x) => x.id === a.target);
          if (!t || t === p || t.settled) throw new Error('Người này không xét được.');
          this.revealed = true;
          this.settle(t);
          this.addLog(`🔍 ${p.name} xét bài ${t.name}: ${describe(t.hand)} — ${t.outcome.label}.`);
          if (this.bettors().every((q) => q.settled)) this.finish();
        } else {
          this.settleAll(`🃏 ${p.name} lật bài: ${describe(p.hand)}.`);
        }
        return;
      }
      case 'next':
        if (this.phase !== 'result') throw new Error('Ván chưa kết thúc.');
        this.dealer = (this.dealer + 1) % this.players.length;
        this.newRound();
        return;
      default:
        throw new Error('Thao tác không hợp lệ.');
    }
  }

  deal() {
    this.deck = shuffle(newDeck(), this.rng);
    const order = [...this.bettors(), this.dealerP];
    for (let r = 0; r < 2; r++) for (const p of order) p.hand.push(this.deck.pop());
    this.phase = 'play';
    this.lastDraw = null;
    this.addLog('Đã chia bài, mỗi người 2 lá.');
    const d = this.dealerP;
    const kd = kind(d.hand);
    // Nhà cái có Xì Bàn / Xì Dách: lật ngay, so với cả bàn
    if (kd === 'xiban' || kd === 'xidach') return this.settleAll(`🎉 Nhà cái ${d.name} có ${KIND_NAMES[kd]}! Lật bài cả bàn.`);
    // Người chơi có Xì Bàn / Xì Dách: lật ngay, ăn luôn
    for (const p of this.bettors()) {
      const k = kind(p.hand);
      if (k === 'xiban' || k === 'xidach') {
        p.stood = true;
        this.settle(p);
        this.addLog(`🎉 ${p.name} có ${KIND_NAMES[k]}! Thắng ${p.outcome.pts} điểm.`);
      }
    }
    this.turn = this.dealer;
    this.nextTurn();
  }

  /** Chuyển lượt cho người chơi kế tiếp chưa dằn; hết người thì tới nhà cái. */
  nextTurn() {
    const n = this.players.length;
    for (let k = 1; k < n; k++) {
      const i = (this.turn + k) % n;
      if (i === this.dealer) break;
      const q = this.players[i];
      if (!q.stood && !q.settled) { this.turn = i; return; }
    }
    if (this.bettors().every((q) => q.settled)) return this.finish();
    this.phase = 'dealer';
    this.turn = this.dealer;
    this.addLog(`Tới lượt nhà cái ${this.dealerP.name}.`);
    this.afterDealerDraw();
  }

  stand(p, auto) {
    p.stood = true;
    this.addLog(`${p.name} ${auto ? (points(p.hand) > 21 ? 'dừng' : 'đủ 5 lá, dừng') : 'dằn bài'} (${p.hand.length} lá).`);
    this.nextTurn();
  }

  afterDealerDraw() {
    const d = this.dealerP;
    // Nhà cái quắc hoặc đủ 5 lá: bắt buộc lật bài cả bàn
    if (points(d.hand) > 21) return this.settleAll(`💥 Nhà cái ${d.name} quắc (${points(d.hand)} điểm)!`);
    if (d.hand.length >= MAX_CARDS) return this.settleAll(`🃏 Nhà cái ${d.name} đủ 5 lá: ${describe(d.hand)}.`);
  }

  /** So bài một người với nhà cái và chuyển điểm. */
  settle(p) {
    const d = this.dealerP;
    const c = compare(p.hand, d.hand);
    const kp = kind(p.hand);
    const kd = kind(d.hand);
    let pts = 0;
    let label;
    if (c > 0) { pts = p.bet * (KIND_MULT[kp] || 1); label = `thắng${KIND_MULT[kp] > 1 ? ` ×${KIND_MULT[kp]} (${KIND_NAMES[kp]})` : ''}`; }
    else if (c < 0) { pts = -p.bet * (KIND_MULT[kd] || 1); label = `thua${KIND_MULT[kd] > 1 && kp !== 'quac' ? ` ×${KIND_MULT[kd]} (nhà cái ${KIND_NAMES[kd]})` : ''}`; }
    else label = 'hoà';
    p.settled = true;
    p.outcome = { pts, label, kind: kp };
    p.score += pts; p.delta += pts;
    d.score -= pts; d.delta -= pts;
    p.items.push({ label: `${describe(p.hand)} vs nhà cái ${describe(d.hand)} — ${label}`, pts });
    if (pts) d.items.push({ label: `${pts > 0 ? 'Trả' : 'Ăn của'} ${p.name}`, pts: -pts });
  }

  settleAll(msg) {
    this.revealed = true;
    this.addLog(msg);
    for (const p of this.bettors()) if (!p.settled) this.settle(p);
    this.finish();
  }

  finish() {
    this.phase = 'result';
    this.turn = -1;
    this.revealed = true;
    const wins = this.bettors().filter((p) => p.delta > 0).map((p) => `${p.name} +${p.delta}`);
    this.addLog(wins.length ? `Thắng: ${wins.join(', ')}.` : `Nhà cái ${this.dealerP.name} ${this.dealerP.delta > 0 ? 'ăn cả bàn' : 'hoà cả bàn'}!`);
    this.result = {
      ranking: this.players.map((q) => ({
        id: q.id, name: q.name, delta: q.delta, total: q.score, items: q.items, dealer: q === this.dealerP,
        hand: q.hand.slice(), desc: describe(q.hand), bet: q.bet,
      })).sort((a, b) => (b.delta - a.delta) || (b.total - a.total)),
    };
  }

  getState(playerId) {
    const d = this.dealerP;
    const me = this.players.find((p) => p.id === playerId);
    const cur = this.players[this.turn];
    const showAll = this.phase === 'result';
    const visible = (p) => showAll || p.id === playerId || p.settled || (p === d && this.revealed);
    let options = null;
    if (me && cur === me && (this.phase === 'play' || this.phase === 'dealer')) {
      const pts = points(me.hand);
      const isD = me === d;
      const min = isD ? DEALER_MIN : PLAYER_MIN;
      const enough = pts >= min || me.hand.length >= MAX_CARDS;
      options = {
        canDraw: me.hand.length < MAX_CARDS && pts <= 21,
        canStand: !isD && enough,
        canCheck: isD && enough,
        need: enough ? 0 : min - pts,
        targets: isD ? this.bettors().filter((p) => !p.settled).map((p) => p.id) : [],
      };
    }
    return {
      game: 'xidach',
      phase: this.phase,
      roundNo: this.roundNo,
      dealId: this.dealId,
      dealer: d.id,
      turn: cur ? cur.id : null,
      chips: CHIPS,
      playerMin: PLAYER_MIN,
      dealerMin: DEALER_MIN,
      lastDraw: this.lastDraw || null,
      players: this.players.map((p) => {
        const vis = visible(p);
        return {
          id: p.id, name: p.name, score: p.score, delta: p.delta, bet: p.bet, dealer: p === d,
          count: p.hand.length, stood: p.stood, settled: p.settled, outcome: p.settled ? p.outcome : null,
          hand: vis ? p.hand.slice() : null,
          points: vis ? points(p.hand) : null,
          kind: vis ? kind(p.hand) : null,
          desc: vis ? describe(p.hand) : null,
          lastBet: p.id === playerId ? p.lastBet : undefined,
        };
      }),
      options,
      result: this.result,
      log: this.log.slice(-30),
    };
  }

  playerLeft() {}
}

module.exports = { XiDach, points, kind, compare, describe, CHIPS, PLAYER_MIN, DEALER_MIN, KIND_NAMES };
