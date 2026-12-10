// Bảng xếp hạng gia đình: mỗi ván kết thúc, máy này tự ghi lại kết quả của từng người (theo tên).
// Không cần tài khoản hay máy chủ: dữ liệu nằm trong trình duyệt của máy này.
(function () {
  const KEY = 'vct-stats-v1';
  const SEEN_KEY = 'vct-stats-seen';
  const GAMES = { tienlen: 'Tiến Lên', poker: 'Poker', cangua: 'Cá Ngựa', typhu: 'Tỷ Phú', baucua: 'Bầu Cua' };
  // Đơn vị điểm từng game (Tỷ Phú chỉ tính số lần thắng)
  const UNIT = { tienlen: 'điểm', poker: 'chip', cangua: 'điểm', baucua: 'điểm' };

  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* đầy bộ nhớ: bỏ qua */ } };
  const norm = (name) => String(name || '').trim().toLowerCase().replace(/\s+/g, ' ');

  /** Kết quả một ván đã xong: { round, rows: [{id, name, pts, win}] } hoặc null nếu ván chưa xong. */
  function outcome(s) {
    const best = (rk) => Math.max(...rk.map((r) => r.delta || 0));
    switch (s.game) {
      case 'tienlen':
        if (s.phase !== 'ended' || !s.result || !s.result.ranking) return null;
        return { round: s.gameNo, rows: s.result.ranking.map((r) => ({ id: r.id, name: r.name, pts: r.delta || 0, win: r.place === 1 })) };
      case 'poker': {
        if (s.phase !== 'handover' || !s.result || !s.result.ranking) return null;
        const b = best(s.result.ranking);
        return { round: s.handNo, rows: s.result.ranking.map((r) => ({ id: r.id, name: r.name, pts: r.delta || 0, win: r.delta > 0 && r.delta === b })) };
      }
      case 'cangua':
        if (s.phase !== 'ended' || !s.result || !s.result.ranking) return null;
        return { round: s.roundNo, rows: s.result.ranking.map((r) => ({ id: r.id, name: r.name, pts: r.delta || 0, win: !!r.winner })) };
      case 'baucua': {
        if (s.phase !== 'result' || !s.result || !s.result.ranking) return null;
        const b = best(s.result.ranking);
        return { round: s.roundNo, rows: s.result.ranking.map((r) => ({ id: r.id, name: r.name, pts: r.delta || 0, win: r.delta > 0 && r.delta === b })) };
      }
      case 'typhu':
        if (s.phase !== 'ended' || !s.winner || !s.ranking) return null;
        return { round: 1, rows: s.ranking.map((r) => ({ id: r.id, name: r.name, pts: 0, win: r.id === s.winner })) };
      default:
        return null;
    }
  }

  /**
   * Gọi mỗi lần nhận trạng thái game. Ghi một lần cho mỗi ván (kể cả khi tải lại trang).
   * room.players cho biết ai là máy (không xếp hạng máy) và hình nhân vật.
   */
  function record(s, room) {
    const o = outcome(s);
    if (!o || !room) return false;
    const sig = `${room.code}|${s.game}|${o.round}|${o.rows.map((r) => `${r.id}:${r.pts}:${r.win ? 1 : 0}`).join(',')}`;
    const seen = load(SEEN_KEY, []);
    if (seen.includes(sig)) return false;
    seen.push(sig);
    save(SEEN_KEY, seen.slice(-300));
    const db = load(KEY, { people: {} });
    const t = Date.now();
    for (const r of o.rows) {
      const rp = (room.players || []).find((p) => p.id === r.id);
      if (!rp || rp.bot) continue;
      const k = norm(r.name);
      if (!k) continue;
      const person = db.people[k] || (db.people[k] = { name: r.name, games: {} });
      person.name = r.name;
      if (rp.avatar) person.avatar = rp.avatar;
      person.last = t;
      const g = person.games[s.game] || (person.games[s.game] = { played: 0, wins: 0, pts: 0 });
      g.played++;
      if (r.win) g.wins++;
      g.pts += r.pts;
    }
    save(KEY, db);
    return true;
  }

  /** Danh sách xếp hạng cho một game (hoặc 'all'): nhiều lần thắng nhất trước, rồi tới điểm. */
  function table(game) {
    const db = load(KEY, { people: {} });
    const rows = Object.values(db.people).map((p) => {
      const gs = game === 'all' ? Object.values(p.games) : [p.games[game]].filter(Boolean);
      const played = gs.reduce((a, g) => a + g.played, 0);
      const wins = gs.reduce((a, g) => a + g.wins, 0);
      const pts = game === 'all' ? null : gs.reduce((a, g) => a + g.pts, 0);
      return { name: p.name, avatar: p.avatar, played, wins, pts, rate: played ? wins / played : 0 };
    }).filter((r) => r.played > 0);
    rows.sort((a, b) => (b.wins - a.wins) || (b.rate - a.rate) || ((b.pts || 0) - (a.pts || 0)) || (b.played - a.played));
    return rows;
  }

  function html(game) {
    const rows = table(game);
    const tabs = [['all', 'Tất cả'], ...Object.entries(GAMES)].map(([id, n]) =>
      `<button class="lb-tab ${id === game ? 'on' : ''}" data-lb="${id}">${n}</button>`).join('');
    if (!rows.length) {
      return `<div class="lb-tabs">${tabs}</div><p class="lb-empty">Chưa có ván nào được ghi${game === 'all' ? '' : ` cho ${GAMES[game]}`}.<br>Chơi xong một ván cùng cả nhà (hoặc với máy) là bảng tự cập nhật.</p>`;
    }
    const medal = ['🥇', '🥈', '🥉'];
    const unit = UNIT[game];
    const sign = (x) => `${x > 0 ? '+' : ''}${UI.money(x)}`;
    return `<div class="lb-tabs">${tabs}</div>
      <ol class="lb-list">${rows.map((r, i) => `
        <li class="lb-row ${i < 3 ? 'top' + (i + 1) : ''}">
          <span class="lb-rank">${medal[i] || i + 1}</span>
          <span class="lb-av">${r.avatar ? Avatar.svg(r.avatar, { size: i === 0 ? 52 : 40 }) : ''}</span>
          <span class="lb-name"><b>${UI.esc(r.name)}</b><small>${r.played} ván · thắng ${Math.round(r.rate * 100)}%</small></span>
          <span class="lb-wins"><b>${r.wins}</b><small>lần thắng</small></span>
          ${unit ? `<span class="lb-pts ${r.pts > 0 ? 'up' : r.pts < 0 ? 'down' : ''}">${sign(r.pts)}<small>${unit}</small></span>` : ''}
        </li>`).join('')}</ol>
      <p class="lb-note">Lưu trên máy này. Người chơi được nhận theo tên — giữ nguyên tên mỗi lần chơi nhé. Máy (🤖) không được xếp hạng.</p>`;
  }

  function clear() { save(KEY, { people: {} }); }

  window.Stats = { record, table, html, clear, outcome };
})();
