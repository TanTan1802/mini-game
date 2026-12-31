'use strict';
// Giải đấu gia đình: chơi lần lượt nhiều game ("chặng") trong cùng một phòng, mỗi chặng vài ván,
// cuối chặng xếp hạng rồi đổi ra điểm giải. Toàn bộ là dữ liệu thường (JSON) nằm trong room.cup
// nên đi theo bản lưu phòng: tải lại trang hay đổi chủ phòng giữa giải đều giữ nguyên điểm.

const POINTS = [10, 7, 5, 4, 3, 2, 1]; // hạng 1, 2, 3… của một chặng; hạng sau nữa: 0
const ONE_ROUND = new Set(['cangua', 'typhu']); // ván dài: mỗi chặng chỉ một ván
const ROUNDS = [1, 2, 3, 5];
const MAX_STAGES = 10;

const roundsOf = (cup, i) => (ONE_ROUND.has(cup.games[i]) ? 1 : cup.rounds);

/** Làm sạch cách bố trí giải do chủ phòng gửi lên. */
function cleanPlan(plan, GAMES) {
  const games = Array.isArray(plan && plan.games) ? plan.games.filter((g) => typeof g === 'string' && Object.prototype.hasOwnProperty.call(GAMES, g)) : [];
  return {
    games: [...new Set(games)].slice(0, MAX_STAGES),
    rounds: ROUNDS.includes(plan && plan.rounds) ? plan.rounds : 3,
    double: !(plan && plan.double === false),
  };
}

function create(plan) {
  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    games: plan.games, rounds: plan.rounds, double: plan.double && plan.games.length > 1,
    stage: 0, phase: 'play', // play: đang đấu · break: xong chặng, chờ sang chặng sau · done: trao cúp
    done: 0, lastRound: null, sum: {}, // chặng đang đấu: số ván đã tính, ván vừa tính, điểm cộng dồn
    results: [], // từng chặng đã xong: { game, rounds, rows: [{ id, place, gain, pts, wins }] }
    people: {}, // id -> { name, bot, avatar, total, golds }
    champions: [],
  };
}

/** Vào một chặng: ghi tên những người ngồi chơi chặng này. */
function beginStage(cup, players) {
  Object.assign(cup, { phase: 'play', done: 0, lastRound: null, sum: {} });
  for (const p of players) {
    const old = cup.people[p.id];
    cup.people[p.id] = { total: 0, golds: 0, ...old, name: p.name, bot: !!p.bot, avatar: p.avatar };
    cup.sum[p.id] = { pts: 0, wins: 0 };
  }
}

/** Kết quả ván vừa xong: { round, rows: [{ id, pts, win }] } hoặc null nếu ván còn đang chơi. */
function outcome(game, id) {
  const byOrder = (list) => list.map((r, i) => ({ id: r.id, pts: list.length - i, win: i === 0 }));
  if (id === 'typhu') return game.phase === 'ended' && game.ranking ? { round: 1, rows: byOrder(game.ranking) } : null;
  const over = { poker: 'handover', phom: 'result', baucua: 'result', xidach: 'result' }[id] || 'ended';
  if (game.phase !== over || !game.result || !game.result.ranking) return null;
  const rk = game.result.ranking;
  const round = game.gameNo || game.handNo || game.roundNo;
  if (id === 'cangua') return { round, rows: byOrder(rk) };
  const best = Math.max(...rk.map((r) => r.delta || 0));
  return { round, rows: rk.map((r) => ({ id: r.id, pts: r.delta || 0, win: r.place ? r.place === 1 : best > 0 && r.delta === best })) };
}

/** Xếp hạng có đồng hạng: gán place cho danh sách theo hàm so sánh. */
function rank(list, cmp) {
  list.sort(cmp);
  list.forEach((r, i) => { r.place = i && cmp(list[i - 1], r) === 0 ? list[i - 1].place : i + 1; });
  return list;
}

/**
 * Bảng điểm chung: nhiều điểm trước, bằng điểm thì ai nhất nhiều chặng hơn.
 * Thứ hạng chỉ xếp giữa người thật (máy có điểm nhưng place = 0); một người chơi với toàn máy thì xếp chung, phải hơn máy mới nhất.
 */
function standings(cup) {
  const cmp = (a, b) => b.total - a.total || b.golds - a.golds || a.bot - b.bot;
  const all = Object.entries(cup.people).map(([id, p]) => ({ id, total: p.total, golds: p.golds, bot: p.bot ? 1 : 0, place: 0 })).sort(cmp);
  const humans = all.filter((r) => !r.bot);
  rank(humans.length > 1 ? humans : all, cmp);
  return all.map(({ bot, ...r }) => r);
}

/** Khép chặng: đổi thứ hạng ra điểm giải. Chưa xong ván nào thì chặng không tính điểm. */
function closeStage(cup) {
  const last = cup.stage === cup.games.length - 1;
  const mul = last && cup.double ? 2 : 1;
  const rows = cup.done
    ? rank(Object.entries(cup.sum).map(([id, s]) => ({ id, pts: s.pts, wins: s.wins })), (a, b) => b.pts - a.pts || b.wins - a.wins)
    : [];
  for (const r of rows) {
    r.gain = (POINTS[r.place - 1] || 0) * mul;
    cup.people[r.id].total += r.gain;
    if (r.place === 1) cup.people[r.id].golds++;
  }
  cup.results.push({ game: cup.games[cup.stage], rounds: cup.done, mul, rows });
  cup.phase = last ? 'done' : 'break';
  if (last) cup.champions = cup.results.some((x) => x.rows.length) ? standings(cup).filter((r) => r.place === 1 && !cup.people[r.id].bot).map((r) => r.id) : [];
}

/** Gọi sau mỗi nước đi: ván vừa xong thì cộng điểm, đủ số ván thì khép chặng. Trả về true nếu vừa khép chặng. */
function tick(cup, game) {
  if (!cup || !game || cup.phase !== 'play') return false;
  const o = outcome(game, cup.games[cup.stage]);
  if (!o || o.round === cup.lastRound) return false;
  cup.lastRound = o.round;
  cup.done++;
  for (const r of o.rows) {
    const s = cup.sum[r.id];
    if (s) { s.pts += r.pts; s.wins += r.win ? 1 : 0; }
  }
  if (cup.done < roundsOf(cup, cup.stage)) return false;
  closeStage(cup);
  return true;
}

/** Phần gửi cho các máy (hình nhân vật chỉ kèm cho người không còn trong phòng). */
function view(cup, players) {
  if (!cup) return null;
  const here = new Set(players.map((p) => p.id));
  return {
    id: cup.id, stage: cup.stage, phase: cup.phase, done: cup.done, double: cup.double, champions: cup.champions, results: cup.results,
    stages: cup.games.map((game, i) => ({ game, rounds: roundsOf(cup, i) })),
    table: standings(cup).map((r) => {
      const p = cup.people[r.id];
      return { ...r, name: p.name, bot: p.bot, ...(here.has(r.id) ? {} : { avatar: p.avatar }) };
    }),
  };
}

module.exports = { POINTS, ROUNDS, cleanPlan, create, beginStage, closeStage, tick, standings, view, outcome };
