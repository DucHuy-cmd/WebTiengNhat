/* ========================================================
   TỪ VỰNG KAIGO (ĐIỀU DƯỠNG - 介護の日本語)
   Trích xuất đầy đủ 267 từ vựng từ file PDF Kenkyu Kaigo
   Gồm 3 cột: Chữ to (Từ vựng) | Chữ nhỏ (Cách đọc) | Tiếng Việt
   ======================================================== */

const categoryLabels_Kaigo = {
    "p1_c1_b1": "P1 • C1 Bài 1 — Hình ảnh toàn bộ cơ thể",
    "p1_c1_b2": "P1 • C1 Bài 2 — Các bộ phận trên đầu",
    "p1_c1_b3": "P1 • C1 Bài 3 — Các bộ phận ở tay",
    "p1_c1_b4": "P1 • C1 Bài 4 — Các bộ phận ở chân",
    "p1_c1_b5": "P1 • C1 Bài 5 — Bên trong cơ thể",
    "p1_c2_b1": "P1 • C2 Bài 1 — Xung quanh giường",
    "p1_c2_b2": "P1 • C2 Bài 2 — Dụng cụ y tế hỗ trợ di chuyển",
    "p1_c3_b1": "P1 • C3 Bài 1 — Phòng ăn - Bữa ăn ①",
    "p1_c3_b2": "P1 • C3 Bài 2 — Phòng ăn - Bữa ăn ②",
    "p1_c4_b1": "P1 • C4 Bài 1 — Từ vựng liên quan đến bài tiết",
    "p1_c5_b1": "P1 • C5 Bài 1 — Quần áo ① (Mặc ~ - Cởi ~)",
    "p1_c5_b2": "P1 • C5 Bài 2 — Quần áo ② (Mang ~ - Cởi ~)",
    "p1_c5_b3": "P1 • C5 Bài 3 — Quần áo ③ (Đeo ~ - Tháo ra)",
    "p1_c5_b4": "P1 • C5 Bài 4 — Từ vựng liên quan đến quần áo",
    "p1_c6_b1": "P1 • C6 Bài 1 — Từ vựng liên quan đến tắm rửa",
    "p1_c6_b2": "P1 • C6 Bài 2 — Từ vựng liên quan đến vẻ ngoài",
    "p1_c8_b1": "P1 • C8 Bài 1 — Không gian sinh hoạt",
    "p1_c8_b2": "P1 • C8 Bài 2 — Hoàn thiện môi trường sống",
    "p1_c8_b3": "P1 • C8 Bài 3 — Gia đình",
    "p1_c8_b4": "P1 • C8 Bài 4 — Người liên quan trong công việc",
    "p2_c1_b1": "P2 • C1 Bài 1 — Bên trong cơ thể (Chuyên sâu)",
    "p2_c1_b2": "P2 • C1 Bài 2 — Xác nhận tình trạng sức khỏe ①",
    "p2_c1_b3": "P2 • C1 Bài 3 — Xác nhận tình trạng sức khỏe ②",
    "p2_c2_b1": "P2 • C2 Bài 1 — Thay đổi tư thế cơ thể",
    "p2_c4_b1": "P2 • C4 Bài 1 — Báo cáo - Liên lạc - Thảo luận",
    "p2_c5_b1": "P2 • C5 Bài 1 — Phòng giải trí",
    "p2_c5_b2": "P2 • C5 Bài 2 — Phòng nhân viên",
    "p2_c5_b3": "P2 • C5 Bài 3 — Làm theo ca"
};

const vocabData_Kaigo = {
    "p1_c1_b1": [
        {
            "kanji": "髪の毛",
            "nihongo": "かみのけ",
            "vietnam": "tóc"
        },
        {
            "kanji": "首",
            "nihongo": "くび",
            "vietnam": "cổ"
        },
        {
            "kanji": "わきの下",
            "nihongo": "わきのした",
            "vietnam": "nách"
        },
        {
            "kanji": "腕",
            "nihongo": "うで",
            "vietnam": "cánh tay"
        },
        {
            "kanji": "肘",
            "nihongo": "ひじ",
            "vietnam": "khuỷu tay"
        },
        {
            "kanji": "へそ",
            "nihongo": "へそ",
            "vietnam": "rốn"
        },
        {
            "kanji": "腰",
            "nihongo": "こし",
            "vietnam": "eo"
        },
        {
            "kanji": "背中",
            "nihongo": "せなか",
            "vietnam": "lưng"
        },
        {
            "kanji": "頭",
            "nihongo": "あたま",
            "vietnam": "đầu"
        },
        {
            "kanji": "肩",
            "nihongo": "かた",
            "vietnam": "vai"
        },
        {
            "kanji": "胸",
            "nihongo": "むね",
            "vietnam": "ngực"
        },
        {
            "kanji": "腹",
            "nihongo": "はら",
            "vietnam": "bụng"
        },
        {
            "kanji": "尻",
            "nihongo": "しり",
            "vietnam": "mông"
        }
    ],
    "p1_c1_b2": [
        {
            "kanji": "ひたい",
            "nihongo": "ひたい",
            "vietnam": "trán"
        },
        {
            "kanji": "まゆ毛",
            "nihongo": "まゆげ",
            "vietnam": "chân mày"
        },
        {
            "kanji": "まつ毛",
            "nihongo": "まつげ",
            "vietnam": "lông mi"
        },
        {
            "kanji": "鼻",
            "nihongo": "はな",
            "vietnam": "mũi"
        },
        {
            "kanji": "口",
            "nihongo": "くち",
            "vietnam": "miệng"
        },
        {
            "kanji": "歯",
            "nihongo": "は",
            "vietnam": "răng"
        },
        {
            "kanji": "あご",
            "nihongo": "あご",
            "vietnam": "cằm"
        },
        {
            "kanji": "顔",
            "nihongo": "かお",
            "vietnam": "khuôn mặt"
        },
        {
            "kanji": "目",
            "nihongo": "め",
            "vietnam": "mắt"
        },
        {
            "kanji": "耳",
            "nihongo": "みみ",
            "vietnam": "tai"
        },
        {
            "kanji": "ほほ",
            "nihongo": "ほほ",
            "vietnam": "má"
        },
        {
            "kanji": "唇",
            "nihongo": "くちびる",
            "vietnam": "môi"
        },
        {
            "kanji": "喉",
            "nihongo": "のど",
            "vietnam": "cổ họng"
        }
    ],
    "p1_c1_b3": [
        {
            "kanji": "手",
            "nihongo": "て",
            "vietnam": "tay"
        },
        {
            "kanji": "指",
            "nihongo": "ゆび",
            "vietnam": "ngón tay"
        },
        {
            "kanji": "爪",
            "nihongo": "つめ",
            "vietnam": "móng tay"
        },
        {
            "kanji": "手の甲",
            "nihongo": "てのこう",
            "vietnam": "mu bàn tay"
        },
        {
            "kanji": "手首",
            "nihongo": "てくび",
            "vietnam": "cổ tay"
        },
        {
            "kanji": "手のひら",
            "nihongo": "てのひら",
            "vietnam": "lòng bàn tay"
        },
        {
            "kanji": "親指",
            "nihongo": "おやゆび",
            "vietnam": "ngón tay cái"
        },
        {
            "kanji": "人差し指",
            "nihongo": "ひとさしゆび",
            "vietnam": "ngón tay trỏ"
        },
        {
            "kanji": "中指",
            "nihongo": "なかゆび",
            "vietnam": "ngón tay giữa"
        },
        {
            "kanji": "薬指",
            "nihongo": "くすりゆび",
            "vietnam": "ngón tay áp út"
        },
        {
            "kanji": "小指",
            "nihongo": "こゆび",
            "vietnam": "ngón tay út"
        }
    ],
    "p1_c1_b4": [
        {
            "kanji": "太もも",
            "nihongo": "ふともも",
            "vietnam": "bắp đùi (đùi)"
        },
        {
            "kanji": "ふくらはぎ",
            "nihongo": "ふくらはぎ",
            "vietnam": "bắp chân"
        },
        {
            "kanji": "足首",
            "nihongo": "あしくび",
            "vietnam": "cổ chân"
        },
        {
            "kanji": "膝",
            "nihongo": "ひざ",
            "vietnam": "đầu gối"
        },
        {
            "kanji": "足の裏",
            "nihongo": "あしのうら",
            "vietnam": "lòng bàn chân"
        },
        {
            "kanji": "つま先",
            "nihongo": "つまさき",
            "vietnam": "đầu ngón chân"
        },
        {
            "kanji": "かかと",
            "nihongo": "かかと",
            "vietnam": "gót chân"
        }
    ],
    "p1_c1_b5": [
        {
            "kanji": "筋肉",
            "nihongo": "きんにく",
            "vietnam": "cơ bắp"
        },
        {
            "kanji": "骨",
            "nihongo": "ほね",
            "vietnam": "xương"
        },
        {
            "kanji": "関節",
            "nihongo": "かんせつ",
            "vietnam": "xương khớp"
        },
        {
            "kanji": "心臓",
            "nihongo": "しんぞう",
            "vietnam": "tim"
        },
        {
            "kanji": "血液",
            "nihongo": "けつえき",
            "vietnam": "máu"
        },
        {
            "kanji": "血管",
            "nihongo": "けっかん",
            "vietnam": "mạch máu"
        },
        {
            "kanji": "胃",
            "nihongo": "い",
            "vietnam": "dạ dày"
        }
    ],
    "p1_c2_b1": [
        {
            "kanji": "ベッド",
            "nihongo": "ベッド",
            "vietnam": "giường"
        },
        {
            "kanji": "枕",
            "nihongo": "まくら",
            "vietnam": "gối"
        },
        {
            "kanji": "オーバーテーブル",
            "nihongo": "オーバーテーブル",
            "vietnam": "bàn ăn trên giường bệnh viện"
        },
        {
            "kanji": "毛布",
            "nihongo": "もうふ",
            "vietnam": "chăn"
        },
        {
            "kanji": "シーツ",
            "nihongo": "シーツ",
            "vietnam": "ga giường"
        },
        {
            "kanji": "床頭台",
            "nihongo": "しょうとうだい",
            "vietnam": "tủ đầu giường"
        },
        {
            "kanji": "サイドレール（ベッド柵）",
            "nihongo": "サイドレール（ベッドさく）",
            "vietnam": "thanh chắn giường"
        },
        {
            "kanji": "布団",
            "nihongo": "ふとん",
            "vietnam": "nệm"
        },
        {
            "kanji": "マットレス",
            "nihongo": "マットレス",
            "vietnam": "thảm"
        }
    ],
    "p1_c2_b2": [
        {
            "kanji": "車椅子",
            "nihongo": "くるまいす",
            "vietnam": "xe lăn"
        },
        {
            "kanji": "杖",
            "nihongo": "つえ",
            "vietnam": "gậy"
        },
        {
            "kanji": "歩行器",
            "nihongo": "ほこうき",
            "vietnam": "khung tập đi"
        },
        {
            "kanji": "ストレッチャー",
            "nihongo": "ストレッチャー",
            "vietnam": "xe đẩy cáng cứu thương"
        },
        {
            "kanji": "移動用リフト",
            "nihongo": "いどうようリフト",
            "vietnam": "máy nâng giúp bệnh nhân di chuyển"
        },
        {
            "kanji": "スライディングボード",
            "nihongo": "スライディングボード",
            "vietnam": "tấm trượt giúp bệnh nhân di chuyển"
        },
        {
            "kanji": "スライディングシート",
            "nihongo": "スライディングシート",
            "vietnam": "tấm bạt giúp bệnh nhân di chuyển"
        }
    ],
    "p1_c3_b1": [
        {
            "kanji": "テーブル",
            "nihongo": "テーブル",
            "vietnam": "bàn ăn"
        },
        {
            "kanji": "椅子",
            "nihongo": "いす",
            "vietnam": "ghế"
        },
        {
            "kanji": "茶碗",
            "nihongo": "ちゃわん",
            "vietnam": "chén ăn cơm"
        },
        {
            "kanji": "すいのみ",
            "nihongo": "すいのみ",
            "vietnam": "bình uống nước (uống thuốc) dành cho bệnh nhân"
        },
        {
            "kanji": "お椀",
            "nihongo": "おわん",
            "vietnam": "chén"
        },
        {
            "kanji": "カップ",
            "nihongo": "カップ",
            "vietnam": "ly có tay cầm"
        },
        {
            "kanji": "コップ",
            "nihongo": "コップ",
            "vietnam": "ly"
        },
        {
            "kanji": "湯呑",
            "nihongo": "ゆのみ",
            "vietnam": "cốc uống trà (Chén trà)"
        },
        {
            "kanji": "皿",
            "nihongo": "さら",
            "vietnam": "đĩa"
        },
        {
            "kanji": "箸・箸置き",
            "nihongo": "はし・はしおき",
            "vietnam": "đũa và gác đũa"
        },
        {
            "kanji": "スプーン",
            "nihongo": "スプーン",
            "vietnam": "muỗng"
        },
        {
            "kanji": "フォーク",
            "nihongo": "フォーク",
            "vietnam": "nĩa"
        }
    ],
    "p1_c3_b2": [
        {
            "kanji": "炊飯器",
            "nihongo": "すいはんき",
            "vietnam": "nồi cơm điện"
        },
        {
            "kanji": "しゃもじ",
            "nihongo": "しゃもじ",
            "vietnam": "vá múc cơm"
        },
        {
            "kanji": "やかん",
            "nihongo": "やかん",
            "vietnam": "bình đun nước"
        },
        {
            "kanji": "鍋",
            "nihongo": "なべ",
            "vietnam": "chảo"
        },
        {
            "kanji": "調味料",
            "nihongo": "ちょうみりょう",
            "vietnam": "gia vị"
        },
        {
            "kanji": "エプロン",
            "nihongo": "エプロン",
            "vietnam": "tạp dề"
        },
        {
            "kanji": "食札",
            "nihongo": "しょくさつ",
            "vietnam": "phiếu quản lý bữa ăn của bệnh nhân"
        },
        {
            "kanji": "果物",
            "nihongo": "くだもの",
            "vietnam": "trái cây"
        },
        {
            "kanji": "主食",
            "nihongo": "しゅしょく",
            "vietnam": "món chính"
        },
        {
            "kanji": "主菜",
            "nihongo": "しゅさい",
            "vietnam": "món chính"
        },
        {
            "kanji": "おしぼりタオル",
            "nihongo": "おしぼりタオル",
            "vietnam": "khăn ướt"
        },
        {
            "kanji": "布巾",
            "nihongo": "ふきん",
            "vietnam": "khăn lau chén"
        },
        {
            "kanji": "副菜（副食）",
            "nihongo": "ふくさい（ふくしょく）",
            "vietnam": "món ăn thêm (món phụ)"
        },
        {
            "kanji": "汁物",
            "nihongo": "しるもの",
            "vietnam": "canh súp"
        },
        {
            "kanji": "配膳車",
            "nihongo": "はいぜんしゃ",
            "vietnam": "xe đẩy khay cơm"
        },
        {
            "kanji": "ミキサー",
            "nihongo": "ミキサー",
            "vietnam": "máy xay"
        }
    ],
    "p1_c4_b1": [
        {
            "kanji": "トイレ",
            "nihongo": "トイレ",
            "vietnam": "nhà vệ sinh"
        },
        {
            "kanji": "トイレットペーパー",
            "nihongo": "トイレットペーパー",
            "vietnam": "giấy vệ sinh"
        },
        {
            "kanji": "手すり",
            "nihongo": "てすり",
            "vietnam": "tay vịn"
        },
        {
            "kanji": "便器",
            "nihongo": "べんき",
            "vietnam": "bồn cầu"
        },
        {
            "kanji": "便座",
            "nihongo": "べんざ",
            "vietnam": "bệ cầu"
        },
        {
            "kanji": "おむつ交換車",
            "nihongo": "おむつこうかんしゃ",
            "vietnam": "xe đẩy thay tã"
        },
        {
            "kanji": "汚物入れ",
            "nihongo": "おぶついれ",
            "vietnam": "thùng đựng tã bẩn"
        },
        {
            "kanji": "シャワーボトル",
            "nihongo": "シャワーボトル",
            "vietnam": "bình xịt tắm"
        },
        {
            "kanji": "紙おむつ",
            "nihongo": "かみおむつ",
            "vietnam": "tã giấy"
        },
        {
            "kanji": "パッド",
            "nihongo": "パッド",
            "vietnam": "miếng đệm lót"
        },
        {
            "kanji": "尿器",
            "nihongo": "にょうき",
            "vietnam": "bô đi tiểu"
        },
        {
            "kanji": "ポータブルトイレ",
            "nihongo": "ポータブルトイレ",
            "vietnam": "ghế bô vệ sinh"
        },
        {
            "kanji": "ナースコール",
            "nihongo": "ナースコール",
            "vietnam": "chuông gọi y tá"
        }
    ],
    "p1_c5_b1": [
        {
            "kanji": "上着",
            "nihongo": "うわぎ",
            "vietnam": "áo khoác"
        },
        {
            "kanji": "シャツ",
            "nihongo": "シャツ",
            "vietnam": "áo sơ mi"
        },
        {
            "kanji": "セーター",
            "nihongo": "セーター",
            "vietnam": "áo len"
        },
        {
            "kanji": "パジャマ",
            "nihongo": "パジャマ",
            "vietnam": "đồ ngủ"
        },
        {
            "kanji": "肌着（丸首シャツ）",
            "nihongo": "はだぎ（まるくびシャツ）",
            "vietnam": "áo thun cổ tròn"
        },
        {
            "kanji": "浴衣",
            "nihongo": "ゆかた",
            "vietnam": "áo yukata"
        },
        {
            "kanji": "パンツ",
            "nihongo": "パンツ",
            "vietnam": "quần lót"
        }
    ],
    "p1_c5_b2": [
        {
            "kanji": "靴",
            "nihongo": "くつ",
            "vietnam": "giày"
        },
        {
            "kanji": "靴下",
            "nihongo": "くつした",
            "vietnam": "tất"
        },
        {
            "kanji": "ズボン",
            "nihongo": "ズボン",
            "vietnam": "quần dài"
        },
        {
            "kanji": "スカート",
            "nihongo": "スカート",
            "vietnam": "váy"
        },
        {
            "kanji": "上ばき",
            "nihongo": "うわばき",
            "vietnam": "giày Uwabaki"
        },
        {
            "kanji": "スリッパ",
            "nihongo": "スリッパ",
            "vietnam": "dép đi trong nhà"
        }
    ],
    "p1_c5_b3": [
        {
            "kanji": "マフラー",
            "nihongo": "マフラー",
            "vietnam": "khăn choàng cổ"
        },
        {
            "kanji": "手袋",
            "nihongo": "てぶくろ",
            "vietnam": "găng tay"
        },
        {
            "kanji": "ベルト",
            "nihongo": "ベルト",
            "vietnam": "thắt lưng"
        }
    ],
    "p1_c5_b4": [
        {
            "kanji": "ゴム",
            "nihongo": "ゴム",
            "vietnam": "cao su"
        },
        {
            "kanji": "紐",
            "nihongo": "ひも",
            "vietnam": "dây"
        },
        {
            "kanji": "えり",
            "nihongo": "えり",
            "vietnam": "cổ áo"
        },
        {
            "kanji": "そで",
            "nihongo": "そで",
            "vietnam": "tay áo"
        },
        {
            "kanji": "そで口",
            "nihongo": "そでぐち",
            "vietnam": "cổ tay áo"
        },
        {
            "kanji": "ボタン",
            "nihongo": "ボタン",
            "vietnam": "nút"
        },
        {
            "kanji": "ファスナー",
            "nihongo": "ファスナー",
            "vietnam": "dây khóa kéo"
        }
    ],
    "p1_c6_b1": [
        {
            "kanji": "脱衣室",
            "nihongo": "だついしつ",
            "vietnam": "phòng thay đồ"
        },
        {
            "kanji": "バスタオル",
            "nihongo": "バスタオル",
            "vietnam": "khăn tắm"
        },
        {
            "kanji": "ドライヤー",
            "nihongo": "ドライヤー",
            "vietnam": "máy sấy tóc"
        },
        {
            "kanji": "シャンプー",
            "nihongo": "シャンプー",
            "vietnam": "dầu gội đầu"
        },
        {
            "kanji": "リンス",
            "nihongo": "リンス",
            "vietnam": "dầu xà"
        },
        {
            "kanji": "鏡",
            "nihongo": "かがみ",
            "vietnam": "gương"
        },
        {
            "kanji": "シャワー",
            "nihongo": "シャワー",
            "vietnam": "vòi sen"
        },
        {
            "kanji": "シャワーハット",
            "nihongo": "シャワーハット",
            "vietnam": "mũ tắm"
        },
        {
            "kanji": "タオル",
            "nihongo": "タオル",
            "vietnam": "khăn tắm"
        },
        {
            "kanji": "バスマット",
            "nihongo": "バスマット",
            "vietnam": "thảm phòng tắm"
        },
        {
            "kanji": "洗面器",
            "nihongo": "せんめんき",
            "vietnam": "bồn rửa mặt"
        },
        {
            "kanji": "シャワーチェア",
            "nihongo": "シャワーチェア",
            "vietnam": "ghế tắm"
        },
        {
            "kanji": "せっけん",
            "nihongo": "せっけん",
            "vietnam": "xà bông tắm"
        },
        {
            "kanji": "浴そう",
            "nihongo": "よくそう",
            "vietnam": "bồn tắm"
        },
        {
            "kanji": "浴室",
            "nihongo": "よくしつ",
            "vietnam": "phòng tắm"
        }
    ],
    "p1_c6_b2": [
        {
            "kanji": "歯ブラシ",
            "nihongo": "はブラシ",
            "vietnam": "bàn chải đánh răng"
        },
        {
            "kanji": "歯磨き粉",
            "nihongo": "はみがきこ",
            "vietnam": "kem đánh răng"
        },
        {
            "kanji": "シェーバー",
            "nihongo": "シェーバー",
            "vietnam": "máy cạo râu"
        },
        {
            "kanji": "化粧水",
            "nihongo": "けしょうすい",
            "vietnam": "toner dưỡng da"
        },
        {
            "kanji": "耳かき",
            "nihongo": "みみかき",
            "vietnam": "dụng cụ lấy ráy tai"
        },
        {
            "kanji": "爪切り",
            "nihongo": "つめきり",
            "vietnam": "dụng cụ cắt móng tay"
        },
        {
            "kanji": "クリーム",
            "nihongo": "クリーム",
            "vietnam": "kem dưỡng"
        },
        {
            "kanji": "ブラシ",
            "nihongo": "ブラシ",
            "vietnam": "bàn chải"
        },
        {
            "kanji": "くし",
            "nihongo": "くし",
            "vietnam": "lược"
        }
    ],
    "p1_c8_b1": [
        {
            "kanji": "戸",
            "nihongo": "と",
            "vietnam": "cửa"
        },
        {
            "kanji": "窓",
            "nihongo": "まど",
            "vietnam": "cửa sổ"
        },
        {
            "kanji": "網戸",
            "nihongo": "あみど",
            "vietnam": "cửa lưới"
        },
        {
            "kanji": "電気",
            "nihongo": "でんき",
            "vietnam": "đèn điện"
        },
        {
            "kanji": "カーテン",
            "nihongo": "カーテン",
            "vietnam": "rèm cửa"
        },
        {
            "kanji": "テレビ",
            "nihongo": "テレビ",
            "vietnam": "tivi"
        },
        {
            "kanji": "携帯電話",
            "nihongo": "けいたいでんわ",
            "vietnam": "điện thoại di động"
        },
        {
            "kanji": "タンス",
            "nihongo": "タンス",
            "vietnam": "tủ"
        }
    ],
    "p1_c8_b2": [
        {
            "kanji": "ごみ箱",
            "nihongo": "ごみばこ",
            "vietnam": "thùng rác"
        },
        {
            "kanji": "洗濯機",
            "nihongo": "せんたくき",
            "vietnam": "máy giặt"
        },
        {
            "kanji": "乾燥機",
            "nihongo": "かんそうき",
            "vietnam": "máy sấy khô"
        },
        {
            "kanji": "ティッシュペーパー",
            "nihongo": "ティッシュペーパー",
            "vietnam": "giấy ăn"
        },
        {
            "kanji": "洗剤",
            "nihongo": "せんざい",
            "vietnam": "chất tẩy rửa"
        },
        {
            "kanji": "水道",
            "nihongo": "すいどう",
            "vietnam": "nước máy"
        },
        {
            "kanji": "雑巾",
            "nihongo": "ぞうきん",
            "vietnam": "giẻ lau"
        },
        {
            "kanji": "バケツ",
            "nihongo": "バケツ",
            "vietnam": "xô"
        },
        {
            "kanji": "湯たんぽ",
            "nihongo": "ゆたんぽ",
            "vietnam": "túi chườm nóng"
        },
        {
            "kanji": "新聞",
            "nihongo": "しんぶん",
            "vietnam": "báo"
        },
        {
            "kanji": "写真",
            "nihongo": "しゃしん",
            "vietnam": "ảnh"
        }
    ],
    "p1_c8_b3": [
        {
            "kanji": "父",
            "nihongo": "ちち",
            "vietnam": "cha"
        },
        {
            "kanji": "母",
            "nihongo": "はは",
            "vietnam": "mẹ"
        },
        {
            "kanji": "夫",
            "nihongo": "おっと",
            "vietnam": "chồng"
        },
        {
            "kanji": "妻",
            "nihongo": "つま",
            "vietnam": "vợ"
        },
        {
            "kanji": "息子",
            "nihongo": "むすこ",
            "vietnam": "con trai"
        },
        {
            "kanji": "娘",
            "nihongo": "むすめ",
            "vietnam": "con gái"
        },
        {
            "kanji": "孫",
            "nihongo": "まご",
            "vietnam": "cháu"
        },
        {
            "kanji": "兄",
            "nihongo": "あに",
            "vietnam": "anh trai"
        },
        {
            "kanji": "弟",
            "nihongo": "おとうと",
            "vietnam": "em trai"
        },
        {
            "kanji": "姉",
            "nihongo": "あね",
            "vietnam": "chị gái"
        },
        {
            "kanji": "妹",
            "nihongo": "いもうと",
            "vietnam": "em gái"
        }
    ],
    "p1_c8_b4": [
        {
            "kanji": "医師",
            "nihongo": "いし",
            "vietnam": "bác sỹ"
        },
        {
            "kanji": "看護師",
            "nihongo": "かんごし",
            "vietnam": "y tá"
        },
        {
            "kanji": "介護福祉士",
            "nihongo": "かいごふくしし",
            "vietnam": "chuyên viên điều dưỡng phúc lợi"
        },
        {
            "kanji": "介護職員",
            "nihongo": "かいごしょくいん",
            "vietnam": "nhân viên chăm sóc phúc lợi"
        },
        {
            "kanji": "理学療法士（PT）",
            "nihongo": "りがくりょうほうし",
            "vietnam": "chuyên viên vật lý trị liệu (PT)"
        },
        {
            "kanji": "作業療法士（OT）",
            "nihongo": "さぎょうりょうほうし",
            "vietnam": "chuyên viên trị liệu cơ năng (OT)"
        },
        {
            "kanji": "言語聴覚士（ST）",
            "nihongo": "げんごちょうかくし",
            "vietnam": "chuyên viên trị liệu về nghe nói và ngôn ngữ (ST)"
        },
        {
            "kanji": "ケアマネジャー（介護支援専門員）",
            "nihongo": "ケアマネジャー（かいごしえんせんもんいん）",
            "vietnam": "care manager (chuyên viên hỗ trợ điều dưỡng)"
        },
        {
            "kanji": "栄養士",
            "nihongo": "えいようし",
            "vietnam": "chuyên gia dinh dưỡng"
        },
        {
            "kanji": "相談員",
            "nihongo": "そうだんいん",
            "vietnam": "nhân viên tư vấn về đời sống"
        },
        {
            "kanji": "利用者",
            "nihongo": "りようしゃ",
            "vietnam": "người sử dụng"
        },
        {
            "kanji": "患者",
            "nihongo": "かんじゃ",
            "vietnam": "bệnh nhân"
        }
    ],
    "p2_c1_b1": [
        {
            "kanji": "脳",
            "nihongo": "のう",
            "vietnam": "não"
        },
        {
            "kanji": "気管",
            "nihongo": "きかん",
            "vietnam": "khí quản"
        },
        {
            "kanji": "気管支",
            "nihongo": "きかんし",
            "vietnam": "phế quản"
        },
        {
            "kanji": "食道",
            "nihongo": "しょくどう",
            "vietnam": "thực quản"
        },
        {
            "kanji": "肺",
            "nihongo": "はい",
            "vietnam": "phổi"
        },
        {
            "kanji": "肝臓",
            "nihongo": "かんぞう",
            "vietnam": "gan"
        },
        {
            "kanji": "腎臓",
            "nihongo": "じんぞう",
            "vietnam": "thận"
        },
        {
            "kanji": "小腸",
            "nihongo": "しょうちょう",
            "vietnam": "ruột non"
        },
        {
            "kanji": "大腸",
            "nihongo": "だいちょう",
            "vietnam": "đại tràng"
        },
        {
            "kanji": "膀胱",
            "nihongo": "ぼうこう",
            "vietnam": "bàng quang"
        },
        {
            "kanji": "直腸",
            "nihongo": "ちょくちょう",
            "vietnam": "trực tràng"
        },
        {
            "kanji": "肛門",
            "nihongo": "こうもん",
            "vietnam": "hậu môn"
        }
    ],
    "p2_c1_b2": [
        {
            "kanji": "吐き気",
            "nihongo": "はきけ",
            "vietnam": "buồn nôn"
        },
        {
            "kanji": "痰",
            "nihongo": "たん",
            "vietnam": "đờm"
        },
        {
            "kanji": "熱",
            "nihongo": "ねつ",
            "vietnam": "sốt"
        },
        {
            "kanji": "咳",
            "nihongo": "せき",
            "vietnam": "ho"
        },
        {
            "kanji": "痛み",
            "nihongo": "いたみ",
            "vietnam": "đau"
        },
        {
            "kanji": "かゆみ",
            "nihongo": "かゆみ",
            "vietnam": "ngứa"
        },
        {
            "kanji": "体温",
            "nihongo": "たいおん",
            "vietnam": "nhiệt độ cơ thể"
        },
        {
            "kanji": "脈拍",
            "nihongo": "みゃくはく",
            "vietnam": "mạch đập"
        },
        {
            "kanji": "呼吸",
            "nihongo": "こきゅう",
            "vietnam": "hô hấp"
        },
        {
            "kanji": "測定",
            "nihongo": "そくてい",
            "vietnam": "cân đo"
        },
        {
            "kanji": "体調",
            "nihongo": "たいちょう",
            "vietnam": "tình trạng sức khỏe"
        },
        {
            "kanji": "表情",
            "nihongo": "ひょうじょう",
            "vietnam": "biểu hiện"
        }
    ],
    "p2_c1_b3": [
        {
            "kanji": "下痢",
            "nihongo": "げり",
            "vietnam": "tiêu chảy"
        },
        {
            "kanji": "便秘",
            "nihongo": "べんぴ",
            "vietnam": "táo bón"
        },
        {
            "kanji": "失禁",
            "nihongo": "しっきん",
            "vietnam": "Sự không kiểm soát (tự chủ) được trong đại tiện, tiểu tiện"
        },
        {
            "kanji": "やけど",
            "nihongo": "やけど",
            "vietnam": "phỏng"
        },
        {
            "kanji": "骨折",
            "nihongo": "こっせつ",
            "vietnam": "gãy xương"
        },
        {
            "kanji": "転倒",
            "nihongo": "てんとう",
            "vietnam": "té ngã"
        }
    ],
    "p2_c2_b1": [
        {
            "kanji": "あおむけ（仰臥位）",
            "nihongo": "あおむけ（ぎょうがい）",
            "vietnam": "nằm ngửa (tư thế ngửa)"
        },
        {
            "kanji": "うつぶせ（腹臥位）",
            "nihongo": "うつぶせ（ふくがい）",
            "vietnam": "nằm sấp (tư thế sấp)"
        },
        {
            "kanji": "横向き（側臥位）",
            "nihongo": "よこむき（そくがい）",
            "vietnam": "nằm nghiêng (tư thế nghiêng)"
        },
        {
            "kanji": "体位",
            "nihongo": "たいい",
            "vietnam": "tư thế cơ thể"
        },
        {
            "kanji": "重心",
            "nihongo": "じゅうしん",
            "vietnam": "trọng tâm"
        },
        {
            "kanji": "座位",
            "nihongo": "ざい",
            "vietnam": "tư thế ngồi"
        },
        {
            "kanji": "立位",
            "nihongo": "りつい",
            "vietnam": "tư thế đứng"
        },
        {
            "kanji": "端座位",
            "nihongo": "たんざい",
            "vietnam": "tư thế ngồi thả chân xuống"
        },
        {
            "kanji": "患側",
            "nihongo": "かんそく",
            "vietnam": "bên bị liệt"
        },
        {
            "kanji": "健側",
            "nihongo": "けんそく",
            "vietnam": "bên khỏe mạnh"
        },
        {
            "kanji": "麻痺",
            "nihongo": "まひ",
            "vietnam": "bại liệt"
        }
    ],
    "p2_c4_b1": [
        {
            "kanji": "報告",
            "nihongo": "ほうこく",
            "vietnam": "báo cáo"
        },
        {
            "kanji": "連絡",
            "nihongo": "れんらく",
            "vietnam": "liên lạc"
        },
        {
            "kanji": "相談",
            "nihongo": "そうだん",
            "vietnam": "thảo luận"
        },
        {
            "kanji": "確認",
            "nihongo": "かくにん",
            "vietnam": "xác nhận"
        },
        {
            "kanji": "指導",
            "nihongo": "しどう",
            "vietnam": "hướng dẫn"
        },
        {
            "kanji": "助言",
            "nihongo": "じょげん",
            "vietnam": "khuyên"
        },
        {
            "kanji": "申し送り",
            "nihongo": "もうしおくり",
            "vietnam": "dặn dò"
        },
        {
            "kanji": "記録",
            "nihongo": "きろく",
            "vietnam": "ghi chép"
        }
    ],
    "p2_c5_b1": [
        {
            "kanji": "カラオケ",
            "nihongo": "カラオケ",
            "vietnam": "karaoke"
        },
        {
            "kanji": "トランプ",
            "nihongo": "トランプ",
            "vietnam": "bài tây"
        },
        {
            "kanji": "百人一首",
            "nihongo": "ひゃくにんいっしゅ",
            "vietnam": "thơ Waka trăm nhà Hyakunin Isshu"
        },
        {
            "kanji": "麻雀",
            "nihongo": "まーじゃん",
            "vietnam": "mạt chược"
        },
        {
            "kanji": "習字",
            "nihongo": "しゅうじ",
            "vietnam": "thư pháp"
        }
    ],
    "p2_c5_b2": [
        {
            "kanji": "記録ファイル",
            "nihongo": "きろくファイル",
            "vietnam": "tài liệu ghi chép"
        },
        {
            "kanji": "棚",
            "nihongo": "たな",
            "vietnam": "kệ"
        },
        {
            "kanji": "鍵",
            "nihongo": "かぎ",
            "vietnam": "khóa"
        },
        {
            "kanji": "名札（ネームプレート）",
            "nihongo": "なふだ（ネームプレート）",
            "vietnam": "thẻ tên (bảng tên)"
        },
        {
            "kanji": "AED",
            "nihongo": "AED",
            "vietnam": "Máy sốc tim tự động (AED)"
        }
    ],
    "p2_c5_b3": [
        {
            "kanji": "シフト",
            "nihongo": "シフト",
            "vietnam": "làm theo ca"
        },
        {
            "kanji": "日勤",
            "nihongo": "にっきん",
            "vietnam": "ca ngày"
        },
        {
            "kanji": "夜勤",
            "nihongo": "やきん",
            "vietnam": "ca đêm"
        },
        {
            "kanji": "遅番",
            "nihongo": "おそばん",
            "vietnam": "ca chiều"
        },
        {
            "kanji": "早番",
            "nihongo": "はやばん",
            "vietnam": "ca sáng"
        },
        {
            "kanji": "有給休暇",
            "nihongo": "ゆうきゅうきゅうか",
            "vietnam": "nghỉ có lương"
        },
        {
            "kanji": "公休",
            "nihongo": "こうきゅう",
            "vietnam": "nghỉ theo luật định"
        },
        {
            "kanji": "遅刻",
            "nihongo": "ちこく",
            "vietnam": "đi trễ"
        },
        {
            "kanji": "早退",
            "nihongo": "そうたい",
            "vietnam": "về sớm"
        },
        {
            "kanji": "欠勤",
            "nihongo": "けっきん",
            "vietnam": "nghỉ làm"
        },
        {
            "kanji": "病欠",
            "nihongo": "びょうけつ",
            "vietnam": "nghỉ bệnh"
        }
    ]
};
