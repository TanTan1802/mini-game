// Nội dung của app: sửa lời thoại, hình phạt ở đây.
const GIAO_THUA = Date.parse('2027-02-06T00:00:00+07:00'); // mùng 1 Tết Đinh Mùi, giờ Việt Nam
const MAX_PLAYERS = 10;
const AVATARS = ['🐭', '🐮', '🐯', '🐱', '🐲', '🐍', '🐴', '🐐', '🐵', '🐔', '🐶', '🐷'];
const BOT_NAMES = ['Tèo', 'Bưởi', 'Mít', 'Cu Tí', 'Bà Tám', 'Sửu', 'Na', 'Bờm', 'Tũn', 'Ớt'];
const TAUNTS = ['Lêu lêu!', 'Đưa đây!', 'Cô Bảy kìa!', 'Tha cho em!', 'Há há há!'];
const OUCH = ['Á!', 'Trời ơi!', 'Lì xì của tôi!', 'Đau nha!', 'Ơ kìa!', 'Mách mẹ!'];
const CO_BAY = ['Bao giờ cưới?', 'Lương tháng nhiêu?', 'Có người yêu chưa?', 'Dạo này mập ra ha!', 'Con nhà người ta kìa!', 'Để cô giữ tiền cho!', 'Bao giờ đẻ đứa nữa?', 'Học hành sao rồi con?'];
const ITEMS = {
  dep: ['Dép tổ ong', 'Bay theo người giàu nhất'],
  phao: ['Pháo', 'Ném nổ cả đám'],
  banh: ['Bánh chưng', 'Hoá khổng lồ, đụng ai nấy văng'],
  ruou: ['Rượu nếp', 'Cả sân say, đi ngược hướng'],
};
const FORFEITS = [
  'Hát một câu nhạc Tết thật to.', 'Khen người thắng ba câu, cấm cười.', 'Làm tiếng dê kêu “be be” năm giây.',
  'Kể lần bị hỏi “Bao giờ cưới?” nhớ đời nhất.', 'Chúc Tết cả nhóm bằng giọng bản tin thời sự.', 'Đổi biệt danh thành “Em út của năm” tới hết ngày.',
  'Gửi một tấm ảnh hồi bé vào nhóm.', 'Gọi người thắng là “đại gia” tới hết ván sau.', 'Nói nhanh ba lần: “Nồi đồng nấu ốc, nồi đất nấu ếch”.',
  'Bao cả nhóm một chầu trà đá.', 'Nhảy mười giây không cần nhạc.', 'Đọc tin nhắn gần nhất với mẹ, bằng giọng phim kiếm hiệp.',
];
// Câu chọc trong bàn xì dách, và những thứ ném được vào người khác
const XI_SAY = ['Xét em đi cái!', 'Bài đẹp lắm nha!', 'Quắc rồi chứ gì?', 'Run chưa?', 'Cái ơi tha em!', 'Há há!'];
const THROWS = ['dep', 'phao', 'banh'];
