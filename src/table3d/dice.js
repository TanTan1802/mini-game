// Xúc xắc 3D (Cá Ngựa, Cờ Tỷ Phú, Bầu Cua): khối lập phương bo góc lăn trên một canvas nhỏ
// phủ đúng chỗ xúc xắc DOM. Kết quả đã biết trước → quỹ đạo được tính sẵn (không cần mô phỏng
// vật lý): bay vào, nảy 2–3 lần, xoay chậm dần rồi dừng đúng mặt kết quả, đúng vị trí và kích thước
// của xúc xắc DOM — rồi trả lại cho DOM (mặt hiện giống hệt nên không thấy chỗ nối).
//
// Mặt (theo pháp tuyến trong hệ toạ độ của khối, cạnh = 1):
//   ô 0: +Z  · ô 1: −Z  · ô 2: +X  · ô 3: −X  · ô 4: +Y  · ô 5: −Y
//   xúc xắc chấm: ô i mang giá trị FACE_VAL[i] (hai mặt đối nhau cộng lại = 7)
import {
  WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, Mesh, PlaneGeometry,
  ShadowMaterial, MeshStandardMaterial, CanvasTexture, SRGBColorSpace, Quaternion, Vector3, Matrix4,
  PCFSoftShadowMap, MathUtils, Points, PointsMaterial, BufferGeometry, BufferAttribute, AdditiveBlending, NormalBlending,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const FACE_VAL = [1, 6, 2, 5, 3, 4];
/** Cơ sở (phải r, lên u, pháp tuyến n) của từng ô mặt — khớp phép chiếu UV trong shader. */
const BASIS = [
  [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
  [[-1, 0, 0], [0, 1, 0], [0, 0, -1]],
  [[0, 0, -1], [0, 1, 0], [1, 0, 0]],
  [[0, 0, 1], [0, 1, 0], [-1, 0, 0]],
  [[1, 0, 0], [0, 0, -1], [0, 1, 0]],
  [[1, 0, 0], [0, 0, 1], [0, -1, 0]],
];
const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const FOV = 30;

/** Quaternion đặt mặt có giá trị `v` hướng về camera, chữ / chấm đứng thẳng, xoay thêm `rz` quanh trục nhìn. */
export function restQuat(v, rz = 0) {
  const f = Math.max(0, FACE_VAL.indexOf(v));
  const [r, u, n] = BASIS[f];
  const m = new Matrix4().set(r[0], r[1], r[2], 0, u[0], u[1], u[2], 0, n[0], n[1], n[2], 0, 0, 0, 0, 1);
  const q = new Quaternion().setFromRotationMatrix(m);
  return new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), rz).multiply(q);
}

/** Độ cao (về phía camera, theo cạnh xúc xắc) tại tiến độ t của cú ném: rơi xuống rồi nảy nhỏ dần. */
export function bounceHeight(t, h0 = 2.2) {
  const seg = [[0.4, 0.5], [0.66, 0.16], [0.82, 0.04]];
  if (t < seg[0][0]) { const u = t / seg[0][0]; return h0 * (1 - u * u); }
  for (let i = 1; i < seg.length; i++) {
    if (t < seg[i][0]) { const a = seg[i - 1][0]; const u = (t - a) / (seg[i][0] - a); return seg[i - 1][1] * 4 * u * (1 - u); }
  }
  const a = seg[seg.length - 1][0];
  if (t < 0.92) { const u = (t - a) / (0.92 - a); return seg[seg.length - 1][1] * 4 * u * (1 - u); }
  return 0;
}

// ---------- Atlas 6 mặt (3 × 2 ô) ----------
function faceBg(g, x, y, w) {
  const grd = g.createRadialGradient(x + w * 0.3, y + w * 0.25, 0, x + w * 0.3, y + w * 0.25, w * 0.95);
  grd.addColorStop(0, '#ffffff');
  grd.addColorStop(0.6, '#f2ecdf');
  grd.addColorStop(1, '#d9cfb9');
  g.fillStyle = grd;
  g.fillRect(x, y, w, w);
}

function drawPips(g, x, y, w, v) {
  const pad = w * 0.15;
  const cell = (w - pad * 2) / 3;
  for (const i of PIPS[v]) {
    const cx = x + pad + cell * (i % 3 + 0.5);
    const cy = y + pad + cell * (Math.floor(i / 3) + 0.5);
    const red = v === 1;
    const r = cell * (red ? 0.47 : 0.39);
    const grd = g.createRadialGradient(cx - r * 0.3, cy - r * 0.4, 0, cx, cy, r);
    grd.addColorStop(0, red ? '#ff6b6b' : '#555');
    grd.addColorStop(1, red ? '#a51d33' : '#111');
    g.fillStyle = grd;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
  }
}

/**
 * @param faces  null → xúc xắc chấm; hoặc 6 mặt theo giá trị 1..6: { text } (emoji) hay { svg }
 * @param onLate gọi lại khi ảnh SVG tải xong (vẽ lại texture)
 */
export function drawDiceAtlas(cell, faces, onLate, doc = document) {
  const cv = doc.createElement('canvas');
  cv.width = cell * 3;
  cv.height = cell * 2;
  const g = cv.getContext('2d');
  for (let f = 0; f < 6; f++) {
    const x = (f % 3) * cell;
    const y = Math.floor(f / 3) * cell;
    const v = FACE_VAL[f];
    faceBg(g, x, y, cell);
    if (!faces) { drawPips(g, x, y, cell, v); continue; }
    const face = faces[v - 1] || {};
    if (face.svg) {
      const img = new Image();
      img.onload = () => { g.drawImage(img, x + cell * 0.16, y + cell * 0.16, cell * 0.68, cell * 0.68); if (onLate) onLate(); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(face.svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" '));
    } else if (face.text) {
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `${Math.round(cell * 0.62)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
      g.fillText(face.text, x + cell / 2, y + cell * 0.54);
    }
  }
  return cv;
}

function diceMaterial(tex) {
  // nhựa bóng: điểm sáng của đèn chạy trên mặt xúc xắc khi lăn
  const mat = new MeshStandardMaterial({ map: tex, roughness: 0.26, metalness: 0 });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObjPos;\nvarying vec3 vObjN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjPos = position;\nvObjN = normal;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObjPos;\nvarying vec3 vObjN;')
      .replace('#include <map_fragment>', `
        vec3 an = abs(vObjN);
        vec3 p = vObjPos;
        float f; vec2 fuv;
        if (an.z >= an.x && an.z >= an.y) { if (vObjN.z > 0.0) { f = 0.0; fuv = p.xy; } else { f = 1.0; fuv = vec2(-p.x, p.y); } }
        else if (an.x >= an.y) { if (vObjN.x > 0.0) { f = 2.0; fuv = vec2(-p.z, p.y); } else { f = 3.0; fuv = vec2(p.z, p.y); } }
        else { if (vObjN.y > 0.0) { f = 4.0; fuv = vec2(p.x, -p.z); } else { f = 5.0; fuv = vec2(p.x, p.z); } }
        fuv = clamp(fuv + 0.5, 0.01, 0.99);
        float row = floor((f + 0.5) / 3.0);
        float col = f - row * 3.0;
        vec4 texel = texture2D(map, vec2((col + fuv.x) / 3.0, (fuv.y + 1.0 - row) / 2.0));
        diffuseColor *= texel;`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.14;');
  };
  mat.customProgramCacheKey = () => 'vct-dice-v1';
  return mat;
}

const easeOut = (t, p = 3) => 1 - (1 - t) ** p;

/** Kết quả đáng ăn mừng: một viên ra 6 (Cá Ngựa) hoặc mọi viên giống nhau (đôi Tỷ Phú, ba con Bầu Cua). */
export function isSpecial(values, pips = true) {
  if (!values.length) return false;
  if (values.length === 1) return pips && values[0] === 6;
  return values.every((v) => v === values[0]);
}

/** Hạt: bụi khi xúc xắc chạm bàn (xám nhạt, tan nhanh) và hạt vàng khi ra kết quả đặc biệt. */
class Sparks {
  constructor(scene, max = 160) {
    this.max = max;
    // mỗi lớp hạt: mảng vị trí / màu (gắn vào geometry) + vận tốc / tuổi / thọ (chỉ CPU)
    const layer = () => ({ pos: new Float32Array(max * 3), col: new Float32Array(max * 3), vel: new Float32Array(max * 3), age: new Float32Array(max), life: new Float32Array(max), n: 0 });
    this.d = layer();
    this.g = layer();
    const geoOf = (L) => {
      const geo = new BufferGeometry();
      geo.setAttribute('position', new BufferAttribute(L.pos, 3));
      geo.setAttribute('color', new BufferAttribute(L.col, 3));
      return geo;
    };
    const dot = document.createElement('canvas');
    dot.width = dot.height = 32;
    const g = dot.getContext('2d');
    const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 32, 32);
    this.tex = new CanvasTexture(dot);
    // hai lớp: bụi (trộn thường) và hạt vàng (cộng sáng)
    this.dust = new Points(geoOf(this.d), new PointsMaterial({ size: 10, map: this.tex, vertexColors: true, transparent: true, opacity: 0.5, depthWrite: false, blending: NormalBlending }));
    this.gold = new Points(geoOf(this.g), new PointsMaterial({ size: 12, map: this.tex, vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending }));
    for (const p of [this.dust, this.gold]) { p.frustumCulled = false; scene.add(p); }
    this.clear();
  }

  clear() {
    for (const L of [this.d, this.g]) { L.pos.fill(-1e5); L.n = 0; L.life.fill(0); }
    this.dust.geometry.attributes.position.needsUpdate = true;
    this.gold.geometry.attributes.position.needsUpdate = true;
  }

  _emit(L, x, y, z, vx, vy, vz, life, r, g, b) {
    const i = L.n++ % this.max;
    L.pos.set([x, y, z], i * 3);
    L.vel.set([vx, vy, vz], i * 3);
    L.col.set([r, g, b], i * 3);
    L.age[i] = 0;
    L.life[i] = life;
  }

  /** Bụi toả ra quanh chân xúc xắc (cạnh s) khi chạm bàn. */
  puff(x, y, z, s, n = 9) {
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2;
      const v = s * (0.9 + Math.random() * 0.9);
      this._emit(this.d, x + Math.cos(a) * s * 0.45, y + Math.sin(a) * s * 0.35, z, Math.cos(a) * v, Math.sin(a) * v * 0.7, s * 0.3 * Math.random(), 0.45 + Math.random() * 0.2, 0.92, 0.88, 0.8);
    }
    this.dust.material.size = Math.max(6, s * 0.28);
    this.dust.geometry.attributes.color.needsUpdate = true;
  }

  /** Hạt vàng bắn lên (kết quả đặc biệt). */
  burst(x, y, z, s, n = 70) {
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2;
      const v = s * (2 + Math.random() * 3.2);
      const w = Math.random();
      this._emit(this.g, x, y, z + s * 0.3, Math.cos(a) * v, Math.sin(a) * v * 0.8 + s * 2.2, s * (1 + Math.random() * 2), 0.9 + Math.random() * 0.5, 1, 0.72 + w * 0.25, 0.25 + w * 0.35);
    }
    this.gold.material.size = Math.max(8, s * 0.32);
    this.gold.geometry.attributes.color.needsUpdate = true;
  }

  get alive() { return this.d.life.some((l, i) => this.d.age[i] < l) || this.g.life.some((l, i) => this.g.age[i] < l); }

  update(dt, s) {
    for (const [L, gravity, drag] of [[this.d, 0, 0.9], [this.g, s * 9, 0.985]]) {
      for (let i = 0; i < this.max; i++) {
        if (L.age[i] >= L.life[i]) { L.pos[i * 3 + 2] = -1e5; continue; }
        L.age[i] += dt;
        const k = i * 3;
        L.vel[k + 1] -= gravity * dt;
        L.vel[k] *= drag; L.vel[k + 1] *= L === this.d ? drag : 1; L.vel[k + 2] *= drag;
        L.pos[k] += L.vel[k] * dt; L.pos[k + 1] += L.vel[k + 1] * dt; L.pos[k + 2] += L.vel[k + 2] * dt;
      }
    }
    this.dust.geometry.attributes.position.needsUpdate = true;
    this.gold.geometry.attributes.position.needsUpdate = true;
  }
}

/**
 * Bộ đổ xúc xắc: một canvas cố định (position: fixed) đi theo các xúc xắc DOM đang lăn.
 * roll([{ el, value, faces?, mode: 'throw' | 'settle', delay (ms), duration (ms) }]) → Promise
 */
export class DiceRoller {
  constructor(gsap, opts = {}) {
    this.gsap = gsap;
    this.maxDpr = opts.dpr || 1.75;
    this.shadows = opts.shadows !== false;
    const host = document.createElement('div');
    host.className = 'g3d-dice-host hidden';
    document.body.appendChild(host);
    this.host = host;
    const r = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    r.setClearColor(0x000000, 0);
    r.outputColorSpace = SRGBColorSpace;
    r.shadowMap.enabled = this.shadows;
    r.shadowMap.type = PCFSoftShadowMap;
    r.domElement.className = 'g3d-canvas';
    host.appendChild(r.domElement);
    r.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; if (opts.onLost) opts.onLost(); });
    this.renderer = r;
    this.scene = new Scene();
    this.camera = new PerspectiveCamera(FOV, 1, 1, 1000);
    this.scene.add(new HemisphereLight(0xffffff, 0x705030, 2.1));
    const sun = new DirectionalLight(0xfff4e2, 1.6);
    sun.castShadow = this.shadows;
    sun.shadow.mapSize.set(512, 512);
    sun.shadow.radius = 4;
    this.sun = sun;
    this.scene.add(sun, sun.target);
    this.floor = new Mesh(new PlaneGeometry(1, 1), new ShadowMaterial({ opacity: 0.32 }));
    this.floor.receiveShadow = true;
    this.scene.add(this.floor);
    this.geo = new RoundedBoxGeometry(1, 1, 1, 4, 0.13);
    this.sparks = new Sparks(this.scene);
    this.mats = new Map();
    this.pool = [];
    this.active = [];
    this.W = 0; this.H = 0;
    this._tick = () => this._frame();
  }

  _material(faces) {
    const key = faces ? faces.map((f) => f.text || 'svg').join('|') : 'pips';
    if (!this.mats.has(key)) {
      const tex = new CanvasTexture(null);
      tex.colorSpace = SRGBColorSpace;
      tex.anisotropy = 4;
      tex.image = drawDiceAtlas(128, faces, () => { tex.needsUpdate = true; });
      tex.needsUpdate = true;
      this.mats.set(key, diceMaterial(tex));
    }
    return this.mats.get(key);
  }

  _mesh(mat) {
    const m = this.pool.pop() || new Mesh(this.geo, mat);
    m.material = mat;
    m.castShadow = this.shadows;
    m.visible = true;
    this.scene.add(m);
    return m;
  }

  /** Khung (toạ độ màn hình) bao các xúc xắc, chừa lề cho đường bay vào. */
  _bounds(list) {
    let x0 = Infinity; let y0 = Infinity; let x1 = -Infinity; let y1 = -Infinity; let s = 0;
    for (const d of list) {
      const r = d.el.getBoundingClientRect();
      x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom);
      s = Math.max(s, d.el.offsetWidth || r.width);
    }
    const m = s * 2.8;
    return { x: x0 - m, y: y0 - m, w: x1 - x0 + m * 2, h: y1 - y0 + m * 2, s };
  }

  roll(list) {
    list = list.filter((d) => d.el && d.el.isConnected);
    if (!list.length || this.lost) return Promise.resolve();
    // đang lăn dở lượt trước → kết thúc ngay
    this._finish(true);
    const b = this._bounds(list);
    this.box = b;
    this.list = list;
    const dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr);
    this.renderer.setPixelRatio(dpr);
    if (Math.round(b.w) !== this.W || Math.round(b.h) !== this.H) {
      this.W = Math.round(b.w); this.H = Math.round(b.h);
      this.renderer.setSize(this.W, this.H, false);
    }
    const D = (this.H / 2) / Math.tan(MathUtils.degToRad(FOV / 2));
    this.D = D;
    const cam = this.camera;
    cam.aspect = this.W / this.H;
    cam.near = D * 0.3;
    cam.far = D * 1.6;
    cam.position.set(0, 0, D);
    cam.updateProjectionMatrix();
    // đèn từ trên-trái-trước, bóng đổ xuống mặt bàn (mặt trên xúc xắc nằm đúng mặt phẳng z = 0)
    const L = Math.max(this.W, this.H);
    this.sun.position.set(-0.35 * L, 0.55 * L, D * 0.8);
    const sc = this.sun.shadow.camera;
    sc.left = -L; sc.right = L; sc.top = L; sc.bottom = -L; sc.near = 1; sc.far = D * 3;
    sc.updateProjectionMatrix();
    this.floor.scale.set(this.W * 1.2, this.H * 1.2, 1);
    this.floor.position.set(0, 0, -b.s);

    const t0 = performance.now();
    this.prevNow = t0;
    this.sparks.clear();
    this.special = isSpecial(list.map((d) => d.value), !list[0].faces);
    this.dice = list.map((d, i) => {
      const s = d.el.offsetWidth || 40;
      const mesh = this._mesh(this._material(d.faces || null));
      const mode = d.mode || 'throw';
      const rz = d.rz != null ? d.rz : 0;
      const final = restQuat(d.value, rz);
      const axis = new Vector3(Math.random() - 0.5, Math.random() - 0.5, (Math.random() - 0.5) * 0.6).normalize();
      const turns = mode === 'throw' ? (2.2 + Math.random() * 1.2) * Math.PI * 2 : 0.9 + Math.random() * 0.5;
      // bay vào từ phía trên-trái, mỗi viên lệch nhau một chút
      const off = mode === 'throw' ? { x: -(2.1 + Math.random() * 0.4) * s + i * 0.35 * s, y: (1.4 + Math.random() * 0.5) * s - i * 0.3 * s } : { x: 0, y: 0 };
      return { ...d, s, mesh, mode, final, axis, turns, off, t0: t0 + (d.delay || 0), dur: Math.max(250, d.duration || (mode === 'throw' ? 1050 : 520)), done: false, lastT: 0 };
    });
    this.host.classList.remove('hidden', 'fade');
    this.gsap.ticker.add(this._tick);
    this._frame();
    return new Promise((res) => { this._resolve = res; });
  }

  _frame() {
    const now = performance.now();
    const b = this.box;
    // canvas đi theo xúc xắc DOM (trang cuộn, bố cục đổi giữa chừng)
    const nb = this._bounds(this.list);
    b.x = nb.x + (nb.w - this.W) / 2; b.y = nb.y + (nb.h - this.H) / 2;
    const st = this.host.style;
    st.left = `${b.x}px`; st.top = `${b.y}px`; st.width = `${this.W}px`; st.height = `${this.H}px`;
    let all = true;
    const q = new Quaternion();
    for (const d of this.dice) {
      if (!this.settledAt) d.el.style.opacity = '0';
      const r = d.el.getBoundingClientRect();
      const px = r.left + r.width / 2 - b.x - this.W / 2;
      const py = this.H / 2 - (r.top + r.height / 2 - b.y);
      const t = Math.min(1, Math.max(0, (now - d.t0) / d.dur));
      if (t < 1) all = false;
      const s = d.s;
      let h;
      let k;
      if (d.mode === 'throw') { h = bounceHeight(t) * s; k = easeOut(t, 3); } else { h = (t < 0.6 ? 0.55 * 4 * (t / 0.6) * (1 - t / 0.6) : 0.08 * 4 * ((t - 0.6) / 0.4) * (1 - (t - 0.6) / 0.4)) * s; k = easeOut(t, 2); }
      const m = d.mesh;
      m.scale.setScalar(s);
      m.position.set(px + d.off.x * (1 - k), py + d.off.y * (1 - k), -s / 2 + h);
      // xoay quanh một trục ngẫu nhiên, góc giảm dần về 0 → dừng đúng mặt kết quả
      const spin = d.turns * (1 - easeOut(t, d.mode === 'throw' ? 2.4 : 2));
      q.setFromAxisAngle(d.axis, spin);
      m.quaternion.copy(d.final).multiply(q);
      m.visible = !this.settledAt && (now >= d.t0 || d.mode === 'settle');
      // chạm bàn (cuối mỗi đoạn rơi / nảy): toả bụi
      const hits = d.mode === 'throw' ? [0.4, 0.66, 0.82] : [0.6];
      for (const hT of hits) if (d.lastT < hT && t >= hT) this.sparks.puff(m.position.x, m.position.y, -s, s, hT === hits[0] ? 10 : 6);
      if (d.lastT < 1 && t >= 1 && this.special) this.sparks.burst(m.position.x, m.position.y, -s / 2, s);
      d.lastT = t;
    }
    const dt = Math.min(0.05, (now - this.prevNow) / 1000);
    this.prevNow = now;
    this.sparks.update(dt, this.box.s);
    this.renderer.render(this.scene, this.camera);
    // xong: chờ hạt vàng tan hết rồi mới trả lại cho DOM (xúc xắc DOM vẫn hiện bên dưới)
    if (all) {
      if (!this.settledAt) {
        this.settledAt = now;
        for (const d of this.dice) d.el.style.opacity = '';
        for (const d of this.dice) d.mesh.visible = false;
        // báo xong ngay khi xúc xắc dừng (hạt còn bay thêm một lúc trên canvas)
        const res = this._resolve;
        this._resolve = null;
        if (res) res();
      }
      if (!this.sparks.alive || now - this.settledAt > 1600) this._finish(false);
    }
  }

  /** Kết thúc: trả xúc xắc lại cho DOM (cùng mặt, cùng chỗ) rồi ẩn canvas. */
  _finish(now) {
    if (!this.dice) return;
    this.gsap.ticker.remove(this._tick);
    for (const d of this.dice) {
      d.el.style.opacity = '';
      d.mesh.visible = false;
      this.scene.remove(d.mesh);
      this.pool.push(d.mesh);
    }
    this.dice = null;
    this.settledAt = 0;
    this.sparks.clear();
    if (now) this.host.classList.add('hidden');
    else {
      this.host.classList.add('fade');
      setTimeout(() => { if (!this.dice) this.host.classList.add('hidden'); }, 160);
    }
    const res = this._resolve;
    this._resolve = null;
    if (res) res();
  }

  dispose() {
    this._finish(true);
    this.renderer.dispose();
    this.host.remove();
  }
}
