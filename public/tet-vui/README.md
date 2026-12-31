# Tết Vui 2027

Phòng chơi Tết Đinh Mùi cho nhóm bạn, **tối đa 10 người**, chơi ngay trên điện thoại hoặc máy tính, không cần cài đặt hay đăng ký.

- **Bầu cua**: cả phòng đặt hạt dưa, chủ phòng lắc. Hạt dưa chỉ là điểm chơi cho vui, không quy đổi thành tiền.
- **Đố vui Tết**: 8 câu mỗi lượt, trả lời đúng và nhanh thì được nhiều điểm.
- **Hái lộc**: mỗi người một bao lì xì, có lời chúc, hạt dưa và một thử thách.
- Gửi lời chúc và bắn pháo hoa trên màn hình của cả phòng.

## Cách chơi

1. Một người bấm **Mở phòng mời bạn bè**, rồi gửi link hoặc mã QR cho mọi người.
2. Những người còn lại mở link, nhập tên và bấm **Vào phòng**.
3. Chủ phòng chọn trò và giữ app mở, vì phòng chạy trên máy của chủ phòng.

## Chơi ngay

**https://tantan1802.github.io/mini-game/tet-vui/**

Thư mục này nằm trong `public/`, nên mỗi lần đẩy lên `main` thì trang tự cập nhật cùng bộ game Vui Cuối Tuần.

## Chạy trên máy

```
python3 -m http.server 8000 -d public/tet-vui
```

Mở `http://localhost:8000`.

## Sửa nội dung

Câu đố, lời chúc và thử thách nằm trong `js/data.js`. Luật chơi ở `js/game.js`, kết nối ở `js/net.js`, giao diện ở `js/ui.js`, hình vẽ ở `js/art.js`.

## Kết nối và riêng tư

Các máy nối trực tiếp với nhau bằng WebRTC. Máy chủ công cộng miễn phí của [PeerJS](https://peerjs.com) chỉ giúp các máy tìm thấy nhau, nên app cần dịch vụ này hoạt động. Vì nối trực tiếp, chủ phòng và khách có thể biết địa chỉ IP của nhau. App không có máy chủ riêng và không lưu dữ liệu người chơi. Một số mạng công ty hoặc Wi-Fi công cộng có thể chặn kết nối, khi đó hãy thử 4G.

Thư viện kèm theo: PeerJS 1.5.5 và qrcode-generator, đều dùng giấy phép MIT.
