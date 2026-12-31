# 🎲 Vui Cuối Tuần

Bộ game chơi cùng bạn bè **trong cùng mạng Wi-Fi / LAN**: một máy chạy server, mọi người mở trình duyệt trên điện thoại hoặc máy tính là vào chơi được, không cần cài app.

| Game | Số người | Luật chi tiết |
|---|---|---|
| 🃏 **Tiến Lên Miền Nam** | 2–4 | [docs/luat-choi/tien-len.md](docs/luat-choi/tien-len.md) |
| 🎴 **Sâm Lốc** | 2–5 | [docs/luat-choi/sam-loc.md](docs/luat-choi/sam-loc.md) |
| 🀄 **Phỏm (Tá Lả)** | 2–4 | [docs/luat-choi/phom.md](docs/luat-choi/phom.md) |
| ♠️ **Poker Texas Hold'em** | 2–8 | [docs/luat-choi/poker.md](docs/luat-choi/poker.md) |
| 🐴 **Cá Ngựa** | 2–4 | [docs/luat-choi/ca-ngua.md](docs/luat-choi/ca-ngua.md) |
| 🏠 **Cờ Tỷ Phú** | 2–6 | [docs/luat-choi/co-ty-phu.md](docs/luat-choi/co-ty-phu.md) |
| 🦀 **Bầu Cua Tôm Cá** | 2–6 | [docs/luat-choi/bau-cua.md](docs/luat-choi/bau-cua.md) |
| 🂡 **Xì Dách** | 2–6 | [docs/luat-choi/xi-dach.md](docs/luat-choi/xi-dach.md) |
| 🪨 **Ô Ăn Quan** | 2 | [docs/luat-choi/o-an-quan.md](docs/luat-choi/o-an-quan.md) |
| 🎱 **Lô Tô** | 2–10 | [docs/luat-choi/lo-to.md](docs/luat-choi/lo-to.md) |

Luật chơi cũng xem được ngay trong game qua nút **📖 Luật**.

## ▶️ Chơi ngay: **https://tantan1802.github.io/mini-game/**

Không cần cài gì, mở link trên điện thoại hoặc máy tính là chơi được, bạn bè ở đâu cũng được:

1. Một người bấm **♠ Mở bàn chơi** để làm **chủ phòng**, nhận mã phòng 4 ký tự.
2. Gửi mã (hoặc chạm vào mã để chép **link mời**) cho bạn bè. Họ mở link, nhập tên rồi bấm **Vào**.
3. Chủ phòng chọn game và bấm **Bắt đầu**.

> **Chủ phòng nên giữ trang mở trong lúc chơi.** Bản online chạy kiểu ngang hàng (P2P): máy chủ phòng chạy luật chơi, các máy khác kết nối thẳng tới đó qua WebRTC. Chủ phòng lỡ tải lại trang thì mở lại là chơi tiếp; bấm **Rời phòng**, hết pin, tắt màn hình lâu hay mất mạng thì **một máy khác tự lên làm chủ phòng**, bài và điểm giữ nguyên, mã phòng và link mời không đổi. Để làm được vậy, mỗi máy trong phòng giữ một bản lưu ván (có đủ bài của mọi người, không hiện ra nhưng người rành máy tính có thể mở xem) — hợp với chơi trong gia đình, bạn bè.

### 📲 Cài lên màn hình chính

Mở link trên rồi bấm nút **📲 Cài lên màn hình chính** ở cuối trang chủ (Android / máy tính, trình duyệt Chrome hoặc Edge). Trên iPhone/iPad: trong Safari bấm nút **Chia sẻ** → **Thêm vào MH chính**. Sau khi cài, game mở toàn màn hình như ứng dụng, và **chơi với máy được cả khi không có mạng** (máy đã từng mở trang khi có mạng). Chơi cùng bạn bè thì vẫn cần mạng.
>
> Một số mạng chặn kết nối ngang hàng (mạng công ty, vài mạng 4G). Nếu không vào được phòng, thử đổi sang Wi-Fi khác, hoặc dùng cách chạy server bên dưới.

### 🤖 Chơi với máy (không cần bạn bè, không cần mạng)

Ở trang chủ, chọn game, chọn độ khó, chọn số máy cùng bàn rồi bấm **▶ Chơi với máy**:

| Chế độ | Dành cho | Máy chơi thế nào |
|---|---|---|
| 🟢 **Dễ** | Làm quen | Đi đúng luật, biết chặn bài, đá ngựa, mua đất. Nhưng hay liều và không tính xa. |
| 🟡 **Vừa** | Thử thách | Giữ bài mạnh, tính tỉ lệ thắng, tránh nước nguy hiểm. Thỉnh thoảng vẫn sơ suất. |
| 🔴 **Khó** | Cao thủ | Đếm bài, tính trước nhiều nước, canh từng sơ hở và dồn vốn rất khôn. |

Độ khó được đo bằng cách cho các máy đấu với nhau hàng trăm trận (chạy `node test/bot-sim.js`). Máy Khó thắng máy Dễ khoảng 73–85% tuỳ game. Chi tiết từng game nằm trong luật chơi (nút **📖 Luật**).

Có thể **chơi lẫn với bạn bè**: trong phòng chờ, chủ phòng bấm **+ Dễ / + Vừa / + Khó** để thêm máy vào bàn. Máy chỉ biết thông tin công khai và bài của chính nó, không nhìn trộm bài ai.

### Chơi online bằng server riêng (ổn định hơn)

Muốn phòng không phụ thuộc vào máy chủ phòng, có thể đưa server lên Render (gói miễn phí):

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/TanTan1802/mini-game)

Bấm nút → đăng nhập Render bằng GitHub → **Apply**. Render cấp một link dạng `https://vui-cuoi-tuan-xxxx.onrender.com` để gửi cho mọi người. Gói miễn phí ngủ sau ~15 phút không ai vào, lần mở sau chờ khoảng 50 giây.

## 🏠 Chơi trong nhà (cùng Wi-Fi)


Cần [Node.js](https://nodejs.org) 18 trở lên.

```bash
git clone https://github.com/TanTan1802/mini-game.git
```

```bash
cd mini-game
```

```bash
npm install
```

```bash
npm start
```

Màn hình sẽ in ra địa chỉ, ví dụ:

```
🎉  Vui Cuối Tuần đã sẵn sàng!
   Trên máy này:     http://localhost:3000
   Người cùng Wi-Fi: http://192.168.1.23:3000
```

- Người chạy server mở `http://localhost:3000`.
- Bạn bè **cùng Wi-Fi** mở địa chỉ `http://192.168.x.x:3000` ở trên.
- Muốn đổi cổng: `PORT=8080 npm start`.

> Nếu bạn bè không vào được: kiểm tra mọi người cùng mạng Wi-Fi, và cho phép Node.js qua tường lửa (Windows sẽ hỏi lần đầu chạy — chọn **Allow / Cho phép** cho mạng Private).

## Cách chơi

0. **Tạo hình nhân vật:** chạm vào ảnh đại diện ở trang chủ để đặt tên và chọn màu da, kiểu tóc, mắt, miệng, trang phục (áo thun, hoodie, vest, áo sọc, **áo dài**, **váy dạ hội**, **đồ đầu bếp**), tư thế (đứng, chống hông, vẫy tay, khoanh tay, like), **đạo cụ cầm tay** (micro, trà sữa, bao lì xì, quạt giấy), phụ kiện (kính, mũ, nón lá, vương miện, mũ đầu bếp…). **Bộ đồ theo mùa:** Tết (áo gấm, khăn đóng, hoa mai cài tóc, cành mai) và Trung thu (tai Thỏ Ngọc, đèn ông sao, lồng đèn cá chép, bánh trung thu) — mặc cả bộ bằng một chạm. Gần Tết / Trung thu trang chủ tự trang trí (hoa mai rơi, lồng đèn) và máy chơi cũng diện đồ theo mùa; thử trước bằng cách thêm `?season=tet` hoặc `?season=trungthu` vào địa chỉ. Nhân vật toàn thân đầu to thân nhỏ đứng thành hàng ở phòng chờ. Nhân vật được lưu trên máy bạn và hiện trong mọi game. Ở Cờ Tỷ Phú, nhân vật toàn thân chính là quân cờ của bạn.
1. Nhập tên → chọn game → **Tạo phòng**. Bạn sẽ nhận một **mã phòng 4 ký tự**.
2. Bạn bè nhập tên + mã phòng → **Vào**. (Chạm vào mã phòng để chép link mời.)
3. Chủ phòng 👑 bấm **Bắt đầu**. Có thể đổi game khác trong cùng phòng, không cần tạo lại.

**Tính năng:**

- 🏆 **Bảng xếp hạng gia đình** (trang chủ, hoặc menu ☰ trong ván): mỗi ván xong tự ghi số ván, số lần thắng, tỉ lệ thắng và tổng điểm của từng người, xem chung hoặc theo từng game. Bảng **tự gộp giữa các máy** khi mọi người vào cùng một phòng (mỗi ván chỉ tính một lần dù nhiều máy cùng ghi), nên ai chơi ở máy nào cũng được tính chung; xoá bảng ở một máy thì các máy khác xoá theo ở lần gặp sau. Người chơi được nhận theo tên; máy không được xếp hạng.
- 📊 **Thống kê cá nhân** (bấm vào tên trong bảng xếp hạng, hoặc tab "Của tôi"): tỉ lệ thắng từng game, chuỗi thắng hiện tại và dài nhất, game "tủ" (tỉ lệ thắng cao nhất, từ 3 ván), game chơi nhiều nhất, phong độ 12 ván gần nhất, ván thắng đậm nhất, "khắc tinh" và người mình hay thắng nhất.
- 💬 Chat và thả emoji trong lúc chơi.
- 🔄 **Tự kết nối lại:** lỡ tải lại trang hay điện thoại tắt màn hình thì mở lại là quay về đúng ván.
- 🏆 **Giải đấu gia đình:** ở phòng chờ chọn **Giải đấu**, chọn 2–10 game làm các chặng và số ván mỗi chặng. Hết chặng xếp hạng rồi cộng điểm giải (nhất 10, nhì 7, ba 5, tư 4, rồi 3, 2, 1; chặng cuối có thể nhân đôi), hết giải lên bục trao cúp (chỉ người thật được nhận, máy chỉ có điểm; chơi một mình với máy thì phải hơn điểm máy); cúp ghi vào bảng xếp hạng gia đình. Đổi chủ phòng giữa giải vẫn giữ điểm. Luật giải ở `server/cup.js`.
- 🤖 Người **rời phòng** giữa ván thì máy tự đi thay. Người **mất kết nối quá 40 giây** cũng được máy tạm đi thay, quay lại là chơi tiếp. Chủ phòng vắng thì người khác lên thay.
- 👀 Người vào phòng khi ván đang chơi sẽ được xem, và tham gia từ ván sau.
- 📳 Rung và chuông báo khi tới lượt (có nút 🔊 để tắt âm thanh).
- 🧑‍🎨 Tạo hình nhân vật riêng, đổi được cả khi đang ở trong phòng.
- ⏮ **Xem lại ván**: hết ván bấm nút **⏮ Xem lại ván** (hoặc menu ☰) để tua lại từng nước bằng chính bàn chơi: phát/dừng, lùi/tới từng nước, kéo thanh tua, tốc độ 1×/2×/4×. Chạy cho mọi game, cả bản server lẫn bản online P2P. Chỉ xem đúng những gì máy mình đã thấy (không lộ bài người khác), lưu ván gần nhất cho tới khi tải lại trang.
- 🎴 **Sâm Lốc**: 10 lá, không so chất, ai hết bài trước thắng ngay. Có báo Sâm (đầu ván chọn Báo Sâm / Không báo, có băng thông báo khi có người báo), luật báo 1 lá được game tự nhắc, tứ quý chặt heo, cháy bài, thối heo, tới trắng. Máy chơi 3 mức: Khó còn chơi thử trước nhiều cách ở cuối ván và tự cân nhắc khi nào báo Sâm.
- 🀄 **Phỏm (Tá Lả)**: bài trên tay tự xếp theo phỏm (mỗi phỏm một màu viền), gợi ý lá nên đánh, lá ăn được sáng lên trên bàn — chạm là ăn; đánh đủ 4 lá thì tự hạ phỏm và gửi bài. Có ăn chốt, móm, Ù. Máy chơi 3 mức: Dễ hay bỏ nhầm lá, Vừa giữ cạ, Khó còn canh không đánh lá người sau dễ ăn.
- 🪨 **Ô Ăn Quan**: bàn gỗ đặt trên khối đất 3D theo mùa. Chạm một ô dân rồi chọn ◀ ▶ để rải; bàn tay đi rải từng viên sỏi, ăn liên hoàn, ăn quan có hiệu ứng riêng. Hết dân thì tự lấy 5 sỏi đã ăn rải lại. Máy chơi 3 mức: Dễ, Vừa (phòng đối thủ ăn lại), Khó (tính trước 3 nước).
- 🧊 **Bàn cờ nhìn chéo 3D** cho Cờ Tỷ Phú và Cá Ngựa: mặt bàn xoay 45° nằm trên một khối đất dày, quân cờ, ngựa, nhà, cây đứng thẳng quay mặt về người xem; cảnh quanh bàn đổi theo mùa (Noel tuyết rơi, Tết mai đào lì xì, Trung thu đèn lồng trăng tròn, ngày thường cây xanh biển xanh). Nút ＋/－ để phóng to (kéo để xem chỗ khác), nút ⬛/🧊 đổi giữa nhìn chéo và nhìn thẳng (nhớ theo từng game). Chế độ Chữ to hoặc hiệu ứng "Nhẹ" tự dùng kiểu nhìn thẳng cho dễ đọc. Màn hình rộng: thẻ người chơi nằm ở 4 góc bàn. Thử mùa khác: `?theme=noel|tet|trungthu|summer`.
- 🏙️ Cờ Tỷ Phú có bàn cờ 3D: nhà và khách sạn đứng nổi trên đất, quân cờ là nhân vật đi từng ô, tiền thay đổi hiện số bay lên, thẻ Cơ Hội lật ra giữa bàn.
- 🎰 Phong cách sòng bài sang trọng: nền tối, vàng kim, bàn nỉ oval có người chơi ngồi quanh, chip và lá bài chi tiết.
- ✨ Chia bài bay từ giữa bàn, bài trên tay xòe hình quạt, chip cược bay vào pot rồi về người thắng, xúc xắc 3D lăn thật, xu vàng bay khi trả tiền thuê. Có banner "CHẶT!", "ALL-IN!", "ĐÁ NGỰA!", và pháo giấy khi thắng.
- ✨ Ngựa và quân cờ đi từng ô. Nếu thiết bị bật chế độ giảm chuyển động thì animation tự tắt.
- 🎰 Bàn chơi có chiều sâu: mặt bàn nghiêng theo phối cảnh, viền gỗ dày có đệm da, vân nỉ, đèn rọi, ô đặt bài in trên nỉ (ghế và bài trên tay giữ phẳng để dễ đọc).
- 🃏 Lá bài 3D: có độ dày, bóng đổ theo độ cao, lật thật (chia bài úp rồi lật lên, bài đối thủ lật giữa không trung), đáp xuống bàn có nảy.
- 😄 Nhân vật phong cách anime, chuyển động kiểu Live2D: vẽ thành nhiều lớp (tóc sau, thân, đầu, nét mặt, mái tóc) nên đầu khẽ nghiêng và quay, tóc đung đưa lệch nhịp, thân thở nhẹ. 5 biểu cảm (vui, hồi hộp, buồn, đắc ý, suy nghĩ) đổi theo diễn biến ván (chặt heo, bị đá ngựa, trả tiền thuê, còn 1 lá, all-in…), mỗi biểu cảm có cử động đầu riêng (vui nhún, buồn cúi, suy nghĩ nghiêng đầu…), chớp mắt mềm, ngồi ghế da có đèn rọi người đang tới lượt, chat và emoji bay lên thành bong bóng từ nhân vật.
- 🔊 Âm thanh theo chất liệu: lá bài lướt và đập xuống nỉ, chip đất sét va nhau, xúc xắc nảy trên gỗ, xu kim loại ngân; mỗi lần phát cao độ lệch nhẹ để không nhàm. Rung theo sự kiện (tới lượt, chặt heo / đá ngựa, thắng) và có nút tắt rung riêng trong menu ☰.
- 💥 Khoảnh khắc lớn có điểm nhấn: chặt heo thì bộ chặt đập xuống nảy 2 lần, sóng lan trên nỉ, bụi bay; về Nhất / thắng pot thì bàn zoom nhẹ. Pháo giấy, lấp lánh, bụi vẽ trên một canvas duy nhất (tự tắt khi hết hạt).
- 🦀 Bầu Cua Tôm Cá: nhà cái xoay vòng mỗi ván, chạm linh vật để đặt chip 1/2/5 (tối đa 10 điểm mỗi ván), nút **↺ Như ván trước** để đặt lại bằng một chạm; nhà cái lắc bát sứ rồi chạm để mở, linh vật trúng sáng lên, xu bay giữa nhà cái và người chơi.
- 🂡 Xì Dách: nhà cái xoay vòng, chạm chip 1/2/5 là cược; rút cho sát 21 (đủ 16 mới được dằn), Xì Bàn / Xì Dách / Ngũ Linh ăn gấp đôi trở lên; nhà cái đủ 15 thì xét từng người hoặc lật hết.
- 🎲 Bốn game chung một ánh sáng: bài chung Poker bay úp rồi lật 3D, lá thắng nhấc lên có ánh vàng, chip có cạnh dày; bàn Cá Ngựa nghiêng nhẹ, ngựa có đế và bóng, bị đá thì văng xoáy về chuồng; quân Tỷ Phú có bóng co giãn khi nhảy ô, nhà mọc lên có bụi.
- 🎲 **Bàn 3D cho Tiến Lên, Sâm Lốc, Phỏm, Poker và Xì Dách** (menu ☰ → **🎲 Bàn 3D: Tự động / Bật / Tắt**): lá bài vẽ bằng Three.js (WebGL 2) với bóng đổ mềm trên nỉ. Có các chuyển động:
  - **chia bài** từ bộ bài giữa bàn, bay cong và lật mặt;
  - **đánh bài** bay theo đường cong, xoay 3D, nảy nhẹ khi đáp. Bài đối thủ bay úp từ ghế rồi lật giữa không trung;
  - di chuột lên lá thì lá **nhấc lên và nghiêng về phía người xem**;
  - lá đánh được thì **sáng viền và nhấp nhô**, lá không đánh được thì mờ đi;
  - **hết vòng** thì bài giữa bàn thu về phía người thắng vòng;
  - **thắng** thì bài xoay, phóng nhẹ, camera zoom và hạt vàng bay;
  - riêng **Phỏm**: bốc bài thì lá bay úp từ nọc rồi lật lên tay, **ăn bài** thì lá bay từ bài đánh về tay người ăn, hạ phỏm thì bài bay ra trước mặt. Lá trên tay vẫn có viền màu theo phỏm và nền vàng kèm chữ "ĂN" cho lá đã ăn.
  - riêng **Poker**: 2 lá tẩy chia vòng từ bộ bài, bài chung (flop, turn, river) bay úp từ bộ bài rồi lật lần lượt. Tới lúc lật bài thì bài đối thủ lật ngửa tại ghế, các lá làm nên bộ thắng sáng viền, và nếu mình thắng thì các lá đó xoay lên kèm hạt vàng. Người đã úp bài thì lá mờ đi.
  - riêng **Xì Dách** (bàn phẳng, không nghiêng): bài bay từ chỗ nhà cái tới từng người, rút thêm thì lá bay từ bộ bài, nhà cái xét hoặc lật hết thì bài lật ngửa ngay tại ghế. Thắng đậm thì bài trên tay mình xoay lên kèm hạt vàng.
  - **xúc xắc 3D** cho Cá Ngựa, Cờ Tỷ Phú và Bầu Cua (cùng công tắc **🎲 Bàn 3D**): xúc xắc bay vào, nảy 2–3 lần, xoay chậm dần rồi dừng đúng mặt kết quả, đúng chỗ và đúng kích thước của xúc xắc thường, kèm bóng đổ. Bầu Cua: mở bát thì 3 viên nảy nhẹ trên đĩa rồi nằm yên đúng con vật. Chạm bàn thì toả bụi; ra 6 (Cá Ngựa), đôi (Tỷ Phú) hoặc ba con giống nhau (Bầu Cua) thì bắn hạt vàng.
  - **lá bài có độ dày** (thấy mép giấy khi lật / bay nghiêng), **đèn treo** trên giữa bàn làm lá loé bóng; thắng ván: vệt sáng vàng quét qua bài thắng và đèn loé sáng; chặt: sóng hạt đỏ cam và đèn loé đỏ; thua (về bét, cháy bài, móm, thua Poker / Xì Dách): bài trên tay xỉu xuống và tối đi một lúc.
  - **hình vẽ riêng** (`public/js/art.js`, không dùng file ảnh): J / Q / K là lính nón dấu, hoàng hậu khăn vành, vua; 10 icon trò chơi ở sảnh; 6 linh vật Bầu Cua. Quanh bàn là nền gạch bông dưới đèn treo (tắt ở chế độ Nhẹ).
  - **nhân vật 3D** (`src/table3d/char-*.js`, `chars.js`, bật cùng điều kiện với Bàn 3D): người trưởng thành nét hoạt hình mềm, dựng từ đúng cấu hình nhân vật (có mục **Dáng 3D**: tự động / nam / nữ; **Râu 3D** cho dáng nam: ria mép / râu dê / quai nón; và **Khuôn mặt 3D**: 8 kiểu, có kiểu lớn tuổi; máy chơi lấy dáng, mặt theo tên); người quanh bàn được vẽ trực tiếp từng khung hình bằng một bộ vẽ WebGL ẩn dùng chung, khung hỏng (trống, đen) bị bỏ trước khi lên ghế (`chars-live.js`); mọi phần của nhân vật dùng chung vài chương trình đổ màu vì Safari biên dịch rất chậm (`char-mat.js`; mở trang với `?fps` để xem số lần vẽ, độ trễ, số khung bị bỏ, `?thu` để tắt từng thành phần ngay trên máy thật khi tìm nguyên nhân chớp hình, `?nv=quay` để ép dùng khung quay sẵn), máy yếu tự giảm nhịp vẽ, quá yếu mới phát lại khung quay sẵn; đổi cảm xúc có đoạn chuyển, có động tác đánh bài / đặt tiền / đổ xúc xắc / bỏ lượt và cử động vặt lúc rảnh; cơ thể và nét mặt lấy từ lưới [MakeHuman](https://github.com/makehumancommunity/makehuman) (giấy phép CC0) rút gọn bằng `scripts/build-human.js` thành `public/models/human.bin`. Mỗi cảm xúc một màn diễn (vui: giơ tay ăn mừng; buồn: vỗ trán; đắc ý: khoanh tay; hồi hộp: ôm má; suy nghĩ: chống cằm). Mỗi màn được "quay sẵn" thành dải khung hình rồi phát lại nên lúc chơi không phải dựng 3D liên tục. Ở khung tạo hình, vuốt để xoay. Tắt 3D → nhân vật SVG như cũ.
  - **đồng hồ FPS**: mở trang với `?fps` để xem FPS ngay trên điện thoại.

  Mặt bàn, ghế, nút và chữ vẫn là giao diện thường, nên chạm chọn bài, hướng dẫn chơi và xem lại ván chạy y như cũ. "Tự động" chỉ bật khi máy có WebGL 2, không ở chế độ Nhẹ hoặc giảm chuyển động, và máy không quá yếu. Đang chơi mà giật thì bàn tự hạ chất lượng (bỏ bóng, giảm độ nét); vẫn giật thì quay về bàn thường. Gói 3D (~180 KB nén) chỉ được tải khi bật.
- ✨ Chế độ hiệu ứng **Tự động / Đẹp / Nhẹ** (menu ☰): máy yếu hoặc bật "giảm chuyển động" sẽ tự chuyển sang Nhẹ.
- 📱 Giao diện tối ưu cho điện thoại.
- 🧧 **Sự kiện Tết** (tự bật từ khoảng 40 ngày trước Tết tới hết mùng 15; thử trước bằng `?season=tet`): mỗi người mỗi ngày mở một **bao lì xì** điểm may mắn kèm lời chúc (từ tuần giáp Tết, mùng 1 gấp đôi); **🏆 Bảng Tết** chỉ tính các ván trong dịp Tết, có danh hiệu 👑 Thần bài Tết, Vua từng game, 💰 Thần Tài, 🍀 Tay đỏ nhất, 🎲 Chăm chơi nhất, 🧧 Lộc nhất nhà; tự gộp giữa các máy như bảng thường.
- 👓 **Chữ to cho ông bà** (nút ngay trên trang chủ, hoặc menu ☰ trong game): chữ, lá bài, nút to hơn; dòng hướng dẫn to rõ; ẩn nhật ký ván và chữ phụ cho đỡ rối; tự dùng hiệu ứng Nhẹ.

## Chơi với người ở nhà khác (khác mạng)

Bản online (GitHub Pages) nối thẳng các máy với nhau qua WebRTC. Đa số Wi-Fi gia đình nối được với nhau;
riêng một số mạng **4G / mạng công ty** (NAT đối xứng) thì không nối thẳng được. Khi đó:

1. Ở trang chủ bấm **🌐 Kiểm tra kết nối** để xem mạng của mình thuộc loại nào (🟢 tốt / 🟡 khó / 🔴 bị chặn).
2. Nếu khách không vào được, game báo rõ "đã tìm thấy phòng nhưng không nối thẳng được" (khác với "sai mã phòng").
3. Cách khắc phục chắc chắn nhất: dùng **máy chủ chuyển tiếp (TURN)**. Đăng ký một gói TURN miễn phí
   (ví dụ Metered, ExpressTURN), rồi một trong hai cách:
   - **Chủ phòng nhập** trong 🌐 Kiểm tra kết nối → "Máy chủ chuyển tiếp". Link mời (chạm mã phòng để chép) tự mang theo cho khách.
   - **Gắn sẵn cho cả nhà**: thêm secret `VCT_TURN` trong GitHub (Settings → Secrets and variables → Actions) với nội dung
     `{"urls":"turn:địa-chỉ:3478","username":"…","credential":"…"}` rồi chạy lại workflow Pages.
     Lưu ý: trang web công khai nên ai mở trang cũng đọc được thông tin này — chỉ dùng tài khoản TURN miễn phí, riêng cho game.

Thử máy chủ chuyển tiếp: thêm `&relay=1` vào địa chỉ để ép đi qua TURN (giống khi hai mạng không nối thẳng được).

## Cấu trúc

```
server/
  index.js          Server HTTP + Socket.io, in địa chỉ LAN
  rooms.js          Phòng chơi, chat, chuyển hành động tới game, tự đi thay người đã rời
  games/            Logic từng game (chạy hoàn toàn ở server, người chơi không gian lận được)
    tienlen.js  samloc.js  phom.js  poker.js  cangua.js  typhu.js  baucua.js  xidach.js  oanquan.js  loto.js  cards.js
public/
  index.html  css/style.css  css/depth.css (ánh sáng, chiều sâu, lá bài 3D)
  js/avatar.js      Vẽ nhân vật anime nhiều lớp bằng SVG từ vài con số cấu hình (kèm 5 biểu cảm)
  js/emotions.js    Suy ra cảm xúc nhân vật từ diễn biến game, chớp mắt
  js/sound.js       Âm thanh tổng hợp theo chất liệu + bảng rung
  js/particles.js   Hạt hiệu ứng trên canvas (pháo giấy, lấp lánh, bụi, sóng)
  js/ui.js          Tiện ích giao diện: cập nhật DOM mượt, lá bài, âm thanh
  js/chars3d.js     Bật/tắt nhân vật 3D
  js/art.js         Hình vector: J/Q/K (chung cho lá DOM và 3D), icon trò chơi
  js/fx.js          Hiệu ứng: xúc xắc 3D, vật bay theo vòng cung, chip, xu, pháo giấy, banner
  js/table3d.js     Bật/tắt bàn 3D, tải gói 3D khi cần, quay về bàn thường nếu lỗi hoặc máy chậm
  js/table3d-engine.js  Gói 3D đã build (Three.js + GSAP + src/table3d) — tạo bằng `npm run build:3d`
  js/app.js         Sảnh, phòng chờ, chat, nút cài ứng dụng
  js/tour.js        Hướng dẫn chơi thử lần đầu từng game
  js/stats.js       Bảng xếp hạng gia đình (lưu trên máy, tự gộp giữa các máy trong phòng)
  sw.js  manifest.webmanifest  icons/   Cài lên màn hình chính, chạy offline
  js/games/         Giao diện từng game
docs/luat-choi/     Luật chơi chi tiết (Markdown)
render.yaml         Cấu hình triển khai lên Render (chơi online)
scripts/build-pages.js  Tạo bản web tĩnh P2P cho GitHub Pages
scripts/build-3d.js     Gói src/table3d → public/js/table3d-engine.js (esbuild, chỉ lấy phần Three.js cần dùng)
src/table3d/        Bàn 3D: dice.js (xúc xắc 3D), atlas.js (vẽ 52 lá + lưng lên 1 texture), card-instancer.js (InstancedMesh + shader),
                    table-scene.js (camera, đèn, bóng, vòng vẽ theo nhu cầu, tự hạ chất lượng), animator.js (GSAP),
                    plan.js (chọn animation: chia / đánh / dọn bàn / lật — có test), dom-snapshot.js (đọc vị trí lá từ DOM)
server/bots.js      Máy chơi (AI) 3 chế độ cho cả 5 game
test/bot-sim.js     Cho máy đấu với nhau để đo độ khó
tools/              npm run perf (đo FPS) · npm run shots (chụp màn hình)
public/js/net.js    Lớp kết nối: Socket.io (server) hoặc P2P (PeerJS, chủ phòng chạy luật chơi)
test/               Test logic: chơi ngẫu nhiên hàng trăm ván để bắt lỗi
```

Server giữ toàn bộ trạng thái và chỉ gửi cho mỗi người phần họ được phép thấy, ví dụ bài trên tay người khác không bao giờ được gửi tới máy bạn.

## Phát triển

### Đo hiệu năng & chụp màn hình

Cần Playwright (chỉ cho công cụ, không ảnh hưởng game): `npm i -D playwright` rồi `npx playwright install chromium`.

```bash
npm run perf
```

Tự bật server, chơi 5 game với máy trên điện thoại giả lập (CPU chậm 4 lần), in FPS và thời gian cập nhật. Ngân sách: FPS ≥ 55 (Tỷ Phú ≥ 50), cập nhật trung vị ≤ 16 ms. Chỉ đo vài game: `GAMES=tienlen,poker npm run perf`.

```bash
npm run shots -- truoc-thay-doi
```

Chụp 4 game ở 3 cỡ (điện thoại, máy tính bảng, laptop) vào `shots/<nhãn>/` để so trước/sau.

Ánh sáng, bóng đổ và lá bài 3D dùng chung các token trong `public/css/depth.css` (một nguồn sáng trên-trái, bóng đổ xuống-phải).

### Thử nhiều máy chơi chung (P2P)

```bash
node scripts/build-pages.js
node tools/multi.js all tienlen 4            # mọi kịch bản
node tools/multi.js dong,ngu poker,phom 6    # chủ phòng đóng trang / tắt màn hình, 6 máy
```

Mỗi "máy" là một trình duyệt riêng nối với nhau qua WebRTC thật. Kịch bản: chơi thường, chủ phòng rời / đóng trang / tải lại / rớt mạng / tắt màn hình, khách chập chờn, đổi chủ liên tiếp, giải đấu có chủ phòng bỏ dở giữa chừng. Trong trình duyệt, `Net.trace()` xem nhật ký kết nối.

### Vì sao giao diện nhẹ

- **Vẽ lại tối thiểu:** mỗi lần trạng thái đổi, view sinh HTML rồi `UI.render` chỉ sửa phần khác bản cũ. Nhánh nào giống hệt thì bỏ qua bằng `isEqualNode` (so sánh gốc trong trình duyệt).
- **Nhân vật cử động tiết kiệm:** trên điện thoại chỉ người đang tới lượt cử động, chia bước khoảng 6 lần vẽ/giây trên một lớp riêng; hình nhỏ (quân cờ, danh sách) dùng bản ít nét và đứng yên.
- **Nhân vật "lười":** trong game, nhân vật chỉ là thẻ `<svg data-av>` rỗng; `Avatar.hydrate` gắn bản sao SVG đã dựng sẵn, nên trình duyệt không phải phân tích lại vài KB đường vẽ mỗi lần.
- **Bàn nghiêng 3D:** vị trí trong bàn đo bằng toạ độ của chính bàn (`data-space`), không bị phép chiếu làm lệch.
- **Bàn 3D một lần vẽ:** mọi lá bài (cả lưng) là một `InstancedMesh` đọc chung một texture atlas → 1 draw call (+1 cho bóng). `mesh.count` luôn bằng số lá đang hiện. Nhấp nhô / nháy viền chạy trong shader, nên không phải ghi lại ma trận. Không có animation thì không vẽ; chỉ có hiệu ứng nền thì vẽ ~30 khung/giây.
- **Animation chỉ chạy khi cần:** không có animation lặp vô hạn trên bàn; chỉ báo lượt nhún vài nhịp rồi đứng yên; canvas hạt tự ẩn khi hết hạt.

### Thử trên điện thoại thật

Công cụ đo chỉ giả lập điện thoại. Trước khi coi một thay đổi lớn là xong, nên thử trên ít nhất một Android tầm trung:
1. Mở link chơi, vào **Chơi với máy**, chơi liên tục khoảng 10 phút, đủ cả 4 game.
2. Để ý: bài/ngựa/quân cờ có giật không, máy có nóng rõ không, bấm có trúng không.
3. Nếu máy yếu bị giật: menu ☰ → **Hiệu ứng: Nhẹ** (tắt bàn nghiêng, vân nỉ, giảm hạt hiệu ứng), hoặc **🎲 Bàn 3D: Tắt**.
4. Sửa mã trong `src/table3d/` thì chạy `npm run build:3d` (test sẽ báo nếu quên).

### GitHub Pages

Bản GitHub Pages được build tự động bởi `.github/workflows/pages.yml` mỗi khi push lên `main`. Lần đầu cần bật: **Settings → Pages → Source: GitHub Actions**.

Chạy thử bản P2P trên máy (máy chủ PeerJS riêng ở cổng 9000, trang ở cổng 8080):

```bash
npm run build:pages
```

```bash
npx peerjs --port 9000 --host 127.0.0.1
```

```bash
npx http-server dist-pages -p 8080
```

Rồi mở `http://localhost:8080/?peer=127.0.0.1:9000`.

```bash
npm run dev
```

```bash
npm test
```

## Thêm game mới

1. Tạo `server/games/<tên>.js`: một class có `static meta`, `action(playerId, action)` (báo lỗi bằng `throw new Error('…')`) và `getState(playerId)`.
2. Đăng ký vào `GAMES` trong `server/rooms.js`.
3. Tạo `public/js/games/<tên>.js` gọi `window.GameViews.<id> = { render(root, state, ctx) }`, rồi thêm thẻ `<script>` vào `index.html`.
4. Viết luật vào `docs/luat-choi/` và khai báo trong `server/index.js`.
