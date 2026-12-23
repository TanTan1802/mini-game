// Đọc lưới người public/models/human.bin (rút từ MakeHuman, CC0 — xem scripts/build-human.js)
const T = { Int8Array, Uint16Array, Int16Array, Uint8Array, Float32Array };

export function parseHuman(ab) {
  const dv = new DataView(ab); const n = dv.getUint32(0, true);
  const h = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, n)));
  const base = 4 + n;
  const get = (k) => { const [t, o, len] = h.buf[k]; return new T[t](ab, base + o, len); };
  const bone = Object.fromEntries(h.bones.map((b, i) => [b[0], i]));
  const quads = {}; for (const p in h.parts) quads[p] = get('q_' + p);
  const figs = {};
  for (const g in h.figs) {
    const f = h.figs[g];
    const pos = Float32Array.from(get(g + '_p'), (v) => v / h.scale);
    const morphs = {};
    for (const m of f.morphs) morphs[m] = { i: get(`${g}_${m}_i`), d: Float32Array.from(get(`${g}_${m}_d`), (v) => v / h.mscale) };
    // kiểu mặt: cộng phần chênh lệch vào các đỉnh thuộc đầu
    const face = (k) => { const F = (f.faces || [])[k - 1]; if (!F) return figs[g]; const p = pos.slice(); const hv = get(g + '_hv'); const d = get(`${g}_face${k - 1}`); hv.forEach((v, i) => { for (let a = 0; a < 3; a++) p[v * 3 + a] += d[i * 3 + a] * F.s; }); return { ...figs[g], pos: p, eyes: F.eyes }; };
    figs[g] = { face, nface: (f.faces || []).length + 1, pos, joints: f.joints, eyes: f.eyes, morphs };
  }
  return { n: h.n, bones: h.bones, bone, parts: h.parts, quads, skinI: get('skinI'), skinW: get('skinW'), lashUV: get('lashUV'), figs };
}
