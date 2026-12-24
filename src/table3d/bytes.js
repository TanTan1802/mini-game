// Ảnh hoạ tiết cho WebGL đi bằng dữ liệu thô, không nhờ trình duyệt chép canvas 2D sang.
// Safari trên chip Apple giữ canvas 2D ở bộ xử lý đồ hoạ; lúc thiếu tài nguyên thì ảnh chép sang thành đen kịt
// (đã bắt được trên Safari thật: mặt, tóc, áo đen; phần chỉ tô màu trơn vẫn đúng). Vẽ bằng bộ nhớ thường rồi đọc từng điểm thì không dính.
import { DataTexture, LinearFilter, LinearMipmapLinearFilter } from 'three';

/** Mở canvas 2D nằm trong bộ nhớ thường */
export const pen = (cv) => cv.getContext('2d', { willReadFrequently: true });

/** Đổ nội dung canvas vào texture (dùng lại được khi vẽ lại hoặc đổi kích thước) */
export function fill(t, cv) {
  const { width, height } = cv; const old = t.image;
  if (old && old.data && (old.width !== width || old.height !== height)) t.dispose(); // vùng nhớ trên chip cấp theo kích thước cũ
  const d = pen(cv).getImageData(0, 0, width, height).data;
  t.image = { data: new Uint8Array(d.buffer, d.byteOffset, d.byteLength), width, height }; t.needsUpdate = true;
  return t;
}

/** Canvas → texture, cùng cách lọc và chiều ảnh như CanvasTexture. keep = false: trả lại bộ nhớ của canvas ngay */
export function byteTexture(cv, keep = false) {
  const t = new DataTexture(null, 1, 1); t.flipY = true; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true;
  fill(t, cv); if (!keep) cv.width = cv.height = 0; return t;
}
