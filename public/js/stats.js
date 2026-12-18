// Bảng xếp hạng gia đình: mỗi ván kết thúc, máy này tự ghi lại kết quả của từng người (theo tên).
// Đồng bộ giữa các máy: mỗi ván là một "sự kiện" có mã giống hệt nhau trên mọi máy cùng chơi ván đó
// (mã phòng + số ván + điểm từng người), nên khi các máy gửi bảng cho nhau, gộp lại không bị trùng.
// Cả nhà vào cùng một phòng là bảng tự gộp; không cần tài khoản hay máy chủ riêng.
(function () {
  const KEY = 'vct-stats-v2';
  const OLD_KEY = 'vct-stats-v1';
  const GAMES = { tienlen: 'Tiến Lên', samloc: 'Sâm Lốc', poker: 'Poker', cangua: 'Cá Ngựa', typhu: 'Tỷ Phú', baucua: 'Bầu Cua', xidach: 'Xì Dách', phom: 'Phỏm', oanquan: 'Ô Ăn Quan' };
  // Đơn vị điểm từng game (Tỷ Phú chỉ tính số lần thắng)
  const UNIT = { tienlen: 'điểm', samloc: 'điểm', poker: 'chip', cangua: 'điểm', baucua: 'điểm', xidach: 'điểm', phom: 'điểm', oanquan: 'điểm' };
  // Loại sự kiện không phải ván chơi: lì xì Tết (mỗi người mỗi ngày một lần — mã theo tên + ngày nên nhiều máy không cộng trùng)
  const LIXI = 'lixi';
  const MAX_KEEP = 1500; // số ván giữ lại trên máy
  const MAX_SHARE = 600; // số ván gửi cho máy khác mỗi lần

  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* đầy bộ nhớ: bỏ qua */ } };
  const norm = (name) => String(name || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const cleanName = (s) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 16);
  const empty = () => ({ v: 2, events: {}, avatars: {}, cleared: 0 });

  // ---------- Dữ liệu ----------
  // events[sig] = { t, g, r: [[tên, điểm, số lần thắng, số ván]] }  (ván thường: số ván = 1, thắng = 0/1)
  // avatars[tên chuẩn hoá] = { a: cấu hình nhân vật, t }
  let db = null;
  function data() {
    if (db) return db;
    db = load(KEY, null);
    if (!db || db.v !== 2) {
      db = empty();
      // Chuyển bảng cũ (chỉ có tổng) thành sự kiện "tổng cũ" riêng của máy này
      const old = load(OLD_KEY, null);
      if (old && old.people) {
        const dev = Math.random().toString(36).slice(2, 8);
        for (const [k, p] of Object.entries(old.people)) {
          for (const [g, s] of Object.entries(p.games || {})) {
            if (s.played > 0) db.events[`old:${dev}:${k}:${g}`] = { t: p.last || 1, g, r: [[p.name, s.pts || 0, s.wins || 0, s.played]] };
          }
          if (p.avatar) db.avatars[k] = { a: p.avatar, t: p.last || 1 };
        }
      }
      persist();
    }
    return db;
  }
  function persist() {
    const ev = Object.entries(db.events);
    if (ev.length > MAX_KEEP) {
      ev.sort((a, b) => b[1].t - a[1].t);
      db.events = Object.fromEntries(ev.slice(0, MAX_KEEP));
    }
    save(KEY, db);
  }

  /** Kết quả một ván đã xong: { round, rows: [{id, name, pts, win}] } hoặc null nếu ván chưa xong. */
  function outcome(s) {
    const best = (rk) => Math.max(...rk.map((r) => r.delta || 0));
    switch (s.game) {
      case 'oanquan':
        if (s.phase !== 'ended' || !s.result || !s.result.ranking) return null;
        return { round: s.roundNo, rows: s.result.ranking.map((r) => ({ id: r.id, name: r.name, pts: r.delta || 0, win: r.id === s.result.winner })) };
      case 'phom':
        if (s.phase !== 'result' || !s.result || !s.result.ranking) return null;
        return { round: s.roundNo, rows: s.result.ranking.map((r) => ({ id: r.id, name: r.name, pts: r.delta || 0, win: r.place === 1 })) };
      case 'tienlen':
      case 'samloc':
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
      case 'baucua': case 'xidach': {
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
    const d = data();
    const sig = `${room.code}|${s.game}|${o.round}|${o.rows.map((r) => `${r.id}:${r.pts}:${r.win ? 1 : 0}`).join(',')}`;
    if (d.events[sig]) return false;
    const t = Math.max(Date.now(), d.cleared + 1); // ván ghi sau khi xoá bảng luôn mới hơn mốc xoá
    const rows = [];
    for (const r of o.rows) {
      const rp = (room.players || []).find((p) => p.id === r.id);
      if (!rp || rp.bot || !norm(r.name)) continue;
      rows.push([cleanName(r.name), r.pts, r.win ? 1 : 0, 1]);
      if (rp.avatar) d.avatars[norm(r.name)] = { a: rp.avatar, t };
    }
    d.events[sig] = { t, g: s.game, r: rows }; // ván toàn máy cũng ghi (rỗng) để khỏi xét lại
    persist();
    return rows.length > 0;
  }

  // ---------- Đồng bộ giữa các máy ----------
  /** Gói dữ liệu gửi cho các máy khác trong phòng (các ván gần nhất). */
  function exportData() {
    const d = data();
    const ev = Object.entries(d.events).filter(([, e]) => e.r.length && e.t > d.cleared).sort((a, b) => b[1].t - a[1].t).slice(0, MAX_SHARE);
    return { v: 2, cleared: d.cleared, events: Object.fromEntries(ev), avatars: d.avatars };
  }

  const num = (x, lo, hi, dflt) => { const n = Number(x); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : dflt; };
  /** Gộp dữ liệu từ máy khác (không tin tưởng: kiểm tra từng trường). Trả về số ván mới thêm vào. */
  function merge(inc) {
    if (!inc || inc.v !== 2 || typeof inc.events !== 'object') return 0;
    const d = data();
    let added = 0;
    const cleared = num(inc.cleared, 0, Date.now() + 60000, 0);
    if (cleared > d.cleared) {
      d.cleared = cleared;
      for (const e of Object.values(d.events)) if (e.t <= cleared) e.r = []; // giữ mã ván để không ghi lại
    }
    const entries = Object.entries(inc.events).slice(0, MAX_SHARE);
    for (const [sig, e] of entries) {
      if (typeof sig !== 'string' || sig.length > 300 || d.events[sig] || !e || !(GAMES[e.g] || e.g === LIXI) || !Array.isArray(e.r)) continue;
      if (e.g === LIXI && (!/^lixi\|\d{4}-\d{2}-\d{2}\|/.test(sig) || e.r.length !== 1 || !Array.isArray(e.r[0]) || !(Number(e.r[0][1]) > 0 && Number(e.r[0][1]) <= 200))) continue;
      const t = num(e.t, 1, Date.now() + 60000, 0);
      if (!t || t <= d.cleared) continue;
      const rows = e.r.slice(0, 10).map((r) => Array.isArray(r) && [cleanName(r[0]), Math.round(num(r[1], -1e7, 1e7, 0)), Math.round(num(r[2], 0, 1e4, 0)), Math.round(num(r[3], 1, 1e4, 1))])
        .filter((r) => r && norm(r[0]) && r[2] <= r[3]);
      if (!rows.length) continue;
      d.events[sig] = { t, g: e.g, r: rows };
      added++;
    }
    if (inc.avatars && typeof inc.avatars === 'object') {
      for (const [k, v] of Object.entries(inc.avatars).slice(0, 200)) {
        if (!v || typeof v !== 'object' || k.length > 20 || !v.a || typeof v.a !== 'object') continue;
        const t = num(v.t, 0, Date.now() + 60000, 0);
        if (!d.avatars[k] || d.avatars[k].t < t) d.avatars[k] = { a: window.Avatar ? Avatar.normalize(v.a) : v.a, t };
      }
    }
    persist();
    return added;
  }

  // ---------- Lì xì Tết ----------
  /** Ghi lì xì hôm nay của `name` (mỗi tên mỗi ngày một lần). Trả về false nếu đã nhận rồi. */
  function addLixi(name, day, amt, avatar) {
    if (!norm(name)) return false;
    const d = data();
    const sig = `lixi|${day}|${norm(name)}`;
    if (d.events[sig] && d.events[sig].r.length) return false;
    const t = Math.max(Date.now(), d.cleared + 1);
    d.events[sig] = { t, g: LIXI, r: [[cleanName(name), Math.round(amt), 0, 1]] };
    if (avatar) d.avatars[norm(name)] = { a: avatar, t };
    persist();
    return true;
  }
  /** Lì xì `name` đã nhận ngày `day` (số điểm) hoặc 0. */
  function lixiOf(name, day) {
    const e = data().events[`lixi|${day}|${norm(name)}`];
    return e && e.r.length ? e.r[0][1] : 0;
  }

  // ---------- Bảng ----------
  /**
   * Danh sách xếp hạng cho một game (hoặc 'all'): nhiều lần thắng nhất trước, rồi tới điểm.
   * range = [từ, tới) (mốc thời gian) để chỉ tính các ván trong khoảng đó — dùng cho bảng Tết.
   */
  function table(game, range) {
    const d = data();
    const people = {};
    for (const e of Object.values(d.events)) {
      if (e.t <= d.cleared) continue;
      if (range && (e.t < range[0] || e.t >= range[1])) continue;
      if (e.g === LIXI) {
        if (!range) continue; // lì xì chỉ tính trong bảng Tết
      } else if (game !== 'all' && e.g !== game) continue;
      for (const [name, pts, wins, played] of e.r) {
        const k = norm(name);
        const p = people[k] || (people[k] = { name, played: 0, wins: 0, pts: 0, t: 0, lixi: 0, byGame: {} });
        if (e.t >= p.t) { p.name = name; p.t = e.t; }
        if (e.g === LIXI) { p.lixi += pts; continue; }
        p.played += played;
        p.wins += wins;
        p.pts += pts;
        const g = p.byGame[e.g] || (p.byGame[e.g] = { played: 0, wins: 0, pts: 0 });
        g.played += played; g.wins += wins; g.pts += pts;
      }
    }
    const rows = Object.entries(people).map(([k, p]) => ({
      name: p.name, avatar: d.avatars[k] && d.avatars[k].a, played: p.played, wins: p.wins,
      pts: game === 'all' ? null : p.pts, rate: p.played ? p.wins / p.played : 0, lixi: p.lixi, byGame: p.byGame,
    })).filter((r) => r.played > 0 || r.lixi > 0);
    rows.sort((a, b) => (b.wins - a.wins) || (b.rate - a.rate) || ((b.pts || 0) - (a.pts || 0)) || (b.played - a.played));
    return rows;
  }

  // ---------- Tết: danh hiệu + tổng kết ----------
  /** Danh hiệu dịp Tết từ bảng các ván trong mùa Tết. Mỗi danh hiệu: { icon, title, why, name, avatar }. */
  function titles(rows) {
    const out = [];
    const best = (list, score, min) => {
      const c = list.filter((r) => score(r) > 0 && (!min || min(r)));
      if (!c.length) return null;
      c.sort((a, b) => score(b) - score(a) || b.played - a.played);
      return c[0];
    };
    const add = (icon, title, r, why) => { if (r) out.push({ icon, title, name: r.name, avatar: r.avatar, why }); };
    let r = best(rows, (x) => x.wins);
    add('👑', 'Thần bài Tết', r, r && `${r.wins} lần thắng`);
    for (const [g, n] of Object.entries(GAMES)) {
      r = best(rows, (x) => (x.byGame[g] ? x.byGame[g].wins : 0), (x) => x.byGame[g] && x.byGame[g].played >= 3);
      add({ tienlen: '🃏', samloc: '🎴', poker: '♠️', cangua: '🐴', typhu: '🏠', baucua: '🦀', xidach: '🂡', phom: '🀄', oanquan: '🪨' }[g], `Vua ${n}`, r, r && `${r.byGame[g].wins}/${r.byGame[g].played} ván thắng`);
    }
    r = best(rows, (x) => (x.byGame.baucua ? x.byGame.baucua.pts : 0) + (x.byGame.xidach ? x.byGame.xidach.pts : 0));
    add('💰', 'Thần Tài', r, r && `lãi ${(r.byGame.baucua ? r.byGame.baucua.pts : 0) + (r.byGame.xidach ? r.byGame.xidach.pts : 0)} điểm Bầu Cua + Xì Dách`);
    r = best(rows, (x) => x.rate, (x) => x.played >= 10);
    add('🍀', 'Tay đỏ nhất', r, r && `thắng ${Math.round(r.rate * 100)}% số ván`);
    r = best(rows, (x) => x.played);
    add('🎲', 'Chăm chơi nhất', r, r && `${r.played} ván`);
    r = best(rows, (x) => x.lixi);
    add('🧧', 'Lộc nhất nhà', r, r && `lì xì +${r.lixi}`);
    return out;
  }

  function tetHTML() {
    const info = window.Season && window.Season.tetInfo();
    if (!info || !info.recent) return '<p class="lb-empty">Bảng Tết mở vào dịp Tết Nguyên Đán.</p>';
    const rows = table('all', [info.start, info.end]);
    const fmt = (t) => new Date(t + 7 * 36e5).toISOString().slice(5, 10).split('-').reverse().join('/');
    const head = `<div class="tet-head"><span class="tet-year">${info.icon}</span><div><b>Tết ${info.name} ${info.year}</b><small>Các ván từ ${fmt(info.start)} tới hết mùng 15 (${fmt(info.end - 864e5)})${info.active ? '' : ' — đã kết thúc'}</small></div></div>`;
    if (!rows.length) return `${head}<p class="lb-empty">Chưa có ván nào trong dịp Tết.<br>Chơi cùng cả nhà để giành danh hiệu <b>👑 Thần bài Tết</b>!</p>`;
    const ts = titles(rows);
    const medal = ['🥇', '🥈', '🥉'];
    rows.sort((a, b) => (b.wins - a.wins) || (b.rate - a.rate) || (b.lixi - a.lixi));
    return `${head}
      <div class="tet-titles">${ts.map((x) => `<div class="tet-title"><span class="tt-icon">${x.icon}</span>${x.avatar ? Avatar.svg(x.avatar, { size: 34 }) : ''}<span><small>${x.title}</small><b>${UI.esc(x.name)}</b><i>${UI.esc(x.why)}</i></span></div>`).join('')}</div>
      <ol class="lb-list tet-list">${rows.map((r, i) => `
        <li class="lb-row ${i < 3 ? 'top' + (i + 1) : ''}">
          <span class="lb-rank">${medal[i] || i + 1}</span>
          <span class="lb-av">${r.avatar ? Avatar.svg(r.avatar, { size: 40 }) : ''}</span>
          <span class="lb-name"><b>${UI.esc(r.name)}</b><small>${r.played} ván · thắng ${Math.round(r.rate * 100)}%</small></span>
          <span class="lb-wins"><b>${r.wins}</b><small>lần thắng</small></span>
          <span class="lb-pts up">${r.lixi ? `🧧+${r.lixi}` : '—'}<small>lì xì</small></span>
        </li>`).join('')}</ol>`;
  }

  function html(game) {
    const info = window.Season && window.Season.tetInfo && window.Season.tetInfo();
    const tetTab = info && info.recent ? `<button class="lb-tab tet ${game === 'tet' ? 'on' : ''}" data-lb="tet">🧧 Tết ${info.name}</button>` : '';
    if (game === 'tet') {
      const tabs = tetTab + [['all', 'Tất cả'], ...Object.entries(GAMES)].map(([id, n]) => `<button class="lb-tab" data-lb="${id}">${n}</button>`).join('');
      return `<div class="lb-tabs">${tabs}</div>${tetHTML()}
        <p class="lb-note">🔄 Bảng Tết cũng tự gộp giữa các máy khi cả nhà vào cùng một phòng.</p>`;
    }
    const rows = table(game).filter((r) => r.played > 0);
    const tabs = tetTab + [['all', 'Tất cả'], ...Object.entries(GAMES)].map(([id, n]) =>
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
      <p class="lb-note">🔄 Bảng <b>tự gộp</b> giữa các máy khi mọi người vào cùng một phòng — ai chơi ở máy nào cũng được tính chung. Người chơi được nhận theo tên, giữ nguyên tên mỗi lần chơi nhé. Máy (🤖) không được xếp hạng.</p>`;
  }

  /** Xoá bảng: các máy khác cũng xoá theo ở lần gộp tới (không ai "hồi sinh" ván cũ). */
  function clear() {
    const d = data();
    d.cleared = Date.now();
    for (const e of Object.values(d.events)) e.r = []; // giữ mã ván để không ghi lại
    persist();
  }

  // Dùng cho test: đọc lại từ bộ nhớ
  function reload() { db = null; }

  window.Stats = { record, table, html, clear, outcome, exportData, merge, reload, GAMES, addLixi, lixiOf, titles };
})();
