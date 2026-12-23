// Giao diện Bầu Cua Tôm Cá — bàn 6 ô linh vật, đĩa + bát úp 3 xúc xắc, nhà cái xoay vòng
(function () {
  const GOURD = `<svg class="bc-gourd" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M30 13c-7 2-10 8-7 14-9 3-14 10-14 18 0 11 10 16 23 16s23-5 23-16c0-8-5-15-14-18 3-6 0-12-7-14z" fill="#f4c64f" stroke="#8a5a12" stroke-width="2.2"/>
    <path d="M30 13c0-4 1-7 3-9" stroke="#6b4a12" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M33 8c5-6 13-5 15-1-6 0-10 2-13 5z" fill="#52b04f" stroke="#2f6e2d" stroke-width="1.2"/>
    <ellipse cx="22" cy="44" rx="5" ry="8" fill="#fff" opacity=".35"/><ellipse cx="27" cy="22" rx="2.5" ry="4" fill="#fff" opacity=".35"/>
    <path d="M23 27c5 2 13 2 18 0" stroke="#8a5a12" stroke-width="1.6" fill="none" opacity=".6"/></svg>`;
  const SYMS = [
    { id: 'bau', name: 'Bầu', art: GOURD },
    { id: 'cua', name: 'Cua', art: '🦀' },
    { id: 'tom', name: 'Tôm', art: '🦐' },
    { id: 'ca', name: 'Cá', art: '🐟' },
    { id: 'ga', name: 'Gà', art: '🐓' },
    { id: 'nai', name: 'Nai', art: '🦌' },
  ];
  const BY_ID = Object.fromEntries(SYMS.map((x) => [x.id, x]));
  const art = (id) => `<span class="bc-art">${BY_ID[id] ? BY_ID[id].art : '?'}</span>`;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* bỏ qua */ } },
  };
  const LIFT_MS = 650;

  let chip = Number(store.get('vct-bc-chip')) || 1;
  let lastPhase = null;
  let lastRound = null;
  let prevScores = null;

  function render(root, s, ctx) {
    const me = s.players.find((p) => p.id === ctx.me);
    const dealer = s.players.find((p) => p.dealer);
    const iDeal = !!(me && me.dealer);
    const canBet = !!(me && !me.dealer && !me.ready && s.phase === 'bet' && !ctx.spectator);
    const myOpen = iDeal && s.phase === 'open' && !ctx.spectator;
    const shaken = lastPhase === 'bet' && s.phase === 'open';
    const opened = lastPhase === 'open' && s.phase === 'result';
    const newRound = lastRound !== null && s.roundNo !== lastRound;
    const left = s.maxBet - (me ? me.total : 0);
    if (!s.chips.includes(chip)) chip = 1;
    const count = (id) => (s.dice ? s.dice.filter((d) => d === id).length : 0);
    const waiting = s.players.filter((p) => !p.dealer && !p.ready);

    // ---- Dòng hướng dẫn ----
    let status;
    if (s.phase === 'bet') {
      if (canBet) status = me.total ? `👉 Đã đặt <b>${me.total}/${s.maxBet}</b> điểm — đặt thêm hoặc bấm <b>Chốt cược</b>` : `👉 Chọn mệnh giá rồi <b>chạm vào linh vật</b> để đặt (tối đa ${s.maxBet} điểm)`;
      else if (iDeal) status = `🎩 Bạn là <b>nhà cái</b> — chờ mọi người đặt cược (${waiting.length} người chưa chốt)`;
      else status = `⏳ Đã chốt — chờ ${waiting.map((p) => UI.esc(p.name)).join(', ') || 'nhà cái'}…`;
    } else if (s.phase === 'open') {
      status = myOpen ? '👉 Bát đã lắc xong — <b>chạm vào bát</b> để mở!' : `🥣 ${UI.esc(dealer.name)} đang mở bát…`;
    } else {
      const d = me ? me.delta : 0;
      status = `Bát ra: <b>${s.dice.map((x) => BY_ID[x].name).join(' · ')}</b>${me ? ` — bạn ${d > 0 ? `thắng <b class="up">+${d}</b>` : d < 0 ? `thua <b class="down">${d}</b>` : 'hoà'}` : ''}`;
    }

    // ---- 6 ô linh vật ----
    const tiles = SYMS.map((x) => {
      const mine = me && me.bets[x.id];
      const others = s.players.filter((p) => p.id !== ctx.me && p.bets[x.id]);
      const k = count(x.id);
      const hit = s.phase === 'result' && k > 0;
      const miss = s.phase === 'result' && !k;
      return `<div class="bc-tile t-${x.id} ${canBet ? 'can' : ''} ${hit ? 'hit' : ''} ${miss ? 'miss' : ''}" data-key="tile-${x.id}" data-sym="${x.id}" ${canBet ? `role="button" aria-label="Đặt ${chip} điểm vào ${x.name}"` : ''}>
        ${art(x.id)}<span class="bc-name">${x.name}</span>
        ${hit ? `<span class="bc-times" data-key="x">×${k}</span>` : ''}
        <div class="bc-bets" data-key="bets">${others.map((p) => `<span class="bc-ob" data-key="ob-${p.id}" title="${UI.esc(p.name)}">${ctx.avatar(p.id, 22)}<b>${p.bets[x.id]}</b></span>`).join('')}</div>
        ${mine ? `<span class="bc-mine" data-key="mine" data-bump="${mine}"><i class="chip red solo"></i>${mine}${canBet ? `<button class="bc-unbet" data-unbet="${x.id}" aria-label="Rút cược ${x.name}">✕</button>` : ''}</span>` : ''}
      </div>`;
    }).join('');

    // ---- Đĩa + bát ----
    const covered = s.phase !== 'result';
    const dice = [0, 1, 2].map((i) => `<div class="bc-die" data-key="die${i}" style="--i:${i}">${s.dice ? art(s.dice[i]) : ''}</div>`).join('');
    const plate = `<div class="bc-plate-wrap" data-key="plate">
      <div class="bc-plate"><div class="bc-dice">${dice}</div></div>
      <div class="bc-bowl ${covered ? '' : 'lifted'} ${myOpen ? 'tap' : ''}" data-key="bowl" ${myOpen ? 'data-act="open" role="button" aria-label="Mở bát"' : ''}><span class="bc-bowl-band"></span></div>
      ${myOpen ? '<div class="bc-open-hint" data-key="hint">Chạm để mở bát</div>' : ''}
    </div>`;

    // ---- Nút đặt cược ----
    let controls = '';
    if (canBet) {
      controls = `<div class="bc-controls" data-key="ctl">
        <div class="bc-chips" data-key="chips">${s.chips.map((v) => `<button class="bc-chip v${v} ${v === chip ? 'on' : ''}" data-chip="${v}" ${v > left ? 'disabled' : ''} aria-label="Mệnh giá ${v}">${v}</button>`).join('')}
          <span class="bc-left" data-key="left">Còn <b>${left}</b>/${s.maxBet}</span>
          ${me.total ? '<button class="btn btn-ghost btn-small" data-act="clear" data-key="clr">Xoá</button>' : ''}</div>
        <div class="bc-btns" data-key="btns">
          ${s.canRepeat && !me.total ? '<button class="btn btn-secondary" data-act="repeat" data-key="rep">↺ Như ván trước</button>' : ''}
          <button class="btn btn-primary btn-big ${me.total ? 'pulse' : ''}" data-act="ready" data-key="ready">✔ ${me.total ? `Chốt cược (${me.total} điểm)` : 'Không đặt, chốt luôn'}</button>
        </div></div>`;
    }

    const hist = s.hist.length ? `<div class="bc-hist" data-key="hist"><span class="muted">Mấy ván trước:</span>${s.hist.slice().reverse().map((r, i) => `<span class="bc-hrow" data-key="h${s.hist.length - i}">${r.map(art).join('')}</span>`).join('')}</div>` : '';

    UI.render(root, `
      <div class="status-banner ${canBet || myOpen ? 'my-turn' : ''}">${status}</div>
      <div class="bc-layout">
        <div class="bc-main">
          <div class="bc-top" data-key="top">${plate}
            <div class="bc-dealer" data-key="dealer">${ctx.figure ? ctx.figure(dealer.id, 70) : ctx.avatar(dealer.id, 56)}<span>🎩 Nhà cái<br><b>${UI.esc(dealer.name)}</b></span></div>
          </div>
          <div class="bc-board" id="bc-board" data-key="board">${tiles}</div>
          ${controls}
        </div>
        <div class="bc-side">
          ${s.phase === 'result' && s.result ? resultHTML(s, ctx) : ''}
          <div class="cn-players bc-players">
            ${s.players.map((p) => `
              <div class="cn-player ${p.dealer ? 'turn' : ''}" data-key="pl-${p.id}">
                <span class="cn-av">${ctx.avatar(p.id, 34)}</span>
                <b class="grow">${UI.esc(p.name)}${p.id === ctx.me ? ' (bạn)' : ''}</b>
                ${p.dealer ? '<span class="mini-tag gold">🎩 Nhà cái</span>' : s.phase === 'bet' ? `<span class="mini-tag ${p.ready ? 'ok' : ''}">${p.ready ? `✓ ${p.total}đ` : '⏳ đang đặt'}</span>` : `<span class="mini-tag">${p.total}đ</span>`}
                <span class="cn-score ${p.score > 0 ? 'up' : p.score < 0 ? 'down' : ''}" data-bump="${p.score}">${p.score > 0 ? '+' : ''}${p.score}đ</span>
              </div>`).join('')}
          </div>
          ${hist}
          ${UI.logHTML(s.log)}
        </div>
      </div>
    `);

    // ---- Hiệu ứng ----
    const bowl = root.querySelector('[data-key="bowl"]');
    if (shaken && bowl && !UI.reducedMotion) {
      UI.sfx('dice');
      bowl.animate([0, 1, 2, 3, 4, 5, 6, 7, 0].map((k, i, a) => ({ transform: `translate(${i === a.length - 1 ? 0 : (k % 2 ? 7 : -7)}px, ${i % 3 ? -4 : 0}px) rotate(${i === a.length - 1 ? 0 : (k % 2 ? 4 : -4)}deg)` })), { duration: 900, easing: 'ease-in-out' });
    }
    if (window.Table3D) Table3D.preload();
    if (opened) {
      UI.sfx('land');
      // Xúc xắc 3D: mở bát thì 3 viên nảy nhẹ, xoay về mặt kết quả (giữ đúng độ nghiêng của từng viên)
      const dieEls = [...root.querySelectorAll('.bc-die')];
      const faces = SYMS.map((x) => (x.id === 'bau' ? { svg: GOURD } : { text: x.art }));
      const used3d = window.Table3D && s.dice && Table3D.dice(dieEls.map((el, i) => {
        const m = getComputedStyle(el).transform;
        const mm = m && m !== 'none' ? m.match(/matrix\(([^)]+)\)/) : null;
        const ang = mm ? Math.atan2(Number(mm[1].split(',')[1]), Number(mm[1].split(',')[0])) : 0;
        return { el, value: SYMS.findIndex((x) => x.id === s.dice[i]) + 1, faces, mode: 'settle', delay: 180 + i * 110, duration: 560, rz: -ang };
      }));
      if (!used3d) root.querySelectorAll('.bc-die').forEach((d, i) => d.animate([{ transform: 'scale(.4) rotate(-40deg)', opacity: 0 }, { transform: 'scale(1.15) rotate(6deg)', opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 1 }],
        { duration: 420, delay: 180 + i * 110, easing: 'cubic-bezier(.3,.7,.4,1.3)', fill: 'backwards' }));
      const board = root.querySelector('#bc-board');
      setTimeout(() => {
        const dl = root.querySelector('[data-key="dealer"]');
        s.players.filter((p) => !p.dealer && p.delta).forEach((p, i) => {
          const row = root.querySelector(`[data-key="pl-${p.id}"]`);
          if (p.delta > 0) FX.coins(dl, row, { count: Math.min(6, 2 + p.delta), delay: i * 120 });
          else FX.coins(row, dl, { count: Math.min(6, 2 - p.delta), delay: i * 120 });
        });
        const triple = s.dice[0] === s.dice[1] && s.dice[1] === s.dice[2];
        if (me && !me.dealer && me.delta >= 6) { FX.banner('THẮNG ĐẬM!', { sub: `+${me.delta} điểm`, duration: 1600 }); FX.confetti(); UI.sfx('fanfare'); UI.buzz('win'); }
        else if (triple) FX.banner('BA CON GIỐNG NHAU!', { sub: BY_ID[s.dice[0]].name + ' · ' + BY_ID[s.dice[0]].name + ' · ' + BY_ID[s.dice[0]].name, duration: 1500 });
        else if (me && me.delta > 0) UI.buzz('hit');
        if (board) FX.zoom(board);
      }, LIFT_MS);
    }
    // Điểm thay đổi: số bay lên ở dòng người chơi
    if (opened && prevScores && !newRound) {
      s.players.forEach((p) => {
        const d = p.score - (prevScores[p.id] ?? p.score);
        const row = root.querySelector(`[data-key="pl-${p.id}"]`);
        if (!d || !row) return;
        const f = document.createElement('div');
        f.className = 'money-float ' + (d > 0 ? 'up' : 'down');
        f.textContent = `${d > 0 ? '+' : ''}${d} điểm`;
        f.style.animationDelay = `${LIFT_MS + 300}ms`;
        f.style.opacity = '0';
        row.appendChild(f);
        setTimeout(() => f.remove(), LIFT_MS + 2100);
      });
    }
    prevScores = Object.fromEntries(s.players.map((p) => [p.id, p.score]));
    lastPhase = s.phase;
    lastRound = s.roundNo;

    // ---- Thao tác ----
    if (canBet) {
      root.querySelectorAll('.bc-tile[data-sym]').forEach((t) => (t.onclick = (e) => {
        if (e.target.closest('[data-unbet]')) return;
        if (chip > left) { UI.toast ? UI.toast(`Chỉ còn ${left} điểm để đặt`) : null; return; }
        UI.sfx('chip');
        FX.chips(root.querySelector('[data-key="chips"] .on') || t, t, { count: 1, seed: chip });
        ctx.act({ type: 'bet', sym: t.dataset.sym, amount: chip });
      }));
      root.querySelectorAll('[data-unbet]').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); ctx.act({ type: 'unbet', sym: b.dataset.unbet }); }));
      root.querySelectorAll('[data-chip]').forEach((b) => (b.onclick = () => { chip = Number(b.dataset.chip); store.set('vct-bc-chip', chip); render(root, s, ctx); }));
      ['repeat', 'clear', 'ready'].forEach((t) => {
        const b = root.querySelector(`[data-act="${t}"]`);
        if (b) b.onclick = () => { b.disabled = true; ctx.act({ type: t }); };
      });
    }
    const ob = root.querySelector('[data-act="open"]');
    if (ob) ob.onclick = () => { ob.removeAttribute('data-act'); ctx.act({ type: 'open' }); };
    const nb = root.querySelector('[data-act="next"]');
    if (nb) nb.onclick = () => { nb.disabled = true; ctx.act({ type: 'next' }); };
  }

  function resultHTML(s, ctx) {
    const sign = (x) => `${x > 0 ? '+' : ''}${x}`;
    const items = (r) => (r.items || []).map((it) => `<span class="${it.pts > 0 ? 'up' : 'down'}">${UI.esc(it.label)} <b>${sign(it.pts)}</b></span>`).join('');
    return `<div class="result-box cn-result" data-key="res-${s.roundNo}">
      <h3>Kết quả ván ${s.roundNo}</h3>
      <table class="score-table">
        <thead><tr><th>Người chơi</th><th>Ván này</th><th>Tổng</th></tr></thead>
        <tbody>${s.result.ranking.map((r) => `
          <tr class="${r.id === ctx.me ? 'me' : ''}">
            <td>${r.dealer ? '🎩 ' : ''}<b>${UI.esc(r.name)}</b> <span class="muted">${r.dealer ? 'nhà cái' : r.bet ? `đặt ${r.bet}` : 'không đặt'}</span><div class="items" style="margin-top:4px">${items(r)}</div></td>
            <td class="pts ${r.delta > 0 ? 'up' : r.delta < 0 ? 'down' : ''}">${sign(r.delta)}</td>
            <td class="pts">${sign(r.total)}</td>
          </tr>`).join('')}</tbody>
      </table>
      ${ctx.spectator ? '' : '<button class="btn btn-primary btn-big" data-act="next">🔄 Ván mới</button>'}
    </div>`;
  }

  window.GameViews.baucua = { render };
})();
