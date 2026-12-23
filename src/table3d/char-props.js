// Phụ kiện, đạo cụ cầm tay và vật thể biểu cảm của nhân vật 3D (dựng từ khối cơ bản).
import {
  Mesh, MeshStandardMaterial, BufferGeometry, Float32BufferAttribute, Color, Matrix4, Euler, Quaternion, Vector3,
  SphereGeometry, CylinderGeometry, ConeGeometry, TorusGeometry, LatheGeometry, BoxGeometry, ExtrudeGeometry, Shape, Vector2, DoubleSide,
} from 'three';

const PI = Math.PI;
export const sph = (r, a = 16, b = 12) => new SphereGeometry(r, a, b);
export const cyl = (r1, r2, h, n = 18, open = false) => new CylinderGeometry(r1, r2, h, n, 1, open);
export const cone = (r, h, n = 12) => new ConeGeometry(r, h, n);
export const tor = (r, t, arc = PI * 2, n = 28) => new TorusGeometry(r, t, 8, n, arc);
export const box = (x, y, z) => new BoxGeometry(x, y, z);
export const lathe = (pts, n = 26) => new LatheGeometry(pts.map(([r, y]) => new Vector2(r, y)), n);

/** Vật liệu dùng chung cho mọi nhân vật (không bao giờ bị giải phóng cùng nhân vật). */
export const MAT = {
  prop: new MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.02, side: DoubleSide }),
  fx: new MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0, emissive: 0xffffff, emissiveIntensity: 0.22 }),
};

/** Gom các khối vào từng xương rồi gộp thành một lưới duy nhất. */
export class Parts {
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

/** Mũ, tai nghe, vương miện… trong hệ đơn vị đầu = 1 (nhóm chứa sẽ co giãn theo sọ thật) */
export function addAcc(P, acc) {
  const gold = '#f0c040';
  switch (acc) {
    case 3: P.add(new SphereGeometry(1.17, 28, 12, 0, PI * 2, 0, PI * 0.42), '#e85d3a', [0, 0.06, -0.02]).add(tor(1.13, 0.05), '#b8432a', [0, 0.36, -0.02], [PI / 2, 0, 0])
      .add(cyl(0.95, 0.95, 0.07, 28), '#c4472a', [0, 0.33, 0.95], [0.3, 0, 0], [0.92, 1, 1.05]).add(sph(0.09), '#9e3520', [0, 1.23, -0.02]); break;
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
export function addProp(P, kind, p) {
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

// ---------- Vật thể 3D quanh nhân vật theo cảm xúc ----------
const one = (geo, color) => new Parts().add(geo, color).mesh(MAT.fx);
const drop = (r) => lathe([[0, -r], [r * 0.7, -r * 0.7], [r, 0], [r * 0.6, r * 0.9], [0, r * 2]], 12);
export const EMO_FX = {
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
