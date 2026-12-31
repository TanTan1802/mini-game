// Giao diện Lô Tô — tờ dò giấy 9×9, quả số bốc từ túi kèm câu hò, nút KINH
(function () {
  // Câu hò tự viết cho từng số, chữ cuối bắt vần với số (thứ tự 1 → 90)
  const HO = `Đầu xuân gieo xuống một hạt giống tốt
Nắng lên rực rỡ nhành mai
Đi xa mấy cũng nhớ nhà
Bịt mắt bắt dê, tìm góc mà trốn
Mồng một con cháu về thăm
Bà ngồi kể chuyện cho cháu
Pháo hoa vừa nổ, cả xóm reo nhảy
Đầu làng mở hội rước đám
Nồi bánh sôi suốt đêm, giờ đã chín
Gặp nhau là thấy môi cười
Cây nêu dựng thẳng, vững như cột
Áo mới xúng xính khoe tài
Gánh hàng hoa chợ ghé qua
Lì xì nhận đủ, heo đất thêm vốn
Mâm ngũ quả bày trước đêm rằm
Cậu bé lém lỉnh, đôi mắt láu
Lân vờn theo trống, vừa múa vừa nhảy
Chợ quê họp sớm, sương còn giăng xám
Hạt dưa cắn tách, chuyện vui khó nín
Mâm cơm có đủ mọi người
Bánh in trắng mịn, thơm lừng mùi bột
Chú mèo sưởi nắng, lim dim vểnh tai
Sáng ra nghe tiếng gáy gà
Đường xuân xe cộ đông vui rộn
Cây quất trĩu quả, lộc về quanh năm
Ông khoe bộ ấm trà quý báu
Nồi thịt kho riu riu lửa cháy
Vườn sau nhà ngoại trồng toàn cây trám
Cửa nhà mở rộng, lòng không khép kín
Hoa đào nở thắm, hoa cúc nở tươi
Cờ người khai hội, đôi bên chờ tốt
Đường về quê ngoại không dài
Đầu ngõ vang vọng tiếng ca
Dọn nhà đón Tết, trăm việc bề bộn
Mẹ ra vườn bãi hái lá dâu tằm
Xóm giềng chúc Tết, nhà trước nhà sau
Nghe trống khai hội, nhà nhà cùng trẩy
Nuôi heo chờ Tết, sáng chiều nấu cám
Bé khoanh tay lễ phép thưa xin
Tráng miệng cả nhà, mời nhau múi bưởi
Cốm xanh gói lá, dẻo từng hột
Gánh lúa về sân, nặng một vai
Cầm tay dắt cháu thăm bà
Một xâu kẹo kéo, chẳng mấy tốn
Siêng học siêng làm, ai cũng khen chăm
Xuồng ba lá nhỏ, chở đầy trầu cau
Sáng sớm mồng một, cả nhà cùng dậy
Đầu lân há miệng, sờ râu ai dám
Trăng lên đầu ngõ, ra hiên mà nhìn
Khách tới đầu ngõ, trà nước đem mời
Kể chuyện ngày xưa, có cô Tấm tốt
Cả nhà xúm lại đánh bài
Áo dài tha thướt thêu hoa
Đàn én gọi nhau, bay về một chốn
Trứng gà đếm đủ một trăm
Ngoài đồng lúa chín, chim sà theo nhau
Cầu tre lắt lẻo, đi chậm đừng chạy
Trống giong cờ mở, nhà đang có đám
Tay nắm bàn tay, cùng nhau giữ tín
Nắng xuân hồng má, gái trai vui tươi
Chè trôi nước dẻo, viên tròn nhân bột
Ra giêng đám cưới, cô dâu sánh vai
Bánh quê gói ghém làm quà
Ống tre dành dụm, lưng lưng chút vốn
Võng đưa kẽo kẹt, ông ngả lưng nằm
Vợ chồng tóc bạc, sớm tối bên nhau
Diều no gió lộng, giữ dây kẻo gãy
Mưa xuân lất phất, trời giăng màu xám
Vải lụa Hà Đông, sờ vào êm mịn
Sớm mai gánh nước, giếng làng đông người
Nhà ngói năm gian, gỗ lim làm cột
Học trò đèn sách, sáng dạ hơn ai
Thuyền ai thấp thoáng đằng xa
Gió đùa ngọn cỏ, bướm bay đi trốn
Trăng tròn vành vạnh đêm rằm
Thương nhau nhường bước trước sau
Cá quẫy dưới ao, nước bắn tôm nhảy
Gánh xôi buổi sáng, người mua đông đám
Có gì vui thế, kể nghe đừng giấu kín
Ông bà thượng thọ, con cháu vui tươi
Trồng cây đúng vụ, đất lành cây tốt
Giọng hò trên bến ngân dài
Cơm lành canh ngọt thuận hoà
Đi chợ sắm Tết, tính sao đỡ tốn
Phúc lộc đầy nhà, vui suốt quanh năm
Nội ngoại hai bên, đông con nhiều cháu
Gà vừa gáy sáng, ông đã trở dậy
Tài lộc tới cửa, khách vô từng đám
Đường xa chớ ngại, vững dạ vững tin
Số to nhất đó, ai trúng thì cười`.split('\n');
  const D = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  /** Đọc số bằng chữ: 21 → hai mươi mốt, 15 → mười lăm */
  function words(n) {
    const t = Math.floor(n / 10); const u = n % 10;
    if (!t) return D[u];
    const last = !u ? '' : u === 1 && t > 1 ? ' mốt' : u === 5 ? ' lăm' : ' ' + D[u];
    return (t === 1 ? 'mười' : D[t] + ' mươi') + last;
  }
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* bỏ qua */ } },
  };

  // ---------- Đọc to câu hò ----------
  const synth = window.speechSynthesis;
  const viVoice = () => (synth ? synth.getVoices().find((v) => /^vi\b/i.test(v.lang.replace('_', '-'))) : null);
  if (synth && synth.addEventListener) synth.addEventListener('voiceschanged', () => {}); // có máy chỉ nạp giọng khi có người nghe
  const voiceOn = (ctx) => { const v = store.get('vct-lt-voice'); return v === null ? !!ctx.isHost() : v === '1'; };
  function say(text, rate = 1) {
    const v = viVoice();
    if (!v || UI.muted) return false; // máy không có giọng tiếng Việt thì thôi, đọc giọng khác nghe không ra
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = v; u.lang = v.lang; u.rate = rate;
      synth.speak(u);
      return true;
    } catch (e) { return false; }
  }

  const HUES = ['#d9483b', '#2f8f5b', '#2d6fb3', '#c2571a', '#8a4fa8', '#b8893a'];
  const SPEED = { slow: '🐢 Chậm', mid: '🚶 Vừa', fast: '🐇 Nhanh' };
  let seen = null; // { round, count, phase } của lần vẽ trước
  let round = 0;
  let mine = new Set(); // số vừa chạm, chưa chắc máy chủ đã nhận
  let askedAuto = 0;
  let boardOpen = false;

  function render(root, s, ctx) {
    const me = s.players.find((p) => p.id === ctx.me);
    const plays = !!me && !!s.mySheet;
    const act = plays && !ctx.spectator;
    const live = !(window.Replay && Replay.active);
    if (round !== s.roundNo || s.phase !== 'call') { round = s.roundNo; mine = new Set(); }
    const marks = new Set([...s.myMarks, ...mine]);
    const n = s.called.length;
    const now = s.called[n - 1];
    const fresh = !!seen && live && seen.round === s.roundNo && n === seen.count + 1;
    const ended = !!seen && live && seen.phase === 'call' && s.phase === 'ended';
    const started = !!seen && live && seen.phase === 'pick' && s.phase === 'call';
    seen = { round: s.roundNo, count: n, phase: s.phase };
    // Lần trước bật "Dò giúp" thì ván này tự bật lại (một lần mỗi ván mới mở)
    if (act && live && !me.auto && s.phase === 'pick' && store.get('vct-lt-auto') === '1' && askedAuto !== s.roundNo) { askedAuto = s.roundNo; ctx.act({ type: 'auto', on: true }); }

    const rows = plays ? s.mySheet.map((row) => { const nums = row.filter(Boolean); return nums.filter((x) => marks.has(x)).length; }) : [];
    const canKinh = act && s.phase === 'call' && rows.some((k) => k === 5);
    const missed = plays && s.phase === 'call' ? s.called.slice(0, -1).filter((x) => !marks.has(x) && s.mySheet.some((r) => r.includes(x))).length : 0;
    const waiters = s.players.filter((p) => p.wait);
    const win = s.result ? s.result.winners : [];
    const iWin = me && win.find((w) => w.id === ctx.me);
    const nameOf = (id) => UI.esc((s.players.find((p) => p.id === id) || {}).name || '');

    // ---- Dòng hướng dẫn ----
    let status;
    if (s.phase === 'pick') {
      const left = s.players.filter((p) => !p.ready);
      status = act && !me.ready ? '👉 Ưng tờ này thì bấm <b>Chơi tờ này</b>' : `⏳ Chờ ${left.length > 2 ? `${left.length} người` : left.map((p) => UI.esc(p.name)).join(', ')} chọn tờ…`;
    } else if (s.phase === 'call') {
      if (canKinh) status = '🔥 Đủ hàng rồi — bấm <b>KINH!</b> ngay!';
      else if (s.paused) status = '⏸ Chủ phòng đang tạm dừng';
      else if (waiters.length) status = `😬 Đang chờ: <b>${waiters.length > 2 ? `${waiters.length} người` : waiters.map((p) => (p.id === ctx.me ? 'Bạn' : UI.esc(p.name))).join(', ')}</b>`;
      else status = n ? `Đã ra <b>${n}</b>/90 số` : '🎒 Đang xúc túi…';
    } else status = win.length ? `🎉 <b>${win.map((w) => nameOf(w.id)).join(' và ')}</b> KINH sau ${s.result.count} số!` : 'Hết 90 số, không ai kinh — ván hoà';

    // ---- Quả số đang ra + câu hò ----
    const prev = s.called.slice(-6, -1).reverse();
    const caller = `<div class="lt-now" data-key="now">
      <div class="lt-ball ${now ? '' : 'bag'}" data-key="ball">${now || '🎒'}</div>
      <div class="lt-say" data-key="say"><p>${now ? UI.esc(HO[now - 1]) : s.phase === 'pick' ? 'Lô tô, lô tô — cả nhà chọn tờ đi nào' : 'Lắc túi cho đều, số nào ra trước'}…</p><b>${now ? `Số ${words(now)}!` : '&nbsp;'}</b></div>
      <div class="lt-prev" data-key="prev">${prev.map((x) => `<i data-key="p${x}">${x}</i>`).join('')}</div>
    </div>`;

    // ---- Tờ dò ----
    const wonRow = iWin ? new Set(iWin.row) : null;
    const sheet = plays ? `<div class="lt-sheet ${s.phase}" data-key="sheet" style="--h:${HUES[s.myNo % HUES.length]}">
      <div class="lt-head"><span>LÔ TÔ</span><b>Tờ số ${s.myNo}</b></div>
      <div class="lt-grid">${s.mySheet.map((row, r) => `<div class="lt-row ${s.phase === 'call' && rows[r] === 4 ? 'wait' : ''} ${rows[r] === 5 && s.phase === 'call' ? 'full' : ''} ${wonRow && row.filter(Boolean).every((x) => wonRow.has(x)) ? 'won' : ''}" data-key="r${r}">${row.map((x, c) => (x
      ? `<button class="lt-c ${marks.has(x) ? 'on' : ''}" data-key="c${c}" data-n="${x}" ${act && s.phase === 'call' ? '' : 'tabindex="-1"'} aria-label="Số ${x}${marks.has(x) ? ', đã dò' : ''}">${x}</button>`
      : `<i class="lt-c0" data-key="c${c}"></i>`)).join('')}</div>`).join('')}</div>
    </div>` : `<div class="lt-watch" data-key="sheet">👀 Bạn đang xem — ván sau sẽ có tờ dò.</div>`;

    // ---- Nút ----
    let acts = '';
    if (act && s.phase === 'pick') acts = me.ready ? '<p class="lt-wait">✔ Đã chọn tờ này</p>' : '<button class="btn btn-secondary" data-act="swap" data-key="swap">🔄 Đổi tờ khác</button><button class="btn btn-primary btn-big" data-act="ready" data-key="ready">✔ Chơi tờ này</button>';
    if (act && s.phase === 'call') acts = `<button class="btn btn-primary btn-big lt-kinh ${canKinh ? 'go' : ''}" data-act="kinh" data-key="kinh" ${canKinh ? '' : 'disabled'}>🎉 KINH!</button>`;
    if (act && s.phase === 'ended') acts = '<button class="btn btn-primary btn-big" data-act="next" data-key="next">🔄 Ván mới</button>';
    const actBar = `<div class="lt-act" data-key="act">${acts}</div>`;
    const sw = (id, on, label, extra = '') => `<button class="lt-sw ${on ? 'on' : ''}" data-act="${id}" data-key="sw-${id}" role="switch" aria-checked="${on}" ${extra}>${label}</button>`;
    const host = ctx.isHost() && !ctx.spectator;
    const tools = `<div class="lt-tools" data-key="tools">
      ${act ? sw('auto', me.auto, '✨ Dò giúp') : ''}${sw('voice', voiceOn(ctx), '🗣 Đọc số')}
      ${host && s.phase === 'call' ? sw('pause', s.paused, s.paused ? '▶ Tiếp tục' : '⏸ Dừng') : ''}
      ${host && s.phase !== 'ended' ? `<button class="lt-sw" data-act="speed" data-key="sw-speed" aria-label="Nhịp bốc số">${SPEED[s.speed]}</button>` : ''}
    </div>`;

    const on = new Set(s.called);
    const board = `<details class="lt-all" data-key="all" ${boardOpen ? 'open' : ''}><summary>🔢 Các số đã ra (${n})${missed ? ` — <b>bạn còn sót ${missed} số</b>` : ''}</summary>
      <div class="lt-90">${Array.from({ length: 90 }, (_, i) => `<i class="${on.has(i + 1) ? 'on' : ''}">${i + 1}</i>`).join('')}</div></details>`;

    UI.render(root, `
      <div class="status-banner ${canKinh || (act && s.phase === 'pick' && !me.ready) ? 'my-turn' : ''}">${status}</div>
      <div class="lt-layout">
        <div class="lt-main">
          ${caller}
          ${s.phase === 'ended' ? resultHTML(s, ctx, nameOf) : ''}
          ${s.phase === 'ended' ? actBar : ''}
          ${sheet}
          ${s.phase === 'ended' ? '' : actBar}
          ${tools}
        </div>
        <div class="lt-side">
          ${board}
          <div class="cn-players lt-players">${s.players.map((p) => `
            <div class="cn-player ${p.wait ? 'turn' : ''}" data-key="pl-${p.id}">
              <span class="cn-av">${ctx.avatar(p.id, 34)}</span>
              <b class="grow">${UI.esc(p.name)}${p.id === ctx.me ? ' (bạn)' : ''}</b>
              ${s.phase === 'pick' ? `<span class="mini-tag ${p.ready ? 'ok' : ''}">${p.ready ? '✓ xong' : '⏳ chọn tờ'}</span>` : p.wait ? '<span class="mini-tag red">CHỜ!</span>' : win.some((w) => w.id === p.id) ? '<span class="mini-tag gold">KINH</span>' : ''}
              <span class="cn-score ${p.score > 0 ? 'up' : p.score < 0 ? 'down' : ''}" data-bump="${p.score}">${p.score > 0 ? '+' : ''}${p.score}đ</span>
            </div>`).join('')}</div>
          ${UI.logHTML(s.log)}
        </div>
      </div>`);

    // ---- Hiệu ứng ----
    if (started) { UI.sfx('dice'); if (voiceOn(ctx)) say('Lô tô bắt đầu!'); }
    if (fresh) {
      const ball = root.querySelector('.lt-ball');
      if (ball && !UI.reducedMotion) {
        ball.animate([{ transform: 'translateY(-46px) scale(.4) rotate(-160deg)', opacity: 0 }, { transform: 'translateY(4px) scale(1.12) rotate(12deg)', opacity: 1, offset: 0.65 }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.3,.7,.4,1)' });
      }
      UI.sfx('chip');
      if (voiceOn(ctx)) say(s.speed === 'fast' ? `Số ${words(now)}` : `${HO[now - 1]}. Là con số ${words(now)}`, s.speed === 'slow' ? 0.95 : 1.1);
    }
    if (ended) {
      const names = win.map((w) => (s.players.find((p) => p.id === w.id) || {}).name).join(' và ');
      if (win.length) {
        FX.banner('KINH!', { sub: UI.esc(iWin && win.length === 1 ? `Bạn thắng +${me.delta} điểm` : names), duration: 1900 });
        if (voiceOn(ctx)) say(`Kinh! ${names.replace(/[^\p{L}\p{N} ]/gu, '')} kinh rồi!`);
      }
      if (iWin) { FX.confetti(); UI.sfx('fanfare'); UI.buzz('win'); } else UI.sfx(win.length ? 'win' : 'bad');
      const top = root.querySelector('.lt-result');
      if (top && top.getBoundingClientRect().top < 0) window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ---- Thao tác ----
    const det = root.querySelector('.lt-all');
    if (det) det.ontoggle = () => { boardOpen = det.open; };
    const on1 = (a, fn) => { const b = root.querySelector(`[data-act="${a}"]`); if (b) b.onclick = () => fn(b); };
    root.querySelectorAll('.lt-c').forEach((b) => (b.onclick = !act || s.phase !== 'call' ? null : async () => {
      const x = Number(b.dataset.n);
      if (marks.has(x)) return;
      if (!on.has(x)) { // chưa ra: lắc nhẹ, không đặt hạt
        if (!UI.reducedMotion) b.animate([0, -4, 4, -3, 3, 0].map((dx) => ({ transform: `translateX(${dx}px)` })), { duration: 260 });
        UI.toast(`Số ${x} chưa ra`, 'info', 1200);
        return;
      }
      mine.add(x);
      UI.sfx('land');
      render(root, s, ctx); // đặt hạt ngay, không đợi mạng
      const r = await ctx.act({ type: 'mark', n: x });
      if (r && r.error) mine.delete(x);
    }));
    ['swap', 'ready', 'kinh', 'next'].forEach((t) => on1(t, async (b) => {
      b.disabled = true;
      if (t === 'ready' && voiceOn(ctx)) say('Mời cả nhà chọn tờ'); // iPhone chỉ cho đọc sau khi người dùng đã chạm
      if (t === 'swap') UI.sfx('card');
      await ctx.act({ type: t });
      b.disabled = false;
    }));
    on1('auto', () => { store.set('vct-lt-auto', me.auto ? '0' : '1'); askedAuto = s.roundNo; ctx.act({ type: 'auto', on: !me.auto }); });
    on1('pause', () => ctx.act({ type: 'pause', on: !s.paused }));
    on1('speed', () => ctx.act({ type: 'speed', v: { slow: 'mid', mid: 'fast', fast: 'slow' }[s.speed] }));
    on1('voice', () => {
      const next = !voiceOn(ctx);
      store.set('vct-lt-voice', next ? '1' : '0');
      if (!next) { if (synth) synth.cancel(); } else if (UI.muted) UI.toast('Đang tắt tiếng — bấm 🔇 ở trên để mở lại nhé.');
      else if (!say('Bật đọc số')) UI.toast('Máy này chưa có giọng đọc tiếng Việt — bạn đọc câu hò trên màn hình giúp cả nhà nhé!', 'info', 5000);
      render(root, s, ctx);
    });
  }

  function resultHTML(s, ctx, nameOf) {
    const sign = (x) => `${x > 0 ? '+' : ''}${x}`;
    return `<div class="result-box lt-result" data-key="res-${s.roundNo}">
      ${s.result.winners.map((w) => `<div class="lt-winner"><span>${ctx.avatar(w.id, 44)}</span><div><b>${nameOf(w.id)}</b><small>Tờ số ${w.no}</small></div><div class="lt-wrow">${w.row.map((x) => `<i class="${x === s.called[s.called.length - 1] ? 'last' : ''}">${x}</i>`).join('')}</div></div>`).join('')}
      <table class="score-table"><thead><tr><th>Người chơi</th><th>Ván này</th><th>Tổng</th></tr></thead>
      <tbody>${s.result.ranking.map((r) => `<tr class="${r.id === ctx.me ? 'me' : ''}"><td>${r.place === 1 ? '🎉 ' : ''}<b>${UI.esc(r.name)}</b> <span class="muted">${r.place === 1 ? 'KINH' : r.need ? `còn thiếu ${r.need} số` : 'đủ hàng mà chưa hô'}</span></td>
        <td class="pts ${r.delta > 0 ? 'up' : r.delta < 0 ? 'down' : ''}">${sign(r.delta)}</td><td class="pts">${sign(r.total)}</td></tr>`).join('')}</tbody></table>
    </div>`;
  }

  window.GameViews.loto = { render, HO, words };
})();
