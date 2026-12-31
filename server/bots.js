'use strict';
// ===================== MÁY CHƠI (AI) =====================
// 3 chế độ, khác nhau rõ rệt nhưng chế độ Dễ vẫn chơi có lý (không đánh bừa):
//   easy   (Dễ):  chơi đúng luật + chiến thuật cơ bản, hay mạo hiểm, không tính xa
//   medium (Vừa): giữ cấu trúc bài / bài mạnh, tính tỉ lệ, tránh nước nguy hiểm
//   hard   (Khó): đếm bài, mô phỏng xác suất kỹ, canh đối thủ, quản lý rủi ro
// Máy chỉ dùng thông tin công khai + bài của chính nó (không nhìn trộm bài người khác).

const TL = require('./games/tienlen');
const PK = require('./games/poker');
const CN = require('./games/cangua');
const TP = require('./games/typhu');
const BC = require('./games/baucua');
const XD = require('./games/xidach');
const PH = require('./games/phom');
const OQ = require('./games/oanquan');
const SL = require('./games/samloc');
const { newDeck } = require('./games/cards');

const LEVELS = {
  easy: { label: 'Dễ', emoji: '🟢' },
  medium: { label: 'Vừa', emoji: '🟡' },
  hard: { label: 'Khó', emoji: '🔴' },
};
const rnd = Math.random;
// Tham số Tiến Lên cho chế độ Khó (được tinh chỉnh bằng test/bot-sim.js)
const TUNE = { powerOpp: 5, breakOpp: 8, next: true, master: true, mediumSlip: 0.2, searchCards: 8, rollouts: 14, topK: 4 };

// =========================================================================
// TIẾN LÊN
// =========================================================================
const tlRank = (c) => Math.floor(TL.value(c) / 4); // 0 = 3 ... 12 = heo (2)

/** Ước lượng số "lượt" cần để đánh hết bài (càng ít càng tốt). Heo và Át lẻ được tính nhẹ vì dễ thắng vòng. */
function tlMoves(cards) {
  const cnt = new Array(13).fill(0);
  cards.forEach((c) => cnt[tlRank(c)]++);
  let moves = 0;
  for (let r = 0; r < 13; r++) if (cnt[r] === 4) { moves += 1; cnt[r] = 0; }
  // Sảnh: lấy dần sảnh dài nhất nếu không phá quá nhiều đôi
  for (;;) {
    let best = null;
    for (let s = 0; s < 12; s++) {
      let e = s;
      while (e < 12 && cnt[e] > 0) e++;
      const len = e - s;
      if (len >= 3) {
        const loose = cnt.slice(s, e).filter((x) => x === 1 || x === 3).length;
        if (loose >= 2 && (!best || len > best.len)) best = { s, len };
      }
    }
    if (!best) break;
    for (let r = best.s; r < best.s + best.len; r++) cnt[r]--;
    moves += 1;
  }
  for (let r = 0; r < 13; r++) {
    if (!cnt[r]) continue;
    moves += r >= 11 ? 0.55 : 1; // A, heo: gần như chắc thắng vòng
  }
  return moves;
}

function tlCandidates(game, me) {
  // validOptions của từng game đã tính sẵn luật riêng (lá bắt buộc ở Tiến Lên, báo 1 lá ở Sâm Lốc)
  const out = game.validOptions(me);
  const seen = new Set();
  return out.filter((o) => { const k = TL.sortCards(o.cards).join(); if (seen.has(k)) return false; seen.add(k); return true; });
}

/** Lá/bộ này có còn ai chặn được không (dựa trên các lá chưa lộ). Dùng cho chế độ Khó. */
function tlIsMaster(o, unseen) {
  const c = o.combo;
  if (c.type === 'single') return !unseen.some((u) => TL.value(u) > c.top);
  if (c.type === 'pair' || c.type === 'triple') {
    const need = c.n;
    const byRank = {};
    unseen.forEach((u) => { (byRank[tlRank(u)] = byRank[tlRank(u)] || []).push(TL.value(u)); });
    return !Object.entries(byRank).some(([r, vals]) => vals.length >= need && (Number(r) > c.rank || (Number(r) === c.rank && Math.max(...vals) > c.top)));
  }
  return c.type === 'quad' || c.type === 'dstraight' || c.n >= 6;
}

function tlHeuristic(game, id, level, opt = {}) {
  const R = game.rules || TL;
  if (game.phase !== 'playing') return null;
  const i = game.players.findIndex((p) => p.id === id);
  if (i !== game.turn) return null;
  const me = game.players[i];
  const cands = tlCandidates(game, me);
  const leading = !game.lastPlay;
  if (!cands.length) return leading ? null : { type: 'pass' };

  const opponents = game.players.filter((p) => p.id !== id && !p.finished);
  const minOpp = Math.min(...opponents.map((p) => p.hand.length));

  // ---- DỄ: chặn bằng bộ nhỏ nhất, cầm vòng thì đổ bộ chứa lá nhỏ nhất; thỉnh thoảng nhường ----
  // (Vừa thỉnh thoảng cũng "sơ suất" đánh theo kiểu này)
  if (level === 'easy' || (level === 'medium' && !opt.noSlip && rnd() < TUNE.mediumSlip)) {
    let pick;
    if (leading) {
      const low = Math.min(...cands.map((o) => TL.value(TL.sortCards(o.cards)[0])));
      pick = cands.filter((o) => TL.value(TL.sortCards(o.cards)[0]) === low).sort((a, b) => b.cards.length - a.cards.length)[0];
    } else {
      pick = cands.slice().sort((a, b) => a.combo.top - b.combo.top)[0];
      const usesTwo = pick.cards.some((c) => tlRank(c) === 12);
      if (level === 'easy' && rnd() < (usesTwo ? 0.35 : 0.08) && minOpp > 2) return { type: 'pass' };
    }
    return { type: 'play', cards: pick.cards };
  }

  // ---- VỪA / KHÓ: chọn bộ giữ được cấu trúc bài tốt nhất ----
  const hard = level === 'hard';
  const unseen = hard ? TL.sortCards(newDeck().filter((c) => !me.hand.includes(c) && !game.played.includes(c))) : [];
  const nextIdx = (() => { let j = i; do j = (j + 1) % game.players.length; while (game.players[j].finished && j !== i); return j; })();
  const nextCount = game.players[nextIdx].hand.length;
  const baseMoves = tlMoves(me.hand);

  const scored = cands.map((o) => {
    const rest = me.hand.filter((c) => !o.cards.includes(c));
    if (!rest.length) return { o, cost: -1000 }; // đánh hết bài: thắng!
    let cost = tlMoves(rest) * 10;
    for (const c of o.cards) { const r = tlRank(c); if (r === 12) cost += 9; else if (r === 11) cost += 2.5; }
    const bomb = o.combo.type === 'quad' || o.combo.type === 'dstraight';
    const chop = game.lastPlay && R.canBeat(o.combo, game.lastPlay.combo) === 'chat';
    if (bomb && !chop) cost += 14;
    if (chop) cost -= 6; // chặt heo là có lời
    if (leading) cost -= o.cards.length * 0.9; else cost += o.combo.top / 25;
    if (hard) {
      // Người kế tiếp sắp hết bài: đừng cầm vòng bằng rác thấp
      if (TUNE.next && leading && nextCount === 1 && o.combo.type === 'single' && !tlIsMaster(o, unseen)) cost += 25 - o.combo.top / 4;
      if (TUNE.next && !leading && nextCount === 1 && game.lastPlay.combo.type === 'single') cost -= o.combo.top / 6; // chặn bằng lá to nhất
      // Còn ít bộ: đánh bộ "chắc thắng" trước để giữ quyền đánh
      if (TUNE.master && leading && tlMoves(rest) <= 1.6 && tlIsMaster(o, unseen)) cost -= 12;
    }
    return { o, cost };
  }).sort((a, b) => a.cost - b.cost);

  const best = scored[0];
  if (!leading && best.cost > -1000) {
    const usesPower = best.o.cards.some((c) => tlRank(c) === 12) || ['quad', 'dstraight'].includes(best.o.combo.type);
    const restMoves = tlMoves(me.hand.filter((c) => !best.o.cards.includes(c)));
    const chop = R.canBeat(best.o.combo, game.lastPlay.combo) === 'chat';
    // Giữ heo / bom khi đối thủ còn nhiều bài
    if (usesPower && !chop && minOpp > (hard ? TUNE.powerOpp : 3) && restMoves > 2) return { type: 'pass' };
    // Không phá bộ đẹp chỉ để chặn khi chưa cần
    if (restMoves * 10 - baseMoves * 10 > 9 && minOpp > (hard ? TUNE.breakOpp : 6)) return { type: 'pass' };
  }
  return { type: 'play', cards: best.o.cards };
}

/** Chép trạng thái ván để chơi thử; bài đối thủ được chia lại ngẫu nhiên từ các lá chưa lộ. */
function tlClone(game, meId) {
  const g = Object.create(TL.TienLen.prototype);
  const me = game.players.find((p) => p.id === meId);
  const unseen = newDeck().filter((c) => !me.hand.includes(c) && !game.played.includes(c));
  for (let k = unseen.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [unseen[k], unseen[j]] = [unseen[j], unseen[k]]; }
  let off = 0;
  g.players = game.players.map((p) => {
    let hand = p.hand.slice();
    if (p.id !== meId) { hand = TL.sortCards(unseen.slice(off, off + p.hand.length)); off += p.hand.length; }
    return { id: p.id, name: p.name, hand, finished: p.finished, place: p.place, score: 0, delta: 0, items: [], burned: p.burned };
  });
  Object.assign(g, {
    rng: rnd, gameNo: game.gameNo, lastWinner: game.lastWinner, log: [], phase: game.phase, turn: game.turn,
    lastPlay: game.lastPlay ? { ...game.lastPlay } : null, passed: new Set(game.passed), played: game.played.slice(),
    nextPlace: game.nextPlace, lastFree: game.lastFree, requiredCard: game.requiredCard, result: null,
  });
  g.addLog = () => {};
  return g;
}

/** Chơi thử tới khi mình về đích; trả về điểm (về nhất = cao nhất). */
function tlRollout(g, meId) {
  const n = g.players.length;
  for (let guard = 0; guard < 400 && g.phase === 'playing'; guard++) {
    const me = g.players.find((p) => p.id === meId);
    if (me.finished) break;
    const cur = g.players[g.turn];
    const a = tlHeuristic(g, cur.id, 'medium') || { type: 'pass' };
    try { g.action(cur.id, a); } catch (e) { try { g.action(cur.id, { type: 'pass' }); } catch (e2) { break; } }
  }
  const me = g.players.find((p) => p.id === meId);
  const place = me.place || n;
  return (n - place) / (n - 1);
}

function tienlenBot(game, id, level) {
  const base = tlHeuristic(game, id, level);
  if (level !== 'hard' || !base || game.phase !== 'playing') return base;
  const me = game.players.find((p) => p.id === id);
  if (me.hand.length > TUNE.searchCards) return base;
  // Khó: tìm kiếm Monte Carlo ở cuối ván
  const opts = [];
  const leading = !game.lastPlay;
  const cands = tlCandidates(game, me);
  const seen = new Set();
  const add = (a) => { const k = a.type + (a.cards ? TL.sortCards(a.cards).join() : ''); if (!seen.has(k)) { seen.add(k); opts.push(a); } };
  add(base);
  if (!leading) add({ type: 'pass' });
  // các bộ hứa hẹn: bộ lớn nhất, bộ nhỏ nhất, bộ nhiều lá nhất
  const byTop = cands.slice().sort((a, b) => a.combo.top - b.combo.top);
  if (byTop.length) { add({ type: 'play', cards: byTop[0].cards }); add({ type: 'play', cards: byTop[byTop.length - 1].cards }); }
  const byLen = cands.slice().sort((a, b) => b.cards.length - a.cards.length);
  if (byLen.length) add({ type: 'play', cards: byLen[0].cards });
  if (opts.length === 1) return base;
  let best = base; let bestV = -1;
  for (const a of opts.slice(0, TUNE.topK + 1)) {
    let v = 0;
    for (let r = 0; r < TUNE.rollouts; r++) {
      const g = tlClone(game, id);
      try { g.action(id, a); } catch (e) { v = -1e9; break; }
      v += tlRollout(g, id);
    }
    if (v > bestV) { bestV = v; best = a; }
  }
  return best;
}

// =========================================================================
// SÂM LỐC (dùng lại cách chấm bài của Tiến Lên)
// =========================================================================
/** Chép ván Sâm để chơi thử; bài đối thủ chia lại ngẫu nhiên từ các lá mình không thấy. */
function slClone(game, meId) {
  const g = Object.create(SL.SamLoc.prototype);
  const me = game.players.find((p) => p.id === meId);
  const unseen = newDeck().filter((c) => !me.hand.includes(c) && !game.played.includes(c));
  for (let k = unseen.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [unseen[k], unseen[j]] = [unseen[j], unseen[k]]; }
  let off = 0;
  g.players = game.players.map((p) => {
    let hand = p.hand.slice();
    if (p.id !== meId) { hand = SL.sortCards(unseen.slice(off, off + p.hand.length)); off += p.hand.length; }
    return { id: p.id, name: p.name, hand, score: 0, played: p.played, place: 0, finished: false, burned: false, delta: 0, items: [], samAns: p.samAns };
  });
  Object.assign(g, {
    rng: rnd, gameNo: game.gameNo, lastWinner: game.lastWinner, log: [], phase: game.phase, turn: game.turn,
    lastPlay: game.lastPlay ? { ...game.lastPlay } : null, passed: new Set(game.passed), played: game.played.slice(),
    sam: game.sam ? { ...game.sam } : null, result: null,
  });
  g.addLog = () => {};
  return g;
}

/** Tỉ lệ ăn Sâm nếu mình báo (đối thủ cố chặn bằng mọi giá). */
function slSamOdds(game, id, tries) {
  let ok = 0;
  for (let t = 0; t < tries; t++) {
    const g = slClone(game, id);
    g.phase = 'playing';
    g.sam = { id, name: '' };
    g.turn = g.players.findIndex((p) => p.id === id);
    for (let guard = 0; guard < 200 && g.phase === 'playing'; guard++) {
      const cur = g.players[g.turn];
      const a = samlocBot(g, cur.id, 'medium') || { type: 'pass' };
      try { g.action(cur.id, a); } catch (e) { try { g.action(cur.id, { type: 'pass' }); } catch (e2) { break; } }
    }
    if (g.result && g.result.sam && g.result.sam.ok) ok++;
  }
  return ok / tries;
}

const SL_SAM = { easy: null, medium: { tries: 16, need: 0.7 }, hard: { tries: 30, need: 0.56 } };

function samlocBot(game, id, level) {
  const me = game.players.find((p) => p.id === id);
  if (!me) return null;
  if (game.phase === 'sam') {
    if (me.samAns !== null) return null;
    const cfg = SL_SAM[level];
    // Chỉ cân nhắc khi bài gọn (ít "lượt" cần đánh) — đỡ tốn công thử
    if (!cfg || tlMoves(me.hand) > 3.8) return { type: 'sam', yes: false };
    return { type: 'sam', yes: slSamOdds(game, id, cfg.tries) >= cfg.need };
  }
  if (game.phase !== 'playing' || game.players[game.turn].id !== id) return null;
  // Có người báo Sâm: chặn được là chặn ngay (bằng bộ nhỏ nhất)
  if (game.sam && game.sam.id !== id && game.lastPlay) {
    const cands = tlCandidates(game, me).sort((a, b) => a.combo.top - b.combo.top);
    return cands.length ? { type: 'play', cards: cands[0].cards } : { type: 'pass' };
  }
  const base = tlHeuristic(game, id, level);
  if (level !== 'hard' || !base || me.hand.length > SL_SEARCH.cards) return base;
  // Khó: cuối ván thử vài nước bằng cách chơi thử nhiều lần với bài đối thủ đoán ngẫu nhiên
  const cands = tlCandidates(game, me);
  const opts = [];
  const seen = new Set();
  const add = (a) => { const k = a.type + (a.cards ? SL.sortCards(a.cards).join() : ''); if (!seen.has(k)) { seen.add(k); opts.push(a); } };
  add(base);
  if (game.lastPlay) add({ type: 'pass' });
  const byTop = cands.slice().sort((a, b) => a.combo.top - b.combo.top);
  if (byTop.length) { add({ type: 'play', cards: byTop[0].cards }); add({ type: 'play', cards: byTop[byTop.length - 1].cards }); }
  const byLen = cands.slice().sort((a, b) => b.cards.length - a.cards.length);
  if (byLen.length) add({ type: 'play', cards: byLen[0].cards });
  if (opts.length === 1) return base;
  let best = base; let bestV = -Infinity;
  for (const a of opts.slice(0, 5)) {
    let v = 0;
    for (let r = 0; r < SL_SEARCH.rollouts; r++) {
      const g = slClone(game, id);
      try { g.action(id, a); } catch (e) { v = -Infinity; break; }
      for (let guard = 0; guard < 200 && g.phase === 'playing'; guard++) {
        const cur = g.players[g.turn];
        const b = tlHeuristic(g, cur.id, 'medium', { noSlip: true }) || { type: 'pass' };
        try { g.action(cur.id, b); } catch (e) { try { g.action(cur.id, { type: 'pass' }); } catch (e2) { break; } }
      }
      v += g.players.find((p) => p.id === id).delta;
    }
    if (v > bestV) { bestV = v; best = a; }
  }
  return best;
}
const SL_SEARCH = { cards: 7, rollouts: 12 };

// =========================================================================
// POKER
// =========================================================================
// Chấm nhanh tay 7 lá (dùng cho mô phỏng): trả về 1 số, số lớn hơn = bài mạnh hơn.
const PK_RANK = { 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, J: 11, Q: 12, K: 13, A: 14 };
const PK_SUIT = { S: 0, C: 1, D: 2, H: 3 };
const pkCode = (c) => PK_RANK[c.slice(0, -1)] * 4 + PK_SUIT[c.slice(-1)];
function straightTop(mask) {
  // mask: bit r bật nếu có hạng r (2..14); A cũng tính là 1
  if (mask & (1 << 14)) mask |= 1 << 1;
  for (let top = 14; top >= 5; top--) {
    const need = (0b11111 << (top - 4));
    if ((mask & need) === need) return top;
  }
  return 0;
}
function pkFast7(codes) {
  const cnt = new Array(15).fill(0);
  const suitMask = [0, 0, 0, 0];
  const suitCnt = [0, 0, 0, 0];
  let mask = 0;
  for (const x of codes) { const r = x >> 2; const su = x & 3; cnt[r]++; suitMask[su] |= 1 << r; suitCnt[su]++; mask |= 1 << r; }
  const B = 15;
  const pack = (cat, ks) => { let v = cat; for (let k = 0; k < 5; k++) v = v * B + (ks[k] || 0); return v; };
  for (let su = 0; su < 4; su++) {
    if (suitCnt[su] >= 5) {
      const sf = straightTop(suitMask[su]);
      if (sf) return pack(8, [sf]);
    }
  }
  const quads = []; const trips = []; const pairs = []; const singles = [];
  for (let r = 14; r >= 2; r--) {
    if (cnt[r] === 4) quads.push(r); else if (cnt[r] === 3) trips.push(r); else if (cnt[r] === 2) pairs.push(r); else if (cnt[r] === 1) singles.push(r);
  }
  if (quads.length) { const k = [...trips, ...pairs, ...singles].sort((a, b) => b - a)[0]; return pack(7, [quads[0], k]); }
  if (trips.length && (trips.length > 1 || pairs.length)) { const p2 = Math.max(trips[1] || 0, pairs[0] || 0); return pack(6, [trips[0], p2]); }
  for (let su = 0; su < 4; su++) {
    if (suitCnt[su] >= 5) { const ks = []; for (let r = 14; r >= 2 && ks.length < 5; r--) if (suitMask[su] & (1 << r)) ks.push(r); return pack(5, ks); }
  }
  const st = straightTop(mask);
  if (st) return pack(4, [st]);
  if (trips.length) return pack(3, [trips[0], ...[...pairs, ...singles].sort((a, b) => b - a).slice(0, 2)]);
  if (pairs.length >= 2) { const k = [...pairs.slice(2), ...singles].sort((a, b) => b - a)[0]; return pack(2, [pairs[0], pairs[1], k]); }
  if (pairs.length) return pack(1, [pairs[0], ...singles.slice(0, 3)]);
  return pack(0, singles.slice(0, 5));
}

/** Ước lượng tỉ lệ thắng bằng mô phỏng Monte Carlo (chỉ biết bài mình + bài chung). */
function pkEquity(hole, board, nOpp, iters) {
  const known = new Set([...hole, ...board]);
  const deck = newDeck().filter((c) => !known.has(c)).map(pkCode);
  const myBase = [...hole, ...board].map(pkCode);
  const boardC = board.map(pkCode);
  const need = nOpp * 2 + (5 - board.length);
  let score = 0;
  for (let it = 0; it < iters; it++) {
    for (let k = 0; k < need; k++) {
      const j = k + Math.floor(rnd() * (deck.length - k));
      const t = deck[k]; deck[k] = deck[j]; deck[j] = t;
    }
    const extra = deck.slice(nOpp * 2, need);
    const mine = pkFast7(myBase.concat(extra));
    const full = boardC.concat(extra);
    let best = 1;
    for (let o = 0; o < nOpp && best > 0; o++) {
      const theirs = pkFast7([deck[o * 2], deck[o * 2 + 1], ...full]);
      if (theirs > mine) best = 0; else if (theirs === mine) best = Math.min(best, 0.5);
    }
    score += best;
  }
  return score / iters;
}

const PK_LEVEL = {
  easy: { iters: 70, strong: 2.3, call: -0.06, bluff: 0.03, size: [0.4, 0.6] },
  medium: { iters: 220, strong: 1.8, call: 0.0, bluff: 0.06, size: [0.5, 0.8] },
  hard: { iters: 450, strong: 1.5, call: 0.02, bluff: 0.11, size: [0.55, 1.0] },
};

function pokerBot(game, id, level) {
  const me = game.players.find((p) => p.id === id);
  if (game.phase !== 'betting') return me.chips === 0 ? { type: 'rebuy' } : null;
  if (game.players[game.turn] !== me) return null;
  const s = game.getState(id);
  const o = s.options;
  const L = PK_LEVEL[level] || PK_LEVEL.medium;
  const nOpp = game.players.filter((p) => p !== me && !p.folded).length;
  const eq = pkEquity(me.hole, game.community, Math.max(1, nOpp), L.iters);
  const fair = 1 / (nOpp + 1); // tỉ lệ "trung bình"
  const strong = eq > Math.min(0.88, fair * L.strong);
  const pot = o.pot;
  const toCall = o.toCall;
  const raiseTo = (frac) => {
    const target = o.currentBet + Math.max(game.bb, Math.round((pot * frac) / game.sb) * game.sb);
    const amt = Math.min(o.maxRaiseTo, Math.max(o.minRaiseTo, target));
    return amt >= o.maxRaiseTo * 0.85 ? { type: 'allin' } : { type: 'raise', amount: amt };
  };
  const size = () => L.size[0] + rnd() * (L.size[1] - L.size[0]);
  const lateStreet = game.street !== 'preflop';

  if (toCall === 0) {
    if (o.canRaise && (strong || (lateStreet && rnd() < L.bluff))) return raiseTo(size());
    return { type: 'check' };
  }
  const potOdds = toCall / (pot + toCall);
  // bài rất mạnh: tố lại
  if (o.canRaise && strong && eq > fair * L.strong * 1.15 && rnd() < (level === 'easy' ? 0.5 : 0.8)) return raiseTo(size());
  // đủ tỉ lệ thì theo
  if (eq >= potOdds + L.call) return { type: 'call' };
  // Dễ: hay theo cho vui khi cược nhỏ
  if (level === 'easy' && toCall <= me.chips * 0.06 && eq > fair * 0.6) return { type: 'call' };
  // Khó: thỉnh thoảng tố lừa ở vòng sau khi ít người
  if (level === 'hard' && o.canRaise && lateStreet && nOpp === 1 && rnd() < L.bluff * 0.6) return raiseTo(0.8);
  return { type: 'fold' };
}

// =========================================================================
// CÁ NGỰA
// =========================================================================
/** Số ngựa đối thủ có thể đá trúng ô tuyệt đối `abs` ở lượt tới (xấp xỉ, bỏ qua cản đường). */
function cnThreat(game, me, abs) {
  let t = 0;
  for (const p of game.players) {
    if (p === me) continue;
    p.horses.forEach((r) => {
      if (r >= 0 && r < 60) {
        const oppAbs = CN.absPos(p.color, r);
        const d = (abs - oppAbs + 60) % 60;
        if (d >= 1 && d <= 6 && r + d <= 59) t += 1;
      }
    });
    if (CN.absPos(p.color, 0) === abs && p.horses.includes(-1)) t += 1.5; // ô xuất quân của đối thủ
  }
  return t;
}

// Trọng số Cá Ngựa (tinh chỉnh bằng test/bot-sim.js): danger = mức né nguy hiểm, noise = độ ngẫu hứng
const CN_W = { easy: { danger: 0, noise: 14 }, medium: { danger: 22, noise: 0 }, hard: { danger: 30, noise: 0 } };

function canguaBot(game, id, level) {
  const p = game.players[game.turn];
  if (!p || p.id !== id || game.phase === 'ended') return null;
  if (game.phase === 'roll') return { type: 'roll' };
  if (!game.moves.length) return null;
  const W = CN_W[level] || CN_W.medium;
  const scored = game.moves.map((m) => {
    const from = p.horses[m.h];
    let s = 0;
    if (m.kick) s += 60 + (level === 'hard' ? m.kick.player.horses[m.kick.h] / 2 : 0);
    if (m.to > 100) s += from > 100 ? 45 : 55; // lên chuồng
    if (from === -1) s += 34 + (p.horses.filter((r) => r >= 0 && r < 60).length === 0 ? 20 : 0);
    if (m.to < 60) s += (m.to - Math.max(from, 0)) * 0.6 + (level === 'hard' ? m.to * 0.12 : 0);
    if (W.danger) {
      if (m.to < 60) s -= cnThreat(game, p, CN.absPos(p.color, m.to)) * W.danger;
      if (from >= 0 && from < 60) s += cnThreat(game, p, CN.absPos(p.color, from)) * W.danger * 0.8; // thoát khỏi chỗ nguy hiểm
      if (level === 'hard' && m.to === 59) s += 12; // tới cửa chuồng: an toàn
    }
    s += (rnd() - 0.5) * W.noise * 2;
    return { m, s };
  }).sort((a, b) => b.s - a.s);
  return { type: 'move', horse: scored[0].m.h };
}

// =========================================================================
// CỜ TỶ PHÚ
// =========================================================================
// Tham số Tỷ Phú cho chế độ Khó (tinh chỉnh bằng test/bot-sim.js)
const TP_TUNE = { earlyOwned: 14, hardEarlyReserve: 100, hardLateCap: 350, hardLateFrac: 0.5, hardBuildRes: 0, hardJailMedium: false, hardBlock: true, hardOrder: true, leverage: true };

function tpOwnedBy(game, id) {
  return Object.entries(game.owned).filter(([, o]) => o.owner === id).map(([pos, o]) => ({ pos: Number(pos), o, sq: TP.BOARD[pos] }));
}

/** Tiền thuê cao nhất mà đối thủ đang có thể thu (để giữ tiền dự trữ). */
function tpMaxRent(game, id) {
  let m = 0;
  for (const [pos, o] of Object.entries(game.owned)) {
    if (o.owner === id || o.mortgaged) continue;
    const sq = TP.BOARD[pos];
    m = Math.max(m, sq.type === 'utility' ? 12 * 10 : game.rentFor(Number(pos), 7));
  }
  return m;
}

function typhuBot(game, id, level) {
  const p = game.byId(id);
  if (!p || p.bankrupt || game.phase === 'ended') return null;
  const mine = tpOwnedBy(game, id);

  // ---- Đang nợ (kể cả không phải lượt mình): bán nhà → cầm cố → phá sản ----
  if (p.money < 0) {
    const withHouses = mine.filter((x) => x.o.houses > 0).sort((a, b) => b.o.houses - a.o.houses);
    if (withHouses.length) {
      const g = withHouses[0];
      const max = Math.max(...game.groupOf(g.pos).map((i) => game.owned[i].houses));
      const pick = game.groupOf(g.pos).find((i) => game.owned[i].houses === max);
      return { type: 'sell_house', pos: pick };
    }
    const canMort = mine.filter((x) => !x.o.mortgaged).sort((a, b) => {
      const fullA = a.sq.group && game.ownsGroup(id, a.pos) ? 1 : 0;
      const fullB = b.sq.group && game.ownsGroup(id, b.pos) ? 1 : 0;
      return fullA - fullB || a.sq.price - b.sq.price;
    });
    if (canMort.length) return { type: 'mortgage', pos: canMort[0].pos };
    return { type: 'bankrupt' };
  }
  if (game.cur() !== p) return null;

  const ownedTotal = Object.keys(game.owned).length;
  const early = ownedTotal < TP_TUNE.earlyOwned;
  const reserve = level === 'easy' ? 60 : level === 'medium' ? 150
    : early ? TP_TUNE.hardEarlyReserve : Math.max(TP_TUNE.hardEarlyReserve, Math.min(TP_TUNE.hardLateCap, tpMaxRent(game, id) * TP_TUNE.hardLateFrac));

  if (game.phase === 'roll') {
    if (p.inJail) {
      const wantOut = level === 'hard' && !TP_TUNE.hardJailMedium ? early : level === 'medium' ? early || p.money > 600 : p.money > 200;
      if (wantOut && p.jailCards) return { type: 'use_card' };
      if (wantOut && p.money >= 50 + reserve / 2) return { type: 'pay_jail' };
    }
    return { type: 'roll' };
  }

  if (game.phase === 'buy') {
    const sq = TP.BOARD[p.pos];
    if (p.money < sq.price) return { type: 'skip_buy' };
    const group = sq.group ? game.groupOf(p.pos) : [];
    const others = group.filter((i) => i !== p.pos);
    const completes = sq.group && others.every((i) => game.owned[i] && game.owned[i].owner === id);
    const blocks = sq.group && others.some((i) => game.owned[i] && game.owned[i].owner !== id);
    const left = p.money - sq.price;
    let buy = left >= reserve;
    if (completes && left >= 20) buy = true;
    if (level === 'hard' && TP_TUNE.hardBlock && blocks && left >= 60) buy = true;
    if (level === 'easy' && left >= 0 && rnd() < 0.7) buy = true; // Dễ: thích mua
    return { type: buy ? 'buy' : 'skip_buy' };
  }

  if (game.phase === 'end') {
    // Xây nhà trên nhóm đã đủ
    const buildable = mine.filter((x) => {
      if (x.sq.type !== 'property' || x.o.mortgaged || x.o.houses >= 5) return false;
      if (!game.ownsGroup(id, x.pos)) return false;
      const grp = game.groupOf(x.pos);
      if (grp.some((i) => game.owned[i].mortgaged)) return false;
      return x.o.houses === Math.min(...grp.map((i) => game.owned[i].houses));
    });
    const maxHouses = level === 'easy' ? 3 : 5;
    const buildRes = level === 'easy' ? 250 : level === 'hard' && TP_TUNE.hardBuildRes ? TP_TUNE.hardBuildRes : reserve;
    const order = buildable.filter((x) => x.o.houses < maxHouses).sort((a, b) =>
      (level === 'hard' && TP_TUNE.hardOrder ? (Math.min(a.o.houses, 3) - Math.min(b.o.houses, 3)) || (b.sq.base - a.sq.base) : a.sq.price - b.sq.price));
    for (const x of order) {
      const cost = TP.GROUPS[x.sq.group].house;
      if (p.money - cost >= buildRes && (level !== 'easy' || rnd() < 0.6)) return { type: 'build', pos: x.pos };
    }
    // Khó: thiếu vốn xây lên 3 nhà → cầm cố đất lẻ (không thuộc nhóm đủ) để dồn tiền xây
    if (level === 'hard' && TP_TUNE.leverage) {
      const target = order.find((x) => x.o.houses < 3);
      if (target && p.money < TP.GROUPS[target.sq.group].house + buildRes) {
        const loose = mine.filter((x) => !x.o.mortgaged && x.o.houses === 0 && !(x.sq.group && game.ownsGroup(id, x.pos)))
          .sort((a, b) => a.sq.price - b.sq.price)[0];
        if (loose) return { type: 'mortgage', pos: loose.pos };
      }
    }
    // Chuộc đất khi dư tiền
    if (level !== 'easy') {
      const mort = mine.filter((x) => x.o.mortgaged).sort((a, b) => a.sq.price - b.sq.price)[0];
      if (mort && p.money - Math.ceil(mort.sq.price * 0.55) > reserve + 200) return { type: 'unmortgage', pos: mort.pos };
    }
    return { type: 'end_turn' };
  }
  return null;
}

// ============================ BẦU CUA ============================
// Trò may rủi thuần tuý: không có cách đặt nào lời hơn về lâu dài (người đặt chịu thiệt ~8%).
// Khác nhau ở khẩu vị: Dễ đặt nhiều, rải khắp; Vừa vừa phải; Khó đặt ít, dồn 1–2 con (thua ít nhất).
const BC_STYLE = { easy: { min: 5, max: 10, spread: 4 }, medium: { min: 3, max: 6, spread: 2 }, hard: { min: 2, max: 4, spread: 2 } };

function baucuaBot(game, id, level) {
  const s = game.getState(id);
  const me = s.players.find((p) => p.id === id);
  if (!me) return null;
  if (s.phase === 'open' && s.dealer === id) return { type: 'open' };
  if (s.phase !== 'bet' || me.dealer || me.ready) return null;
  const st = BC_STYLE[level];
  let left = st.min + Math.floor(rnd() * (st.max - st.min + 1));
  const syms = BC.SYMS.slice().sort(() => rnd() - 0.5).slice(0, 1 + Math.floor(rnd() * st.spread));
  const bets = {};
  for (let i = 0; left > 0; i++) {
    const sym = syms[i % syms.length];
    const amt = Math.min(left, [1, 2, 5][Math.floor(rnd() * 3)]);
    bets[sym] = (bets[sym] || 0) + amt;
    left -= amt;
  }
  return { type: 'ready', bets };
}

// ============================ XÌ DÁCH ============================
// Dễ: rút tới đủ tuổi rồi dằn, nhà cái lật hết luôn.
// Vừa: 16–17 điểm còn rút nếu ít lá; nhà cái xét người nhiều lá trước (dễ quắc).
// Khó: tính xác suất quắc từ các lá chưa thấy; săn Ngũ Linh khi 4 lá còn ít điểm.
function bustChance(s, hand) {
  const seen = new Set();
  s.players.forEach((p) => (p.hand || []).forEach((c) => seen.add(c)));
  hand.forEach((c) => seen.add(c));
  let bust = 0;
  let total = 0;
  for (const r of ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']) {
    for (const su of ['S', 'C', 'D', 'H']) {
      const c = r + su;
      if (seen.has(c)) continue;
      total++;
      if (XD.points([...hand, c]) > 21) bust++;
    }
  }
  return total ? bust / total : 1;
}

function xidachBot(game, id, level) {
  const s = game.getState(id);
  const me = s.players.find((p) => p.id === id);
  if (!me) return null;
  if (s.phase === 'bet') {
    if (me.dealer || me.bet) return null;
    const w = level === 'easy' ? [0.2, 0.4, 0.4] : level === 'medium' ? [0.4, 0.4, 0.2] : [0.5, 0.35, 0.15];
    let r = rnd();
    let i = 0;
    while (i < 2 && r >= w[i]) { r -= w[i]; i++; }
    return { type: 'bet', amount: s.chips[i] };
  }
  if (s.turn !== id || !s.options) return null;
  const o = s.options;
  const pts = me.points;
  const n = me.hand.length;
  if (s.phase === 'play') {
    if (!o.canStand) return { type: 'draw' };
    if (!o.canDraw) return { type: 'stand' };
    if (level === 'easy') return { type: pts <= 16 && rnd() < 0.3 ? 'draw' : 'stand' };
    if (n === 4 && pts <= 17) return { type: 'draw' }; // săn Ngũ Linh
    if (level === 'medium') return { type: pts === 16 && n <= 2 && rnd() < 0.5 ? 'draw' : 'stand' };
    return { type: pts <= 17 && bustChance(s, me.hand) < 0.45 ? 'draw' : 'stand' };
  }
  // Nhà cái
  if (!o.canCheck) return { type: 'draw' };
  if (level === 'easy') return { type: 'checkAll' };
  const open = s.players.filter((p) => o.targets.includes(p.id));
  // Người cầm 4 lá dễ quắc / đang săn Ngũ Linh: xét trước khi rút thêm
  const risky = open.filter((p) => p.count >= 4).sort((a, b) => b.count - a.count)[0];
  if (risky && open.length > 1) return { type: 'check', target: risky.id };
  if (pts >= 18 || !o.canDraw) return { type: 'checkAll' };
  if (level === 'medium') return { type: pts <= 15 && rnd() < 0.5 ? 'draw' : 'checkAll' };
  // Khó: đông người cầm ít lá (thường điểm cao) thì liều rút nếu xác suất quắc thấp
  const many3 = open.filter((p) => p.count >= 3).length;
  return { type: bustChance(s, me.hand) < (many3 ? 0.3 : 0.45) && pts <= 16 ? 'draw' : 'checkAll' };
}

// =========================================================================
// PHỎM
// =========================================================================
const phRank = (c) => PH.cardPts(c) - 1;
const phSuit = (c) => c.slice(-1);
/** Hai lá thành "cạ" (cặp cùng số, hoặc cùng chất cách nhau ≤ 2) — còn chờ được lá thứ ba. */
const phCa = (a, b) => (phRank(a) === phRank(b)) || (phSuit(a) === phSuit(b) && Math.abs(phRank(a) - phRank(b)) <= 2 && a !== b);

function phomBot(game, id, level) {
  const s = game.getState(id);
  if (s.phase !== 'play' || s.turn !== id || !s.options) return null;
  const o = s.options;
  if (s.stage === 'take') {
    if (o.canEat && (level !== 'easy' || rnd() < 0.6)) return { type: 'eat' };
    return { type: 'draw' };
  }
  const me = s.players.find((p) => p.id === id);
  const hand = s.myHand;
  const cands = hand.filter((c) => !o.locked.includes(c));
  if (level === 'easy') {
    // Dễ: bỏ lá lẻ to nhất nhưng hay nhầm (30% bỏ ngẫu nhiên một lá lẻ)
    const arr = PH.bestArrangement(hand, me.eaten);
    const rest = arr ? arr.rest.filter((c) => cands.includes(c)) : cands;
    if (rest.length && rnd() < 0.3) return { type: 'discard', card: rest[Math.floor(rnd() * rest.length)] };
    return { type: 'discard', card: o.hint || cands[0] };
  }
  // Lá đã lộ (bài đánh, bài ăn, phỏm đã hạ): để biết cạ còn "sống" không
  const seen = new Set(hand);
  s.players.forEach((p) => { p.discards.forEach((c) => seen.add(c)); p.eaten.forEach((c) => seen.add(c)); p.melds.forEach((m) => m.forEach((c) => seen.add(c))); });
  const outs = (a, b) => {
    // số lá chưa lộ có thể ghép a + b thành phỏm
    const need = [];
    if (phRank(a) === phRank(b)) ['S', 'C', 'D', 'H'].forEach((su) => need.push(a.slice(0, -1) + su));
    else {
      const lo = Math.min(phRank(a), phRank(b)), hi = Math.max(phRank(a), phRank(b));
      const R = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
      const rs = hi - lo === 2 ? [lo + 1] : [lo - 1, hi + 1];
      rs.filter((r) => r >= 0 && r < 13).forEach((r) => need.push(R[r] + phSuit(a)));
    }
    return need.filter((c) => !seen.has(c)).length;
  };
  const players = s.players;
  const myIdx = players.findIndex((p) => p.id === id);
  const next = players[(myIdx + 1) % players.length];
  const last = o.lastRound;
  let best = null;
  for (const c of cands) {
    const b = PH.bestArrangement(hand.filter((x) => x !== c), me.eaten);
    if (!b) continue;
    let score = b.pts * 10; // điểm lẻ còn lại (thấp là tốt)
    if (!last) {
      // còn lượt bốc: giữ cạ sống của các lá lẻ (mỗi cạ coi như sẽ bớt được một phần điểm)
      const rest = b.rest;
      let keep = 0;
      for (let i = 0; i < rest.length; i++) for (let j = i + 1; j < rest.length; j++) {
        if (phCa(rest[i], rest[j])) keep += Math.min(2, outs(rest[i], rest[j])) * (PH.cardPts(rest[i]) + PH.cardPts(rest[j])) * (level === 'hard' ? 2.6 : 2);
      }
      score -= keep;
      // Khó: tránh đánh lá người sau dễ ăn (gần các lá họ đã ăn, hoặc cùng số với lá họ vừa ăn)
      if (level === 'hard' && next && next.id !== id) {
        const near = next.eaten.some((e) => phCa(e, c));
        if (near) score += 40;
        if (next.discards.some((d) => phRank(d) === phRank(c))) score -= 8; // họ đã bỏ số này → ít cần
      }
    } else if (level === 'hard' && next && next.eaten.some((e) => phCa(e, c))) score += 15; // tránh bị ăn chốt
    score -= PH.cardPts(c) * 0.5; // hoà thì bỏ lá to
    if (!best || score < best.score) best = { c, score };
  }
  return { type: 'discard', card: best ? best.c : o.hint || cands[0] };
}

// =========================================================================
// Ô ĂN QUAN
// =========================================================================
function oqMoves(cells, side) {
  const out = [];
  OQ.sideCells(side).forEach((i) => { if (cells[i].dan > 0) out.push({ from: i, dir: 1 }, { from: i, dir: -1 }); });
  return out;
}
/** Giá trị tốt nhất (điểm mình − điểm đối thủ) khi tính trước `depth` nước, cắt tỉa alpha-beta. */
function oqSearch(cells, side, depth, alpha, beta) {
  const moves = oqMoves(cells, side);
  if (!moves.length || depth === 0) {
    // ước lượng thế cờ: sỏi trên phần bàn mỗi bên coi như giữ được một phần
    const mine = OQ.sideCells(side).reduce((t, i) => t + cells[i].dan, 0);
    const theirs = OQ.sideCells(1 - side).reduce((t, i) => t + cells[i].dan, 0);
    return (mine - theirs) * 0.25;
  }
  let best = -Infinity;
  for (const m of moves) {
    const r = OQ.simulate(cells, m.from, m.dir);
    const over = OQ.QUAN_CELLS.every((i) => r.cells[i].dan === 0 && !r.cells[i].quan);
    const v = r.gain - (over ? 0 : oqSearch(r.cells, 1 - side, depth - 1, -beta, -alpha));
    if (v > best) best = v;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  return best;
}

function oanquanBot(game, id, level) {
  const s = game.getState(id);
  if (s.phase !== 'play' || s.turn !== id || !s.moves.length) return null;
  const side = s.mySide;
  const scored = s.moves.map((m) => {
    const r = OQ.simulate(s.cells, m.from, m.dir);
    let v;
    if (level === 'easy') v = r.gain + rnd() * 4; // Dễ: chỉ nhìn nước trước mắt, hay chọn bừa
    else if (level === 'medium') v = r.gain - 0.6 * Math.max(0, ...oqMoves(r.cells, 1 - side).map((o) => OQ.simulate(r.cells, o.from, o.dir).gain)) + rnd() * 0.5;
    else v = r.gain - oqSearch(r.cells, 1 - side, 3, -Infinity, Infinity) + rnd() * 0.1;
    return { m, v };
  });
  if (level === 'easy' && rnd() < 0.15) return { type: 'move', ...s.moves[Math.floor(rnd() * s.moves.length)] };
  scored.sort((a, b) => b.v - a.v);
  return { type: 'move', ...scored[0].m };
}

// =========================================================================
/** Lô tô toàn may rủi: máy nào cũng dò đủ, chỉ khác nhau hô kinh nhanh hay chậm (botDelay ở rooms.js). */
function lotoBot(game, id) {
  const p = game.find(id);
  if (game.phase === 'pick') return p.ready ? null : { type: 'ready' };
  return game.phase === 'call' && game.fullRows(p).length ? { type: 'kinh' } : null;
}

const BY_GAME = { tienlen: tienlenBot, poker: pokerBot, cangua: canguaBot, typhu: typhuBot, baucua: baucuaBot, xidach: xidachBot, phom: phomBot, oanquan: oanquanBot, loto: lotoBot, samloc: samlocBot };

/** Nước đi của máy `id` ở chế độ `level`, hoặc null nếu chưa tới lượt máy. */
function decide(gameId, game, id, level) {
  const fn = BY_GAME[gameId];
  return fn ? fn(game, id, LEVELS[level] ? level : 'medium') : null;
}

module.exports = { decide, LEVELS, pkEquity, pkFast7, pkCode, tlMoves, TUNE, CN_W, TP_TUNE };
