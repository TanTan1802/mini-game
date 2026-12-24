// Nhân vật dựng trực tiếp từng khung hình (cách mặc định cho người ngồi quanh bàn). Một bộ vẽ WebGL ẩn dùng chung;
// chip báo vẽ xong mới lấy điểm ảnh về (không chặn trang, không dồn việc), kiểm khung có hỏng không rồi mới đưa lên ghế. Chuyển động liên tục, đổi cảm xúc là chuyển ngay
// từ đúng tư thế đang đứng. Máy đuối thì giảm dần số lần vẽ; vẫn không kham nổi mới quay về cách quay sẵn (chars.js).

import { Group } from 'three';
import { EMO_FX } from './char-props.js';
import { pack, lift, unify } from './char-mat.js';

/** Mức vẽ: iv = khoảng cách tối thiểu giữa hai lần vẽ một người (ms); part = phần số người vẽ mỗi khung; dpr = độ nét tối đa */
export const TIERS = [{ iv: 14, part: 1, dpr: 2 }, { iv: 28, part: 0.5, dpr: 2 }, { iv: 45, part: 0, dpr: 1.5 }];

/**
 * Chọn mức theo nhịp trang. avg: thời gian trung bình một khung; js: thời gian CPU của phần nhân vật.
 * Giảm mức mà trang không nhanh lên thì lỗi không ở nhân vật (vd. điện thoại bật tiết kiệm pin, khoá 30 hình/giây) → trả lại mức cũ và khoá.
 */
export class Governor {
  constructor(tier = 0) { this.tier = this.top = tier; this.bad = 0; this.good = 0; this.before = 0; this.hold = 0; this.raised = 0; }
  window(avg, js) {
    if (this.before) {
      const helped = avg < this.before * 0.88; const was = this.before; this.before = 0;
      if (!helped && js < 9 && this.tier > this.top) { this.tier--; this.hold = 60; this.bad = 0; return this.tier; }
      if (was) this.bad = 0;
    }
    if (this.hold) { this.hold--; return this.tier; }
    if (avg > 24 || js > 9) { this.good = 0; if (++this.bad >= 2) { this.bad = 0; this.before = avg; this.tier++; } } else {
      this.bad = 0; if (avg < 18.5 && js < 4 && this.tier > this.top && this.raised < 2 && ++this.good >= 10) { this.good = 0; this.raised++; this.tier--; }
    }
    return this.tier;
  }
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
    if (old && old.cv) { for (const k of ['cv', 'g', 'w', 'img', 'px', 'cov', 'lum']) st[k] = old[k]; st.el.replaceChildren(st.cv); } else st.el.replaceChildren(this.A.node(st.el.dataset.av3));
    this.io.observe(st.el);
  },

  _go(L, emo, now) { L.emo = emo; L.t0 = now; L.k0 = now; L.cut = true; },

  /** Dựng thử một hình nhỏ ngoài màn hình (kèm mọi vật thể cảm xúc) để dữ liệu và chất liệu có sẵn trên chip trước khi cần */
  _rehearse(ch) {
    const all = new Group(); all.scale.setScalar(0.001); for (const e in EMO_FX) { const g = new Group(); EMO_FX[e].make(g); all.add(g); } unify(all);
    if (this.gw < 64 || this.gh < 64) { this.gw = Math.max(64, this.gw); this.gh = Math.max(64, this.gh); this.renderer.setSize(this.gw, this.gh, false); }
    ch.root.add(all); ch.pose('play', 0.3); this.fade.visible = true; this._shoot(ch, this.viewOf('full', 'idle'), 64, 64, 0, 0); this.fade.visible = false; ch.shown = null;
    all.removeFromParent(); all.traverse((m) => { if (m.geometry) m.geometry.dispose(); }); this.quiet = Math.max(this.quiet, performance.now() + 500);
  },

  _liveTick(items, now, dt) {
    if (!this.H) return;
    const T = TIERS[this.gov.tier]; const t0 = performance.now(); let list = [];
    this._collect(now);
    for (const st of items) {
      const L = st.L; if (!st.w) st.w = st.el.offsetWidth; if (!st.w) continue;
      // rảnh lâu: gãi đầu, ngáp, đẩy kính...; có người tới lượt: liếc sang
      if (st.emo === 'idle' && st.kind !== 'pawn') { if (L.emo !== 'idle') { if (this.clips[L.emo].once && now - L.t0 > this.clips[L.emo].ms) { this._go(L, 'idle', now); L.k0 = 0; L.cut = false; } } else if (L.look && now > L.look.at) { this._go(L, L.look.emo, now); L.look = null; } else if (now > L.fid) { this._go(L, 'fidget', now); L.fid = now + 9000 + Math.random() * 16000; } }
      const ch = this._char(st.inf); if (ch.ready && !(st.cv && window.Thu && window.Thu.still) && (!st.cv || now - (st.at || 0) >= T.iv - 2)) list.push(st);
    }
    if (list.length && !this.pend) { // khung trước chưa xong thì chưa vẽ thêm
      list.sort((a, b) => (a.at || 0) - (b.at || 0)); list = list.slice(0, T.part < 1 ? Math.min(4, Math.max(1, Math.ceil(items.length * T.part))) : 8);
      const jobs = list.map((st) => { const V = this.viewOf(st.kind, 'happy'); const px = Math.max(24, Math.round(st.w * Math.min(window.devicePixelRatio || 1, T.dpr))); return { st, V, px, fw: Math.round(px * (1 + V.l + V.r)), fh: Math.round(px * V.ar * (1 + V.t + V.b)) }; });
      const need = pack(jobs); const r = this.renderer; if (need.w > this.gw || need.h > this.gh) { this.gw = Math.max(this.gw, need.w); this.gh = Math.max(this.gh, need.h); r.setSize(this.gw, this.gh, false); }
      this.fade.visible = true;
      for (const j of jobs) {
        const { st, V } = j; const ch = this._char(st.inf); st.at = now; ch.chibi = V.chibi || 1; ch.live(st.L, now, this.clips);
        this.fade.material.uniforms.k.value.set(V.fade || 0, st.kind === 'half' ? 0.07 : 0); this._shoot(ch, V, j.fw, j.fh, j.x, j.y);
      }
      this.fade.visible = false; this._request(jobs, need, now);
    }
    // theo dõi nhịp: bỏ qua lúc đang dựng người mới
    this.js += performance.now() - t0;
    if (now < this.quiet || dt > 400 || document.hidden) { this.js = this.wt = this.wn = 0; return; }
    this.wt += dt; this.wn++;
    if (this.wt > 900 && this.wn >= 4) {
      if (this.lag > 260 && !window.C3D_LIVE) { this._bakeMode(); return; }
      const tier = this.gov.window(this.wt / this.wn, this.js / this.wn); this.js = this.wt = this.wn = 0;
      if (tier >= TIERS.length) { if (window.C3D_LIVE) this.gov.tier = TIERS.length - 1; else this._bakeMode(); }
    }
  },

  /** Nhờ chip chép hình vừa vẽ sang vùng đệm; xong lúc nào sẽ có tín hiệu lúc đó */
  _request(jobs, need, now) {
    const gl = this.renderer.getContext(); const size = need.w * need.h * 4;
    if (!this.pbo) this.pbo = gl.createBuffer();
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, this.pbo); if (!this.raw || this.raw.byteLength < size) { this.raw = new Uint32Array(size / 4); gl.bufferData(gl.PIXEL_PACK_BUFFER, size, gl.STREAM_READ); }
    gl.readPixels(0, 0, need.w, need.h, gl.RGBA, gl.UNSIGNED_BYTE, 0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    this.pend = { jobs, need, at: now, sync: gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) }; gl.flush();
  },

  _collect(now) {
    const p = this.pend; if (!p) return; const gl = this.renderer.getContext();
    const s = gl.clientWaitSync(p.sync, 0, 0); if (s === gl.TIMEOUT_EXPIRED && now - p.at < 2000) return;
    gl.deleteSync(p.sync); this.pend = null; this.lag += (Math.min(1000, now - p.at) - this.lag) * 0.15; if (s === gl.TIMEOUT_EXPIRED || s === gl.WAIT_FAILED) { this.bad++; return; }
    const n = p.need.w * p.need.h; gl.bindBuffer(gl.PIXEL_PACK_BUFFER, this.pbo); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, this.raw, 0, n); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    for (const j of p.jobs) if (this.on.get(j.st.el) === j.st && j.st.L) this._show(j, p.need.w);
  },

  /** Đưa một hình lên ghế. Khung trống hoặc tối sầm đột ngột là khung hỏng: bỏ, giữ hình đang có.
   *  Giơ tay ăn mừng rồi hạ xuống thì độ phủ còn 0,59 và độ sáng còn 0,74 là chuyện thường, nên ngưỡng phải thấp hơn hẳn. */
  _show(j, W) {
    const { st, fw, fh } = j;
    if (!st.img || st.img.width !== fw || st.img.height !== fh) { st.img = new ImageData(fw, fh); st.img.u32 = new Uint32Array(st.img.data.buffer); }
    const { n, lum } = lift(this.raw, W, j.x, j.y, fw, fh, st.img.u32); const cov = n / (fw * fh);
    if (cov < 0.02 || lum < 8 || (st.cv && st.cov && (cov < st.cov * 0.45 || lum < st.lum * 0.6) && (st.odd = (st.odd || 0) + 1) < 4)) { this.bad++; return; }
    if (st.odd || !st.cov) { st.cov = cov; st.lum = lum; st.odd = 0; } else { st.cov += (cov - st.cov) * 0.2; st.lum += (lum - st.lum) * 0.2; }
    const cv = st.cv || document.createElement('canvas'); if (!st.cv) st.g = cv.getContext('2d', { willReadFrequently: true });
    if (cv.width !== fw || cv.height !== fh) { cv.width = fw; cv.height = fh; } if (!st.cv) { st.cv = cv; this._place(cv, st.kind, 'happy'); }
    st.g.putImageData(st.img, 0, 0); this.shots++; if (cv.parentNode !== st.el) st.el.replaceChildren(cv);
  },

  /** Máy không dựng trực tiếp nổi: chuyển mọi ô sang phát lại khung quay sẵn */
  _bakeMode() {
    this.lv = false;
    for (const st of this.on.values()) if (st.L) { st.L = null; st.cur = st.sheet = null; st.shown = st.frame = ''; }
  },
};
