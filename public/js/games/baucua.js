// Giao diện Bầu Cua Tôm Cá — bàn 6 ô linh vật, đĩa + bát úp 3 xúc xắc, nhà cái xoay vòng
(function () {
  const GOURD = `<svg class="bc-gourd" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M30 13c-7 2-10 8-7 14-9 3-14 10-14 18 0 11 10 16 23 16s23-5 23-16c0-8-5-15-14-18 3-6 0-12-7-14z" fill="#f4c64f" stroke="#8a5a12" stroke-width="2.2"/>
    <path d="M30 13c0-4 1-7 3-9" stroke="#6b4a12" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M33 8c5-6 13-5 15-1-6 0-10 2-13 5z" fill="#52b04f" stroke="#2f6e2d" stroke-width="1.2"/>
    <ellipse cx="22" cy="44" rx="5" ry="8" fill="#fff" opacity=".35"/><ellipse cx="27" cy="22" rx="2.5" ry="4" fill="#fff" opacity=".35"/>
    <path d="M23 27c5 2 13 2 18 0" stroke="#8a5a12" stroke-width="1.6" fill="none" opacity=".6"/></svg>`;
  // Năm linh vật còn lại vẽ cùng nét với quả bầu (emoji mỗi máy mỗi khác, có máy còn thiếu)
  const pic = (body) => `<svg class="bc-gourd" viewBox="0 0 64 64" aria-hidden="true">${body}</svg>`;
  const eye = (x, y, r = 2.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#3a1a10" stroke-width="1"/><circle cx="${x + 0.3}" cy="${y + 0.2}" r="${r * 0.48}" fill="#17191f"/>`;
  const CRAB = pic(`<g fill="none" stroke="#8c1f16" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 42L8 45L6 51M19 47L12 52L12 57M47 42L56 45L58 51M45 47L52 52L52 57M17 36L10 31M47 36L54 31"/></g>
    <path d="M10 32C2 27 2 15 11 11C10 16 12 18 14 19C16 17 18 15 17 10C24 15 22 28 12 32ZM54 32C62 27 62 15 53 11C54 16 52 18 50 19C48 17 46 15 47 10C40 15 42 28 52 32Z" fill="#e8492f" stroke="#8c1f16" stroke-width="2" stroke-linejoin="round"/>
    <path d="M26 30V23M38 30V23" stroke="#8c1f16" stroke-width="2.6"/><path d="M13 40C13 31 21 27 32 27S51 31 51 40S42 54 32 54S13 49 13 40Z" fill="#e8492f" stroke="#8c1f16" stroke-width="2.2"/>
    <path d="M18 37C20 32 26 30.4 32 30.4" stroke="#ffb199" stroke-width="3" fill="none" stroke-linecap="round"/>${eye(26, 21.5, 3.2)}${eye(38, 21.5, 3.2)}<path d="M26 44Q32 48.5 38 44" stroke="#8c1f16" stroke-width="2.2" fill="none" stroke-linecap="round"/>`);
  const SHRIMP = pic(`<path d="M17 21C6 17 5 8 9 4M20 19C13 13 15 6 20 4" stroke="#b5431c" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M28 40L24 47M34 42L32 49M40 41L41 48" stroke="#b5431c" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M12 26C14 17 26 13 37 15C51 18 59 29 55 42C54 47 50 51 46 53L41 45C45 42 46 38 44 35C41 31 34 34 26 35C18 35.600 12 32 12 26Z" fill="#ff8f5a" stroke="#b5431c" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M46 53C47 58 43 61 37 60C38 57 37 55 34 54C36 50 39 47 41 45Z" fill="#ffb27f" stroke="#b5431c" stroke-width="2" stroke-linejoin="round"/>
    <path d="M30 15C27 21 27 29 30 34.500M39 16C37 22 37 28 40 33M48 21C44 25 43 30 45 35M54 30C50 31 47 34 45 38" stroke="#b5431c" stroke-width="1.8" fill="none"/>
    <path d="M17 21Q22 17.600 27 17.600" stroke="#ffd9bd" stroke-width="2.400" fill="none" stroke-linecap="round"/>${eye(19, 26, 2.8)}`);
  const FISH = pic(`<path d="M44 32L59 19C57 27 57 37 59 46Z" fill="#2f7fc0" stroke="#1c4a78" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M22 20C26 11 35 10 40 13C37 16 37 19 38 22ZM27 45C29 52 35 53 38 51C36 48 36 46 37 44Z" fill="#2f7fc0" stroke="#1c4a78" stroke-width="2" stroke-linejoin="round"/>
    <path d="M4 33C9 22 20 17 30 18C39 19 45 26 49 32.500C45 40 39 46 30 47C20 48 9 43 4 33Z" fill="#58b1ea" stroke="#1c4a78" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M6 35C14 42 32 43 46 35C41 42 36 46 30 47C20 48 10 43 6 35Z" fill="#d8f1ff" opacity=".85"/><path d="M20 21C24 28 24 37 20 44" stroke="#1c4a78" stroke-width="1.800" fill="none"/>
    <path d="M27 27Q30 30 27 33M33 26Q36 29 33 32M33 34Q36 37 33 40M39 29Q42 32 39 35" stroke="#1c4a78" stroke-width="1.600" fill="none" stroke-linecap="round"/>${eye(13, 29.5, 3)}<path d="M5 34Q9 36.500 12 35" stroke="#1c4a78" stroke-width="1.600" fill="none"/>`);
  const ROOSTER = pic(`<path d="M44 38C46 26 52 16 60 15C58 20 60 21 62 23C57 26 60 28 61 32C54 33 53 42 46 46Z" fill="#1f6b52" stroke="#123c30" stroke-width="2" stroke-linejoin="round"/>
    <path d="M28 53V60H23M37 53V60H32" stroke="#d98a12" stroke-width="2.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M14 21C14 14 25 11 28 19C30 27 36 32 48 34C50 45 42 54 31 54C19 54 13 45 15 35C16 30 14 26 14 21Z" fill="#d9622b" stroke="#6e2a10" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M14 21C14 14 25 11 28 19C28.500 25 27 30 24 33L21 30L18.500 34L15 31C16 27 14 25 14 21Z" fill="#f4b73c" stroke="#6e2a10" stroke-width="1.600" stroke-linejoin="round"/>
    <path d="M27 38C32 36 40 37 44 40C41 47 32 48 27 38Z" fill="#8e3514" stroke="#6e2a10" stroke-width="1.600"/>
    <path d="M14 16C10 11 13 7 16 9C16 4 21 3 22 8C25 5 29 8 27 14C23 11.500 17 12 14 16Z" fill="#d42a2a" stroke="#7a1212" stroke-width="1.800" stroke-linejoin="round"/>
    <path d="M14 19L6 22L14 25Z" fill="#f2b21e" stroke="#8a5a12" stroke-width="1.600" stroke-linejoin="round"/><path d="M13 25C10 28 12 32 14.500 31C16.500 30 16 27 15 25Z" fill="#d42a2a" stroke="#7a1212" stroke-width="1.400"/>${eye(19, 19, 2.3)}`);
  const DEER = pic(`<g fill="none" stroke="#6b4423" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"><path d="M25 23C19 18 16 12 17 4M18.500 13L10 10M21 18L12 18M39 23C45 18 48 12 47 4M45.500 13L54 10M43 18L52 18"/></g>
    <path d="M22 28C14 22 8 24 7 27C10 33 16 35 22 34ZM42 28C50 22 56 24 57 27C54 33 48 35 42 34Z" fill="#c98a4b" stroke="#6b4423" stroke-width="2" stroke-linejoin="round"/>
    <path d="M20 30C20 22 26 20 32 20S44 22 44 30C44 38 41 42 40 50C39 57 36 60 32 60S25 57 24 50C23 42 20 38 20 30Z" fill="#c98a4b" stroke="#6b4423" stroke-width="2.2"/>
    <path d="M25 48C26 43 38 43 39 48C39 55 36 58.600 32 58.600S25 55 25 48Z" fill="#f6e3c3"/><ellipse cx="32" cy="49" rx="4.200" ry="3" fill="#3a2414"/><path d="M32 52V54.500M29 55.500Q32 57 35 55.500" stroke="#6b4423" stroke-width="1.500" fill="none" stroke-linecap="round"/>
    <g fill="#fbeccc"><circle cx="32" cy="25" r="1.700"/><circle cx="28" cy="28" r="1.300"/><circle cx="36" cy="28" r="1.300"/></g>${eye(26, 35.5, 2.5)}${eye(38, 35.5, 2.5)}`);
  const SYMS = [
    { id: 'bau', name: 'Bầu', art: GOURD },
    { id: 'cua', name: 'Cua', art: CRAB },
    { id: 'tom', name: 'Tôm', art: SHRIMP },
    { id: 'ca', name: 'Cá', art: FISH },
    { id: 'ga', name: 'Gà', art: ROOSTER },
    { id: 'nai', name: 'Nai', art: DEER },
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
      bowl.animate([0, 1, 2, 3, 4, 5, 6, 7, 0].map((k, i, a) => ({ transform: `translate(${i === a.length - 1 ? 0 : (k % 2 ? 18 : -18)}px, ${i % 3 ? -16 : 0}px) rotate(${i === a.length - 1 ? 0 : (k % 2 ? 11 : -11)}deg)` })), { duration: 1000, easing: 'ease-in-out' });
    }
    if (window.Table3D) Table3D.preload();
    if (opened) {
      UI.sfx('land');
      setTimeout(() => FX.impact(root.querySelector('.bc-plate'), 0.6), 420);
      // Xúc xắc 3D: mở bát thì 3 viên nảy nhẹ, xoay về mặt kết quả (giữ đúng độ nghiêng của từng viên)
      const dieEls = [...root.querySelectorAll('.bc-die')];
      const faces = SYMS.map((x) => ({ svg: x.art }));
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
