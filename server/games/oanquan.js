'use strict';
// ===================== Ô ĂN QUAN =====================
// Luật chi tiết: docs/luat-choi/o-an-quan.md
//
// Bàn 12 ô xếp thành vòng: ô 0 và ô 6 là hai ô QUAN (mỗi ô 1 quan = 10 điểm),
// ô 1–5 là ô dân của người thứ nhất, ô 7–11 của người thứ hai; mỗi ô dân 5 viên sỏi (1 điểm).
// Tới lượt: bốc hết sỏi một ô dân của mình, rải mỗi ô một viên theo chiều đã chọn.
//  - Ô kế tiếp có sỏi (ô dân) → bốc lên rải tiếp.
//  - Ô kế tiếp trống, ô sau nữa có sỏi → ĂN ô đó; sau đó lại trống + có sỏi → ăn tiếp.
//  - Ô kế tiếp là ô quan còn sỏi, hoặc hai ô liền trống → mất lượt.
// Tới lượt mà 5 ô của mình đều trống → lấy 5 sỏi đã ăn rải lại; chưa ăn đủ 5 sỏi thì kết thúc ván.
// Hết quan (hai ô quan đã bị ăn sạch) → mỗi bên thu sỏi còn trên phần bàn của mình. Nhiều điểm hơn thắng.

const QUAN = 10;
const START_DAN = 5;
const N = 12;
const QUAN_CELLS = [0, 6];
const owns = (side, i) => (side === 0 ? i >= 1 && i <= 5 : i >= 7 && i <= 11);
const sideCells = (side) => (side === 0 ? [1, 2, 3, 4, 5] : [7, 8, 9, 10, 11]);
const value = (c) => c.dan + (c.quan ? QUAN : 0);
const isEmpty = (c) => c.dan === 0 && !c.quan;
const MAX_DROPS = 400;
const MAX_MOVES = 300; // chặn ván kéo dài vô tận khi hai bên cứ né ô quan

function initialCells() {
  return Array.from({ length: N }, (_, i) => ({ dan: QUAN_CELLS.includes(i) ? 0 : START_DAN, quan: QUAN_CELLS.includes(i) }));
}

/**
 * Chơi một nước trên bản sao bàn cờ. Trả về { cells, gain, trace, captured } (không đổi bàn gốc).
 * trace: các bước để giao diện diễn lại: {t:'pick',i,n} {t:'drop',i} {t:'cap',i,dan,quan} {t:'stop',i,why}
 */
function simulate(cells, from, dir) {
  const c = cells.map((x) => ({ dan: x.dan, quan: x.quan }));
  const trace = [];
  let gain = 0;
  let pos = from;
  let hand = c[pos].dan;
  c[pos].dan = 0;
  trace.push({ t: 'pick', i: pos, n: hand });
  let drops = 0;
  const step = (i) => (i + dir + N) % N;
  for (;;) {
    while (hand > 0 && drops < MAX_DROPS) {
      pos = step(pos);
      c[pos].dan++;
      hand--;
      drops++;
      trace.push({ t: 'drop', i: pos });
    }
    const next = step(pos);
    if (drops >= MAX_DROPS) { trace.push({ t: 'stop', i: next, why: 'loop' }); break; }
    if (!isEmpty(c[next])) {
      if (QUAN_CELLS.includes(next)) { trace.push({ t: 'stop', i: next, why: 'quan' }); break; }
      // ô dân có sỏi: bốc lên rải tiếp
      pos = next;
      hand = c[pos].dan;
      c[pos].dan = 0;
      trace.push({ t: 'pick', i: pos, n: hand });
      continue;
    }
    // ô kế trống: xét ăn (có thể ăn liên tiếp)
    let empty = next;
    let ate = false;
    for (;;) {
      const target = step(empty);
      if (isEmpty(c[target])) { if (!ate) trace.push({ t: 'stop', i: target, why: 'empty' }); break; }
      const got = { dan: c[target].dan, quan: c[target].quan };
      gain += value(c[target]);
      c[target].dan = 0;
      c[target].quan = false;
      trace.push({ t: 'cap', i: target, dan: got.dan, quan: got.quan });
      ate = true;
      const after = step(target);
      if (!isEmpty(c[after])) break;
      empty = after;
    }
    break;
  }
  return { cells: c, gain, trace };
}

class OAnQuan {
  static meta = { id: 'oanquan', name: 'Ô ăn quan', minPlayers: 2, maxPlayers: 2 };

  constructor(players, opts = {}) {
    this.rng = opts.rng || Math.random;
    this.players = players.slice(0, 2).map((p, k) => ({ id: p.id, name: p.name, side: k, total: 0 }));
    this.log = [];
    this.roundNo = 0;
    this.starter = Math.floor(this.rng() * 2);
    this.newRound();
  }

  addLog(m) { this.log.push(m); if (this.log.length > 60) this.log.shift(); }
  find(id) {
    const p = this.players.find((x) => x.id === id);
    if (!p) throw new Error('Bạn không ở trong ván này.');
    return p;
  }
  get cur() { return this.players[this.turn]; }

  newRound() {
    this.roundNo++;
    this.phase = 'play';
    this.cells = initialCells();
    this.players.forEach((p) => { p.score = 0; p.dan = 0; p.quan = 0; p.moves = 0; });
    this.turn = this.starter;
    this.starter = 1 - this.starter;
    this.lastMove = null;
    this.moveId = 0;
    this.result = null;
    this.dealId = (this.dealId || 0) + 1;
    this.addLog(`— Ván ${this.roundNo} — ${this.cur.name} đi trước.`);
    this.checkRefill();
  }

  legalMoves(side) {
    const out = [];
    sideCells(side).forEach((i) => { if (this.cells[i].dan > 0) out.push({ from: i, dir: 1 }, { from: i, dir: -1 }); });
    return out;
  }

  action(playerId, a) {
    const p = this.find(playerId);
    if (a && a.type === 'next') {
      if (this.phase !== 'ended') throw new Error('Ván chưa kết thúc.');
      this.newRound();
      return;
    }
    if (this.phase !== 'play') throw new Error('Ván đã kết thúc.');
    if (p !== this.cur) throw new Error('Chưa tới lượt bạn.');
    if (!a || a.type !== 'move') throw new Error('Thao tác không hợp lệ.');
    const from = Number(a.from);
    const dir = Number(a.dir) === -1 ? -1 : 1;
    if (!owns(p.side, from)) throw new Error('Chỉ được bốc ô dân bên phía mình.');
    if (!this.cells[from].dan) throw new Error('Ô này trống.');
    const r = simulate(this.cells, from, dir);
    this.cells = r.cells;
    let quanGot = 0;
    let danGot = 0;
    r.trace.forEach((e) => { if (e.t === 'cap') { danGot += e.dan; if (e.quan) quanGot++; } });
    p.score += r.gain; p.dan += danGot; p.quan += quanGot; p.moves++;
    this.lastMove = { by: p.id, from, dir, trace: r.trace, gain: r.gain, quan: quanGot, id: ++this.moveId, refill: null };
    const capN = r.trace.filter((e) => e.t === 'cap').length;
    this.addLog(r.gain ? `${p.name} ăn ${capN > 1 ? `${capN} ô liền — ` : ''}${r.gain} điểm${quanGot ? ` (có ${quanGot} quan!)` : ''}.` : `${p.name} rải xong, ${r.trace[r.trace.length - 1].why === 'quan' ? 'gặp ô quan' : 'gặp hai ô trống'} — mất lượt.`);
    if (this.isOver()) return this.finish();
    if (this.moveId >= MAX_MOVES) { this.addLog(`Đã đi ${MAX_MOVES} nước mà chưa hết quan — dừng ván, thu quân tính điểm.`); return this.finish(); }
    this.turn = 1 - this.turn;
    this.checkRefill();
  }

  /** Hết quan: cả hai ô quan đã bị ăn sạch. */
  isOver() { return QUAN_CELLS.every((i) => isEmpty(this.cells[i])); }

  /** Tới lượt mà cả 5 ô đều trống: rải lại 5 sỏi lấy từ phần đã ăn; không đủ thì kết thúc ván. */
  checkRefill() {
    const p = this.cur;
    if (this.legalMoves(p.side).length) return;
    if (p.score < START_DAN) {
      this.addLog(`${p.name} hết dân mà chưa ăn đủ 5 sỏi để rải lại — kết thúc ván.`);
      if (this.lastMove) this.lastMove.refill = { side: p.side, by: p.id, ended: true };
      return this.finish();
    }
    p.score -= START_DAN;
    p.dan = Math.max(0, p.dan - START_DAN);
    this.addLog(`${p.name} hết dân, lấy 5 sỏi đã ăn rải lại.`);
    sideCells(p.side).forEach((i) => { this.cells[i].dan = 1; });
    if (this.lastMove) this.lastMove.refill = { side: p.side, by: p.id };
    else this.lastMove = { by: null, trace: [], id: ++this.moveId, refill: { side: p.side, by: p.id } };
  }

  finish() {
    // Thu quân: sỏi còn trên phần bàn của ai thì người đó lấy
    this.players.forEach((p) => {
      let got = 0;
      sideCells(p.side).forEach((i) => { got += this.cells[i].dan; this.cells[i].dan = 0; });
      p.score += got;
      p.collected = got;
    });
    // Ô quan còn sỏi lẻ (hiếm, khi kết thúc vì không đủ sỏi rải) chia đôi cho công bằng
    QUAN_CELLS.forEach((i) => {
      const v = value(this.cells[i]);
      if (v) { this.players[0].score += Math.ceil(v / 2); this.players[1].score += Math.floor(v / 2); this.cells[i] = { dan: 0, quan: false }; }
    });
    this.phase = 'ended';
    const [a, b] = this.players;
    const half = (a.score + b.score) / 2;
    this.players.forEach((p) => { p.delta = Math.round(p.score - half); p.total += p.delta; });
    const win = a.score === b.score ? null : a.score > b.score ? a : b;
    this.winner = win ? win.id : null;
    this.addLog(win ? `🏆 ${win.name} thắng ${Math.max(a.score, b.score)} – ${Math.min(a.score, b.score)}!` : `🤝 Hoà ${a.score} – ${b.score}!`);
    this.result = {
      winner: this.winner,
      ranking: this.players.slice().sort((x, y) => y.score - x.score).map((p, k) => ({
        id: p.id, name: p.name, place: win ? k + 1 : 1, score: p.score, dan: p.dan, quan: p.quan, collected: p.collected,
        delta: p.delta, total: p.total,
      })),
    };
  }

  getState(playerId) {
    const me = this.players.find((p) => p.id === playerId);
    const myTurn = me && this.phase === 'play' && this.cur === me;
    return {
      game: 'oanquan',
      phase: this.phase,
      roundNo: this.roundNo,
      dealId: this.dealId,
      turn: this.phase === 'play' ? this.cur.id : null,
      cells: this.cells.map((c) => ({ dan: c.dan, quan: c.quan })),
      players: this.players.map((p) => ({ id: p.id, name: p.name, side: p.side, score: p.score, dan: p.dan, quan: p.quan, total: p.total })),
      mySide: me ? me.side : 0,
      // nước đi hợp lệ kèm số điểm ăn được ngay (cho nút 💡 Gợi ý)
      moves: myTurn ? this.legalMoves(me.side).map((m) => ({ ...m, gain: simulate(this.cells, m.from, m.dir).gain })) : [],
      lastMove: this.lastMove,
      winner: this.winner || null,
      result: this.result,
      log: this.log.slice(-30),
    };
  }

  playerLeft() {}
}

module.exports = { OAnQuan, simulate, initialCells, value, owns, sideCells, QUAN, QUAN_CELLS };
