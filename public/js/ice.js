// Cấu hình kết nối WebRTC (ICE) cho chế độ chơi online P2P + chẩn đoán mạng.
//  - STUN: giúp hai máy ở hai mạng khác nhau tìm thấy nhau (miễn phí, đủ cho đa số Wi-Fi gia đình).
//  - TURN (máy chủ chuyển tiếp): cần khi mạng "khó" (NAT đối xứng — hay gặp ở 4G, mạng công ty).
//    Có 3 nguồn: gắn sẵn lúc build (biến môi trường VCT_TURN), người dùng tự nhập (lưu trên máy),
//    hoặc đi kèm link mời của chủ phòng (chỉ dùng cho phiên đó, không lưu).
// Chạy được cả trong Node (để test) lẫn trình duyệt (window.ICE).
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ICE = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const STUN = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun.cloudflare.com:3478' },
    { urls: 'stun:global.stun.twilio.com:3478' },
  ];
  const BUILD_TURN = /* BUILD_TURN */ null;
  const KEY = 'vct-turn';

  const store = {
    get(s, k) { try { return s && s.getItem(k); } catch (e) { return null; } },
    set(s, k, v) { try { if (!s) return; if (v == null) s.removeItem(k); else s.setItem(k, v); } catch (e) { /* bỏ qua */ } },
  };
  const ls = () => (typeof localStorage !== 'undefined' ? localStorage : null);
  const ss = () => (typeof sessionStorage !== 'undefined' ? sessionStorage : null);

  /** Kiểm tra + chuẩn hoá một cấu hình TURN: { urls, username, credential } hoặc null nếu sai. */
  function clean(t) {
    if (!t || typeof t !== 'object') return null;
    const list = (Array.isArray(t.urls) ? t.urls : String(t.urls || '').split(/[\s,]+/))
      .map((u) => String(u).trim()).filter((u) => /^turns?:[^\s]{3,200}$/i.test(u)).slice(0, 4);
    if (!list.length) return null;
    const username = String(t.username || '').slice(0, 200);
    const credential = String(t.credential || '').slice(0, 200);
    if (!username || !credential) return null;
    return { urls: list.length === 1 ? list[0] : list, username, credential };
  }

  const b64e = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const b64d = (s) => decodeURIComponent(escape(atob(String(s).replace(/-/g, '+').replace(/_/g, '/'))));
  const encode = (t) => b64e(JSON.stringify([t.urls, t.username, t.credential]));
  function decode(s) {
    try { const [urls, username, credential] = JSON.parse(b64d(s)); return clean({ urls, username, credential }); } catch (e) { return null; }
  }

  function saved() { try { return clean(JSON.parse(store.get(ls(), KEY))); } catch (e) { return null; } }
  function session() { try { return clean(JSON.parse(store.get(ss(), KEY))); } catch (e) { return null; } }
  function save(t) { const c = clean(t); store.set(ls(), KEY, c ? JSON.stringify(c) : null); return c; }
  function useForSession(t) { const c = clean(t); store.set(ss(), KEY, c ? JSON.stringify(c) : null); return c; }

  /** Các máy chủ TURN đang dùng (không trùng lặp). */
  function turns() {
    const out = [];
    [saved(), session(), clean(BUILD_TURN)].forEach((t) => { if (t && !out.some((x) => JSON.stringify(x) === JSON.stringify(t))) out.push(t); });
    return out;
  }
  const servers = () => [...STUN, ...turns()];
  /** TURN người dùng tự thêm (để gửi kèm link mời); TURN gắn sẵn lúc build thì ai cũng có rồi. */
  const shareable = () => saved() || session();

  /** Tách một dòng "candidate:…" thành { type, protocol, address, port, relPort }. */
  function parse(line) {
    const p = String(line || '').replace(/^a=/, '').split(/\s+/);
    const at = (k) => { const i = p.indexOf(k); return i >= 0 ? p[i + 1] : undefined; };
    return { protocol: (p[2] || '').toLowerCase(), address: p[4], port: Number(p[5]), type: at('typ'), relPort: at('rport') !== undefined ? Number(at('rport')) : null };
  }

  /**
   * Đánh giá mạng từ các candidate thu được khi hỏi nhiều máy chủ STUN:
   *  - relay:     TURN hoạt động → chơi được với mọi mạng
   *  - open:      có địa chỉ công khai, cổng giữ nguyên → nối thẳng được với hầu hết mạng
   *  - symmetric: mỗi máy chủ STUN thấy một cổng khác nhau (NAT đối xứng) → khó nối thẳng
   *  - blocked:   không hỏi được STUN nào (mạng chặn UDP / không có Internet)
   */
  function classify(cands) {
    const c = cands.filter((x) => x && x.type);
    const relay = c.some((x) => x.type === 'relay');
    const srflx = c.filter((x) => x.type === 'srflx' && x.protocol !== 'tcp');
    const byBase = {};
    srflx.forEach((x) => { const k = String(x.relPort); (byBase[k] = byBase[k] || new Set()).add(x.address + ':' + x.port); });
    const symmetric = Object.values(byBase).some((s) => s.size > 1);
    const level = relay ? 'relay' : !srflx.length ? 'blocked' : symmetric ? 'symmetric' : 'open';
    return { level, relay, srflx: srflx.length, symmetric, publicIp: srflx.length ? srflx[0].address : null };
  }

  const ADVICE = {
    relay: { icon: '🟢', title: 'Rất tốt — có máy chủ chuyển tiếp', text: 'Chơi được với người ở bất kỳ mạng nào (Wi-Fi, 4G, mạng công ty).' },
    open: { icon: '🟢', title: 'Tốt — mạng này nối thẳng được', text: 'Chơi được với người ở nhà khác, kể cả đa số mạng 4G. Nếu người kia vẫn không vào được, có thể mạng bên họ khó — nhờ họ bấm "Kiểm tra kết nối" trên máy họ.' },
    symmetric: { icon: '🟡', title: 'Mạng này khó nối thẳng', text: 'Mạng của bạn đổi cổng liên tục (hay gặp ở 4G, mạng công ty). Chung Wi-Fi vẫn chơi bình thường; với người ở mạng khác thì có thể không vào được — khi đó hãy đổi sang Wi-Fi, hoặc thêm máy chủ chuyển tiếp ở dưới.' },
    blocked: { icon: '🔴', title: 'Không ra được Internet theo cách game cần', text: 'Mạng đang chặn kết nối trực tiếp (UDP). Thử đổi mạng (Wi-Fi ↔ 4G), hoặc thêm máy chủ chuyển tiếp ở dưới. Chơi với máy vẫn được, không cần mạng.' },
  };

  return { STUN, clean, encode, decode, saved, session, save, useForSession, turns, servers, shareable, parse, classify, ADVICE };
});
