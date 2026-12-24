// Nhân vật dựng trực tiếp từng khung hình (cách mặc định). Mọi người trên màn hình được vẽ chung vào một canvas WebGL
// rồi chép sang ô của từng người, nên mỗi khung chỉ có một lượt đẩy lệnh. Chuyển động liên tục, đổi cảm xúc là chuyển ngay
// từ đúng tư thế đang đứng. Máy đuối thì giảm dần số lần vẽ; vẫn không kham nổi mới quay về cách quay sẵn (chars.js).

/** Mức vẽ: iv = khoảng cách tối thiểu giữa hai lần vẽ một người (ms); part = phần số người vẽ mỗi khung; dpr = độ nét tối đa */
export const TIERS = [{ iv: 14, part: 1, dpr: 2 }, { iv: 28, part: 0.5, dpr: 2 }, { iv: 45, part: 0, dpr: 1.5 }];

/**
 * Chọn mức theo nhịp trang. avg: thời gian trung bình một khung; js: thời gian CPU của phần nhân vật.
 * Giảm mức mà trang không nhanh lên thì lỗi không ở nhân vật (vd. điện thoại bật tiết kiệm pin, khoá 30 hình/giây) → trả lại mức cũ và khoá.
 */
export class Governor {
  constructor(tier = 0) { this.tier = tier; this.bad = 0; this.good = 0; this.before = 0; this.hold = 0; this.raised = 0; }
  window(avg, js) {
    if (this.before) {
      const helped = avg < this.before * 0.88; const was = this.before; this.before = 0;
      if (!helped && js < 9) { this.tier--; this.hold = 20; this.bad = 0; return this.tier; }
      if (was) this.bad = 0;
    }
    if (this.hold) { this.hold--; return this.tier; }
    if (avg > 24 || js > 9) { this.good = 0; if (++this.bad >= 2) { this.bad = 0; this.before = avg; this.tier++; } } else {
      this.bad = 0; if (avg < 18.5 && js < 4 && this.tier > 0 && this.raised < 2 && ++this.good >= 10) { this.good = 0; this.raised++; this.tier--; }
    }
    return this.tier;
  }
}

/** Xếp các ô chữ nhật thành từng hàng trong bề ngang W; ghi x, y (từ trên xuống) vào từng ô, trả về kích thước cần */
export function pack(list, W = 1024) {
  let x = 0; let y = 0; let row = 0; let w = 0;
  for (const r of list) { if (x && x + r.fw > W) { x = 0; y += row; row = 0; } r.x = x; r.y = y; x += r.fw; row = Math.max(row, r.fh); w = Math.max(w, x); }
  return { w, h: y + row };
}

export const Live = {
  _isLive(st) { return this.lv && st.anim && !st.liveView && st.kind !== 'bust'; },

  /** Ô mới: nối tiếp chuyển động và cả canvas của ô cũ cùng nhân vật, trang vẽ lại cũng không chớp */
  _liveMount(st) {
    const id = st.inf.id; let old = null; let L = null;
    for (const o of this.on.values()) {
      if (o === st || !o.L || o.inf.id !== id) continue;
      if (!o.el.isConnected && !o.taken && o.kind === st.kind && (!old || o.el.parentNode === st.el.parentNode)) old = o;
      else if (!L && o.emo === st.emo) L = o.L; // cùng người hiện ở chỗ khác (ghế và danh sách): chung một chuyển động
    }
    if (old) { L = old.L; old.taken = true; }
    if (L && L.emo !== st.emo && L.at === this.scanNo) L = { ...L }; // hai người trùng hệt ngoại hình
    if (!L) L = { emo: st.emo, t0: st.t0, ph: Math.random(), sp: 0.88 + Math.random() * 0.24, k0: 0, fid: st.t0 + 5000 + Math.random() * 12000, last: 0 };
    else if (L.emo !== st.emo) this._go(L, st.emo, st.t0);
    L.at = this.scanNo; st.L = L;
    if (old && old.cv) { st.cv = old.cv; st.g = old.g; st.w = old.w; st.box = old.box; st.el.replaceChildren(st.cv); } else st.el.replaceChildren(this.A.node(st.el.dataset.av3));
    this.io.observe(st.el);
  },

  _go(L, emo, now) { L.emo = emo; L.t0 = now; L.k0 = now; L.cut = true; },

  _liveTick(items, now, dt) {
    if (!this.H) return;
    const T = TIERS[this.gov.tier]; const t0 = performance.now(); const groups = new Map();
    for (const st of items) {
      const L = st.L; if (!st.w) st.w = st.el.offsetWidth; if (!st.w) continue;
      const k = L.gid || (L.gid = ++this.gid); const key = k + st.kind; let g = groups.get(key);
      const px = Math.max(24, Math.round(st.w * Math.min(window.devicePixelRatio || 1, T.dpr)));
      if (!g) groups.set(key, g = { L, st, kind: st.kind, px, to: [] }); else if (px > g.px) g.px = px;
      g.to.push(st);
      // rảnh lâu: gãi đầu, ngáp, đẩy kính...; có người tới lượt: liếc sang
      if (st.emo === 'idle' && st.kind !== 'pawn') { if (L.emo !== 'idle') { if (this.clips[L.emo].once && now - L.t0 > this.clips[L.emo].ms) { this._go(L, 'idle', now); L.k0 = 0; L.cut = false; } } else if (L.look && now > L.look.at) { this._go(L, L.look.emo, now); L.look = null; } else if (now > L.fid) { this._go(L, 'fidget', now); L.fid = now + 9000 + Math.random() * 16000; } }
    }
    let list = [...groups.values()].filter((g) => now - (g.L['r' + g.kind] || 0) >= T.iv - 2 || !g.to.every((s) => s.cv)).sort((a, b) => (a.L['r' + a.kind] || 0) - (b.L['r' + b.kind] || 0));
    if (T.part < 1) list = list.slice(0, Math.max(1, Math.ceil(groups.size * T.part)));
    const ready = [];
    for (const g of list) {
      const ch = this._char(g.st.inf); if (!ch.ready) continue;
      const V = this.viewOf(g.kind, 'happy'); g.V = V; g.ch = ch; g.fw = Math.round(g.px * (1 + V.l + V.r)); g.fh = Math.round(g.px * V.ar * (1 + V.t + V.b)); ready.push(g);
    }
    if (ready.length) {
      const r = this.renderer; const need = pack(ready);
      if (need.w > this.gw || need.h > this.gh) { this.gw = Math.max(this.gw, need.w); this.gh = Math.max(this.gh, need.h); r.setSize(this.gw, this.gh, false); }
      for (const g of ready) {
        g.L['r' + g.kind] = now; g.ch.chibi = g.V.chibi || 1; g.ch.live(g.L, now, this.clips);
        this._shoot(g.ch, g.V, g.fw, g.fh, g.x, this.gh - g.y - g.fh);
      }
      // một lần chép cả tấm từ WebGL sang bản nháp 2D, làm mờ mép ở đó; ô đang hiện chỉ nhận hình đã hoàn chỉnh
      const a = this.atlas || (this.atlas = document.createElement('canvas')); if (a.width < need.w || a.height < need.h) { a.width = Math.max(a.width, need.w); a.height = Math.max(a.height, need.h); }
      const c = a.getContext('2d'); c.clearRect(0, 0, need.w, need.h); c.drawImage(r.domElement, 0, 0, need.w, need.h, 0, 0, need.w, need.h);
      c.globalCompositeOperation = 'destination-out'; for (const g of ready) if (g.V.fade) c.drawImage(this._mask(g.kind, g.fw, g.fh, g.V.fade), g.x, g.y); c.globalCompositeOperation = 'source-over';
      for (const g of ready) for (const st of g.to) this._blit(st, g);
    }
    // theo dõi nhịp: bỏ qua lúc đang dựng người mới
    this.js += performance.now() - t0;
    if (now < this.quiet || dt > 400 || document.hidden) { this.js = this.wt = this.wn = 0; return; }
    this.wt += dt; this.wn++;
    if (this.wt > 900 && this.wn >= 4) {
      const tier = this.gov.window(this.wt / this.wn, this.js / this.wn); this.js = this.wt = this.wn = 0;
      if (tier >= TIERS.length) { if (window.C3D_LIVE) this.gov.tier = TIERS.length - 1; else this._bakeMode(); }
    }
  },

  /** Chép hình đã hoàn chỉnh từ bản nháp sang ô */
  _blit(st, g) {
    const { fw, fh } = g; const box = fw + 'x' + fh;
    if (!st.cv) { st.cv = document.createElement('canvas'); st.g = st.cv.getContext('2d'); }
    if (st.box !== box) { st.box = box; st.cv.width = fw; st.cv.height = fh; this._place(st.cv, st.kind, 'happy'); }
    if (st.cv.parentNode !== st.el) st.el.replaceChildren(st.cv);
    st.g.clearRect(0, 0, fw, fh); st.g.drawImage(this.atlas, g.x, g.y, fw, fh, 0, 0, fw, fh);
  },

  /** Phần cần xoá ở mép (đậm dần ra ngoài), dựng một lần cho mỗi cỡ */
  _mask(kind, fw, fh, k) {
    const key = kind + fw + 'x' + fh; let m = this.masks.get(key); if (m) return m;
    if (this.masks.size > 12) this.masks.clear();
    m = document.createElement('canvas'); m.width = fw; m.height = fh; const g = m.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, fw, fh); this._edges(g, 0, 0, fw, fh, kind, k); g.globalCompositeOperation = 'source-out'; g.fillRect(0, 0, fw, fh); this.masks.set(key, m); return m;
  },

  /** Máy không dựng trực tiếp nổi: chuyển mọi ô sang phát lại khung quay sẵn */
  _bakeMode() {
    this.lv = false;
    for (const st of this.on.values()) if (st.L) { st.L = null; st.cur = st.sheet = null; st.shown = st.frame = ''; }
  },
};
