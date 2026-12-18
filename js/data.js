/* ========================================================
   880 TỪ VỰNG N3 MIMIKARA OBOERU (CHIA THEO ĐÚNG 8 BÀI PDF)
   Bộ dữ liệu chuẩn từ BoTuVung (635 từ, Bài 1 - Bài 8)
   ======================================================== */

const categoryLabels = {
    "bai1": "Bài 1 — Danh từ (STT 1–120)",
    "bai2": "Bài 2 — Động từ (STT 121–258)",
    "bai3": "Bài 3 — Tính từ & Động từ (STT 259–310)",
    "bai4": "Bài 4 — Danh từ & Khái niệm (STT 311–410)",
    "bai5": "Bài 5 — Động từ (STT 411–510)",
    "bai6": "Bài 6 — Từ vựng Katakana (STT 511–550)",
    "bai7": "Bài 7 — Tính từ い / な (STT 551–590)",
    "bai8": "Bài 8 — Phó từ (STT 591–635)"
};

const vocabData = {
    "bai1": [
        {
            "kanji": "男性",
            "nihongo": "だんせい",
            "vietnam": "Nam giới",
            "hanviet": "NAM TÍNH"
        },
        {
            "kanji": "女性",
            "nihongo": "じょせい",
            "vietnam": "Nữ giới",
            "hanviet": "NỮ TÍNH"
        },
        {
            "kanji": "高齢",
            "nihongo": "こうれい",
            "vietnam": "Cao tuổi",
            "hanviet": "CAO LINH"
        },
        {
            "kanji": "年上",
            "nihongo": "としうえ",
            "vietnam": "Lớn tuổi hơn",
            "hanviet": "NIÊN THƯỢNG"
        },
        {
            "kanji": "目上",
            "nihongo": "めうえ",
            "vietnam": "Cấp trên, người trên",
            "hanviet": "MỤC THƯỢNG"
        },
        {
            "kanji": "先輩",
            "nihongo": "せんぱい",
            "vietnam": "Người đi trước",
            "hanviet": "TIỀN BỐI"
        },
        {
            "kanji": "後輩",
            "nihongo": "こうはい",
            "vietnam": "Người đi sau",
            "hanviet": "HẬU BỐI"
        },
        {
            "kanji": "上司",
            "nihongo": "じょうし",
            "vietnam": "Ông chủ, cấp trên",
            "hanviet": "THƯỢNG TI"
        },
        {
            "kanji": "相手",
            "nihongo": "あいて",
            "vietnam": "Đối phương",
            "hanviet": "TƯƠNG THỦ"
        },
        {
            "kanji": "知り合い",
            "nihongo": "しりあい",
            "vietnam": "Người quen",
            "hanviet": "TRI HỢP"
        },
        {
            "kanji": "友人",
            "nihongo": "ゆうじん",
            "vietnam": "Bạn",
            "hanviet": "HỮU NHÂN"
        },
        {
            "kanji": "仲",
            "nihongo": "なか",
            "vietnam": "Mối quan hệ",
            "hanviet": "TRỌNG"
        },
        {
            "kanji": "生年月日",
            "nihongo": "せいねんがっぴ",
            "vietnam": "Ngày tháng năm sinh",
            "hanviet": "SINH NIÊN NGUYỆT NHẬT"
        },
        {
            "kanji": "誕生",
            "nihongo": "たんじょう",
            "vietnam": "Sự ra đời",
            "hanviet": "ĐẢN SINH"
        },
        {
            "kanji": "年",
            "nihongo": "とし",
            "vietnam": "Năm",
            "hanviet": "NIÊN"
        },
        {
            "kanji": "出身",
            "nihongo": "しゅっしん",
            "vietnam": "Xuất thân, gốc gác",
            "hanviet": "XUẤT THÂN"
        },
        {
            "kanji": "故郷",
            "nihongo": "こきょう",
            "vietnam": "Quê hương",
            "hanviet": "CỐ HƯƠNG"
        },
        {
            "kanji": "成長",
            "nihongo": "せいちょう",
            "vietnam": "Sinh trưởng, phát triển, trưởng thành",
            "hanviet": "THÀNH TRƯỜNG"
        },
        {
            "kanji": "成人",
            "nihongo": "せいじん",
            "vietnam": "Người trưởng thành",
            "hanviet": "THÀNH NHÂN"
        },
        {
            "kanji": "合格",
            "nihongo": "ごうかく",
            "vietnam": "Thi đỗ, trúng tuyển",
            "hanviet": "HỢP CÁCH"
        },
        {
            "kanji": "進学",
            "nihongo": "しんがく",
            "vietnam": "Học lên",
            "hanviet": "TIẾN HỌC"
        },
        {
            "kanji": "退学",
            "nihongo": "たいがく",
            "vietnam": "Sự bỏ học",
            "hanviet": "THOÁI HỌC"
        },
        {
            "kanji": "就職",
            "nihongo": "しゅうしょく",
            "vietnam": "Tìm việc",
            "hanviet": "TỰU CHỨC"
        },
        {
            "kanji": "退職",
            "nihongo": "たいしょく",
            "vietnam": "Nghỉ việc",
            "hanviet": "THOÁI CHỨC"
        },
        {
            "kanji": "失業",
            "nihongo": "しつぎょう",
            "vietnam": "Thất nghiệp",
            "hanviet": "THẤT NGHIỆP"
        },
        {
            "kanji": "残業",
            "nihongo": "ざんぎょう",
            "vietnam": "Làm thêm giờ",
            "hanviet": "TÀN NGHIỆP"
        },
        {
            "kanji": "生活",
            "nihongo": "せいかつ",
            "vietnam": "Cuộc sống, sinh hoạt",
            "hanviet": "SINH HOẠT"
        },
        {
            "kanji": "通勤",
            "nihongo": "つうきん",
            "vietnam": "Đi làm (đi và về)",
            "hanviet": "THÔNG CẦN"
        },
        {
            "kanji": "学歴",
            "nihongo": "がくれき",
            "vietnam": "Bằng cấp, quá trình học",
            "hanviet": "HỌC LỊCH"
        },
        {
            "kanji": "給料",
            "nihongo": "きゅうりょう",
            "vietnam": "Tiền lương",
            "hanviet": "CẤP LIỆU"
        },
        {
            "kanji": "面接",
            "nihongo": "めんせつ",
            "vietnam": "Phỏng vấn",
            "hanviet": "DIỆN TIẾP"
        },
        {
            "kanji": "休憩",
            "nihongo": "きゅうけい",
            "vietnam": "Nghỉ giải lao",
            "hanviet": "HƯU KHẾ"
        },
        {
            "kanji": "観光",
            "nihongo": "かんこう",
            "vietnam": "Tham quan, du lịch",
            "hanviet": "QUAN QUANG"
        },
        {
            "kanji": "帰国",
            "nihongo": "きこく",
            "vietnam": "Về nước",
            "hanviet": "QUY QUỐC"
        },
        {
            "kanji": "帰省",
            "nihongo": "きせい",
            "vietnam": "Về quê",
            "hanviet": "QUY TỈNH"
        },
        {
            "kanji": "帰宅",
            "nihongo": "きたく",
            "vietnam": "Về nhà",
            "hanviet": "QUY TRẠCH"
        },
        {
            "kanji": "参加",
            "nihongo": "さんか",
            "vietnam": "Tham gia",
            "hanviet": "THAM GIA"
        },
        {
            "kanji": "出席",
            "nihongo": "しゅっせき",
            "vietnam": "Tham gia, có mặt",
            "hanviet": "XUẤT TỊCH"
        },
        {
            "kanji": "欠席",
            "nihongo": "けっせき",
            "vietnam": "Vắng mặt",
            "hanviet": "KHIẾM TỊCH"
        },
        {
            "kanji": "遅刻",
            "nihongo": "ちこく",
            "vietnam": "Đến muộn",
            "hanviet": "TRÌ KHẮC"
        },
        {
            "kanji": "化粧",
            "nihongo": "けしょう",
            "vietnam": "Trang điểm",
            "hanviet": "HÓA TRANG"
        },
        {
            "kanji": "計算",
            "nihongo": "けいさん",
            "vietnam": "Tính toán, thanh toán",
            "hanviet": "KẾ TOÁN"
        },
        {
            "kanji": "計画",
            "nihongo": "けいかく",
            "vietnam": "Kế hoạch",
            "hanviet": "KẾ HỌA"
        },
        {
            "kanji": "成功",
            "nihongo": "せいこう",
            "vietnam": "Thành công",
            "hanviet": "THÀNH CÔNG"
        },
        {
            "kanji": "失敗",
            "nihongo": "しっぱい",
            "vietnam": "Thất bại",
            "hanviet": "THẤT BẠI"
        },
        {
            "kanji": "準備",
            "nihongo": "じゅんび",
            "vietnam": "Chuẩn bị",
            "hanviet": "CHUẨN BỊ"
        },
        {
            "kanji": "整理",
            "nihongo": "せいり",
            "vietnam": "Sắp xếp, vứt bỏ những thứ không cần thiết",
            "hanviet": "CHỈNH LÝ"
        },
        {
            "kanji": "注文",
            "nihongo": "ちゅうもん",
            "vietnam": "Đặt hàng, gọi đồ, yêu cầu",
            "hanviet": "CHÚ VĂN"
        },
        {
            "kanji": "貯金",
            "nihongo": "ちょきん",
            "vietnam": "Tiền tiết kiệm",
            "hanviet": "TRỮ KIM"
        },
        {
            "kanji": "徹夜",
            "nihongo": "てつや",
            "vietnam": "Thức trắng đêm",
            "hanviet": "TRIỆT DẠ"
        },
        {
            "kanji": "引っ越し",
            "nihongo": "ひっこし",
            "vietnam": "Chuyển nhà",
            "hanviet": "DẪN VIỆT"
        },
        {
            "kanji": "身長",
            "nihongo": "しんちょう",
            "vietnam": "Chiều cao cơ thể",
            "hanviet": "THÂN TRƯỜNG"
        },
        {
            "kanji": "体重",
            "nihongo": "たいじゅう",
            "vietnam": "Cân nặng",
            "hanviet": "THỂ TRỌNG"
        },
        {
            "kanji": "けが",
            "nihongo": "けが",
            "vietnam": "Vết thương",
            "hanviet": "—"
        },
        {
            "kanji": "会",
            "nihongo": "かい",
            "vietnam": "Hội, bữa tiệc,...",
            "hanviet": "HỘI"
        },
        {
            "kanji": "趣味",
            "nihongo": "しゅみ",
            "vietnam": "Sở thích",
            "hanviet": "THÚ VỊ"
        },
        {
            "kanji": "興味",
            "nihongo": "きょうみ",
            "vietnam": "Hứng thú",
            "hanviet": "HƯNG VỊ"
        },
        {
            "kanji": "思い出",
            "nihongo": "おもいで",
            "vietnam": "Kỉ niệm",
            "hanviet": "TƯ XUẤT"
        },
        {
            "kanji": "冗談",
            "nihongo": "じょうだん",
            "vietnam": "Nói đùa",
            "hanviet": "NHŨNG ĐÀM"
        },
        {
            "kanji": "目的",
            "nihongo": "もくてき",
            "vietnam": "Mục đích",
            "hanviet": "MỤC ĐÍCH"
        },
        {
            "kanji": "約束",
            "nihongo": "やくそく",
            "vietnam": "Lời hứa, cuộc hẹn",
            "hanviet": "ƯỚC THÚC"
        },
        {
            "kanji": "おしゃべり",
            "nihongo": "おしゃべり",
            "vietnam": "Nói chuyện, tán gẫu",
            "hanviet": "—"
        },
        {
            "kanji": "遠慮",
            "nihongo": "えんりょ",
            "vietnam": "Khách khí, ngần ngại",
            "hanviet": "VIỄN LỰ"
        },
        {
            "kanji": "我慢",
            "nihongo": "がまん",
            "vietnam": "Nhẫn nại, chịu đựng",
            "hanviet": "NGÃ MẠN"
        },
        {
            "kanji": "迷惑",
            "nihongo": "めいわく",
            "vietnam": "Làm phiền, quấy rầy",
            "hanviet": "MÊ HOẶC"
        },
        {
            "kanji": "希望",
            "nihongo": "きぼう",
            "vietnam": "Hy vọng, mong ước",
            "hanviet": "HY VỌNG"
        },
        {
            "kanji": "夢",
            "nihongo": "ゆめ",
            "vietnam": "Giấc mơ, ước mơ",
            "hanviet": "MỘNG"
        },
        {
            "kanji": "賛成",
            "nihongo": "さんせい",
            "vietnam": "Tán thành, đồng ý",
            "hanviet": "TÁN THÀNH"
        },
        {
            "kanji": "反対",
            "nihongo": "はんたい",
            "vietnam": "Đối ngược, phản đối",
            "hanviet": "PHẢN ĐỐI"
        },
        {
            "kanji": "想像",
            "nihongo": "そうぞう",
            "vietnam": "Tưởng tượng",
            "hanviet": "TƯỞNG TƯỢNG"
        },
        {
            "kanji": "努力",
            "nihongo": "どりょく",
            "vietnam": "Nỗ lực, sự cố gắng",
            "hanviet": "NỖ LỰC"
        },
        {
            "kanji": "太陽",
            "nihongo": "たいよう",
            "vietnam": "Mặt trời",
            "hanviet": "THÁI DƯƠNG"
        },
        {
            "kanji": "地球",
            "nihongo": "ちきゅう",
            "vietnam": "Trái đất, địa cầu",
            "hanviet": "ĐỊA CẦU"
        },
        {
            "kanji": "温度",
            "nihongo": "おんど",
            "vietnam": "Nhiệt độ",
            "hanviet": "ÔN ĐỘ"
        },
        {
            "kanji": "湿度",
            "nihongo": "しつど",
            "vietnam": "Độ ẩm",
            "hanviet": "THẤP ĐỘ"
        },
        {
            "kanji": "湿気",
            "nihongo": "しっけ",
            "vietnam": "Hơi ẩm, sự ẩm ướt",
            "hanviet": "THẤP KHÍ"
        },
        {
            "kanji": "梅雨",
            "nihongo": "つゆ",
            "vietnam": "Mùa mưa",
            "hanviet": "MAI VŨ"
        },
        {
            "kanji": "かび",
            "nihongo": "かび",
            "vietnam": "Nấm mốc",
            "hanviet": "—"
        },
        {
            "kanji": "暖房",
            "nihongo": "だんぼう",
            "vietnam": "Hệ thống sưởi, sưởi ấm",
            "hanviet": "NOÃN PHÒNG"
        },
        {
            "kanji": "皮",
            "nihongo": "かわ",
            "vietnam": "Da, vỏ",
            "hanviet": "BÌ"
        },
        {
            "kanji": "缶",
            "nihongo": "かん",
            "vietnam": "Lon",
            "hanviet": "PHỮU/PHẪU"
        },
        {
            "kanji": "画面",
            "nihongo": "がめん",
            "vietnam": "Màn hình",
            "hanviet": "HỌA DIỆN"
        },
        {
            "kanji": "番組",
            "nihongo": "ばんぐみ",
            "vietnam": "Chương trình ti vi, kênh",
            "hanviet": "PHIÊN TỔ"
        },
        {
            "kanji": "記事",
            "nihongo": "きじ",
            "vietnam": "Bài báo, bài viết, phóng sự",
            "hanviet": "KÍ SỰ"
        },
        {
            "kanji": "近所",
            "nihongo": "きんじょ",
            "vietnam": "Hàng xóm, vùng phụ cận",
            "hanviet": "CẬN SỞ"
        },
        {
            "kanji": "警察",
            "nihongo": "けいさつ",
            "vietnam": "Cảnh sát",
            "hanviet": "CẢNH SÁT"
        },
        {
            "kanji": "犯人",
            "nihongo": "はんにん",
            "vietnam": "Thủ phạm, tội phạm",
            "hanviet": "PHẠM NHÂN"
        },
        {
            "kanji": "小銭",
            "nihongo": "こぜに",
            "vietnam": "Tiền lẻ",
            "hanviet": "TIỂU TIỀN"
        },
        {
            "kanji": "ごちそう",
            "nihongo": "ごちそう",
            "vietnam": "Chiêu đãi, khao",
            "hanviet": "—"
        },
        {
            "kanji": "作者",
            "nihongo": "さくしゃ",
            "vietnam": "Tác giả",
            "hanviet": "TÁC GIẢ"
        },
        {
            "kanji": "作品",
            "nihongo": "さくひん",
            "vietnam": "Tác phẩm",
            "hanviet": "TÁC PHẨM"
        },
        {
            "kanji": "制服",
            "nihongo": "せいふく",
            "vietnam": "Đồng phục",
            "hanviet": "CHẾ PHỤC"
        },
        {
            "kanji": "洗剤",
            "nihongo": "せんざい",
            "vietnam": "Chất tẩy, bột giặt, xà phòng",
            "hanviet": "TẨY TỄ"
        },
        {
            "kanji": "底",
            "nihongo": "そこ",
            "vietnam": "Phần dưới cùng, đế, đáy",
            "hanviet": "ĐỂ"
        },
        {
            "kanji": "地下",
            "nihongo": "ちか",
            "vietnam": "Ngầm, dưới mặt đất",
            "hanviet": "ĐỊA HẠ"
        },
        {
            "kanji": "寺",
            "nihongo": "てら",
            "vietnam": "Chùa",
            "hanviet": "TỰ"
        },
        {
            "kanji": "道路",
            "nihongo": "どうろ",
            "vietnam": "Con đường",
            "hanviet": "ĐẠO LỘ"
        },
        {
            "kanji": "坂",
            "nihongo": "さか",
            "vietnam": "Dốc",
            "hanviet": "PHẢN"
        },
        {
            "kanji": "煙",
            "nihongo": "けむり",
            "vietnam": "Khói",
            "hanviet": "YÊN"
        },
        {
            "kanji": "灰",
            "nihongo": "はい",
            "vietnam": "Tàn, tro",
            "hanviet": "HÔI"
        },
        {
            "kanji": "判",
            "nihongo": "はん",
            "vietnam": "Dấu",
            "hanviet": "PHÁN"
        },
        {
            "kanji": "名刺",
            "nihongo": "めいし",
            "vietnam": "Danh thiếp",
            "hanviet": "DANH THÍCH"
        },
        {
            "kanji": "免許",
            "nihongo": "めんきょ",
            "vietnam": "Giấy phép, sự cho phép",
            "hanviet": "MIỄN HỨA"
        },
        {
            "kanji": "多く",
            "nihongo": "おおく",
            "vietnam": "Nhiều",
            "hanviet": "ĐA"
        },
        {
            "kanji": "前半",
            "nihongo": "ぜんはん",
            "vietnam": "Phần đầu",
            "hanviet": "TIỀN BÁN"
        },
        {
            "kanji": "後半",
            "nihongo": "こうはん",
            "vietnam": "Phần sau",
            "hanviet": "HẬU BÁN"
        },
        {
            "kanji": "最高",
            "nihongo": "さいこう",
            "vietnam": "Cao nhất, tuyệt vời",
            "hanviet": "TỐI CAO"
        },
        {
            "kanji": "最低",
            "nihongo": "さいてい",
            "vietnam": "Thấp nhất, tồi nhất, kinh khủng",
            "hanviet": "TỐI ĐÊ"
        },
        {
            "kanji": "最初",
            "nihongo": "さいしょ",
            "vietnam": "Đầu tiên",
            "hanviet": "TỐI SƠ"
        },
        {
            "kanji": "最後",
            "nihongo": "さいご",
            "vietnam": "Cuối cùng",
            "hanviet": "TỐI HẬU"
        },
        {
            "kanji": "自動",
            "nihongo": "じどう",
            "vietnam": "Tự động",
            "hanviet": "TỰ ĐỘNG"
        },
        {
            "kanji": "種類",
            "nihongo": "しゅるい",
            "vietnam": "Chủng loại, loại",
            "hanviet": "CHỦNG LOẠI"
        },
        {
            "kanji": "性格",
            "nihongo": "せいかく",
            "vietnam": "Tính cách",
            "hanviet": "TÍNH CÁCH"
        },
        {
            "kanji": "性質",
            "nihongo": "せいしつ",
            "vietnam": "Tính chất",
            "hanviet": "TÍNH CHẤT"
        },
        {
            "kanji": "順番",
            "nihongo": "じゅんばん",
            "vietnam": "Thứ tự, lần lượt",
            "hanviet": "THUẬN PHIÊN"
        },
        {
            "kanji": "番",
            "nihongo": "ばん",
            "vietnam": "Lượt, phiên",
            "hanviet": "PHIÊN"
        },
        {
            "kanji": "方法",
            "nihongo": "ほうほう",
            "vietnam": "Phương pháp, cách thức",
            "hanviet": "PHƯƠNG PHÁP"
        },
        {
            "kanji": "製品",
            "nihongo": "せいひん",
            "vietnam": "Sản phẩm",
            "hanviet": "CHẾ PHẨM"
        },
        {
            "kanji": "値上がり",
            "nihongo": "ねあがり",
            "vietnam": "Tăng giá",
            "hanviet": "TRỊ THƯỢNG"
        },
        {
            "kanji": "生",
            "nihongo": "なま",
            "vietnam": "Nguyên chất, tươi, sống",
            "hanviet": "SINH"
        }
    ],
    "bai2": [
        {
            "kanji": "渇く",
            "nihongo": "かわく",
            "vietnam": "Khát",
            "hanviet": "KHÁT"
        },
        {
            "kanji": "嗅ぐ",
            "nihongo": "かぐ",
            "vietnam": "Ngửi",
            "hanviet": "KHỨU"
        },
        {
            "kanji": "叩く",
            "nihongo": "たたく",
            "vietnam": "Đánh, gõ, vỗ",
            "hanviet": "KHẤU"
        },
        {
            "kanji": "殴る",
            "nihongo": "なぐる",
            "vietnam": "Đấm",
            "hanviet": "ẨU"
        },
        {
            "kanji": "ける",
            "nihongo": "ける",
            "vietnam": "Đá",
            "hanviet": "—"
        },
        {
            "kanji": "抱く",
            "nihongo": "だく",
            "vietnam": "Ôm, ẵm, bế",
            "hanviet": "BÃO"
        },
        {
            "kanji": "倒れる",
            "nihongo": "たおれる",
            "vietnam": "Bị ngã, bị đổ, ngã bệnh, ngất",
            "hanviet": "ĐẢO"
        },
        {
            "kanji": "倒す",
            "nihongo": "たおす",
            "vietnam": "Làm đổ, đánh bại",
            "hanviet": "ĐẢO"
        },
        {
            "kanji": "起きる/起こる",
            "nihongo": "おきる/おこる",
            "vietnam": "Thức dậy, xảy ra",
            "hanviet": "KHỞI"
        },
        {
            "kanji": "起こす",
            "nihongo": "おこす",
            "vietnam": "Đánh thức ai đó dậy, dựng lên, gây ra",
            "hanviet": "KHỞI"
        },
        {
            "kanji": "尋ねる",
            "nihongo": "たずねる",
            "vietnam": "Hỏi, xin, yêu cầu",
            "hanviet": "TẦM"
        },
        {
            "kanji": "呼ぶ",
            "nihongo": "よぶ",
            "vietnam": "Gọi",
            "hanviet": "HÔ"
        },
        {
            "kanji": "叫ぶ",
            "nihongo": "さけぶ",
            "vietnam": "Kêu, reo hò, la hét",
            "hanviet": "KHIẾU"
        },
        {
            "kanji": "黙る",
            "nihongo": "だまる",
            "vietnam": "Im lặng",
            "hanviet": "MẶC"
        },
        {
            "kanji": "飼う",
            "nihongo": "かう",
            "vietnam": "Nuôi (thú cưng)",
            "hanviet": "TỰ"
        },
        {
            "kanji": "数える",
            "nihongo": "かぞえる",
            "vietnam": "Đếm",
            "hanviet": "SỐ"
        },
        {
            "kanji": "乾く",
            "nihongo": "かわく",
            "vietnam": "Khô",
            "hanviet": "CAN"
        },
        {
            "kanji": "乾かす",
            "nihongo": "かわかす",
            "vietnam": "Làm khô",
            "hanviet": "CAN"
        },
        {
            "kanji": "畳む",
            "nihongo": "たたむ",
            "vietnam": "Gấp, xếp",
            "hanviet": "ĐIỆP"
        },
        {
            "kanji": "誘う",
            "nihongo": "さそう",
            "vietnam": "Rủ, mời",
            "hanviet": "DỤ"
        },
        {
            "kanji": "おごる",
            "nihongo": "おごる",
            "vietnam": "Khao, chiêu đãi cái gì đó",
            "hanviet": "—"
        },
        {
            "kanji": "預かる",
            "nihongo": "あずかる",
            "vietnam": "Trông nom, chăm sóc",
            "hanviet": "DỰ"
        },
        {
            "kanji": "預ける",
            "nihongo": "あずける",
            "vietnam": "Gửi tiền, giao phó",
            "hanviet": "DỰ"
        },
        {
            "kanji": "決まる",
            "nihongo": "きまる",
            "vietnam": "Được quyết định, được sắp đặt",
            "hanviet": "QUYẾT"
        },
        {
            "kanji": "決める",
            "nihongo": "きめる",
            "vietnam": "Quyết định",
            "hanviet": "QUYẾT"
        },
        {
            "kanji": "写る",
            "nihongo": "うつる",
            "vietnam": "Được chiếu, được chụp",
            "hanviet": "TẢ"
        },
        {
            "kanji": "写す",
            "nihongo": "うつす",
            "vietnam": "Chụp, chiếu, sao chép",
            "hanviet": "TẢ"
        },
        {
            "kanji": "思い出す",
            "nihongo": "おもいだす",
            "vietnam": "Nhớ lại, hồi tưởng",
            "hanviet": "TƯ XUẤT"
        },
        {
            "kanji": "教わる",
            "nihongo": "おそわる",
            "vietnam": "Được chỉ dạy",
            "hanviet": "GIÁO"
        },
        {
            "kanji": "申し込む",
            "nihongo": "もうしこむ",
            "vietnam": "Đăng ký",
            "hanviet": "THÂN NHẬP"
        },
        {
            "kanji": "断る",
            "nihongo": "ことわる",
            "vietnam": "Từ chối",
            "hanviet": "ĐOẠN"
        },
        {
            "kanji": "見つかる",
            "nihongo": "みつかる",
            "vietnam": "Được tìm thấy, bị bắt gặp",
            "hanviet": "KIẾN"
        },
        {
            "kanji": "見つける",
            "nihongo": "みつける",
            "vietnam": "Tìm thấy",
            "hanviet": "KIẾN"
        },
        {
            "kanji": "捕まる",
            "nihongo": "つかまる",
            "vietnam": "Bị bắt, nắm, giữ",
            "hanviet": "BỘ"
        },
        {
            "kanji": "捕まえる",
            "nihongo": "つかまえる",
            "vietnam": "Bắt, tóm",
            "hanviet": "BỘ"
        },
        {
            "kanji": "乗る",
            "nihongo": "のる",
            "vietnam": "Cưỡi, lên",
            "hanviet": "THỪA"
        },
        {
            "kanji": "乗せる",
            "nihongo": "のせる",
            "vietnam": "Chất lên, cho lên",
            "hanviet": "THỪA"
        },
        {
            "kanji": "降りる/下りる",
            "nihongo": "おりる",
            "vietnam": "Xuống, được chấp nhận",
            "hanviet": "GIÁNG/HẠ"
        },
        {
            "kanji": "降ろす/下ろす",
            "nihongo": "おろす",
            "vietnam": "Cho ai đó xuống (xe), hạ xuống, rút (tiền)",
            "hanviet": "GIÁNG/HẠ"
        },
        {
            "kanji": "直る",
            "nihongo": "なおる",
            "vietnam": "Được sửa chữa",
            "hanviet": "TRỰC"
        },
        {
            "kanji": "直す",
            "nihongo": "なおす",
            "vietnam": "Sửa chữa, chỉnh lại, dịch",
            "hanviet": "TRỰC"
        },
        {
            "kanji": "治る",
            "nihongo": "なおる",
            "vietnam": "(Bệnh) bình phục, được chữa trị",
            "hanviet": "TRỊ"
        },
        {
            "kanji": "治す",
            "nihongo": "なおす",
            "vietnam": "Chữa trị, phục hồi",
            "hanviet": "TRỊ"
        },
        {
            "kanji": "亡くなる",
            "nihongo": "なくなる",
            "vietnam": "Mất, chết",
            "hanviet": "VONG"
        },
        {
            "kanji": "亡くす",
            "nihongo": "なくす",
            "vietnam": "Mất (ai đó)",
            "hanviet": "VONG"
        },
        {
            "kanji": "生まれる",
            "nihongo": "うまれる",
            "vietnam": "Được sinh ra, được tạo ra",
            "hanviet": "SINH"
        },
        {
            "kanji": "産む/生む",
            "nihongo": "うむ",
            "vietnam": "Sinh, tạo ra",
            "hanviet": "SẢN/SINH"
        },
        {
            "kanji": "出会う",
            "nihongo": "であう",
            "vietnam": "Gặp một cách tình cờ",
            "hanviet": "XUẤT HỘI"
        },
        {
            "kanji": "訪ねる",
            "nihongo": "たずねる",
            "vietnam": "Thăm",
            "hanviet": "PHỎNG"
        },
        {
            "kanji": "付き合う",
            "nihongo": "つきあう",
            "vietnam": "Quan hệ, (đi) cùng, hẹn hò",
            "hanviet": "PHÓ HỢP"
        },
        {
            "kanji": "効く",
            "nihongo": "きく",
            "vietnam": "Hiệu quả",
            "hanviet": "HIỆU"
        },
        {
            "kanji": "はやる",
            "nihongo": "はやる",
            "vietnam": "Phổ biến, thịnh hành, lan tràn",
            "hanviet": "—"
        },
        {
            "kanji": "経つ",
            "nihongo": "たつ",
            "vietnam": "Trải qua, trôi qua",
            "hanviet": "KINH"
        },
        {
            "kanji": "間に合う",
            "nihongo": "まにあう",
            "vietnam": "Kịp, đúng giờ",
            "hanviet": "GIAN HỢP"
        },
        {
            "kanji": "間に合わせる",
            "nihongo": "まにあわせる",
            "vietnam": "Kịp thời, làm cho kịp",
            "hanviet": "GIAN HỢP"
        },
        {
            "kanji": "通う",
            "nihongo": "かよう",
            "vietnam": "Đi lại thường xuyên, thấu hiểu (cảm xúc,...)",
            "hanviet": "THÔNG"
        },
        {
            "kanji": "込む",
            "nihongo": "こむ",
            "vietnam": "Đông",
            "hanviet": "NHẬP"
        },
        {
            "kanji": "すれ違う",
            "nihongo": "すれちがう",
            "vietnam": "Vượt qua nhau, lỡ (hụt)",
            "hanviet": "VI"
        },
        {
            "kanji": "掛かる",
            "nihongo": "かかる",
            "vietnam": "Được phủ lên, mất thời gian, mắc, gây ra, khởi động (động cơ)",
            "hanviet": "QUẢI"
        },
        {
            "kanji": "掛ける",
            "nihongo": "かける",
            "vietnam": "Treo, mắc, phủ, gọi điện, phép nhân",
            "hanviet": "QUẢI"
        },
        {
            "kanji": "動く",
            "nihongo": "うごく",
            "vietnam": "Di chuyển, hoạt động",
            "hanviet": "ĐỘNG"
        },
        {
            "kanji": "動かす",
            "nihongo": "うごかす",
            "vietnam": "Làm cho hoạt động, di chuyển, vận hành (máy móc)",
            "hanviet": "ĐỘNG"
        },
        {
            "kanji": "離れる",
            "nihongo": "はなれる",
            "vietnam": "Rời ra, tách khỏi, cách xa",
            "hanviet": "LI"
        },
        {
            "kanji": "離す",
            "nihongo": "はなす",
            "vietnam": "Tách ra, buông ra, để xa ra",
            "hanviet": "LI"
        },
        {
            "kanji": "ぶつかる",
            "nihongo": "ぶつかる",
            "vietnam": "Va chạm, trùng (lịch), xung đột (ý kiến)",
            "hanviet": "—"
        },
        {
            "kanji": "ぶつける",
            "nihongo": "ぶつける",
            "vietnam": "Đâm mạnh, đụng vào",
            "hanviet": "—"
        },
        {
            "kanji": "こぼれる",
            "nihongo": "こぼれる",
            "vietnam": "Bị tràn, trào (nước mắt)",
            "hanviet": "—"
        },
        {
            "kanji": "こぼす",
            "nihongo": "こぼす",
            "vietnam": "Làm tràn, làm đổ",
            "hanviet": "—"
        },
        {
            "kanji": "ふく",
            "nihongo": "ふく",
            "vietnam": "Lau, chùi",
            "hanviet": "—"
        },
        {
            "kanji": "片付く",
            "nihongo": "かたづく",
            "vietnam": "Được dọn dẹp, được hoàn thành, được giải quyết",
            "hanviet": "PHIẾN PHÓ"
        },
        {
            "kanji": "片付ける",
            "nihongo": "かたづける",
            "vietnam": "Dọn dẹp, hoàn thành, giải quyết",
            "hanviet": "PHIẾN PHÓ"
        },
        {
            "kanji": "包む",
            "nihongo": "つつむ",
            "vietnam": "Bọc, gói",
            "hanviet": "BAO"
        },
        {
            "kanji": "張る",
            "nihongo": "はる",
            "vietnam": "Dán, kéo căng,...",
            "hanviet": "TRƯƠNG"
        },
        {
            "kanji": "無くなる",
            "nihongo": "なくなる",
            "vietnam": "Bị mất",
            "hanviet": "VÔ"
        },
        {
            "kanji": "無くす",
            "nihongo": "なくす",
            "vietnam": "Làm mất",
            "hanviet": "VÔ"
        },
        {
            "kanji": "足りる",
            "nihongo": "たりる",
            "vietnam": "Đủ",
            "hanviet": "TÚC"
        },
        {
            "kanji": "残る",
            "nihongo": "のこる",
            "vietnam": "Còn lại",
            "hanviet": "TÀN"
        },
        {
            "kanji": "残す",
            "nihongo": "のこす",
            "vietnam": "Bỏ lại, chừa lại",
            "hanviet": "TÀN"
        },
        {
            "kanji": "腐る",
            "nihongo": "くさる",
            "vietnam": "Thiu, mục nát, thối rữa",
            "hanviet": "HỦ"
        },
        {
            "kanji": "むける",
            "nihongo": "むける",
            "vietnam": "Bị bóc, bị gọt, bị lột ra",
            "hanviet": "—"
        },
        {
            "kanji": "むく",
            "nihongo": "むく",
            "vietnam": "Bóc, gọt, lột",
            "hanviet": "—"
        },
        {
            "kanji": "滑る",
            "nihongo": "すべる",
            "vietnam": "Trượt băng, trượt",
            "hanviet": "HOẠT"
        },
        {
            "kanji": "積もる",
            "nihongo": "つもる",
            "vietnam": "Tích trữ, chồng chất",
            "hanviet": "TÍCH"
        },
        {
            "kanji": "積む",
            "nihongo": "つむ",
            "vietnam": "Chất lên",
            "hanviet": "TÍCH"
        },
        {
            "kanji": "空く",
            "nihongo": "あく",
            "vietnam": "Trống, trống rỗng, rảnh rỗi (thời gian)",
            "hanviet": "KHÔNG"
        },
        {
            "kanji": "空ける",
            "nihongo": "あける",
            "vietnam": "Đục (lỗ), bỏ trống",
            "hanviet": "KHÔNG"
        },
        {
            "kanji": "下がる",
            "nihongo": "さがる",
            "vietnam": "Hạ xuống, giảm xuống, lùi xuống",
            "hanviet": "HẠ"
        },
        {
            "kanji": "下げる",
            "nihongo": "さげる",
            "vietnam": "Làm hạ xuống, làm lùi xuống",
            "hanviet": "HẠ"
        },
        {
            "kanji": "冷える",
            "nihongo": "ひえる",
            "vietnam": "Bị lạnh đi",
            "hanviet": "LÃNH"
        },
        {
            "kanji": "冷やす",
            "nihongo": "ひやす",
            "vietnam": "Làm lạnh, ướp lạnh",
            "hanviet": "LÃNH"
        },
        {
            "kanji": "冷める",
            "nihongo": "さめる",
            "vietnam": "Bị nguội, đam mê, nhiệt huyết giảm dần, mất dần",
            "hanviet": "LÃNH"
        },
        {
            "kanji": "冷ます",
            "nihongo": "さます",
            "vietnam": "Làm cho nguội",
            "hanviet": "LÃNH"
        },
        {
            "kanji": "燃える",
            "nihongo": "もえる",
            "vietnam": "Cháy, đam mê",
            "hanviet": "NHIÊN"
        },
        {
            "kanji": "燃やす",
            "nihongo": "もやす",
            "vietnam": "Đốt cháy, cháy cùng (đam mê)",
            "hanviet": "NHIÊN"
        },
        {
            "kanji": "沸く",
            "nihongo": "わく",
            "vietnam": "Sôi, sục sôi (bầu không khí, cảm xúc)",
            "hanviet": "PHÍ"
        },
        {
            "kanji": "沸かす",
            "nihongo": "わかす",
            "vietnam": "Đun sôi, làm cho sôi, khuấy động (bầu không khí)",
            "hanviet": "PHÍ"
        },
        {
            "kanji": "鳴る",
            "nihongo": "なる",
            "vietnam": "Kêu, reo, vang lên",
            "hanviet": "MINH"
        },
        {
            "kanji": "鳴らす",
            "nihongo": "ならす",
            "vietnam": "Làm kêu, thổi, bấm, rung",
            "hanviet": "MINH"
        },
        {
            "kanji": "役立つ/役に立つ",
            "nihongo": "やくだつ/やくにたつ",
            "vietnam": "Hữu ích",
            "hanviet": "DỊCH, LẬP"
        },
        {
            "kanji": "役立てる/役に立てる",
            "nihongo": "やくだてる/やくにたてる",
            "vietnam": "Đưa vào sử dụng, ứng dụng",
            "hanviet": "DỊCH, LẬP"
        },
        {
            "kanji": "飾る",
            "nihongo": "かざる",
            "vietnam": "Trang trí",
            "hanviet": "SỨC"
        },
        {
            "kanji": "遊ぶ",
            "nihongo": "あそぶ",
            "vietnam": "Chơi",
            "hanviet": "DU"
        },
        {
            "kanji": "集まる",
            "nihongo": "あつまる",
            "vietnam": "Tập trung",
            "hanviet": "TẬP"
        },
        {
            "kanji": "教える",
            "nihongo": "おしえる",
            "vietnam": "Chỉ dạy",
            "hanviet": "GIÁO"
        },
        {
            "kanji": "踊る",
            "nihongo": "おどる",
            "vietnam": "Nhảy múa",
            "hanviet": "DŨNG"
        },
        {
            "kanji": "思う",
            "nihongo": "おもう",
            "vietnam": "Nghĩ, cảm nhận",
            "hanviet": "TƯ"
        },
        {
            "kanji": "考える",
            "nihongo": "かんがえる",
            "vietnam": "Suy nghĩ",
            "hanviet": "KHẢO"
        },
        {
            "kanji": "片づける",
            "nihongo": "かたづける",
            "vietnam": "Dọn dẹp",
            "hanviet": "PHIẾN"
        },
        {
            "kanji": "手伝う",
            "nihongo": "てつだう",
            "vietnam": "Giúp đỡ",
            "hanviet": "THỦ TRUYỀN"
        },
        {
            "kanji": "働く",
            "nihongo": "はたらく",
            "vietnam": "Làm việc, hoạt động",
            "hanviet": "ĐỘNG"
        },
        {
            "kanji": "決まる",
            "nihongo": "きまる",
            "vietnam": "Quyết định",
            "hanviet": "QUYẾT"
        },
        {
            "kanji": "騒ぐ",
            "nihongo": "さわぐ",
            "vietnam": "Ồn ào, phiền phức",
            "hanviet": "TAO"
        },
        {
            "kanji": "知らせ",
            "nihongo": "しらせ",
            "vietnam": "Thông báo, thông tin",
            "hanviet": "TRI"
        },
        {
            "kanji": "頼む",
            "nihongo": "たのむ",
            "vietnam": "Nhờ, yêu cầu",
            "hanviet": "LẠI"
        },
        {
            "kanji": "疲れる",
            "nihongo": "つかれる",
            "vietnam": "Mệt mỏi",
            "hanviet": "BÌ"
        },
        {
            "kanji": "違う",
            "nihongo": "ちがう",
            "vietnam": "Khác nhau",
            "hanviet": "VI"
        },
        {
            "kanji": "始める",
            "nihongo": "はじめる",
            "vietnam": "Bắt đầu",
            "hanviet": "THỦY"
        },
        {
            "kanji": "続く",
            "nihongo": "つづく",
            "vietnam": "Tiếp tục",
            "hanviet": "TỤC"
        },
        {
            "kanji": "暮れる",
            "nihongo": "くれる",
            "vietnam": "Cuối (năm), hết (ngày)",
            "hanviet": "MỘ"
        },
        {
            "kanji": "行く",
            "nihongo": "いく",
            "vietnam": "Đi",
            "hanviet": "HÀNH"
        },
        {
            "kanji": "帰り",
            "nihongo": "かえり",
            "vietnam": "Trở về",
            "hanviet": "QUY"
        },
        {
            "kanji": "急ぎ",
            "nihongo": "いそぎ",
            "vietnam": "Khẩn cấp",
            "hanviet": "CẤP"
        },
        {
            "kanji": "遅れ",
            "nihongo": "おくれ",
            "vietnam": "Chậm trễ, muộn",
            "hanviet": "TRÌ"
        },
        {
            "kanji": "貸し",
            "nihongo": "かし",
            "vietnam": "Cho vay",
            "hanviet": "THẢI"
        },
        {
            "kanji": "借り",
            "nihongo": "かり",
            "vietnam": "Vay",
            "hanviet": "TÁ"
        },
        {
            "kanji": "勝ち",
            "nihongo": "かち",
            "vietnam": "Thắng",
            "hanviet": "THẮNG"
        },
        {
            "kanji": "負け",
            "nihongo": "まけ",
            "vietnam": "Thua",
            "hanviet": "PHỤ"
        },
        {
            "kanji": "迎え",
            "nihongo": "むかえ",
            "vietnam": "Đón",
            "hanviet": "NGHÊNH"
        },
        {
            "kanji": "始まり",
            "nihongo": "はじまり",
            "vietnam": "Sự bắt đầu",
            "hanviet": "THỦY"
        },
        {
            "kanji": "終わり",
            "nihongo": "おわり",
            "vietnam": "Sự kết thúc",
            "hanviet": "CHUNG"
        },
        {
            "kanji": "戻り",
            "nihongo": "もどり",
            "vietnam": "Trở lại",
            "hanviet": "LỆ"
        },
        {
            "kanji": "別れ",
            "nihongo": "わかれ",
            "vietnam": "Chia ra",
            "hanviet": "BIỆT"
        },
        {
            "kanji": "喜び",
            "nihongo": "よろこび",
            "vietnam": "Phấn khởi, vui mừng",
            "hanviet": "HỶ"
        },
        {
            "kanji": "楽しみ",
            "nihongo": "たのしみ",
            "vietnam": "Vui vẻ",
            "hanviet": "LẠC"
        },
        {
            "kanji": "笑い",
            "nihongo": "わらい",
            "vietnam": "Cười, tiếng cười",
            "hanviet": "TIẾU"
        },
        {
            "kanji": "驚き",
            "nihongo": "おどろき",
            "vietnam": "Sự ngạc nhiên",
            "hanviet": "KINH"
        },
        {
            "kanji": "怒り",
            "nihongo": "いかり",
            "vietnam": "Sự tức giận",
            "hanviet": "NỘ"
        },
        {
            "kanji": "悲しみ",
            "nihongo": "かなしみ",
            "vietnam": "Sự buồn đau",
            "hanviet": "BI"
        }
    ],
    "bai3": [
        {
            "kanji": "幸せな",
            "nihongo": "しあわせな",
            "vietnam": "Hạnh phúc",
            "hanviet": "HẠNH"
        },
        {
            "kanji": "得意な",
            "nihongo": "とくいな",
            "vietnam": "Giỏi, tự hào, tự mãn",
            "hanviet": "ĐẮC Ý"
        },
        {
            "kanji": "苦手な",
            "nihongo": "にがてな",
            "vietnam": "Kém, yếu, không thoải mái",
            "hanviet": "KHỔ THỦ"
        },
        {
            "kanji": "熱心な",
            "nihongo": "ねっしな",
            "vietnam": "Say mê, nhiệt tình",
            "hanviet": "NHIỆT TÂM"
        },
        {
            "kanji": "夢中な",
            "nihongo": "むちゅうな",
            "vietnam": "Say sưa, miệt mài",
            "hanviet": "MỘNG TRUNG"
        },
        {
            "kanji": "退屈な",
            "nihongo": "たいくつな",
            "vietnam": "Buồn tẻ",
            "hanviet": "THOÁI QUẬT"
        },
        {
            "kanji": "健康な",
            "nihongo": "けんこうな",
            "vietnam": "Khỏe mạnh",
            "hanviet": "KIỆN KHANG"
        },
        {
            "kanji": "苦しい",
            "nihongo": "くるしい",
            "vietnam": "Khổ cực, đau đớn",
            "hanviet": "KHỔ"
        },
        {
            "kanji": "平気な",
            "nihongo": "へいきな",
            "vietnam": "Bình thản, bình tĩnh",
            "hanviet": "BÌNH KHÍ"
        },
        {
            "kanji": "悔しい",
            "nihongo": "くやしい",
            "vietnam": "Tiếc nuối, cay cú",
            "hanviet": "HỐI"
        },
        {
            "kanji": "うらやましい",
            "nihongo": "うらやましい",
            "vietnam": "Ghen tỵ",
            "hanviet": "—"
        },
        {
            "kanji": "かゆい",
            "nihongo": "かゆい",
            "vietnam": "Ngứa",
            "hanviet": "—"
        },
        {
            "kanji": "おとなしい",
            "nihongo": "おとなしい",
            "vietnam": "Trầm tính, dịu dàng, ít nói",
            "hanviet": "—"
        },
        {
            "kanji": "我慢強い",
            "nihongo": "がまんづよい",
            "vietnam": "Kiên trì, nhẫn nại, sức chịu đựng cao",
            "hanviet": "NGÃ MẠN CƯỜNG"
        },
        {
            "kanji": "正直な",
            "nihongo": "しょうじきな",
            "vietnam": "Trung thực",
            "hanviet": "CHÍNH TRỰC"
        },
        {
            "kanji": "けちな",
            "nihongo": "けちな",
            "vietnam": "Ky bo, keo kiệt",
            "hanviet": "—"
        },
        {
            "kanji": "わがままな",
            "nihongo": "わがままな",
            "vietnam": "Ích kỷ",
            "hanviet": "—"
        },
        {
            "kanji": "積極的な",
            "nihongo": "せっきょくてきな",
            "vietnam": "Có tính tích cực, chủ động",
            "hanviet": "TÍCH CỰC ĐÍCH"
        },
        {
            "kanji": "消極的な",
            "nihongo": "しょうきょくてきな",
            "vietnam": "Có tính tiêu cực, thụ động",
            "hanviet": "TIÊU CỰC ĐÍCH"
        },
        {
            "kanji": "満足な",
            "nihongo": "まんぞくな",
            "vietnam": "Thỏa mãn, hài lòng",
            "hanviet": "MÃN TÚC"
        },
        {
            "kanji": "不満な",
            "nihongo": "ふまんな",
            "vietnam": "Bất mãn, không hài lòng",
            "hanviet": "BẤT MÃN"
        },
        {
            "kanji": "不安な",
            "nihongo": "ふあんな",
            "vietnam": "Lo lắng, bất an",
            "hanviet": "BẤT AN"
        },
        {
            "kanji": "大変な",
            "nihongo": "たいへんな",
            "vietnam": "Khó khăn, kinh khủng",
            "hanviet": "ĐẠI BIẾN"
        },
        {
            "kanji": "無理な",
            "nihongo": "むりな",
            "vietnam": "Không thể làm được, quá sức",
            "hanviet": "VÔ LÝ"
        },
        {
            "kanji": "不注意な",
            "nihongo": "ふちゅういな",
            "vietnam": "Không chú ý",
            "hanviet": "BẤT CHÚ Ý"
        },
        {
            "kanji": "楽な",
            "nihongo": "らくな",
            "vietnam": "Dễ dàng, thoải mái",
            "hanviet": "LẠC"
        },
        {
            "kanji": "面倒な",
            "nihongo": "めんどうな",
            "vietnam": "Rắc rối, phiền toái",
            "hanviet": "DIỆN ĐẢO"
        },
        {
            "kanji": "失礼な",
            "nihongo": "しつれいな",
            "vietnam": "Thất lễ, thô lỗ",
            "hanviet": "THẤT LỄ"
        },
        {
            "kanji": "当然な",
            "nihongo": "とうぜんな",
            "vietnam": "Đương nhiên",
            "hanviet": "ĐƯƠNG NHIÊN"
        },
        {
            "kanji": "意外な",
            "nihongo": "いがいな",
            "vietnam": "Không ngờ",
            "hanviet": "Ý NGOẠI"
        },
        {
            "kanji": "結構な",
            "nihongo": "けっこうな",
            "vietnam": "Tốt, ổn, đủ rồi",
            "hanviet": "KẾT CẤU"
        },
        {
            "kanji": "派手な",
            "nihongo": "はでな",
            "vietnam": "Lòe loẹt, màu mè",
            "hanviet": "PHÁI THỦ"
        },
        {
            "kanji": "地味な",
            "nihongo": "じみな",
            "vietnam": "Đơn điệu, giản dị",
            "hanviet": "ĐỊA VỊ"
        },
        {
            "kanji": "おしゃれな",
            "nihongo": "おしゃれな",
            "vietnam": "Sành điệu, hợp thời trang",
            "hanviet": "—"
        },
        {
            "kanji": "変な",
            "nihongo": "へんな",
            "vietnam": "Kỳ lạ, dị",
            "hanviet": "BIẾN"
        },
        {
            "kanji": "不思議な",
            "nihongo": "ふしぎな",
            "vietnam": "Kỳ lạ, khó hiểu, kỳ diệu",
            "hanviet": "BẤT TƯ NGHỊ"
        },
        {
            "kanji": "ましな",
            "nihongo": "ましな",
            "vietnam": "Tốt hơn, thích hợp hơn",
            "hanviet": "—"
        },
        {
            "kanji": "むだな",
            "nihongo": "むだな",
            "vietnam": "Vô ích, lãng phí",
            "hanviet": "—"
        },
        {
            "kanji": "自由な",
            "nihongo": "じゆうな",
            "vietnam": "Tự do",
            "hanviet": "TỰ DO"
        },
        {
            "kanji": "不自由な",
            "nihongo": "ふじゆうな",
            "vietnam": "Không tự do, không thuận tiện, (cơ thể) tàn tật",
            "hanviet": "BẤT TỰ DO"
        },
        {
            "kanji": "暖まる/温まる",
            "nihongo": "あたたまる",
            "vietnam": "Ấm lên",
            "hanviet": "NOÃN/ÔN"
        },
        {
            "kanji": "暖める/温める",
            "nihongo": "あたためる",
            "vietnam": "Làm ấm",
            "hanviet": "NOÃN/ÔN"
        },
        {
            "kanji": "高まる",
            "nihongo": "たかまる",
            "vietnam": "Tăng lên, cao lên",
            "hanviet": "CAO"
        },
        {
            "kanji": "高める",
            "nihongo": "たかめる",
            "vietnam": "Làm cho tăng lên, cao lên",
            "hanviet": "CAO"
        },
        {
            "kanji": "強まる",
            "nihongo": "つよまる",
            "vietnam": "Mạnh lên",
            "hanviet": "CƯỜNG"
        },
        {
            "kanji": "強める",
            "nihongo": "つよめる",
            "vietnam": "Làm mạnh, tăng cường",
            "hanviet": "CƯỜNG"
        },
        {
            "kanji": "弱まる",
            "nihongo": "よわまる",
            "vietnam": "Yếu đi, giảm",
            "hanviet": "NHƯỢC"
        },
        {
            "kanji": "弱める",
            "nihongo": "よわめる",
            "vietnam": "Làm suy yếu",
            "hanviet": "NHƯỢC"
        },
        {
            "kanji": "広まる",
            "nihongo": "ひろまる",
            "vietnam": "Lan tràn, mở rộng",
            "hanviet": "QUẢNG"
        },
        {
            "kanji": "広める",
            "nihongo": "ひろめる",
            "vietnam": "Làm rộng ra, làm cho phổ biến",
            "hanviet": "QUẢNG"
        },
        {
            "kanji": "深まる",
            "nihongo": "ふかまる",
            "vietnam": "Sâu",
            "hanviet": "THÂM"
        },
        {
            "kanji": "深める",
            "nihongo": "ふかめる",
            "vietnam": "Làm sâu thêm, làm sâu sắc",
            "hanviet": "THÂM"
        }
    ],
    "bai4": [
        {
            "kanji": "世話",
            "nihongo": "せわ",
            "vietnam": "Chăm sóc, hỗ trợ",
            "hanviet": "THẾ THOẠI"
        },
        {
            "kanji": "家庭",
            "nihongo": "かてい",
            "vietnam": "Nhà, gia đình",
            "hanviet": "GIA ĐÌNH"
        },
        {
            "kanji": "協力",
            "nihongo": "きょうりょく",
            "vietnam": "Hợp tác, hiệp lực",
            "hanviet": "HIỆP LỰC"
        },
        {
            "kanji": "感謝",
            "nihongo": "かんしゃ",
            "vietnam": "Biết ơn, cảm tạ",
            "hanviet": "CẢM TẠ"
        },
        {
            "kanji": "礼",
            "nihongo": "れい",
            "vietnam": "Lời cảm ơn, sự biết ơn",
            "hanviet": "LỄ"
        },
        {
            "kanji": "詫び",
            "nihongo": "わび",
            "vietnam": "Lời xin lỗi, tạ lỗi",
            "hanviet": "SÁ"
        },
        {
            "kanji": "おじぎ",
            "nihongo": "おじぎ",
            "vietnam": "Sự cúi chào",
            "hanviet": "—"
        },
        {
            "kanji": "握手",
            "nihongo": "あくしゅ",
            "vietnam": "Bắt tay",
            "hanviet": "ÁC THỦ"
        },
        {
            "kanji": "意地悪",
            "nihongo": "いじわる",
            "vietnam": "Xấu tính",
            "hanviet": "Ý ĐỊA ÁC"
        },
        {
            "kanji": "いたずら",
            "nihongo": "いたずら",
            "vietnam": "Nghịch ngợm, giễu cợt",
            "hanviet": "—"
        },
        {
            "kanji": "節約",
            "nihongo": "せつやく",
            "vietnam": "Sự tiết kiệm",
            "hanviet": "TIẾT ƯỚC"
        },
        {
            "kanji": "経営",
            "nihongo": "けいえい",
            "vietnam": "Quản lý, kinh doanh",
            "hanviet": "KINH DOANH"
        },
        {
            "kanji": "反省",
            "nihongo": "はんせい",
            "vietnam": "Kiểm điểm, xem xét lại",
            "hanviet": "PHÀN TỈNH"
        },
        {
            "kanji": "実行",
            "nihongo": "じっこう",
            "vietnam": "Thực hiện",
            "hanviet": "THỰC HÀNH"
        },
        {
            "kanji": "進歩",
            "nihongo": "しんぽ",
            "vietnam": "Tiến bộ, tiến triển",
            "hanviet": "TIẾN BỘ"
        },
        {
            "kanji": "変化",
            "nihongo": "へんか",
            "vietnam": "Thay đổi, biến đổi",
            "hanviet": "BIẾN HÓA"
        },
        {
            "kanji": "発達",
            "nihongo": "はったつ",
            "vietnam": "Phát đạt, phát triển",
            "hanviet": "PHÁT ĐẠT"
        },
        {
            "kanji": "体力",
            "nihongo": "たいりょく",
            "vietnam": "Thể lực",
            "hanviet": "THỂ LỰC"
        },
        {
            "kanji": "出場",
            "nihongo": "しゅつじょう",
            "vietnam": "Tham gia",
            "hanviet": "XUẤT TRƯỜNG"
        },
        {
            "kanji": "活躍",
            "nihongo": "かつやく",
            "vietnam": "Hoạt động, năng nổ, tích cực",
            "hanviet": "HOẠT DƯỢC"
        },
        {
            "kanji": "競争",
            "nihongo": "きょうそう",
            "vietnam": "Cạnh tranh, thi đấu",
            "hanviet": "CẠNH TRANH"
        },
        {
            "kanji": "応援",
            "nihongo": "おうえん",
            "vietnam": "Hỗ trợ, cổ vũ",
            "hanviet": "ỨNG VIỆN"
        },
        {
            "kanji": "拍手",
            "nihongo": "はくしゅ",
            "vietnam": "Vỗ tay",
            "hanviet": "PHÁCH THỦ"
        },
        {
            "kanji": "人気",
            "nihongo": "にんき",
            "vietnam": "Phổ biến, được yêu thích",
            "hanviet": "NHÂN KHÍ"
        },
        {
            "kanji": "うわさ",
            "nihongo": "うわさ",
            "vietnam": "Tin đồn",
            "hanviet": "—"
        },
        {
            "kanji": "情報",
            "nihongo": "じょうほう",
            "vietnam": "Tin tức, thông tin",
            "hanviet": "TÌNH BÁO"
        },
        {
            "kanji": "交換",
            "nihongo": "こうかん",
            "vietnam": "Trao đổi, thay thế",
            "hanviet": "GIAO HOÁN"
        },
        {
            "kanji": "流行",
            "nihongo": "りゅうこう",
            "vietnam": "Thịnh hành, phổ biến, lan tràn",
            "hanviet": "LƯU HÀNH"
        },
        {
            "kanji": "宣伝",
            "nihongo": "せんでん",
            "vietnam": "Tuyên truyền, công khai",
            "hanviet": "TUYÊN TRUYỀN"
        },
        {
            "kanji": "広告",
            "nihongo": "こうこく",
            "vietnam": "Quảng cáo",
            "hanviet": "QUẢNG CÁO"
        },
        {
            "kanji": "注目",
            "nihongo": "ちゅうもく",
            "vietnam": "Sự chú ý, để ý",
            "hanviet": "CHÚ MỤC"
        },
        {
            "kanji": "通訳",
            "nihongo": "つうやく",
            "vietnam": "Phiên dịch, người phiên dịch",
            "hanviet": "THÔNG DỊCH"
        },
        {
            "kanji": "翻訳",
            "nihongo": "ほんやく",
            "vietnam": "Biên dịch",
            "hanviet": "PHIÊN DỊCH"
        },
        {
            "kanji": "伝言",
            "nihongo": "でんごん",
            "vietnam": "Lời nhắn",
            "hanviet": "TRUYỀN NGÔN"
        },
        {
            "kanji": "報告",
            "nihongo": "ほうこく",
            "vietnam": "Báo cáo",
            "hanviet": "BÁO CÁO"
        },
        {
            "kanji": "録画",
            "nihongo": "ろくが",
            "vietnam": "Ghi hình",
            "hanviet": "LỤC HỌA"
        },
        {
            "kanji": "混雑",
            "nihongo": "こんざつ",
            "vietnam": "Đông đúc, hỗn loạn",
            "hanviet": "HỖN TẠP"
        },
        {
            "kanji": "渋滞",
            "nihongo": "じゅうたい",
            "vietnam": "Tắc nghẽn",
            "hanviet": "SÁP TRỆ"
        },
        {
            "kanji": "衝突",
            "nihongo": "しょうとつ",
            "vietnam": "Va chạm, xung đột",
            "hanviet": "XUNG ĐỘT"
        },
        {
            "kanji": "被害",
            "nihongo": "ひがい",
            "vietnam": "Thiệt hại",
            "hanviet": "BỊ HẠI"
        },
        {
            "kanji": "事故",
            "nihongo": "じこ",
            "vietnam": "Tai nạn",
            "hanviet": "SỰ CỐ"
        },
        {
            "kanji": "事件",
            "nihongo": "じけん",
            "vietnam": "Sự việc",
            "hanviet": "SỰ KIỆN"
        },
        {
            "kanji": "故障",
            "nihongo": "こしょう",
            "vietnam": "Hỏng hóc (máy móc)",
            "hanviet": "CỐ CHƯỚNG"
        },
        {
            "kanji": "修理",
            "nihongo": "しゅうり",
            "vietnam": "Sửa chữa",
            "hanviet": "TU LÝ"
        },
        {
            "kanji": "停電",
            "nihongo": "ていでん",
            "vietnam": "Mất điện",
            "hanviet": "ĐÌNH ĐIỆN"
        },
        {
            "kanji": "調子",
            "nihongo": "ちょうし",
            "vietnam": "Tình trạng, âm điệu",
            "hanviet": "ĐIỀU TỬ"
        },
        {
            "kanji": "緊張",
            "nihongo": "きんちょう",
            "vietnam": "Căng thẳng, lo lắng",
            "hanviet": "KHẨN TRƯƠNG"
        },
        {
            "kanji": "自信",
            "nihongo": "じしん",
            "vietnam": "Tự tin",
            "hanviet": "TỰ TÍN"
        },
        {
            "kanji": "自慢",
            "nihongo": "じまん",
            "vietnam": "Tự hào, khoe khoang",
            "hanviet": "TỰ MẠN"
        },
        {
            "kanji": "感心",
            "nihongo": "かんしん",
            "vietnam": "Cảm phục, ngưỡng mộ",
            "hanviet": "CẢM TÂM"
        },
        {
            "kanji": "感動",
            "nihongo": "かんどう",
            "vietnam": "Bị xúc động, cảm động",
            "hanviet": "CẢM ĐỘNG"
        },
        {
            "kanji": "興奮",
            "nihongo": "こうふん",
            "vietnam": "Hưng phấn",
            "hanviet": "HƯNG PHẤN"
        },
        {
            "kanji": "感想",
            "nihongo": "かんそう",
            "vietnam": "Cảm tưởng",
            "hanviet": "CẢM TƯỞNG"
        },
        {
            "kanji": "予想",
            "nihongo": "よそう",
            "vietnam": "Dự đoán",
            "hanviet": "DỰ TƯỞNG"
        },
        {
            "kanji": "専門",
            "nihongo": "せんもん",
            "vietnam": "Chuyên môn",
            "hanviet": "CHUYÊN MÔN"
        },
        {
            "kanji": "研究",
            "nihongo": "けんきゅう",
            "vietnam": "Nghiên cứu",
            "hanviet": "NGHIÊN CỨU"
        },
        {
            "kanji": "調査",
            "nihongo": "ちょうさ",
            "vietnam": "Điều tra, khảo sát",
            "hanviet": "ĐIỀU TRA"
        },
        {
            "kanji": "原因",
            "nihongo": "げんいん",
            "vietnam": "Nguyên nhân",
            "hanviet": "NGUYÊN NHÂN"
        },
        {
            "kanji": "結果",
            "nihongo": "けっか",
            "vietnam": "Kết quả",
            "hanviet": "KẾT QUẢ"
        },
        {
            "kanji": "解決",
            "nihongo": "かいけつ",
            "vietnam": "Giải quyết",
            "hanviet": "GIẢI QUYẾT"
        },
        {
            "kanji": "確認",
            "nihongo": "かくにん",
            "vietnam": "Xác nhận",
            "hanviet": "XÁC NHẬN"
        },
        {
            "kanji": "利用",
            "nihongo": "りよう",
            "vietnam": "Sử dụng, khai thác",
            "hanviet": "LỢI DỤNG"
        },
        {
            "kanji": "理解",
            "nihongo": "りかい",
            "vietnam": "Hiểu",
            "hanviet": "LÝ GIẢI"
        },
        {
            "kanji": "発見",
            "nihongo": "はっけん",
            "vietnam": "Khám phá, tìm thấy, phát hiện",
            "hanviet": "PHÁT KIẾN"
        },
        {
            "kanji": "発明",
            "nihongo": "はつめい",
            "vietnam": "Phát minh",
            "hanviet": "PHÁT MINH"
        },
        {
            "kanji": "関係",
            "nihongo": "かんけい",
            "vietnam": "Quan hệ",
            "hanviet": "QUAN HỆ"
        },
        {
            "kanji": "団体",
            "nihongo": "だんたい",
            "vietnam": "Nhóm, đoàn thể",
            "hanviet": "ĐOÀN THỂ"
        },
        {
            "kanji": "選挙",
            "nihongo": "せんきょ",
            "vietnam": "Cuộc bầu cử",
            "hanviet": "TUYỂN CỬ"
        },
        {
            "kanji": "税金",
            "nihongo": "ぜいきん",
            "vietnam": "Thuế",
            "hanviet": "THUẾ KIM"
        },
        {
            "kanji": "責任",
            "nihongo": "せきにん",
            "vietnam": "Trách nhiệm",
            "hanviet": "TRÁCH NGHIỆM"
        },
        {
            "kanji": "書類",
            "nihongo": "しょるい",
            "vietnam": "Tài liệu, hồ sơ, giấy tờ",
            "hanviet": "THƯ LOẠI"
        },
        {
            "kanji": "題名",
            "nihongo": "だいめい",
            "vietnam": "Nhan đề, tên (sách...)",
            "hanviet": "ĐỀ DANH"
        },
        {
            "kanji": "条件",
            "nihongo": "じょうけん",
            "vietnam": "Điều kiện",
            "hanviet": "ĐIỀU KIỆN"
        },
        {
            "kanji": "締め切り",
            "nihongo": "しめきり",
            "vietnam": "Hạn cuối",
            "hanviet": "ĐẾ THIẾT"
        },
        {
            "kanji": "期間",
            "nihongo": "きかん",
            "vietnam": "Thời hạn",
            "hanviet": "KỲ GIAN"
        },
        {
            "kanji": "倍",
            "nihongo": "ばい",
            "vietnam": "Gấp đôi, lần",
            "hanviet": "BỘI"
        },
        {
            "kanji": "くじ",
            "nihongo": "くじ",
            "vietnam": "Lá thăm, xổ số",
            "hanviet": "—"
        },
        {
            "kanji": "近道",
            "nihongo": "ちかみち",
            "vietnam": "Đường tắt",
            "hanviet": "CẬN ĐẠO"
        },
        {
            "kanji": "中心",
            "nihongo": "ちゅうしん",
            "vietnam": "Trung tâm",
            "hanviet": "TRUNG TÂM"
        },
        {
            "kanji": "辺り",
            "nihongo": "あたり",
            "vietnam": "Xung quanh, vùng lân cận",
            "hanviet": "BIÊN"
        },
        {
            "kanji": "周り/回り",
            "nihongo": "まわり",
            "vietnam": "Vòng quanh, xung quanh",
            "hanviet": "CHU HỒI"
        },
        {
            "kanji": "穴",
            "nihongo": "あな",
            "vietnam": "Lỗ",
            "hanviet": "HUYỆT"
        },
        {
            "kanji": "列",
            "nihongo": "れつ",
            "vietnam": "Hàng, dòng",
            "hanviet": "LIỆT"
        },
        {
            "kanji": "幅",
            "nihongo": "はば",
            "vietnam": "Chiều rộng, phạm vi",
            "hanviet": "PHÚC"
        },
        {
            "kanji": "範囲",
            "nihongo": "はんい",
            "vietnam": "Phạm vi",
            "hanviet": "PHẠM VI"
        },
        {
            "kanji": "内容",
            "nihongo": "ないよう",
            "vietnam": "Nội dung",
            "hanviet": "NỘI DUNG"
        },
        {
            "kanji": "中身",
            "nihongo": "なかみ",
            "vietnam": "Bên trong, nội dung",
            "hanviet": "TRUNG THÂN"
        },
        {
            "kanji": "特徴",
            "nihongo": "とくちょう",
            "vietnam": "Đặc trưng",
            "hanviet": "ĐẶC TRƯNG"
        },
        {
            "kanji": "普通",
            "nihongo": "ふつう",
            "vietnam": "Bình thường, thông thường",
            "hanviet": "PHỔ THÔNG"
        },
        {
            "kanji": "当たり前",
            "nihongo": "あたりまえ",
            "vietnam": "Dĩ nhiên, đương nhiên",
            "hanviet": "ĐƯƠNG TIỀN"
        },
        {
            "kanji": "偽",
            "nihongo": "にせ",
            "vietnam": "Giả",
            "hanviet": "NGỤY"
        },
        {
            "kanji": "別",
            "nihongo": "べつ",
            "vietnam": "Khác nhau, riêng biệt",
            "hanviet": "BIỆT"
        },
        {
            "kanji": "国籍",
            "nihongo": "こくせき",
            "vietnam": "Quốc tịch",
            "hanviet": "QUỐC TỊCH"
        },
        {
            "kanji": "東洋",
            "nihongo": "とうよう",
            "vietnam": "Phương Đông",
            "hanviet": "ĐÔNG DƯƠNG"
        },
        {
            "kanji": "西洋",
            "nihongo": "せいよう",
            "vietnam": "Phương Tây",
            "hanviet": "TÂY DƯƠNG"
        },
        {
            "kanji": "国際",
            "nihongo": "こくさい",
            "vietnam": "Quốc tế",
            "hanviet": "QUỐC TẾ"
        },
        {
            "kanji": "自然",
            "nihongo": "しぜん",
            "vietnam": "Tự nhiên",
            "hanviet": "TỰ NHIÊN"
        },
        {
            "kanji": "景色",
            "nihongo": "けしき",
            "vietnam": "Phong cảnh, cảnh sắc",
            "hanviet": "CẢNH SẮC"
        },
        {
            "kanji": "宗教",
            "nihongo": "しゅうきょう",
            "vietnam": "Tôn giáo",
            "hanviet": "TÔNG GIÁO"
        },
        {
            "kanji": "愛",
            "nihongo": "あい",
            "vietnam": "Tình yêu",
            "hanviet": "ÁI"
        }
    ],
    "bai5": [
        {
            "kanji": "届く",
            "nihongo": "とどく",
            "vietnam": "Được gửi/ giao tới",
            "hanviet": "GIỚI"
        },
        {
            "kanji": "届ける",
            "nihongo": "とどける",
            "vietnam": "Giao đến, gửi đến",
            "hanviet": "GIỚI"
        },
        {
            "kanji": "かく",
            "nihongo": "かく",
            "vietnam": "Đổ/ toát mồ hôi, gãi (đầu),...",
            "hanviet": "—"
        },
        {
            "kanji": "つかむ",
            "nihongo": "つかむ",
            "vietnam": "Bắt, tóm",
            "hanviet": "—"
        },
        {
            "kanji": "握る",
            "nihongo": "にぎる",
            "vietnam": "Nắm",
            "hanviet": "ÁC"
        },
        {
            "kanji": "押さえる",
            "nihongo": "おさえる",
            "vietnam": "Nắm bắt, giữ",
            "hanviet": "ÁP"
        },
        {
            "kanji": "近づく",
            "nihongo": "ちかづく",
            "vietnam": "Lại gần",
            "hanviet": "CẬN"
        },
        {
            "kanji": "近づける",
            "nihongo": "ちかづける",
            "vietnam": "Mang, đưa đến gần",
            "hanviet": "CẬN"
        },
        {
            "kanji": "合う",
            "nihongo": "あう",
            "vietnam": "Gặp, hợp, đúng",
            "hanviet": "HỢP"
        },
        {
            "kanji": "合わせる",
            "nihongo": "あわせる",
            "vietnam": "Hợp (sức), chỉnh (đồng hồ)",
            "hanviet": "HỢP"
        },
        {
            "kanji": "当たる",
            "nihongo": "あたる",
            "vietnam": "Trúng, đúng",
            "hanviet": "ĐƯƠNG"
        },
        {
            "kanji": "当てる",
            "nihongo": "あてる",
            "vietnam": "(Đánh, bắn, đoán) trúng",
            "hanviet": "ĐƯƠNG"
        },
        {
            "kanji": "比べる",
            "nihongo": "くらべる",
            "vietnam": "So sánh",
            "hanviet": "TỈ"
        },
        {
            "kanji": "似合う",
            "nihongo": "にあう",
            "vietnam": "Hợp, vừa",
            "hanviet": "TỰ HỢP"
        },
        {
            "kanji": "似る",
            "nihongo": "にる",
            "vietnam": "Giống",
            "hanviet": "TỰ"
        },
        {
            "kanji": "似せる",
            "nihongo": "にせる",
            "vietnam": "Bắt chước, mô phỏng",
            "hanviet": "TỰ"
        },
        {
            "kanji": "分かれる",
            "nihongo": "わかれる",
            "vietnam": "Chia",
            "hanviet": "PHÂN"
        },
        {
            "kanji": "分ける",
            "nihongo": "わける",
            "vietnam": "Chia, tách",
            "hanviet": "PHÂN"
        },
        {
            "kanji": "足す",
            "nihongo": "たす",
            "vietnam": "Cộng, thêm",
            "hanviet": "TÚC"
        },
        {
            "kanji": "引く",
            "nihongo": "ひく",
            "vietnam": "Trừ, bớt, kéo, dẫn",
            "hanviet": "DẪN"
        },
        {
            "kanji": "増える",
            "nihongo": "ふえる",
            "vietnam": "Tăng lên, gia tăng",
            "hanviet": "TĂNG"
        },
        {
            "kanji": "増やす",
            "nihongo": "ふやす",
            "vietnam": "Làm tăng thêm",
            "hanviet": "TĂNG"
        },
        {
            "kanji": "減る",
            "nihongo": "へる",
            "vietnam": "Giảm",
            "hanviet": "GIẢM"
        },
        {
            "kanji": "減らす",
            "nihongo": "へらす",
            "vietnam": "Cắt giảm",
            "hanviet": "GIẢM"
        },
        {
            "kanji": "変わる",
            "nihongo": "かわる",
            "vietnam": "Thay đổi, biến đổi",
            "hanviet": "BIẾN"
        },
        {
            "kanji": "変える",
            "nihongo": "かえる",
            "vietnam": "Đổi",
            "hanviet": "BIẾN"
        },
        {
            "kanji": "替わる/代わる/換わる",
            "nihongo": "かわる",
            "vietnam": "Thay đổi, thay thế",
            "hanviet": "THẾ/ ĐẠI/ HOÁN"
        },
        {
            "kanji": "替える/代える/換える",
            "nihongo": "かえる",
            "vietnam": "Làm thay đổi, thay thế",
            "hanviet": "THẾ/ ĐẠI/ HOÁN"
        },
        {
            "kanji": "返る",
            "nihongo": "かえる",
            "vietnam": "Được trả lại",
            "hanviet": "PHẢN"
        },
        {
            "kanji": "返す",
            "nihongo": "かえす",
            "vietnam": "Trả lại",
            "hanviet": "PHẢN"
        },
        {
            "kanji": "譲る",
            "nihongo": "ゆずる",
            "vietnam": "Bàn giao, chuyển nhượng",
            "hanviet": "NHƯỢNG"
        },
        {
            "kanji": "助かる",
            "nihongo": "たすかる",
            "vietnam": "Được cứu giúp (sống sót), có lợi, có ích",
            "hanviet": "TRỢ"
        },
        {
            "kanji": "助ける",
            "nihongo": "たすける",
            "vietnam": "Cứu, giúp",
            "hanviet": "TRỢ"
        },
        {
            "kanji": "いじめる",
            "nihongo": "いじめる",
            "vietnam": "Bắt nạt, ăn hiếp, chọc ghẹo",
            "hanviet": "—"
        },
        {
            "kanji": "だます",
            "nihongo": "だます",
            "vietnam": "Lừa bịp",
            "hanviet": "—"
        },
        {
            "kanji": "盗む",
            "nihongo": "ぬすむ",
            "vietnam": "Ăn cắp, trộm",
            "hanviet": "ĐẠO"
        },
        {
            "kanji": "刺さる",
            "nihongo": "ささる",
            "vietnam": "Mắc, hóc, đâm",
            "hanviet": "THỨ"
        },
        {
            "kanji": "刺す",
            "nihongo": "さす",
            "vietnam": "Cắn, hút, chích, châm, thọc",
            "hanviet": "THỨ"
        },
        {
            "kanji": "殺す",
            "nihongo": "ころす",
            "vietnam": "Giết, sát hại",
            "hanviet": "SÁT"
        },
        {
            "kanji": "隠れる",
            "nihongo": "かくれる",
            "vietnam": "Trốn, nấp, núp",
            "hanviet": "ẨN"
        },
        {
            "kanji": "隠す",
            "nihongo": "かくす",
            "vietnam": "Bao bọc, che giấu, che đậy",
            "hanviet": "ẨN"
        },
        {
            "kanji": "埋まる",
            "nihongo": "うまる",
            "vietnam": "Bị chôn, lấp",
            "hanviet": "MAI"
        },
        {
            "kanji": "埋める",
            "nihongo": "うめる",
            "vietnam": "Chôn lấp",
            "hanviet": "MAI"
        },
        {
            "kanji": "囲む",
            "nihongo": "かこむ",
            "vietnam": "Bao quanh, vây quanh",
            "hanviet": "VI"
        },
        {
            "kanji": "詰まる",
            "nihongo": "つまる",
            "vietnam": "Bị tắc, bị nghẽn, chật, kín",
            "hanviet": "CẬT"
        },
        {
            "kanji": "詰める",
            "nihongo": "つめる",
            "vietnam": "Chất, nhét vào, rút ngắn",
            "hanviet": "CẬT"
        },
        {
            "kanji": "開く",
            "nihongo": "ひらく",
            "vietnam": "Mở, tổ chức",
            "hanviet": "KHAI"
        },
        {
            "kanji": "閉じる",
            "nihongo": "とじる",
            "vietnam": "Đóng",
            "hanviet": "BẾ"
        },
        {
            "kanji": "飛ぶ",
            "nihongo": "とぶ",
            "vietnam": "Bay, biến mất",
            "hanviet": "PHI"
        },
        {
            "kanji": "飛ばす",
            "nihongo": "とばす",
            "vietnam": "Bắn, phóng, làm cho bay, bỏ qua",
            "hanviet": "PHI"
        },
        {
            "kanji": "振る",
            "nihongo": "ふる",
            "vietnam": "Vẫy, lắc, rắc, từ chối",
            "hanviet": "CHẤN"
        },
        {
            "kanji": "めくる",
            "nihongo": "めくる",
            "vietnam": "Lật lên",
            "hanviet": "—"
        },
        {
            "kanji": "見かける",
            "nihongo": "みかける",
            "vietnam": "Thấy, tình cờ gặp",
            "hanviet": "KIẾN"
        },
        {
            "kanji": "確かめる",
            "nihongo": "たしかめる",
            "vietnam": "Xác nhận, làm cho rõ ràng",
            "hanviet": "XÁC"
        },
        {
            "kanji": "試す",
            "nihongo": "ためす",
            "vietnam": "Thử nghiệm",
            "hanviet": "THÍ"
        },
        {
            "kanji": "繰り返す",
            "nihongo": "くりかえす",
            "vietnam": "Lặp lại",
            "hanviet": "SÀO PHẢN"
        },
        {
            "kanji": "訳す",
            "nihongo": "やくす",
            "vietnam": "Dịch",
            "hanviet": "DỊCH"
        },
        {
            "kanji": "行う",
            "nihongo": "おこなう",
            "vietnam": "Tổ chức",
            "hanviet": "HÀNH"
        },
        {
            "kanji": "間違う",
            "nihongo": "まちがう",
            "vietnam": "Lỗi, nhầm lẫn",
            "hanviet": "GIAN VI"
        },
        {
            "kanji": "間違える",
            "nihongo": "まちがえる",
            "vietnam": "Sai, mắc lỗi",
            "hanviet": "GIAN VI"
        },
        {
            "kanji": "許す",
            "nihongo": "ゆるす",
            "vietnam": "Tha thứ, cho phép",
            "hanviet": "HỨA"
        },
        {
            "kanji": "慣れる",
            "nihongo": "なれる",
            "vietnam": "Làm quen, quen với",
            "hanviet": "QUÁN"
        },
        {
            "kanji": "慣らす",
            "nihongo": "ならす",
            "vietnam": "Làm cho quen",
            "hanviet": "QUÁN"
        },
        {
            "kanji": "立つ",
            "nihongo": "たつ",
            "vietnam": "Đứng",
            "hanviet": "LẬP"
        },
        {
            "kanji": "立てる",
            "nihongo": "たてる",
            "vietnam": "Dựng đứng, lập (kế hoạch)",
            "hanviet": "LẬP"
        },
        {
            "kanji": "建つ",
            "nihongo": "たつ",
            "vietnam": "Được xây dựng, dựng lên",
            "hanviet": "KIẾN"
        },
        {
            "kanji": "建てる",
            "nihongo": "たてる",
            "vietnam": "Xây dựng",
            "hanviet": "KIẾN"
        },
        {
            "kanji": "育つ",
            "nihongo": "そだつ",
            "vietnam": "Lớn lên, phát triển, được đào tạo",
            "hanviet": "DỤC"
        },
        {
            "kanji": "育てる",
            "nihongo": "そだてる",
            "vietnam": "Nuôi, chăm sóc (hoa), nuôi dạy",
            "hanviet": "DỤC"
        },
        {
            "kanji": "生える",
            "nihongo": "はえる",
            "vietnam": "Mọc, lớn lên, phát triển",
            "hanviet": "SINH"
        },
        {
            "kanji": "生やす",
            "nihongo": "はやす",
            "vietnam": "Làm mọc, nuôi mọc",
            "hanviet": "SINH"
        },
        {
            "kanji": "汚れる",
            "nihongo": "よごれる",
            "vietnam": "Vấy bẩn, bị bẩn",
            "hanviet": "Ô"
        },
        {
            "kanji": "汚す",
            "nihongo": "よごす",
            "vietnam": "Làm dơ, làm bẩn",
            "hanviet": "Ô"
        },
        {
            "kanji": "壊れる",
            "nihongo": "こわれる",
            "vietnam": "Hỏng, bị hỏng",
            "hanviet": "HOẠI"
        },
        {
            "kanji": "壊す",
            "nihongo": "こわす",
            "vietnam": "Làm hư, làm hỏng, gây hại",
            "hanviet": "HOẠI"
        },
        {
            "kanji": "割れる",
            "nihongo": "われる",
            "vietnam": "Bể, nứt, hỏng",
            "hanviet": "CÁT"
        },
        {
            "kanji": "割る",
            "nihongo": "わる",
            "vietnam": "Làm vỡ, chia",
            "hanviet": "CÁT"
        },
        {
            "kanji": "折れる",
            "nihongo": "おれる",
            "vietnam": "Bị bẻ, gãy",
            "hanviet": "CHIẾT"
        },
        {
            "kanji": "折る",
            "nihongo": "おる",
            "vietnam": "Bẻ gãy, gấp lại",
            "hanviet": "CHIẾT"
        },
        {
            "kanji": "破れる",
            "nihongo": "やぶれる",
            "vietnam": "Rách",
            "hanviet": "PHÁ"
        },
        {
            "kanji": "破る",
            "nihongo": "やぶる",
            "vietnam": "Làm rách, phá vỡ",
            "hanviet": "PHÁ"
        },
        {
            "kanji": "曲がる",
            "nihongo": "まがる",
            "vietnam": "Cong, rẽ",
            "hanviet": "KHÚC"
        },
        {
            "kanji": "曲げる",
            "nihongo": "まげる",
            "vietnam": "Bẻ cong, uốn cong",
            "hanviet": "KHÚC"
        },
        {
            "kanji": "外れる",
            "nihongo": "はずれる",
            "vietnam": "Bung ra, bị tách ra",
            "hanviet": "NGOẠI"
        },
        {
            "kanji": "外す",
            "nihongo": "はずす",
            "vietnam": "Tháo ra, sai lệch, không đúng",
            "hanviet": "NGOẠI"
        },
        {
            "kanji": "揺れる",
            "nihongo": "ゆれる",
            "vietnam": "Dao động, lung lay",
            "hanviet": "DAO"
        },
        {
            "kanji": "揺らす",
            "nihongo": "ゆらす",
            "vietnam": "Rung lắc, làm lung lay",
            "hanviet": "DAO"
        },
        {
            "kanji": "流れる",
            "nihongo": "ながれる",
            "vietnam": "Chảy, trôi, lan ra",
            "hanviet": "LƯU"
        },
        {
            "kanji": "流す",
            "nihongo": "ながす",
            "vietnam": "Làm cho chảy ra",
            "hanviet": "LƯU"
        },
        {
            "kanji": "濡れる",
            "nihongo": "ぬれる",
            "vietnam": "Ướt",
            "hanviet": "NHU"
        },
        {
            "kanji": "濡らす",
            "nihongo": "ぬらす",
            "vietnam": "Làm ướt",
            "hanviet": "NHU"
        },
        {
            "kanji": "迷う",
            "nihongo": "まよう",
            "vietnam": "Lạc đường, lúng túng",
            "hanviet": "MÊ"
        },
        {
            "kanji": "悩む",
            "nihongo": "なやむ",
            "vietnam": "Lo, buồn",
            "hanviet": "NÃO"
        },
        {
            "kanji": "慌てる",
            "nihongo": "あわてる",
            "vietnam": "Vội, luống cuống, bối rối",
            "hanviet": "HOẢNG"
        },
        {
            "kanji": "覚める",
            "nihongo": "さめる",
            "vietnam": "Tỉnh dậy, tỉnh",
            "hanviet": "GIÁC"
        },
        {
            "kanji": "覚ます",
            "nihongo": "さます",
            "vietnam": "Đánh thức, làm cho tỉnh",
            "hanviet": "GIÁC"
        },
        {
            "kanji": "眠る",
            "nihongo": "ねむる",
            "vietnam": "Ngủ",
            "hanviet": "MIÊN"
        },
        {
            "kanji": "祈る",
            "nihongo": "いのる",
            "vietnam": "Cầu nguyện",
            "hanviet": "KÌ"
        },
        {
            "kanji": "祝う",
            "nihongo": "いわう",
            "vietnam": "Ăn mừng, chúc mừng",
            "hanviet": "CHÚC"
        },
        {
            "kanji": "感じる",
            "nihongo": "かんじる",
            "vietnam": "Cảm giác, cảm thấy",
            "hanviet": "CẢM"
        }
    ],
    "bai6": [
        {
            "kanji": "クラスメート",
            "nihongo": "クラスメート",
            "vietnam": "Bạn cùng lớp",
            "hanviet": "—"
        },
        {
            "kanji": "グループ",
            "nihongo": "グループ",
            "vietnam": "Nhóm",
            "hanviet": "—"
        },
        {
            "kanji": "チーム",
            "nihongo": "チーム",
            "vietnam": "Đội, nhóm",
            "hanviet": "—"
        },
        {
            "kanji": "プロフェッショナル →プロ",
            "nihongo": "プロフェッショナル",
            "vietnam": "Chuyên nghiệp, nhà nghề",
            "hanviet": "—"
        },
        {
            "kanji": "アマチュア → アマ",
            "nihongo": "アマチュア",
            "vietnam": "Không chuyên, nghiệp dư",
            "hanviet": "—"
        },
        {
            "kanji": "トレーニング",
            "nihongo": "トレーニング",
            "vietnam": "Đào tạo, tập huấn",
            "hanviet": "—"
        },
        {
            "kanji": "マッサージ",
            "nihongo": "マッサージ",
            "vietnam": "Xoa bóp, mát-xa",
            "hanviet": "—"
        },
        {
            "kanji": "アドバイス",
            "nihongo": "アドバイス",
            "vietnam": "Lời khuyên",
            "hanviet": "—"
        },
        {
            "kanji": "アイデア/アイディア",
            "nihongo": "アイデア/アイディア",
            "vietnam": "Ý tưởng",
            "hanviet": "—"
        },
        {
            "kanji": "トップ",
            "nihongo": "トップ",
            "vietnam": "Đầu, đỉnh, đầu tiên",
            "hanviet": "—"
        },
        {
            "kanji": "スピード",
            "nihongo": "スピード",
            "vietnam": "Tốc độ",
            "hanviet": "—"
        },
        {
            "kanji": "ラッシュ",
            "nihongo": "ラッシュ",
            "vietnam": "Cao điểm, giờ cao điểm",
            "hanviet": "—"
        },
        {
            "kanji": "バイク",
            "nihongo": "バイク",
            "vietnam": "Xe mô tô",
            "hanviet": "—"
        },
        {
            "kanji": "ヘルメット",
            "nihongo": "ヘルメット",
            "vietnam": "Nón bảo hiểm",
            "hanviet": "—"
        },
        {
            "kanji": "コンタクトレンズ",
            "nihongo": "コンタクトレンズ",
            "vietnam": "Kính áp tròng",
            "hanviet": "—"
        },
        {
            "kanji": "ガラス",
            "nihongo": "ガラス",
            "vietnam": "Kính",
            "hanviet": "—"
        },
        {
            "kanji": "プラスチック",
            "nihongo": "プラスチック",
            "vietnam": "Nhựa",
            "hanviet": "—"
        },
        {
            "kanji": "ベランダ",
            "nihongo": "ベランダ",
            "vietnam": "Ban công",
            "hanviet": "—"
        },
        {
            "kanji": "ペット",
            "nihongo": "ペット",
            "vietnam": "Vật cưng, thú cưng",
            "hanviet": "—"
        },
        {
            "kanji": "ベンチ",
            "nihongo": "ベンチ",
            "vietnam": "Ghế dài",
            "hanviet": "—"
        },
        {
            "kanji": "デザイン",
            "nihongo": "デザイン",
            "vietnam": "Thiết kế",
            "hanviet": "—"
        },
        {
            "kanji": "バーゲンセール",
            "nihongo": "バーゲンセール",
            "vietnam": "Bán giảm giá",
            "hanviet": "—"
        },
        {
            "kanji": "パート",
            "nihongo": "パート",
            "vietnam": "Việc làm part time, một phần",
            "hanviet": "—"
        },
        {
            "kanji": "コンビニエンスストア (コンビニ)",
            "nihongo": "コンビニエンスストア",
            "vietnam": "Cửa hàng tiện lợi",
            "hanviet": "—"
        },
        {
            "kanji": "レジ",
            "nihongo": "レジ",
            "vietnam": "Máy tính tiền, tính tiền",
            "hanviet": "—"
        },
        {
            "kanji": "レシート",
            "nihongo": "レシート",
            "vietnam": "Biên nhận, hóa đơn",
            "hanviet": "—"
        },
        {
            "kanji": "インスタント",
            "nihongo": "インスタント",
            "vietnam": "Ăn liền, ngay lập tức",
            "hanviet": "—"
        },
        {
            "kanji": "ファストフード",
            "nihongo": "ファストフード",
            "vietnam": "Thức ăn nhanh",
            "hanviet": "—"
        },
        {
            "kanji": "フルーツ",
            "nihongo": "フルーツ",
            "vietnam": "Hoa quả, trái cây",
            "hanviet": "—"
        },
        {
            "kanji": "デザート",
            "nihongo": "デザート",
            "vietnam": "Món tráng miệng",
            "hanviet": "—"
        },
        {
            "kanji": "インターネット",
            "nihongo": "インターネット",
            "vietnam": "Mạng internet",
            "hanviet": "—"
        },
        {
            "kanji": "チャイム",
            "nihongo": "チャイム",
            "vietnam": "Chuông",
            "hanviet": "—"
        },
        {
            "kanji": "アナウンス",
            "nihongo": "アナウンス",
            "vietnam": "Thông báo",
            "hanviet": "—"
        },
        {
            "kanji": "メッセージ",
            "nihongo": "メッセージ",
            "vietnam": "Thông điệp, tin nhắn",
            "hanviet": "—"
        },
        {
            "kanji": "パンフレット",
            "nihongo": "パンフレット",
            "vietnam": "Ấn phẩm quảng cáo",
            "hanviet": "—"
        },
        {
            "kanji": "カード",
            "nihongo": "カード",
            "vietnam": "Thẻ",
            "hanviet": "—"
        },
        {
            "kanji": "インタビュー",
            "nihongo": "インタビュー",
            "vietnam": "Phỏng vấn",
            "hanviet": "—"
        },
        {
            "kanji": "アンケート",
            "nihongo": "アンケート",
            "vietnam": "Bảng điều tra",
            "hanviet": "—"
        },
        {
            "kanji": "データ",
            "nihongo": "データ",
            "vietnam": "Dữ liệu",
            "hanviet": "—"
        },
        {
            "kanji": "パーセント",
            "nihongo": "パーセント",
            "vietnam": "Phần trăm",
            "hanviet": "—"
        }
    ],
    "bai7": [
        {
            "kanji": "濃い",
            "nihongo": "こい",
            "vietnam": "Đậm, đặc",
            "hanviet": "NỒNG"
        },
        {
            "kanji": "薄い",
            "nihongo": "うすい",
            "vietnam": "Nhạt, mỏng",
            "hanviet": "BẠC"
        },
        {
            "kanji": "酸っぱい",
            "nihongo": "すっぱい",
            "vietnam": "Chua",
            "hanviet": "TOAN"
        },
        {
            "kanji": "臭い",
            "nihongo": "くさい",
            "vietnam": "Thối",
            "hanviet": "XÚ"
        },
        {
            "kanji": "おかしい",
            "nihongo": "おかしい",
            "vietnam": "Buồn cười, kì quặc, lạ",
            "hanviet": "—"
        },
        {
            "kanji": "かっこいい",
            "nihongo": "かっこいい",
            "vietnam": "Bảnh bao, ngầu",
            "hanviet": "—"
        },
        {
            "kanji": "うまい",
            "nihongo": "うまい",
            "vietnam": "Giỏi, ngon, suôn sẻ",
            "hanviet": "—"
        },
        {
            "kanji": "親しい",
            "nihongo": "したしい",
            "vietnam": "Thân thiết",
            "hanviet": "THÂN"
        },
        {
            "kanji": "詳しい",
            "nihongo": "くわしい",
            "vietnam": "Cụ thể, chi tiết",
            "hanviet": "TƯỜNG"
        },
        {
            "kanji": "細かい",
            "nihongo": "こまかい",
            "vietnam": "Nhỏ, chi tiết, (tiền) lẻ",
            "hanviet": "TẾ"
        },
        {
            "kanji": "浅い",
            "nihongo": "あさい",
            "vietnam": "Nông",
            "hanviet": "THIỂN"
        },
        {
            "kanji": "固い / 硬い",
            "nihongo": "かたい",
            "vietnam": "Cứng",
            "hanviet": "CỐ/NGẠNH"
        },
        {
            "kanji": "ぬるい",
            "nihongo": "ぬるい",
            "vietnam": "Nguội",
            "hanviet": "—"
        },
        {
            "kanji": "まぶしい",
            "nihongo": "まぶしい",
            "vietnam": "Chói",
            "hanviet": "—"
        },
        {
            "kanji": "蒸し暑い",
            "nihongo": "むしあつい",
            "vietnam": "Oi bức",
            "hanviet": "CHƯNG THỬ"
        },
        {
            "kanji": "清潔な",
            "nihongo": "せいけつな",
            "vietnam": "Sạch sẽ",
            "hanviet": "THANH KHIẾT"
        },
        {
            "kanji": "新鮮な",
            "nihongo": "しんせんな",
            "vietnam": "Tươi",
            "hanviet": "TÂN TIÊN"
        },
        {
            "kanji": "豊かな",
            "nihongo": "ゆたかな",
            "vietnam": "Giàu có, trù phú, đa dạng",
            "hanviet": "PHONG"
        },
        {
            "kanji": "立派な",
            "nihongo": "りっぱな",
            "vietnam": "Xuất chúng, tuyệt vời",
            "hanviet": "LẬP PHÁI"
        },
        {
            "kanji": "正確な",
            "nihongo": "せいかくな",
            "vietnam": "Chính xác",
            "hanviet": "CHÍNH XÁC"
        },
        {
            "kanji": "確かな",
            "nihongo": "たしかな",
            "vietnam": "Xác thực, chính xác",
            "hanviet": "XÁC"
        },
        {
            "kanji": "重要な",
            "nihongo": "じゅうような",
            "vietnam": "Trọng yếu, quan trọng",
            "hanviet": "TRỌNG YẾU"
        },
        {
            "kanji": "必要な",
            "nihongo": "ひつような",
            "vietnam": "Cần thiết",
            "hanviet": "TẤT YẾU"
        },
        {
            "kanji": "もったいない",
            "nihongo": "もったいない",
            "vietnam": "Lãng phí",
            "hanviet": "—"
        },
        {
            "kanji": "すごい",
            "nihongo": "すごい",
            "vietnam": "Kinh khủng, giỏi, tuyệt vời",
            "hanviet": "—"
        },
        {
            "kanji": "ひどい",
            "nihongo": "ひどい",
            "vietnam": "Tồi tệ, khủng khiếp",
            "hanviet": "—"
        },
        {
            "kanji": "激しい",
            "nihongo": "はげしい",
            "vietnam": "Mãnh liệt, ác liệt",
            "hanviet": "KÍCH"
        },
        {
            "kanji": "そっくりな",
            "nihongo": "そっくりな",
            "vietnam": "Giống",
            "hanviet": "—"
        },
        {
            "kanji": "急な",
            "nihongo": "きゅうな",
            "vietnam": "Gấp, nhanh, đột nhiên",
            "hanviet": "CẤP"
        },
        {
            "kanji": "適当な",
            "nihongo": "てきとうな",
            "vietnam": "Thích đáng, phù hợp, qua loa, cẩu thả",
            "hanviet": "THÍCH ĐƯƠNG"
        },
        {
            "kanji": "特別な",
            "nihongo": "とくべつな",
            "vietnam": "Đặc biệt",
            "hanviet": "ĐẶC BIỆT"
        },
        {
            "kanji": "完全な",
            "nihongo": "かんぜんな",
            "vietnam": "Hoàn toàn, tất cả",
            "hanviet": "HOÀN TOÀN"
        },
        {
            "kanji": "盛んな",
            "nihongo": "さかんな",
            "vietnam": "Thịnh vượng, lớn",
            "hanviet": "THỊNH"
        },
        {
            "kanji": "様々な",
            "nihongo": "さまざまな",
            "vietnam": "Nhiều loại, đa dạng",
            "hanviet": "DẠNG"
        },
        {
            "kanji": "可能な",
            "nihongo": "かのうな",
            "vietnam": "Khả thi, có thể",
            "hanviet": "KHẢ NĂNG"
        },
        {
            "kanji": "不可能な",
            "nihongo": "ふかのうな",
            "vietnam": "Không thể",
            "hanviet": "BẤT KHẢ NĂNG"
        },
        {
            "kanji": "基本的な",
            "nihongo": "きほんてきな",
            "vietnam": "Cơ bản",
            "hanviet": "CƠ BẢN ĐÍCH"
        },
        {
            "kanji": "国際的な",
            "nihongo": "こくさいてきな",
            "vietnam": "Tính quốc tế",
            "hanviet": "QUỐC TẾ ĐÍCH"
        },
        {
            "kanji": "ばらばらな",
            "nihongo": "ばらばらな",
            "vietnam": "Chia rẽ, phân tán",
            "hanviet": "—"
        },
        {
            "kanji": "ぼろぼろな",
            "nihongo": "ぼろぼろな",
            "vietnam": "Rách nát, tồi tàn, te tua",
            "hanviet": "—"
        }
    ],
    "bai8": [
        {
            "kanji": "非常に",
            "nihongo": "ひじょうに",
            "vietnam": "Rất",
            "hanviet": "PHI THƯỜNG"
        },
        {
            "kanji": "大変",
            "nihongo": "たいへん",
            "vietnam": "Vất vả, vô cùng, rất (mức độ)",
            "hanviet": "ĐẠI BIẾN"
        },
        {
            "kanji": "ほとんど",
            "nihongo": "ほとんど",
            "vietnam": "Hầu như, hầu hết",
            "hanviet": "—"
        },
        {
            "kanji": "大体",
            "nihongo": "だいたい",
            "vietnam": "Hầu như, khoảng, đại khái",
            "hanviet": "ĐẠI THỂ"
        },
        {
            "kanji": "かなり",
            "nihongo": "かなり",
            "vietnam": "Tương đối, khá",
            "hanviet": "—"
        },
        {
            "kanji": "ずいぶん",
            "nihongo": "ずいぶん",
            "vietnam": "Đáng kể, nhiều",
            "hanviet": "—"
        },
        {
            "kanji": "けっこう",
            "nihongo": "けっこう",
            "vietnam": "Rất, cũng được",
            "hanviet": "—"
        },
        {
            "kanji": "大分",
            "nihongo": "だいぶ・だいぶん",
            "vietnam": "Nhiều, khá",
            "hanviet": "ĐẠI PHÂN"
        },
        {
            "kanji": "もっと",
            "nihongo": "もっと",
            "vietnam": "Hơn nữa, thêm nữa",
            "hanviet": "—"
        },
        {
            "kanji": "すっかり",
            "nihongo": "すっかり",
            "vietnam": "Toàn bộ, hoàn toàn",
            "hanviet": "—"
        },
        {
            "kanji": "一杯",
            "nihongo": "いっぱい",
            "vietnam": "Đầy",
            "hanviet": "NHẤT BÔI"
        },
        {
            "kanji": "ぎりぎり",
            "nihongo": "ぎりぎり",
            "vietnam": "Gần, sát nút",
            "hanviet": "—"
        },
        {
            "kanji": "ぴったり",
            "nihongo": "ぴったり",
            "vietnam": "Vừa vặn, vừa khít",
            "hanviet": "—"
        },
        {
            "kanji": "たいてい",
            "nihongo": "たいてい",
            "vietnam": "Thông thường, phần đa",
            "hanviet": "—"
        },
        {
            "kanji": "同時に",
            "nihongo": "どうじに",
            "vietnam": "Đồng thời, cùng 1 lúc",
            "hanviet": "ĐỒNG THỜI"
        },
        {
            "kanji": "前もって",
            "nihongo": "まえもって",
            "vietnam": "Trước",
            "hanviet": "TIỀN"
        },
        {
            "kanji": "すぐ",
            "nihongo": "すぐ",
            "vietnam": "Ngay lập tức",
            "hanviet": "—"
        },
        {
            "kanji": "もうすぐ",
            "nihongo": "もうすぐ",
            "vietnam": "Sắp, sắp tới",
            "hanviet": "—"
        },
        {
            "kanji": "突然",
            "nihongo": "とつぜん",
            "vietnam": "Đột nhiên",
            "hanviet": "ĐỘT NHIÊN"
        },
        {
            "kanji": "あっという間",
            "nihongo": "あっというま",
            "vietnam": "Loáng cái, trong chớp mắt",
            "hanviet": "NGÔN GIAN"
        },
        {
            "kanji": "いつの間にか",
            "nihongo": "いつのまにか",
            "vietnam": "Từ lúc nào không biết",
            "hanviet": "GIAN"
        },
        {
            "kanji": "しばらく",
            "nihongo": "しばらく",
            "vietnam": "Chốc lát, đã lâu không gặp",
            "hanviet": "—"
        },
        {
            "kanji": "ずっと",
            "nihongo": "ずっと",
            "vietnam": "Suốt, rõ ràng, hơn nhiều",
            "hanviet": "—"
        },
        {
            "kanji": "相変わらず",
            "nihongo": "あいかわらず",
            "vietnam": "Như mọi khi",
            "hanviet": "TƯƠNG BIẾN"
        },
        {
            "kanji": "次々に/と",
            "nihongo": "つぎつぎに/と",
            "vietnam": "Tiếp theo, lần lượt",
            "hanviet": "THỨ"
        },
        {
            "kanji": "どんどん",
            "nihongo": "どんどん",
            "vietnam": "Nhanh chóng, dồn dập",
            "hanviet": "—"
        },
        {
            "kanji": "ますます",
            "nihongo": "ますます",
            "vietnam": "Càng ngày càng",
            "hanviet": "—"
        },
        {
            "kanji": "やっと",
            "nihongo": "やっと",
            "vietnam": "Cuối cùng",
            "hanviet": "—"
        },
        {
            "kanji": "とうとう",
            "nihongo": "とうとう",
            "vietnam": "Cuối cùng thì",
            "hanviet": "—"
        },
        {
            "kanji": "ついに",
            "nihongo": "ついに",
            "vietnam": "Cuối cùng, sau tất cả",
            "hanviet": "—"
        },
        {
            "kanji": "もちろん",
            "nihongo": "もちろん",
            "vietnam": "Tất nhiên",
            "hanviet": "—"
        },
        {
            "kanji": "やはり",
            "nihongo": "やはり",
            "vietnam": "Như dự tính, như tính toán, vẫn, cũng",
            "hanviet": "—"
        },
        {
            "kanji": "きっと",
            "nihongo": "きっと",
            "vietnam": "Chắc chắn là, nhất định là",
            "hanviet": "—"
        },
        {
            "kanji": "ぜひ",
            "nihongo": "ぜひ",
            "vietnam": "Bằng mọi giá, nhất định",
            "hanviet": "—"
        },
        {
            "kanji": "なるべく",
            "nihongo": "なるべく",
            "vietnam": "Cố gắng, nếu có thể",
            "hanviet": "—"
        },
        {
            "kanji": "案外",
            "nihongo": "あんがい",
            "vietnam": "Không ngờ đến",
            "hanviet": "ÁN NGOẠI"
        },
        {
            "kanji": "もしかすると",
            "nihongo": "もしかすると",
            "vietnam": "Có lẽ, nếu không nhầm thì",
            "hanviet": "—"
        },
        {
            "kanji": "まさか",
            "nihongo": "まさか",
            "vietnam": "Không lẽ nào, không thể nào",
            "hanviet": "—"
        },
        {
            "kanji": "うっかり",
            "nihongo": "うっかり",
            "vietnam": "Ngơ ngác, lo đãng, không để ý",
            "hanviet": "—"
        },
        {
            "kanji": "つい",
            "nihongo": "つい",
            "vietnam": "Vô ý, lỡ",
            "hanviet": "—"
        },
        {
            "kanji": "思わず",
            "nihongo": "おもわず",
            "vietnam": "Không nghĩ gì, bất giác",
            "hanviet": "TƯ"
        },
        {
            "kanji": "ほっと",
            "nihongo": "ほっと",
            "vietnam": "Thở phào, nhẹ nhõm",
            "hanviet": "—"
        },
        {
            "kanji": "いらいら",
            "nihongo": "いらいら",
            "vietnam": "Nóng lòng",
            "hanviet": "—"
        },
        {
            "kanji": "のんびり",
            "nihongo": "のんびり",
            "vietnam": "Thong thả, từ từ",
            "hanviet": "—"
        },
        {
            "kanji": "実は",
            "nihongo": "じつは",
            "vietnam": "Thực ra thì, thực tế thì",
            "hanviet": "THỰC"
        }
    ]
};
