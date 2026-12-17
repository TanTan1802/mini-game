'use strict';
// ===================== PHỎM (TÁ LẢ) =====================
// Luật chi tiết: docs/luat-choi/phom.md
//
// 2–4 người, bộ 52 lá. Người đi đầu 10 lá, người khác 9 lá, phần còn lại úp làm nọc.
// Phỏm = 3+ lá cùng số (bộ ba / tứ quý) hoặc 3+ lá liên tiếp cùng chất (sảnh dọc). A nhỏ nhất (A-2-3), không vòng K-A.
// Mỗi lượt: ĂN lá người trước vừa đánh (nếu ghép thành phỏm) hoặc BỐC một lá ở nọc, rồi ĐÁNH một lá.
// Mỗi người đánh đủ 4 lá; lá đánh thứ 4 xong thì tự HẠ phỏm và GỬI lá lẻ vào phỏm người đã hạ trước.
// Điểm lẻ = tổng số trên lá còn lại (A=1 … K=13); ít điểm nhất về Nhất. Không có phỏm nào là MÓM.
// Ù: toàn bộ bài trên tay thành phỏm (bỏ ra tối đa 1 lá để đánh) → thắng ngay.
// Điểm chỉ chuyển giữa người chơi nên tổng cả bàn luôn bằng 0.

const { newDeck, shuffle } = require('./cards');

const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const SUITS = ['S', 'C', 'D', 'H'];
const ROUNDS = 4; // mỗi người đánh 4 lá
const PAY = { nhi: 1, ba: 2, bet: 3, mom: 4, u: 5, chot: 4 }; // điểm phải trả cho người Nhất / người ăn
const EAT_PAY = [1, 2, 3]; // lần ăn thứ 1, 2, 3 (người bị ăn trả cho người ăn); ăn chốt trả PAY.chot

const rankOf = (c) => RANKS.indexOf(c.slice(0, -1)); // 0..12
const suitOf = (c) => c.slice(-1);
const cardPts = (c) => rankOf(c) + 1;
const sortCards = (cards) => cards.slice().sort((a, b) => (rankOf(a) - rankOf(b)) || (SUITS.indexOf(suitOf(a)) - SUITS.indexOf(suitOf(b))));
const sum = (cards) => cards.reduce((t, c) => t + cardPts(c), 0);
const SUIT_SYM = { S: '♠', C: '♣', D: '♦', H: '♥' };
const cardText = (c) => c.slice(0, -1) + SUIT_SYM[suitOf(c)];

/** Bộ bài có phải một phỏm không. */
function isMeld(cards) {
  if (!cards || cards.length < 3) return false;
  const r = cards.map(rankOf);
  if (r.every((x) => x === r[0])) return cards.length <= 4;
  const s = suitOf(cards[0]);
  if (!cards.every((c) => suitOf(c) === s)) return false;
  const sr = r.slice().sort((a, b) => a - b);
  for (let i = 1; i < sr.length; i++) if (sr[i] !== sr[i - 1] + 1) return false;
  return true;
}

/** Tất cả phỏm có thể tạo từ một tay bài (bộ cùng số 3–4 lá, sảnh dọc mọi độ dài ≥ 3). */
function allMelds(hand) {
  const out = [];
  const byRank = {};
  hand.forEach((c) => { (byRank[rankOf(c)] = byRank[rankOf(c)] || []).push(c); });
  Object.values(byRank).forEach((g) => {
    if (g.length >= 3) {
      if (g.length === 4) { out.push(g.slice()); for (let skip = 0; skip < 4; skip++) out.push(g.filter((_, i) => i !== skip)); }
      else out.push(g.slice());
    }
  });
  SUITS.forEach((s) => {
    const rs = hand.filter((c) => suitOf(c) === s).sort((a, b) => rankOf(a) - rankOf(b));
    for (let i = 0; i < rs.length; i++) {
      const run = [rs[i]];
      for (let j = i + 1; j < rs.length && rankOf(rs[j]) === rankOf(run[run.length - 1]) + 1; j++) {
        run.push(rs[j]);
        if (run.length >= 3) out.push(run.slice());
      }
    }
  });
  return out;
}

/**
 * Cách xếp phỏm tốt nhất: ít điểm lẻ nhất (hoà thì nhiều phỏm hơn).
 * locked: các lá đã ăn — mỗi lá phải nằm trong một phỏm, hai lá ăn không chung một phỏm.
 * Trả về { melds, rest, pts } hoặc null nếu không xếp được cho các lá đã ăn.
 */
function bestArrangement(hand, locked = []) {
  const melds = allMelds(hand).filter((m) => m.filter((c) => locked.includes(c)).length <= 1);
  let best = null;
  const used = new Set();
  const chosen = [];
  const rec = (start) => {
    if (locked.every((c) => used.has(c))) {
      const rest = hand.filter((c) => !used.has(c));
      const pts = sum(rest);
      if (!best || pts < best.pts || (pts === best.pts && chosen.length > best.melds.length)) best = { melds: chosen.map((m) => sortCards(m)), rest: sortCards(rest), pts };
    }
    for (let i = start; i < melds.length; i++) {
      const m = melds[i];
      if (m.some((c) => used.has(c))) continue;
      m.forEach((c) => used.add(c));
      chosen.push(m);
      rec(i + 1);
      chosen.pop();
      m.forEach((c) => used.delete(c));
    }
  };
  rec(0);
  return best;
}

/** Ù: tất cả lá thành phỏm, hoặc bỏ ra 1 lá (để đánh) thì phần còn lại thành phỏm. Trả về lá bỏ ra ('' nếu không cần) hoặc null. */
function checkU(hand, locked = []) {
  const all = bestArrangement(hand, locked);
  if (all && all.rest.length === 0) return '';
  if (hand.length < 10) return null;
  for (const c of hand) {
    if (locked.includes(c)) continue;
    const b = bestArrangement(hand.filter((x) => x !== c), locked);
    if (b && b.rest.length === 0) return c;
  }
  return null;
}

/** Lá c có ghép được thành phỏm với bài trên tay (giữ được các lá đã ăn) không. */
function canEatCard(hand, locked, c) {
  if (locked.length >= 3) return false;
  return !!bestArrangement([...hand, c], [...locked, c]);
}

/** Các lá có thể gửi (bổ sung) vào một phỏm đã hạ. */
function canAttach(meld, c) { return isMeld([...meld, c]); }

class Phom {
  static meta = { id: 'phom', name: 'Phỏm', minPlayers: 2, maxPlayers: 4 };

  constructor(players, opts = {}) {
    this.rng = opts.rng || Math.random;
    this.players = players.map((p) => ({ id: p.id, name: p.name, score: 0 }));
    this.log = [];
    this.roundNo = 0;
    this.first = Math.floor(this.rng() * this.players.length);
    this.newRound();
  }

  addLog(m) { this.log.push(m); if (this.log.length > 60) this.log.shift(); }
  find(id) {
    const p = this.players.find((x) => x.id === id);
    if (!p) throw new Error('Bạn không ở trong ván này.');
    return p;
  }
  get cur() { return this.players[this.turn]; }
  prevOf(i) { return this.players[(i - 1 + this.players.length) % this.players.length]; }

  newRound() {
    this.roundNo++;
    this.phase = 'play';
    this.deck = shuffle(newDeck(), this.rng);
    this.result = null;
    this.dealId = (this.dealId || 0) + 1;
    this.players.forEach((p) => {
      Object.assign(p, { hand: [], eaten: [], discards: [], melds: [], rest: [], sent: [], done: false, mom: false, u: false, delta: 0, items: [], eatCount: 0, place: 0, discardsMade: 0, haIdx: 0 });
    });
    const n = this.players.length;
    for (let k = 0; k < 9; k++) for (let j = 0; j < n; j++) this.players[(this.first + j) % n].hand.push(this.deck.pop());
    this.players[this.first].hand.push(this.deck.pop());
    this.players.forEach((p) => { p.hand = sortCards(p.hand); });
    this.turn = this.first;
    this.stage = 'discard'; // người đi đầu có 10 lá: đánh luôn
    this.lastDiscard = null;
    this.haOrder = 0;
    this.addLog(`— Ván ${this.roundNo} — ${this.cur.name} đi đầu (10 lá).`);
    // Ù tròn ngay khi chia (người đi đầu 10 lá)
    const u = checkU(this.cur.hand, []);
    if (u !== null) this.declareU(this.cur, u);
  }

  action(playerId, a) {
    if (this.phase === 'result') {
      if (a && a.type === 'next') { this.newRound(); return; }
      throw new Error('Ván đã kết thúc.');
    }
    const p = this.find(playerId);
    if (p !== this.cur) throw new Error('Chưa tới lượt bạn.');
    switch (a && a.type) {
      case 'draw': {
        if (this.stage !== 'take') throw new Error('Bạn đã lấy bài rồi, giờ hãy đánh một lá.');
        if (!this.deck.length) throw new Error('Hết nọc.');
        const c = this.deck.pop();
        p.hand = sortCards([...p.hand, c]);
        this.lastTake = { id: p.id, card: c, eat: false, n: (this.lastTake ? this.lastTake.n : 0) + 1 };
        this.stage = 'discard';
        this.addLog(`${p.name} bốc bài.`);
        this.afterTake(p);
        return;
      }
      case 'eat': {
        if (this.stage !== 'take') throw new Error('Bạn đã lấy bài rồi.');
        const d = this.lastDiscard;
        if (!d || d.by !== this.prevOf(this.turn).id) throw new Error('Không có lá nào để ăn.');
        if (!canEatCard(p.hand, p.eaten, d.card)) throw new Error(`Lá ${cardText(d.card)} không ghép được thành phỏm với bài của bạn.`);
        const from = this.find(d.by);
        from.discards = from.discards.filter((c) => c !== d.card);
        p.hand = sortCards([...p.hand, d.card]);
        p.eaten.push(d.card);
        const chot = d.round === ROUNDS;
        const pts = chot ? PAY.chot : EAT_PAY[Math.min(p.eatCount, EAT_PAY.length - 1)];
        p.eatCount++;
        this.pay(from, p, pts, chot ? `Bị ${p.name} ăn chốt ${cardText(d.card)}` : `Bị ${p.name} ăn ${cardText(d.card)}`, chot ? `Ăn chốt ${cardText(d.card)} của ${from.name}` : `Ăn ${cardText(d.card)} của ${from.name}`);
        this.lastTake = { id: p.id, card: d.card, eat: true, from: from.id, chot, n: (this.lastTake ? this.lastTake.n : 0) + 1 };
        this.lastDiscard = null;
        this.stage = 'discard';
        this.addLog(`🍽️ ${p.name} ${chot ? 'ĂN CHỐT' : 'ăn'} lá ${cardText(d.card)} của ${from.name} (${from.name} trả ${pts} điểm).`);
        this.afterTake(p);
        return;
      }
      case 'discard': {
        if (this.stage !== 'discard') throw new Error('Hãy bốc bài hoặc ăn trước khi đánh.');
        const c = a.card;
        if (!p.hand.includes(c)) throw new Error('Bạn không có lá này.');
        if (p.eaten.includes(c)) throw new Error('Không được đánh lá đã ăn.');
        if (!bestArrangement(p.hand.filter((x) => x !== c), p.eaten)) throw new Error('Đánh lá này sẽ phá phỏm có lá đã ăn.');
        p.hand = p.hand.filter((x) => x !== c);
        p.discards.push(c);
        p.discardsMade++;
        const round = p.discardsMade;
        this.lastDiscard = { by: p.id, card: c, round, n: (this.lastDiscard ? this.lastDiscard.n : 0) + 1, id: (this.discardId = (this.discardId || 0) + 1) };
        this.addLog(`${p.name} đánh ${cardText(c)}.`);
        if (this.discardCount(p) >= ROUNDS) this.ha(p);
        this.advance();
        return;
      }
      default:
        throw new Error('Thao tác không hợp lệ.');
    }
  }

  /** Số lá đã đánh (kể cả lá bị người sau ăn mất khỏi hàng bài đánh). */
  discardCount(p) { return p.discardsMade; }

  afterTake(p) {
    const u = checkU(p.hand, p.eaten);
    if (u !== null) this.declareU(p, u);
  }

  pay(from, to, pts, labelFrom, labelTo) {
    from.score -= pts; from.delta -= pts; from.items.push({ label: labelFrom, pts: -pts });
    to.score += pts; to.delta += pts; to.items.push({ label: labelTo, pts });
  }

  advance() {
    if (this.phase !== 'play') return;
    if (this.players.every((q) => q.done)) return this.finish();
    const n = this.players.length;
    this.turn = (this.turn + 1) % n;
    this.stage = 'take';
    if (!this.deck.length && !this.canEatNow()) {
      // phòng hờ: hết nọc mà không ăn được → hạ luôn những người còn lại
      this.players.filter((q) => !q.done).forEach((q) => this.ha(q));
      return this.finish();
    }
  }

  canEatNow() {
    const p = this.cur;
    const d = this.lastDiscard;
    return !!(d && d.by === this.prevOf(this.turn).id && canEatCard(p.hand, p.eaten, d.card));
  }

  /** Hạ phỏm: xếp phỏm tốt nhất, rồi gửi lá lẻ vào phỏm của người đã hạ trước. */
  ha(p) {
    const b = bestArrangement(p.hand, p.eaten) || { melds: [], rest: sortCards(p.hand) };
    p.melds = b.melds;
    let rest = b.rest.slice();
    p.mom = !p.melds.length;
    if (!p.mom) {
      // gửi bài: thử từng lá lẻ (lá to trước) vào phỏm những người đã hạ
      let changed = true;
      while (changed) {
        changed = false;
        for (const c of rest.slice().sort((x, y) => cardPts(y) - cardPts(x))) {
          const target = this.players.find((q) => q !== p && q.done && !q.mom && q.melds.some((m) => canAttach(m, c)));
          if (target) {
            const m = target.melds.find((mm) => canAttach(mm, c));
            m.push(c);
            target.melds[target.melds.indexOf(m)] = sortCards(m);
            p.sent.push({ card: c, to: target.id });
            rest = rest.filter((x) => x !== c);
            changed = true;
          }
        }
      }
    }
    p.rest = sortCards(rest);
    p.done = true;
    p.haIdx = ++this.haOrder;
    const sentTxt = p.sent.length ? `, gửi ${p.sent.map((x) => cardText(x.card)).join(' ')}` : '';
    this.addLog(p.mom ? `😶 ${p.name} MÓM (không có phỏm nào) — ${sum(p.rest)} điểm.` : `🃏 ${p.name} hạ ${p.melds.length} phỏm${sentTxt} — còn ${sum(p.rest)} điểm.`);
  }

  declareU(p, drop) {
    if (drop) { p.hand = p.hand.filter((c) => c !== drop); p.discards.push(drop); }
    const b = bestArrangement(p.hand, p.eaten);
    p.melds = b.melds;
    p.rest = [];
    p.u = true;
    p.done = true;
    this.addLog(`🎉 ${p.name} Ù!${drop ? ` (bỏ lá ${cardText(drop)})` : ''}`);
    this.players.forEach((q) => { if (q !== p) this.pay(q, p, PAY.u, `Đền ${p.name} Ù`, `Ù — ${q.name} đền`); });
    this.finish(p);
  }

  finish(uPlayer = null) {
    this.phase = 'result';
    this.stage = null;
    let order;
    if (uPlayer) {
      this.players.filter((q) => q !== uPlayer && !q.done).forEach((q) => { const b = bestArrangement(q.hand, q.eaten); q.melds = b ? b.melds : []; q.rest = b ? b.rest : sortCards(q.hand); });
      order = [uPlayer, ...this.players.filter((q) => q !== uPlayer).sort((x, y) => (sum(x.rest) - sum(y.rest)))];
    } else {
      // Ít điểm thắng; móm xếp cuối; bằng điểm thì ai hạ trước xếp trên
      order = this.players.slice().sort((x, y) => (x.mom - y.mom) || (sum(x.rest) - sum(y.rest)) || (x.haIdx - y.haIdx));
      const win = order[0];
      order.slice(1).forEach((q, k) => {
        const isLast = k === order.length - 2;
        const pts = q.mom ? PAY.mom : isLast ? PAY.bet : k === 0 ? PAY.nhi : PAY.ba;
        const name = q.mom ? 'Móm' : isLast ? 'Bét' : k === 0 ? 'Nhì' : 'Ba';
        this.pay(q, win, pts, `${name} — trả ${win.name}`, `${q.name} về ${name}`);
      });
      this.addLog(`🏆 ${win.name} về Nhất với ${sum(win.rest)} điểm!`);
    }
    order.forEach((q, k) => { q.place = k + 1; });
    this.first = this.players.indexOf(order[0]); // người thắng đi đầu ván sau
    this.turn = -1;
    this.result = {
      u: uPlayer ? uPlayer.name : null,
      ranking: order.map((q) => ({
        id: q.id, name: q.name, place: q.place, delta: q.delta, total: q.score, items: q.items,
        points: q.u ? 0 : sum(q.rest), mom: q.mom, u: q.u, melds: q.melds.map((m) => m.slice()), rest: q.rest.slice(),
      })),
    };
  }

  getState(playerId) {
    const me = this.players.find((p) => p.id === playerId);
    const cur = this.cur;
    const ended = this.phase === 'result';
    let options = null;
    if (me && cur === me && !ended) {
      const prev = this.prevOf(this.turn);
      const d = this.lastDiscard;
      const canEat = this.stage === 'take' && !!d && d.by === prev.id && canEatCard(me.hand, me.eaten, d.card);
      let locked = [];
      let hint = null;
      if (this.stage === 'discard') {
        // lá không đánh được (đã ăn / phá phỏm có lá ăn) và lá nên đánh (điểm lẻ còn lại ít nhất, hoà thì bỏ lá to)
        let bestPts = Infinity;
        me.hand.forEach((c) => {
          const b = me.eaten.includes(c) ? null : bestArrangement(me.hand.filter((x) => x !== c), me.eaten);
          if (!b) { locked.push(c); return; }
          const score = b.pts * 100 - cardPts(c);
          if (score < bestPts) { bestPts = score; hint = c; }
        });
      }
      options = {
        canEat, canDraw: this.stage === 'take' && this.deck.length > 0,
        canDiscard: this.stage === 'discard', locked, hint,
        eatCard: canEat ? d.card : null, lastRound: this.discardCount(me) === ROUNDS - 1,
      };
    }
    const arr = me && me.hand.length ? bestArrangement(me.hand, me.eaten) : null;
    return {
      game: 'phom',
      phase: this.phase,
      stage: this.stage,
      roundNo: this.roundNo,
      dealId: this.dealId,
      turn: cur ? cur.id : null,
      deckCount: this.deck.length,
      lastDiscard: this.lastDiscard,
      lastTake: this.lastTake || null,
      rounds: ROUNDS,
      players: this.players.map((p) => ({
        id: p.id, name: p.name, score: p.score, delta: p.delta, count: p.hand.length,
        eaten: p.eaten.slice(), discards: p.discards.slice(), made: this.discardCount(p),
        done: p.done, mom: p.mom, u: p.u, place: p.place,
        melds: p.done || ended ? p.melds.map((m) => m.slice()) : [],
        rest: p.done || ended ? p.rest.slice() : [],
        points: p.done || ended ? sum(p.rest) : null,
        hand: ended && !p.done ? p.hand.slice() : null,
      })),
      myHand: me ? me.hand.slice() : [],
      myMelds: arr ? arr.melds : [],
      myPoints: arr ? arr.pts : null,
      options,
      result: this.result,
      log: this.log.slice(-30),
    };
  }

  playerLeft() {}
}

module.exports = { Phom, isMeld, allMelds, bestArrangement, checkU, canEatCard, cardPts, sum, sortCards, ROUNDS, PAY, EAT_PAY };
