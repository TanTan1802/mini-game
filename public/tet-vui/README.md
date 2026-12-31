# Xì dách Tết

Bàn xì dách ngày Tết cho nhóm bạn, **tối đa 10 người**, chơi ngay trên điện thoại hoặc máy tính, không cần cài đặt hay đăng ký. Chỉ tính điểm cho vui, không dùng tiền.

- **Nặn bài**: kéo lá úp để hé từ từ.
- Mọi người rút bài **cùng lúc**, không phải chờ lượt. Nhà cái xoay vòng, xét từng người hoặc lật hết.
- **Chọc nhau**: gửi câu nói, ném dép tổ ong, pháo, bánh chưng.
- Chủ phòng **Chốt sổ** lúc nào cũng được, người nhất chọn **hình phạt** cho người chót.
- Thiếu người thì thêm máy. Ai vào muộn thì ngồi vào từ ván sau.
- Trò giải lao: **Đại chiến lì xì**, cả nhóm chạy chung một sân, húc nhau rớt lì xì và né cô Bảy trong 80 giây.

Luật tính điểm giống [Xì Dách của Vui Cuối Tuần](../../docs/luat-choi/xi-dach.md), trừ mức cược (5, 10, 20, 50) và việc rút bài cùng lúc.

## Cách chơi

1. Một người bấm **Mở phòng mời bạn bè**, rồi gửi link hoặc mã QR cho mọi người.
2. Những người còn lại mở link, nhập tên và bấm **Vào phòng**.
3. Chủ phòng bấm **Chia bài** và giữ app mở, vì phòng chạy trên máy của chủ phòng.

## Chơi ngay

**https://tantan1802.github.io/mini-game/tet-vui/**

Thư mục này nằm trong `public/`, nên mỗi lần đẩy lên `main` thì trang tự cập nhật cùng bộ game Vui Cuối Tuần.

## Chạy trên máy

```
python3 -m http.server 8000 -d public/tet-vui
```

Mở `http://localhost:8000`.

## Sửa nội dung

Lời thoại và hình phạt nằm trong `js/data.js`. Luật xì dách ở `js/xi.js`, bàn bài ở `js/table.js`, luật Đại chiến lì xì ở `js/sim.js`, phòng chơi ở `js/game.js`, vẽ sân và điều khiển ở `js/arena.js`, kết nối ở `js/net.js`, các màn hình khác ở `js/ui.js`, hình vẽ ở `js/art.js`, âm thanh ở `js/sound.js`.

## Kết nối và riêng tư

Các máy nối trực tiếp với nhau bằng WebRTC. Máy chủ công cộng miễn phí của [PeerJS](https://peerjs.com) chỉ giúp các máy tìm thấy nhau, nên app cần dịch vụ này hoạt động. Vì nối trực tiếp, chủ phòng và khách có thể biết địa chỉ IP của nhau. App không có máy chủ riêng và không lưu dữ liệu người chơi. Một số mạng công ty hoặc Wi-Fi công cộng có thể chặn kết nối, khi đó hãy thử 4G.

Thư viện kèm theo: PeerJS 1.5.5 và qrcode-generator, đều dùng giấy phép MIT.
