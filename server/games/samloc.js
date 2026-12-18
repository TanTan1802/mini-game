'use strict';
// ===================== SÂM LỐC =====================
// Luật chi tiết: docs/luat-choi/sam-loc.md
//
// 2–5 người, mỗi người 10 lá. Chất không quan trọng: chỉ so số (3 nhỏ nhất … A, 2 lớn nhất).
// Bộ đánh được: rác, đôi, sám (ba), tứ quý, sảnh (≥ 3 lá liên tiếp, A-2-3 nhỏ nhất, J-Q-K-A lớn nhất).
// Tứ quý chặt được 1 heo. Ai hết bài TRƯỚC là thắng, ván dừng ngay; người khác bị phạt theo số lá còn lại.
// Đầu ván ai tự tin đánh hết bài mà không bị chặn lần nào thì "Báo Sâm": thành công ăn đậm, bị chặn thì đền đậm.
// Người sắp đánh trước một người chỉ còn 1 lá (báo 1) mà đánh rác thì phải đánh lá lớn nhất của mình.
const { newDeck, shuffle, parse } = require('./cards');

const RANKS = ['3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A', '2'];
const SUITS = ['S', 'C', 'D', 'H'];
const ACE = 11;
const TWO = 12;
const HAND = 10;

const PAY = { card: 1, burned: 20, heo: 5, chop: 10, sam: 20, instant: 20 };

const rankIdx = (c) => RANKS.indexOf(parse(c).rank);
const value = (c) => rankIdx(c) * 4 + SUITS.indexOf(parse(c).suit);
const sortCards = (cards) => cards.slice().sort((a, b) => value(a) - value(b));
/** "Đỉnh" của một hạng — không so chất, nên lá cùng số không chặn được nhau. */
const topOf = (r) => r * 4 + 3;
const SUIT_SYM = { S: '♠', C: '♣', D: '♦', H: '♥' };
const cardText = (c) => c.slice(0, -1) + SUIT_SYM[c.slice(-1)];

const TYPE_NAMES = { single: 'Rác (1 lá)', pair: 'Đôi', triple: 'Sám', quad: 'Tứ quý', straight: 'Sảnh' };

/** Thứ tự trong sảnh thấp (A-2-3…, 2-3-4…): A = −2, 2 = −1. */
const lowRank = (r) => (r === ACE ? -2 : r === TWO ? -1 : r);
const consecutive = (rs) => rs.every((r, i) => i === 0 || r === rs[i - 1] + 1);

/** Sắp lá theo đúng thứ tự trong bộ (sảnh thấp thì A, 2 đứng đầu). */
function orderCombo(cards) {
  const s = sortCards(cards);
  const c = classify(s);
  if (c && c.type === 'straight' && c.low) return s.slice().sort((a, b) => lowRank(rankIdx(a)) - lowRank(rankIdx(b)));
  return s;
}

function classify(cards) {
  if (!cards || !cards.length) return null;
  const s = sortCards(cards);
  const n = s.length;
  const ranks = s.map(rankIdx);
  const same = ranks.every((r) => r === ranks[0]);
  if (n === 1) return { type: 'single', n, rank: ranks[0], top: topOf(ranks[0]) };
  if (same && n === 2) return { type: 'pair', n, rank: ranks[0], top: topOf(ranks[0]) };
  if (same && n === 3) return { type: 'triple', n, rank: ranks[0], top: topOf(ranks[0]) };
  if (same && n === 4) return { type: 'quad', n, rank: ranks[0], top: topOf(ranks[0]) };
  if (n >= 3 && n <= 10 && new Set(ranks).size === n) {
    if (!ranks.includes(TWO) && consecutive(ranks)) return { type: 'straight', n, rank: ranks[n - 1], top: topOf(ranks[n - 1]) };
    const low = ranks.map(lowRank).sort((a, b) => a - b);
    if ((ranks.includes(TWO)) && consecutive(low) && low[n - 1] >= 0) {
      // đỉnh của sảnh thấp là lá thường lớn nhất (A-2-3 có đỉnh là 3)
      return { type: 'straight', n, rank: low[n - 1], top: topOf(low[n - 1]), low: true };
    }
  }
  return null;
}

/** 'normal' | 'chat' (chặt) | false */
function canBeat(play, prev) {
  if (!play) return false;
  if (!prev) return 'normal';
  if (play.type === prev.type && play.n === prev.n) return play.top > prev.top ? 'normal' : false;
  if (play.type === 'quad' && prev.type === 'single' && prev.rank === TWO) return 'chat';
  return false;
}

/** Tới trắng: thắng ngay khi vừa chia (chỉ khi đủ 10 lá). */
function checkInstantWin(hand) {
  if (hand.length !== HAND) return null;
  const cnt = new Array(13).fill(0);
  hand.forEach((c) => cnt[rankIdx(c)]++);
  if (cnt[TWO] === 4) return 'Tứ quý heo';
  const red = hand.filter((c) => /[DH]$/.test(c)).length;
  if (red === 0 || red === HAND) return 'Đồng màu (10 lá cùng màu)';
  if (cnt.filter((x) => x >= 3).length >= 3) return '3 sám';
  if (cnt.reduce((t, x) => t + Math.floor(x / 2), 0) >= 5) return '5 đôi';
  if (classify(hand) && classify(hand).type === 'straight') return 'Sảnh rồng (10 lá liên tiếp)';
  return null;
}

function combinations(arr, k) {
  const out = [];
  const rec = (start, cur) => {
    if (cur.length === k) return out.push(cur.slice());
    for (let i = start; i < arr.length; i++) { cur.push(arr[i]); rec(i + 1, cur); cur.pop(); }
  };
  rec(0, []);
  return out;
}

/** Các bộ có thể đánh từ bài trên tay (mỗi hạng chỉ lấy 1 lá cho sảnh vì không so chất). */
function generateCombos(hand) {
  const byRank = Array.from({ length: 13 }, () => []);
  sortCards(hand).forEach((c) => byRank[rankIdx(c)].push(c));
  const out = [];
  byRank.forEach((g) => { if (g.length) out.push([g[0]]); });
  byRank.forEach((g) => { for (const k of [2, 3, 4]) if (g.length >= k) out.push(g.slice(0, k)); });
  const runFrom = (seq) => {
    const st = [];
    for (const r of seq) {
      if (!byRank[r].length) break;
      st.push(byRank[r][0]);
      if (st.length >= 3) out.push(st.slice());
    }
  };
  for (let s = 0; s < 10; s++) runFrom(Array.from({ length: 12 - s }, (_, k) => s + k));
  runFrom([ACE, TWO, 0, 1, 2, 3, 4, 5, 6, 7]); // A-2-3…
  runFrom([TWO, 0, 1, 2, 3, 4, 5, 6, 7, 8]); // 2-3-4…
  return out;
}

/** Bộ bài "thối" khi bị thua: còn heo trên tay. */
const heoLeft = (hand) => hand.filter((c) => rankIdx(c) === TWO);

class SamLoc {
  static meta = { id: 'samloc', name: 'Sâm Lốc', minPlayers: 2, maxPlayers: 5 };

  constructor(players, opts = {}) {
    this.rng = opts.rng || Math.random;
    this.players = players.slice(0, 5).map((p) => ({ id: p.id, name: p.name, hand: [], score: 0 }));
    this.gameNo = 0;
    this.lastWinner = null;
    this.log = [];
    this.deal();
  }

  get rules() { return { classify, canBeat, value, sortCards, generateCombos }; }

  addLog(m) { this.log.push(m); if (this.log.length > 60) this.log.shift(); }

  idx(playerId) {
    const i = this.players.findIndex((p) => p.id === playerId);
    if (i < 0) throw new Error('Bạn không ở trong ván này.');
    return i;
  }

  deal() {
    this.gameNo++;
    const deck = shuffle(newDeck(), this.rng);
    this.players.forEach((p, i) => {
      p.hand = sortCards(deck.slice(i * HAND, i * HAND + HAND));
      p.played = 0; p.place = 0; p.finished = false; p.burned = false; p.delta = 0; p.items = [];
      p.samAns = null;
    });
    this.lastPlay = null;
    this.passed = new Set();
    this.played = [];
    this.sam = null;
    this.result = null;
    this.addLog(`— Ván ${this.gameNo} bắt đầu —`);

    for (const p of this.players) {
      const why = checkInstantWin(p.hand);
      if (why) {
        this.addLog(`🎉 ${p.name} TỚI TRẮNG với ${why}!`);
        this.players.forEach((q) => { if (q !== p) this.transfer(q, p, PAY.instant, `${p.name} tới trắng`, `Tới trắng (${why}) — ${q.name} đền`); });
        this.lastWinner = p.id;
        return this.endGame(p, { instantWin: { player: p.name, why } });
      }
    }
    if (this.gameNo === 1 || !this.lastWinner || !this.players.some((p) => p.id === this.lastWinner)) {
      let best = 0;
      this.players.forEach((p, i) => { if (value(p.hand[0]) < value(this.players[best].hand[0])) best = i; });
      this.turn = best;
      this.addLog(`${this.players[best].name} giữ lá nhỏ nhất nên đi trước.`);
    } else {
      this.turn = this.players.findIndex((p) => p.id === this.lastWinner);
      this.addLog(`${this.players[this.turn].name} thắng ván trước nên đi trước.`);
    }
    this.phase = 'sam'; // mọi người chọn có báo Sâm hay không
  }

  action(playerId, a) {
    if (!a) throw new Error('Thao tác không hợp lệ.');
    if (a.type === 'next') {
      if (this.phase !== 'ended') throw new Error('Ván chưa kết thúc.');
      return this.deal();
    }
    const i = this.idx(playerId);
    const p = this.players[i];
    if (a.type === 'sam') {
      if (this.phase !== 'sam') throw new Error('Chỉ được báo Sâm lúc mới chia bài.');
      if (p.samAns !== null) throw new Error('Bạn đã chọn rồi.');
      p.samAns = !!a.yes;
      if (this.players.every((q) => q.samAns !== null)) this.startPlay();
      return;
    }
    if (this.phase !== 'playing') throw new Error(this.phase === 'sam' ? 'Đang chờ mọi người chọn có báo Sâm không.' : 'Ván đã kết thúc.');
    if (i !== this.turn) throw new Error('Chưa tới lượt bạn.');
    if (a.type === 'play') return this.play(i, a.cards || []);
    if (a.type === 'pass') {
      if (!this.lastPlay) throw new Error('Bạn đang cầm vòng, phải đánh ra một bộ.');
      this.passed.add(p.id);
      this.addLog(`${p.name} bỏ lượt.`);
      return this.advance(i);
    }
    throw new Error('Hành động không hợp lệ.');
  }

  startPlay() {
    const n = this.players.length;
    for (let k = 0; k < n; k++) {
      const q = this.players[(this.turn + k) % n];
      if (q.samAns) {
        this.sam = { id: q.id, name: q.name };
        this.turn = (this.turn + k) % n;
        this.addLog(`📣 ${q.name} BÁO SÂM! Phải đánh hết bài mà không bị ai chặn.`);
        break;
      }
    }
    this.phase = 'playing';
  }

  /** Người ngồi sau (lượt kế tiếp) đang báo 1 lá thì phải đánh rác lớn nhất. */
  mustTopSingle(i) {
    const n = this.players.length;
    const next = this.players[(i + 1) % n];
    return next.hand.length === 1;
  }

  play(i, cards) {
    const p = this.players[i];
    if (new Set(cards).size !== cards.length) throw new Error('Lá bài bị trùng.');
    for (const c of cards) if (!p.hand.includes(c)) throw new Error('Bạn không có lá ' + c + '.');
    const combo = classify(cards);
    if (!combo) throw new Error('Bộ bài không hợp lệ (rác, đôi, sám, tứ quý hoặc sảnh).');
    const beat = canBeat(combo, this.lastPlay && this.lastPlay.combo);
    if (!beat) throw new Error(`Không chặn được ${TYPE_NAMES[this.lastPlay.combo.type]}. Cần cùng loại, cùng số lá và lớn hơn.`);
    if (combo.type === 'single' && this.mustTopSingle(i)) {
      const maxR = Math.max(...p.hand.map(rankIdx));
      if (combo.rank !== maxR) throw new Error(`${this.players[(i + 1) % this.players.length].name} đang báo 1 lá — đánh rác thì phải đánh lá lớn nhất của bạn.`);
    }
    const prev = this.lastPlay;
    p.hand = p.hand.filter((c) => !cards.includes(c));
    p.played += cards.length;
    this.played.push(...cards);
    const ordered = orderCombo(cards);
    this.lastPlay = { by: p.id, byName: p.name, cards: ordered, combo, label: TYPE_NAMES[combo.type] };
    this.addLog(`${p.name} đánh ${TYPE_NAMES[combo.type]}: ${ordered.map(cardText).join(' ')}${beat === 'chat' ? ' 💥 CHẶT!' : ''}`);

    // Đang có người báo Sâm mà người khác chặn được → Sâm hỏng, ván dừng
    if (this.sam && p.id !== this.sam.id) {
      const sp = this.players.find((q) => q.id === this.sam.id);
      this.addLog(`🛑 ${p.name} chặn được Sâm của ${sp.name}!`);
      this.players.forEach((q) => { if (q !== sp) this.transfer(sp, q, PAY.sam, `Báo Sâm bị ${p.name} chặn — đền ${q.name}`, `Chặn Sâm của ${sp.name}`); });
      this.sam.failed = true;
      this.lastWinner = p.id;
      return this.endGame(p, { sam: { player: sp.name, id: sp.id, ok: false, by: p.name } });
    }

    if (beat === 'chat') {
      const victim = this.players.find((q) => q.id === prev.by);
      this.transfer(victim, p, PAY.chop, `Bị ${p.name} chặt heo ${prev.cards.map(cardText).join('')}`, `Chặt heo của ${victim.name}`);
      this.addLog(`💸 ${victim.name} bị chặt heo, đền ${PAY.chop} điểm cho ${p.name}.`);
    }

    if (!p.hand.length) {
      this.lastWinner = p.id;
      if (this.sam && this.sam.id === p.id) {
        this.addLog(`🎉 ${p.name} ĂN SÂM!`);
        this.players.forEach((q) => { if (q !== p) this.transfer(q, p, PAY.sam, `${p.name} ăn Sâm`, `Ăn Sâm — ${q.name} đền`); });
        return this.endGame(p, { sam: { player: p.name, id: p.id, ok: true } });
      }
      this.addLog(`🏁 ${p.name} hết bài — THẮNG!`);
      this.players.forEach((q) => {
        if (q === p) return;
        if (!q.played) {
          q.burned = true;
          this.transfer(q, p, PAY.burned, 'Cháy bài (chưa đánh được lá nào)', `${q.name} cháy bài`);
          this.addLog(`🔥 ${q.name} cháy bài, đền ${PAY.burned} điểm.`);
          return;
        }
        if (q.hand.length) this.transfer(q, p, q.hand.length * PAY.card, `Còn ${q.hand.length} lá`, `${q.name} còn ${q.hand.length} lá`);
        const heo = heoLeft(q.hand);
        if (heo.length) {
          this.transfer(q, p, heo.length * PAY.heo, `Thối ${heo.length} heo`, `${q.name} thối ${heo.length} heo`);
          this.addLog(`💸 ${q.name} thối ${heo.length} heo.`);
        }
      });
      return this.endGame(p);
    }
    this.advance(i);
  }

  advance(fromIdx) {
    const n = this.players.length;
    const contenders = this.players.filter((q) => !this.passed.has(q.id) && q.id !== this.lastPlay.by);
    if (!contenders.length) {
      this.turn = this.players.findIndex((q) => q.id === this.lastPlay.by);
      this.passed = new Set();
      this.lastPlay = null;
      this.addLog(`Vòng mới — ${this.players[this.turn].name} được đánh tự do.`);
      return;
    }
    let j = fromIdx;
    do j = (j + 1) % n; while (this.passed.has(this.players[j].id));
    this.turn = j;
  }

  award(p, pts, label) {
    if (!pts) return;
    p.score += pts;
    p.delta += pts;
    p.items.push({ label, pts });
  }

  transfer(from, to, pts, labelFrom, labelTo = labelFrom) {
    if (!pts || from === to) return;
    this.award(from, -pts, labelFrom);
    this.award(to, pts, labelTo);
  }

  endGame(winner, extra = {}) {
    this.phase = 'ended';
    winner.place = 1;
    winner.finished = true;
    const rest = this.players.filter((q) => q !== winner).sort((a, b) => b.delta - a.delta || a.hand.length - b.hand.length);
    rest.forEach((q, k) => { q.place = k + 2; q.finished = true; });
    this.result = {
      ...extra,
      winner: winner.id,
      ranking: [winner, ...rest].map((p) => ({
        id: p.id, name: p.name, place: p.place, burned: p.burned, left: p.hand.length, delta: p.delta, total: p.score, items: p.items,
      })),
    };
  }

  /** Mọi bộ đánh được lúc này (đã tính luật báo 1 lá). */
  validOptions(p) {
    const i = this.players.indexOf(p);
    const prev = this.lastPlay && this.lastPlay.combo;
    let out = generateCombos(p.hand).map((cards) => ({ cards, combo: classify(cards) })).filter((o) => o.combo && canBeat(o.combo, prev));
    if (this.mustTopSingle(i)) {
      const maxR = Math.max(...p.hand.map(rankIdx));
      out = out.filter((o) => o.combo.type !== 'single' || o.combo.rank === maxR);
    }
    return out;
  }

  tapInfo(p) {
    const playable = new Set();
    const picks = {};
    for (const o of this.validOptions(p)) {
      for (const c of o.cards) {
        // lá cùng số đổi cho nhau được (không so chất)
        for (const h of p.hand) {
          if (rankIdx(h) !== rankIdx(c) || (h !== c && o.cards.includes(h))) continue;
          const cards = o.cards.map((x) => (x === c ? h : x));
          playable.add(h);
          const cur = picks[h];
          if (!cur || o.combo.top < cur.top || (o.combo.top === cur.top && cards.length < cur.cards.length)) picks[h] = { cards, top: o.combo.top };
        }
      }
    }
    const out = {};
    for (const k of Object.keys(picks)) out[k] = orderCombo(picks[k].cards);
    return { playable: [...playable], picks: out };
  }

  hint(playerId) {
    const p = this.players[this.idx(playerId)];
    const options = this.validOptions(p);
    if (!options.length) return null;
    if (!this.lastPlay) {
      // cầm vòng: bộ dài nhất chứa lá nhỏ nhất
      const low = Math.min(...p.hand.map(rankIdx));
      const withLow = options.filter((o) => o.cards.some((c) => rankIdx(c) === low));
      withLow.sort((a, b) => b.cards.length - a.cards.length || a.combo.top - b.combo.top);
      return withLow[0].cards;
    }
    options.sort((a, b) => a.combo.top - b.combo.top);
    return options[0].cards;
  }

  getState(playerId) {
    const me = this.players.find((p) => p.id === playerId);
    const turnP = this.players[this.turn];
    const myTurn = me && this.phase === 'playing' && turnP && turnP.id === me.id;
    const nextOf = (i) => this.players[(i + 1) % this.players.length];
    return {
      game: 'samloc',
      phase: this.phase,
      gameNo: this.gameNo,
      turn: this.phase === 'playing' && turnP ? turnP.id : null,
      starter: turnP ? turnP.id : null,
      myHand: me ? me.hand : [],
      samAsk: !!(me && this.phase === 'sam' && me.samAns === null),
      sam: this.sam ? { id: this.sam.id, name: this.sam.name, failed: !!this.sam.failed } : null,
      mustTop: myTurn && this.mustTopSingle(this.turn) ? nextOf(this.turn).name : null,
      tap: myTurn ? this.tapInfo(me) : null,
      players: this.players.map((p) => ({
        id: p.id, name: p.name, count: p.hand.length, finished: p.finished, place: p.place,
        score: p.score, delta: p.delta, burned: p.burned, passed: this.passed.has(p.id),
        answered: p.samAns !== null,
        hand: this.phase === 'ended' ? p.hand : undefined,
      })),
      lastPlay: this.lastPlay ? { by: this.lastPlay.by, byName: this.lastPlay.byName, cards: this.lastPlay.cards, label: this.lastPlay.label } : null,
      result: this.result,
      log: this.log.slice(-30),
    };
  }

  playerLeft(playerId) {
    const i = this.players.findIndex((p) => p.id === playerId);
    if (i < 0) return;
    if (this.phase === 'sam' && this.players[i].samAns === null) this.action(playerId, { type: 'sam', yes: false });
    else if (this.phase === 'playing' && i === this.turn && this.lastPlay) this.action(playerId, { type: 'pass' });
  }
}

module.exports = { SamLoc, classify, canBeat, checkInstantWin, generateCombos, sortCards, value, orderCombo, PAY };
