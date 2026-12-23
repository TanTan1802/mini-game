// TableScene: renderer + camera + đèn + mặt bàn hứng bóng + hạt vàng.
// Canvas trong suốt phủ đúng lên #game-root: mặt bàn nỉ, ghế, nút bấm… vẫn là DOM như cũ;
// chỉ LÁ BÀI được vẽ bằng WebGL. Đơn vị thế giới = 1px CSS: camera đặt sao cho mặt phẳng z = 0
// trùng khít với màn hình → một điểm DOM (x, y) nằm ở (x − W/2, H/2 − y, 0).
import {
  WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, PointLight, Mesh, PlaneGeometry,
  ShadowMaterial, CanvasTexture, SRGBColorSpace, VSMShadowMap, Vector3, Points, PointsMaterial,
  BufferGeometry, BufferAttribute, AdditiveBlending, MathUtils,
} from 'three';
import { CardInstancer } from './card-instancer.js';
import { drawAtlas } from './atlas.js';

const FOV = 30;
/** Mức chất lượng: tỉ lệ điểm ảnh tối đa, bóng đổ, ô atlas. Máy chậm tự hạ dần. */
export const TIERS = [
  { name: 'cao', dpr: 1.75, shadow: 1024, cell: 160, aa: true },
  { name: 'vừa', dpr: 1.5, shadow: 512, cell: 128, aa: true },
  { name: 'thấp', dpr: 1.15, shadow: 0, cell: 104, aa: false },
];

export class TableScene {
  constructor(host, { tier = 0, onSlow } = {}) {
    this.host = host;
    this.tierIdx = tier;
    this.onSlow = onSlow;
    this.W = 1;
    this.H = 1;
    this.D = 1000;
    this.uTime = { value: 0 };
    this.scene = new Scene();
    this.camera = new PerspectiveCamera(FOV, 1, 10, 5000);
    this.shake = { x: 0, y: 0 };
    this._createRenderer();

    // Ánh sáng: đèn treo phía trên, hơi lệch trái (giống bóng CSS: đổ xuống dưới-phải)
    this.hemi = new HemisphereLight(0xfffaf0, 0x6a4a30, 2.5);
    this.scene.add(this.hemi);
    this.sun = new DirectionalLight(0xfff3e0, 1.35);
    this.scene.add(this.sun, this.sun.target);
    // Đèn treo trên giữa bàn: ánh vàng ấm, cho lá bóng loáng khi nghiêng / lật; loé sáng khi thắng ván
    this.lamp = new PointLight(0xffe1ac, 0.55, 0, 0);
    this.lampBase = 0.55;
    this.scene.add(this.lamp);

    // Mặt hứng bóng: mặt bàn nghiêng + vùng tay bài (trong suốt, chỉ hiện bóng)
    const shadowMat = (o) => { const m = new ShadowMaterial({ opacity: o }); m.depthWrite = false; return m; };
    this.tablePlane = new Mesh(new PlaneGeometry(1, 1), shadowMat(0.34));
    this.handPlane = new Mesh(new PlaneGeometry(1, 1), shadowMat(0.26));
    for (const p of [this.tablePlane, this.handPlane]) { p.receiveShadow = true; p.renderOrder = -1; this.scene.add(p); }
    this.handPlane.visible = false;
    this.table = { cx: 0, cy: 0, tilt: 0.4, n: new Vector3(0, 0, 1), p: new Vector3() };

    this.big = document.documentElement.classList.contains('big-mode');
    this.atlasCanvas = drawAtlas(TIERS[this.tierIdx].cell, this.big);
    this.atlas = new CanvasTexture(this.atlasCanvas);
    this.atlas.colorSpace = SRGBColorSpace;
    this.atlas.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
    this.cards = new CardInstancer(this.atlas, 192, this.uTime);
    this.scene.add(this.cards.mesh);

    this.burst = new GoldBurst(this.scene);
    this._applyTier();

    // Vòng vẽ theo nhu cầu: chỉ chạy khi có animation / hiệu ứng nền
    this.busyUntil = 0;
    this.ambient = false;
    this.needs = true;
    this.running = false;
    this._frames = [];
    this._slowWindows = 0;
    this._tick = this._tick.bind(this);
  }

  _createRenderer() {
    const t = TIERS[this.tierIdx];
    const r = new WebGLRenderer({ antialias: t.aa, alpha: true, powerPreference: 'high-performance', premultipliedAlpha: true });
    r.setClearColor(0x000000, 0);
    r.shadowMap.type = VSMShadowMap; // bóng mềm, mép mờ như đèn treo
    const cv = r.domElement;
    cv.className = 'g3d-canvas';
    cv.setAttribute('aria-hidden', 'true');
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; if (this.onSlow) this.onSlow('lost'); });
    this.host.appendChild(cv);
    this.renderer = r;
  }

  _applyTier() {
    const t = TIERS[this.tierIdx];
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, t.dpr));
    this.renderer.shadowMap.enabled = t.shadow > 0;
    this.sun.castShadow = t.shadow > 0;
    if (t.shadow) {
      this.sun.shadow.mapSize.set(t.shadow, t.shadow);
      this.sun.shadow.radius = 6;
      this.sun.shadow.blurSamples = 10;
      this.sun.shadow.bias = -0.0005;
      if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    }
    this.tablePlane.visible = t.shadow > 0;
    this.cards.material.needsUpdate = true;
    this.resize(this.W, this.H, true);
  }

  /** Hạ một bậc chất lượng (máy chậm). Trả về false nếu đã ở bậc thấp nhất. */
  degrade() {
    if (this.tierIdx >= TIERS.length - 1) return false;
    this.tierIdx++;
    this._applyTier();
    this.redrawAtlas(); // atlas nhỏ hơn cho bậc thấp (tốn ít bộ nhớ GPU hơn)
    return true;
  }

  /** Kích thước vùng vẽ (px CSS). */
  resize(W, H, force) {
    W = Math.max(1, Math.round(W)); H = Math.max(1, Math.round(H));
    if (!force && W === this.W && H === this.H) return;
    this.W = W; this.H = H;
    this.renderer.setSize(W, H, false);
    // Khoảng cách camera để mặt phẳng z = 0 khớp 1:1 với px CSS
    this.D = H / 2 / Math.tan(MathUtils.degToRad(FOV / 2));
    const cam = this.camera;
    cam.aspect = W / H;
    // near/far ôm sát vùng có lá (z ≈ −0.3D … +0.45D): độ sâu chính xác hơn, kể cả GPU chỉ có bộ đệm sâu 16 bit
    cam.near = this.D * 0.55;
    cam.far = this.D * 1.45;
    cam.position.set(this.shake.x, this.shake.y, this.D);
    cam.updateProjectionMatrix();
    // Đèn chiếu xiên từ trên-trái-trước; khung bóng phủ cả vùng vẽ
    const L = Math.max(W, H);
    this.sun.position.set(-0.22 * L, 0.62 * L, this.D * 0.9);
    this.sun.target.position.set(0, 0, 0);
    const sc = this.sun.shadow.camera;
    sc.left = -L * 0.75; sc.right = L * 0.75; sc.top = L * 0.75; sc.bottom = -L * 0.75;
    sc.near = 1; sc.far = this.D * 3;
    sc.updateProjectionMatrix();
    this.burst.setScale(Math.min(W, H));
    this.needs = true;
  }

  // ---------- Ánh xạ toạ độ DOM → thế giới ----------
  /** Điểm DOM (px trong vùng vẽ) trên mặt phẳng màn hình z. */
  flat(sx, sy, z = 0, out = new Vector3()) {
    const k = (this.D - z) / this.D; // xa hơn thì phải lệch nhiều hơn để vẫn hiện đúng chỗ
    return out.set((sx - this.W / 2) * k, (this.H / 2 - sy) * k, z);
  }

  /** Điểm DOM chiếu lên mặt bàn nghiêng (giao tia nhìn với mặt bàn). */
  onTable(sx, sy, lift = 0, out = new Vector3()) {
    const t = this.table;
    const cam = new Vector3(0, 0, this.D);
    const dir = new Vector3(sx - this.W / 2, this.H / 2 - sy, 0).sub(cam);
    const denom = dir.dot(t.n);
    // giao với mặt phẳng đã nâng lên `lift` → lá dày / chồng cao vẫn hiện đúng ngay trên lá DOM
    const tt = Math.abs(denom) < 1e-6 ? 1 : (t.p.clone().sub(cam).dot(t.n) + lift) / denom;
    return out.copy(cam).addScaledVector(dir, tt);
  }

  /** Cỡ thế giới để một vật rộng `px` (CSS) ở độ sâu z hiện ra đúng `px` trên màn hình. */
  sizeAt(px, z) { return (px * (this.D - z)) / this.D; }

  /** Đặt mặt bàn: tâm (px DOM), kích thước, độ nghiêng (rad). */
  setTable(cx, cy, w, h, tilt) {
    const t = this.table;
    t.tilt = tilt;
    t.p.set(cx - this.W / 2, this.H / 2 - cy, 0);
    t.n.set(0, Math.sin(tilt), Math.cos(tilt)); // pháp tuyến sau khi xoay quanh trục X một góc −tilt
    this.tablePlane.position.copy(t.p);
    this.tablePlane.rotation.set(-tilt, 0, 0);
    this.tablePlane.scale.set(w * 1.25, h * 1.4, 1);
    this.lamp.position.copy(t.p).addScaledVector(t.n, this.D * 0.45);
    this.needs = true;
  }

  /** Vùng tay bài (hứng bóng các lá trên tay). */
  setHand(cx, cy, w, h) {
    if (!w) { this.handPlane.visible = false; return; }
    this.handPlane.visible = TIERS[this.tierIdx].shadow > 0;
    this.flat(cx, cy, -14, this.handPlane.position);
    this.handPlane.scale.set(w * 1.1, h * 1.5, 1);
    this.needs = true;
  }

  // ---------- Vòng vẽ ----------
  /** Giữ vòng vẽ chạy thêm `ms` (animation vừa tạo). */
  keepAlive(ms) {
    this.busyUntil = Math.max(this.busyUntil, performance.now() + ms);
    this.start();
  }

  requestRender() { this.needs = true; this.start(); }

  start() {
    if (this.running || this.lost) return;
    this.running = true;
    this._last = 0;
    this._gsap.ticker.add(this._tick);
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this._gsap.ticker.remove(this._tick);
  }

  /** gsap được truyền vào (để vẽ ĐÚNG sau khi GSAP cập nhật giá trị trong cùng khung hình). */
  useTicker(gsap) { this._gsap = gsap; }

  _tick(time) {
    const now = performance.now();
    const animating = (this.isBusy && this.isBusy()) || now < this.busyUntil || this.burst.alive;
    // Hiệu ứng nền (nhấp nhô / nháy viền) chỉ cần ~30 khung hình/giây
    const ambientFrame = this.ambient && !this.noAmbient && (!this._lastAmbient || now - this._lastAmbient > 31);
    if (!animating && !ambientFrame && !this.needs) {
      if (!this.ambient || this.noAmbient) this.stop();
      return;
    }
    // chỉ nháy viền mà mỗi khung đã > 60 ms (máy không theo kịp) → thôi nháy, để viền sáng đứng yên
    if (ambientFrame) { if (!animating) { this._ambSlow = now - this._lastAmbient > 60 && now - this._lastAmbient < 400 ? (this._ambSlow || 0) + 1 : 0; if (this._ambSlow > 12) this.noAmbient = true; } this._lastAmbient = now; }
    if (animating) this._watch(now);
    else this._prevNow = 0; // khung đứng yên không tính (chỉ đo lúc có chuyển động), số đo cũ vẫn giữ
    this.uTime.value = time;
    if (this.onFrame) this.onFrame(animating);
    this.burst.update(now);
    this.cards.flush();
    this.renderer.render(this.scene, this.camera);
    this.needs = false;
  }

  /** Canh FPS khi đang animation: chậm (< ~32 FPS) 2 lần liên tiếp → hạ chất lượng; hết bậc → báo chậm. */
  _watch(now) {
    const f = this._frames;
    if (this._prevNow && now - this._prevNow < 400) f.push(now - this._prevNow);
    this._prevNow = now;
    if (f.length < 45) return;
    f.sort((a, b) => a - b);
    const median = f[f.length >> 1];
    f.length = 0;
    if (median > 31) {
      if (++this._slowWindows >= 2) {
        this._slowWindows = 0;
        if (!this.degrade() && this.onSlow) this.onSlow('slow');
      }
    } else this._slowWindows = 0;
  }

  /** Vẽ lại atlas (vd. phông chữ vừa tải xong). */
  redrawAtlas() {
    const fresh = drawAtlas(TIERS[this.tierIdx].cell, this.big);
    const g = this.atlasCanvas.getContext('2d');
    if (fresh.width !== this.atlasCanvas.width || fresh.height !== this.atlasCanvas.height) {
      // đổi kích thước: texture trên GPU được cấp vùng nhớ cố định theo kích thước cũ (texStorage2D)
      // → phải bỏ đi để three.js cấp lại, nếu không chỉ một phần atlas được ghi đè (lá bị lẫn ô)
      this.atlasCanvas.width = fresh.width;
      this.atlasCanvas.height = fresh.height;
      this.atlas.dispose();
    }
    g.clearRect(0, 0, this.atlasCanvas.width, this.atlasCanvas.height);
    g.drawImage(fresh, 0, 0);
    this.atlas.needsUpdate = true;
    this.requestRender();
  }

  dispose() {
    this.stop();
    this.cards.dispose();
    this.atlas.dispose();
    this.burst.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}

/** Hạt vàng khi thắng: một khối Points (1 draw call), vật lý đơn giản trên CPU. */
class GoldBurst {
  constructor(scene, max = 260) {
    this.max = max;
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 3);
    this.vel = new Float32Array(max * 3);
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(this.pos, 3));
    geo.setAttribute('color', new BufferAttribute(this.col, 3));
    const dot = document.createElement('canvas');
    dot.width = dot.height = 64;
    const g = dot.getContext('2d');
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,240,1)');
    grd.addColorStop(0.25, 'rgba(255,220,120,.9)');
    grd.addColorStop(1, 'rgba(255,180,40,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    this.tex = new CanvasTexture(dot);
    this.mat = new PointsMaterial({ size: 14, map: this.tex, vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending, sizeAttenuation: true });
    this.points = new Points(geo, this.mat);
    this.points.frustumCulled = false;
    this.points.visible = false;
    this.points.renderOrder = 5;
    scene.add(this.points);
    this.alive = false;
    this.scale = 600;
  }

  setScale(s) { this.scale = s; this.mat.size = Math.max(9, s * 0.03); }

  /** Bắn hạt từ điểm p (thế giới). */
  /**
   * Bắn hạt từ điểm p (thế giới).
   * o.ring: vòng sóng toả ra mặt phẳng (chặt) · o.red: màu đỏ cam thay cho vàng
   */
  fire(p, n = 140, o = {}) {
    n = Math.min(n, this.max);
    const sp = this.scale;
    this.kind = o.ring ? 'ring' : 'burst';
    for (let i = 0; i < this.max; i++) {
      const on = i < n;
      const a = Math.random() * Math.PI * 2;
      const up = 0.35 + Math.random() * 0.9;
      const v = sp * (0.35 + Math.random() * 0.75);
      this.pos.set(on ? [p.x, p.y, p.z + 10] : [0, 0, -1e5], i * 3);
      if (o.ring) this.vel.set([Math.cos(a) * sp * 1.25, Math.sin(a) * sp * 0.8, (Math.random() - 0.3) * sp * 0.25], i * 3);
      else this.vel.set([Math.cos(a) * v * 0.9, Math.sin(a) * v * 0.6 + up * sp * 0.7, (Math.random() * 0.8 + 0.2) * sp * 0.6], i * 3);
      const warm = Math.random();
      if (o.red) this.col.set([1, 0.25 + warm * 0.35, 0.12 + warm * 0.1], i * 3);
      else this.col.set([1, 0.72 + warm * 0.25, 0.25 + warm * 0.35], i * 3);
    }
    this.n = n;
    this.t0 = performance.now();
    this.prev = this.t0;
    this.alive = true;
    this.points.visible = true;
    this.mat.opacity = 1;
    this.points.geometry.attributes.color.needsUpdate = true;
  }

  update(now) {
    if (!this.alive) return;
    const dt = Math.min(0.05, (now - this.prev) / 1000);
    this.prev = now;
    const age = (now - this.t0) / 1000;
    const ring = this.kind === 'ring';
    const gravity = ring ? 0 : this.scale * 1.6;
    const drag = ring ? 0.93 : 0.985;
    for (let i = 0; i < this.n; i++) {
      const k = i * 3;
      this.vel[k + 1] -= gravity * dt;
      this.vel[k] *= drag; this.vel[k + 2] *= 0.97;
      if (ring) this.vel[k + 1] *= drag;
      this.pos[k] += this.vel[k] * dt;
      this.pos[k + 1] += this.vel[k + 1] * dt;
      this.pos[k + 2] += this.vel[k + 2] * dt;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    const life = ring ? 0.75 : 1.4;
    this.mat.opacity = Math.max(0, 1 - Math.max(0, age - life / 2) / (life / 2));
    if (age > life) { this.alive = false; this.points.visible = false; }
  }

  dispose() { this.points.geometry.dispose(); this.mat.dispose(); this.tex.dispose(); }
}
