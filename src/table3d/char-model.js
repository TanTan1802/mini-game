// Nhân vật 3D dáng người trưởng thành, nét hoạt hình mềm mại, dựng từ đúng cấu hình của Avatar (public/js/avatar.js).
// Cơ thể: lưới MakeHuman (CC0, human.js) có xương tới từng ngón tay và biến dạng nét mặt thật; tóc: char-hair.js;
// quần áo: char-cloth.js; phụ kiện + đạo cụ + vật thể cảm xúc: char-props.js.
// Đơn vị của lưới: đêximét. Nhóm `root` thu nhỏ sao cho tâm đầu ở gốc toạ độ và bàn chân ở y = FEET.
import {
  Group, Mesh, SkinnedMesh, Skeleton, Bone, MeshStandardMaterial, MeshBasicMaterial, BufferGeometry, BufferAttribute, Float32BufferAttribute, Uint16BufferAttribute,
  Color, Matrix4, Quaternion, Vector3, CanvasTexture, SRGBColorSpace, RepeatWrapping, DoubleSide, CircleGeometry, SphereGeometry, BoxGeometry,
} from 'three';
import { Parts, addAcc, addProp, EMO_FX, MAT, tor, cyl, sph, box } from './char-props.js';
import { Hair, buildHair, measureSkull } from './char-hair.js';
import { measure, sew, hem, loops, collar, finish, print, relax } from './char-cloth.js';

export { MAT };
const PI = Math.PI;
export const FEET = -6.6;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const V = (x, y, z) => new Vector3(x, y, z);
const hasDom = () => typeof document !== 'undefined';
export function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16); const c = (v) => Math.max(0, Math.min(255, Math.round(v * f)));
  return '#' + ((c((n >> 16) & 255) << 16) | (c((n >> 8) & 255) << 8) | c(n & 255)).toString(16).padStart(6, '0');
}
const mixc = (a, b, t) => '#' + new Color(a).lerp(new Color(b), t).getHexString();
const rgb = (hex) => { const c = new Color(hex); return [c.r, c.g, c.b]; };
/** Bóng tóc: vệt sáng chạy ngang các sợi (theo hướng sợi `sdir`), như tóc thật chứ không như nhựa. */
function silky(m, k = 1) {
  m.onBeforeCompile = (s) => {
    s.uniforms.uSilk = { value: k };
    s.vertexShader = 'attribute vec3 sdir; varying vec3 vSd;\n' + s.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvSd = normalMatrix * sdir;');
    s.fragmentShader = 'varying vec3 vSd; uniform float uSilk;\n' + s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    { vec3 kl = directionalLights[0].direction; vec3 kh = normalize(kl + geometryViewDir); float ns = (diffuseColor.g - vColor.g * 0.8) * 0.5;
      vec3 kt = normalize(normalize(vSd) + normal * (0.1 + ns)); float th = dot(kt, kh); float a = sqrt(max(0.0, 1.0 - th * th)); float f = clamp(dot(normal, kl) * 0.8 + 0.25, 0.0, 1.0);
      vec3 k2 = normalize(normalize(vSd) - normal * (0.16 - ns)); float t2 = dot(k2, kh); float b = sqrt(max(0.0, 1.0 - t2 * t2));
      float up = (normal.y - 0.42) / 0.3; f *= 0.22 + 0.95 * exp(-up * up); // vệt bóng là một vòng quanh đỉnh đầu; mái và tóc buông thẳng đứng thì tối hơn
      reflectedLight.directSpecular += uSilk * f * (vec3(0.13, 0.12, 0.108) * pow(a, 90.0) + (diffuseColor.rgb * 1.3 + 0.03) * pow(b, 22.0) * 0.55); }
    #endif`);
  };
  return m;
}
/** Da: ánh sáng thấm qua da nên ranh giới sáng–tối ngả hồng và mềm */
function fleshy(m) {
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    { float nl = dot(normal, directionalLights[0].direction); float w = clamp((nl + 0.45) / 1.45, 0.0, 1.0) - clamp(nl, 0.0, 1.0);
      reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.42, 0.3) * w * 0.42;
      float fr = pow(1.0 - clamp(dot(normal, geometryViewDir), 0.0, 1.0), 3.0); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.72, 0.6) * fr * 0.22; }
    #endif`);
  };
  return m;
}
const hash = (i) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const HATS = [3, 4, 7, 9, 10];

/** Nam hay nữ: suy từ kiểu tóc, váy, hoa/nơ cài khi mục Dáng để Tự động. */
export function figureOf(c) { if (c.figure) return c.figure === 2 ? 'female' : 'male'; return c.outfit === 5 || [2, 3, 5].includes(c.hair) || [8, 11].includes(c.acc) ? 'female' : 'male'; }

// ---------- Ảnh vẽ: mặt, mắt, sợi tóc, vải ----------
function canvas(w, h, draw) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new CanvasTexture(cv); t.anisotropy = 4; return t; }
let strandTex; let weaveTex;
function strands() {
  if (strandTex || !hasDom()) return strandTex || null;
  strandTex = canvas(256, 64, (g, w, h) => { g.fillStyle = '#e4e4e4'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { const x = (i * 97.3) % w; const l = (i * 53) % 100 / 100; g.fillStyle = l > 0.5 ? `rgba(255,255,255,${0.1 + l * 0.35})` : `rgba(70,60,60,${0.1 + l * 0.5})`; g.fillRect(x, 0, 0.8 + l * 1.6, h); } });
  strandTex.colorSpace = SRGBColorSpace; strandTex.wrapS = strandTex.wrapT = RepeatWrapping; return strandTex;
}

const EYE = ['#5a3a22', '#7a4a24', '#8a5528', '#4f7a4a', '#7c5a2a', '#6b4fb0', '#2f6fb5', '#6a5240'];
function irisTex(color) {
  if (!hasDom()) return null;
  const t = canvas(256, 256, (g) => {
    g.fillStyle = '#f7f3ef'; g.fillRect(0, 0, 256, 256); const c = 128;
    const w = g.createRadialGradient(c, c, 50, c, c, 128); w.addColorStop(0, 'rgba(255,255,255,0)'); w.addColorStop(1, 'rgba(190,150,140,.55)'); g.fillStyle = w; g.fillRect(0, 0, 256, 256);
    const R = 72; const ir = g.createRadialGradient(c, c + 14, 8, c, c, R); ir.addColorStop(0, shade(color, 1.75)); ir.addColorStop(0.55, shade(color, 1.15)); ir.addColorStop(0.86, shade(color, 0.7)); ir.addColorStop(1, shade(color, 0.28));
    g.fillStyle = ir; g.beginPath(); g.arc(c, c, R, 0, 7); g.fill();
    for (let i = 0; i < 90; i++) { const a = i * 2.4; g.strokeStyle = i % 2 ? 'rgba(255,240,210,.16)' : 'rgba(20,10,5,.2)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(c + Math.cos(a) * 32, c + Math.sin(a) * 32); g.lineTo(c + Math.cos(a) * (52 + (i % 5) * 4), c + Math.sin(a) * (52 + (i % 5) * 4)); g.stroke(); }
    g.fillStyle = '#0b0706'; g.beginPath(); g.arc(c, c, 32, 0, 7); g.fill();
    const sh = g.createLinearGradient(0, c - R, 0, c); sh.addColorStop(0, 'rgba(20,8,4,.6)'); sh.addColorStop(1, 'rgba(20,8,4,0)'); g.fillStyle = sh; g.beginPath(); g.arc(c, c, R, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(c - 24, c - 26, 15, 0, 7); g.fill(); g.globalAlpha = 0.65; g.beginPath(); g.arc(c + 24, c + 24, 7, 0, 7); g.fill();
  });
  t.colorSpace = SRGBColorSpace; return t;
}

/** Trang điểm khuôn mặt (nhìn thẳng): má hồng, môi, lông mày, viền mi, bóng râu mờ của nam */
function faceTex(L, skin, hair, female, old, beard) {
  if (!hasDom()) return null;
  const W = 768; const Hh = Math.round(W * (L.y1 - L.y0) / (2 * L.x));
  const t = canvas(W, Hh, (g) => {
    g.fillStyle = skin; g.fillRect(0, 0, W, Hh);
    const k = W / (2 * L.x); g.translate(W / 2, L.y1 * k); g.scale(k, -k); g.lineCap = 'round';
    const blob = (x, y, rx, ry, col, a) => { g.save(); g.translate(x, y); g.scale(rx, ry); const r = g.createRadialGradient(0, 0, 0, 0, 0, 1); const c = rgb255(col); r.addColorStop(0, `rgba(${c},${a})`); r.addColorStop(1, `rgba(${c},0)`); g.fillStyle = r; g.fillRect(-1, -1, 2, 2); g.restore(); };
    const ex = L.eye[0]; const ey = L.eye[1]; const my = L.mouth; const red = mixc(skin, '#e0405a', 0.6); const dk = shade(skin, 0.62);
    [-1, 1].forEach((s) => { blob(s * (ex + 0.17), my + (ey - my) * 0.42, 0.33, 0.25, red, old ? 0.12 : female ? 0.46 : 0.14); blob(s * ex, ey + 0.13, 0.3, 0.17, female ? mixc(skin, '#a04a50', 0.55) : dk, female ? 0.5 : 0.28); blob(s * ex, ey - 0.16, 0.24, 0.08, dk, 0.25); });
    blob(0, my + (ey - my) * 0.5, 0.17, 0.15, red, female ? 0.35 : 0.22);
    if (!female) { blob(0, my - 0.3, 0.55, 0.34, mixc(skin, '#4a4a52', 0.6), 0.44); blob(0, my + 0.15, 0.3, 0.09, mixc(skin, '#4a4a52', 0.6), 0.4); }
    // nếp mí mắt, quầng mềm dưới mi
    const ld = L.lid; const crease = mixc(shade(skin, 0.6), '#7a3a34', 0.35);
    // nét mềm, thuôn hai đầu: nhiều đoạn ngắn, đậm giữa nhạt hai đầu, có quầng
    const soft = (A, B, C, w, a, col) => { g.strokeStyle = col; g.lineCap = 'butt'; const at = (u) => [0, 1].map((k) => (1 - u) * (1 - u) * A[k] + 2 * u * (1 - u) * B[k] + u * u * C[k]); [[3.6, 0.16], [2.2, 0.24], [1, 0.6]].forEach(([m, q]) => { for (let i = 0; i < 22; i++) { const u = i / 22; g.globalAlpha = a * q * Math.sin((u + 0.02) * PI) ** 0.8; g.lineWidth = w * m * (0.55 + 0.45 * Math.sin(u * PI)); g.beginPath(); g.moveTo(...at(u)); g.lineTo(...at(u + 1 / 21)); g.stroke(); } }); g.globalAlpha = 1; g.lineCap = 'round'; };
    [-1, 1].forEach((s) => {
      const x0 = ld.x0 + 0.02; const x1 = ld.x1 - 0.02; const xm = (x0 + x1) / 2; const y = ld.y1; const up = female ? 0.055 : 0.04;
      soft([s * x0, ey + 0.05], [s * (xm - 0.02), y + up * 2.2], [s * x1, y - 0.01], 0.014, 0.8, crease);
      soft([s * (x0 + 0.05), ld.y0 - 0.01], [s * xm, ld.y0 - 0.05], [s * (x1 - 0.01), ey - 0.03], 0.012, 0.4, crease);
      blob(s * 0.1, my + (ey - my) * 0.34, 0.06, 0.05, dk, 0.35);
    });
    if (old) { // nếp nhăn: trán, đuôi mắt, bọng mắt, rãnh mũi má, khoé miệng
      const wr = shade(skin, 0.55); const ln = (q, w, a) => soft(q[0], q[1], q[2], w, a, wr);
      [0.2, 0.31, 0.42].forEach((d, i) => ln([[-0.4 + i * 0.05, L.brow + d], [0, L.brow + d + 0.06 - i * 0.01], [0.4 - i * 0.05, L.brow + d]], 0.013, 0.6));
      [-1, 1].forEach((s) => { [0.05, -0.02, -0.09].forEach((d) => ln([[s * (ld.x1 + 0.01), ey + d * 0.7], [s * (ld.x1 + 0.09), ey + d * 1.2], [s * (ld.x1 + 0.19), ey + d * 2.2]], 0.01, 0.6)); ln([[s * ld.x0, ld.y0 - 0.06], [s * ex, ld.y0 - 0.17], [s * ld.x1, ld.y0 - 0.05]], 0.013, 0.55);
        ln([[s * 0.15, my + (ey - my) * 0.45], [s * 0.3, my + (ey - my) * 0.27], [s * (L.mw + 0.08), my - 0.03]], 0.017, 0.75); ln([[s * (L.mw + 0.015), my], [s * (L.mw + 0.06), my - 0.1], [s * (L.mw + 0.02), my - 0.22]], 0.013, 0.5); ln([[s * 0.035, L.brow - 0.04], [s * 0.055, L.brow + 0.04], [s * 0.035, L.brow + 0.13]], 0.011, 0.45); });
    }
    // môi
    const lip = female ? mixc(skin, '#c8283f', 0.62) : mixc(skin, '#a8483f', 0.42); const w = L.mw; const up = female ? 0.078 : 0.058; const lo = female ? 0.105 : 0.082;
    g.fillStyle = lip; g.beginPath(); g.moveTo(-w, my); g.quadraticCurveTo(-w * 0.5, my + up * 0.8, -0.06, my + up * 1.15); g.quadraticCurveTo(0, my + up * 0.75, 0.06, my + up * 1.15); g.quadraticCurveTo(w * 0.5, my + up * 0.8, w, my); g.quadraticCurveTo(w * 0.5, my - lo * 1.25, 0, my - lo * 1.2); g.quadraticCurveTo(-w * 0.5, my - lo * 1.25, -w, my); g.fill();
    blob(0, my - lo * 0.55, w * 0.5, lo * 0.45, '#ffffff', female ? 0.3 : 0.1); blob(0, my - lo * 1.75, w * 0.7, 0.06, dk, 0.4);
    g.strokeStyle = shade(lip, 0.5); g.lineWidth = 0.014; g.beginPath(); g.moveTo(-w * 0.98, my + 0.004); g.quadraticCurveTo(0, my - 0.012, w * 0.98, my + 0.004); g.stroke();
    if (beard) { // râu: nền mờ + hàng trăm sợi chải theo chiều mọc. 1 ria, 2 râu dê, 3 quai nón
      const col = mixc(hair, '#1a120e', 0.35); const lum = new Color(hair).getHSL({}).l > 0.6; const tone = lum ? mixc(hair, '#8d857c', 0.3) : col; let n = 7; const rnd = () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
      const hairs = (cnt, pick, len, w) => { g.lineCap = 'round'; for (let i = 0; i < cnt; i++) { const [x, y, dx, dy] = pick(rnd(), rnd()); const l = len * (0.7 + rnd() * 0.6); g.strokeStyle = shade(tone, 0.75 + rnd() * 0.6); g.globalAlpha = 0.75; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + dx * l * 0.5, y + dy * l * 0.6, x + dx * l + (rnd() - 0.5) * 0.015, y + dy * l); g.stroke(); } g.globalAlpha = 1; };
      const mw = L.mw; const top = (x) => my + 0.075 + 0.075 * (1 - Math.min(1, Math.abs(x) / (mw + 0.06))); // mép trên của ria
      [-1, 1].forEach((s) => { blob(s * 0.13, my + 0.1, 0.17, 0.055, tone, 0.75); hairs(170, (u, v) => { const x = 0.012 + u * (mw + 0.03); return [s * x, top(x) + 0.015 - v * 0.05, s * (0.5 + u * 0.5), -0.55 - u * 0.5]; }, 0.075, 0.011); });
      if (beard >= 2) { // dưới môi và cằm
        const cw = beard === 2 ? 0.2 : 0.3; blob(0, my - 0.33, cw * 1.25, 0.2, tone, 0.85); blob(0, my - 0.19, 0.07, 0.06, tone, 0.7);
        hairs(beard === 2 ? 340 : 460, (u, v) => { const x = (u - 0.5) * 2 * cw * (0.35 + v * 0.75); return [x, my - 0.17 - v * 0.3, x * 0.6, -1]; }, 0.085, 0.012);
        [-1, 1].forEach((s) => hairs(130, (u, v) => [s * (mw + 0.035 + (v - 0.5) * 0.05), my + 0.05 - u * 0.33, -s * 0.12, -1], 0.08, 0.011));
      }
      if (beard === 3) [-1, 1].forEach((s) => { // chạy dọc xương hàm lên tóc mai
        const at = (u) => [s * (0.3 + 0.62 * u ** 0.75), my - 0.36 + 0.2 * u + 0.75 * u ** 2.6]; for (let i = 0; i <= 14; i++) { const p = at(i / 14); blob(p[0], p[1], 0.17 - i * 0.004, 0.17, tone, 0.34); }
        hairs(900, (u, v) => { const p = at(u); return [p[0] - s * (v - 0.35) * 0.16, p[1] + (v - 0.5) * 0.26, s * 0.05, -1]; }, 0.085, 0.012);
      });
    }
    // lông mày: chải từng sợi
    const bc = mixc(hair, '#2a1a12', 0.45); const by = L.brow; const th = female ? 0.05 : 0.094;
    [-1, 1].forEach((s) => {
      const at = (u) => [s * (ex - 0.23 + u * 0.5), by + Math.sin(Math.min(1, u * 1.2) * PI * 0.6) * (female ? 0.07 : 0.045) - (u > 0.7 ? (u - 0.7) * 0.2 : 0)];
      g.strokeStyle = bc; g.globalAlpha = 0.6; g.lineCap = 'butt'; for (let i = 0; i <= 24; i++) { const u = i / 24; const p = at(u); const q = at(Math.min(1, u + 0.05)); g.globalAlpha = 0.6 * Math.min(1, 0.12 + u * 6); g.lineWidth = th * (u < 0.15 ? 0.55 + u * 3.3 : 1.05 - (u - 0.15) * 0.95); g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.stroke(); }
      g.lineWidth = 0.013; for (let i = 0; i < 46; i++) { const u = i / 46; const p = at(u); const h = th * (1.1 - u * 0.75) * 0.55 * Math.min(1, 0.45 + u * 3.5); g.globalAlpha = 0.8 * Math.min(1, 0.2 + u * 5); g.beginPath(); g.moveTo(p[0], p[1] - h); g.lineTo(p[0] + s * (0.03 + u * 0.05), p[1] + h * (1 - u * 0.7)); g.stroke(); } g.globalAlpha = 1; g.lineCap = 'round';
    });
  });
  t.colorSpace = SRGBColorSpace; return t;
}
const rgb255 = (hex) => { const n = parseInt(hex.slice(1), 16); return `${n >> 16},${(n >> 8) & 255},${n & 255}`; };

// ---------- Tính sẵn cho mỗi dáng người ----------
function prep(H, g, face = 0) {
  const cache = H.prep || (H.prep = new Map());
  const key = g + face; if (cache.has(key)) return cache.get(key);
  const B0 = face ? prep(H, g) : null; const fig = face ? H.figs[g].face(face) : H.figs[g]; const P = fig.pos; const b = H.bone; const J = fig.joints; const info = B0 ? B0.info : measure(H, fig); const J0 = (n) => V(...J[b[n]]);
  const Q = H.quads.body; const headQ = []; const bodyQ = [];
  const hw = (i) => { let w = 0; for (let k = 0; k < 4; k++) if (H.skinI[i * 4 + k] === b.head || H.skinI[i * 4 + k] === b.neck) w += H.skinW[i * 4 + k]; return w / 255; };
  for (let i = 0; i < Q.length; i += 4) ([0, 1, 2, 3].some((k) => hw(Q[i + k]) > 0.5 || (hw(Q[i + k]) > 0.02 && Math.abs(P[Q[i + k] * 3]) < 0.8)) ? headQ : bodyQ).push(Q[i], Q[i + 1], Q[i + 2], Q[i + 3]);
  // miệng: khe môi là chỗ hai đỉnh kề nhau (giữa mặt) tách ra khi há miệng
  const eye = fig.eyes[0]; const op = new Map(); fig.morphs.open.i.forEach((v, k) => op.set(v, fig.morphs.open.d[k * 3 + 1]));
  const set = [...new Set(headQ)].filter((i) => Math.abs(P[i * 3]) < 0.04 && P[i * 3 + 1] < eye[1] - 0.35 && P[i * 3 + 1] > J[b.head][1] - 0.7); const zm = set.filter((i) => P[i * 3 + 1] < eye[1] - 0.55).reduce((m, i) => Math.max(m, P[i * 3 + 2]), -9);
  const col = set.filter((i) => P[i * 3 + 2] > zm - 0.2 && P[i * 3 + 1] < eye[1] - 0.5).sort((x, y) => P[x * 3 + 1] - P[y * 3 + 1]); let mouth = eye[1] - 0.72; let bd = 0; let mv = null;
  for (let i = 1; i < col.length; i++) { const d = (op.get(col[i]) || 0) - (op.get(col[i - 1]) || 0); if (d > bd) { bd = d; mouth = (P[col[i] * 3 + 1] + P[col[i - 1] * 3 + 1]) / 2; mv = [col[i], col[i - 1]]; } }
  if (B0 && B0.mv) { mv = B0.mv; mouth = (P[mv[0] * 3 + 1] + P[mv[1] * 3 + 1]) / 2; } // kiểu mặt khác: cùng cặp đỉnh khe môi với mặt gốc
  const top = headQ.reduce((m, i) => Math.max(m, P[i * 3 + 1]), -99);
  const chin = mouth - 0.38; const C = V(0, eye[1] + 0.14, 0);
  let zf = -9; let zb = 9; for (const i of headQ) if (P[i * 3 + 1] > eye[1] + 0.25) { zf = Math.max(zf, P[i * 3 + 2]); zb = Math.min(zb, P[i * 3 + 2]); } C.z = (zf + zb) / 2;
  const lid = { x0: 9, x1: 0, y0: 9, y1: -9 }; { const q = H.quads.lash; for (const i of q) { const x = Math.abs(P[i * 3]); const y = P[i * 3 + 1]; lid.x0 = Math.min(lid.x0, x); lid.x1 = Math.max(lid.x1, x); lid.y0 = Math.min(lid.y0, y); lid.y1 = Math.max(lid.y1, y); } }
  const L = { lid, x: 1.15, y0: chin - 0.35, y1: eye[1] + 0.75, eye, mouth, mw: 0.27, brow: eye[1] + (g === 'female' ? 0.33 : 0.3) };
  const tris = []; for (let i = 0; i < headQ.length; i += 4) if ([0, 1, 2, 3].every((k) => P[headQ[i + k] * 3 + 1] > chin)) tris.push(headQ[i], headQ[i + 1], headQ[i + 2], headQ[i], headQ[i + 2], headQ[i + 3]);
  const skull = measureSkull(P, tris, C);
  const r = { x: skull(V(1, 0.25, 0).normalize()), f: skull(V(0, 0.45, 1).normalize()), b: skull(V(0, 0.2, -1).normalize()), y: top - C.y };
  const ch = { b0: B0, mv, fig, info, headQ, bodyQ, L, C, skull, r, J0, top, chin };
  cache.set(key, ch); return ch;
}

/** Động tác làm MỘT lần (bắt đầu và kết thúc đúng ở tư thế đứng chơi): đánh bài, đặt tiền / gõ bàn, đổ xúc xắc, bỏ lượt, cử động vặt lúc rảnh */
export const ONCE = ['play', 'put', 'roll', 'pass', 'fidget', 'talk', 'lookL', 'lookR'];
const step = (a, b, t) => { const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const mixA = (a, b, k) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k);
const mixArm = (a, b, k) => ({ T: mixA(a.T, b.T, k), P: mixA(a.P, b.P, k), F: mixA(a.F, b.F, k), N: mixA(a.N, b.N, k), c: mixA(a.c, b.c, k), sh: mixA(a.sh || 0, b.sh || 0, k) });

export class Character {
  /** c: cấu hình nhân vật; A: bảng màu của Avatar; H: lưới người (parseHuman) */
  constructor(c, A, H, lazy) {
    this.c = c; this.H = H; this.own = []; this.low = []; this.root = new Group(); this.building = this._build(A);
    if (!lazy) while (this.step());
  }

  /** Dựng tiếp một bước nhỏ (mỗi khung hình một bước để trang không khựng). Trả về false khi đã xong. */
  step() { if (this.building && this.building.next().done) this.building = null; return !!this.building; }

  * _build(A) {
    const { c, H } = this; const g = this.g = figureOf(c); const female = this.female = g === 'female'; const M = this.M = prep(H, g, c.face || 0);
    yield; const b = H.bone; const J = M.fig.joints;
    const skin = A.SKIN[c.skin]; const hair = A.HAIR_COLORS[c.hairColor]; this.skin = skin;
    // hệ toạ độ chung: tâm đầu ở gốc, chân ở FEET
    const K = this.K = -FEET / (M.C.y + 8.17);
    const body = this.body = new Group(); this.root.add(body); const rig = this.rig = new Group(); rig.scale.setScalar(K); rig.position.set(0, -M.C.y * K, 0); body.add(rig);
    // xương
    this.bones = H.bones.map(([name, par], i) => { const o = new Bone(); o.name = name; const p = par < 0 ? [0, 0, 0] : J[par]; o.position.set(J[i][0] - p[0], J[i][1] - p[1], J[i][2] - p[2]); return o; });
    H.bones.forEach(([, par], i) => (par < 0 ? rig : this.bones[par]).add(this.bones[i]));
    this.B = Object.fromEntries(H.bones.map(([n], i) => [n, this.bones[i]]));
    this.rest = this.bones.map((o) => o.position.clone());
    this.root.updateMatrixWorld(true);
    // da nằm trong hệ của rig nên ma trận nghịch tính từ khớp nghỉ
    this.skel = new Skeleton(this.bones, J.map((p) => new Matrix4().makeTranslation(-p[0], -p[1], -p[2])));
    const worn = yield* this._dress(A.OUTFIT_COLORS[c.outfitColor]); yield;
    yield* this._headMesh(hair, worn); yield; this._limbs(worn); this._eyes(EYE[c.hairColor]);
    // tóc + phụ kiện gắn vào xương đầu
    const hg = this.hg = new Group(); const hj = J[b.head]; hg.position.set(-hj[0], -hj[1], -hj[2]); this.B.head.add(hg); yield;
    const HR = new Hair(M.C, M.skull, hair);
    if (yield* buildHair(HR, c.hair, HATS.includes(c.acc), female)) { yield; this.hairMat = this._own(new MeshStandardMaterial({ map: strands(), vertexColors: true, roughness: 0.58, side: DoubleSide })); silky(this.hairMat); hg.add(this._mesh(HR.geometry(), this.hairMat)); }
    yield; this._accessory(c.acc);
    if (c.prop) { const Pp = new Parts(); addProp(Pp, c.prop, [0, 0, 0]); const m = this._mesh(Pp.mesh(MAT.prop).geometry, MAT.prop); this.prop = new Group(); m.scale.setScalar(1.5); this.prop.add(m); this.propSide = c.pose === 2 || c.pose === 4 ? 'L' : 'R'; this.B['hand' + this.propSide].add(this.prop); }
    this.shadowMat = this._own(new MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false }));
    const sh = this.shadow = new Mesh(new CircleGeometry(1.25, 28), this.shadowMat); sh.rotation.x = -PI / 2; sh.position.y = FEET - 0.02; this.root.add(sh);
    this.free = c.prop && this.propSide === 'R' ? 'L' : 'R'; this.habit = (c.skin + c.hair * 3 + c.hairColor + c.outfit * 5 + (c.face || 0)) % 4;
    this.fx = new Group(); this.fx.scale.setScalar(0.62); this.fx.position.y = 0.05; this.root.add(this.fx); this.chibi = 1;
    this._hands();
  }

  _own(m) { this.own.push(m); return m; }

  _mesh(geo, mat) { const m = new Mesh(geo, mat); m.castShadow = m.receiveShadow = true; return m; }

  _skinned(geo, mat) { const m = new SkinnedMesh(geo, mat); m.bind(this.skel, new Matrix4()); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; this.rig.add(m); return m; }

  /** Lưới con lấy từ các tứ giác, đánh số lại đỉnh. groups: [[quads, chỉ số vật liệu]] */
  _sub(groups) {
    const H = this.H; const P = this.M.fig.pos; const map = new Map(); const src = []; const ix = []; const g = new BufferGeometry();
    for (const [Q, mi] of groups) { const s = ix.length; for (let i = 0; i < Q.length; i += 4) { const k = [0, 1, 2, 3].map((j) => { let v = map.get(Q[i + j]); if (v === undefined) { map.set(Q[i + j], v = src.length); src.push(Q[i + j]); } return v; }); ix.push(k[0], k[1], k[2]); if (k[3] !== k[2]) ix.push(k[0], k[2], k[3]); } g.addGroup(s, ix.length - s, mi); }
    const n = src.length; const pos = new Float32Array(n * 3); const si = new Uint16Array(n * 4); const sw = new Float32Array(n * 4);
    src.forEach((v, i) => { for (let a = 0; a < 3; a++) pos[i * 3 + a] = P[v * 3 + a]; for (let a = 0; a < 4; a++) { si[i * 4 + a] = H.skinI[v * 4 + a]; sw[i * 4 + a] = H.skinW[v * 4 + a] / 255; } });
    g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('skinIndex', new Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new Float32BufferAttribute(sw, 4)); g.setIndex(ix); g.computeVertexNormals();
    return { g, map, src };
  }

  * _headMesh(hair, worn) {
    const { M, H } = this; const P = M.fig.pos; const L = M.L; const skin = this.skin; const Q = M.headQ; const face = []; const rest = []; const inner = [];
    const N = headNormals(M, H); const bag = mouthBag(M.b0 || M);
    for (let i = 0; i < Q.length; i += 4) {
      let f = true; let inn = 0; if ([0, 1, 2, 3].every((k) => { const v = Q[i + k]; return worn(v, P[v * 3], P[v * 3 + 1], P[v * 3 + 2]) > 0.2; })) continue;
      for (let k = 0; k < 4; k++) { const v = Q[i + k]; const x = P[v * 3]; const y = P[v * 3 + 1]; const z = P[v * 3 + 2]; if (Math.abs(x) > L.x - 0.03 || y < L.y0 + 0.02 || y > L.y1 - 0.02 || N[v * 3 + 2] < -0.25) f = false; if (bag.has(v)) inn++; }
      (inn === 4 ? inner : f ? face : rest).push(Q[i], Q[i + 1], Q[i + 2], Q[i + 3]);
    }
    const lash = []; for (let i = 0; i < H.quads.lash.length; i += 4) if (P[H.quads.lash[i] * 3 + 1] + P[H.quads.lash[i + 2] * 3 + 1] > 2 * L.eye[1] + 0.02) lash.push(...H.quads.lash.slice(i, i + 4)); // chỉ giữ mi trên
    const { g, map, src } = this._sub([[rest, 0], [face, 1], [inner, 2], [lash, 3], [H.quads.teeth, 4], [H.quads.tongue, 5]]);
    const uv = new Float32Array(src.length * 2); const l0 = H.parts.lash[0];
    src.forEach((v, i) => { const l = v - l0; if (l >= 0 && l < H.parts.lash[1]) { uv[i * 2] = H.lashUV[l * 2]; uv[i * 2 + 1] = H.lashUV[l * 2 + 1]; } else { uv[i * 2] = P[v * 3] / (2 * L.x) + 0.5; uv[i * 2 + 1] = (P[v * 3 + 1] - L.y0) / (L.y1 - L.y0); } });
    g.setAttribute('uv', new BufferAttribute(uv, 2));
    const std = (o) => fleshy(this._own(new MeshStandardMaterial({ roughness: 0.52, ...o })));
    this.skinMat = std({ color: skin }); const fm = std({ map: faceTex(L, skin, hair, this.female, this.c.face === 7, this.female ? 0 : this.c.beard || 0) }); this.faceMap = fm.map;
    const flat = (o) => this._own(new MeshStandardMaterial(o));
    this.headMesh = this._skinned(g, [std({ color: skin }), fm, flat({ color: '#7a2230', roughness: 0.5 }), flat({ color: this.female ? '#1c110c' : '#33241c', roughness: 0.8, side: DoubleSide }), flat({ color: '#fffaf2', roughness: 0.25 }), flat({ color: '#d85a62', roughness: 0.4 })]);
    // biến dạng nét mặt: xem _targets
    this.base = g.attributes.position.array.slice(); this.morph = {};
    for (const m in M.fig.morphs) { const s = M.fig.morphs[m]; const i = []; const d = []; s.i.forEach((v, k) => { const t = map.get(v); if (t !== undefined) { i.push(t); d.push(s.d[k * 3], s.d[k * 3 + 1], s.d[k * 3 + 2]); } }); this.morph[m] = { i, d }; }
    { // răng: tách hàm trên / hàm dưới theo mảng liền nhau, mỗi hàm luôn dời nguyên khối (không méo theo môi)
      const [t0, tn] = H.parts.teeth; const up = new Map(); const find = (x) => { while (up.has(x) && up.get(x) !== x) x = up.get(x); return x; }; const q = H.quads.teeth;
      for (let a = 0; a < q.length; a += 4) for (let b = 1; b < 4; b++) { const x = find(q[a]); const y = find(q[a + b]); if (x !== y) up.set(x, y); }
      const g = new Map(); src.forEach((v, n) => { if (v < t0 || v >= t0 + tn) return; const r = find(v); if (!g.has(r)) g.set(r, []); g.get(r).push(n); });
      const mid = [...g.values()].map((l) => [l, l.reduce((m, n) => m + this.base[n * 3 + 1], 0) / l.length]); const cut = mid.reduce((m, x) => m + x[1], 0) / mid.length;
      this.upIx = mid.filter((x) => x[1] >= cut).flatMap((x) => x[0]); this.lowIx = mid.filter((x) => x[1] < cut).flatMap((x) => x[0]);
    }
    this.tongueIx = src.map((v, i) => [v, i]).filter(([v]) => v >= H.parts.tongue[0] && v < H.parts.tongue[0] + H.parts.tongue[1]).map((x) => x[1]);
    yield; yield* this._targets(g, src);
  }

  _limbs(f) { // tay, vai, cẳng chân: bỏ phần đã có vải che
    const { M, H } = this; const P = M.fig.pos; const q = [];
    const hid = (v) => f(v, P[v * 3], P[v * 3 + 1], P[v * 3 + 2]) > 0.16;
    for (let i = 0; i < M.bodyQ.length; i += 4) if (![0, 1, 2, 3].every((k) => hid(M.bodyQ[i + k]))) q.push(M.bodyQ[i], M.bodyQ[i + 1], M.bodyQ[i + 2], M.bodyQ[i + 3]);
    if (q.length) this._skinned(this._sub([[q, 0]]).g, this.skinMat);
  }

  _eyes(color) {
    const { M, H } = this; const hj = M.fig.joints[H.bone.head]; const map = irisTex(color); this.irisMap = map;
    const mat = this._own(new MeshStandardMaterial({ map, color: map ? 0xffffff : color, roughness: 0.1 }));
    const [s0, n] = H.parts.eyeL; let r = 0; for (let i = s0; i < s0 + n; i++) r = Math.max(r, Math.abs(M.fig.pos[i * 3] - M.fig.eyes[0][0]));
    this.eyes = M.fig.eyes.map((e) => { const g = new SphereGeometry(r * 1.0, 28, 20); const p = g.attributes.position; const uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const f = p.getZ(i) > 0; uv.setXY(i, f ? p.getX(i) / r * 0.5 + 0.5 : 0.02, f ? p.getY(i) / r * 0.5 + 0.5 : 0.02); } const m = this._mesh(g, mat); m.castShadow = false; m.position.set(e[0] - hj[0], e[1] - hj[1], e[2] - hj[2]); this.B.head.add(m); return m; });
  }

  // ---------- Quần áo ----------
  * _dress(fabric) {
    const { M, H, c, female } = this; const o = c.outfit; const J = M.fig.joints; const b = H.bone; const { armT, armW, armL } = M.info; const T = H.quads.tights;
    const chef = o === 6; const gown = o === 5; const gam = o === 7; const aodai = o === 4 || gam; const suit = o === 2; const hoodie = o === 1;
    const neck = J[b.neck]; const sh = J[b.armL]; const hipY = J[b.thighL][1]; const ankle = J[b.footL][1]; const knee = J[b.shinL][1]; const waist = J[b.spine][1];
    const col = chef ? '#f6f4ee' : fabric; const gold = '#e8c05a';
    const sleeve = o === 0 ? 0.36 : o === 3 ? 0.36 : gown ? 0.1 : 0.985;
    const hemY = hipY - (hoodie ? 0.15 : suit || chef ? 0.7 : aodai ? 0.55 : 0.25);
    const cr = aodai ? (female ? 0.1 : 0) : suit || chef ? 0.1 : hoodie ? 0.0 : gown ? -0.26 : -0.02; // độ cao cổ áo
    const bust = sh[1] - (female ? 0.95 : 0.9);
    const topF = (i, x, y, z) => { const a = armW[i]; const fs = a > 0.5 && armT[i] > 0.1 ? (sleeve - armT[i]) * armL : 3; const fh = a > 0.5 ? 3 : gown ? y - hipY + 0.4 : y - hemY; return Math.min(fs, fh, Math.max(neck[1] + cr + (z - neck[2]) * (aodai ? -0.12 : -0.42) - y, Math.min((Math.abs(x) - 0.85) * 1.5, neck[1] + 0.45 - y))); };
    const easy = hoodie ? 0.24 : suit || chef ? 0.17 : aodai ? 0.08 : gown ? 0.07 : 0.1;
    const cuffT = (i) => (armW[i] > 0.5 ? cl(armT[i]) : 0);
    const S = sew(H, M.fig, { quads: T, smooth: gown ? 6 : aodai ? 5 : 9, f: topF, off: (i, x, y) => easy + (armW[i] > 0.5 ? (o === 0 || o === 3 ? 0.13 * cl(armT[i] * 3) : suit ? 0.05 : gam ? 0.16 * cuffT(i) : 0.05) : aodai || gown ? 0 : 0.11 * cl((bust - y) / 2)) + (hoodie && ((armW[i] > 0.5 && armT[i] > 0.9) || (armW[i] < 0.5 && y < hemY + 0.28)) ? -0.13 : 0) });
    yield; relax(S, 6); hem(S, 0.08);
    const nk = loops(S).filter((l) => l.every((i) => S.V[i].p[1] > bust && Math.abs(S.V[i].p[0]) < 1.2))[0];
    const cv = rgb(shade(col, suit ? 1.6 : 1));
    if (nk && aodai) { const cc = rgb(shade(col, gam ? 0.72 : 0.9)); const gd = rgb(gold); const h = female ? 0 : 0.1; const w = female ? 0 : 0.045; collar(S, nk, [[-0.12, 0.05 + w, cc], [0.12, 0.05 + w, cc], [0.34 + h, 0.05 + w, cc], [0.345 + h, 0.062 + w, gd], [0.385 + h, 0.06 + w, gd], [0.4 + h, 0.02 + w, gd], [0.36 + h, w - 0.01, cc], [0.1, w - 0.01, cc]], { gap: 0.07, dip: female ? 0.42 : 0.3, round: 1 }); }
    if (nk && suit) { collar(S, nk, [[-0.1, 0], [0.13, 0.0], [0.17, 0.06], [-0.1, 0.2]], { gap: 0.05, point: 0.2, col: [0.95, 0.95, 0.96] }); void cv; }
    if (nk && chef) collar(S, nk, [[-0.1, 0.03], [0.27, 0.03], [0.3, 0.0], [0.27, -0.03], [0, -0.03]], { gap: 0.14, dip: 0.2, round: 1, col: rgb(fabric) });
    if (nk && (o === 0 || o === 3)) collar(S, nk, [[-0.09, 0.035], [0.05, 0.035], [0.09, -0.02], [0.02, -0.07]], { col: rgb(shade(o === 3 ? '#f7f0df' : col, 0.85)) });
    const pr = { neck, sh, hipY, hemY, waist, bust, female, armL: J[b.handL], elbow: J[b.foreL], col, fabric, gold, o };
    const mk = (S2, map, bump, x = {}) => this._skinned(finish(S2), this._own(new MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 1.6, color: map ? 0xffffff : col, vertexColors: true, roughness: 0.82, side: DoubleSide, ...x })));
    // màu cổ áo riêng đi theo màu đỉnh, nên ô "trơn" của ảnh vải là màu trắng
    yield; const cloth = print((g, bk) => paintTop(g, bk, pr), true, '#ffffff'); yield; const folds = print((g, bk) => paintFolds(g, bk, pr), false, '#808080'); yield; this.top = mk(S, cloth, folds, aodai || gown ? { roughness: 0.42 } : {});
    yield; // quần
    const pants = ['#35507c', '#33363f', '#23283a', '#3f4c66', '#f3efe6', null, '#2b3038', '#f3efe6'][o]; const pc = suit ? shade(fabric, 0.42) : pants; let pf = () => -1;
    if (!gown) {
      const wide = aodai ? 0.5 : 0; pf = (i, x, y) => (armW[i] > 0.3 ? -1 : Math.min(hemY + 0.7 - y, y - (ankle - (aodai ? 0.25 : 0.05))));
      const S2 = hem(sew(H, M.fig, { quads: T, smooth: 5, f: pf, off: (i, x, y) => 0.04 + 0.1 * cl((hipY - 0.6 - y) / 1.5) + wide * cl((hipY - 1.5 - y) / 4) }), 0.06);
      this.low.push(this._skinned(finish(S2, rgb(pc)), this._own(new MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: DoubleSide })))); yield;
      const so = suit || chef ? '#1c1816' : aodai ? '#7c2d2a' : '#f2efe9'; const sf = (i, x, y) => ankle + 0.12 - y;
      const S3 = sew(H, M.fig, { quads: T, smooth: 4, f: sf, off: () => 0.12, move: (p) => { if (p[1] < -8.02) p[1] = -8.17; } });
      S3.V.forEach((v) => { v.col = rgb(v.p[1] < -7.98 ? (suit || chef ? '#0d0b0a' : '#ffffff') : so); }); this.low.push(this._skinned(finish(S3), this._own(new MeshStandardMaterial({ vertexColors: true, roughness: 0.5, side: DoubleSide }))));
      const p0 = pf; pf = (i, x, y) => Math.max(p0(i, x, y), sf(i, x, y));
    }
    yield; if (gown || aodai) { // chân váy xoè / tà áo dài
      const yk = H.parts.skirt[0]; let yt = -9; for (let i = yk; i < yk + H.parts.skirt[1]; i++) yt = Math.max(yt, M.fig.pos[i * 3 + 1]);
      const S4 = sew(H, M.fig, { quads: H.quads.skirt, smooth: 2, f: (i, x, y, z) => (gown ? 1 : Math.min(y - (knee - 1.3), 0.86 - Math.abs(Math.sin(Math.atan2(x, z - 0.2))))), off: () => (gown ? 0.1 : 0.2),
        move: (p, i, y) => { const d = cl((yt - y) / (yt + 7)); const a = Math.atan2(p[0], p[2]); if (gown) { const k = 1 - 0.13 * Math.exp(-d * 22) + d * 0.62 + Math.cos(a * 11) * 0.075 * Math.sqrt(d); p[0] *= k; p[2] *= k; p[1] -= d * 0.75; } else { const k = 1 - 0.12 * Math.exp(-d * 22); p[0] *= k; p[2] *= k; p[2] += Math.sin(p[0] * 3.2) * 0.05 * d + Math.sign(p[2]) * d * 0.12; } } });
      if (gown) S4.V.forEach((v) => { const d = cl((yt - v.r[1]) / (yt + 7)); v.w = { [b.hips]: 1 }; void d; });
      relax(S4, 3); hem(S4, 0.05); mk(S4, print((g, bk) => paintSkirt(g, bk, pr), true, '#ffffff'), null, { roughness: 0.42 });
    }
    // chi tiết nổi
    const D = new Parts(); const chest = J[b.chest]; const front = (x, y) => surfaceZ(S, x, y);
    if (hoodie) { const hd = shade(col, 0.86); D.add(tor(0.68, 0.28, PI * 2, 34), hd, [0, neck[1] + 0.02, neck[2] - 0.12], [PI / 2 + 0.36, 0, 0], [1.05, 1, 1.15]); D.add(sph(0.62, 22, 16), hd, [0, neck[1] - 0.32, neck[2] - 0.72], [0.2, 0, 0], [1.05, 0.9, 0.55]);
      [-0.2, 0.2].forEach((x) => { const y = neck[1] - 0.85; D.add(cyl(0.025, 0.025, 0.75, 7), '#f4ecd8', [x, y, front(x, y) + 0.05], [0.12, 0, 0]).add(cyl(0.035, 0.035, 0.12, 8), '#c9a23a', [x, y - 0.42, front(x, y - 0.42) + 0.05]); }); }
    if (suit) [0.55, 1.05].forEach((d) => { const y = bust - d - 0.35; D.add(cyl(0.065, 0.065, 0.04, 14), '#17130f', [0.05, y, front(0.05, y) + 0.02], [PI / 2, 0, 0]); });
    if (chef) [-0.38, 0.38].forEach((x) => [0.1, 0.65, 1.2, 1.75].forEach((d) => { const y = bust + 0.35 - d; D.add(sph(0.065, 10, 8), '#8f8a7c', [x, y, front(x, y) + 0.01]); }));
    if (aodai) for (let i = 0; i < 4; i++) { const x = 0.12 + i * 0.26; const y = neck[1] + 0.02 - i * 0.2 - i * i * 0.035; D.add(sph(0.05, 10, 8), gold, [-x, y, front(-x, y) + 0.03]); }
    if (gown) { for (let i = -8; i <= 8; i++) { const a = i * 0.17; D.add(sph(0.052, 10, 8), '#fdf6ec', [Math.sin(a) * 0.62, neck[1] - 0.12 - Math.cos(a) * 0.3, neck[2] + 0.02 + Math.cos(a) * 0.78]); } }
    if (D.list.length) { const m = this._mesh(D.mesh(MAT.prop).geometry, MAT.prop); m.position.set(-chest[0], -chest[1], -chest[2]); this.B.chest.add(m); }
    if (gown) return (i, x, y, z) => Math.max(topF(i, x, y, z), armW[i] < 0.3 ? hipY - y : -1);
    return (i, x, y, z) => Math.max(topF(i, x, y, z), pf(i, x, y, z));
  }

  _accessory(acc) {
    if (!acc) return; const { M } = this; const { C, r, L, skull } = M; const P = new Parts(); const sit = this.c.hair === 7 ? 1.0 : 1.09;
    if (acc === 1 || acc === 2) {
      const [ex, ey, ez] = L.eye; const z = ez + 0.3; const sun = acc === 2; const fr = sun ? '#15161a' : '#3a2519';
      [-1, 1].forEach((s) => { P.add(tor(0.3, 0.028, PI * 2, 36), fr, [s * (ex + 0.03), ey - 0.03, z], [0, s * 0.16, 0], [1.08, sun ? 0.86 : 0.95, 1]); if (sun) P.add(sph(0.3, 22, 14), '#1b1d25', [s * (ex + 0.03), ey - 0.03, z], [0, s * 0.16, 0], [1.05, 0.83, 0.12]); P.add(cyl(0.02, 0.02, 1.15, 6), fr, [s * (ex + 0.42), ey + 0.02, z - 0.62], [PI / 2, 0, s * 0.12]); });
      P.add(cyl(0.022, 0.022, 0.15, 8), fr, [0, ey + 0.02, z + 0.03], [0, 0, PI / 2]); this.hg.add(this._mesh(P.mesh(MAT.prop).geometry, MAT.prop)); return;
    }
    addAcc(P, acc); const m = this._mesh(P.mesh(MAT.prop).geometry, MAT.prop); const G = new Group(); G.add(m); this.hg.add(G);
    if (acc === 8 || acc === 11) { // cài bên thái dương
      const d = V(0.66, 0.6, 0.6).normalize(); const p = C.clone().addScaledVector(d, skull(d) * 1.14); const o = acc === 8 ? V(0.5, 1.04, 0.46) : V(0.8, 0.52, 0.64); m.position.copy(o).negate(); G.position.copy(p); G.rotation.set(-0.2, 0.75, 0); G.scale.setScalar(acc === 8 ? 0.75 : 0.95); return;
    }
    const hat = HATS.includes(acc); const depth = (r.f + r.b) / 2; G.position.copy(C); G.position.y += hat ? r.y * 0.1 : 0;
    G.scale.set(r.x * sit, (r.y * sit) / 0.98, depth * sit / 0.95); if (acc === 9) G.position.y -= 0.42; if (acc === 10) G.position.y -= 0.12; if (acc === 6) G.position.y -= 0.22; if (acc === 7) { G.scale.set(depth * 1.02, r.y * 0.86, depth * 1.02); G.position.y += 0.1; } if (acc === 5) G.position.y -= 0.12; if (acc === 6 || acc === 12) { G.position.y += this.c.hair === 7 ? 0 : 0.05; G.rotation.x = -0.08; } if (acc === 12 || acc === 6) G.scale.set(r.x * sit * 1.0, r.x * sit * 1.22, r.x * sit); G.rotation.x += hat ? -0.06 : 0;
  }

  // ---------- Khớp tay ----------
  _hands() {
    const { M, H } = this; const J = M.fig.joints; const b = H.bone; this.hand = {}; const chest = V(...J[b.chest]);
    for (const S of ['L', 'R']) {
      const s = S === 'L' ? 1 : -1; const j = (n) => V(...J[b[n + S]]);
      const fd = j('f31').sub(j('hand')).normalize(); const ac = j('f21').sub(j('f51')); let n = new Vector3().crossVectors(fd, ac).normalize(); if (n.x * -s + n.y * -0.5 < 0) n.negate();
      const m = new Matrix4().makeBasis(fd, n, new Vector3().crossVectors(fd, n)); const q = new Quaternion().setFromRotationMatrix(m).invert();
      const cs = j('arm').sub(j('clav')); const h = { s, S, S0: j('arm'), up: j('fore').sub(j('arm')), fo: j('hand').sub(j('fore')), restInv: q, chest, clav: j('clav'), cs, fd, n, len: j('f31').sub(j('hand')).length(), axis: {} };
      for (let f = 1; f <= 5; f++) { const d = j(`f${f}2`).sub(j(`f${f}1`)).normalize(); h.axis[f] = f === 1 ? new Vector3().crossVectors(d, ac.clone().negate().add(n).normalize()).normalize() : new Vector3().crossVectors(d, n).normalize(); }
      this.hand[S] = h;
    }
  }

  /** Đặt tay bằng IK. T: vị trí cổ tay so với vai (đơn vị = chiều dài cánh tay, x dương = ra ngoài); P: hướng khuỷu; F: hướng ngón; N: hướng lòng bàn tay; c: độ nắm */
  _arm(S, o) {
    const h = this.hand[S]; const s = h.s; const B = this.B; const a = h.up.length(); const f = h.fo.length(); const A = a + f; const m = (v) => V(v[0] * s, v[1], v[2]);
    const lift = cl((o.T[1] + 0.1) * 0.55) + (o.sh || 0); const qc = new Quaternion().setFromAxisAngle(V(0, 0, 1), s * lift); B['clav' + S].quaternion.copy(qc);
    const sh = h.clav.clone().add(h.cs.clone().applyQuaternion(qc)); const D = h.S0.clone().add(m(o.T).multiplyScalar(A)).sub(sh); const d = Math.min(D.length(), A * 0.995); D.normalize();
    const pole = m(o.P); pole.addScaledVector(D, -pole.dot(D)).normalize(); const x = (a * a - f * f + d * d) / (2 * d); const y = Math.sqrt(Math.max(0, a * a - x * x));
    const up = D.clone().multiplyScalar(x).addScaledVector(pole, y); const fo = D.clone().multiplyScalar(d).sub(up);
    const q1 = new Quaternion().setFromUnitVectors(h.up.clone().normalize(), up.clone().normalize());
    const q2 = new Quaternion().setFromUnitVectors(h.fo.clone().normalize().applyQuaternion(q1), fo.clone().normalize()).multiply(q1);
    const F = m(o.F).normalize(); const N = m(o.N); N.addScaledVector(F, -N.dot(F)).normalize(); const q3 = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(F, N, new Vector3().crossVectors(F, N))).multiply(h.restInv);
    // nửa độ xoay của cổ tay dồn vào cẳng tay cho da không bị vặn
    const rel = q2.clone().invert().multiply(q3); const ax = h.fo.clone().normalize(); const pr = V(rel.x, rel.y, rel.z).dot(ax); const tw = new Quaternion(ax.x * pr, ax.y * pr, ax.z * pr, rel.w).normalize(); if (tw.w < 0) tw.set(-tw.x, -tw.y, -tw.z, -tw.w); const half = new Quaternion().slerp(tw, 0.6);
    B['arm' + S].quaternion.copy(qc.clone().invert().multiply(q1)); B['fore' + S].quaternion.copy(q1.clone().invert().multiply(q2)); B['twist' + S].quaternion.copy(half); B['hand' + S].quaternion.copy(q2.clone().multiply(half).invert().multiply(q3));
    for (let i = 1; i <= 5; i++) { const cu = (Array.isArray(o.c) ? o.c[i - 1] : o.c ?? 0.25) * (i === 1 && !Array.isArray(o.c) ? 0.5 : 1); [0.95, 1.25, 0.8].forEach((k, j) => B[`f${i}${j + 1}${S}`].quaternion.setFromAxisAngle(h.axis[i], cu * k * (i === 1 ? 0.6 : 1.15))); }
    if (this.prop && this.propSide === S) { this.prop.position.copy(h.fd).multiplyScalar(h.len * 0.95).addScaledVector(h.n, 0.24); this.prop.quaternion.copy(q3).invert().multiply(new Quaternion().setFromAxisAngle(V(1, 0, 0), 0.12)); }
  }

  _stand(S, t) {
    const c = this.c; const w = Math.sin(t * PI * 2); const w2 = Math.sin(t * PI * 4 + (S === 'L' ? 0 : 1)); const holds = this.prop && this.propSide === S;
    if (holds) return { T: [0.1, -0.33 + w * 0.012, 0.5], P: [0.55, -1, -0.35], F: [-0.35, 0.12, 1], N: [-1, 0, -0.35], c: [0.7, 0.95, 0.98, 1, 1] };
    if (c.pose === 1) return { T: [0.1, -0.66, 0.05], P: [1, 0.1, -0.45], F: [-0.75, -0.42, 0.55], N: [-0.55, -0.2, -0.8], c: 0.35 };
    if (c.pose === 3) return S === 'R' ? { T: [-0.42, -0.42, 0.5], P: [0.8, -0.75, 0], F: [-1, 0.16, 0], N: [0, -0.1, -1], c: 0.3 } : { T: [-0.4, -0.5, 0.44], P: [0.8, -0.75, 0], F: [-1, 0.05, 0.1], N: [0, 0, -1], c: 0.3 };
    if (c.pose === 2 && S === 'R') return { T: [0.13 + Math.sin(t * PI * 8) * 0.06, 0.16, 0.42], P: [0.6, -1, -0.25], F: [0.12 + Math.sin(t * PI * 8) * 0.42, 1, 0.05], N: [0, -0.05, 1], c: 0.1 };
    if (c.pose === 4 && S === 'R') return { T: [-0.02, -0.26 + w * 0.02, 0.6], P: [0.6, -1, -0.1], F: [-0.75, 0, 0.75], N: [-0.7, 0, -0.7], c: [-0.45, 1.05, 1.1, 1.1, 1.1] };
    return { T: [0.13 + w2 * 0.008, -0.93, 0.13 + w2 * 0.02], P: [0.35, 0, -1], F: [-0.08, -1, 0.16], N: [-1, 0, -0.1], c: 0.28 };
  }

  /** Nét mặt gốc theo lựa chọn Mắt / Miệng */
  _face() {
    const c = this.c; const m = {}; let tongue = 0;
    if (c.eyes === 1) Object.assign(m, { blinkL: 0.8, blinkR: 0.8, smile: 0.35 }); else if (c.eyes === 3) m.wide = 0.5; else if (c.eyes === 4) Object.assign(m, { blinkL: 0.38, blinkR: 0.38 });
    if (c.eyes === 2) this.wink = true;
    const add = (o) => { for (const k in o) m[k] = (m[k] || 0) + o[k]; };
    if (c.mouth === 0) add({ smile: 0.5, press: 0.18 }); else if (c.mouth === 1) add({ smile: 0.95, open: 0.22, part: 0.2 }); else if (c.mouth === 2) add({ open: 0.42, pucker: 0.25, browUp: 0.7 }); else if (c.mouth === 3) { add({ smile: 0.6, open: 0.3 }); tongue = 1; } else add({ press: 0.25, browDown: 0.12 });
    return { m, tongue };
  }

  /**
   * Mọi nét mặt nằm sẵn trong bộ nhớ đồ hoạ (morph target), mỗi khung chỉ gửi mức độ (vài con số). Trước đây mỗi lần chớp mắt
   * phải ghi đè cả lưới mặt lên GPU: tốn, và Safari trên iPhone có lúc vẽ nhầm dữ liệu đang ghi dở.
   * Ngoài nét mặt gốc còn có: _shut / _open (hàm răng trên), _drop (lưỡi hạ khi há miệng), _tongue (thè lưỡi).
   */
  * _targets(g, src) {
    const { base, H } = this; const n = base.length; const p = g.attributes.position; const [l0, ln] = H.parts.lash; const teeth = new Set([...this.upIx, ...this.lowIx]);
    if (this.lowIx.length) { const c = this.lowIx[0] * 3; const at = [base[c], base[c + 1], base[c + 2] - 0.5]; for (const i of this.lowIx) for (let a = 0; a < 3; a++) base[i * 3 + a] = at[a]; } // hàm dưới giấu hẳn: chỉ hàm trên lộ ra khi cười
    const D = {}; for (const m in this.morph) { const M = this.morph[m]; const d = D[m] = new Float32Array(n); M.i.forEach((v, k) => { if (!teeth.has(v)) for (let a = 0; a < 3; a++) d[v * 3 + a] = M.d[k * 3 + a]; }); }
    for (const m of ['blinkL', 'blinkR']) thinLash(base, D[m], src, l0, ln);
    const spot = (ix, f) => { const d = new Float32Array(n); for (const i of ix) { const [y, z] = f(i); d[i * 3 + 1] = y; d[i * 3 + 2] = z; } return d; };
    D._shut = spot(this.upIx, () => [0, -0.16]); D._open = spot(this.upIx, () => [-0.03, -0.02]); D._drop = spot(this.tongueIx, () => [-0.5, -0.25]);
    D._tongue = spot(this.tongueIx, (i) => { const f = cl((base[i * 3 + 2] - this.M.L.eye[2] + 0.55) / 0.5); return [-0.16 * f * f, 0.42 * f]; });
    p.array.set(base); g.computeVertexNormals(); const N = g.attributes.normal.array.slice(); const P = []; const Q = []; this.face = {}; let k = 0;
    for (const m in D) { // độ lệch pháp tuyến của từng nét mặt: cũng tính sẵn một lần
      const d = D[m]; const q = new Float32Array(n);
      if (m[0] !== '_') { for (let i = 0; i < n; i++) p.array[i] = base[i] + d[i]; g.computeVertexNormals(); const v = g.attributes.normal.array; for (let i = 0; i < n; i++) q[i] = v[i] - N[i]; if (++k % 4 === 0) yield; }
      this.face[m] = P.length; P.push(new BufferAttribute(d, 3)); Q.push(new BufferAttribute(q, 3));
    }
    p.array.set(base); g.attributes.normal.array.set(N); g.morphAttributes.position = P; g.morphAttributes.normal = Q; g.morphTargetsRelative = true; this.headMesh.updateMorphTargets(); this.morph = null;
  }

  _applyFace(m, tongue) {
    const w = this.headMesh.morphTargetInfluences; const F = this.face; w.fill(0); for (const k in m) if (F[k] !== undefined && Math.abs(m[k]) >= 0.002) w[F[k]] = m[k];
    const shut = !m.open && !m.part && !tongue; w[F._shut] = shut ? 1 : 0; w[F._open] = shut ? 0 : 1; // ngậm miệng: răng lùi vào, khe môi tối chứ không trắng
    w[F._drop] = tongue ? 0 : m.open || 0; w[F._tongue] = tongue || 0;
  }

  /** Chụp tư thế (góc khớp, nét mặt) để hoà hai tư thế với nhau */
  _snap(emo, t) {
    return this._grab(this._act(emo, t));
  }

  _grab(f) {
    return { ...f, q: this.bones.map((b) => b.quaternion.clone()), p: this.bones.map((b) => b.position.clone()), y: this.body.position.y, r: this.root.rotation.y, e: this.eyes.map((e) => e.rotation.clone()), sh: this.shadow.scale.x };
  }

  _mix(a, b, k) {
    this.bones.forEach((o, i) => { o.quaternion.copy(a.q[i]).slerp(b.q[i], k); o.position.lerpVectors(a.p[i], b.p[i], k); });
    this.body.position.y = a.y + (b.y - a.y) * k; this.root.rotation.y = a.r + (b.r - a.r) * k; this.shadow.scale.setScalar(a.sh + (b.sh - a.sh) * k);
    this.eyes.forEach((e, i) => e.rotation.set(a.e[i].x + (b.e[i].x - a.e[i].x) * k, a.e[i].y + (b.e[i].y - a.e[i].y) * k, 0));
    const m = {}; const f = cl(k); for (const n of new Set([...Object.keys(a.m), ...Object.keys(b.m)])) m[n] = (a.m[n] || 0) + ((b.m[n] || 0) - (a.m[n] || 0)) * f;
    return { m, tongue: a.tongue + (b.tongue - a.tongue) * f };
  }

  /**
   * Đặt tư thế tại thời điểm t của màn diễn `emo`. t trong 0..1: lặp vòng (hoặc làm một lần với ONCE);
   * t trong -1..0: đoạn chuyển từ tư thế đứng chơi vào màn diễn (hơi quá đà rồi về chỗ cho có lực).
   */
  pose(emo, t, quick) {
    const { fx } = this; let r; let show = 1; const once = ONCE.includes(emo);
    if (once || t < 0) {
      const u = 1 + t; const k = once ? step(0, emo === 'fidget' ? 0.16 : 0.2, t) * (1 - step(emo === 'fidget' ? 0.8 : 0.7, 0.995, t)) : 1 + 2.1 * (u - 1) ** 3 + 1.1 * (u - 1) ** 2;
      const a = this.still || (this.still = this._snap('idle', 0)); r = this._mix(a, this._snap(emo, once ? t : 0), k); if (!once) show = u;
    } else r = this._act(emo, t);
    this._card(emo, t); if (quick) return r.m; // chỉ cần xương + mức biến dạng (tính nhịp quay)
    this._applyFace(r.m, r.tongue);
    if (this.fxKind !== emo) { this._clearFx(); this.fxKind = emo; if (EMO_FX[emo]) EMO_FX[emo].make(fx); }
    fx.visible = show > 0.35; fx.scale.setScalar(0.62 * cl(show * 1.5 - 0.5, 0.01)); if (EMO_FX[emo]) EMO_FX[emo].at(fx.children, Math.max(0, t));
  }

  /**
   * Dựng trực tiếp: tư thế tại thời điểm now của chuyển động L ({ emo, t0, k0, ph, sp }). Đổi màn diễn thì hoà từ đúng tư thế
   * đang hiện sang màn mới; đứng chơi có thêm nhịp thở, chớp mắt, đảo mắt ngẫu nhiên nên không lặp lại y hệt.
   */
  live(L, now, clips) {
    let from = L.from; if (L.cut) { L.cut = false; this.cardAt = null; from = L.from = this.shown ? this._grab(this.shown) : null; }
    const { fx } = this; const C = clips[L.emo]; const e = now - L.t0; const once = ONCE.includes(L.emo); const over = once && e >= C.ms; const emo = over ? 'idle' : L.emo;
    const it = (now / clips.idle.ms * L.sp + L.ph) % 1; let t = 0; let r;
    if (emo === 'idle') r = this._act('idle', it);
    else if (once) { // cánh tay làm động tác, người vẫn đứng chơi bên dưới: vào nhanh, ra êm
      t = e / C.ms; const slow = emo === 'fidget' || emo === 'talk' || emo[0] === 'l'; const k = step(0, slow ? 0.16 : 0.2, t) * (1 - step(slow ? 0.8 : 0.66, 1, t));
      const a = this._grab(this._act('idle', it)); r = this._mix(a, this._grab(this._act(emo, t)), k);
    } else { t = (e / C.ms) % 1; r = this._act(emo, t); }
    if (emo !== 'nervous') this._alive(L, now, r.m, emo === 'idle' ? 1 : 0.45);
    let show = 1; const k = L.k0 && from ? (now - L.k0) / (emo === 'happy' ? 360 : 400) : 1;
    if (k < 1) { const q = k * k * (3 - 2 * k); r = this._mix(from, this._grab(r), q); show = k; } else L.from = null;
    this.shown = r; this._card(emo, t); this._applyFace(r.m, r.tongue);
    if (this.fxKind !== emo) { this._clearFx(); this.fxKind = emo; if (EMO_FX[emo]) EMO_FX[emo].make(fx); }
    if (EMO_FX[emo]) { fx.visible = show > 0.3; fx.scale.setScalar(0.62 * cl(show * 1.5 - 0.5, 0.01)); EMO_FX[emo].at(fx.children, t); }
  }

  /** Sống động: thở, đầu lắc lư theo các nhịp lệch nhau, mắt đảo từng cái nhanh, chớp mắt ngẫu nhiên */
  _alive(L, now, m, k) {
    const s = now / 1000 + L.ph * 50; const B = this.B; const w = (f, p) => Math.sin(s * f + p);
    B.chest.rotation.x += w(1.7, 0) * 0.016 * k; B.head.rotation.x += (w(0.83, 1) * 0.02 + w(1.31, 2) * 0.012) * k; B.head.rotation.y += (w(0.57, 3) * 0.05 + w(1.13, 4) * 0.02) * k; B.head.rotation.z += w(0.71, 5) * 0.022 * k;
    if (!(now < L.eyeAt)) { L.eyeAt = now + 700 + Math.random() * 2400; L.ex0 = L.ex || 0; L.ey0 = L.ey || 0; L.ex = (Math.random() - 0.5) * 0.34; L.ey = (Math.random() - 0.5) * 0.14; L.eyeT = now; }
    const q = Math.min(1, (now - L.eyeT) / 70); const ex = (L.ex0 + (L.ex - L.ex0) * q) * k; const ey = (L.ey0 + (L.ey - L.ey0) * q) * k; this.eyes.forEach((e) => { e.rotation.x += ey; e.rotation.y += ex; });
    if (!(now < L.bl + 170)) L.bl = L.bl === undefined ? now + 900 + Math.random() * 2500 : now + 1600 + Math.random() * 3400;
    const b = now > L.bl ? Math.sin((now - L.bl) / 170 * PI) : 0; if (b > 0) { m.blinkL = Math.max(m.blinkL || 0, b); m.blinkR = Math.max(m.blinkR || 0, b); }
  }

  /** Lá bài trên tay lúc đánh: đi theo tay rồi rời tay bay xuống bàn */
  _card(emo, t) {
    let c = this.card; if (emo !== 'play') { if (c) c.visible = false; return; }
    if (!c) { c = this.card = new Mesh(new BoxGeometry(0.4, 0.56, 0.016), new MeshStandardMaterial({ color: '#fdfaf2', roughness: 0.5 })); const b = new Mesh(new BoxGeometry(0.34, 0.5, 0.02), new MeshStandardMaterial({ color: '#b5262c', roughness: 0.6 })); c.add(b); this.own.push(c.material, b.material); this.root.add(c); }
    const S = this.free; const h = this.hand[S]; const rel = 0.47;
    if (t < rel || !this.cardAt) { this.root.updateMatrixWorld(true); const o = this.B['hand' + S]; const inv = this.root.matrixWorld.clone().invert(); const m = inv.multiply(o.matrixWorld); c.position.copy(h.fd).multiplyScalar(h.len * 1.35).addScaledVector(h.n, 0.08).applyMatrix4(m); c.quaternion.setFromRotationMatrix(m).multiply(this.cardQ || (this.cardQ = new Quaternion().setFromUnitVectors(V(0, 0, 1), h.n))); this.cardAt = c.position.clone(); this.cardR = c.quaternion.clone(); } else { const u = (t - rel) / 0.16; c.position.copy(this.cardAt).add(V(0, -1.5 * u * u - 0.3 * u, 1.1 * u)); c.quaternion.copy(this.cardR); }
    c.visible = t > 0.08 && t < rel + 0.16;
  }

  /** Tư thế gốc của từng màn diễn (chưa hoà) */
  _act(emo, t) {
    const { root, body, B } = this; const S = (k = 1, ph = 0) => Math.sin((t * k + ph) * PI * 2); const bump = (a, b) => (t > a && t < b ? Math.sin((t - a) / (b - a) * PI) : 0);
    this.bones.forEach((o, i) => { o.quaternion.identity(); o.position.copy(this.rest[i]); });
    root.rotation.set(0, 0, 0); root.position.set(0, 0, 0); body.position.set(0, 0, 0);
    let L = this._stand('L', t); let R = this._stand('R', t); let { m, tongue } = this._face(); let h = 0; const gz = [0, 0];
    const hips = [0, 0, 0]; const spine = [0, 0, 0]; const chest = [S(2) * 0.012, 0, 0]; const neck = [0, 0, 0]; const head = [0, 0, 0]; let hx = 0; let leg = 0;
    switch (emo) {
      case 'happy': { // giơ hai nắm đấm ăn mừng, nhún theo nhịp, cười hết cỡ
        const u = Math.abs(S(1)); const hop = u * u * 0.42; h = hop; leg = 1 - u;
        hips[1] = S(1, 0.25) * 0.16; spine[2] = S(1) * 0.08; chest[0] = -0.14; chest[1] = -S(1, 0.25) * 0.14; head[0] = -0.16 + S(2) * 0.06; head[2] = S(1) * 0.16;
        const pump = (ph) => ({ T: [0.2 + 0.05 * S(1, ph), 0.62 + 0.2 * S(2, ph), 0.22], P: [1, -0.4, -0.1], F: [-0.15, 1, 0.1], N: [-0.4, 0, 1], c: [0.7, 1.1, 1.1, 1.1, 1.1], sh: 0.12 }); L = pump(0); R = pump(0.5);
        if (this.prop) { const o = this.propSide === 'L' ? L : R; o.F = [-0.2, 0.3, 1]; o.N = [-1, 0, 0]; }
        // mỗi người một kiểu mừng: 0 hai nắm đấm, 1 vỗ tay, 2 "Yes!" giật tay, 3 giơ hai tay vẫy
        const v = this.prop && this.habit % 2 ? 2 : this.habit; const both = (f) => { L = f(0); R = f(0.5); };
        if (v === 1) { const o = 0.5 + 0.5 * S(4); chest[0] = -0.02; h = hop * 0.5; both(() => ({ T: [-0.2 + o * 0.15, 0.02, 0.56], P: [0.9, -0.8, -0.1], F: [-0.18 + o * 0.12, 0.9, 0.35], N: [-1, 0, 0.1], c: 0.06, sh: 0.05 })); }
        else if (v === 2) { const G = this.free; const k = 0.5 + 0.5 * S(2); const a = { T: [0.12, 0.02 + 0.5 * k, 0.4 - 0.08 * k], P: [1, -0.7, -0.1], F: [-0.12, 1, 0.12], N: [-0.7, 0, -0.7], c: [0.7, 1.1, 1.1, 1.1, 1.1], sh: 0.08 * k }; const st = this._stand(G === 'L' ? 'R' : 'L', t); if (G === 'L') { L = a; R = st; } else { R = a; L = st; } chest[1] = (G === 'L' ? 1 : -1) * (0.1 - 0.16 * k); head[0] = -0.08 + 0.1 * (1 - k); }
        else if (v === 3) both((q) => { const w = S(2, q); return { T: [0.24 + 0.07 * w, 0.74, 0.12], P: [1, -0.2, -0.2], F: [0.1 + 0.32 * w, 1, 0.05], N: [-0.1, 0, 1], c: 0.08, sh: 0.16 }; });
        m = { smile: 1.05, open: 0.42 + 0.14 * u, blinkL: 0.62 + 0.25 * u, blinkR: 0.62 + 0.25 * u, browUp: 0.8 }; tongue = 0; break;
      }
      case 'sad': { // vỗ trán, lắc đầu, vai xuôi
        const k = S(1); spine[0] = 0.14; chest[0] = 0.13 + S(1) * 0.03; neck[0] = 0.12; head[0] = 0.2; head[1] = S(2) * 0.13; head[2] = -0.1; hips[2] = 0.03;
        L = { T: [0.05, -0.9, 0.24], P: [0.4, 0, -1], F: [0, -1, 0.2], N: [-1, 0, 0], c: 0.35, sh: -0.12 }; const pal = { T: [-0.2, 0.17 + k * 0.012, 0.55], P: [0.7, -1, 0.1], F: [-0.62, 0.78, -0.12], N: [-0.15, -0.1, -1], c: 0.22 }; R = pal;
        if (this.prop && this.propSide === 'R') { R = this._stand('R', t); L = pal; }
        // mỗi người một kiểu buồn: 0 vỗ trán, 1 ôm đầu, 2 thở dài buông xuôi, 3 chống má
        const v = this.prop && this.habit === 1 ? 2 : this.habit;
        if (v === 1) { const a = () => ({ T: [-0.03, 0.46 + k * 0.012, 0.16], P: [1, 0.05, 0.35], F: [-0.7, 0.68, -0.15], N: [-0.75, -0.6, -0.1], c: 0.35, sh: 0.1 }); L = a(); R = a(); head[0] = 0.16; head[2] = 0; }
        else if (v === 2) { const sigh = step(0.1, 0.4, t) * (1 - step(0.5, 0.75, t)); chest[0] = 0.16 - 0.12 * sigh; head[0] = 0.24 - 0.16 * sigh; head[1] = S(1) * 0.08; const a = (q) => ({ T: [0.06, -0.93, 0.14 + S(1, q) * 0.02], P: [0.4, 0, -1], F: [0, -1, 0.15], N: [-1, 0, 0], c: 0.3, sh: -0.14 + 0.2 * sigh }); if (!this.prop || this.propSide === 'R') L = a(0); if (!this.prop || this.propSide === 'L') R = a(0.3); if (this.prop) { if (this.propSide === 'L') L = this._stand('L', t); else R = this._stand('R', t); } }
        else if (v === 3) { const G = this.free; const s = G === 'L' ? -1 : 1; const a = { T: [-0.17, 0.09 + k * 0.01, 0.4], P: [0.7, -1, 0.2], F: [-0.3, 0.95, 0.02], N: [-0.6, 0, -0.8], c: [0.6, 1, 1, 1, 1], sh: 0.04 }; const st = this._stand(G === 'L' ? 'R' : 'L', t); if (G === 'L') { L = a; R = st; } else { R = a; L = st; } head[0] = 0.12; head[1] = -s * 0.1 + S(1) * 0.04; head[2] = -s * 0.16; }
        m = { down: 0.95, browSad: 1.1, blinkL: 0.55 + bump(0.3, 0.6) * 0.45, blinkR: 0.55 + bump(0.3, 0.6) * 0.45, press: 0.15 }; tongue = 0; gz[1] = -0.25; break;
      }
      case 'smug': // khoanh tay, hất cằm, nhếch một bên mày
        hips[1] = -0.2; hx = -0.12; hips[2] = 0.05; chest[1] = -0.12 + S(1) * 0.05; chest[0] -= 0.07; head[1] = 0.34 + S(1) * 0.07; head[0] = -0.13 + bump(0.45, 0.75) * 0.13; head[2] = 0.12 + S(1) * 0.03; this.crossed = true;
        { const p = this.c.pose; this.c = { ...this.c, pose: 3 }; const pp = this.prop; if (!pp) { L = this._stand('L', t); R = this._stand('R', t); } else { L = { T: [0.1, -0.66, 0.05], P: [1, 0.1, -0.45], F: [-0.75, -0.42, 0.55], N: [-0.55, -0.2, -0.8], c: 0.35 }; if (this.propSide === 'L') { R = L; L = this._stand('L', t); } } this.c = { ...this.c, pose: p }; }
        m = { smile: 0.8, browUpL: 1.2, browDown: 0.2, blinkL: 0.3, blinkR: 0.36, squint: 0.2 }; tongue = 0; gz[0] = -0.3; break;
      case 'nervous': { // co vai, tay ôm má, mắt đảo, run bần bật
        const j = S(4) * 0.022; hx = j; chest[0] = 0.1; head[0] = 0.06; head[1] = S(1) * 0.22; head[2] = S(4, 0.2) * 0.025;
        const f = (k) => ({ T: [-0.13, 0.12 + S(4, k) * 0.008, 0.34], P: [0.75, -1, 0.3], F: [-0.1, 1, -0.05], N: [-1, 0, -0.35], c: 0.15, sh: 0.18 }); L = f(0); R = f(0.5); if (this.prop) { const o = this._stand(this.propSide, t); if (this.propSide === 'L') L = o; else R = o; }
        m = { stretch: 0.8, open: 0.16, wide: 0.9, browSad: 1, browUp: 0.5 }; tongue = 0; gz[0] = S(1, 0.1) * 0.5; break;
      }
      case 'thinking': { // chống cằm, gõ ngón tay, mắt nhìn lên
        hips[1] = 0.12; chest[1] = 0.06; head[0] = -0.06 + S(1) * 0.03; head[1] = -0.2 + S(1, 0.2) * 0.08; head[2] = -0.13 + S(1) * 0.03; const tap = 0.55 + Math.max(0, S(4)) * 0.3;
        const chin = { T: [-0.25, 0.0, 0.47], P: [0.45, -1, 0.15], F: [-0.45, 0.9, 0.1], N: [-0.5, 0.1, -0.9], c: [0.1, tap * 0.6, 0.95, 1, 1] }; const rest = { T: [-0.42, -0.46, 0.4], P: [0.8, -0.8, 0], F: [-1, 0.12, 0.1], N: [0, 0.3, -1], c: 0.3 };
        if (this.prop && this.propSide === 'R') { L = chin; } else { R = chin; if (!this.prop) L = rest; }
        m = { pucker: 0.25, press: 0.2, browUpL: 0.9, browDown: 0.35, blinkL: bump(0.62, 0.68), blinkR: bump(0.62, 0.68) }; tongue = 0; gz[0] = -0.35; gz[1] = 0.35; break;
      }
      case 'play': case 'put': { // giơ tay rồi quật xuống bàn, người chồm theo
        const G = this.free; const hit = step(0.3, 0.46, t); const back = bump(0.46, 0.62) * 0.05;
        const up = { T: [0.1, 0.16, 0.38], P: [1, -0.5, -0.3], F: [-0.15, 1, 0.15], N: [-0.5, 0, 0.9], c: [0.5, 0.55, 0.9, 1, 1], sh: 0.08 }; const dn = { T: [-0.1, -0.34 + back, 0.8], P: [0.8, -0.7, -0.2], F: [-0.2, -0.25, 1], N: [-0.1, -1, -0.2], c: [0.1, 0.12, 0.12, 0.15, 0.2], sh: 0 };
        const a = mixArm(emo === 'put' ? { ...up, T: [0.05, -0.22, 0.45], F: [-0.3, 0.3, 1], N: [-0.2, -1, 0.3] } : up, dn, hit); if (G === 'L') L = a; else R = a; const s = G === 'L' ? -1 : 1;
        chest[0] = -0.06 + hit * 0.22; chest[1] = s * (-0.16 + hit * 0.34); head[0] = -0.08 + hit * 0.2; head[1] = s * hit * 0.08; head[2] = s * (0.08 - hit * 0.12); gz[1] = -0.35 * hit;
        m = { smile: 0.25 + hit * 0.65, open: hit * 0.16, part: hit * 0.2, browDown: 0.55 - hit * 0.5, browUpL: hit * 0.6, squint: 0.35 - hit * 0.3 }; tongue = 0; break;
      }
      case 'roll': { // lắc nắm tay rồi vung xúc xắc ra bàn
        const G = this.free; const out = step(0.48, 0.6, t); const sk = Math.sin(t * PI * 2 * 9) * (1 - out);
        const a = mixArm({ T: [0.04, -0.06 + sk * 0.06, 0.46 + sk * 0.03], P: [0.9, -0.8, -0.1], F: [-0.5, 0.75, 0.4], N: [-0.8, 0, -0.4], c: 1.05, sh: 0.06 }, { T: [0.0, -0.4, 0.82], P: [0.8, -0.7, 0], F: [-0.1, 0.1, 1], N: [-0.2, 0.9, 0.2], c: 0.05, sh: 0 }, out); if (G === 'L') L = a; else R = a; const s = G === 'L' ? -1 : 1;
        chest[0] = -0.05 + out * 0.2; chest[1] = s * (-0.12 + out * 0.26); head[0] = out * 0.12; head[2] = s * (0.1 - out * 0.1) + sk * 0.02; gz[1] = -0.3 * out;
        m = { smile: 0.7, open: 0.1 + out * 0.25, part: 0.2, browUp: 0.3 + out * 0.6, wide: out * 0.4 }; tongue = 0; break;
      }
      case 'pass': { // xua tay, lắc đầu
        const G = this.free; const w = Math.sin(t * PI * 2 * 2.5); const a = { T: [0.12 + w * 0.05, -0.12, 0.56], P: [0.8, -0.9, -0.1], F: [0.05 + w * 0.42, 1, 0.12], N: [0, -0.1, 1], c: 0.12 }; if (G === 'L') L = a; else R = a;
        head[1] = Math.sin(t * PI * 2 * 2.5 + 0.6) * 0.24; head[0] = 0.07; chest[0] = -0.07; spine[2] = (G === 'L' ? 1 : -1) * 0.04; m = { press: 0.6, down: 0.25, browSad: 0.55, blinkL: 0.45, blinkR: 0.45 }; tongue = 0; break;
      }
      case 'talk': { // nói chuyện: miệng mấp máy, tay minh hoạ, gật gù
        const G = this.free; const s = G === 'L' ? -1 : 1; const syl = Math.abs(Math.sin(t * PI * 9)) * (0.55 + 0.45 * Math.sin(t * PI * 5 + 1)); const w = Math.sin(t * PI * 2 * 2);
        const a = { T: [0.06 + w * 0.04, -0.2 + Math.abs(w) * 0.05, 0.52], P: [0.7, -1, -0.2], F: [0.15 + w * 0.12, 0.45, 0.85], N: [-0.45, 0.75, 0.15], c: [0.15, 0.3 + w * 0.1, 0.35, 0.4, 0.45] }; if (G === 'L') L = a; else R = a;
        head[0] = Math.sin(t * PI * 2 * 3) * 0.05; head[1] = s * 0.1 + Math.sin(t * PI * 2) * 0.12; head[2] = s * 0.05; m = { open: 0.08 + syl * 0.4, smile: 0.55, part: 0.15, browUp: 0.35 + 0.35 * Math.max(0, w), pucker: Math.max(0, Math.sin(t * PI * 7)) * 0.25 }; tongue = 0; break;
      }
      case 'lookL': case 'lookR': { // liếc sang người đang tới lượt: mắt đi trước, đầu theo sau
        const s = emo === 'lookL' ? -1 : 1; const v = step(0.08, 0.42, t); const bl = Math.max(bump(0.1, 0.2), bump(0.6, 0.66));
        head[1] = s * (0.2 + 0.32 * v); head[2] = -s * 0.05 * v; head[0] = 0.03 * v; chest[1] = s * 0.09 * v; gz[0] = s * (0.95 - 0.45 * v); m = { ...m, browUp: 0.35 * v, blinkL: bl, blinkR: bl }; break;
      }
      case 'fidget': { // cử động vặt, mỗi người một kiểu
        const G = this.free; const s = G === 'L' ? -1 : 1; const k = this.c.acc === 1 || this.c.acc === 2 ? 2 : HATS.includes(this.c.acc) ? 1 : this.habit; let a; let b = null; m = { ...m };
        if (k === 0) { const r = Math.sin(t * PI * 2 * 6); a = { T: [-0.02, 0.5 + r * 0.02, 0.06], P: [1, 0.1, 0.1], F: [-0.75, 0.62 + r * 0.12, -0.1], N: [-0.7, -0.6, 0], c: 0.45 + r * 0.12, sh: 0.14 }; head[2] = -s * 0.14; head[0] = 0.08; gz[0] = s * 0.3; gz[1] = 0.3; m = { press: 0.3, browUpL: 0.7, smile: 0.25 }; } // gãi đầu
        else if (k === 1) { const y = step(0.18, 0.4, t) * (1 - step(0.62, 0.8, t)); a = { T: [-0.2, 0.12, 0.52], P: [0.6, -1, 0.1], F: [-0.7, 0.72, 0], N: [-0.2, 0, -1], c: 0.2 }; head[0] = -0.12 * y; chest[0] = -0.08 * y; m = { open: 0.75 * y, blinkL: y, blinkR: y, browUp: y * 0.8 }; } // ngáp, che miệng
        else if (k === 2) { const p = bump(0.36, 0.56); a = { T: [-0.1, 0.24 + p * 0.03, 0.5], P: [0.8, -0.9, 0], F: [-0.62, 0.78, -0.12], N: [-0.3, 0, -1], c: [0.3, 0.25, 0.9, 1, 1] }; head[0] = 0.08 - p * 0.14; m = { smile: 0.35, blinkL: 0.3 + p * 0.5, blinkR: 0.3 + p * 0.5, browUp: p * 0.6 }; } // đẩy kính / day thái dương
        else { const p = step(0.16, 0.34, t); a = { T: [0.2, -0.16, 0.48], P: [0.5, -1, -0.3], F: [0.75, 0.3, 0.6], N: [-0.1, 1, 0.1], c: 0.2, sh: 0.16 * p }; if (!this.prop) b = a; head[2] = 0.14; head[1] = Math.sin(t * PI * 4) * 0.18; m = { press: 0.45, browUp: 1, smile: 0.35 }; } // nhún vai
        if (G === 'L') { L = a; if (b) R = b; } else { R = a; if (b) L = b; } tongue = 0; break;
      }
      default: { // đứng chơi: thở, dồn trọng tâm, liếc quanh, chớp mắt; thỉnh thoảng mỉm cười
        hx = S(1) * 0.07; hips[2] = -S(1) * 0.03; spine[2] = S(1) * 0.035; chest[1] = S(1, 0.1) * 0.07; root.rotation.y = S(1) * 0.1;
        head[0] = S(2) * 0.025; head[1] = S(1, -0.08) * 0.2; head[2] = S(1, 0.2) * 0.05; gz[0] = S(1, -0.02) * 0.32; const bl = Math.max(bump(0.28, 0.335), bump(0.78, 0.835)); m.blinkL = Math.max(m.blinkL || 0, bl); m.blinkR = Math.max(m.blinkR || 0, bl); if (this.wink) { m.blinkL = Math.max(m.blinkL, bump(0.42, 0.7)); m.smile = (m.smile || 0) + bump(0.4, 0.72) * 0.4; } m.smile = (m.smile || 0) + bump(0.5, 0.95) * 0.2;
      }
    }
    B.hips.position.x += hx / this.K * 0.6; B.hips.rotation.set(...hips); B.spine.rotation.set(...spine); B.chest.rotation.set(...chest); B.neck.rotation.set(head[0] * 0.35 + neck[0], head[1] * 0.35, head[2] * 0.35); B.head.rotation.set(head[0] * 0.65, head[1] * 0.65, head[2] * 0.65);
    B.head.scale.setScalar(this.chibi); this._arm('L', L); this._arm('R', R);
    // chân: giữ thẳng đứng dù hông nghiêng, chụm lại so với dáng gốc; vui thì nhún gối
    ['L', 'R'].forEach((k) => { const s = k === 'L' ? 1 : -1; const kn = emo === 'happy' ? 0.3 * leg : 0.02; B['thigh' + k].rotation.set(-kn, -hips[1], -s * 0.075 - hips[2]); B['shin' + k].rotation.set(kn * 2, 0, 0); B['foot' + k].rotation.set(-kn, 0, s * 0.06); if (emo === 'happy') h -= 0; });
    if (emo === 'happy') h -= (1 - Math.cos(0.3 * leg)) * 2.6 * this.K * 2;
    body.position.y = h; this.shadow.scale.setScalar(1 - Math.max(0, h) * 0.4);
    this.eyes.forEach((e) => { e.rotation.set(-gz[1] * 0.5, gz[0] * 0.55 - 0, 0); });
    return { m, tongue };
  }

  /** Chọn n thời điểm quay: dồn khung vào lúc cử động nhanh, thưa ra lúc đứng yên → chuyển động nét và mượt với ít khung. */
  times(emo, n) {
    this.cardAt = null;
    const N = 120; const acc = [0]; let prev = null; const p = new Vector3(); const names = ['head', 'handL', 'handR'];
    for (let i = 0; i <= N; i++) {
      const m = this.pose(emo, i / N, true); this.rig.updateWorldMatrix(true, true); const v = [];
      for (const b of names) { p.set(0, b === 'head' ? 0.5 : 0, b === 'head' ? 1 : 0).applyMatrix4(this.B[b].matrixWorld); v.push(p.x, p.y, p.z); }
      v.push(((m.blinkL || 0) + (m.blinkR || 0)) * 0.07, (m.smile || 0) * 0.08, (m.open || 0) * 0.15);
      if (prev) { let d = 0; v.forEach((x, k) => { d += (x - prev[k]) ** 2; }); acc.push(acc[i - 1] + Math.sqrt(d)); } prev = v;
    }
    const tot = acc[N]; const w = acc.map((a, i) => a + tot * 0.5 * i / N); const out = []; let j = 0;
    for (let k = 0; k < n; k++) { const x = w[N] * k / n; while (j < N - 1 && w[j + 1] <= x) j++; out.push((j + (x - w[j]) / ((w[j + 1] - w[j]) || 1)) / N); }
    return out;
  }

  _clearFx() { for (const m of [...this.fx.children]) { this.fx.remove(m); m.geometry.dispose(); } }

  dispose() {
    this.root.traverse((m) => { if (m.geometry) m.geometry.dispose(); });
    this.own.forEach((m) => { ['map', 'bumpMap'].forEach((k) => { if (m[k] && m[k] !== strandTex) m[k].dispose(); }); m.dispose(); });
    if (this.skel) this.skel.dispose();
  }
}

/** Nhắm mắt thì lông mi chỉ còn là một nét mảnh ôm bờ mi; để nguyên nó gập xuống thành dải đen dày, mỗi lần chớp mắt loé đen. */
function thinLash(base, d, src, l0, ln) {
  const lash = []; const lid = []; let far = 0; const len = (i) => Math.hypot(d[i * 3], d[i * 3 + 1], d[i * 3 + 2]);
  src.forEach((v, i) => { if (v >= l0 && v < l0 + ln) { if (len(i) > 1e-4) lash.push(i); } else far = Math.max(far, len(i)); });
  src.forEach((v, i) => { if (!(v >= l0 && v < l0 + ln) && len(i) > far * 0.35) lid.push(i); });
  const at = (i, a) => base[i * 3 + a] + d[i * 3 + a];
  for (const i of lash) { let b = 1e9; let q = -1; for (const j of lid) { const e = (at(i, 0) - at(j, 0)) ** 2 + (at(i, 1) - at(j, 1)) ** 2 + (at(i, 2) - at(j, 2)) ** 2; if (e < b) { b = e; q = j; } } if (q >= 0) for (let a = 0; a < 3; a++) d[i * 3 + a] = at(q, a) + (at(i, a) - at(q, a)) * 0.3 + (a === 2 ? 0.008 : 0) - base[i * 3 + a]; }
}

/** Các đỉnh thuộc khoang miệng: loang trên lưới từ đáy khoang ra, dừng ở mép môi. */
function mouthBag(M) {
  if (M.bag) return M.bag; const P = M.fig.pos; const L = M.L; const Q = M.headQ; const near = (v) => Math.abs(P[v * 3]) < 0.62 && Math.abs(P[v * 3 + 1] - L.mouth) < 0.55 && P[v * 3 + 2] > L.eye[2] - 1.2;
  // đỉnh bị mặt da khác che khi nhìn thẳng từ trước = nằm trong khoang miệng
  const F = []; for (let i = 0; i < Q.length; i += 4) if ([0, 1, 2, 3].every((k) => near(Q[i + k]))) F.push([Q[i], Q[i + 1], Q[i + 2]], [Q[i], Q[i + 2], Q[i + 3]]);
  const bag = new Set(); const seen = new Set();
  for (const f of F) for (const v of f) {
    if (seen.has(v)) continue; seen.add(v); const x = P[v * 3]; const y = P[v * 3 + 1]; const z = P[v * 3 + 2]; if (Math.abs(y - L.mouth) > 0.42) continue;
    for (const [a, b, c] of F) {
      if (a === v || b === v || c === v) continue; const ax = P[a * 3] - x; const ay = P[a * 3 + 1] - y; const bx = P[b * 3] - x; const by = P[b * 3 + 1] - y; const cx = P[c * 3] - x; const cy = P[c * 3 + 1] - y;
      const u = bx * cy - by * cx; const w = cx * ay - cy * ax; const q = ax * by - ay * bx; const d = u + w + q; if (Math.abs(d) < 1e-9 || u / d < 0 || w / d < 0 || q / d < 0) continue;
      if ((u * P[a * 3 + 2] + w * P[b * 3 + 2] + q * P[c * 3 + 2]) / d > z + 0.035) { bag.add(v); break; }
    }
  }
  for (const v of seen) { const x = Math.abs(P[v * 3]); if (x < 0.42 && Math.abs(P[v * 3 + 1] - L.mouth) < 0.26 && P[v * 3 + 2] < L.eye[2] - 0.08 + (x > 0.25 ? -0.12 : 0)) bag.add(v); }
  // chỉ giữ mảng liền với giữa miệng (bỏ lỗ mũi, nếp dưới hàm)
  const nb = new Map(); for (const f of F) for (const v of f) if (bag.has(v)) { if (!nb.has(v)) nb.set(v, new Set()); for (const u of f) if (bag.has(u)) nb.get(v).add(u); }
  const ok = new Set([...bag].filter((v) => Math.abs(P[v * 3]) < 0.2 && Math.abs(P[v * 3 + 1] - L.mouth) < 0.12)); const st = [...ok];
  while (st.length) for (const u of nb.get(st.pop()) || []) if (!ok.has(u) && P[u * 3 + 1] > L.mouth - 0.36) { ok.add(u); st.push(u); }
  return (M.bag = ok);
}

function headNormals(M, H) {
  if (M.hn) return M.hn; const P = M.fig.pos; const N = new Float32Array(H.n * 3); const Q = M.headQ;
  for (let i = 0; i < Q.length; i += 4) { const [a, b, c, d] = [0, 1, 2, 3].map((k) => Q[i + k] * 3); const u = [P[c] - P[a], P[c + 1] - P[a + 1], P[c + 2] - P[a + 2]]; const v = [P[d] - P[b], P[d + 1] - P[b + 1], P[d + 2] - P[b + 2]]; const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const k of [a, b, c, d]) for (let q = 0; q < 3; q++) N[k + q] += n[q]; }
  for (let i = 0; i < N.length; i += 3) { const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= l; N[i + 1] /= l; N[i + 2] /= l; }
  return (M.hn = N);
}

/** Độ nhô ra trước của áo tại (x, y) */
function surfaceZ(S, x, y) { let best = 9; let z = 0.8; for (const v of S.V) { if (v.p[2] < 0 || v.r[1] < -50) continue; const d = (v.p[0] - x) ** 2 + (v.p[1] - y) ** 2; if (d < best) { best = d; z = v.p[2]; } } return z; }

// ---------- In vải (toạ độ người, y hướng lên) ----------
function sleeveBand(g, p, t, w, color) { [-1, 1].forEach((s) => { const [ax, ay] = [p.sh[0], p.sh[1]]; const [bx, by] = [p.armL[0], p.armL[1]]; const x = ax + (bx - ax) * t; const y = ay + (by - ay) * t; const l = Math.hypot(bx - ax, by - ay); const nx = -(by - ay) / l; const ny = (bx - ax) / l; g.strokeStyle = color; g.lineWidth = w; g.beginPath(); g.moveTo(s * (x - nx), y - ny); g.lineTo(s * (x + nx), y + ny); g.stroke(); }); }
function flower(g, x, y, r, col, mid) { g.fillStyle = col; for (let i = 0; i < 5; i++) { const a = i * 1.2566; g.beginPath(); g.ellipse(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, r * 0.48, r * 0.36, a, 0, 7); g.fill(); } g.fillStyle = mid; g.beginPath(); g.arc(x, y, r * 0.24, 0, 7); g.fill(); }
function branch(g, x, y, k, col, c2, mid) { g.save(); g.translate(x, y); g.scale(k, k); g.strokeStyle = c2; g.lineWidth = 0.05; g.beginPath(); g.moveTo(-0.9, -1.2); g.bezierCurveTo(-0.5, -0.4, 0.1, -0.5, 0.5, 0.5); g.moveTo(-0.3, -0.5); g.quadraticCurveTo(-0.6, 0, -0.5, 0.45); g.moveTo(0.1, -0.2); g.quadraticCurveTo(0.5, -0.4, 0.8, -0.2); g.stroke(); [[-0.5, 0.5, 0.28], [0.5, 0.6, 0.34], [0.85, -0.15, 0.24], [-0.1, -0.3, 0.26], [-0.7, -0.8, 0.22]].forEach(([a, b, r]) => flower(g, a, b, r, col, mid)); g.restore(); }
function paintTop(g, back, p) {
  const { col, o, neck, sh, bust, hemY, gold, fabric } = p; const fill = (c) => { g.fillStyle = c; g.fillRect(-7, -9, 14, 20); }; fill(col); const d = shade(col, 0.8); const hi = shade(col, 1.22);
  if (o === 0) { sleeveBand(g, p, 0.335, 0.05, d); if (!back) { const y = bust - 0.12; g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2 + PI / 2; const r = i % 2 ? 0.27 : 0.62; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fill(); } }
  if (o === 3) { g.fillStyle = '#f7f0df'; for (let y = neck[1] + 1; y > hemY - 1; y -= 0.62) g.fillRect(-1.55, y, 3.1, 0.27); [0.2, 0.32].forEach((t) => sleeveBand(g, p, t, 0.2, '#f7f0df')); }
  if (o === 1) { sleeveBand(g, p, 0.95, 0.42, d); g.fillStyle = d; g.fillRect(-3, hemY - 0.3, 6, 0.58); if (!back) { g.fillStyle = shade(col, 0.9); g.strokeStyle = shade(col, 0.66); g.lineWidth = 0.035; g.beginPath(); g.moveTo(-0.62, bust - 1.25); g.lineTo(0.62, bust - 1.25); g.lineTo(1.0, bust - 2.0); g.lineTo(0.95, bust - 2.45); g.lineTo(-0.95, bust - 2.45); g.lineTo(-1.0, bust - 2.0); g.closePath(); g.fill(); g.stroke(); } }
  if (o === 2) { sleeveBand(g, p, 0.975, 0.16, '#f7f7f9'); if (!back) {
    const v = bust - 0.75; const w = 0.74; const n = neck[1] + 0.3; g.fillStyle = '#f5f6fa'; g.beginPath(); g.moveTo(-w, n); g.lineTo(w, n); g.lineTo(0.05, v); g.lineTo(-0.02, v); g.fill();
    g.fillStyle = '#c42a38'; g.beginPath(); g.moveTo(-0.12, n); g.lineTo(0.12, n); g.lineTo(0.1, neck[1] - 0.52); g.lineTo(0.17, v + 0.3); g.lineTo(0, v); g.lineTo(-0.17, v + 0.3); g.lineTo(-0.1, neck[1] - 0.52); g.fill(); g.strokeStyle = '#e8a0a4'; g.lineWidth = 0.035; for (let y = neck[1] - 0.7; y > v + 0.2; y -= 0.2) { g.beginPath(); g.moveTo(-0.13, y); g.lineTo(0.13, y + 0.1); g.stroke(); }
    [-1, 1].forEach((s) => { g.fillStyle = shade(col, 0.72); g.strokeStyle = shade(col, 0.42); g.lineWidth = 0.03; g.beginPath(); g.moveTo(s * 0.55, n); g.lineTo(s * 1.02, neck[1] - 0.62); g.lineTo(s * 0.8, neck[1] - 0.72); g.lineTo(s * 0.92, neck[1] - 0.9); g.lineTo(s * 0.03, v - 0.05); g.closePath(); g.fill(); g.stroke(); g.strokeRect(s > 0 ? 0.62 : -1.18, hemY + 0.75, 0.56, 0.14); });
    g.strokeStyle = shade(col, 0.42); g.beginPath(); g.moveTo(0.03, v); g.quadraticCurveTo(0.1, hemY + 0.6, 0.35, hemY - 0.3); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0.72, bust + 0.12); g.lineTo(0.8, bust + 0.32); g.lineTo(0.93, bust + 0.18); g.lineTo(1.02, bust + 0.34); g.lineTo(1.1, bust + 0.14); g.fill(); } }
  if (o === 4 || o === 7) {
    const g1 = o === 7 ? gold : shade(col, 1.45); if (o === 7) { sleeveBand(g, p, 0.95, 0.22, gold); for (let y = 9; y > -9; y -= 1.02) for (let x = -6; x <= 6; x += 1.02) { const X = x + (Math.round(y / 1.02) % 2 ? 0.51 : 0); g.strokeStyle = gold; g.lineWidth = 0.045; g.beginPath(); g.arc(X, y, 0.28, 0, 7); g.stroke(); g.lineWidth = 0.035; g.strokeRect(X - 0.09, y - 0.09, 0.18, 0.18); [0, 1, 2, 3].forEach((i) => { const a = i * PI / 2 + PI / 4; g.beginPath(); g.moveTo(X + Math.cos(a) * 0.13, y + Math.sin(a) * 0.13); g.lineTo(X + Math.cos(a) * 0.27, y + Math.sin(a) * 0.27); g.stroke(); }); } } else { branch(g, back ? 0 : 0.55, bust - 0.55, 0.85, mixc(col, '#ffffff', 0.82), g1, '#ffd76a'); sleeveBand(g, p, 0.97, 0.05, g1); }
    if (!back) { g.strokeStyle = shade(col, 0.62); g.lineWidth = 0.035; g.beginPath(); g.moveTo(0, neck[1] + 0.3); g.quadraticCurveTo(-0.3, neck[1] - 0.15, -1.15, bust + 0.4); g.stroke(); } }
  if (o === 5) { const r = g.createLinearGradient(0, bust, 0, hemY); r.addColorStop(0, hi); r.addColorStop(1, col); fill(r); g.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 260; i++) { const y = neck[1] - hash(i) ** 1.5 * 2.9; g.beginPath(); g.arc((hash(i + 0.5) - 0.5) * 3, y, 0.014 + (i % 4) * 0.008, 0, 7); g.fill(); } g.strokeStyle = gold; g.lineWidth = 0.16; g.beginPath(); g.moveTo(-3, p.waist + 0.15); g.lineTo(3, p.waist + 0.15); g.stroke(); }
  if (o === 6) { sleeveBand(g, p, 0.955, 0.24, fabric); if (!back) { g.strokeStyle = '#b9b4a6'; g.lineWidth = 0.035; g.beginPath(); g.moveTo(0.62, neck[1]); g.lineTo(0.58, p.waist); g.moveTo(-0.62, neck[1]); g.lineTo(-0.58, p.waist); g.stroke(); } g.fillStyle = fabric; g.fillRect(-3, hemY - 0.4, 6, p.waist - hemY + 0.25); g.fillStyle = shade(fabric, 0.75); g.fillRect(-3, p.waist - 0.28, 6, 0.16); }
}
function paintSkirt(g, back, p) {
  const { col, gold, o } = p; g.fillStyle = col; g.fillRect(-7, -9, 14, 20);
  if (o === 5) { const r = g.createLinearGradient(0, 1, 0, -7.5); r.addColorStop(0, col); r.addColorStop(1, shade(col, 1.35)); g.fillStyle = r; g.fillRect(-7, -9, 14, 20); g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 420; i++) { g.beginPath(); g.arc((hash(i + 0.5) - 0.5) * 6, 1 - hash(i) * 8.5, 0.015 + (i % 4) * 0.01, 0, 7); g.fill(); } }
  if (o === 4) { branch(g, 0.2, -3.6, 1.4, mixc(col, '#ffffff', 0.82), shade(col, 1.45), '#ffd76a'); }
  if (o === 7) paintTop(g, true, p);
}
/** Nếp gấp vải (ảnh lồi lõm) ở nách, khuỷu tay, eo */
function paintFolds(g, back, p) {
  g.fillStyle = '#808080'; g.fillRect(-7, -9, 14, 20); if (p.o === 5) return; const line = (pts, w, a) => { [['#ffffff', 0], ['#000000', w * 0.55]].forEach(([c, dy]) => { g.strokeStyle = c; g.globalAlpha = a; g.lineWidth = w; g.beginPath(); g.moveTo(pts[0][0], pts[0][1] - dy); g.quadraticCurveTo(pts[1][0], pts[1][1] - dy, pts[2][0], pts[2][1] - dy); g.stroke(); }); g.globalAlpha = 1; };
  const k = p.o === 1 ? 1.3 : p.o === 4 || p.o === 7 ? 0.5 : 1; g.filter = 'blur(2px)';
  [-1, 1].forEach((s) => { const [sx, sy] = [p.sh[0], p.sh[1]]; const [ex, ey] = [p.elbow[0], p.elbow[1]];
    [[0.75, 0.55, 0.5], [0.95, 1.0, 0.42], [1.1, 1.5, 0.36]].forEach(([l, d, a], i) => line([[s * (sx - 0.15), sy - 0.75 - i * 0.14], [s * (sx - 0.4 - l * 0.3), sy - 0.9 - d * 0.4], [s * (sx - 0.3 - l), sy - 0.8 - d * 0.75]], 0.09 * k, a * k));
    for (let i = -2; i <= 2; i++) line([[s * (ex - 0.34 + i * 0.12), ey + 0.32 - i * 0.16], [s * (ex + 0.02 + i * 0.1), ey - 0.1 - i * 0.12], [s * (ex + 0.36 + i * 0.08), ey - 0.22 - i * 0.12]], 0.075 * k, 0.42 * k);
    [0, 0.4, 0.85].forEach((d, i) => line([[s * 1.35, p.waist - d + 0.25], [s * 0.9, p.waist - d - 0.02], [s * (0.35 + i * 0.1), p.waist - d + 0.12]], 0.09 * k, 0.4 * k)); }); g.filter = 'none';
}
