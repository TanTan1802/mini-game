// Nội dung của app: sửa câu đố, lời chúc, thử thách ở đây.
const GIAO_THUA = Date.parse('2027-02-06T00:00:00+07:00'); // mùng 1 Tết Đinh Mùi, giờ Việt Nam
const MAX_PLAYERS = 10;

const AVATARS = ['🐭', '🐃', '🐯', '🐱', '🐲', '🐍', '🐴', '🐐', '🐵', '🐔', '🐶', '🐷'];

const SYMBOLS = [
  ['nai', 'Nai'], ['bau', 'Bầu'], ['ga', 'Gà'],
  ['ca', 'Cá'], ['cua', 'Cua'], ['tom', 'Tôm'],
];

// Đáp án đúng luôn viết đầu tiên, app tự xáo trộn khi chơi.
const QUIZ = [
  ['Tết Nguyên Đán 2027 là năm con gì?', ['Dê (Đinh Mùi)', 'Ngựa (Bính Ngọ)', 'Khỉ (Mậu Thân)', 'Rắn (Ất Tỵ)']],
  ['Hết năm Đinh Mùi thì đến năm con gì?', ['Khỉ', 'Gà', 'Chó', 'Ngựa']],
  ['Theo truyền thuyết, bánh chưng vuông tượng trưng cho điều gì?', ['Đất', 'Trời', 'Mặt trăng', 'Biển']],
  ['Hoàng tử nào dâng bánh chưng, bánh giầy lên vua Hùng?', ['Lang Liêu', 'Mai An Tiêm', 'Thạch Sanh', 'Chử Đồng Tử']],
  ['Ông Công ông Táo về trời vào ngày nào?', ['23 tháng Chạp', '30 tháng Chạp', '15 tháng Giêng', '10 tháng Chạp']],
  ['Theo dân gian, ông Táo cưỡi gì về trời?', ['Cá chép', 'Hạc', 'Ngựa trắng', 'Rồng']],
  ['Loài hoa đặc trưng ngày Tết miền Bắc là hoa gì?', ['Hoa đào', 'Hoa mai vàng', 'Hoa phượng', 'Hoa sữa']],
  ['Loài hoa đặc trưng ngày Tết miền Nam là hoa gì?', ['Hoa mai vàng', 'Hoa đào', 'Hoa gạo', 'Hoa ban']],
  ['Bánh chưng được làm chủ yếu từ loại gạo nào?', ['Gạo nếp', 'Gạo tẻ', 'Gạo lứt', 'Tấm']],
  ['Người miền Bắc thường gói bánh chưng bằng lá gì?', ['Lá dong', 'Lá sen', 'Lá bàng', 'Lá trầu']],
  ['Bánh tét thường có hình gì?', ['Hình trụ dài', 'Hình vuông', 'Hình tam giác', 'Hình ngôi sao']],
  ['Người đầu tiên bước vào nhà trong năm mới gọi là người…', ['Xông đất', 'Mở hàng', 'Khai bút', 'Hái lộc']],
  ['“Mùng một Tết cha, mùng hai Tết mẹ, mùng ba Tết…”', ['Thầy', 'Bạn', 'Vợ', 'Hàng xóm']],
  ['“Thịt mỡ, dưa hành, … đỏ. Cây nêu, tràng pháo, bánh chưng xanh.”', ['Câu đối', 'Phong bao', 'Đèn lồng', 'Dưa hấu']],
  ['Con giáp nào của Việt Nam khác với Trung Quốc?', ['Mèo (Trung Quốc là thỏ)', 'Lợn (Trung Quốc là voi)', 'Gà (Trung Quốc là vịt)', 'Rồng (Trung Quốc là rắn)']],
  ['Có tất cả bao nhiêu con giáp?', ['12', '10', '8', '24']],
  ['Rằm tháng Giêng còn được gọi là Tết gì?', ['Tết Nguyên Tiêu', 'Tết Đoan Ngọ', 'Tết Hàn Thực', 'Tết Trung Thu']],
  ['Nồi thịt kho ngày Tết miền Nam thường kho cùng gì?', ['Trứng và nước dừa', 'Đậu phụ và mắm tôm', 'Củ cải và rượu vang', 'Khoai tây và cà ri']],
  ['Mâm “cầu vừa đủ xài”: quả nào ứng với chữ “vừa”?', ['Dừa', 'Dứa', 'Vú sữa', 'Dưa hấu']],
  ['Mâm “cầu vừa đủ xài”: quả nào ứng với chữ “xài”?', ['Xoài', 'Sầu riêng', 'Sapôchê', 'Xá lị']],
  ['Nhiều người kiêng làm việc gì vào mùng một Tết?', ['Quét nhà', 'Chúc Tết', 'Ăn bánh chưng', 'Mặc áo đỏ']],
  ['Đêm giao thừa là lúc nào?', ['Lúc năm cũ chuyển sang năm mới', 'Tối rằm tháng Giêng', 'Tối 23 tháng Chạp', 'Tối mùng ba Tết']],
  ['Bầu cua có bao nhiêu hình trên bàn?', ['6', '4', '8', '12']],
  ['Viết chữ đầu tiên của năm mới để lấy may gọi là gì?', ['Khai bút', 'Mở hàng', 'Hóa vàng', 'Xuất hành']],
];

// [lời chúc, thử thách vui]
const LOC = [
  ['Tiền vào như nước sông Đà, tiền ra nhỏ giọt như cà phê phin.', 'Hát một câu bất kỳ có chữ “xuân”.'],
  ['Năm mới deadline tự lùi, lương tự tiến.', 'Khen người bên cạnh ba câu liền, cấm cười.'],
  ['Ăn bao nhiêu bánh chưng cũng không lên cân.', 'Kể món Tết bạn ăn nhiều nhất mà chưa dám nhận.'],
  ['Sức khỏe dồi dào, ngủ ngon tới sáng, dậy không cần báo thức.', 'Bắt chước tiếng con giáp của bạn.'],
  ['Đi đâu cũng gặp quý nhân, về nhà đã có người nấu cơm.', 'Chúc Tết cả nhóm bằng giọng bản tin thời sự.'],
  ['Tình duyên phơi phới, họ hàng hỏi thăm cũng thấy vui.', 'Trả lời câu “Bao giờ cưới?” thật sáng tạo.'],
  ['Làm việc gì cũng trôi chảy như dưa hành gặp thịt mỡ.', 'Nói nhanh ba lần: “Nồi đồng nấu ốc, nồi đất nấu ếch”.'],
  ['Năm mới nhẹ nhàng, chuyện buồn đi hết, chuyện vui xếp hàng.', 'Kể kỷ niệm Tết hồi bé vui nhất của bạn.'],
  ['Wifi luôn mạnh, pin luôn đầy, bạn bè luôn đông.', 'Gửi vào phòng một lời chúc có đúng sáu chữ.'],
  ['Đinh Mùi dẻo dai như dê núi, leo dốc nào cũng tới đỉnh.', 'Làm tiếng dê kêu “be be” thật to.'],
  ['Cầu gì được nấy, trừ cầu trượt thì vẫn phải leo.', 'Kể một điều bạn muốn làm trong năm mới.'],
  ['Cả nhà bình an, bữa cơm nào cũng đủ mặt.', 'Gọi hoặc nhắn cho một người bạn lâu chưa hỏi thăm.'],
];

const WISHES = ['Chúc mừng năm mới!', 'An khang thịnh vượng!', 'Lì xì đi nào!', 'Dô! Dô! Dô!', 'Hên quá trời!', 'Xui gì mà xui dữ!'];
