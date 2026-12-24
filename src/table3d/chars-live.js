// Nhân vật dựng trực tiếp từng khung hình (cách mặc định cho người ngồi quanh bàn). Mỗi người một canvas WebGL gắn thẳng vào ghế.
// Chuyển động liên tục, đổi cảm xúc là chuyển ngay
// từ đúng tư thế đang đứng. Máy đuối thì giảm dần số lần vẽ; vẫn không kham nổi mới quay về cách quay sẵn (chars.js).

import { WebGLRenderer, Scene, Group, Mesh, PlaneGeometry, ShaderMaterial, Vector2, CustomBlending, ZeroFactor, OneMinusSrcAlphaFactor } from 'three';
import { EMO_FX } from './char-props.js';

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

/** Tối đa bao nhiêu nhân vật vẽ trực tiếp cùng lúc (iPhone cho mỗi trang 16 ngữ cảnh WebGL); quá số này thì phát lại khung quay sẵn */
export const MAX_SLOTS = 7;

/** Một ô vẽ: canvas WebGL riêng gắn thẳng vào ghế. Không chép hình qua canvas 2D: trên Safari iPhone bước chép vừa chậm vừa chớp đen. */
class Slot {
  constructor(cam, setupLook, onLost) {
    const r = this.renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'default' });
    r.setPixelRatio(1); r.setClearColor(0, 0); r.autoClear = false; this.canvas = r.domElement; this.cam = cam; this.w = this.h = 0; this.st = null; this.id = ''; this.ok = false;
    this.scene = new Scene(); setupLook(r, this.scene); this.turn = new Group(); this.scene.add(this.turn);
    // tấm xoá mờ mép dưới và hai bên, vẽ sau cùng ngay trong WebGL
    this.fade = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: { k: { value: new Vector2() } }, vertexShader: 'varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: 'varying vec2 u; uniform vec2 k; float e(float d, float w) { return w > 0.0 ? clamp(d / w, 0.0, 1.0) : 1.0; } void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0 - e(u.y, k.x) * e(u.x, k.y) * e(1.0 - u.x, k.y)); }', transparent: true, depthTest: false, depthWrite: false, blending: CustomBlending, blendSrc: ZeroFactor, blendDst: OneMinusSrcAlphaFactor }));
    this.fade.frustumCulled = false; this.fade.renderOrder = 1e4; this.scene.add(this.fade);
    this.lost = () => { if (!this.dead) onLost(this); }; this.canvas.addEventListener('webglcontextlost', this.lost);
  }

  size(w, h) { if (w === this.w && h === this.h) return false; this.w = w; this.h = h; this.renderer.setSize(w, h, false); return true; }

  dispose() { this.dead = true; this.st = null; this.canvas.remove(); this.renderer.dispose(); this.renderer.forceContextLoss(); }
}

export const Live = {
  _isLive(st) { return this.lv && st.anim && !st.liveView && !st.noLive && (st.kind === 'half' || st.kind === 'three'); },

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
    if (old && old.slot && old.cv) { const p = st.slot = old.slot; p.st = st; old.slot = null; st.cv = old.cv; st.w = old.w; st.el.replaceChildren(st.cv); } else st.el.replaceChildren(this.A.node(st.el.dataset.av3));
    this.io.observe(st.el);
  },

  _go(L, emo, now) { L.emo = emo; L.t0 = now; L.k0 = now; L.cut = true; },

  /** Tìm (hoặc tạo) canvas cho một ghế; null = chờ khung sau */
  _slot(st, now) {
    let p = null;
    for (const o of this.slots) { if (o.st && (o.st.slot !== o || !this.on.has(o.st.el))) o.st = null; if (!o.st && (!p || o.id === st.inf.id)) p = o; }
    if (!p) {
      if (this.slots.length >= this.maxSlots) { st.noLive = true; st.L = null; return null; }
      if (now < this.nextSlot) return null; this.nextSlot = now + 120; this.quiet = now + 900; // tạo dần từng cái
      try { p = new Slot(this.cam, this.setupLook, (o) => this._lostSlot(o)); } catch (e) { this.maxSlots = this.slots.length; return null; }
      this.slots.push(p);
    }
    p.st = st; st.slot = p; return p;
  },

  _lostSlot(p) {
    const st = p.st; this.slots = this.slots.filter((o) => o !== p); if (st) this._free(st); p.dispose();
    this.lost = (this.lost || 0) + 1; this.maxSlots = Math.max(0, Math.min(this.maxSlots, this.slots.length)); if (this.lost > 2) this._bakeMode(); this.wake();
  },

  /** Ghế ẩn đi hoặc biến mất: trả canvas lại để người khác dùng */
  _free(st) {
    const p = st.slot; if (!p) return; st.slot = null; if (p.st === st) p.st = null; st.cv = null;
    if (p.canvas.parentNode === st.el) st.el.replaceChildren(this.A.node(st.el.dataset.av3));
  },

  /** Diễn tập ngoài màn hình: biên dịch trước mọi chất liệu (cả sao, mây, lá bài) để lúc đổi cảm xúc không khựng */
  _rehearse(p, ch, id) {
    if (p.id === id && p.ch === ch) return p.ok;
    p.id = id; p.ch = ch; p.ok = false; this.quiet = Math.max(this.quiet, performance.now() + 900);
    const all = new Group(); all.scale.setScalar(0.001); for (const e in EMO_FX) { const g = new Group(); EMO_FX[e].make(g); all.add(g); }
    ch.root.add(all); ch.pose('play', 0.3);
    const done = () => {
      if (p.dead || p.ch !== ch || ch.gone) { all.removeFromParent(); return; }
      ch.root.add(all); ch.pose('play', 0.3); p.size(64, 64); this._shoot(ch, this.viewOf('half', 'happy'), 64, 64, 0, 0, 0, p);
      all.removeFromParent(); all.traverse((m) => { if (m.geometry) m.geometry.dispose(); }); p.ok = true; this.quiet = Math.max(this.quiet, performance.now() + 500); this.wake();
    };
    p.renderer.compileAsync(ch.root, this.cam, p.scene).then(done, done); all.removeFromParent(); return false;
  },

  _liveTick(items, now, dt) {
    if (!this.H) return;
    const T = TIERS[this.gov.tier]; const t0 = performance.now(); let list = [];
    for (const st of items) {
      const L = st.L; if (!st.w) st.w = st.el.offsetWidth; if (!st.w) continue;
      // rảnh lâu: gãi đầu, ngáp, đẩy kính...; có người tới lượt: liếc sang
      if (st.emo === 'idle') { if (L.emo !== 'idle') { if (this.clips[L.emo].once && now - L.t0 > this.clips[L.emo].ms) { this._go(L, 'idle', now); L.k0 = 0; L.cut = false; } } else if (L.look && now > L.look.at) { this._go(L, L.look.emo, now); L.look = null; } else if (now > L.fid) { this._go(L, 'fidget', now); L.fid = now + 9000 + Math.random() * 16000; } }
      const p = st.slot || this._slot(st, now); if (!p) continue;
      const ch = this._char(st.inf, true); if (!ch.built || !this._rehearse(p, ch, st.inf.id)) continue;
      if (!st.cv || now - (st.at || 0) >= T.iv - 2) list.push(st);
    }
    list.sort((a, b) => (a.at || 0) - (b.at || 0));
    if (T.part < 1) list = list.slice(0, Math.max(1, Math.ceil(items.length * T.part)));
    for (const st of list) {
      const p = st.slot; const V = this.viewOf(st.kind, 'happy'); const px = Math.max(24, Math.round(st.w * Math.min(window.devicePixelRatio || 1, T.dpr)));
      const fw = Math.round(px * (1 + V.l + V.r)); const fh = Math.round(px * V.ar * (1 + V.t + V.b));
      st.at = now; p.ch.chibi = V.chibi || 1; p.ch.live(st.L, now, this.clips); p.size(fw, fh);
      p.fade.material.uniforms.k.value.set(V.fade || 0, st.kind === 'half' ? 0.07 : 0);
      this._shoot(p.ch, V, fw, fh, 0, 0, 0, p); this.shots++;
      if (!st.cv) { st.cv = p.canvas; this._place(st.cv, st.kind, 'happy'); }
      if (st.cv.parentNode !== st.el) st.el.replaceChildren(st.cv); // vẽ xong mới gắn vào trang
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

  /** Máy không dựng trực tiếp nổi: chuyển mọi ô sang phát lại khung quay sẵn */
  _bakeMode() {
    this.lv = false;
    for (const st of this.on.values()) if (st.L) { this._free(st); st.L = null; st.cur = st.sheet = null; st.shown = st.frame = ''; }
    for (const p of this.slots) p.dispose(); this.slots = [];
  },
};
