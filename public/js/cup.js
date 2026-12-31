// Giải đấu gia đình — phần giao diện: chọn chặng ở phòng chờ, bảng điểm giữa các chặng, bục trao cúp.
// Luật và điểm nằm ở server/cup.js; ở đây chỉ vẽ lại những gì phòng gửi về (room.cup, room.cupPlan).
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => UI.esc(s);
  const PRESETS = [
    { id: 'nhanh', name: '⚡ Nhanh', games: ['tienlen', 'baucua', 'xidach'], rounds: 2 },
    { id: 'bai', name: '🃏 Cao thủ bài', games: ['tienlen', 'samloc', 'phom', 'poker'], rounds: 3 },
    { id: 'du', name: '🎉 Đủ món', games: ['tienlen', 'baucua', 'phom', 'xidach', 'cangua'], rounds: 2 },
    { id: 'dong', name: '👨‍👩‍👧‍👦 Đông người', games: ['loto', 'baucua', 'xidach'], rounds: 2 },
  ];
  const ROUNDS = [1, 2, 3, 5];
  const LONG = { cangua: 1, typhu: 1 }; // ván dài, mỗi chặng một ván (khớp ONE_ROUND ở server/cup.js)
  const MEDAL = ['🥇', '🥈', '🥉'];
  let c = null; // công cụ mượn của app.js
  let seen = ''; // trạng thái giải đã xử lý (id:chặng:pha)
  let timer = 0;
  let drawn = '';

  const init = (o) => { c = o; };
  const idle = (room) => !!(room && room.cup && room.cup.phase !== 'play');
  const icon = (g) => ART.gameIcon(g) || c.icons[g].icon;
  const short = (g) => ({ tienlen: 'Tiến Lên', samloc: 'Sâm Lốc', poker: 'Poker', cangua: 'Cá Ngựa', typhu: 'Tỷ Phú', baucua: 'Bầu Cua', xidach: 'Xì Dách', phom: 'Phỏm', oanquan: 'Ô Ăn Quan', loto: 'Lô Tô' })[g];

  // ---------- Phòng chờ ----------
  const setPlan = (plan) => { if (plan) c.store.set('vct-cup-plan', JSON.stringify(plan)); return c.emit('cup:plan', { plan }); };
  const fits = (g, n) => c.max[g] >= n;
  function firstPlan(n) {
    let p = null;
    try { p = JSON.parse(c.store.get('vct-cup-plan')); } catch (e) { /* chưa có */ }
    if (!p || !Array.isArray(p.games) || !p.games.length) p = { games: PRESETS[0].games, rounds: PRESETS[0].rounds, double: true };
    return { ...p, games: p.games.filter((g) => c.max[g] >= n) };
  }
  function toggle(room, g) {
    const p = room.cupPlan;
    const has = p.games.includes(g);
    setPlan({ ...p, games: has ? p.games.filter((x) => x !== g) : [...p.games, g] });
  }

  function lobby(room, n) {
    const plan = room.cupPlan;
    const host = c.isHost();
    $('mode-tabs').classList.toggle('hidden', !host && !plan);
    $('mode-tabs').innerHTML = host
      ? `<button class="mode-tab ${plan ? '' : 'on'}" data-mode="one" aria-pressed="${!plan}">🎲 Chơi từng game</button><button class="mode-tab ${plan ? 'on' : ''}" data-mode="cup" aria-pressed="${!!plan}">🏆 Giải đấu</button>`
      : '<span class="mode-tab on">🏆 Chủ phòng đang mở giải đấu gia đình</span>';
    $('room-pick-title').textContent = plan ? 'Các chặng của giải (chạm để thêm / bỏ)' : 'Chọn trò chơi';
    if (plan && !host) $('room-pick-title').textContent = 'Các chặng của giải';
    $('btn-room-rules').classList.toggle('hidden', !!plan);
    $('cup-setup').classList.toggle('hidden', !plan);
    if (!plan) return;
    $('room-game-picker').querySelectorAll('[data-game]').forEach((b) => {
      const g = b.dataset.game;
      const k = plan.games.indexOf(g);
      b.classList.toggle('active', k >= 0);
      b.classList.toggle('over', !fits(g, n));
      if (k >= 0) b.insertAdjacentHTML('beforeend', `<i class="go-no">${k + 1}</i>`);
      if (!fits(g, n)) { b.disabled = !host || k < 0; b.querySelector('.go-desc').textContent = `Chỉ tối đa ${c.max[g]} người`; }
    });
    const last = plan.games[plan.games.length - 1];
    const total = plan.games.reduce((s, g) => s + (LONG[g] ? 1 : plan.rounds), 0);
    const opts = ROUNDS.map((r) => `<button class="cup-chip ${r === plan.rounds ? 'on' : ''}" data-rounds="${r}" ${host ? '' : 'disabled'}>${r}</button>`).join('');
    $('cup-setup').innerHTML = `
      ${host ? `<div class="cup-line"><span>Chọn nhanh</span><div class="cup-chips">${PRESETS.map((p) => `<button class="cup-chip" data-preset="${p.id}">${p.name}</button>`).join('')}</div></div>` : ''}
      <div class="cup-line"><span>Số ván mỗi chặng</span><div class="cup-chips">${opts}</div></div>
      <button class="cup-double ${plan.double ? 'on' : ''}" data-double role="switch" aria-checked="${plan.double}" ${host ? '' : 'disabled'}><span>🔥 Chặng cuối nhân đôi điểm${plan.double && plan.games.length > 1 ? ` <b>(${short(last)})</b>` : ''}</span><i></i></button>
      <p class="cup-note">${plan.games.length ? `<b>${plan.games.length} chặng · ${total} ván.</b> ` : ''}Mỗi chặng: nhất 10 điểm, nhì 7, ba 5, tư 4… Ai nhiều điểm nhất được cúp 🏆 (máy có điểm nhưng không nhận cúp)${plan.games.some((g) => LONG[g]) ? '<br>Cá Ngựa và Tỷ Phú là ván dài nên mỗi chặng chỉ một ván; chủ phòng bấm ☰ để chốt sớm được.' : ''}</p>`;
  }

  function startButton(btn, room, n) {
    const p = room.cupPlan;
    const over = p.games.find((g) => !fits(g, n));
    btn.disabled = n < 2 || p.games.length < 2 || !!over;
    btn.textContent = p.games.length < 2 ? 'Chọn ít nhất 2 chặng' : n < 2 ? 'Cần thêm 1 người nữa' : over ? `${short(over)} chỉ tối đa ${c.max[over]} người — bỏ bớt nhé` : `🏆 Khai mạc giải ${p.games.length} chặng`;
  }

  // ---------- Bảng điểm / trao cúp ----------
  const avatarOf = (r, opts) => {
    const p = c.room().players.find((x) => x.id === r.id);
    return Avatar.svg((p && p.avatar) || r.avatar || {}, opts);
  };
  function trackHTML(cup) {
    return `<ol class="cup-track">${cup.stages.map((s, i) => {
      const past = i < cup.stage || (i === cup.stage && cup.phase !== 'play');
      return `<li class="${past ? 'past' : i === cup.stage ? 'now' : ''}" title="${c.names[s.game]}"><span class="ct-ic">${icon(s.game)}</span><small>${short(s.game)}</small>${i === cup.stages.length - 1 && cup.double ? '<b>×2</b>' : ''}</li>`;
    }).join('')}</ol>`;
  }
  /** Bảng tổng: mỗi người một hàng; res = kết quả chặng vừa xong (để hiện điểm cộng). */
  function tableHTML(cup, res) {
    const got = new Map(((res && res.rows) || []).map((r) => [r.id, r]));
    return `<ol class="lb-list cup-list">${cup.table.map((r) => {
      const g = got.get(r.id);
      const sub = res && res.rows.length ? (g ? `${['nhất', 'nhì', 'ba'][g.place - 1] || 'hạng ' + g.place} chặng này` : 'không chơi chặng này') : r.golds ? `nhất ${r.golds} chặng` : '';
      return `<li class="lb-row ${r.place && r.place <= 3 && r.total ? 'top' + r.place : ''} ${r.id === c.me ? 'me' : ''}" data-id="${r.id}">
        <span class="lb-rank">${r.total && r.place ? MEDAL[r.place - 1] || r.place : '–'}</span>
        <span class="lb-av">${avatarOf(r, { size: 40 })}</span>
        <span class="lb-name"><b>${esc(r.name)}</b><small>${sub}</small></span>
        ${g ? `<span class="cup-gain">+${g.gain}</span>` : ''}
        <span class="cup-total"><b data-total="${r.total}" data-gain="${g ? g.gain : 0}">${r.total}</b><small>điểm</small></span></li>`;
    }).join('')}</ol>`;
  }
  function podiumHTML(cup) {
    const top = cup.table.filter((r) => r.place && !r.bot).slice(0, 3);
    const spots = [top[1], top[0], top[2]].filter(Boolean);
    return `<div class="cup-podium">${spots.map((r) => `<div class="cp-spot p${Math.min(3, r.place)}">
      ${r.place === 1 ? '<span class="cp-crown">👑</span>' : ''}
      <div class="cp-fig">${avatarOf(r, { size: r.place === 1 ? 118 : 92, full: true })}</div>
      <div class="cp-step"><b>${esc(r.name)}</b><span>${MEDAL[r.place - 1]}</span><small>${r.total} điểm</small></div></div>`).join('')}</div>`;
  }
  function matrixHTML(cup) {
    if (!cup.results.length) return '';
    return `<div class="cup-matrix"><table><thead><tr><th></th>${cup.results.map((x) => `<th title="${c.names[x.game]}"><span class="ct-ic">${icon(x.game)}</span></th>`).join('')}<th>Tổng</th></tr></thead><tbody>${cup.table.map((r) => `<tr class="${r.id === c.me ? 'me' : ''}"><th>${esc(r.name)}</th>${cup.results.map((x) => { const g = x.rows.find((y) => y.id === r.id); return `<td class="${g && g.place === 1 ? 'gold' : ''}">${g ? g.gain : '–'}</td>`; }).join('')}<td><b>${r.total}</b></td></tr>`).join('')}</tbody></table></div>`;
  }

  function bodyHTML(room) {
    const cup = room.cup;
    const host = c.isHost();
    const boss = room.players.find((p) => p.id === room.hostId);
    const wait = (t) => `<p class="cup-wait">⏳ Đang chờ chủ phòng${boss ? ` (${esc(boss.name)})` : ''} ${t}…</p>`;
    if (cup.phase === 'done') {
      const names = cup.champions.map((id) => cup.table.find((r) => r.id === id).name);
      return `${names.length ? `<p class="cup-champ">${names.length > 1 ? 'Đồng vô địch' : 'Nhà vô địch'}<b>${names.map(esc).join(' & ')}</b></p>${podiumHTML(cup)}` : `<p class="cup-champ">${cup.results.some((x) => x.rows.length) ? 'Lần này máy nhiều điểm hơn' : 'Giải kết thúc mà chưa xong ván nào'}<b>Chưa ai có cúp 😅</b></p>`}
        ${matrixHTML(cup)}
        ${host ? '<button class="btn btn-primary btn-big" data-cup="close">Về phòng chờ</button>' : wait('đưa cả nhà về phòng chờ')}`;
    }
    if (cup.phase === 'break') {
      const res = cup.results[cup.results.length - 1];
      const next = cup.stages[cup.stage + 1];
      const dbl = cup.double && cup.stage + 2 === cup.stages.length;
      const n = room.players.filter((p) => !p.left).length;
      return `${trackHTML(cup)}
        <p class="cup-lead">Xong chặng ${cup.stage + 1} — <b>${short(res.game)}</b>${res.rows.length ? '' : ' (bỏ qua, không tính điểm)'}</p>
        ${tableHTML(cup, res)}
        <div class="cup-next"><span class="ct-ic">${icon(next.game)}</span><div><small>Chặng tiếp theo${dbl ? ' — chặng cuối!' : ''}</small><b>${c.names[next.game]}</b><small>${next.rounds} ván${dbl ? ' · 🔥 nhân đôi điểm' : ''}</small></div></div>
        ${host ? `${n < 2 ? '<button class="btn btn-secondary btn-big" data-cup="bot">🤖 Thêm một máy để chơi tiếp</button>' : ''}<button class="btn btn-primary btn-big" data-cup="next" ${n < 2 ? 'disabled' : ''}>▶ Vào chặng ${cup.stage + 2}</button>` : wait('mở chặng tiếp theo')}`;
    }
    const now = cup.stages[cup.stage];
    return `${trackHTML(cup)}
      <p class="cup-lead">Đang đấu chặng ${cup.stage + 1}: <b>${short(now.game)}</b> · xong ${cup.done}/${now.rounds} ván</p>
      ${tableHTML(cup, null)}${cup.results.length ? matrixHTML(cup) : ''}`;
  }

  const visible = () => !$('cup-modal').classList.contains('hidden');
  function draw() {
    const room = c.room();
    const html = bodyHTML(room);
    if (html === drawn && $('cup-body').firstChild) return false;
    drawn = html;
    $('cup-title').textContent = room.cup.phase === 'done' ? '🏆 Lễ trao cúp' : '🏆 Giải đấu gia đình';
    $('cup-body').innerHTML = html;
    return true;
  }
  const calm = () => UI.isLite() || matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Lần đầu hiện bảng sau một chặng: điểm chạy từ số cũ lên, các hàng trượt từ thứ hạng cũ sang thứ hạng mới. */
  function playRows() {
    const list = $('cup-body').querySelector('.cup-list');
    if (!list || calm()) return;
    const rows = [...list.children];
    const num = (li) => { const b = li.querySelector('[data-total]'); return { b, to: +b.dataset.total, from: b.dataset.total - b.dataset.gain }; };
    const old = rows.slice().sort((a, b) => num(b).from - num(a).from);
    const top = rows.map((r) => r.offsetTop);
    rows.forEach((li, i) => {
      const { b, to, from } = num(li);
      const dy = top[old.indexOf(li)] - top[i];
      if (dy) li.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 700, delay: 1100, easing: 'cubic-bezier(.3,1.2,.4,1)', fill: 'backwards' });
      if (to === from) return;
      const gain = li.querySelector('.cup-gain');
      if (gain) gain.animate([{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.35)', offset: 0.6 }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 200 + i * 60, fill: 'backwards' });
      const t0 = performance.now() + 500;
      b.textContent = from;
      const step = (t) => { const k = Math.max(0, Math.min(1, (t - t0) / 600)); b.textContent = Math.round(from + (to - from) * k); if (k < 1 && b.isConnected) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  function open(first) {
    const room = c.room();
    if (!room || !room.cup) return { ok: false };
    clearTimeout(timer);
    drawn = '';
    draw();
    c.closeModals();
    c.openModal('cup-modal');
    $('cup-modal').querySelector('.modal-box').scrollTop = 0;
    if (first === true) {
      if (room.cup.phase === 'break') { UI.sfx('fanfare'); playRows(); }
      if (room.cup.phase === 'done' && room.cup.champions.length) {
        UI.sfx('win');
        if (!calm()) { FX.confetti({ count: 140 }); setTimeout(() => visible() && FX.confetti({ count: 90 }), 1300); }
      }
    }
    return { ok: true };
  }

  /** Mỗi lần phòng gửi trạng thái: tự mở bảng điểm khi xong chặng, đóng khi vào chặng mới. */
  function update(room) {
    const cup = room.cup;
    if (!cup) { clearTimeout(timer); seen = ''; if (visible()) $('cup-modal').classList.add('hidden'); return; }
    if (cup.phase === 'done') Stats.recordCup(cup);
    const key = `${cup.id}:${cup.stage}:${cup.phase}`;
    if (key === seen) { if (visible()) draw(); return; }
    const live = seen.startsWith(cup.id) || cup.phase === 'play'; // đang ngồi chơi (không phải vừa tải lại trang)
    seen = key;
    clearTimeout(timer);
    if (cup.phase === 'play') {
      $('cup-modal').classList.add('hidden');
      if (!cup.done) setTimeout(() => FX.banner(`Chặng ${cup.stage + 1}/${cup.stages.length}`, { sub: `${short(cup.stages[cup.stage].game)}${cup.double && cup.stage + 1 === cup.stages.length ? ' · nhân đôi điểm!' : ''}`, duration: 1900 }), 250);
      return;
    }
    // để cả nhà kịp nhìn kết quả ván cuối trên bàn rồi mới lên bảng điểm
    const show = () => { if (window.Replay && Replay.active) { timer = setTimeout(show, 1000); return; } open(true); };
    timer = setTimeout(show, live ? 4500 : 500);
  }

  const cut = () => {
    const cup = c.room() && c.room().cup;
    if (!cup) return;
    const msg = cup.done ? `Chốt chặng này sau ${cup.done} ván đã xong?` : 'Chưa xong ván nào — bỏ qua chặng này, không tính điểm?';
    if (confirm(msg)) c.emit('cup:cut', { from: cup.stage });
  };

  document.addEventListener('click', async (e) => {
    const t = e.target.closest('[data-mode], [data-preset], [data-rounds], [data-double], [data-cup]');
    if (!t || !c || !c.room() || t.disabled) return;
    const room = c.room();
    const n = room.players.filter((p) => !p.left).length;
    const d = t.dataset;
    if (d.cup) {
      if (!room.cup) return;
      t.disabled = true;
      if (d.cup === 'next') await c.emit('cup:next', { from: room.cup.stage });
      if (d.cup === 'close') await c.emit('room:stop');
      if (d.cup === 'bot') await c.emit('room:addBot', { level: 'medium' });
      t.disabled = false;
      return;
    }
    if (!c.isHost() || room.playing) return;
    if (d.mode) { if ((d.mode === 'cup') !== !!room.cupPlan) setPlan(d.mode === 'cup' ? firstPlan(n) : null); return; }
    const plan = room.cupPlan;
    if (!plan || !t.closest('#cup-setup')) return;
    if (d.preset) { const p = PRESETS.find((x) => x.id === d.preset); setPlan({ ...plan, rounds: p.rounds, games: p.games.filter((g) => fits(g, n)) }); }
    if (d.rounds) setPlan({ ...plan, rounds: +d.rounds });
    if ('double' in d) setPlan({ ...plan, double: !plan.double });
  });

  window.Cup = { init, idle, lobby, startButton, toggle, update, open, cut };
})();
