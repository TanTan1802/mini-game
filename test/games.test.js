'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { TienLen, classify, canBeat, checkInstantWin } = require('../server/games/tienlen');
const { Poker, bestHand, compareScore } = require('../server/games/poker');
const { CaNgua } = require('../server/games/cangua');
const { TyPhu } = require('../server/games/typhu');
const { autoAction } = require('../server/rooms');

const mkPlayers = (n) => Array.from({ length: n }, (_, i) => ({ id: 'p' + i, name: 'Người ' + (i + 1) }));
function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
}

// ---------------- Tiến Lên ----------------
test('Tiến lên: phân loại bộ bài', () => {
  assert.equal(classify(['3S']).type, 'single');
  assert.equal(classify(['5S', '5H']).type, 'pair');
  assert.equal(classify(['5S', '6H']), null);
  assert.equal(classify(['9S', '9H', '9D']).type, 'triple');
  assert.equal(classify(['9S', '9H', '9D', '9C']).type, 'quad');
  assert.equal(classify(['3S', '4H', '5D']).type, 'straight');
  assert.equal(classify(['QS', 'KH', 'AD']).type, 'straight');
  assert.equal(classify(['KS', 'AH', '2D']), null, 'sảnh không được có heo');
  assert.equal(classify(['3S', '3H', '4D', '4C', '5S', '5H']).type, 'dstraight');
  assert.equal(classify(['3S', '3H', '4D', '4C', '6S', '6H']), null);
});

test('Tiến lên: so bài và chặt heo', () => {
  const c = classify;
  assert.ok(canBeat(c(['4S']), c(['3H'])));
  assert.ok(!canBeat(c(['3S']), c(['3H'])), '3♠ < 3♥');
  assert.ok(canBeat(c(['3H']), c(['3S'])));
  assert.ok(canBeat(c(['2S']), c(['AH'])));
  assert.ok(!canBeat(c(['4S', '5S', '6S']), c(['4H', '5H', '6H'])));
  assert.ok(!canBeat(c(['4S', '5S', '6S', '7S']), c(['4H', '5H', '6H'])), 'khác số lá');
  assert.equal(canBeat(c(['3S', '3H', '4D', '4C', '5S', '5H']), c(['2H'])), 'chat');
  assert.ok(!canBeat(c(['3S', '3H', '4D', '4C', '5S', '5H']), c(['2H', '2D'])), '3 đôi thông không chặt đôi heo');
  assert.equal(canBeat(c(['7S', '7H', '7D', '7C']), c(['2H', '2D'])), 'chat');
  assert.equal(canBeat(c(['7S', '7H', '7D', '7C']), c(['3S', '3H', '4D', '4C', '5S', '5H'])), 'chat');
  assert.equal(canBeat(c(['3S', '3H', '4D', '4C', '5S', '5H', '6S', '6H']), c(['7S', '7H', '7D', '7C'])), 'chat');
  assert.ok(!canBeat(c(['7S', '7H', '7D', '7C']), c(['AS'])), 'tứ quý không chặt rác thường');
});

test('Tiến lên: tới trắng', () => {
  assert.equal(checkInstantWin(['2S', '2C', '2D', '2H', '3S', '4S', '5S', '6S', '7S', '8S', '9S', '10S', 'JS']), 'Tứ quý heo');
  assert.equal(checkInstantWin(['3S', '4S', '5S', '6S', '7S', '8S', '9S', '10S', 'JS', 'QS', 'KS', 'AS', '2H']), 'Sảnh rồng (3 → A)');
  assert.equal(checkInstantWin(['3S', '3H', '5S', '5H', '7S', '7H', '9S', '9H', 'JS', 'JH', 'KS', 'KH', '2H']), '6 đôi');
  assert.equal(checkInstantWin(['3S', '4H', '6S', '8H', '9S', 'JH', 'KS', '2H', '5D', '7D', '10D', '3H', 'AD']), null);
});

test('Tiến lên: lượt đầu phải có lá nhỏ nhất, bỏ lượt bị loại khỏi vòng', () => {
  const g = new TienLen(mkPlayers(4), { rng: seeded(7) });
  if (g.phase === 'ended') return; // tới trắng hiếm gặp
  const first = g.players[g.turn];
  assert.equal(g.requiredCard, '3S');
  const other = first.hand.find((c) => c !== '3S');
  assert.throws(() => g.action(first.id, { type: 'play', cards: [other] }), /lá nhỏ nhất/);
  assert.throws(() => g.action(first.id, { type: 'pass' }), /cầm vòng/);
  g.action(first.id, { type: 'play', cards: ['3S'] });
  const second = g.players[g.turn];
  g.action(second.id, { type: 'pass' });
  assert.ok(g.passed.has(second.id));
});

test('Tiến lên: chơi ngẫu nhiên 300 ván không lỗi, điểm tổng = 0', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const n = 2 + (seed % 3);
    const g = new TienLen(mkPlayers(n), { rng: seeded(seed) });
    const rnd = seeded(seed * 31);
    for (let round = 0; round < 3; round++) {
      let guard = 0;
      while (g.phase === 'playing') {
        assert.ok(guard++ < 500, 'ván quá dài');
        const p = g.players[g.turn];
        const hint = g.hint(p.id);
        if (g.lastPlay && (!hint || rnd() < 0.3)) g.action(p.id, { type: 'pass' });
        else {
          assert.ok(hint, 'người cầm vòng phải luôn có bài đánh');
          g.action(p.id, { type: 'play', cards: hint });
        }
      }
      assert.equal(g.players.reduce((s, p) => s + p.score, 0), 0);
      g.action('p0', { type: 'next' });
    }
  }
});

// ---------------- Poker ----------------
test('Poker: xếp hạng bài', () => {
  const h = (cards) => bestHand(cards);
  assert.equal(h(['AS', 'KS', 'QS', 'JS', '10S', '2H', '3D']).name, 'Sảnh chúa (Royal Flush)');
  assert.equal(h(['AS', '2D', '3C', '4H', '5S', 'KD', 'KC']).name, 'Sảnh');
  assert.equal(h(['AS', 'AD', 'AC', '4H', '4S', 'KD', 'KC']).name, 'Cù lũ');
  assert.equal(h(['2S', '7S', '9S', 'JS', 'KS', 'KD', 'KC']).name, 'Thùng');
  assert.ok(compareScore(h(['AS', 'AD', 'KC', '4H', '7S', '9D', '2C']).score, h(['AH', 'AC', 'QC', '4D', '7C', '9H', '2D']).score) > 0, 'kicker K > Q');
  assert.ok(compareScore(h(['6S', '2D', '3C', '4H', '5S', 'KD', 'QC']).score, h(['AS', '2D', '3C', '4H', '5S', 'KD', 'QC']).score) > 0, 'sảnh 6 > sảnh A-5');
});

function chipsTotal(g) { return g.players.reduce((s, p) => s + p.chips, 0) + g.pot(); }

test('Poker: chơi ngẫu nhiên 400 ván, tổng chip luôn bảo toàn', () => {
  for (let seed = 1; seed <= 400; seed++) {
    const n = 2 + (seed % 7);
    const g = new Poker(mkPlayers(n), { rng: seeded(seed) });
    const rnd = seeded(seed * 17);
    let expected = n * 1000;
    for (let hand = 0; hand < 6; hand++) {
      let guard = 0;
      while (g.phase === 'betting') {
        assert.ok(guard++ < 300);
        const pid = g.players[g.turn].id;
        const o = g.getState(pid).options;
        const r = rnd();
        let a;
        if (r < 0.1) a = { type: 'fold' };
        else if (r < 0.2) a = { type: 'allin' };
        else if (r < 0.4 && o.canRaise) a = { type: 'raise', amount: o.minRaiseTo + Math.floor(rnd() * 50) };
        else a = o.canCheck ? { type: 'check' } : { type: 'call' };
        try { g.action(pid, a); } catch (e) { g.action(pid, o.canCheck ? { type: 'check' } : { type: 'call' }); }
        assert.equal(chipsTotal(g), expected);
      }
      assert.equal(g.players.reduce((s, p) => s + p.chips, 0), expected);
      g.players.forEach((p) => { if (p.chips === 0 && rnd() < 0.5) { g.action(p.id, { type: 'rebuy' }); expected += 1000; } });
      g.action('p0', { type: 'next' });
      if (g.phase === 'waiting') break;
    }
  }
});

test('Poker: side pot chia đúng', () => {
  const g = new Poker(mkPlayers(3), { rng: seeded(3) });
  // Gán chip khác nhau rồi chia lại
  g.players[0].chips = 100; g.players[1].chips = 300; g.players[2].chips = 300;
  g.handNo = 0; g.dealer = -1;
  g.startHand();
  while (g.phase === 'betting') {
    const pid = g.players[g.turn].id;
    g.action(pid, { type: 'allin' });
  }
  assert.equal(g.players.reduce((s, p) => s + p.chips, 0), 700);
  assert.ok(g.result.pots.length >= 1);
});

// ---------------- Cá ngựa ----------------
test('Cá ngựa: ra quân cần 1 hoặc 6, không nhảy qua ngựa', () => {
  const g = new CaNgua(mkPlayers(2));
  const [a, b] = g.players;
  assert.equal(g.moveFor(a, 0, 3), null);
  assert.ok(g.moveFor(a, 0, 6));
  assert.ok(g.moveFor(a, 0, 1));
  a.horses[0] = 5;
  b.horses[0] = (5 + 2 + 30) % 60; // b màu 2: abs = 30 + rel
  // đặt b đúng ô tuyệt đối 7 => rel = 7 - 30 + 60 = 37
  b.horses[0] = 37;
  assert.equal(g.moveFor(a, 0, 4), null, 'bị cản bởi ngựa ở ô 7');
  const kick = g.moveFor(a, 0, 2);
  assert.ok(kick && kick.kick, 'đá ngựa khi đứng đúng ô');
  a.horses[1] = 59;
  assert.ok(g.moveFor(a, 1, 4));
  a.horses[2] = 102;
  assert.equal(g.moveFor(a, 1, 4), null, 'không nhảy qua ngựa trong chuồng');
  assert.ok(g.moveFor(a, 2, 3));
  assert.equal(g.moveFor(a, 2, 4), null, 'phải đổ đúng bậc kế tiếp');
});

test('Cá ngựa: chơi ngẫu nhiên tới khi có người thắng', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const n = 2 + (seed % 3);
    const g = new CaNgua(mkPlayers(n), { rng: seeded(seed) });
    const rnd = seeded(seed + 99);
    let guard = 0;
    while (g.phase !== 'ended' && guard++ < 20000) {
      const pid = g.players[g.turn].id;
      if (g.phase === 'roll') g.action(pid, { type: 'roll' });
      else {
        const mv = g.getState(pid).movable;
        g.action(pid, { type: 'move', horse: mv[Math.floor(rnd() * mv.length)].h });
      }
      // không bao giờ 2 ngựa chung 1 ô
      const occ = new Set();
      g.players.forEach((p) => p.horses.forEach((r) => {
        if (r >= 0 && r < 60) {
          const abs = (p.color * 15 + r) % 60;
          assert.ok(!occ.has(abs), 'hai ngựa trùng ô');
          occ.add(abs);
        }
      }));
    }
    assert.equal(g.phase, 'ended', 'ván phải kết thúc (seed ' + seed + ')');
  }
});

// ---------------- Cờ Tỷ Phú ----------------
test('Tỷ phú: chơi ngẫu nhiên, tiền + tài sản hợp lệ, không kẹt', () => {
  for (let seed = 1; seed <= 80; seed++) {
    const n = 2 + (seed % 5);
    const g = new TyPhu(mkPlayers(n), { rng: seeded(seed) });
    const rnd = seeded(seed * 7);
    let guard = 0;
    while (g.phase !== 'ended' && guard++ < 4000) {
      const p = g.cur();
      // thỉnh thoảng xây nhà / cầm cố
      const s = g.getState(p.id);
      s.board.forEach((sq, i) => {
        if (sq.owner === p.id && rnd() < 0.3) { try { g.action(p.id, { type: 'build', pos: i }); } catch (e) { /* */ } }
      });
      // người đang nợ: bán nhà, cầm cố, hoặc phá sản
      for (const q of g.players) {
        if (q.bankrupt || q.money >= 0) continue;
        const own = g.getState(q.id).board.map((sq, i) => ({ sq, i })).filter((x) => x.sq.owner === q.id);
        for (const x of own) { while (q.money < 0 && g.owned[x.i] && g.owned[x.i].houses) { try { g.action(q.id, { type: 'sell_house', pos: x.i }); } catch (e) { break; } } }
        for (const x of own) { if (q.money < 0) { try { g.action(q.id, { type: 'mortgage', pos: x.i }); } catch (e) { /* */ } } }
        if (q.money < 0 && !q.bankrupt) g.action(q.id, { type: 'bankrupt' });
        if (g.phase === 'ended') break;
        assert.ok(!g.cur().bankrupt, 'lượt hiện tại không được là người phá sản');
      }
      if (g.phase === 'ended') break;
      const a = autoAction(g, g.cur().id);
      if (a && a.type === 'skip_buy' && rnd() < 0.8 && g.cur().money >= g.getState(g.cur().id).board[g.cur().pos].price) a.type = 'buy';
      if (a) g.action(g.cur().id, a);
      g.players.forEach((q) => assert.ok(!q.bankrupt || q.money === 0));
    }
    if (g.phase !== 'ended') g.action('p0', { type: 'end_game', _host: true });
    assert.equal(g.phase, 'ended');
    assert.ok(g.ranking && g.ranking.length === n);
  }
});

test('Tỷ phú: xây nhà phải đủ nhóm và xây đều', () => {
  const g = new TyPhu(mkPlayers(2));
  const p = g.players[0];
  g.owned[1] = { owner: p.id, houses: 0, mortgaged: false };
  assert.throws(() => g.action(p.id, { type: 'build', pos: 1 }), /đủ nhóm/);
  g.owned[3] = { owner: p.id, houses: 0, mortgaged: false };
  g.action(p.id, { type: 'build', pos: 1 });
  assert.throws(() => g.action(p.id, { type: 'build', pos: 1 }), /xây đều/);
  g.action(p.id, { type: 'build', pos: 3 });
  assert.equal(g.rentFor(1, 0), Math.ceil(60 * 0.06) * 5);
});

test('Tỷ phú: state.buildable chỉ liệt kê ô xây được ngay, chỉ cho người đang tới lượt', () => {
  const g = new TyPhu(mkPlayers(2));
  const p = g.players[0];
  assert.deepEqual(g.getState(p.id).buildable, []);
  g.owned[1] = { owner: p.id, houses: 0, mortgaged: false };
  g.owned[3] = { owner: p.id, houses: 0, mortgaged: false };
  assert.deepEqual(g.getState(p.id).buildable, [1, 3]);
  assert.deepEqual(g.getState('p1').buildable, [], 'người không tới lượt không thấy');
  g.action(p.id, { type: 'build', pos: 1 });
  assert.deepEqual(g.getState(p.id).buildable, [3], 'xây đều: chỉ còn ô ít nhà hơn');
  p.money = 0;
  assert.deepEqual(g.getState(p.id).buildable, [], 'hết tiền thì không xây được');
});

// ---------------- Tiến Lên: tính điểm ----------------
function tlSetup(hands, turn = 0) {
  const g = new TienLen(mkPlayers(hands.length), { rng: seeded(99) });
  g.phase = 'playing';
  g.requiredCard = null;
  g.lastPlay = null;
  g.passed = new Set();
  g.players.forEach((p, i) => { p.hand = hands[i]; p.finished = false; p.place = 0; p.score = 0; p.delta = 0; p.items = []; p.burned = false; });
  g.nextPlace = 1; g.lastFree = hands.length; g.turn = turn;
  return g;
}

test('Tiến lên: chặt heo đỏ bằng 3 đôi thông → người bị chặt đền 3 điểm ngay', () => {
  const g = tlSetup([['2H', '9S', 'KD'], ['4S', '4H', '5S', '5H', '6S', '6H', 'JD'], ['3S', 'QD'], ['3C', 'QH']]);
  g.action('p0', { type: 'play', cards: ['2H'] });
  g.action('p1', { type: 'play', cards: ['4S', '4H', '5S', '5H', '6S', '6H'] });
  assert.equal(g.players[0].score, -3);
  assert.equal(g.players[1].score, 3);
});

test('Tiến lên: chặt chồng → người bị chặt sau cùng đền cả phần trước', () => {
  const g = tlSetup([['2S', '9S', 'KD'], ['4S', '4H', '5S', '5H', '6S', '6H', 'JD'], ['8S', '8C', '8D', '8H', 'QD'], ['3C', 'QH']]);
  g.action('p0', { type: 'play', cards: ['2S'] }); // heo đen
  g.action('p1', { type: 'play', cards: ['4S', '4H', '5S', '5H', '6S', '6H'] }); // p0 đền 2
  g.action('p2', { type: 'play', cards: ['8S', '8C', '8D', '8H'] }); // p1 đền 3 (đôi thông) + 2 (heo) = 5
  assert.deepEqual(g.players.map((p) => p.score), [-2, 2 - 5, 5, 0]);
});

test('Tiến lên: về đích được cộng điểm ngay, bét bị thối heo + tứ quý cho người Nhất', () => {
  const g = tlSetup([['AS'], ['3S'], ['5S'], ['2D', '7S', '7C', '7D', '7H', '9S']]);
  g.action('p0', { type: 'play', cards: ['AS'] });
  assert.equal(g.players[0].score, 3, 'về Nhất được +3 ngay, không chờ hết ván');
  assert.equal(g.phase, 'playing');
  g.action('p1', { type: 'pass' });
  g.action('p2', { type: 'pass' });
  g.action('p3', { type: 'pass' }); // hết vòng → p1 đánh tự do
  g.action('p1', { type: 'play', cards: ['3S'] }); // về nhì
  g.action('p2', { type: 'play', cards: ['5S'] }); // về ba → p3 bét
  assert.equal(g.phase, 'ended');
  const [nhat, nhi, ba, bet] = g.players;
  assert.deepEqual([nhi.score, ba.score], [1, -1]);
  // bét: −3 (hạng) − 3 (heo ♦) − 4 (tứ quý 7); nhất: +3 + 7
  assert.equal(bet.score, -3 - 3 - 4);
  assert.equal(nhat.score, 3 + 7);
  assert.ok(g.result.ranking.find((r) => r.id === 'p3').items.some((it) => /Thối heo/.test(it.label)));
});

test('Tiến lên: chưa đánh lá nào khi có người về Nhất → cháy bài, phạt gấp đôi', () => {
  const full = (k) => ['3S', '4S', '5S', '6S', '7S', '8S', '9S', '10S', 'JS', 'QS', 'KS', 'AS', '2S'].map((c) => c.replace('S', k));
  const g = tlSetup([['KH'], full('C'), ['3D', '5D'], ['4H', '6H']]);
  g.action('p0', { type: 'play', cards: ['KH'] });
  const chay = g.players[1];
  assert.ok(chay.burned && chay.finished);
  assert.equal(chay.place, 4, 'người cháy xếp bét');
  assert.equal(chay.score, -3 - 3, 'bét −3 và phạt cháy thêm −3');
  assert.equal(g.players[0].score, 3 + 3);
});

test('Tiến lên: điểm cả bàn luôn bằng 0 qua 300 ván chơi bằng máy', () => {
  const Bots = require('../server/bots');
  for (let k = 0; k < 300; k++) {
    const g = new TienLen(mkPlayers(2 + (k % 3)), { rng: seeded(k + 1) });
    let guard = 0;
    while (g.phase === 'playing' && guard++ < 500) {
      const id = g.players[g.turn].id;
      g.action(id, Bots.decide('tienlen', g, id, ['easy', 'medium', 'hard'][k % 3]));
    }
    assert.equal(g.players.reduce((t, p) => t + p.score, 0), 0, 'ván ' + k);
    assert.equal(g.phase, 'ended');
  }
});

// ---------------- Poker: tính điểm ----------------
test('Poker: thắng bằng tứ quý được mỗi người thưởng 2 mù lớn; các khoản cộng lại = lãi/lỗ ván', () => {
  const g = new Poker(mkPlayers(3), { rng: seeded(5) });
  g.players[0].hole = ['AS', 'AH'];
  g.players[1].hole = ['KS', 'QH'];
  g.players[2].hole = ['3C', '4D'];
  // bài chung lần lượt: AD AC 7S | 8H | 2C (deck.pop lấy từ cuối)
  g.deck = ['5S', '6S', '2C', '8H', '7S', 'AC', 'AD'];
  let guard = 0;
  while (g.phase === 'betting' && guard++ < 50) {
    const p = g.players[g.turn];
    const o = g.getState(p.id).options;
    g.action(p.id, o.canCheck ? { type: 'check' } : { type: 'call' });
  }
  assert.equal(g.phase, 'handover');
  assert.equal(g.result.bonus.length, 1);
  assert.equal(g.result.bonus[0].each, 40);
  const r = Object.fromEntries(g.result.ranking.map((x) => [x.id, x]));
  for (const x of g.result.ranking) {
    assert.equal(x.items.reduce((t, it) => t + it.pts, 0), x.delta, `${x.name}: các khoản phải cộng đúng bằng lãi/lỗ`);
  }
  assert.ok(r.p0.items.some((it) => /Thưởng Tứ quý/.test(it.label)));
  assert.equal(r.p0.delta + r.p1.delta + r.p2.delta, 0, 'tổng cả bàn bằng 0');
  assert.equal(r.p0.wins, 1);
  assert.equal(r.p0.net, r.p0.delta, 'ván đầu: lãi/lỗ tổng = lãi/lỗ ván');
});

// ---------------- Cá ngựa: tính điểm ----------------
test('Cá ngựa: đá ngựa đã đi quá nửa đường → người bị đá đền 2 điểm', () => {
  const g = new CaNgua(mkPlayers(2));
  const [a, b] = g.players;
  a.horses[0] = 5;
  b.horses[0] = 37; // màu Vàng: ô tuyệt đối 7, đã đi 37/59 ô
  g.doMove(a, g.moveFor(a, 0, 2), false);
  assert.equal(b.horses[0], -1);
  assert.deepEqual([a.score, b.score], [2, -2]);
});

test('Cá ngựa: về đích → mỗi người thua đền 1 + số ngựa chưa lên chuồng, thua trắng ×2', () => {
  const g = new CaNgua(mkPlayers(3));
  const [a, b, c] = g.players;
  a.horses = [104, 105, 106, 102];
  b.horses = [101, -1, -1, 20]; // 1 ngựa trên chuồng → đền 1 + 3 = 4
  c.horses = [-1, 10, -1, -1]; // thua trắng → đền (1 + 4) × 2 = 10
  g.doMove(a, g.moveFor(a, 3, 3), false);
  assert.equal(g.phase, 'ended');
  assert.deepEqual([a.score, b.score, c.score], [14, -4, -10]);
  assert.equal(g.result.ranking[0].id, 'p0');
  g.action('p0', { type: 'next' });
  assert.equal(g.phase, 'roll');
  assert.equal(g.roundNo, 2);
  assert.equal(a.score, 14, 'điểm cộng dồn qua ván mới');
  assert.ok(g.players.every((p) => p.horses.every((r) => r === -1)));
});

test('Cá ngựa: 40 ván máy chơi liên tiếp, tổng điểm luôn bằng 0', () => {
  const Bots = require('../server/bots');
  for (let k = 0; k < 40; k++) {
    const g = new CaNgua(mkPlayers(2 + (k % 3)), { rng: seeded(k + 3) });
    for (let round = 0; round < 2; round++) {
      let guard = 0;
      while (g.phase !== 'ended' && guard++ < 20000) {
        const id = g.players[g.turn].id;
        g.action(id, Bots.decide('cangua', g, id, 'medium'));
      }
      assert.equal(g.players.reduce((t, p) => t + p.score, 0), 0);
      g.action('p0', { type: 'next' });
    }
  }
});

test('Phòng: snapshot/restore giữ nguyên ván đang chơi của mọi game', () => {
  const { RoomManager, GAMES } = require('../server/rooms');
  const stubIO = () => ({ on() {}, to: () => ({ emit() {} }), sockets: { sockets: new Map() } });
  for (const gameId of Object.keys(GAMES)) {
    const ids = ['a', 'b', 'c'];
    const m1 = new RoomManager(stubIO());
    const game = new GAMES[gameId](ids.map((id) => ({ id, name: id.toUpperCase() })));
    const room = { code: 'TEST', hostId: 'a', gameId, players: ids.map((id) => ({ id, name: id, connected: true, left: false, avatar: {}, bot: id === 'c' ? 'easy' : null })), game, gamePlayers: ids, chat: [], botTimer: setTimeout(() => {}, 0) };
    m1.rooms.set('TEST', room);
    const step = (g) => { for (const id of ids) { const a = autoAction(g, id); if (a) { try { g.action(id, a); return true; } catch (e) { /* lượt người khác */ } } } if (g.tick) g.tick(); return false; };
    for (let i = 0; i < 25; i++) step(game);
    const snap = m1.snapshot('TEST');
    const m2 = new RoomManager(stubIO());
    const r2 = m2.restore(snap);
    assert.ok(r2, gameId + ': khôi phục được');
    assert.strictEqual(m2.playerRoom.get('b'), 'TEST');
    for (const id of ids) assert.deepStrictEqual(r2.game.getState(id), game.getState(id), gameId + ': trạng thái giống hệt');
    for (let i = 0; i < 25; i++) step(r2.game); // chơi tiếp được, không lỗi
    assert.strictEqual(m2.restore('{hỏng'), null);
  }
});

test('Tiến lên: tap — lá dùng được và bộ chọn nhanh đều đánh hợp lệ', () => {
  const { TienLen, classify, canBeat } = require('../server/games/tienlen');
  for (let n = 0; n < 40; n++) {
    const g = new TienLen([{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }, { id: 'c', name: 'C' }]);
    for (let step = 0; step < 30 && g.phase === 'playing'; step++) {
      const cur = g.players[g.turn];
      const st = g.getState(cur.id);
      assert.ok(st.tap, 'người tới lượt có tap');
      for (const other of g.players) if (other.id !== cur.id) assert.strictEqual(g.getState(other.id).tap, null);
      for (const c of st.tap.playable) {
        const pick = st.tap.picks[c];
        assert.ok(pick && pick.includes(c), 'bộ chọn nhanh chứa lá ' + c);
        const combo = classify(pick);
        assert.ok(combo && canBeat(combo, g.lastPlay && g.lastPlay.combo), 'bộ chọn nhanh hợp lệ');
        if (st.requiredCard) assert.ok(pick.includes(st.requiredCard));
      }
      // Đánh thử một bộ chọn nhanh (hoặc bỏ lượt)
      const c0 = st.tap.playable[Math.floor(Math.random() * Math.max(1, st.tap.playable.length))];
      try {
        if (c0) g.action(cur.id, { type: 'play', cards: st.tap.picks[c0] });
        else g.action(cur.id, { type: 'pass' });
      } catch (e) { assert.fail('Bộ chọn nhanh bị từ chối: ' + e.message); }
    }
  }
});

test('Bầu cua: trả thưởng theo số mặt, nhà cái xoay vòng, tổng điểm luôn bằng 0', () => {
  const { BauCua } = require('../server/games/baucua');
  const seq = [0, 0, 5 / 6 + 0.01]; // bầu, bầu, nai
  let k = 0;
  const g = new BauCua([{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }, { id: 'c', name: 'C' }], { rng: () => 0 });
  assert.strictEqual(g.getState('a').dealer, 'a');
  assert.throws(() => g.action('a', { type: 'bet', sym: 'cua', amount: 1 }), /Nhà cái/);
  g.action('b', { type: 'bet', sym: 'bau', amount: 2 });
  g.action('b', { type: 'bet', sym: 'ga', amount: 5 });
  assert.throws(() => g.action('b', { type: 'bet', sym: 'ga', amount: 5 }), /tối đa/);
  assert.throws(() => g.action('b', { type: 'bet', sym: 'rong', amount: 1 }), /không hợp lệ/);
  g.action('b', { type: 'ready' });
  assert.strictEqual(g.phase, 'bet');
  g.rng = () => seq[k++];
  g.action('c', { type: 'ready', bets: { nai: 1 } });
  assert.strictEqual(g.phase, 'open');
  assert.strictEqual(g.getState('b').dice, null, 'kết quả úp kín');
  assert.throws(() => g.action('b', { type: 'open' }), /nhà cái/);
  g.action('a', { type: 'open' });
  const st = g.getState('b');
  assert.deepStrictEqual(st.dice, ['bau', 'bau', 'nai']);
  const pl = Object.fromEntries(st.players.map((p) => [p.id, p.score]));
  assert.deepStrictEqual(pl, { a: 0, b: -1, c: 1 }); // b: +4 bầu −5 gà; c: +1 nai
  g.action('c', { type: 'next' });
  assert.strictEqual(g.getState('a').dealer, 'b');
  assert.ok(g.getState('c').canRepeat);
  g.action('c', { type: 'repeat' });
  assert.deepStrictEqual(g.players[2].bets, { nai: 1 });

  // Máy chơi đủ 3 mức, nhiều ván: luôn hợp lệ, tổng bằng 0
  const Bots = require('../server/bots');
  const ids = ['p', 'q', 'r', 's'];
  const lv = ['easy', 'medium', 'hard', 'medium'];
  const h = new BauCua(ids.map((id) => ({ id, name: id })));
  for (let round = 0; round < 60; round++) {
    for (let i = 0; i < 20 && h.phase !== 'result'; i++) {
      for (const [n, id] of ids.entries()) { const a = Bots.decide('baucua', h, id, lv[n]); if (a) h.action(id, a); }
    }
    assert.strictEqual(h.phase, 'result');
    assert.strictEqual(h.players.reduce((x, p) => x + p.score, 0), 0);
    for (const p of h.players) assert.ok(Object.values(p.bets).reduce((x, v) => x + v, 0) <= 10);
    h.action('p', { type: 'next' });
  }
});

test('PWA: service worker lưu đủ mọi file trang cần, manifest hợp lệ', () => {
  const fs = require('fs');
  const path = require('path');
  const pub = path.join(__dirname, '..', 'public');
  const sw = fs.readFileSync(path.join(pub, 'sw.js'), 'utf8');
  const core = [...sw.match(/const CORE = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  for (const f of core) if (f !== './') assert.ok(fs.existsSync(path.join(pub, f)), 'thiếu ' + f);
  const html = fs.readFileSync(path.join(pub, 'index.html'), 'utf8');
  const refs = [...html.matchAll(/(?:src|href)="((?:js|css|icons)\/[^"]+)"/g)].map((m) => m[1]);
  for (const r of refs) assert.ok(core.includes(r), 'sw.js chưa lưu ' + r);
  const man = JSON.parse(fs.readFileSync(path.join(pub, 'manifest.webmanifest'), 'utf8'));
  assert.strictEqual(man.display, 'standalone');
  for (const ic of man.icons) assert.ok(fs.existsSync(path.join(pub, ic.src)), 'thiếu ' + ic.src);
});

test('Bảng xếp hạng: ghi đúng một lần mỗi ván cho cả 5 game, bỏ qua máy', () => {
  const fs = require('fs');
  const vm = require('vm');
  const path = require('path');
  const store = {};
  const win = {};
  const ctx = { window: win, localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } }, UI: { esc: (x) => x, money: String }, Avatar: { svg: () => '' } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'stats.js'), 'utf8'), ctx);
  const Stats = win.Stats;
  const { GAMES, autoAction } = require('../server/rooms');
  const ids = ['a', 'b', 'c'];
  const room = { code: 'ROOM', players: [{ id: 'a', name: 'Bố', avatar: { skin: 1 } }, { id: 'b', name: 'Mẹ' }, { id: 'c', name: 'Máy', bot: 'easy' }] };
  for (const gameId of Object.keys(GAMES)) {
    const g = new GAMES[gameId](ids.map((id) => ({ id, name: room.players.find((p) => p.id === id).name })));
    let recorded = 0;
    for (let i = 0; i < 4000 && !recorded; i++) {
      if (gameId === 'typhu' && i === 60) g.finishByWorth();
      if (Stats.record(g.getState('a'), room)) recorded++;
      assert.strictEqual(Stats.record(g.getState('a'), room), false, gameId + ': không ghi trùng');
      let moved = false;
      for (const id of ids) { const a = autoAction(g, id); if (a) { try { g.action(id, a); moved = true; break; } catch (e) { /* */ } } }
      if (!moved && g.tick && g.phase === 'call') { g.tick(); continue; }
      if (!moved && !recorded) { try { g.action('a', { type: 'next' }); } catch (e) { /* */ } }
    }
    assert.strictEqual(recorded, 1, gameId + ': ghi được ván');
    const rows = Stats.table(gameId);
    // Poker: người bỏ bài mà chưa mất đồng nào thì không tính ván đó
    if (gameId !== 'poker') assert.strictEqual(rows.map((r) => r.name).sort().join(), 'Bố,Mẹ', gameId + ': đủ người');
    assert.ok(rows.length >= 1 && rows.every((r) => r.name !== 'Máy' && r.played === 1), gameId + ': không xếp hạng máy');
  }
  const all = Stats.table('all');
  assert.ok(all.find((r) => r.name === 'Mẹ').played >= 4);
  assert.ok(Stats.html('all').includes('Bố'));
  Stats.clear();
  assert.strictEqual(Stats.table('all').length, 0);
});

test('Thống kê cá nhân: chuỗi thắng, game tủ, phong độ, khắc tinh', () => {
  const fs = require('fs');
  const vm = require('vm');
  const path = require('path');
  const store = {};
  const win = {};
  const ctx = { window: win, localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } }, UI: { esc: (x) => x, money: String }, Avatar: { svg: () => '' } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'stats.js'), 'utf8'), ctx);
  const Stats = win.Stats;
  const now = Date.now() - 1e6;
  const ev = {};
  // Bố: T T B T T T (chuỗi dài nhất 3, đang 3); Tiến Lên 4/4, Phỏm 1/2; Mẹ thắng ván Bố thua
  const seq = [['tienlen', 'Bố'], ['tienlen', 'Bố'], ['phom', 'Mẹ'], ['phom', 'Bố'], ['tienlen', 'Bố'], ['tienlen', 'Bố']];
  seq.forEach(([g, w], i) => {
    ev[`R|${g}|${i}|x`] = { t: now + i * 1000, g, r: [['Bố', w === 'Bố' ? 10 + i : -5, w === 'Bố' ? 1 : 0, 1], ['Mẹ', w === 'Mẹ' ? 7 : -3, w === 'Mẹ' ? 1 : 0, 1]] };
  });
  ev['lixi|2026-01-01|bố'] = { t: now, g: 'lixi', r: [['Bố', 50, 0, 1]] };
  assert.ok(Stats.merge({ v: 2, cleared: 0, events: ev, avatars: {} }) >= 6);
  const p = Stats.profile('  bố ');
  assert.strictEqual(p.played, 6);
  assert.strictEqual(p.wins, 5);
  assert.strictEqual(p.best, 3);
  assert.strictEqual(p.streak, 3);
  assert.strictEqual(p.tu, 'tienlen');
  assert.strictEqual(p.fav, 'tienlen');
  assert.strictEqual(p.recent.map((r) => (r.win ? 'T' : 'B')).join(''), 'TTBTTT');
  assert.strictEqual(p.top.pts, 15);
  assert.strictEqual(p.nemesis.name, 'Mẹ');
  assert.strictEqual(p.prey.n, 5);
  const m = Stats.profile('Mẹ');
  assert.strictEqual(m.streak, 0);
  assert.strictEqual(m.best, 1);
  assert.strictEqual(m.tu, null); // Phỏm 1/2: chưa đủ 3 ván để thành game tủ
  assert.strictEqual(Stats.profile('Ai đó'), null);
  const h = Stats.profileHTML('Bố', 'all');
  assert.ok(h.includes('Chuỗi thắng dài nhất') && h.includes('Khắc tinh') && !h.includes('undefined') && !h.includes('NaN'));
  assert.ok(Stats.profileHTML('Ai đó').includes('chưa có ván'));
  assert.ok(Stats.html('all', 'Bố').includes('📊 Của tôi'));
  assert.ok(!Stats.html('all', 'Ai đó').includes('📊 Của tôi'));
  Stats.clear();
  assert.strictEqual(Stats.profile('Bố'), null);
});

test('Nhân vật: mọi trang phục, phụ kiện, tư thế, đạo cụ đều vẽ được', () => {
  const fs = require('fs');
  const vm = require('vm');
  const path = require('path');
  const win = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'avatar.js'), 'utf8'), { window: win, document: {} });
  const A = win.Avatar;
  const { cleanAvatar } = require('../server/rooms');
  for (const k of A.KEYS) assert.ok(k in cleanAvatar({}), 'server giữ khoá ' + k);
  const seen = new Set();
  for (let outfit = 0; outfit < A.OPTIONS.outfit.count; outfit++) {
    for (let pose = 0; pose < A.OPTIONS.pose.count; pose++) {
      for (let prop = 0; prop < A.OPTIONS.prop.count; prop++) {
        const acc = (outfit + pose + prop) % A.OPTIONS.acc.count;
        const cfg = { outfit, pose, prop, acc };
        const full = A.svg(cfg, { full: true, size: 80 });
        assert.ok(full.startsWith('<svg') && !full.includes('NaN') && !full.includes('undefined'), JSON.stringify(cfg));
        seen.add(full);
        assert.ok(!A.svg(cfg, { size: 48 }).includes('undefined'));
      }
    }
  }
  assert.strictEqual(seen.size, A.OPTIONS.outfit.count * A.OPTIONS.pose.count * A.OPTIONS.prop.count, 'mỗi cấu hình một hình khác nhau');
});

test('Bảng xếp hạng: hai máy cùng chơi một ván gộp không trùng, máy khác góp thêm ván, xoá lan sang máy khác', () => {
  const fs = require('fs');
  const vm = require('vm');
  const path = require('path');
  const src = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'stats.js'), 'utf8');
  const device = (seed = {}) => {
    const store = { ...seed };
    const win = {};
    vm.runInNewContext(src, { window: win, localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } }, UI: { esc: (x) => x, money: String } });
    return { S: win.Stats, store };
  };
  const { BauCua } = require('../server/games/baucua');
  const players = [{ id: 'a', name: 'Bố' }, { id: 'b', name: 'Mẹ' }, { id: 'c', name: 'Máy', bot: 'easy' }];
  const play = (code, rounds) => {
    const g = new BauCua(players);
    const states = [];
    for (let r = 0; r < rounds; r++) {
      for (const p of g.players) if (!p.ready && g.phase === 'bet' && p !== g.dealerP) g.action(p.id, { type: 'ready', bets: { cua: 2 } });
      g.action(g.dealerP.id, { type: 'open' });
      states.push(g.getState('a'));
      g.action('a', { type: 'next' });
    }
    return { states, room: { code, players } };
  };
  const A = device();
  const B = device();
  const C = device();
  const shared = play('NHA1', 3); // Bố (máy A) và Mẹ (máy B) chơi chung 3 ván
  for (const st of shared.states) { A.S.record(st, shared.room); B.S.record(st, shared.room); }
  const solo = play('MAYC', 2); // máy C chơi riêng 2 ván
  for (const st of solo.states) C.S.record(st, solo.room);

  assert.strictEqual(B.S.merge(JSON.parse(JSON.stringify(A.S.exportData()))), 0, 'cùng ván → không thêm');
  assert.strictEqual(A.S.merge(JSON.parse(JSON.stringify(C.S.exportData()))), 2, 'máy C góp 2 ván');
  B.S.merge(JSON.parse(JSON.stringify(A.S.exportData())));
  const bo = B.S.table('baucua').find((r) => r.name === 'Bố');
  assert.strictEqual(bo.played, 5, 'B thấy đủ 5 ván của Bố');
  assert.strictEqual(B.S.table('all').length, 2);

  // Dữ liệu xấu không làm hỏng bảng
  assert.strictEqual(B.S.merge({ v: 2, events: { x: { t: 1, g: 'hack', r: [['A', 1, 1, 1]] }, y: { t: 'z', g: 'poker', r: 'no' } } }), 0);
  assert.strictEqual(B.S.merge(null), 0);

  // A xoá bảng → B gộp với A cũng xoá; chơi tiếp sau đó vẫn được ghi
  A.S.clear();
  assert.strictEqual(A.S.table('all').length, 0);
  assert.strictEqual(A.S.merge(JSON.parse(JSON.stringify(B.S.exportData()))), 0, 'ván cũ không hồi sinh');
  B.S.merge(JSON.parse(JSON.stringify(A.S.exportData())));
  assert.strictEqual(B.S.table('all').length, 0);
  const later = play('NHA2', 1);
  assert.ok(B.S.record(later.states[0], later.room));
  assert.strictEqual(B.S.table('baucua').length, 2);

  // Chuyển dữ liệu bảng cũ (bản trước) sang bản mới
  const old = device({ 'vct-stats-v1': JSON.stringify({ people: { 'bà': { name: 'Bà', last: 5, games: { tienlen: { played: 4, wins: 3, pts: 9 } } } } }) });
  const ba = old.S.table('tienlen')[0];
  assert.strictEqual(ba.name, 'Bà');
  assert.strictEqual(ba.played, 4);
  assert.strictEqual(ba.wins, 3);
});

test('Mùa lễ: nhận đúng dịp Tết / Trung thu, bộ đồ theo mùa hợp lệ, máy chơi mặc theo mùa', () => {
  const Season = require('../public/js/season');
  const d = (s) => new Date(s + 'T12:00:00+07:00');
  assert.strictEqual(Season.current(d('2027-02-06')), 'tet');
  assert.strictEqual(Season.current(d('2027-01-10')), 'tet');
  assert.strictEqual(Season.current(d('2027-02-25')), null);
  assert.strictEqual(Season.current(d('2027-09-15')), 'trungthu');
  assert.strictEqual(Season.current(d('2027-06-01')), null);
  const fs = require('fs');
  const vm = require('vm');
  const path = require('path');
  const win = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'avatar.js'), 'utf8'), { window: win, document: {} });
  const A = win.Avatar;
  for (const id of Object.keys(Season.SETS)) {
    for (let i = 0; i < 20; i++) {
      const o = Season.outfitFor(id);
      for (const [k, v] of Object.entries(o)) assert.ok(v >= 0 && v < A.OPTIONS[k].count, `${id}.${k}=${v}`);
    }
  }
});

test('Xì dách: tính điểm, bài đặc biệt, so bài', () => {
  const X = require('../server/games/xidach');
  assert.equal(X.points(['AS', 'KH']), 21);
  assert.equal(X.kind(['AS', 'KH']), 'xidach');
  assert.equal(X.kind(['AS', 'AH']), 'xiban');
  assert.equal(X.points(['AS', '9H']), 20); // A = 11
  assert.equal(X.points(['AS', '5H', '5D']), 20); // 3 lá: A = 10
  assert.equal(X.points(['AS', '9H', '5D']), 15); // 3 lá: A = 1 khi 10 làm quắc
  assert.equal(X.points(['AS', '2H', '3D', '4C']), 10); // 4 lá: A = 1
  assert.equal(X.kind(['2S', '3H', '2D', '4C', '5H']), 'ngulinh');
  assert.equal(X.kind(['KS', 'QH', '5D']), 'quac');
  assert.ok(X.compare(['AS', 'AH'], ['AD', 'KH']) > 0);
  assert.ok(X.compare(['2S', '3H', '2D', '4C', '5H'], ['10S', 'KH']) > 0);
  assert.ok(X.compare(['10S', '8H'], ['10D', '9H']) < 0);
  assert.equal(X.compare(['KS', 'QH', '5D'], ['KD', 'QC', '6H']), 0); // cùng quắc thì hoà
  assert.ok(X.compare(['KS', 'QH', '5D'], ['10D', '7C']) < 0);
  assert.ok(X.compare(['10S', '7H'], ['KD', 'QC', '6H']) > 0);
});

test('Xì dách: chưa đủ tuổi không được dằn, nhà cái chưa đủ 15 không được xét', () => {
  const { XiDach } = require('../server/games/xidach');
  const g = new XiDach(mkPlayers(2), { rng: () => 0 });
  const pl = g.players.find((p) => p !== g.dealerP);
  g.action(pl.id, { type: 'bet', amount: 2 });
  if (g.phase !== 'play') return; // trường hợp hiếm: chia trúng Xì Dách
  pl.hand = ['5S', '7H'];
  g.dealerP.hand = ['4S', '6H'];
  assert.throws(() => g.action(pl.id, { type: 'stand' }), /16/);
  assert.throws(() => g.action(g.dealerP.id, { type: 'draw' }), /nhà cái/);
  pl.hand = ['10S', '7H'];
  g.action(pl.id, { type: 'stand' });
  assert.equal(g.phase, 'dealer');
  assert.throws(() => g.action(g.dealerP.id, { type: 'checkAll' }), /15/);
  g.dealerP.hand = ['10C', '8D'];
  g.action(g.dealerP.id, { type: 'checkAll' });
  assert.equal(g.phase, 'result');
  assert.equal(pl.score, -2);
  assert.equal(g.dealerP.score, 2);
});

test('Xì dách: bài người khác úp kín tới khi lật; máy 3 mức chơi 600 ván không kẹt, tổng điểm = 0', () => {
  const { XiDach } = require('../server/games/xidach');
  const Bots = require('../server/bots');
  const levels = ['easy', 'medium', 'hard'];
  let g = new XiDach(mkPlayers(5));
  for (let round = 0; round < 600; round++) {
    let steps = 0;
    while (g.phase !== 'result') {
      assert.ok(steps++ < 80, 'ván bị kẹt');
      for (const p of g.players) {
        const st = g.getState(p.id);
        st.players.forEach((q) => { if (q.id !== p.id && !q.settled && !(q.dealer && st.phase === 'result') && st.phase !== 'result' && !q.dealer) assert.equal(q.hand, null); });
      }
      const p = g.players.find((q) => Bots.decide('xidach', g, q.id, levels[round % 3]));
      assert.ok(p, 'không ai đi được ở phase ' + g.phase);
      g.action(p.id, Bots.decide('xidach', g, p.id, levels[round % 3]));
    }
    assert.equal(g.players.reduce((a, p) => a + p.score, 0), 0);
    const d = g.dealer;
    g.action(g.players[0].id, { type: 'next' });
    assert.equal(g.dealer, (d + 1) % 5);
  }
});

test('Kết nối online: cấu hình TURN hợp lệ, link mời mang theo được, nhận ra NAT đối xứng', () => {
  const ICE = require('../public/js/ice');
  assert.equal(ICE.clean({ urls: 'http://x', username: 'a', credential: 'b' }), null);
  assert.equal(ICE.clean({ urls: 'turn:a.b:3478', username: '', credential: 'b' }), null);
  const t = ICE.clean({ urls: 'turn:a.example:3478, turns:a.example:5349?transport=tcp', username: 'nhà', credential: 'p@ss' });
  assert.deepEqual(t.urls, ['turn:a.example:3478', 'turns:a.example:5349?transport=tcp']);
  assert.equal(JSON.stringify(ICE.decode(ICE.encode(t))), JSON.stringify(t));
  assert.equal(ICE.decode('rác!!'), null);
  assert.ok(ICE.servers().length >= 2 && ICE.servers().every((s) => /^stun:/.test(s.urls)));
  const c = (x) => ICE.parse(x);
  const host = c('candidate:1 1 udp 2122260223 192.168.1.5 50000 typ host generation 0');
  assert.equal(host.type, 'host');
  const s1 = c('candidate:2 1 udp 1686052607 113.22.1.9 50000 typ srflx raddr 192.168.1.5 rport 50000');
  const s2 = c('candidate:3 1 udp 1686052607 113.22.1.9 61234 typ srflx raddr 192.168.1.5 rport 50000');
  assert.equal(s1.relPort, 50000);
  assert.equal(ICE.classify([host]).level, 'blocked');
  assert.equal(ICE.classify([host, s1]).level, 'open');
  assert.equal(ICE.classify([host, s1, s2]).level, 'symmetric');
  assert.equal(ICE.classify([host, s1, s2, c('candidate:4 1 udp 41885439 5.6.7.8 49152 typ relay raddr 113.22.1.9 rport 50000')]).level, 'relay');
});

test('Tết: năm can chi, khoảng ngày lì xì, số lì xì hợp lệ', () => {
  const S = require('../public/js/season');
  assert.equal(S.canChi(2026), 'Bính Ngọ');
  assert.equal(S.canChi(2027), 'Đinh Mùi');
  const at = (d) => S.tetInfo(new Date(d + 'T12:00:00+07:00'));
  assert.equal(at('2026-12-11').active, false);
  assert.equal(at('2026-12-29').active, true);
  assert.equal(at('2026-12-29').lixi, false); // còn hơn 1 tuần: chưa phát lì xì
  assert.equal(at('2027-01-31').lixi, true);
  assert.equal(at('2027-02-06').day, 0);
  assert.equal(S.tetDayName(0), 'mùng 1 Tết');
  assert.equal(at('2027-02-21').active, false);
  assert.equal(at('2027-02-21').recent, true); // vẫn xem lại được bảng Tết
  assert.equal(S.vnDay(Date.parse('2027-02-05T18:00:00Z')), '2027-02-06'); // 1 giờ sáng mùng 1 giờ Việt Nam
  for (let i = 0; i < 2000; i++) {
    const r = S.lixiRoll(Math.random, i % 3 === 0 ? 0 : 3);
    assert.ok(r.amt >= 1 && r.amt <= 176 && S.WISHES.includes(r.wish));
  }
  assert.equal(S.lixiRoll(() => 0, 0).amt, 2); // mùng 1 gấp đôi
});

test('Tết: lì xì mỗi người mỗi ngày một lần (kể cả nhận ở 2 máy), bảng Tết + danh hiệu, chặn dữ liệu lì xì giả', () => {
  const fs = require('fs');
  const vm = require('vm');
  const path = require('path');
  const src = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'stats.js'), 'utf8');
  const Season = require('../public/js/season');
  const NOW = Date.parse('2027-02-07T10:00:00+07:00');
  const device = () => {
    const store = {};
    const win = {};
    const RealDate = Date;
    const FakeDate = class extends RealDate { static now() { return NOW; } };
    vm.runInNewContext(src, {
      window: win, Date: FakeDate, localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
      UI: { esc: (x) => x, money: String }, Avatar: { svg: () => '' },
    });
    win.Season = { ...Season, tetInfo: () => Season.tetInfo(new Date(NOW)) };
    return win.Stats;
  };
  const A = device();
  const B = device();
  assert.equal(A.addLixi('Bà Nội', '2027-02-07', 8), true);
  assert.equal(A.addLixi('bà  nội', '2027-02-07', 9), false); // cùng người, cùng ngày
  assert.equal(B.addLixi('Bà Nội', '2027-02-07', 5), true); // nhận ở máy khác
  assert.equal(B.addLixi('Bà Nội', '2027-02-06', 6), true);
  assert.equal(A.merge(B.exportData()), 1); // chỉ thêm ngày 06, ngày 07 không cộng trùng
  assert.equal(A.lixiOf('Bà Nội', '2027-02-07'), 8);
  // Ván chơi trong dịp Tết
  const { XiDach } = require('../server/games/xidach');
  const Bots = require('../server/bots');
  const players = [{ id: 'a', name: 'Bà Nội' }, { id: 'b', name: 'Cháu Na' }];
  const g = new XiDach(players);
  for (let r = 0; r < 12; r++) {
    while (g.phase !== 'result') { const p = g.players.find((q) => Bots.decide('xidach', g, q.id, 'medium')); g.action(p.id, Bots.decide('xidach', g, p.id, 'medium')); }
    A.record(g.getState('a'), { code: 'TET1', players });
    g.action('a', { type: 'next' });
  }
  const info = Season.tetInfo(new Date(NOW));
  const rows = A.table('all', [info.start, info.end]);
  const ba = rows.find((r) => r.name === 'Bà Nội');
  assert.equal(ba.lixi, 14);
  assert.equal(ba.played, 12);
  assert.equal(A.table('all').find((r) => r.name === 'Bà Nội').played, 12); // lì xì không tính là ván
  const ts = A.titles(rows);
  assert.ok(ts.some((t) => t.title === 'Lộc nhất nhà' && t.name === 'Bà Nội'));
  assert.ok(ts.some((t) => t.title === 'Chăm chơi nhất'));
  assert.ok(/Tết Đinh Mùi/.test(A.html('tet')) && /Lộc nhất nhà/.test(A.html('tet')));
  // Dữ liệu lì xì giả từ máy khác bị bỏ qua
  const bad = { v: 2, cleared: 0, avatars: {}, events: {
    'lixi|2027-02-07|ong': { t: NOW, g: 'lixi', r: [['Ông', 5000, 0, 1]] },
    'gia-mao': { t: NOW, g: 'lixi', r: [['Ông', 5, 0, 1]] },
    'lixi|2027-02-07|chu': { t: NOW, g: 'lixi', r: [['Chú', 5, 0, 1], ['Thím', 5, 0, 1]] },
  } };
  assert.equal(A.merge(bad), 0);
});

// ===================== PHỎM =====================
test('Phỏm: nhận đúng phỏm, A nhỏ nhất, không vòng K-A', () => {
  const P = require('../server/games/phom');
  assert.equal(P.isMeld(['AS', '2S', '3S']), true);
  assert.equal(P.isMeld(['QS', 'KS', 'AS']), false);
  assert.equal(P.isMeld(['7S', '7H', '7D', '7C']), true);
  assert.equal(P.isMeld(['5S', '6H', '7S']), false);
  assert.equal(P.isMeld(['5S', '5H']), false);
  const b = P.bestArrangement(['AS', '2S', '3S', '4S', '4H', '4D', '9C', 'KH', 'KD']);
  assert.equal(b.melds.length, 2);
  assert.equal(b.pts, 9 + 13 + 13);
  // Lá đã ăn phải nằm trong phỏm; hai lá ăn không chung một phỏm
  assert.equal(P.bestArrangement(['AS', '2S', '3S', '9C'], ['9C']), null);
  assert.equal(P.bestArrangement(['AS', '2S', '3S'], ['AS', '3S']), null);
  assert.equal(P.checkU(['AS', '2S', '3S', '7H', '7D', '7C', 'JC', 'QC', 'KC']), '');
  assert.equal(P.checkU(['AS', '2S', '3S', '7H', '7D', '7C', 'JC', 'QC', 'KC', '5D']), '5D');
});

test('Phỏm: ăn bài, không được đánh lá đã ăn, trả điểm người bị ăn', () => {
  const { Phom } = require('../server/games/phom');
  const g = new Phom(mkPlayers(2), { rng: seeded(3) });
  const a = g.cur; const b = g.players.find((p) => p !== a);
  // Sắp bài cho dễ kiểm tra: a có 5♥ thừa, b có 6♥ 7♥ chờ 5♥
  a.hand = ['5H', '2C', '3D', '9S', '9D', 'JC', 'QD', 'KS', 'KH', '4C'];
  b.hand = ['6H', '7H', 'AC', '2D', '8S', '10C', 'JD', 'QS', 'KD'];
  assert.throws(() => g.action(b.id, { type: 'draw' }), /Chưa tới lượt/);
  g.action(a.id, { type: 'discard', card: '5H' });
  assert.equal(g.getState(b.id).options.canEat, true);
  g.action(b.id, { type: 'eat' });
  assert.deepEqual(b.eaten, ['5H']);
  assert.equal(b.score, 1); assert.equal(a.score, -1);
  assert.throws(() => g.action(b.id, { type: 'discard', card: '5H' }), /đã ăn/);
  assert.throws(() => g.action(b.id, { type: 'discard', card: '6H' }), /phá phỏm/);
  g.action(b.id, { type: 'discard', card: 'QS' });
  assert.equal(g.cur, a);
  assert.equal(g.getState(a.id).options.canEat, false); // Q♠ không ghép được phỏm với bài của a
});

test('Phỏm: máy chơi hết ván, tổng điểm luôn bằng 0, ai cũng đánh 4 lá', () => {
  const { Phom } = require('../server/games/phom');
  const Bots = require('../server/bots');
  const levels = ['easy', 'medium', 'hard', 'medium'];
  for (let seed = 1; seed <= 60; seed++) {
    const n = 2 + (seed % 3);
    const g = new Phom(mkPlayers(n), { rng: seeded(seed) });
    for (let round = 0; round < 3; round++) {
      let steps = 0;
      while (g.phase === 'play') {
        const p = g.cur;
        g.action(p.id, Bots.decide('phom', g, p.id, levels[g.players.indexOf(p)]));
        assert.ok(++steps < 200, 'ván không kết thúc');
      }
      assert.equal(g.players.reduce((t, p) => t + p.score, 0), 0);
      const r = g.result;
      if (!r.u) g.players.forEach((p) => assert.equal(p.discardsMade, 4));
      assert.deepEqual(r.ranking.map((x) => x.place), r.ranking.map((_, i) => i + 1));
      // người rời bàn vẫn có nước đi hợp lệ
      g.action(g.players[0].id, { type: 'next' });
      const cur = g.cur;
      const auto = autoAction(g, cur.id);
      assert.ok(auto);
      g.action(cur.id, auto);
    }
  }
});

test('Ô ăn quan: rải, ăn liên tiếp cả quan, dừng khi gặp ô quan', () => {
  const { simulate } = require('../server/games/oanquan');
  const E = () => Array.from({ length: 12 }, (_, i) => ({ dan: 0, quan: i === 0 || i === 6 }));
  const c = E();
  c[1].dan = 1; c[4].dan = 3; c[9].dan = 2;
  const r = simulate(c, 1, 1);
  assert.equal(r.gain, 13); // 3 dân ô 4 + quan ô 6
  assert.deepEqual(r.trace.filter((e) => e.t === 'cap').map((e) => e.i), [4, 6]);
  assert.equal(r.cells[6].quan, false);
  assert.equal(c[4].dan, 3, 'không được sửa bàn gốc');
  const c2 = E();
  c2[4].dan = 1; c2[9].dan = 2;
  const r2 = simulate(c2, 4, 1);
  assert.equal(r2.gain, 0);
  assert.equal(r2.trace[r2.trace.length - 1].why, 'quan');
  // ô kế có sỏi thì bốc lên rải tiếp
  const c3 = E();
  c3[2].dan = 1; c3[3].dan = 2; c3[9].dan = 1;
  const r3 = simulate(c3, 2, 1); // rải 1 viên vào ô 3; ô 4, ô 5 đều trống → dừng
  assert.equal(r3.trace.filter((e) => e.t === 'pick').length, 1);
  const c4 = E();
  c4[2].dan = 1; c4[4].dan = 2; c4[9].dan = 1;
  const r4 = simulate(c4, 2, 1); // rải vào 3, ô 4 có sỏi → bốc 2 rải 5, 6 → ô 7 trống, ô 8 trống → dừng
  assert.deepEqual(r4.trace.filter((e) => e.t === 'pick').map((e) => e.i), [2, 4]);
  assert.equal(r4.cells[6].dan, 1);
});

test('Ô ăn quan: máy chơi hết ván, tổng luôn 70 điểm, sai luật bị chặn', () => {
  const { OAnQuan } = require('../server/games/oanquan');
  const Bots = require('../server/bots');
  const levels = ['easy', 'medium', 'hard'];
  for (let seed = 1; seed <= 40; seed++) {
    const g = new OAnQuan(mkPlayers(2), { rng: seeded(seed) });
    const [a, b] = g.players;
    const notTurn = g.cur === a ? b : a;
    assert.throws(() => g.action(notTurn.id, { type: 'move', from: notTurn.side ? 7 : 1, dir: 1 }));
    assert.throws(() => g.action(g.cur.id, { type: 'move', from: g.cur.side ? 1 : 7, dir: 1 }), /phía mình/);
    for (let round = 0; round < 2; round++) {
      let steps = 0;
      while (g.phase === 'play') {
        const p = g.cur;
        const board = g.cells.reduce((t, c) => t + c.dan + (c.quan ? 10 : 0), 0);
        assert.equal(board + a.score + b.score, 70);
        g.action(p.id, Bots.decide('oanquan', g, p.id, levels[(seed + g.players.indexOf(p)) % 3]));
        assert.ok(++steps < 400, 'ván không kết thúc');
      }
      assert.equal(a.score + b.score, 70);
      assert.equal(a.delta + b.delta, 0);
      const st = g.getState(a.id);
      assert.equal(st.phase, 'ended');
      assert.equal(st.result.ranking.length, 2);
      g.action(b.id, { type: 'next' });
      const auto = autoAction(g, g.cur.id);
      assert.ok(auto && auto.type === 'move');
      g.action(g.cur.id, auto);
    }
  }
});

test('Sâm Lốc: không so chất, sảnh A-2-3, tứ quý chặt heo, tới trắng', () => {
  const S = require('../server/games/samloc');
  const c = S.classify;
  assert.equal(S.canBeat(c(['7H']), c(['7S'])), false, 'cùng số không chặn được nhau');
  assert.equal(S.canBeat(c(['8S']), c(['7H'])), 'normal');
  assert.equal(c(['AS', '2D', '3C']).type, 'straight');
  assert.equal(c(['2S', '3D', '4C']).type, 'straight');
  assert.equal(c(['KS', 'AD', '2C']), null, 'không có sảnh vòng');
  assert.equal(c(['QS', 'KD', 'AC']).type, 'straight');
  assert.equal(c(['3S', '3D', '4C', '4H', '5S', '5D']), null, 'không có đôi thông');
  assert.equal(S.canBeat(c(['2S', '3D', '4C']), c(['AS', '2D', '3C'])), 'normal');
  assert.equal(S.canBeat(c(['3S', '4D', '5C']), c(['2S', '3D', '4C'])), 'normal');
  assert.equal(S.canBeat(c(['AS', '2D', '3C']), c(['QS', 'KD', 'AC'])), false);
  assert.equal(S.canBeat(c(['9S', '9D', '9C', '9H']), c(['2H'])), 'chat');
  assert.equal(S.canBeat(c(['9S', '9D', '9C', '9H']), c(['2H', '2S'])), false);
  assert.deepEqual(S.orderCombo(['3C', '2D', 'AS']), ['AS', '2D', '3C']);
  assert.match(S.checkInstantWin(['2S', '2C', '2D', '2H', '3S', '4S', '5D', '7C', '9H', 'JD']), /Tứ quý heo/);
  assert.match(S.checkInstantWin(['3S', '3C', '5D', '5H', '7S', '7D', '9C', '9H', 'JS', 'JD']), /5 đôi/);
  assert.match(S.checkInstantWin(['3S', '4C', '5S', '6C', '7S', '8C', '9S', '10C', 'JS', 'QC']), /Đồng màu|Sảnh/);
  assert.equal(S.checkInstantWin(['3S', '4D', '6S', '7C', '8S', '9C', '10H', 'JS', 'QC', 'KD']), null);
});

function slSetup(hands, turn = 0) {
  const { SamLoc } = require('../server/games/samloc');
  const g = new SamLoc(mkPlayers(hands.length), { rng: seeded(3) });
  g.phase = 'playing'; g.result = null; g.sam = null; g.lastPlay = null; g.passed = new Set(); g.played = [];
  g.players.forEach((p, i) => { p.hand = hands[i].slice(); p.played = 0; p.delta = 0; p.items = []; p.score = 0; p.burned = false; p.samAns = false; });
  g.turn = turn;
  return g;
}

test('Sâm Lốc: báo 1 lá phải đánh lá lớn nhất, hết bài là thắng và tính phạt', () => {
  const g = slSetup([['3S', '9D', 'KH'], ['5S'], ['4C', '4D', '6H', '7S', '8S', '9S', '10S', 'JS', 'QS', '2H']]);
  const [a, b, c] = g.players;
  assert.throws(() => g.action(a.id, { type: 'play', cards: ['3S'] }), /lá lớn nhất/);
  assert.equal(g.validOptions(a).filter((o) => o.combo.type === 'single').length, 1);
  g.action(a.id, { type: 'play', cards: ['KH'] });
  g.action(b.id, { type: 'pass' });
  g.action(c.id, { type: 'play', cards: ['2H'] });
  g.action(a.id, { type: 'pass' }); // b đã bỏ lượt vòng này → c cầm vòng
  // c cầm vòng, đánh sảnh 6..Q rồi đôi 4 là hết
  g.action(c.id, { type: 'play', cards: ['6H', '7S', '8S', '9S', '10S', 'JS', 'QS'] });
  g.action(a.id, { type: 'pass' });
  g.action(b.id, { type: 'pass' });
  g.action(c.id, { type: 'play', cards: ['4C', '4D'] });
  assert.equal(g.phase, 'ended');
  assert.equal(g.result.winner, c.id);
  assert.equal(a.delta, -2); // còn 2 lá
  assert.equal(b.delta, -20); // cháy bài
  assert.equal(c.delta, 22);
});

test('Sâm Lốc: báo Sâm bị chặn thì đền, chặt heo đền 10', () => {
  const { SamLoc } = require('../server/games/samloc');
  const g = slSetup([['3S', '4D', '5C', 'KH'], ['AS', '7D', '8D'], ['9S', '9C', '9D', '9H', '6D']]);
  const [a, b, c] = g.players;
  g.phase = 'sam';
  g.players.forEach((p) => { p.samAns = null; });
  assert.throws(() => g.action(a.id, { type: 'play', cards: ['3S'] }), /báo Sâm/);
  g.action(b.id, { type: 'sam', yes: false });
  g.action(a.id, { type: 'sam', yes: true });
  g.action(c.id, { type: 'sam', yes: false });
  assert.equal(g.phase, 'playing');
  assert.equal(g.sam.id, a.id);
  assert.equal(g.getState(b.id).sam.name, a.name);
  g.action(a.id, { type: 'play', cards: ['KH'] });
  g.action(b.id, { type: 'play', cards: ['AS'] });
  assert.equal(g.phase, 'ended');
  assert.equal(g.result.sam.ok, false);
  assert.equal(a.delta, -40);
  assert.equal(b.delta, 20);
  assert.equal(c.delta, 20);
  // chặt heo
  const h = slSetup([['2S', '3D'], ['9S', '9C', '9D', '9H', '6D']]);
  h.action(h.players[0].id, { type: 'play', cards: ['2S'] });
  h.action(h.players[1].id, { type: 'play', cards: ['9S', '9C', '9D', '9H'] });
  assert.equal(h.players[0].delta, -10);
  assert.ok(new SamLoc(mkPlayers(5)).players.every((p) => p.hand.length === 10));
});

test('Sâm Lốc: máy chơi hết ván, tổng điểm luôn bằng 0, người rời bàn vẫn có nước', () => {
  const { SamLoc } = require('../server/games/samloc');
  const Bots = require('../server/bots');
  const levels = ['easy', 'medium', 'hard'];
  for (let seed = 1; seed <= 40; seed++) {
    const n = 2 + (seed % 4);
    const g = new SamLoc(mkPlayers(n), { rng: seeded(seed) });
    for (let round = 0; round < 2; round++) {
      let steps = 0;
      while (g.phase !== 'ended') {
        if (g.phase === 'sam') {
          g.players.filter((p) => p.samAns === null).forEach((p, k) => g.action(p.id, Bots.decide('samloc', g, p.id, levels[k % 3])));
          continue;
        }
        const p = g.players[g.turn];
        g.action(p.id, Bots.decide('samloc', g, p.id, levels[g.players.indexOf(p) % 3]));
        assert.ok(++steps < 300, 'ván không kết thúc');
      }
      assert.equal(g.players.reduce((t, p) => t + p.delta, 0), 0);
      assert.deepEqual(g.result.ranking.map((r) => r.place), g.result.ranking.map((_, i) => i + 1));
      g.action(g.players[0].id, { type: 'next' });
      if (g.phase === 'sam') g.players.forEach((p) => g.playerLeft(p.id));
      if (g.phase === 'playing') {
        const cur = g.players[g.turn];
        const auto = autoAction(g, cur.id);
        assert.ok(auto);
        g.action(cur.id, auto);
      }
    }
  }
});

test('Xem lại ván: ghi đủ các khung của ván vừa xong, bỏ khung trùng, ván mới không xoá ván cũ', () => {
  const fs = require('fs');
  const vm = require('vm');
  const path = require('path');
  const store = {};
  const win = {};
  const ctx = { window: win, document: {}, localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } }, UI: { esc: (x) => x, money: String }, Avatar: { svg: () => '' } };
  const js = (f) => fs.readFileSync(path.join(__dirname, '..', 'public', 'js', f), 'utf8');
  vm.runInNewContext(js('stats.js') + '\n' + js('replay.js'), ctx);
  const R = win.Replay;
  const { GAMES, autoAction } = require('../server/rooms');
  for (const gameId of ['tienlen', 'samloc', 'oanquan', 'phom']) {
    const ids = gameId === 'oanquan' ? ['a', 'b'] : ['a', 'b', 'c'];
    // xáo bài cố định: tránh ván "tới trắng" ngay lúc chia (ván 1 khung thì không có gì để xem lại)
    const g = new GAMES[gameId](ids.map((id) => ({ id, name: id.toUpperCase() })), { rng: seeded(11) });
    let sent = 0;
    for (let i = 0; i < 3000 && !R.has(gameId); i++) {
      R.capture(g.getState('a'));
      R.capture(g.getState('a')); // trùng: không được ghi thêm
      sent++;
      for (const id of ids) { const a = autoAction(g, id); if (a) { try { g.action(id, a); break; } catch (e) { /* */ } } }
    }
    assert.ok(R.has(gameId), gameId + ': có ván để xem lại');
    const { last } = R._state();
    assert.ok(last.frames.length >= 3 && last.frames.length <= sent, gameId + ': số khung hợp lý');
    assert.ok(win.Stats.outcome(last.frames[last.frames.length - 1].s), gameId + ': khung cuối là lúc hết ván');
    // sang ván mới: vẫn xem lại được ván cũ
    g.action('a', { type: 'next' });
    R.capture(g.getState('a'));
    assert.strictEqual(R._state().last, last);
    assert.notStrictEqual(R._state().cur.frames, last.frames);
  }
});

test('Bàn 3D: lập kế hoạch animation (chia, đánh, dọn bàn, lật bài) + atlas', async () => {
  const path = require('path');
  const { pathToFileURL } = require('url');
  const imp = (f) => import(pathToFileURL(path.join(__dirname, '..', 'src', 'table3d', f)).href);
  const { plan, DEAL_MAX, BOARD_STEP } = await imp('plan.js');
  const { atlasIndex, BACK, COLS } = await imp('atlas.js');
  // atlas: 52 lá khác nhau + lưng bài
  const ranks = ['3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A', '2'];
  const idx = new Set();
  for (const r of ranks) for (const s of 'SCDH') idx.add(atlasIndex(r + s));
  assert.strictEqual(idx.size, 52);
  assert.ok([...idx].every((i) => i >= 0 && i < 52));
  assert.strictEqual(atlasIndex(null), BACK);
  assert.strictEqual(atlasIndex('XX'), BACK);
  assert.strictEqual(atlasIndex('10H'), 3 * COLS + 9);

  const it = (key, zone, extra = {}) => ({ key, card: key.startsWith('B:') ? null : key, zone, order: 0, ...extra });
  const zones = (items) => new Map(items.map((x) => [x.key, { zone: x.zone }]));
  // 1. Chia bài: mọi lá trên tay + lưng bài trước ghế đều "deal", trễ dần theo vòng chia
  const hand = ['3S', '4S', '5S'].map((c, i) => it(c, 'hand', { order: i }));
  const backs = [it('B:seat-b:b0', 'seat', { seat: 'seat-b' }), it('B:seat-c:b0', 'seat', { seat: 'seat-c' })];
  let ops = plan(new Map(), [...hand, ...backs], { deal: true });
  assert.deepStrictEqual(ops.map((o) => o.type), ['deal', 'deal', 'deal', 'deal', 'deal']);
  assert.ok(ops[0].delay < ops[1].delay && ops[1].delay < ops[2].delay, 'trễ tăng dần');
  assert.ok(ops.every((o) => o.delay <= DEAL_MAX));
  // ván mới khi bàn còn bài: lá cũ thu về (gather) rồi chia lại cả lá trùng tên
  ops = plan(zones([...hand, it('9H', 'pile')]), hand, { deal: true });
  assert.strictEqual(ops.filter((o) => o.type === 'gather').length, 4);
  assert.strictEqual(ops.filter((o) => o.type === 'deal').length, 3);
  // 2. Mình đánh 3♠: tay → giữa bàn
  const after = [it('3S', 'pile'), it('4S', 'hand', { order: 0 }), it('5S', 'hand', { order: 1 }), ...backs];
  ops = plan(zones([...hand, ...backs]), after, {});
  assert.deepStrictEqual(ops.find((o) => o.key === '3S'), { type: 'play', key: '3S', from: null, delay: 0 });
  assert.ok(ops.filter((o) => o.key !== '3S').every((o) => o.type === 'move'));
  // 3. Đối thủ đánh: lá mới ở giữa bàn bay từ ghế (lá úp lật lên); bộ cũ chuyển sang "old"
  const opp = [it('3S', 'old'), it('6D', 'pile', { from: 'seat-b', delay: 45 }), it('4S', 'hand'), it('5S', 'hand'), backs[1]];
  ops = plan(zones(after), opp, {});
  assert.deepStrictEqual(ops.find((o) => o.key === '6D'), { type: 'play', key: '6D', from: 'seat-b', delay: 45 });
  assert.strictEqual(ops.find((o) => o.key === '3S').zoneChanged, true);
  assert.strictEqual(ops.find((o) => o.key === 'B:seat-b:b0').type, 'remove', 'ghế b hết lưng bài hiển thị');
  // 4. Hết vòng: bài giữa bàn thu về người thắng vòng; không có gợi ý thì thu nhỏ tại chỗ
  const cleared = [it('4S', 'hand'), it('5S', 'hand'), backs[1]];
  ops = plan(zones(opp), cleared, { clearTo: 'seat-b' });
  assert.deepStrictEqual(ops.filter((o) => o.type === 'clear').map((o) => [o.key, o.to]).sort(), [['3S', 'seat-b'], ['6D', 'seat-b']]);
  ops = plan(zones(opp), cleared, {});
  assert.deepStrictEqual(ops.filter((o) => o.type === 'remove').map((o) => o.key).sort(), ['3S', '6D']);
  // 5. Hết ván: bài đối thủ lật ngửa tại ghế; lá lạ không rõ nguồn thì "appear"
  ops = plan(zones(cleared), [...cleared, it('KH', 'reveal', { seat: 'seat-c', order: 2 }), it('QQ', 'table')], {});
  assert.deepStrictEqual(ops.find((o) => o.key === 'KH'), { type: 'reveal', key: 'KH', from: 'seat-c', delay: 110 });
  assert.strictEqual(ops.find((o) => o.key === 'QQ').type, 'appear');
  // 6. Phỏm: bốc bài (lá mới trên tay bay từ nọc), đối thủ đánh ra trước mặt, ăn bài, hạ phỏm
  const ph = [it('4S', 'hand'), it('9C', 'pond', { seat: 'seat-b' }), it('B:stock:st1', 'stock')];
  ops = plan(zones(ph), [...ph, it('7H', 'hand', { order: 1 })], {});
  assert.deepStrictEqual(ops.find((o) => o.key === '7H'), { type: 'draw', key: '7H', from: 'stock', delay: 0 });
  ops = plan(zones(ph), [...ph, it('JD', 'pond', { seat: 'seat-c', from: 'seat-c' })], {});
  assert.strictEqual(ops.find((o) => o.key === 'JD').type, 'play');
  ops = plan(zones(ph), [it('4S', 'hand'), it('9C', 'hand', { order: 1 }), ph[2]], {});
  assert.deepStrictEqual(ops.find((o) => o.key === '9C'), { type: 'toss', key: '9C', toHand: true, delay: 40 }, 'ăn: bài đánh bay về tay');
  ops = plan(zones(ph), [it('4S', 'meld', { seat: 'seat-a' }), ph[1], it('5D', 'meld', { seat: 'seat-c' })], {});
  assert.deepStrictEqual(ops.map((o) => [o.key, o.type]), [['4S', 'play'], ['9C', 'move'], ['5D', 'reveal'], ['B:stock:st1', 'remove']]);
  // 7. Poker: flop 3 lá lật lần lượt từ bộ bài; tới showdown lưng bài đổi thành bài ngửa tại ghế
  const pk = [it('AS', 'hand'), it('KD', 'hand', { order: 1 }), it('B:seat-b:b1-0', 'seat', { seat: 'seat-b' })];
  ops = plan(zones(pk), [...pk, it('2C', 'board'), it('7D', 'board', { order: 1 }), it('JH', 'board', { order: 2 })], {});
  assert.deepStrictEqual(ops.filter((o) => o.type === 'draw').map((o) => [o.key, o.from, o.delay]), [['2C', 'deck', 0], ['7D', 'deck', BOARD_STEP], ['JH', 'deck', 2 * BOARD_STEP]]);
  ops = plan(zones(pk), [pk[0], pk[1], it('QS', 'reveal', { seat: 'seat-b' })], {});
  assert.deepStrictEqual(ops.slice(2).map((o) => [o.key, o.type]), [['QS', 'reveal'], ['B:seat-b:b1-0', 'remove']]);
  // 8. Xì Dách: người khác rút thêm → lưng bài mới bay từ bộ bài
  ops = plan(zones(pk), [...pk, it('B:seat-b:b-2-b', 'seat', { seat: 'seat-b', order: 1 })], {});
  assert.deepStrictEqual(ops.find((o) => o.key === 'B:seat-b:b-2-b'), { type: 'draw', key: 'B:seat-b:b-2-b', from: 'deck', delay: 0 });
});

test('Xúc xắc 3D: dừng đúng mặt kết quả, chữ đứng thẳng, nảy rồi nằm yên', async () => {
  const path = require('path');
  const { pathToFileURL } = require('url');
  const imp = (f) => import(pathToFileURL(path.join(__dirname, '..', 'src', 'table3d', f)).href);
  const { restQuat, bounceHeight, FACE_VAL } = await imp('dice.js');
  const { Vector3 } = await import('three');
  // pháp tuyến / hướng "lên" của từng ô mặt (khớp shader)
  const N = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]];
  const U = [[0, 1, 0], [0, 1, 0], [0, 1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1]];
  const near = (v, x, y, z) => Math.abs(v.x - x) < 1e-6 && Math.abs(v.y - y) < 1e-6 && Math.abs(v.z - z) < 1e-6;
  for (let v = 1; v <= 6; v++) {
    const f = FACE_VAL.indexOf(v);
    const q = restQuat(v);
    assert.ok(near(new Vector3(...N[f]).applyQuaternion(q), 0, 0, 1), `mặt ${v} hướng về camera`);
    assert.ok(near(new Vector3(...U[f]).applyQuaternion(q), 0, 1, 0), `mặt ${v} đứng thẳng`);
    // xoay thêm quanh trục nhìn (xúc xắc Bầu Cua nằm nghiêng) vẫn giữ mặt hướng về camera
    assert.ok(near(new Vector3(...N[f]).applyQuaternion(restQuat(v, 0.3)), 0, 0, 1));
  }
  assert.strictEqual(FACE_VAL[0] + FACE_VAL[1], 7, 'mặt đối nhau cộng lại bằng 7');
  assert.strictEqual(bounceHeight(0), 3.4);
  assert.strictEqual(bounceHeight(1), 0);
  assert.ok(bounceHeight(0.4) < 1e-9 && bounceHeight(0.53) > 0.4 && bounceHeight(0.76) < 0.4, 'nảy nhỏ dần');
  for (let t = 0; t <= 1; t += 0.01) assert.ok(bounceHeight(t) >= 0, 'không chìm xuống bàn');
});

test('Bàn 3D: bố cục đổi giữa lúc lá đang trượt / đang bay → lá vẫn về đúng chỗ cuối cùng', async () => {
  const path = require('path');
  const { pathToFileURL } = require('url');
  const imp = (f) => import(pathToFileURL(path.join(__dirname, '..', 'src', 'table3d', f)).href);
  const { CardAnimationController } = await imp('animator.js');
  const { gsap } = await import('gsap/gsap-core.js');
  const { Vector3 } = await import('three');
  const nop = () => {};
  const scene = {
    W: 400, H: 800, table: { tilt: 0 }, uTime: { value: 0 }, cards: { alloc: () => true, free: nop, write: nop },
    resize: nop, setTable: nop, setHand: nop, requestRender: nop, start: nop, keepAlive: nop,
    flat: (x, y, z = 0) => new Vector3(x, y, z), onTable: (x, y, z = 0) => new Vector3(x, y, z), sizeAt: (px) => px,
  };
  const anim = new CardAnimationController(scene, gsap);
  const item = (x, y, zone = 'hand') => ({ key: '5H', card: '5H', zone, x, y, w: 60, rot: 0, order: 0 });
  const snap = (it) => ({ W: 400, H: 800, table: { x: 200, y: 300, w: 300, h: 200, tiltDeg: 0, flat: true }, hand: null, anchors: { deck: { x: 200, y: 300 } }, items: [it] });
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  gsap.globalTimeline.timeScale(6); // tua nhanh cho test
  try {
    anim.sync(snap(item(100, 600)));
    await wait(120);
    const c = anim.cards.get('5H');
    anim.sync(snap(item(100, 650))); // bắt đầu trượt…
    await wait(20);
    anim.sync(snap(item(140, 600))); // …rồi đổi ý giữa chừng
    await wait(200);
    assert.deepStrictEqual([Math.round(c.x), Math.round(c.y)], [140, 600], 'đang trượt mà đổi đích');
    anim.sync(snap(item(200, 300, 'pile'))); // đánh lá này xuống bàn (bay)…
    await wait(40);
    anim.sync(snap(item(210, 320, 'pile'))); // …màn hình đổi bố cục khi lá còn đang bay
    await wait(500);
    assert.deepStrictEqual([Math.round(c.x), Math.round(c.y)], [210, 320], 'đang bay mà đổi đích');
    assert.strictEqual(anim.active.size, 0, 'không còn chuyển động nào chạy mãi');
  } finally { gsap.globalTimeline.timeScale(1); gsap.ticker.sleep(); }
});

test('Nhân vật 3D: mọi tóc / áo / phụ kiện / đạo cụ / tư thế dựng được, mọi cảm xúc cử động khép vòng', async () => {
  const fs = require('fs'); const path = require('path'); const vm = require('vm'); const { pathToFileURL } = require('url');
  const win = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'avatar.js'), 'utf8'), { window: win, document: {} });
  const A = win.Avatar;
  const imp = (f) => import(pathToFileURL(path.join(__dirname, '..', 'src', 'table3d', f)).href);
  const { Character, figureOf, ONCE } = await imp('char-model.js'); const { parseHuman } = await imp('human.js');
  const bin = fs.readFileSync(path.join(__dirname, '..', 'public', 'models', 'human.bin'));
  const H = parseHuman(bin.buffer.slice(bin.byteOffset, bin.byteOffset + bin.length));
  const finite = (root, geo) => { root.updateMatrixWorld(true); root.traverse((m) => { assert.ok(m.matrixWorld.elements.every(Number.isFinite), m.name); if (geo && m.geometry) for (const v of m.geometry.attributes.position.array) if (!Number.isFinite(v)) assert.fail('toạ độ hỏng'); }); };
  const base = A.normalize({});
  assert.strictEqual(figureOf({ ...base, outfit: 5 }), 'female');
  assert.strictEqual(figureOf({ ...base, hair: 2, figure: 1 }), 'male'); assert.strictEqual(figureOf({ ...base, figure: 2 }), 'female');
  for (const g of [1, 2]) for (let f = 1; f < A.OPTIONS.face.count; f++) { const c = new Character({ ...base, figure: g, face: f }, A, H); assert.ok(c.M.fig !== H.figs[c.g], 'có lưới riêng'); c.pose('happy', 0.2); finite(c.root, true); c.dispose(); }
  for (const k of ['beard', 'hair', 'outfit', 'acc', 'prop', 'pose']) for (let i = 0; i < A.OPTIONS[k].count; i++) {
    const c = new Character({ ...base, [k]: i, hairColor: i % 8 }, A, H);
    c.pose('idle', 0.3); finite(c.root, true); c.dispose();
  }
  const { Vector3 } = await import('three');
  // skin 0..3 đổi thói quen → đủ 4 kiểu ăn mừng / buồn / cử động vặt
  for (const cfg of [{ ...base, prop: 2 }, { ...base, hair: 2, pose: 3 }, ...[0, 1, 2, 3].map((skin) => ({ ...base, skin })), { ...base, skin: 1, prop: 3 }]) {
    const c = new Character(cfg, A, H);
    // đoạn chuyển vào màn cảm xúc: đi từ đúng tư thế đứng chơi tới đúng khung đầu
    const spot = (emo, t) => { c.pose(emo, t); c.root.updateMatrixWorld(true); return ['head', 'handL', 'handR'].flatMap((b) => c.B[b].getWorldPosition(new Vector3()).toArray()); };
    const near = (a, b, msg) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < 0.02, msg));
    for (const emo of ['happy', 'sad', 'smug', 'nervous', 'thinking']) { near(spot(emo, -1), spot('idle', 0), `${emo}: đầu đoạn chuyển`); near(spot(emo, -1e-6), spot(emo, 0), `${emo}: cuối đoạn chuyển`); }
    for (const emo of ONCE) near(spot(emo, 0), spot('idle', 0), `${emo}: bắt đầu từ tư thế đứng chơi`);
    for (const emo of ['idle', 'happy', 'sad', 'smug', 'nervous', 'thinking', ...ONCE]) {
      const tm = c.times(emo, 24); assert.strictEqual(tm.length, 24); assert.strictEqual(tm[0], 0); tm.forEach((x, i) => assert.ok(x < 1 && (!i || x > tm[i - 1]), `${emo}: thời điểm quay phải tăng dần`));
      const at = (t) => { c.pose(emo, t); c.root.updateMatrixWorld(true); return ['head', 'handL', 'handR', 'footL'].flatMap((b) => c.B[b].getWorldPosition(new Vector3()).toArray()); };
      const a = at(0), b = at(0.99999);
      a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < 0.02, `${emo}: cuối vòng khớp đầu vòng (không giật)`));
      for (let t = 0; t < 1; t += 0.1) { c.pose(emo, t); finite(c.root); }
    }
    c.dispose();
  }
  // dựng trực tiếp: khung nào cũng có chuyển động, đổi màn diễn bất chợt cũng không nhảy tư thế
  const CLIPS = { idle: { ms: 4600 }, happy: { ms: 1700 }, sad: { ms: 3400 }, thinking: { ms: 3600 }, smug: { ms: 3400 }, nervous: { ms: 1000 }, play: { ms: 950 }, pass: { ms: 1500 }, lookL: { ms: 2300 }, talk: { ms: 2200 } };
  for (const cfg of [{ ...base, skin: 0 }, { ...base, skin: 2, prop: 2 }]) {
    const c = new Character(cfg, A, H, true); let steps = 1; while (c.step()) steps++; const hg = c.headMesh.geometry; const ver = () => hg.attributes.position.version + hg.attributes.normal.version; const v0 = ver(); { const N = hg.attributes.normal; for (const M of [null, ...hg.morphAttributes.normal]) for (let i = 0; i < N.count; i++) if (!(Math.hypot(N.getX(i) + (M ? M.getX(i) : 0), N.getY(i) + (M ? M.getY(i) : 0), N.getZ(i) + (M ? M.getZ(i) : 0)) > 0.02)) assert.fail('đỉnh mặt không có hướng → điểm đen trên chip Apple'); }
    assert.ok(steps > 8, 'dựng chia nhiều bước nhỏ');
    const L = { emo: 'idle', t0: 0, ph: 0.2, sp: 1, k0: 0 }; let prev = null; let now = 0; let still = 0;
    for (const emo of ['idle', 'thinking', 'play', 'idle', 'happy', 'sad', 'lookL', 'smug', 'talk', 'pass', 'thinking', 'idle']) {
      if (now) Object.assign(L, { emo, t0: now, k0: now, cut: true });
      for (let i = 0; i < 75; i++) {
        now += 16; c.live(L, now, CLIPS); c.root.updateMatrixWorld(true); const p = ['head', 'handL', 'handR'].map((b) => c.B[b].localToWorld(new Vector3(0, 0.4, 0.4)));
        if (prev) { const d = p.map((v, k) => v.distanceTo(prev[k])); assert.ok(Math.max(...d) < 0.42, `${emo} khung ${i}: nhảy ${Math.max(...d).toFixed(2)}`); if (Math.max(...d) < 1e-5) still++; } prev = p;
      }
    }
    assert.strictEqual(ver(), v0, 'chớp mắt, đổi nét mặt không được ghi đè lưới mặt (iPhone chớp đen)');
    c._applyFace({ blinkL: 1 }, 0); assert.strictEqual(c.headMesh.morphTargetInfluences[c.face.blinkL], 1);
    assert.strictEqual(still, 0, 'không có khung nào đứng im'); finite(c.root); c.dispose();
  }
  // bật 3D: ô trống mang mã nhân vật; hình nhỏ vẫn là SVG
  A.use3d = true;
  const tag = A.svg({ acc: 7 }, { size: 58, emotion: 'happy', lazy: true });
  assert.ok(/^<span class="avatar-svg c3d"/.test(tag) && /data-emo="happy"/.test(tag));
  assert.strictEqual(A.info(tag.match(/data-av3="([^"]+)"/)[1]).c.acc, 7);
  // đổi cảm xúc phải giữ nguyên khoá của ô (thay ô + canvas mới thì Safari trên iPhone chớp đen), chỉ đổi mã
  const at = (o, k) => A.svg({ acc: 7 }, { size: 64, ...o }).match(new RegExp(`${k}="([^"]+)"`))[1];
  for (const emotion of ['happy', 'thinking', 'play']) { assert.strictEqual(at({ emotion }, 'data-key'), at({}, 'data-key')); assert.notStrictEqual(at({ emotion }, 'data-av3'), at({}, 'data-av3')); }
  assert.notStrictEqual(at({ full: true }, 'data-key'), at({}, 'data-key'));
  assert.ok(A.svg({ acc: 7 }, { size: 22 }).startsWith('<svg'));
  A.use3d = false;
  assert.ok(A.svg({ acc: 7 }, { size: 58 }).startsWith('<svg'));
});

test('Cảm xúc nhân vật: đánh bài, bỏ lượt, chặt heo, ăn phỏm, xét bài, đổ xúc xắc đều có phản ứng đúng', () => {
  const fs = require('fs'); const path = require('path'); const vm = require('vm');
  const Avatar = { use3d: true }; const win = { Avatar };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'emotions.js'), 'utf8'), { window: win, Avatar, document: { hidden: true }, setInterval() {}, setTimeout: () => 0, clearTimeout() {} });
  const E = win.Emo;
  const P = (o = {}) => ['a', 'b'].map((id) => ({ id, count: 13, score: 0, ...(o[id] || {}) }));
  const check = (name, base, from, to, want) => {
    const now = { ...base, players: P(), ...to }; E.clear(); E.observe({ ...base, players: P(), ...from }); E.observe(now);
    assert.deepStrictEqual(['a', 'b'].map((id) => E.get(id, now)), want, name);
  };
  const tl = { game: 'tienlen', gameNo: 1 };
  check('đánh bài', tl, { turn: 'a' }, { turn: 'b', players: P({ a: { count: 10 } }) }, ['play', 'thinking']);
  check('chia ván mới không phải đánh bài', tl, { players: P({ a: { count: 14 } }) }, { gameNo: 2 }, [null, null]);
  check('bỏ lượt', tl, {}, { players: P({ a: { passed: true } }) }, ['pass', null]);
  check('chặt heo: cảm xúc lấn động tác', { ...tl, game: 'samloc' }, {}, { players: P({ a: { count: 9, score: 5 }, b: { score: -5 } }) }, ['smug', 'sad']);
  check('ăn phỏm', { game: 'phom', dealId: 1 }, {}, { players: P({ a: { count: 14 } }), lastTake: { id: 'a', from: 'b', eat: true, n: 1 } }, ['smug', 'sad']);
  check('xét bài', { game: 'xidach', dealId: 1 }, {}, { players: P({ a: { settled: true, delta: -2 } }) }, ['sad', null]);
  check('đổ xúc xắc', { game: 'cangua', turn: 'a' }, { rollId: 1 }, { rollId: 2, turn: null }, ['roll', null]);
  Avatar.use3d = false; // nhân vật phẳng không có động tác tay
  check('bản phẳng', tl, {}, { turn: 'b', players: P({ a: { count: 10 } }) }, [null, 'thinking']);
});

test('Nhân vật 3D: tự chọn mức vẽ theo sức máy', async () => {
  const { Governor, TIERS } = await import(require('url').pathToFileURL(require('path').join(__dirname, '..', 'src', 'table3d', 'chars-live.js')).href);
  const run = (n, f, tier) => { const g = new Governor(tier); for (let i = 0; i < n; i++) g.window(...f(g.tier)); return g.tier; };
  assert.strictEqual(run(60, () => [16.7, 2]), 0, 'máy khoẻ giữ mức cao nhất');
  assert.strictEqual(run(60, () => [33.3, 2]), 0, 'màn hình khoá 30 hình/giây: không đổ lỗi cho nhân vật');
  assert.strictEqual(run(60, (t) => [[40, 20, 17, 17][t], 3]), 1, 'giảm một mức là đủ thì dừng ở đó');
  assert.ok(run(8, (t) => [[400, 220, 110, 20][t] || 20, 3]) >= TIERS.length, 'máy không có chip đồ hoạ: về cách quay sẵn');
});

test('Nhân vật chớp mắt không được làm mờ cả người: class gắn lên nhân vật không trùng class hiệu ứng chung', () => {
  const rd = (f) => require('fs').readFileSync(require('path').join(__dirname, '..', 'public', f), 'utf8');
  const css = ['style', 'depth', 'iso'].map((f) => rd(`css/${f}.css`)).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
  const names = new Set([...(rd('js/emotions.js') + rd('js/chars3d.js')).matchAll(/classList\.(?:add|toggle)\('([\w-]+)'/g)].map((m) => m[1]));
  assert.ok(names.has('av-blink')); assert.ok(css.includes('.avatar-svg.av-blink .av-eyes'));
  for (const n of names) for (const [, sel, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (sel.split(',').some((x) => x.trim() === '.' + n)) assert.ok(!/animation|opacity|filter|visibility/.test(body), `.${n} là hiệu ứng chung, gắn lên nhân vật sẽ làm chớp cả người`);
  }
});

test('Safari: thảm nền và mặt bàn không dùng lớp nghiêng 3D (dễ bị xếp đè lên nhân vật)', () => {
  const fs = require('fs'); const P = require('path').join(__dirname, '..', 'public');
  const css = fs.readFileSync(P + '/css/depth.css', 'utf8');
  assert.match(css, /\.apple #screen-game::before \{ content: none !important; \}/);
  assert.match(css, /\.apple \.ct-table \{ perspective: none; \}/);
  assert.match(css, /\.apple body:not\(\.lite\) \.ct-oval, \.apple body:not\(\.lite\) \.ct-center \{ transform: scaleY/);
  for (const [, f] of css.matchAll(/url\('\.\.\/(img\/[^']+)'\)/g)) assert.ok(fs.existsSync(`${P}/${f}`), f);
});

test('Đổi lượt không làm bàn co giãn: bảng bài giữ chiều cao, lời nhắc luôn chừa chỗ, bàn không theo thanh địa chỉ', () => {
  const rd = (f) => require('fs').readFileSync(require('path').join(__dirname, '..', 'public', f), 'utf8');
  assert.match(rd('css/style.css'), /\.ct-wrap > \.my-panel \{ min-height: var\(--panel-h/);
  assert.match(rd('css/style.css'), /\.ct-wrap \{ min-height: calc\(100svh/);
  assert.match(rd('css/depth.css'), /\.tl-guide \{ min-height: 2\.7em/);
  assert.match(rd('js/ui.js'), /UI\.holdPanel\(root\)/);
  for (const g of ['tienlen', 'phom']) assert.doesNotMatch(rd(`js/games/${g}.js`), /\$\{(tap|o) \? `<p class="tl-guide">/);
});

// Phòng giả: vài người chơi nối vào RoomManager qua "io" giả
function fakeRoom(opts) {
  const { RoomManager } = require('../server/rooms');
  const socks = new Map(); let onConn; let n = 0;
  const io = { sockets: { sockets: socks }, on: (e, f) => { onConn = f; }, to: (r) => ({ emit: (ev, d) => socks.forEach((s) => { if (s.rooms.has(r)) s.emit(ev, d); }) }) };
  const m = new RoomManager(io, opts);
  const connect = (pid) => {
    const s = { id: 's' + ++n, data: {}, rooms: new Set(), h: {}, got: {}, on(e, f) { this.h[e] = f; }, emit(e, d) { this.got[e] = d; }, join(r) { this.rooms.add(r); }, leave(r) { this.rooms.delete(r); } };
    socks.set(s.id, s); onConn(s);
    s.call = (ev, d) => { let res; s.h[ev](d, (r) => { res = r; }); return res; };
    s.drop = () => { socks.delete(s.id); s.h.disconnect(); };
    s.call('hello', { playerId: pid, name: pid, avatar: {} });
    return s;
  };
  return { m, connect };
}

test('Người mất kết nối lâu: máy tạm đi thay, chuyển chủ phòng, quay lại thì chơi tiếp', async () => {
  const { m, connect } = fakeRoom({ awayMs: 30 });
  const a = connect('an'); const b = connect('binh'); const c = connect('chi');
  const { code } = a.call('room:create', { name: 'an', game: 'tienlen' });
  b.call('room:join', { code, name: 'binh' }); c.call('room:join', { code, name: 'chi' });
  assert.ok(a.call('room:start').ok);
  const room = m.rooms.get(code);
  a.drop();
  assert.strictEqual(room.hostId, 'an'); // mới rớt: còn chờ
  await new Promise((r) => setTimeout(r, 70));
  assert.strictEqual(room.hostId, 'binh');
  assert.notStrictEqual(room.game.getState('binh').turn, 'an'); // không kẹt ở lượt người vắng
  assert.ok(b.got['room:state'].players.find((p) => p.id === 'an').away);
  const cards = room.game.getState('an').myHand.length;
  const a2 = connect('an');
  const me = a2.got['room:state'].players.find((p) => p.id === 'an');
  assert.ok(me.connected && !me.away);
  assert.strictEqual(a2.got['game:state'].myHand.length, cards);
  // cả phòng cùng rớt: ván giữ nguyên, không ai bị đi thay
  a2.drop(); b.drop(); c.drop();
  await new Promise((r) => setTimeout(r, 70));
  assert.ok(room.players.every((p) => !p.away));
  m.stop();
});

test('Chủ phòng P2P đang mất mạng thì không coi người khác là vắng mặt', async () => {
  let ok = false;
  const { m, connect } = fakeRoom({ awayMs: 20, canAway: () => ok });
  const a = connect('an'); const b = connect('binh');
  const { code } = a.call('room:create', { name: 'an', game: 'tienlen' });
  b.call('room:join', { code, name: 'binh' }); a.call('room:start'); b.drop();
  await new Promise((r) => setTimeout(r, 60));
  assert.ok(!m.rooms.get(code).players.find((p) => p.id === 'binh').away);
  m.stop();
});

test('Lô tô: tờ dò đúng luật, 300 ván tổng điểm = 0, ai kinh cũng thật sự đủ hàng', () => {
  const { LoTo, makeSheet, STAKE } = require('../server/games/loto');
  for (let seed = 1; seed <= 200; seed++) {
    const sh = makeSheet(seeded(seed));
    assert.ok(sh.every((r) => r.filter(Boolean).length === 5));
    for (let c = 0; c < 9; c++) {
      const col = sh.map((r) => r[c]).filter(Boolean);
      assert.strictEqual(col.length, 5);
      col.forEach((n, i) => { assert.ok(n >= Math.max(1, c * 10) && n <= (c === 8 ? 90 : c * 10 + 9)); if (i) assert.ok(n > col[i - 1]); });
    }
  }
  let total = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const g = new LoTo(mkPlayers(2 + (seed % 9)), { rng: seeded(seed) });
    assert.strictEqual(g.clock(), null);
    g.players.forEach((p) => g.action(p.id, { type: 'ready' }));
    while (g.phase === 'call') {
      const w = g.players.find((p) => g.fullRows(p).length);
      if (w) g.action(w.id, { type: 'kinh' }); else { assert.ok(g.clock().ms > 0); g.tick(); }
    }
    total += g.called.length;
    assert.strictEqual(new Set(g.called).size, g.called.length);
    assert.strictEqual(g.players.reduce((s, p) => s + p.score, 0), 0);
    g.result.winners.forEach((w) => { assert.strictEqual(w.row.length, 5); assert.ok(w.row.every((n) => g.called.includes(n))); });
    assert.strictEqual(g.result.ranking[0].delta, STAKE * (g.players.length - g.result.winners.length));
  }
  assert.ok(total / 300 > 25 && total / 300 < 50, 'số lần bốc trung bình ' + total / 300);
});

test('Lô tô: dò, sót số, kinh cùng, quên hô, hết 90 số', () => {
  const { LoTo } = require('../server/games/loto');
  const g = new LoTo(mkPlayers(3), { rng: seeded(5) });
  const [a, b, c] = g.players;
  const before = JSON.stringify(a.sheet); g.action('p0', { type: 'swap' }); assert.notStrictEqual(JSON.stringify(a.sheet), before);
  g.players.forEach((p) => g.action(p.id, { type: 'ready' }));
  assert.throws(() => g.action('p0', { type: 'swap' })); assert.throws(() => g.action('p0', { type: 'kinh' }), /Chưa đủ/);
  const row = a.sheet[0].filter(Boolean);
  assert.throws(() => g.action('p0', { type: 'mark', n: row[0] }), /chưa ra/);
  // p1 có hàng cũng xong nhờ đúng số cuối; p2 đủ hàng từ trước mà quên hô
  b.sheet[0] = a.sheet[0].slice(); const r2 = c.sheet[0].filter(Boolean);
  g.bag = [...new Set([...r2, ...row.slice(0, 4).filter((n) => !r2.includes(n)), row[4], ...g.bag])];
  while (!g.called.includes(row[4])) g.tick();
  g.action('p0', { type: 'mark', n: row[0] }); g.action('p0', { type: 'mark', n: row[0] });
  assert.deepStrictEqual(g.getState('p0').myMarks, [row[0]]);
  g.action('p1', { type: 'auto', on: true }); assert.ok(g.getState('p1').myMarks.length >= 5);
  assert.throws(() => g.action('p0', { type: 'speed', v: 'fast' }), /chủ phòng/);
  g.action('p0', { type: 'pause', on: true, _host: true }); assert.strictEqual(g.clock(), null);
  const n = g.called.length; g.tick(); assert.strictEqual(g.called.length, n);
  g.action('p0', { type: 'kinh' });
  const late = g.fullRows(c).some((r) => c.sheet[r].includes(row[4]));
  assert.deepStrictEqual(g.result.winners.map((w) => w.id).sort(), late ? ['p0', 'p1', 'p2'] : ['p0', 'p1']);
  assert.ok(!('mySheet' in g.getState('p0').players[1])); // không lộ tờ người khác
  const keep = JSON.stringify(a.sheet); g.action('p2', { type: 'next' }); assert.strictEqual(JSON.stringify(a.sheet), keep);
  g.players.forEach((p) => g.action(p.id, { type: 'ready' }));
  for (let i = 0; i < 90; i++) g.tick();
  assert.strictEqual(g.phase, 'call'); g.tick(); assert.strictEqual(g.phase, 'ended'); assert.strictEqual(g.result.winners.length, 0);
});

test('Lô tô trong phòng: đồng hồ tự bốc số, chạm dò không làm trễ nhịp, cả nhà rớt mạng thì dừng', async () => {
  const { m, connect } = fakeRoom();
  const a = connect('an'); const b = connect('binh');
  const { code } = a.call('room:create', { name: 'an', game: 'loto' }); b.call('room:join', { code, name: 'binh' });
  a.call('room:start'); const room = m.rooms.get(code);
  room.game.clock = () => (room.game.phase === 'call' && !room.game.paused ? { key: room.game.called.length, ms: 40 } : null);
  a.call('game:action', { type: 'ready' }); assert.ok(!room.clockTimer); b.call('game:action', { type: 'ready' });
  const t = room.clockTimer; assert.ok(t); a.call('game:action', { type: 'auto', on: true }); assert.strictEqual(room.clockTimer, t);
  assert.ok(!/clock/.test(m.snapshot(code)));
  await new Promise((r) => setTimeout(r, 150));
  assert.ok(room.game.called.length >= 2); assert.deepStrictEqual(a.got['game:state'].called, room.game.called);
  a.drop(); b.drop(); const n = room.game.called.length; await new Promise((r) => setTimeout(r, 120)); assert.strictEqual(room.game.called.length, n);
  connect('an'); await new Promise((r) => setTimeout(r, 120)); assert.ok(room.game.called.length > n);
  m.stop(); assert.ok(!room.clockTimer);
});

test('Giải đấu: cộng điểm qua từng chặng, đủ ván thì khép chặng, đồng hạng, trao cúp', () => {
  const Cup = require('../server/cup');
  const { GAMES } = require('../server/rooms');
  const plan = Cup.cleanPlan({ games: ['tienlen', 'cangua', 'tienlen', 'x', '__proto__'], rounds: 2 }, GAMES);
  assert.deepStrictEqual(plan, { games: ['tienlen', 'cangua'], rounds: 2, double: true });
  const cup = Cup.create(plan);
  const ps = ['a', 'b', 'c'].map((id) => ({ id, name: id }));
  Cup.beginStage(cup, ps);
  const tl = (gameNo, d) => ({ phase: 'ended', gameNo, result: { ranking: d.map(([id, delta], i) => ({ id, delta, place: i + 1 })) } });
  assert.strictEqual(Cup.tick(cup, { phase: 'playing' }), false);
  assert.strictEqual(Cup.tick(cup, tl(1, [['a', 3], ['b', 0], ['c', -3]])), false);
  assert.strictEqual(Cup.tick(cup, tl(1, [['a', 3], ['b', 0], ['c', -3]])), false); // cùng một ván: không cộng hai lần
  assert.strictEqual(cup.done, 1);
  assert.strictEqual(Cup.tick(cup, tl(2, [['c', 3], ['b', 0], ['a', -3]])), true);
  assert.strictEqual(cup.phase, 'break');
  // a và c cùng 0 điểm, cùng thắng 1 ván: đồng nhất; b không thắng ván nào: hạng 3
  assert.deepStrictEqual(cup.results[0].rows.map((r) => [r.id, r.place, r.gain]).sort(), [['a', 1, 10], ['b', 3, 5], ['c', 1, 10]]);
  cup.stage++; Cup.beginStage(cup, ps.slice(1)); // a vắng chặng cuối
  assert.strictEqual(Cup.tick(cup, { phase: 'ended', roundNo: 1, result: { ranking: [{ id: 'b', delta: 1 }, { id: 'c', delta: 9 }] } }), true);
  assert.strictEqual(cup.phase, 'done');
  assert.deepStrictEqual(Cup.view(cup, ps).table.map((r) => [r.id, r.total]), [['b', 25], ['c', 24], ['a', 10]]); // chặng cuối nhân đôi
  assert.deepStrictEqual(cup.champions, ['b']);
});

test('Giải đấu: chỉ người thật nhận cúp; chơi một mình thì phải hơn máy', () => {
  const Cup = require('../server/cup');
  const run = (order, bots) => {
    const cup = Cup.create({ games: ['cangua'], rounds: 1, double: false });
    const ps = order.map((id) => ({ id, name: id, bot: bots.includes(id) ? 'easy' : null }));
    Cup.beginStage(cup, ps);
    Cup.tick(cup, { phase: 'ended', roundNo: 1, result: { ranking: order.map((id) => ({ id })) } });
    return { champ: cup.champions, table: Cup.view(cup, ps).table.map((r) => [r.id, r.total, r.place]) };
  };
  const r = run(['m', 'a', 'b'], ['m']); // máy nhất, hai người theo sau: người cao điểm nhất nhận cúp
  assert.deepStrictEqual(r, { champ: ['a'], table: [['m', 10, 0], ['a', 7, 1], ['b', 5, 2]] });
  assert.deepStrictEqual(run(['m', 'a'], ['m']).champ, []);
  assert.deepStrictEqual(run(['a', 'm'], ['m']).champ, ['a']);
});

test('Giải đấu trong phòng: đủ mọi game chạy hết giải, đổi chủ phòng / khôi phục giữa giải vẫn giữ điểm', () => {
  const { autoAction, GAMES } = require('../server/rooms');
  const { m, connect } = fakeRoom();
  const a = connect('an'); const b = connect('binh');
  const { code } = a.call('room:create', { name: 'an', game: 'tienlen' });
  b.call('room:join', { code, name: 'binh' });
  let room = m.rooms.get(code);
  assert.ok(b.call('cup:plan', { plan: { games: ['tienlen', 'phom'] } }).error); // chỉ chủ phòng
  a.call('cup:plan', { plan: { games: ['tienlen'] } });
  assert.match(a.call('cup:start').error, /ít nhất 2/);
  const games = Object.keys(GAMES);
  a.call('cup:plan', { plan: { games, rounds: 2 } });
  assert.deepStrictEqual(b.got['room:state'].cupPlan.games, games);
  assert.ok(a.call('cup:start').ok);
  const who = { an: a, binh: b };
  for (let st = 0; st < games.length; st++) {
    assert.strictEqual(room.gameId, games[st]);
    if (games[st] === 'typhu') { assert.ok(a.call('game:action', { type: 'end_game' }).error || room.cup.phase !== 'play'); if (room.cup.phase === 'play') { room.game.finishByWorth(); m.broadcast(room); } }
    for (let k = 0; room.cup.phase === 'play'; k++) {
      assert.ok(k < 20000, games[st] + ' không kết thúc');
      let moved = false;
      for (const id of ['an', 'binh']) { const x = autoAction(room.game, id); if (x) { room.game.action(id, x); m.broadcast(room); moved = true; } if (room.cup.phase !== 'play') break; }
      if (!moved && room.game.clock && room.game.clock()) { room.game.tick(); m.broadcast(room); continue; }
      if (!moved && room.cup.phase === 'play') assert.ok(a.call('game:action', { type: 'next' }).ok, games[st]);
    }
    assert.strictEqual(room.cup.results.length, st + 1);
    assert.strictEqual(room.cup.results[st].rows.length, 2);
    assert.match(a.call('game:action', { type: 'next' }).error, /Chặng này đã xong/);
    if (st < games.length - 1) {
      assert.ok(b.call('cup:next', { from: st }).error);
      a.call('cup:next', { from: st }); a.call('cup:next', { from: st }); // bấm hai lần: chỉ qua một chặng
      assert.strictEqual(room.cup.stage, st + 1);
    }
    if (st === 3) { // máy khác dựng lại phòng từ bản lưu
      const before = JSON.stringify(room.cup); const snap = m.snapshot(code);
      room = m.restore(snap); assert.strictEqual(JSON.stringify(room.cup), before);
      room.players.forEach((p) => { p.connected = true; });
    }
  }
  const v = who.binh.got['room:state'].cup;
  assert.strictEqual(v.phase, 'done'); assert.ok(v.champions.length); assert.strictEqual(v.results.at(-1).mul, 2);
  assert.ok(a.call('room:stop').ok); assert.strictEqual(room.cup, null); assert.ok(room.cupPlan);
  // chốt sớm khi chưa xong ván nào: chặng không tính điểm; người đi rồi vẫn còn trong bảng
  a.call('cup:start'); a.call('cup:cut', { from: 0 });
  assert.strictEqual(room.cup.phase, 'break'); assert.deepStrictEqual(room.cup.results[0].rows, []);
  b.call('room:leave');
  assert.match(a.call('cup:next', { from: 0 }).error, /cần ít nhất/); assert.strictEqual(room.cup.stage, 0);
  assert.ok(a.call('room:addBot', { level: 'easy' }).ok); assert.ok(a.call('cup:next', { from: 0 }).ok);
  assert.ok(a.got['room:state'].cup.table.find((r) => r.id === 'binh'));
  m.stop();
});

test('Điện thoại: phần tử tràn mép không nới bề ngang trang; đổi cỡ bàn 3D phải vẽ lại ngay trong khung', () => {
  const rd = (f) => require('fs').readFileSync(require('path').join(__dirname, '..', f), 'utf8');
  assert.match(rd('public/css/style.css'), /html \{ overflow-x: hidden; \} html body \{ overflow-x: clip; \}/);
  assert.match(rd('src/table3d/index.js'), /anim\.sync\(snap, hints \|\| \{\}\);\s*scene\.repaint\(\);/);
});

test('Nhân vật 3D: gộp chất liệu (Safari nghẽn khi biên dịch nhiều), khung hỏng không được hiện', async () => {
  const imp = (f) => import(require('url').pathToFileURL(require('path').join(__dirname, '..', 'src', 'table3d', f)).href);
  const { pack, lift } = await imp('char-mat.js'); const { Live } = await imp('chars-live.js');
  const L = [[300, 200], [600, 300], [300, 250], [900, 100]].map(([fw, fh]) => ({ fw, fh })); const s = pack(L);
  L.forEach((a, i) => { assert.ok(a.x + a.fw <= s.w && a.y + a.fh <= s.h); L.slice(i + 1).forEach((b) => assert.ok(a.x + a.fw <= b.x || b.x + b.fw <= a.x || a.y + a.fh <= b.y || b.y + b.fh <= a.y, 'ô không chồng nhau')); });
  // chép điểm ảnh: lật dọc, trả màu về dạng chưa nhân độ trong
  const src = new Uint32Array([0xff010203, 0, 0x80402010, 0xff0a0b0c]); const out = new Uint32Array(4); const r = lift(src, 2, 0, 0, 2, 2, out);
  assert.strictEqual(out[2], 0xff010203); assert.strictEqual(out[1], 0xff0a0b0c); assert.strictEqual(out[0] >>> 24, 0x80); assert.strictEqual(out[0] & 255, 31); assert.strictEqual(r.n, 2);
  // khung trống hoặc đen giữa chừng bị bỏ, hình cũ giữ nguyên; đổi thật (kéo dài) thì vẫn được nhận
  global.ImageData = class { constructor(w, h) { this.width = w; this.height = h; this.data = new Uint8ClampedArray(w * h * 4); } }; const had = global.document;
  let shown = 0; const el = { replaceChildren(c) { c.parentNode = el; } }; global.document = { createElement: () => ({ getContext: () => ({ putImageData() { shown++; } }) }) };
  const me = { raw: null, bad: 0, shots: 0, _place() {} }; const st = { el, kind: 'half' }; const go = (v) => { me.raw = new Uint32Array(100).fill(v); Live._show.call(me, { st, fw: 10, fh: 10, x: 0, y: 0 }, 10); };
  try { for (let i = 0; i < 5; i++) go(0xff8090a0); assert.strictEqual(shown, 5); go(0xff000000); go(0); assert.strictEqual(shown, 5); assert.strictEqual(me.bad, 2); go(0xff8090a0); assert.strictEqual(shown, 6); for (let i = 0; i < 5; i++) go(0xff404040); assert.ok(shown > 6); const k = shown; for (let i = 0; i < 9; i++) go(0xff000000); assert.strictEqual(shown, k, 'đen kéo dài cũng không hiện'); } finally { global.document = had; delete global.ImageData; }
});

test('Nhân vật 3D: đối tượng dựng hình (renderer, cảnh, nhóm xoay...) không bị ghi đè tên', () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'src', 'table3d', 'chars.js'), 'utf8');
  const made = [...new Set([...src.matchAll(/this\.(\w+) = new (?:Group|Scene|WebGLRenderer|PerspectiveCamera)\(/g)].map((m) => m[1]))];
  assert.ok(made.length, 'có đối tượng để kiểm tra');
  for (const f of made) assert.strictEqual([...src.matchAll(new RegExp(`this\\.${f} = (?!null)`, 'g'))].length, 1, `this.${f} bị gán lại ở chỗ khác`);
});

test('Bàn 3D: file gói js/table3d-engine.js khớp với mã nguồn src/table3d', () => {
  const fs = require('fs');
  const { build, OUT } = require('../scripts/build-3d.js');
  assert.ok(fs.readFileSync(OUT, 'utf8') === build(), 'Chạy lại: node scripts/build-3d.js');
});
