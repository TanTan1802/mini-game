// Nhân vật 3D kiểu tượng đồ chơi (đầu to, thân nhỏ), dựng từ đúng cấu hình của Avatar (public/js/avatar.js).
// Đơn vị: bán kính đầu = 1, tâm đầu ở gốc toạ độ, mặt nhìn về +z. Mỗi "xương" gộp thành MỘT lưới tô màu
// theo đỉnh (khoảng 8 lệnh vẽ mỗi nhân vật); riêng nét mặt là hình vẽ 2D dán lên đầu.
import {
  Group, Mesh, MeshStandardMaterial, MeshBasicMaterial, BufferGeometry, Float32BufferAttribute, Color, Matrix4, Euler, Quaternion, Vector3,
  SphereGeometry, CylinderGeometry, ConeGeometry, TorusGeometry, CapsuleGeometry, LatheGeometry, BoxGeometry, ShapeGeometry, ExtrudeGeometry, Shape, Vector2,
  CircleGeometry, DoubleSide,
} from 'three';

const PI = Math.PI;
const sph = (r, a = 16, b = 12) => new SphereGeometry(r, a, b);
const cyl = (r1, r2, h, n = 18, open = false) => new CylinderGeometry(r1, r2, h, n, 1, open);
const cone = (r, h, n = 12) => new ConeGeometry(r, h, n);
const tor = (r, t, arc = PI * 2, n = 28) => new TorusGeometry(r, t, 8, n, arc);
const box = (x, y, z) => new BoxGeometry(x, y, z);
const lathe = (pts, n = 26) => new LatheGeometry(pts.map(([r, y]) => new Vector2(r, y)), n);
export function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, Math.round(v * f)));
  return '#' + ((c((n >> 16) & 255) << 16) | (c((n >> 8) & 255) << 8) | c(n & 255)).toString(16).padStart(6, '0');
}

/** Gom các khối vào từng xương rồi gộp thành một lưới duy nhất. */
class Parts {
  constructor() { this.list = []; }
  add(geo, color, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
    const m = new Matrix4().compose(new Vector3(...p), new Quaternion().setFromEuler(new Euler(...r)), new Vector3(...(typeof s === 'number' ? [s, s, s] : s)));
    geo.applyMatrix4(m);
    this.list.push([geo, color]);
    return this;
  }
  mesh(mat) {
    const pos = []; const nor = []; const col = []; const idx = [];
    const c = new Color();
    for (const [g, color] of this.list) {
      const base = pos.length / 3;
      const P = g.attributes.position; const N = g.attributes.normal;
      c.set(color);
      for (let i = 0; i < P.count; i++) { pos.push(P.getX(i), P.getY(i), P.getZ(i)); nor.push(N.getX(i), N.getY(i), N.getZ(i)); col.push(c.r, c.g, c.b); }
      if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(base + g.index.getX(i)); else for (let i = 0; i < P.count; i++) idx.push(base + i);
      g.dispose();
    }
    const out = new BufferGeometry();
    out.setAttribute('position', new Float32BufferAttribute(pos, 3));
    out.setAttribute('normal', new Float32BufferAttribute(nor, 3));
    out.setAttribute('color', new Float32BufferAttribute(col, 3));
    out.setIndex(idx);
    return new Mesh(out, mat);
  }
}

/** Lưới từ hàm f(u, v) → [x, y, z] */
function grid(f, nu, nv, uvf) {
  const pos = []; const idx = []; const uv = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const p = f(i / nu, j / nv);
    pos.push(...p);
    if (uvf) uv.push(...uvf(p));
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; const b = a + nu + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  if (uvf) g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Bề mặt đầu: cầu hơi dẹt, má phúng phính, cằm thon. az = 0 là chính diện, el = π/2 là đỉnh đầu. */
function headPt(az, el, k = 1) {
  const y = Math.sin(el);
  const r = Math.cos(el);
  const jaw = y < -0.15 ? 1 - 0.26 * (y + 0.15) * (y + 0.15) * 1.6 : 1;
  return [Math.sin(az) * r * k * 1.0 * jaw, y * k * 0.96, Math.cos(az) * r * k * 0.93 * jaw];
}

/** Một lọn tóc cong theo mặt đầu: gốc (az, el), dài len (radian), rộng w; xuống dưới tai thì buông thẳng. */
function lock(az, el, len, w, o = {}) {
  const at = (t) => {
    const a = az + (o.sweep || 0) * t;
    const e = el - len * t;
    const e0 = o.hang ?? -0.25;
    const k = (o.k || 1.07) + Math.sin(t * PI) * (o.puff ?? 0.05);
    if (e >= e0) return headPt(a, e, k);
    const p = headPt(a, e0, k);
    return [p[0], p[1] + (e - e0) * k, p[2]];
  };
  const prof = (t) => (o.blunt ? Math.min(1, t * 6 + 0.55) * (t > 0.93 ? 0.75 : 1) : Math.pow(Math.sin(Math.min(1, 0.32 + t * 0.72) * PI), 0.75)) * (t >= 1 && !o.blunt ? 0.02 : 1);
  return grid((u, t) => {
    const c = at(t); const c2 = at(Math.min(1, t + 0.02)); const c1 = at(Math.max(0, t - 0.02));
    const T = new Vector3(c2[0] - c1[0], c2[1] - c1[1], c2[2] - c1[2]).normalize();
    const N = new Vector3(c[0], 0.25 * c[1], c[2]).normalize();
    const S = new Vector3().crossVectors(T, N).normalize();
    N.crossVectors(S, T);
    const ph = -u * PI * 2; const r = w * prof(t);
    const a = Math.cos(ph) * r; const b = Math.sin(ph) * r * (o.flat || 0.5);
    return [c[0] + S.x * a + N.x * b, c[1] + S.y * a + N.y * b, c[2] + S.z * a + N.z * b];
  }, 10, 10);
}

/** Mũ tóc ôm đầu: mép tóc cao ở trán, xuống thấp dần ra sau gáy. */
function hairCap(o = {}) {
  const front = o.front ?? 0.62; const side = o.side ?? -0.12; const back = o.back ?? -0.55; const k = o.k || 1.09;
  const edge = (az) => {
    const a = Math.abs(az > PI ? az - PI * 2 : az);
    const sm = (x) => x * x * (3 - 2 * x);
    if (a < 0.75) return front;
    if (a < 1.35) return front + (side - front) * sm((a - 0.75) / 0.6);
    return side + (back - side) * sm(Math.min(1, (a - 1.35) / 1.1));
  };
  return grid((u, v) => {
    const az = u * PI * 2; const e = edge(az);
    if (v > 0.94) return headPt(az, e, 0.99);
    const t = v / 0.9;
    return headPt(az, PI / 2 - (PI / 2 - e) * Math.min(1, t), k + 0.02 * Math.sin(Math.min(1, t) * PI));
  }, 44, 18);
}

const HATS = [3, 4, 7, 9, 10];

function addHair(P, c, col, hat) {
  const d = shade(col, 0.8);
  const hi = shade(col, 1.12);
  const style = c.hair;
  if (style === 7) return;
  const bang = (list, o = {}) => list.forEach(([az, el, len, w, sweep], i) => P.add(lock(az, el, len, w, { sweep: sweep || 0, ...o }), i % 3 === 1 ? hi : i % 3 === 2 ? shade(col, 0.92) : col));
  const long = style === 2; const bob = style === 5;
  if (hat) { // đội mũ: chỉ còn phần tóc thò ra dưới vành
    P.add(hairCap({ front: 0.5, k: 1.05 }), col);
    bang([[-0.75, 0.55, 0.42, 0.17], [-0.38, 0.55, 0.36, 0.18], [0, 0.55, 0.3, 0.18], [0.38, 0.55, 0.36, 0.18], [0.75, 0.55, 0.42, 0.17]]);
  } else if (style === 4) { // xoăn: nhiều búp tròn
    P.add(hairCap({ front: 0.6 }), d);
    const N = 46;
    for (let i = 0; i < N; i++) {
      const el = PI / 2 - Math.acos(1 - (i + 0.5) / N * 1.45); const az = i * 2.39996;
      const f = Math.cos(az) * Math.cos(el);
      if (f > 0.35 && el < 0.5) continue;
      if (el < -0.25 && f > -0.2) continue;
      const p = headPt(az, el, 1.12);
      P.add(sph(0.23 + (i % 3) * 0.025, 10, 8), i % 4 === 0 ? hi : i % 4 === 1 ? d : col, p);
    }
    for (let i = -3; i <= 3; i++) P.add(sph(0.2, 10, 8), i % 2 ? hi : col, headPt(i * 0.28, 0.6 - Math.abs(i) * 0.03, 1.1));
  } else {
    P.add(hairCap(style === 1 ? { front: 0.66 } : {}), col);
    if (style === 0) bang([[-1.05, 0.62, 0.72, 0.2], [-0.68, 0.72, 0.62, 0.22, -0.05], [-0.3, 0.78, 0.6, 0.22, 0.08], [0.08, 0.8, 0.5, 0.21, 0.1], [0.44, 0.76, 0.62, 0.22, 0.05], [0.8, 0.68, 0.66, 0.21], [1.12, 0.58, 0.72, 0.19]]);
    if (style === 1) { // dựng: chùm gai nhọn
      const S = [[0, 1.5, 0.75], [-0.3, 1.12, 0.72], [0.35, 1.15, 0.7], [-1.2, 0.95, 0.66], [1.2, 0.95, 0.66], [-0.85, 0.62, 0.5], [0.85, 0.62, 0.5], [2, 1, 0.62], [-2, 1, 0.62], [3.1, 1.05, 0.62], [2.4, 0.5, 0.52], [-2.4, 0.5, 0.52], [3.1, 0.45, 0.52], [1.6, 0.42, 0.46], [-1.6, 0.42, 0.46], [2.8, 0, 0.42], [-2.8, 0, 0.42]];
      S.forEach(([az, el, h], i) => {
        const p = new Vector3(...headPt(az, el, 1.02)); const n = p.clone().normalize().add(new Vector3(0.12, 0.55, 0.05)).normalize();
        const g = cone(0.27, h, 9); g.translate(0, h / 2 - 0.05, 0);
        g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), n));
        P.add(g, i % 3 ? col : hi, [p.x, p.y, p.z]);
      });
      bang([[-0.8, 0.68, 0.5, 0.18], [-0.4, 0.74, 0.46, 0.2, -0.08], [0.02, 0.76, 0.42, 0.19, 0.1], [0.42, 0.74, 0.46, 0.2, 0.08], [0.8, 0.68, 0.5, 0.18]]);
    }
    if (long) bang([[-0.72, 0.76, 0.6, 0.23], [-0.3, 0.8, 0.52, 0.23], [0.12, 0.8, 0.5, 0.22], [0.5, 0.78, 0.56, 0.23], [0.86, 0.7, 0.64, 0.2]]);
    if (style === 3) { // búi: tóc vuốt lên, hai lọn mai, búi tròn buộc dây đỏ
      bang([[-0.62, 0.8, 0.46, 0.22, -0.12], [-0.16, 0.86, 0.4, 0.22, -0.1], [0.32, 0.84, 0.46, 0.23, 0.15], [0.74, 0.76, 0.5, 0.2, 0.1]]);
      bang([[-1.22, 0.42, 0.95, 0.09], [1.22, 0.42, 0.95, 0.09]]);
      P.add(sph(0.44, 20, 14), col, [0, 1.3, -0.12]).add(tor(0.3, 0.075), '#e85d6f', [0, 1.0, -0.08], [PI / 2 - 0.1, 0, 0]);
      P.add(tor(0.3, 0.05, PI * 1.3), hi, [0, 1.36, -0.06], [0.5, 0.3, 0]);
    }
    if (bob) bang([-0.84, -0.56, -0.28, 0, 0.28, 0.56, 0.84].map((a) => [a, 0.78, 0.62 - Math.abs(a) * 0.05, 0.17]), { blunt: true });
    if (style === 6) bang([[0.55, 0.9, 0.62, 0.24, -0.5], [0.42, 0.86, 0.7, 0.26, -0.95], [0.3, 0.78, 0.6, 0.24, -1.2], [0.7, 0.86, 0.62, 0.23, 0.3], [0.95, 0.7, 0.66, 0.2, 0.1]]);
  }
  if (long) { // suối tóc dài sau lưng + hai lọn trước ngực
    for (let i = 0; i < 9; i++) P.add(lock(1.45 + i * 0.4, 0.1, 1.9 + (i % 2) * 0.18, 0.3, { puff: 0.12, k: 1.06 }), i % 2 ? d : col);
    bang([[-1.28, 0.3, 1.75, 0.17], [1.28, 0.3, 1.75, 0.17]]);
  }
  if (bob) for (let i = 0; i < 13; i++) P.add(lock(1.02 + i * 0.354, 0.3, 1.06, 0.29, { blunt: true, puff: 0.05, k: 1.06 }), i % 2 ? shade(col, 0.93) : col);
}

function addAcc(P, acc) {
  const gold = '#f0c040';
  switch (acc) {
    case 1: [-0.46, 0.46].forEach((x) => P.add(tor(0.31, 0.035), '#33231a', [x, -0.24, 0.98], [0, x * 0.5, 0], [1.05, 1, 1]));
      P.add(cyl(0.03, 0.03, 0.26, 8), '#33231a', [0, -0.2, 1.03], [0, 0, PI / 2]); break;
    case 2: [-0.46, 0.46].forEach((x) => P.add(sph(0.34, 18, 12), '#14161c', [x, -0.25, 0.86], [0, x * 0.6, 0], [1.08, 0.9, 0.42]).add(sph(0.06, 8, 6), '#9fd4ff', [x - 0.12, -0.13, 1.01], [0, 0, 0.5], [1.6, 0.6, 0.5]));
      P.add(box(0.36, 0.06, 0.08), '#14161c', [0, -0.12, 0.99]); break;
    case 3: P.add(new SphereGeometry(1.17, 28, 12, 0, PI * 2, 0, PI * 0.42), '#e85d3a', [0, 0.06, -0.02]).add(tor(1.13, 0.05), '#b8432a', [0, 0.36, -0.02], [PI / 2, 0, 0])
      .add(cyl(0.95, 0.95, 0.07, 28), '#c4472a', [0.08, 0.36, 0.8], [0.36, 0, -0.05], [0.84, 1, 0.92]).add(sph(0.09), '#9e3520', [0, 1.23, -0.02]); break;
    case 4: P.add(lathe([[0, 1.28], [0.7, 1.24], [0.94, 1.08], [1.1, 0.5], [1.12, 0.42], [1.62, 0.12], [1.6, 0.06], [1.08, 0.36]]), '#59613c').add(tor(1.11, 0.06), '#2f3322', [0, 0.46, 0], [PI / 2, 0, 0]); break;
    case 5: P.add(tor(1.2, 0.085, PI), '#2a2e37', [0, 0, 0]);
      [-1, 1].forEach((s) => P.add(cyl(0.34, 0.34, 0.24, 22), '#e85d3a', [s * 1.12, -0.12, 0], [0, 0, PI / 2]).add(cyl(0.22, 0.22, 0.27, 18), '#ffb199', [s * 1.13, -0.12, 0], [0, 0, PI / 2])); break;
    case 6: P.add(cyl(0.74, 0.68, 0.24, 28, true), gold, [0, 1.0, 0]).add(cyl(0.68, 0.66, 0.24, 28), '#c62f3c', [0, 0.98, 0]).add(tor(0.7, 0.05), '#d49a20', [0, 0.88, 0], [PI / 2, 0, 0]);
      for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2; const x = Math.sin(a) * 0.72; const z = Math.cos(a) * 0.72; P.add(cone(0.2, 0.44, 4), gold, [x, 1.28, z], [0, a, 0], [1, 1, 0.45]).add(sph(0.075, 8, 6), i % 2 ? '#3d7be2' : '#e2483d', [x, 1.52, z]); }
      P.add(sph(0.1, 10, 8), '#e2483d', [0, 1.0, 0.75]); break;
    case 7: P.add(lathe([[0, 1.62], [0.06, 1.6], [1.72, 0.32], [1.7, 0.27], [0, 1.4]], 36), '#ead39a');
      [0.35, 0.62, 0.9].forEach((k) => P.add(tor(1.72 * k, 0.018, PI * 2, 36), '#b8954a', [0, 1.62 - 1.3 * k + 0.02, 0], [PI / 2, 0, 0])); P.add(tor(1.7, 0.035, PI * 2, 40), '#a8843c', [0, 0.3, 0], [PI / 2, 0, 0]); break;
    case 8: [-1, 1].forEach((s) => P.add(cone(0.27, 0.46, 14), '#ff5c8a', [0.5 + s * 0.27, 1.04 - s * 0.13, 0.42], [0, 0, s * PI / 2 - 0.45], [1, 1, 0.6])); P.add(sph(0.14), '#e0436f', [0.5, 1.04, 0.46]); break;
    case 9: P.add(cyl(0.86, 0.82, 0.5, 26), '#f7f5ee', [0, 0.98, -0.03]); [[0, 1.52, 0, 0.62], [-0.5, 1.42, 0.12, 0.46], [0.5, 1.42, 0.12, 0.46], [0.05, 1.42, 0.45, 0.42], [0, 1.42, -0.45, 0.45]].forEach(([x, y, z, r]) => P.add(sph(r, 18, 12), '#ffffff', [x, y, z], [0, 0, 0], [1, 0.8, 1])); break;
    case 10: [0, 1, 2, 3].forEach((i) => P.add(tor(1.07 - i * 0.05, 0.13), i % 2 ? '#2b5096' : '#1d3a6b', [0, 0.5 + i * 0.17, -0.02], [PI / 2 - 0.08, 0, 0])); P.add(cyl(0.88, 0.95, 0.1, 26), '#16305c', [0, 0.98, -0.02]); break;
    case 11: [[0.72, 0.66, 0.68, 1], [0.95, 0.32, 0.58, 0.66]].forEach(([x, y, z, k]) => { for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; P.add(sph(0.14 * k, 10, 8), '#ffd23f', [x + Math.sin(a) * 0.17 * k, y + Math.cos(a) * 0.17 * k, z - Math.sin(a) * 0.09 * k], [0, 0.6, 0], [1, 1, 0.5]); } P.add(sph(0.085 * k, 8, 6), '#e8742a', [x + 0.03, y, z + 0.06]); }); break;
    case 12: P.add(tor(1.13, 0.06, PI), '#f3eee6'); [-1, 1].forEach((s) => P.add(sph(0.26, 16, 14), '#fbf8f2', [s * 0.46, 1.62, 0], [0, 0, -s * 0.14], [0.9, 2.7, 0.55]).add(sph(0.17, 12, 12), '#ffb9c9', [s * 0.46, 1.6, 0.09], [0, 0, -s * 0.14], [0.85, 2.9, 0.5])); break;
    default:
  }
}

function star(r, inner, depth) {
  const s = new Shape();
  for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; const q = i % 2 ? inner : r; s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * q, Math.cos(a) * q); }
  return new ExtrudeGeometry(s, { depth, bevelEnabled: false });
}

/** Đạo cụ cầm tay, gốc ở lòng bàn tay, hướng lên +y */
function addProp(P, kind, p) {
  const at = (x, y, z = 0) => [p[0] + x, p[1] + y, p[2] + z];
  const flower = (x, y, z, k) => { for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; P.add(sph(0.07 * k, 8, 6), '#ffd23f', at(x + Math.sin(a) * 0.09 * k, y + Math.cos(a) * 0.09 * k, z), [0, 0, 0], [1, 1, 0.6]); } P.add(sph(0.045 * k, 6, 5), '#e8742a', at(x, y, z + 0.04)); };
  switch (kind) {
    case 1: P.add(cyl(0.09, 0.06, 0.55, 14), '#2b2f38', at(0, 0.12)).add(sph(0.18, 16, 12), '#c8ccd4', at(0, 0.48)).add(tor(0.14, 0.03), '#5d6370', at(0, 0.38), [PI / 2, 0, 0]); break;
    case 2: P.add(cyl(0.21, 0.15, 0.56, 18), '#d9a878', at(0, 0.2)).add(cyl(0.215, 0.205, 0.14, 18), '#f7ead2', at(0, 0.45)).add(cyl(0.23, 0.23, 0.05, 18), '#ffffff', at(0, 0.54)).add(cyl(0.03, 0.03, 0.42, 8), '#e85d3a', at(0.05, 0.72), [0, 0, -0.15]);
      for (let i = 0; i < 7; i++) P.add(sph(0.045, 6, 5), '#3a2418', at(Math.sin(i * 0.9) * 0.16, 0 + (i % 2) * 0.07, Math.cos(i * 0.9) * 0.16)); break;
    case 3: P.add(box(0.44, 0.64, 0.07), '#dc2f3a', at(0, 0.26)).add(cyl(0.11, 0.11, 0.1, 18), '#f2c94c', at(0, 0.24), [PI / 2, 0, 0]).add(box(0.44, 0.03, 0.08), '#f2c94c', at(0, 0.44)); break;
    case 4: for (let i = 0; i < 9; i++) P.add(box(0.17, 0.72, 0.02), i % 2 ? '#ff8a5a' : '#e85d3a', at(Math.sin((i - 4) * 0.2) * 0.4, Math.cos((i - 4) * 0.2) * 0.4, i * 0.006), [0, 0, -(i - 4) * 0.2]); P.add(sph(0.06), '#9e3520', at(0, 0, 0.05)); break;
    case 5: P.add(cyl(0.025, 0.04, 1.1, 7), '#6b4423', at(0, 0.45), [0, 0, 0.1]).add(cyl(0.02, 0.025, 0.45, 6), '#6b4423', at(0.13, 0.66), [0, 0, -0.7]).add(cyl(0.02, 0.025, 0.4, 6), '#6b4423', at(-0.2, 0.5), [0, 0, 0.8]);
      [[-0.06, 1, 0.03, 1.1], [0.28, 0.82, 0.03, 1], [-0.34, 0.64, 0.03, 1], [0.02, 0.6, 0.05, 0.85], [-0.14, 0.8, 0.05, 0.8]].forEach((f) => flower(...f)); break;
    case 6: P.add(cyl(0.025, 0.03, 0.8, 7), '#8a5a2b', at(0, 0.32)).add(star(0.42, 0.18, 0.1), '#ff3c47', at(0, 0.98, -0.05)).add(tor(0.43, 0.025), '#ffd23f', at(0, 0.98)).add(sph(0.12, 10, 8), '#ffe27a', at(0, 0.98, 0.04)); break;
    case 7: P.add(cyl(0.025, 0.03, 0.7, 7), '#8a5a2b', at(0, 0.28)).add(sph(0.3, 18, 12), '#ff8a2a', at(0, 0.86), [0, 0, 0], [1.35, 0.85, 0.7]).add(cone(0.26, 0.36, 4), '#ffb347', at(0.5, 0.86), [0, 0, PI / 2], [1, 1, 0.3]).add(sph(0.05, 8, 6), '#2b1d14', at(-0.28, 0.92, 0.16));
      [-0.08, 0.1].forEach((x) => P.add(tor(0.23, 0.02), '#ffd23f', at(x, 0.86), [0, PI / 2, 0], [0.9, 1, 1])); break;
    case 8: P.add(cyl(0.27, 0.27, 0.2, 20), '#c98a3a', at(0, 0.18)).add(tor(0.25, 0.04), '#e3a752', at(0, 0.28), [PI / 2, 0, 0]).add(star(0.14, 0.07, 0.03), '#9a5f1f', at(0, 0.3), [-PI / 2, 0, 0]); break;
    default:
  }
}

const TORSO = [[0.2, -0.86], [0.36, -0.95], [0.5, -1.08], [0.57, -1.32], [0.55, -1.75], [0.57, -2.15], [0.62, -2.42], [0, -2.44]];
const DEPTH = 0.8;
function torsoR(y) {
  for (let i = 1; i < TORSO.length; i++) if (y >= TORSO[i][1]) { const [r0, y0] = TORSO[i - 1]; const [r1, y1] = TORSO[i]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0); }
  return 0.6;
}
const torsoZ = (x, y, up = 0.02) => DEPTH * Math.sqrt(Math.max(0, torsoR(y) ** 2 - x * x)) + up;
/** Mảnh vải ốp lên ngực áo: đa giác 2D uốn theo thân */
function patch(pts, up = 0.03) {
  const g = new ShapeGeometry(new Shape(pts.map(([x, y]) => new Vector2(x, y))));
  const P = g.attributes.position;
  for (let i = 0; i < P.count; i++) P.setZ(i, torsoZ(P.getX(i), P.getY(i), up));
  g.computeVertexNormals();
  return g;
}

const PANTS = ['#3b5a8a', '#3a3f4a', null, '#4a5a7a', '#f4f1ea', null, '#2f3742', '#f4f1ea'];

function addBody(P, c, fabric, skin) {
  const o = c.outfit;
  const chef = o === 6; const gown = o === 5; const gam = o === 7; const aodai = o === 4 || gam; const suit = o === 2;
  const col = chef ? '#f7f5ef' : fabric;
  const d = shade(col, 0.78); const hi = shade(col, 1.25); const gold = '#f2c94c';
  const pants = PANTS[o] || shade(col, 0.45);
  const shoe = suit || chef ? '#1d1a18' : aodai ? '#c9a45c' : gown ? shade(fabric, 0.7) : '#f4f1ea';
  const btn = (x, y, color, r = 0.045) => P.add(sph(r, 8, 6), color, [x, y, torsoZ(x, y, 0)]);
  const band = (y, color, t = 0.05) => P.add(tor(torsoR(y) + 0.005, t, PI * 2, 32), color, [0, y, 0], [PI / 2, 0, 0], [1, DEPTH, 1.1]);
  // chân + giày
  if (!gown) [-1, 1].forEach((s) => P.add(cyl(0.27, 0.23, 1.15, 16), pants, [s * 0.29, -2.9, 0]).add(sph(0.27, 16, 12), shoe, [s * 0.31, -3.5, 0.12], [0, 0, 0], [1, 0.72, 1.45]).add(cyl(0.25, 0.27, 0.07, 18), shade(shoe === '#f4f1ea' ? col : shoe, 0.6), [s * 0.31, -3.66, 0.12], [0, 0, 0], [1.05, 1, 1.45]));
  P.add(cyl(0.21, 0.23, 0.34, 14), shade(skin, 0.86), [0, -0.92, 0]);
  if (gown) {
    P.add(lathe(TORSO.slice(0, 4)), skin, [0, 0, 0], [0, 0, 0], [1, 1, DEPTH]);
    P.add(lathe([[0.575, -1.22], [0.6, -1.4], [0.56, -1.7], [0.47, -1.95], [0.62, -2.3], [0.95, -3], [1.22, -3.62], [1.16, -3.66], [0, -3.5]], 34), col, [0, 0, 0], [0, 0, 0], [1, 1, 0.88]);
    for (let i = 0; i < 11; i++) { const a = i / 11 * PI * 2; P.add(cyl(0.03, 0.075, 1.45, 6), i % 2 ? hi : d, [Math.sin(a) * 0.86, -2.88, Math.cos(a) * 0.76], [-Math.cos(a) * 0.36, 0, Math.sin(a) * 0.4]); }
    P.add(tor(0.48, 0.055), gold, [0, -1.95, 0], [PI / 2, 0, 0], [1, 0.88, 1]);
    for (let i = -5; i <= 5; i++) P.add(sph(0.042, 8, 6), '#ffffff', [Math.sin(i * 0.2) * 0.36, -1.12 + Math.abs(i) * 0.024, Math.cos(i * 0.2) * 0.42 + 0.02]);
    P.add(sph(0.065, 10, 8), '#9fd8ff', [0, -1.2, 0.47]);
    return { col, long: false, sleeve: null, cuff: null };
  }
  P.add(lathe(TORSO), col, [0, 0, 0], [0, 0, 0], [1, 1, DEPTH]);
  if (aodai) {
    P.add(lathe([[0.6, -2.25], [0.68, -2.7], [0.8, -3.32], [0.76, -3.34], [0.55, -2.4]], 30), col, [0, 0, 0], [0, 0, 0], [1, 1, 0.78]);
    P.add(cyl(0.25, 0.27, 0.2, 18), gam ? shade(col, 0.66) : col, [0, -0.93, 0]).add(tor(0.255, 0.03), gold, [0, -0.83, 0], [PI / 2, 0, 0]);
    [[0.1, -1.07], [0.24, -1.13], [0.38, -1.22]].forEach(([x, y]) => btn(x, y, gold, 0.05));
    const spots = [[-0.28, -1.4], [0.22, -1.62], [-0.18, -1.95], [0.3, -2.1]];
    spots.forEach(([x, y]) => (gam ? P.add(tor(0.105, 0.022, PI * 2, 18), gold, [x, y, torsoZ(x, y, 0.005)], [0, x, 0]).add(sph(0.04, 8, 6), gold, [x, y, torsoZ(x, y, 0)]) : [0, 1, 2, 3, 4].forEach((i) => P.add(sph(0.045, 6, 5), hi, [x + Math.sin(i * 1.257) * 0.07, y + Math.cos(i * 1.257) * 0.07, torsoZ(x, y, -0.01)], [0, 0, 0], [1, 1, 0.5]))));
    [[-0.3, -2.75], [0.26, -3.0]].forEach(([x, y]) => P.add(tor(0.11, 0.025, PI * 2, 18), gam ? gold : hi, [x, y, 0.56 + (-2.7 - y) * 0.1], [-0.15, x, 0]));
    if (gam) P.add(tor(0.79, 0.035, PI * 2, 34), gold, [0, -3.31, 0], [PI / 2, 0, 0], [1, 0.78, 1]);
  }
  if (o === 0 || o === 3) P.add(tor(0.3, 0.055), d, [0, -0.95, 0.02], [PI / 2 - 0.12, 0, 0], [1, 0.9, 1]);
  if (o === 0) P.add(star(0.24, 0.105, 0.03), '#ffffff', [0, -1.62, torsoZ(0, -1.62, -0.01)]);
  if (o === 3) [-1.22, -1.52, -1.82, -2.12].forEach((y) => band(y, '#f7f0df', 0.055));
  if (o === 1) {
    P.add(tor(0.4, 0.15), d, [0, -1.0, -0.1], [PI / 2 + 0.25, 0, 0], [1, 0.95, 1]).add(sph(0.36, 16, 10), d, [0, -1.15, -0.42], [0, 0, 0], [1, 0.9, 0.6]);
    P.add(patch([[-0.3, -1.78], [0.3, -1.78], [0.4, -2.2], [-0.4, -2.2]], 0.05), d);
    [-0.13, 0.13].forEach((x) => P.add(cyl(0.022, 0.022, 0.32, 6), '#f4ecd8', [x, -1.32, torsoZ(x, -1.32, 0.03)]).add(sph(0.045, 8, 6), '#d4af37', [x, -1.5, torsoZ(x, -1.5, 0.03)]));
    band(-2.36, d, 0.07);
  }
  if (suit) {
    P.add(patch([[-0.24, -1.0], [0.24, -1.0], [0.02, -1.85], [-0.02, -1.85]], 0.03), '#ffffff');
    P.add(patch([[-0.07, -1.05], [0.07, -1.05], [0.1, -1.6], [0, -1.74], [-0.1, -1.6]], 0.055), '#d23440').add(sph(0.075, 8, 6), '#a8222f', [0, -1.05, torsoZ(0, -1.05, 0.03)]);
    [-1, 1].forEach((s) => P.add(patch([[s * 0.24, -0.98], [s * 0.4, -1.12], [s * 0.36, -1.4], [s * 0.03, -1.88]], 0.05), d));
    btn(0, -1.98, '#1d1a18'); btn(0, -2.2, '#1d1a18');
    P.add(box(0.16, 0.05, 0.03), '#ffffff', [0.34, -1.42, torsoZ(0.34, -1.42, 0.02)], [0, 0.5, 0]);
  }
  if (chef) {
    [-0.17, 0.17].forEach((x) => [-1.4, -1.68, -1.96].forEach((y) => btn(x, y, '#8c8676')));
    P.add(tor(0.3, 0.09), fabric, [0, -0.98, 0.02], [PI / 2 - 0.15, 0, 0]).add(cone(0.15, 0.3, 4), fabric, [0, -1.2, torsoZ(0, -1.2, 0.02)], [PI, 0, 0], [1.2, 1, 0.5]);
    P.add(patch([[-0.42, -2.05], [0.42, -2.05], [0.46, -2.4], [-0.46, -2.4]], 0.04), fabric);
  }
  return { col, long: o === 1 || suit || aodai || chef, sleeve: col, cuff: suit ? '#ffffff' : o === 1 ? d : gam ? gold : null };
}

/** Vật liệu dùng chung cho mọi nhân vật (không bao giờ bị giải phóng cùng nhân vật). */
export const MAT = {
  body: new MeshStandardMaterial({ vertexColors: true, roughness: 0.58, metalness: 0.02, side: DoubleSide }),
  fx: new MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0, emissive: 0xffffff, emissiveIntensity: 0.22 }),
  shadow: new MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false }),
};

/** Khung toạ độ hình mặt trong Avatar.face(): x 30..90, y 40..92 */
const faceUV = ([x, y]) => [(60 + x * 27 - 30) / 60, 1 - (58.75 - y * 30 - 40) / 52];

export class Character {
  /** c: cấu hình nhân vật; A: bảng màu của Avatar; faceTex: { open, shut } */
  constructor(c, A, faceTex) {
    this.c = c;
    const skin = A.SKIN[c.skin]; const hair = A.HAIR_COLORS[c.hairColor];
    this.face = faceTex;
    const root = this.root = new Group();
    const body = this.body = new Group(); body.position.y = -3.7; root.add(body);
    // thân
    const B = new Parts();
    const cloth = addBody(B, c, A.OUTFIT_COLORS[c.outfitColor], skin);
    const torso = B.mesh(MAT.body); torso.position.y = 3.7; body.add(torso);
    // tay: vai → khuỷu → bàn tay
    this.arms = [-1, 1].map((s) => {
      const up = new Group(); up.position.set(s * 0.54, 3.7 - 1.16, 0);
      const U = new Parts();
      U.add(new CapsuleGeometry(0.17, 0.4, 5, 12), cloth.sleeve || skin, [0, -0.24, 0], [0, 0, 0], cloth.sleeve ? 1.08 : 0.85);
      up.add(U.mesh(MAT.body));
      const fore = new Group(); fore.position.y = -0.52; up.add(fore);
      const F = new Parts();
      F.add(new CapsuleGeometry(0.14, 0.34, 5, 12), cloth.long ? cloth.sleeve : skin, [0, -0.18, 0], [0, 0, 0], cloth.long ? 1.12 : 1);
      if (cloth.cuff) F.add(tor(0.15, 0.05), cloth.cuff, [0, -0.38, 0], [PI / 2, 0, 0]);
      F.add(sph(0.185, 14, 10), skin, [0, -0.54, 0]);
      const propSide = c.pose === 2 || c.pose === 4 ? -1 : 1;
      if (c.prop && s === propSide) { // giữ đạo cụ thẳng đứng khi khuỷu gập ra trước
        const H = new Parts(); addProp(H, c.prop, [0, 0, 0]);
        const g = this.prop = new Group(); g.position.set(0, -0.56, 0.1); g.add(H.mesh(MAT.body)); fore.add(g);
      }
      if (c.pose === 4 && s === 1) { F.add(new CapsuleGeometry(0.062, 0.18, 4, 8), skin, [0, -0.56, 0.24], [PI / 2, 0, 0]); }
      fore.add(F.mesh(MAT.body));
      body.add(up);
      return { up, fore, s };
    });
    // đầu
    const head = this.head = new Group(); head.position.y = 3.7 - 0.86; body.add(head);
    const hg = new Group(); hg.position.y = 0.86; head.add(hg);
    const H = new Parts();
    H.add(grid((u, v) => headPt(u * PI * 2, PI / 2 - v * PI), 36, 26), skin);
    [-1, 1].forEach((s) => H.add(sph(0.19, 12, 10), skin, [s * 0.99, -0.16, 0], [0, 0, 0], [0.55, 1, 0.8]).add(sph(0.1, 8, 6), shade(skin, 0.8), [s * 1.06, -0.16, 0.05], [0, 0, 0], [0.5, 1, 0.8]));
    H.add(sph(0.05, 8, 6), shade(skin, 0.93), [0, -0.42, 0.89]);
    const hat = HATS.includes(c.acc);
    addHair(H, c, hair, hat);
    addAcc(H, c.acc);
    hg.add(H.mesh(MAT.body));
    this.faceMat = new MeshBasicMaterial({ map: faceTex.open, transparent: true, premultipliedAlpha: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const fm = new Mesh(grid((u, v) => headPt(-1.15 + u * 2.3, 0.62 - v * 1.6, 1.012), 22, 18, faceUV), this.faceMat);
    fm.renderOrder = 1;
    hg.add(fm);
    this.hg = hg;
    // bóng dưới chân + vật thể biểu cảm
    const sh = this.shadow = new Mesh(new CircleGeometry(0.95, 28), MAT.shadow); sh.rotation.x = -PI / 2; sh.position.y = -3.71; sh.scale.set(1, 0.7, 1); root.add(sh);
    this.fx = new Group(); root.add(this.fx);
  }

  _arm(i, p) {
    const { up, fore, s } = this.arms[i];
    up.rotation.set(-(p.fwd || 0), 0, s * (p.out || 0));
    fore.rotation.set(-(p.elF || 0), 0, -s * (p.elIn || 0));
    // đạo cụ luôn dựng đứng: bù lại góc gập của tay
    if (this.prop && this.prop.parent === fore) this.prop.rotation.set((p.fwd || 0) + (p.elF || 0), 0, -s * ((p.out || 0) - (p.elIn || 0)) * 0.8);
  }

  _base(i, t) {
    const c = this.c; const s = this.arms[i].s; const w = Math.sin(t * PI * 2);
    const holds = c.prop && this.prop.parent === this.arms[i].fore;
    if (c.pose === 1) return holds ? { out: 0.3, fwd: 0.55, elF: 1.25 } : { out: 0.85 + w * 0.03, elIn: 1.55 };
    if (c.pose === 3 && !holds) return { fwd: 0.75, out: 0.12, elF: 0.55, elIn: 1.35 };
    if (c.pose === 2 && s === 1) return { out: 2.35, elIn: -0.35 + Math.sin(t * PI * 8) * 0.42 };
    if (c.pose === 4 && s === 1) return { out: 0.25, fwd: 0.75 + w * 0.05, elF: 1.05 };
    if (holds) return { out: 0.32, fwd: 0.6 + w * 0.05, elF: 1.2 };
    return { out: 0.2 + w * 0.04, fwd: w * 0.06, elF: 0.18 };
  }

  /** Đặt tư thế tại thời điểm t (0..1, lặp vòng) của màn diễn `emo`. */
  pose(emo, t) {
    const { root, body, head, hg, fx } = this;
    const S = (k = 1, ph = 0) => Math.sin((t * k + ph) * PI * 2);
    root.rotation.set(0, 0, 0); root.position.set(0, 0, 0);
    body.scale.set(1, 1, 1); body.rotation.set(0, 0, 0); body.position.set(0, -3.7, 0);
    head.rotation.set(0, 0, 0); hg.scale.set(1, 1, 1);
    let L = this._base(0, t); let R = this._base(1, t);
    let shut = false; let h = 0;
    switch (emo) {
      case 'happy': { // nhún nhảy giơ tay, rồi bật lên xoay trọn một vòng
        const hop = t < 0.5 ? Math.abs(Math.sin(t * 4 * PI)) * 0.34 : Math.sin((t - 0.5) * 2 * PI) * 0.62;
        h = hop;
        const sq = hop < 0.09 ? (0.09 - hop) * 1.5 : -0.05;
        body.scale.set(1 + sq * 0.7, 1 - sq, 1 + sq * 0.7);
        const u = Math.max(0, (t - 0.5) * 2); const e = u * u * (3 - 2 * u);
        root.rotation.y = e * PI * 2 + S(1) * 0.22 * (1 - u);
        head.rotation.set(-0.12, 0, t < 0.5 ? S(2) * 0.16 : 0);
        L = { out: 2.55 + S(2) * 0.25, elIn: 0.25 }; R = { out: 2.55 - S(2) * 0.25, elIn: 0.25 };
        break;
      }
      case 'sad':
        head.rotation.set(0.3 + S() * 0.05, S(1, 0.25) * 0.14, -0.1);
        body.rotation.x = 0.07; body.scale.set(1.02, 0.965 + S(1) * 0.012, 1.02);
        L = { out: 0.02, fwd: 0.22, elF: 0.25 }; R = { out: 0.02, fwd: 0.22, elF: 0.25 };
        break;
      case 'smug':
        root.rotation.y = -0.3 + S() * 0.12;
        head.rotation.set(-0.2, 0.28 + S(1, 0.1) * 0.1, 0.16 + S(2) * 0.035);
        L = R = { fwd: 0.75, out: 0.12, elF: 0.55, elIn: 1.35 };
        body.position.y += Math.abs(S(1)) * 0.05;
        break;
      case 'nervous': {
        const j = S(4) * 0.05; root.position.x = j;
        head.rotation.set(0.08, S(1) * 0.3, S(4, 0.2) * 0.045);
        L = { fwd: 1.25, out: 0.12, elF: 1.45, elIn: 0.12 + S(4) * 0.08 }; R = { fwd: 1.25, out: 0.12, elF: 1.45, elIn: 0.12 - S(4) * 0.08 };
        body.scale.set(0.98, 0.98, 0.98);
        break;
      }
      case 'thinking':
        root.rotation.y = 0.16;
        head.rotation.set(-0.1 + S(1) * 0.05, -0.2 + S(1, 0.2) * 0.12, -0.17 + S(1) * 0.05);
        L = { fwd: 0.7, out: 0.1, elF: 0.6, elIn: 1.3 }; R = { fwd: 1.05, out: 0.02, elF: 1.5, elIn: 0.42 + S(2) * 0.06 };
        shut = t > 0.62 && t < 0.67;
        break;
      default: // đứng chơi: thở, ngó nghiêng, chớp mắt
        root.rotation.y = S(1) * 0.24;
        head.rotation.set(S(2) * 0.035, S(1, -0.06) * 0.26, S(1, 0.2) * 0.07);
        body.scale.set(1 + S(2) * 0.008, 1 + S(2) * 0.016, 1 + S(2) * 0.012);
        shut = (t > 0.3 && t < 0.345) || (t > 0.8 && t < 0.845);
    }
    root.position.y = h;
    this.shadow.position.y = -3.71 - h; this.shadow.scale.setScalar(1 - h * 0.45); this.shadow.scale.y *= 0.7;
    this._arm(0, L); this._arm(1, R);
    this.faceMat.map = shut ? this.face.shut : this.face.open;
    // vật thể biểu cảm không xoay theo người
    if (this.fxKind !== emo) { this._clearFx(); this.fxKind = emo; EMO_FX[emo] && EMO_FX[emo].make(fx); }
    fx.rotation.y = -root.rotation.y; fx.position.set(-root.position.x, -h, 0);
    if (EMO_FX[emo]) EMO_FX[emo].at(fx.children, t);
  }

  _clearFx() { for (const m of [...this.fx.children]) { this.fx.remove(m); m.geometry.dispose(); } }

  dispose() {
    this.root.traverse((m) => { if (m.geometry) m.geometry.dispose(); });
    this.faceMat.dispose();
  }
}

// ---------- Vật thể 3D quanh nhân vật theo cảm xúc ----------
const one = (geo, color) => new Parts().add(geo, color).mesh(MAT.fx);
const drop = (r) => lathe([[0, -r], [r * 0.7, -r * 0.7], [r, 0], [r * 0.6, r * 0.9], [0, r * 2]], 12);
const EMO_FX = {
  happy: { // sao vàng bay vòng quanh đầu
    make(g) { for (let i = 0; i < 6; i++) g.add(one(star(0.24, 0.11, 0.09), i % 2 ? '#ff8fb0' : '#ffd23f')); },
    at(m, t) { m.forEach((o, i) => { const a = (t + i / 6) * PI * 2; o.position.set(Math.sin(a) * 1.5, 0.72 + Math.sin(a * 2 + i) * 0.28, Math.cos(a) * 1.4); o.rotation.set(0, a * 2, t * PI * 4 + i); o.scale.setScalar(0.8 + 0.3 * Math.sin((t * 2 + i / 3) * PI * 2)); }); },
  },
  sad: { // đám mây mưa trên đầu + nước mắt
    make(g) {
      const C = new Parts(); [[0, 0, 0, 0.36], [-0.4, -0.06, 0, 0.27], [0.4, -0.06, 0, 0.28], [0.14, 0.14, 0, 0.27], [-0.18, 0.1, 0.1, 0.26]].forEach(([x, y, z, r]) => C.add(sph(r, 14, 10), '#8e9ab0', [x, y, z]));
      g.add(C.mesh(MAT.fx)); for (let i = 0; i < 7; i++) g.add(one(drop(i < 5 ? 0.055 : 0.075), i < 5 ? '#7cc4ff' : '#9fdcff'));
    },
    at(m, t) {
      m[0].position.set(Math.sin(t * PI * 2) * 0.12, 1.5, 0.35);
      for (let i = 1; i < 6; i++) { const u = (t * 2 + i * 0.23) % 1; m[i].position.set((i - 3) * 0.26, 1.25 - u * 0.8, 0.75); m[i].scale.setScalar(u > 0.85 ? (1 - u) / 0.15 : 1); }
      for (let i = 6; i < 8; i++) { const u = (t + (i - 6) * 0.5) % 1; m[i].position.set((i === 6 ? -1 : 1) * (0.5 + u * 0.1), -0.55 - u * 0.75, 0.95); m[i].scale.setScalar(Math.min(1, u * 5) * (u > 0.85 ? (1 - u) / 0.15 : 1)); }
    },
  },
  smug: { // tia lấp lánh + vòng hào quang nhỏ
    make(g) { for (let i = 0; i < 4; i++) { const s = new Shape(); for (let k = 0; k < 8; k++) { const a = k / 8 * PI * 2; const r = k % 2 ? 0.07 : 0.32; s[k ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); } g.add(one(new ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }), '#fff0a0')); } },
    at(m, t) { [[1.25, 0.75], [-1.3, 0.3], [0.95, -0.55], [-0.9, 1.15]].forEach(([x, y], i) => { const u = (t * 2 + i * 0.27) % 1; m[i].position.set(x, y, 0.7); m[i].rotation.z = u * 1.5; m[i].scale.setScalar(Math.max(0.001, Math.sin(u * PI))); }); },
  },
  nervous: { // mồ hôi bắn ra
    make(g) { for (let i = 0; i < 6; i++) g.add(one(drop(0.085), '#8fd8ff')); },
    at(m, t) { m.forEach((o, i) => { const s = i % 2 ? 1 : -1; const u = (t + i / 6) % 1; const a = 0.35 + (i >> 1) * 0.4; o.position.set(s * (0.9 + Math.cos(a) * u * 0.75), 0.45 + Math.sin(a) * u * 0.75 - u * u * 0.35, 0.6); o.rotation.z = -s * (1.1 - a * 0.5); o.scale.setScalar(Math.max(0.001, Math.sin(u * PI)) * 1.1); }); },
  },
  thinking: { // ba chấm nảy lần lượt trên đầu
    make(g) { ['#ffd23f', '#ffe58a', '#ffd23f'].forEach((c) => g.add(one(sph(0.13, 14, 10), c))); },
    at(m, t) { m.forEach((o, i) => { const u = (t * 3 - i * 0.14 + 1) % 1; o.position.set(0.75 + i * 0.32, 1.12 + (u < 0.4 ? Math.sin(u / 0.4 * PI) * 0.26 : 0), 0.5); }); },
  },
};
