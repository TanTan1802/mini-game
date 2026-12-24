// Gộp chất liệu: mọi phần của nhân vật dùng chung vài chương trình đổ màu (tĩnh, có xương, khuôn mặt).
// Đo trên Safari chạy chip Apple: vẽ một khung chỉ vài ms, nhưng biên dịch một loạt chất liệu mới làm nghẽn bộ xử lý đồ hoạ tới vài giây,
// lúc đó mọi canvas trên trang đều hỏng hình. Vì vậy khác nhau chỗ nào thì đưa vào tham số (uniform, ảnh trắng, màu trắng), không tạo biến thể mới.
import { DataTexture, BufferAttribute, SRGBColorSpace, DoubleSide, FrontSide, BackSide, Mesh, PlaneGeometry, ShaderMaterial, Vector2, CustomBlending, ZeroFactor, OneMinusSrcAlphaFactor } from 'three';

export const WHITE = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); WHITE.colorSpace = SRGBColorSpace; WHITE.needsUpdate = true;

/** kind.x: bóng tóc (vệt sáng chạy ngang các sợi theo hướng `sdir`); kind.y: da (ánh sáng thấm nên ranh giới sáng–tối ngả hồng và mềm) */
function hook(m) {
  m.onBeforeCompile = (s) => {
    s.uniforms.uKind = { value: m.userData.kind };
    s.vertexShader = 'attribute vec3 sdir; varying vec3 vSd;\n' + s.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvSd = normalMatrix * sdir;');
    s.fragmentShader = 'varying vec3 vSd; uniform vec2 uKind;\n' + s.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif (!(dot(vNormal, vNormal) > 1e-8)) normal = vec3(0.0, 0.0, 1.0);') // mặt lưới bẹp (mi mắt khép) không có hướng: chip Apple cho ra điểm đen
      .replace('#include <opaque_fragment>', 'if (!(outgoingLight.r >= 0.0 && outgoingLight.g >= 0.0 && outgoingLight.b >= 0.0)) outgoingLight = diffuseColor.rgb * 0.7;\n#include <opaque_fragment>')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    if (uKind.x > 0.0) { vec3 sd = vSd / max(length(vSd), 1e-4); vec3 kl = directionalLights[0].direction; vec3 kh = normalize(kl + geometryViewDir); float ns = (diffuseColor.g - vColor.g * 0.8) * 0.5;
      vec3 kt = normalize(sd + normal * (0.1 + ns) + 1e-4); float th = dot(kt, kh); float a = sqrt(max(0.0, 1.0 - th * th)); float f = clamp(dot(normal, kl) * 0.8 + 0.25, 0.0, 1.0);
      vec3 k2 = normalize(sd - normal * (0.16 - ns) + 1e-4); float t2 = dot(k2, kh); float b = sqrt(max(0.0, 1.0 - t2 * t2));
      float up = (normal.y - 0.42) / 0.3; f *= 0.22 + 0.95 * exp(-up * up); // vệt bóng là một vòng quanh đỉnh đầu; mái và tóc buông thẳng đứng thì tối hơn
      reflectedLight.directSpecular += uKind.x * f * (vec3(0.13, 0.12, 0.108) * pow(max(a, 1e-3), 90.0) + (diffuseColor.rgb * 1.3 + 0.03) * pow(max(b, 1e-3), 22.0) * 0.55); }
    if (uKind.y > 0.0) { float nl = dot(normal, directionalLights[0].direction); float w = clamp((nl + 0.45) / 1.45, 0.0, 1.0) - clamp(nl, 0.0, 1.0);
      reflectedLight.directDiffuse += uKind.y * diffuseColor.rgb * vec3(1.0, 0.42, 0.3) * w * 0.42;
      float fr = pow(max(1.0 - clamp(dot(normal, geometryViewDir), 0.0, 1.0), 1e-3), 3.0); reflectedLight.directDiffuse += uKind.y * diffuseColor.rgb * vec3(1.0, 0.72, 0.6) * fr * 0.22; }
    #endif`);
  };
}
export const silky = (m) => { m.userData.kind = new Vector2(1, 0); return m; };
export const fleshy = (m) => { m.userData.kind = new Vector2(0, 1); return m; };

/** Đưa mọi lưới dưới `root` về cùng bộ chất liệu */
export function unify(root) {
  root.traverse((o) => {
    if (!o.isMesh) return; const g = o.geometry; const face = !!g.morphAttributes.position; let std = false;
    for (const m of [].concat(o.material)) {
      if (!m.isMeshStandardMaterial) continue; std = true; if (m.userData.uni) continue; m.userData.uni = true;
      m.userData.kind = m.userData.kind || new Vector2(0, 0); if (!m.map) m.map = WHITE; m.vertexColors = true; hook(m);
      m.shadowSide = m.side === FrontSide ? BackSide : DoubleSide; m.side = face ? FrontSide : DoubleSide;
    }
    if (std && !g.attributes.color) g.setAttribute('color', new BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3));
  });
}

/** Tấm xoá mờ mép dưới và hai bên khung hình, vẽ sau cùng */
export function fadeQuad() {
  const q = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: { k: { value: new Vector2() } }, vertexShader: 'varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: 'varying vec2 u; uniform vec2 k; float e(float d, float w) { return w > 0.0 ? clamp(d / w, 0.0, 1.0) : 1.0; } void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0 - e(u.y, k.x) * e(u.x, k.y) * e(1.0 - u.x, k.y)); }', transparent: true, depthTest: false, depthWrite: false, blending: CustomBlending, blendSrc: ZeroFactor, blendDst: OneMinusSrcAlphaFactor }));
  q.frustumCulled = false; q.renderOrder = 1e4; q.visible = false; return q;
}

/** Xếp các ô chữ nhật thành từng hàng trong bề ngang W; ghi x, y vào từng ô, trả về kích thước cần */
export function pack(list, W = 1024) {
  let x = 0; let y = 0; let row = 0; let w = 0;
  for (const r of list) { if (x && x + r.fw > W) { x = 0; y += row; row = 0; } r.x = x; r.y = y; x += r.fw; row = Math.max(row, r.fh); w = Math.max(w, x); }
  return { w, h: y + row };
}

/** Chép một ô từ dữ liệu WebGL (gốc ở đáy, màu đã nhân độ trong) sang ImageData; trả về số điểm đặc và độ sáng trung bình để kiểm khung hỏng */
export function lift(src, W, x, y, w, h, out) {
  let n = 0; let lum = 0;
  for (let j = 0; j < h; j++) {
    let s = (y + h - 1 - j) * W + x; let d = j * w;
    for (let i = 0; i < w; i++, s++, d++) {
      const v = src[s]; const a = v >>> 24;
      if (a === 255) { out[d] = v; n++; lum += (v >>> 8) & 255; } else if (a === 0) out[d] = 0; else {
        const k = 255 / a; out[d] = (a << 24 | Math.min(255, (v >>> 16 & 255) * k) << 16 | Math.min(255, (v >>> 8 & 255) * k) << 8 | Math.min(255, (v & 255) * k)) >>> 0;
      }
    }
  }
  return { n, lum: n ? lum / n : 0 };
}
