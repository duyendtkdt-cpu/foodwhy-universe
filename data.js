// DỮ LIỆU ĐÃ CĂN KHUNG CHUẨN — FOOD WHY
window.FOODWHY_CONFIG = {
  "brandName": "FOOD WHY",
  "siteTitle": "Vũ Trụ Nhân Vật FOOD WHY",
  "subtitle": "Từ Phòng Lab Khoa Học đến Bách Khoa 34 Nhân Vật Vi Mô",
  "ctaText": "Follow FOOD WHY",
  "ctaUrl": "https://www.youtube.com/@Foodwhydaily",
  "tiktokUrl": "https://www.tiktok.com/@foodwhy.daily",
  "facebookUrl": "https://www.facebook.com/foodwhy.daily/",
  "version": "v2.1 • Căn khung chuẩn + Công cụ chỉnh khung trực tiếp"
};

window.FOODWHY_FAMILIES = {
  "Nước": {
    "color": "#38BDF8",
    "bg": "#E0F7FF",
    "border": "#0284C7",
    "icon": "💧"
  },
  "Lipid": {
    "color": "#F59E0B",
    "bg": "#FEF3C7",
    "border": "#D97706",
    "icon": "🔥"
  },
  "Glucid": {
    "color": "#FB923C",
    "bg": "#FFEDD5",
    "border": "#EA580C",
    "icon": "🌾"
  },
  "Protein": {
    "color": "#EF4444",
    "bg": "#FEE2E2",
    "border": "#DC2626",
    "icon": "🥩"
  },
  "Vitamin": {
    "color": "#10B981",
    "bg": "#D1FAE5",
    "border": "#059669",
    "icon": "💊"
  },
  "Enzyme": {
    "color": "#6366F1",
    "bg": "#E0E7FF",
    "border": "#4F46E5",
    "icon": "✂️"
  },
  "Acid hữu cơ": {
    "color": "#EAB308",
    "bg": "#FEF9C3",
    "border": "#CA8A04",
    "icon": "🍋"
  },
  "Khí thực phẩm": {
    "color": "#06B6D4",
    "bg": "#CFFAFE",
    "border": "#0891B2",
    "icon": "💨"
  },
  "Cảm quan": {
    "color": "#EC4899",
    "bg": "#FCE7F3",
    "border": "#DB2777",
    "icon": "✨"
  },
  "Khoáng chất": {
    "color": "#64748B",
    "bg": "#F1F5F9",
    "border": "#475569",
    "icon": "🛡️"
  },
  "Độc tố & Kháng DD": {
    "color": "#7C3AED",
    "bg": "#EDE9FE",
    "border": "#6D28D9",
    "icon": "⚠️"
  },
  "Bí ẩn": {
    "color": "#334155",
    "bg": "#E2E8F0",
    "border": "#1E293B",
    "icon": "❓"
  }
};

(function() {
  const prevChars = window.FOODWHY_CHARACTERS || [];
  const nextChars = [
  {
    "id": 13,
    "slug": "co-nuoc",
    "name": "Cô Nước",
    "fullName": "Pet Giọt Nước (Cô Nước)",
    "family": "Nước",
    "subFamily": "Gia tộc Nước • H₂O",
    "tier": "Pet / Slime mini",
    "role": "Trung lập",
    "status": "complete",
    "locked": false,
    "featured": true,
    "avatar": "images/avatars/co-nuoc.webp",
    "cardImage": "images/cards/co-nuoc.webp",
    "sheetFile": "images/sheets/PET GIỌT NƯỚC.webp",
    "sheetCrop": {
      "cx": 12,
      "cy": 58,
      "z": 1.8,
      "cl": 0,
      "cr": 75
    },
    "appearance": "Tinh linh giọt nước xanh dương trong suốt, vệt sáng chữ V trên trán, biểu cảm tinh nghịch.",
    "lore": "Tinh linh giọt nước tinh nghịch, ham vui. Kiếp trước bị sấy bay hơi không dấu vết, kiếp này cô xuyên vào bánh, mứt, thịt khô để khuấy đảo mọi thứ.",
    "quote": "Giữ tôi thì giữ cho chặt, kẻo tôi trốn đi rủ vi khuẩn chơi cùng!",
    "arrow": "↔",
    "states": [
      {
        "label": "Tự do • tăng động",
        "img": "images/states/co-nuoc-s1.webp",
        "desc": "Hiếu động, thích chạy nhảy khắp nơi, nóng là bay vọt đi, dễ rủ vi khuẩn tới chơi."
      },
      {
        "label": "Liên kết • si tình",
        "img": "images/states/co-nuoc-s2.webp",
        "desc": "Ôm chặt đại phân tử bằng vòng liên kết Hydro, nằm im thin thít không rời."
      }
    ],
    "science": "Hoạt độ nước (aw) càng cao, thực phẩm càng dễ hỏng.",
    "relations": [
      {
        "targetId": 34,
        "type": "Đối đầu",
        "note": "Kỵ nhau ra mặt, gặp dầu nóng 180°C là nổ lách tách"
      },
      {
        "targetId": 33,
        "type": "Khắc tinh",
        "note": "Chui vào bánh quy làm Kỹ sư Tinh Bột bị ỉu mềm"
      },
      {
        "targetId": 32,
        "type": "Hòa giải",
        "note": "Phospholipid làm bà mối kéo tay cô với Gã Dầu"
      }
    ],
    "colors": [
      "#38BDF8",
      "#E0F7FF",
      "#0369A1"
    ],
    "voice": "Callirrhoe (Middle pitch, Friendly / Easy-going)",
    "promptAnchor": "[CHARACTER ANCHOR - FREE WATER PET]: Cute 2D girl anime chibi mascot \"Free Water Droplet Pet\" (H2O, Pet/Slime tier, clean cel-shading, no eyeglasses), chubby teardrop-shaped translucent sky-blue water droplet spirit with glossy white highlights, a subtle white V-shaped light reflection on the forehead, big sparkling deep ocean-blue eyes, rosy cheeks, tiny stubby arms and feet, jumping and frolicking joyfully.\n\n[CHARACTER ANCHOR - BOUND WATER PET]: Same droplet spirit standing completely still held gently in place by a glowing light-blue hydrogen-bond ring collar around its body, hugging tightly onto food molecules without moving."
  },
  {
    "id": 34,
    "slug": "ga-dau",
    "name": "Gã Dầu",
    "fullName": "Gã Dầu — Triglyceride",
    "family": "Lipid",
    "subFamily": "Gia tộc Lipid • Triglyceride",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Trung lập",
    "status": "complete",
    "locked": false,
    "featured": true,
    "avatar": "images/avatars/ga-dau.webp",
    "cardImage": "images/cards/ga-dau.webp",
    "sheetFile": "images/sheets/DẦU ĂN.webp",
    "sheetCrop": {
      "cx": 13.5,
      "cy": 58,
      "z": 1.45,
      "cl": 0,
      "cr": 74
    },
    "appearance": "Dáng tròn bóng mượt, áo phao vàng #FFB300 in chữ E hồng tím #E91E63 trước ngực, 3 đuôi Acid béo sau lưng.",
    "lore": "Tay chơi bóng bẩy, nóng tính, ghét Cô Nước ra mặt. Kiếp trước bị Oxy làm ôi khét, kiếp này anh xuyên vào chảo chiên, bơ, sô-cô-la để truyền nhiệt và tạo độ béo.",
    "quote": "Nóng thì tôi truyền nhiệt siêu tốc. Còn Nước thì tránh xa tôi ra!",
    "arrow": "→",
    "states": [
      {
        "label": "Ngầu ở 180°C",
        "img": "images/states/ga-dau-s1.webp",
        "desc": "Bùng năng lượng truyền nhiệt siêu tốc giúp món chiên vàng giòn rụm."
      },
      {
        "label": "Bị hơi nước đẩy lùi",
        "img": "images/states/ga-dau-s2.webp",
        "desc": "Gặp hơi nước thoát ra mạnh là bị lớp màn hơi đẩy văng ra ngoài."
      }
    ],
    "science": "Chất béo truyền nhiệt cực tốt khi chiên, nhưng kỵ nước nên không tan trong nước.",
    "relations": [
      {
        "targetId": 13,
        "type": "Đối đầu",
        "note": "Kỵ nước ra mặt, tách lớp ngay lập tức"
      },
      {
        "targetId": 9,
        "type": "Kẻ thù",
        "note": "Oxy làm gã bị oxy hóa gây mùi ôi khét"
      },
      {
        "targetId": 32,
        "type": "Bà mối",
        "note": "Phospholipid giúp nhũ hóa dầu vào nước"
      },
      {
        "targetId": 22,
        "type": "Đồng đội",
        "note": "Chở nhóm Vitamin A, D, E, K đi khắp cơ thể"
      }
    ],
    "colors": [
      "#FFB300",
      "#E91E63",
      "#4E342E"
    ],
    "voice": "Giọng nam tự tin, hơi gắt khi nóng, dứt khoát",
    "promptAnchor": "[CHARACTER ANCHOR - OIL AGENT TRIGLYCERIDE]: Cute 2D anime chibi-hybrid boy (1:2.5 ratio, clean cel-shading, no eyeglasses), slicked-back glossy golden-yellow hair, confident smug expression, wearing a puffy glossy golden-yellow jacket (#FFB300) over a shirt with a bold magenta letter 'E' (#E91E63), dark brown pants (#4E342E), boots with magenta trim, and 3 flexible golden fatty-acid tails behind his back."
  },
  {
    "id": 33,
    "slug": "ky-su-tinh-bot",
    "name": "Kỹ sư Tinh Bột",
    "fullName": "Kỹ sư Tinh Bột #01",
    "family": "Glucid",
    "subFamily": "Gia tộc Glucid • Công nhân xây dựng",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Chính diện",
    "status": "complete",
    "locked": false,
    "featured": true,
    "avatar": "images/avatars/ky-su-tinh-bot.webp",
    "cardImage": "images/cards/ky-su-tinh-bot.webp",
    "sheetFile": "images/sheets/TINH BỘT.webp",
    "sheetCrop": {
      "cx": 10.9,
      "cy": 57,
      "z": 1.45,
      "cl": 0,
      "cr": 79
    },
    "appearance": "Mũ trắng ngà có chỏm nhánh chữ Y & lục giác, quần yếm vàng cam #FF9800, găng tay trắng; biến giáp Pha Lê & Cao su.",
    "lore": "Công nhân trâu ngựa, bộc trực, hay hoảng. Kiếp trước bị vứt vào sọt rác vì mềm nhũn, kiếp này anh xuyên vào gạo, bánh mì, bánh quy để giữ món ăn giòn mãi.",
    "quote": "Giòn hay mềm không phải lỗi tôi. Là do tôi gặp bao nhiêu nước thôi!",
    "arrow": "→",
    "states": [
      {
        "label": "Bình thường",
        "img": "images/states/tinh-bot-s1.webp",
        "desc": "Trạng thái hạt tinh bột nguyên bản, sẵn sàng xây kết cấu cho món ăn."
      },
      {
        "label": "Giáp Pha Lê • khô, giòn",
        "img": "images/states/tinh-bot-s2.webp",
        "desc": "Trạng thái thủy tinh (Glassy state) khi khô ráo, tạo độ giòn rụm."
      },
      {
        "label": "Cao su • hút ẩm, mềm",
        "img": "images/states/tinh-bot-s3.webp",
        "desc": "Trạng thái cao su (Rubbery state) khi hút ẩm, trở nên dai ỉu."
      }
    ],
    "science": "Tinh bột khô ở trạng thái thủy tinh thì giòn, hút ẩm chuyển sang trạng thái cao su thì mềm ỉu.",
    "relations": [
      {
        "targetId": 13,
        "type": "Khắc tinh",
        "note": "Cô Nước chui vào là anh biến mềm nhũn ngay"
      },
      {
        "targetId": 5,
        "type": "Bị cắt mạch",
        "note": "Enzyme Amylase cầm kéo cắt anh thành đường ngọt"
      },
      {
        "targetId": 29,
        "type": "Đồng nghiệp",
        "note": "Cùng Công nhân Gluten xây dựng cấu trúc bánh mì"
      }
    ],
    "colors": [
      "#FF9800",
      "#FFF8E7",
      "#5D4037"
    ],
    "voice": "Giọng nam nhiệt tình, bộc trực, dễ hốt hoảng khi gặp ẩm",
    "promptAnchor": "[CHARACTER ANCHOR - STARCH ENGINEER #01]: Cute 2D anime chibi-hybrid boy (1:2.5 ratio, clean cel-shading, no eyeglasses), messy brown hair, warm amber eyes, wearing a cream construction helmet (#FFF8E7) with a brown Y-shaped branch antenna on top and hexagonal glucose emblem, bright orange jumpsuit (#FF9800), white work gloves, brown boots (#5D4037). Transforms into Crystal Glassy Armor (crispy) or Melted Rubbery Suit (soggy)."
  },
  {
    "id": 1,
    "slug": "acid-citric",
    "name": "Acid Citric",
    "fullName": "Acid Citric",
    "family": "Acid hữu cơ",
    "subFamily": "Gia tộc Acid hữu cơ • Pet pH-",
    "tier": "Pet / Slime mini",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/BIỆT ĐỘI PET ACID HỮU CƠ.webp",
    "sheetCrop": {
      "cx": 11,
      "cy": 52,
      "z": 1.8,
      "cl": 0,
      "cr": 79
    },
    "appearance": "Pet giọt vàng chanh tươi, đeo huy hiệu dấu trừ pH, năng động.",
    "lore": "Cậu nhóc chua thanh năng động nhất biệt đội Acid. Chuyên chạy lăng xăng trong chanh, cam, nước giải khát để hạ pH và chặn đứng Họa sĩ PPO.",
    "quote": "Chua một chút cho tỉnh táo, vi khuẩn thấy pH tụt là chạy mất dép!",
    "arrow": "→",
    "states": [
      {
        "label": "Chua thanh cân bằng",
        "desc": "Tạo vị chua dịu và bảo vệ màu sắc trái cây tươi."
      }
    ],
    "science": "Acid citric hạ pH thực phẩm, ức chế enzyme hóa nâu PPO và làm chậm vi khuẩn phát triển.",
    "relations": [
      {
        "targetId": 7,
        "type": "Khắc chế",
        "note": "Hạ pH làm Họa sĩ PPO không quét nâu táo/bơ được"
      }
    ],
    "colors": [
      "#FACC15",
      "#FEF08A",
      "#CA8A04"
    ],
    "promptAnchor": ""
  },
  {
    "id": 2,
    "slug": "acid-lactic",
    "name": "Acid Lactic",
    "fullName": "Acid Lactic",
    "family": "Acid hữu cơ",
    "subFamily": "Gia tộc Acid hữu cơ • Pet lên men",
    "tier": "Pet / Slime mini",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/BIỆT ĐỘI PET ACID HỮU CƠ.webp",
    "sheetCrop": {
      "cx": 28,
      "cy": 54.5,
      "z": 1.95,
      "cl": 21,
      "cr": 63
    },
    "appearance": "Pet giọt vàng nhạt sữa, đeo huy hiệu dấu trừ pH, hiền lành.",
    "lore": "Bé acid dịu dàng sinh ra từ quá trình lên men sữa chua, dưa muối, kim chi. Hiền lành nhưng bảo vệ đường ruột và thực phẩm cực kỳ bền bỉ.",
    "quote": "Chua êm dịu thôi, nhưng đừng đùa với hàng rào lên men của tớ nha!",
    "arrow": "→",
    "states": [
      {
        "label": "Lên men êm dịu",
        "desc": "Làm đông tụ sữa chua mịn màng và tạo vị chua thanh."
      }
    ],
    "science": "Lên men lactic giúp bảo quản thực phẩm tự nhiên và tạo cấu trúc sánh mịn cho sữa chua.",
    "relations": [
      {
        "targetId": 21,
        "type": "Tương tác",
        "note": "Hạ pH làm protein sữa đông tụ thành khối mịn"
      }
    ],
    "colors": [
      "#FEF3C7",
      "#FDE68A",
      "#B45309"
    ],
    "promptAnchor": ""
  },
  {
    "id": 3,
    "slug": "acid-acetic",
    "name": "Acid Acetic",
    "fullName": "Acid Acetic",
    "family": "Acid hữu cơ",
    "subFamily": "Gia tộc Acid hữu cơ • Pet giấm",
    "tier": "Pet / Slime mini",
    "role": "Trung lập",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/BIỆT ĐỘI PET ACID HỮU CƠ.webp",
    "sheetCrop": {
      "cx": 47.5,
      "cy": 54.5,
      "z": 1.9,
      "cl": 38,
      "cr": 43
    },
    "appearance": "Pet giọt vàng hổ phách nhạt, đeo huy hiệu dấu trừ pH, sắc sảo.",
    "lore": "Nhân vật sắc sảo, thẳng tính, mùi hương hăng đặc trưng của giấm ăn. Là khắc tinh của nhiều loại vi khuẩn trong món ngâm chua.",
    "quote": "Mùi tôi hơi gắt một xíu, nhưng đồ ngâm có tôi là sạch bóng vi khuẩn!",
    "arrow": "→",
    "states": [
      {
        "label": "Chua gắt bay hơi",
        "desc": "Thẩm thấu nhanh vào nguyên liệu ngâm giấm, ức chế vi sinh vật."
      }
    ],
    "science": "Acid acetic (giấm) có khả năng thấm qua màng tế bào vi khuẩn mạnh, giúp bảo quản đồ muối chua.",
    "relations": [
      {
        "targetId": 1,
        "type": "Đồng đội",
        "note": "Cùng thuộc Biệt đội Pet Acid hữu cơ"
      }
    ],
    "colors": [
      "#D97706",
      "#FDE68A",
      "#78350F"
    ],
    "promptAnchor": ""
  },
  {
    "id": 4,
    "slug": "doc-to-tu-nhien",
    "name": "Độc tố tự nhiên",
    "fullName": "Độc tố tự nhiên",
    "family": "Độc tố & Kháng DD",
    "subFamily": "Độc tố thực vật • Lính gác",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Phản diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/ĐỘC TỐ TỰ NHIÊN.webp",
    "sheetCrop": {
      "cx": 14.5,
      "cy": 48,
      "z": 1.95,
      "cl": 2,
      "cr": 72
    },
    "appearance": "Lính gác áo choàng xanh rêu đậm, viền gai nhọn, dấu cảnh báo tam giác.",
    "lore": "Vệ binh tự vệ của thực vật (như Solanine trong khoai tây mọc mầm hay Cyanide trong măng tươi). Không phải ác bẩm sinh, chỉ là gắt gỏng khi bị ăn sống.",
    "quote": "Cây cỏ cũng biết tự vệ! Muốn ăn an toàn thì gọt vỏ, ngâm luộc cho đàng hoàng!",
    "arrow": "→",
    "states": [
      {
        "label": "Cảnh báo gai nhọn",
        "desc": "Hoạt động mạnh khi nguyên liệu mọc mầm hoặc chưa sơ chế kỹ."
      }
    ],
    "science": "Sơ chế đúng cách (gọt vỏ, ngâm nước, luộc mở nắp) giúp loại bỏ phần lớn độc tố tự nhiên.",
    "relations": [
      {
        "targetId": 13,
        "type": "Bị rửa trôi",
        "note": "Ngâm và luộc với nước giúp hòa tan hoặc bay hơi độc tố"
      }
    ],
    "colors": [
      "#15803D",
      "#14532D",
      "#FACC15"
    ],
    "promptAnchor": ""
  },
  {
    "id": 5,
    "slug": "enzyme-amylase",
    "name": "Enzyme Amylase",
    "fullName": "Enzyme Amylase",
    "family": "Enzyme",
    "subFamily": "Gia tộc Enzyme • Kéo cắt Tinh bột",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/ENZYME 01 (AMYLASE & PROTEASE).webp",
    "sheetCrop": {
      "cx": 14.5,
      "cy": 44,
      "z": 1.8,
      "cl": 0,
      "cr": 71
    },
    "appearance": "Kỹ sư phòng lab áo blouse trắng xanh, cầm kéo cắt mạch tinh bột.",
    "lore": "Chuyên gia cắt tỉa cần mẫn có mặt ngay trong nước bọt và mầm lúa mạch. Chỉ cần thấy Kỹ sư Tinh Bột là anh lấy kéo cắt ngay thành đường ngọt.",
    "quote": "Nhai cơm kỹ một chút đi, để tôi cắt tinh bột thành vị ngọt cho bạn thấy!",
    "arrow": "→",
    "states": [
      {
        "label": "Cắt mạch tốc độ cao",
        "desc": "Thủy phân tinh bột dài thành đường đôi và đường đơn."
      }
    ],
    "science": "Enzyme Amylase thủy phân liên kết tinh bột thành đường maltose và glucose, tạo vị ngọt khi nhai kỹ.",
    "relations": [
      {
        "targetId": 33,
        "type": "Cắt mạch",
        "note": "Cắt chuỗi của Kỹ sư Tinh Bột thành đường"
      },
      {
        "targetId": 30,
        "type": "Tạo ra",
        "note": "Cắt tinh bột tạo ra Đường Đôi Maltose"
      }
    ],
    "colors": [
      "#3B82F6",
      "#EFF6FF",
      "#1E3A8A"
    ],
    "promptAnchor": ""
  },
  {
    "id": 6,
    "slug": "enzyme-protease",
    "name": "Enzyme Protease",
    "fullName": "Enzyme Protease",
    "family": "Enzyme",
    "subFamily": "Gia tộc Enzyme • Cờ lê cắt Đạm",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/ENZYME 01 (AMYLASE & PROTEASE).webp",
    "sheetCrop": {
      "cx": 43.5,
      "cy": 50.5,
      "z": 1.45,
      "cl": 29,
      "cr": 44
    },
    "appearance": "Kỹ sư phòng lab áo blouse trắng cam, cầm cờ lê cắt mạch đạm.",
    "lore": "Thợ cơ khí chuyên làm mềm thịt (như Bromelain trong dứa, Papain trong đu đủ) và ủ nước mắm. Gặp sợi cơ dai mấy anh cũng tháo khớp gọn ơ.",
    "quote": "Thịt dai quá à? Đưa cờ lê đây tôi tháo bớt liên kết đạm cho mềm tan!",
    "arrow": "→",
    "states": [
      {
        "label": "Tháo khớp đạm",
        "desc": "Cắt protein dài thành các chuỗi peptide và acid amin vị umami."
      }
    ],
    "science": "Enzyme Protease thủy phân protein giúp làm mềm thịt và tạo vị ngọt đậm (umami) khi lên men.",
    "relations": [
      {
        "targetId": 26,
        "type": "Tạo ra",
        "note": "Tháo chuỗi đạm giải phóng Anh Chuỗi Acid Amin"
      }
    ],
    "colors": [
      "#F97316",
      "#FFF7ED",
      "#9A3412"
    ],
    "promptAnchor": ""
  },
  {
    "id": 7,
    "slug": "hoa-si-ppo",
    "name": "Họa sĩ PPO",
    "fullName": "Họa sĩ PPO (Polyphenol Oxidase)",
    "family": "Enzyme",
    "subFamily": "Enzyme Oxy hóa • Nghệ sĩ nâu",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Trung lập",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/HỌA SĨ PPO.webp",
    "sheetCrop": {
      "cx": 10.5,
      "cy": 60,
      "z": 1.45,
      "cl": 0,
      "cr": 81
    },
    "appearance": "Họa sĩ đội mũ nồi nâu, cầm cọ quét màu nâu sẫm (phản ứng hóa nâu).",
    "lore": "Gã họa sĩ đam mê tông màu nâu trầm. Hễ táo, chuối, bơ vừa cắt ra gặp Khí Oxy là anh lập tức vung cọ tô thâm bề mặt trong vài phút.",
    "quote": "Cắt táo mà không vắt chanh à? Để tôi vẽ tặng bạn một bức tranh màu nâu nhé!",
    "arrow": "→",
    "states": [
      {
        "label": "Vung cọ hóa nâu",
        "desc": "Kết hợp Oxy biến polyphenol thành sắc tố melanin nâu."
      }
    ],
    "science": "Ngâm nước muối, chần nhiệt hoặc vắt chanh (hạ pH) sẽ bất hoạt enzyme PPO, giữ trái cây trắng đẹp.",
    "relations": [
      {
        "targetId": 9,
        "type": "Cộng sự",
        "note": "Cần Khí Oxy làm chất xúc tác để tô màu nâu"
      },
      {
        "targetId": 1,
        "type": "Khắc tinh",
        "note": "Acid Citric và Vitamin C làm anh bó tay"
      }
    ],
    "colors": [
      "#78350F",
      "#FEF3C7",
      "#451A03"
    ],
    "promptAnchor": ""
  },
  {
    "id": 8,
    "slug": "khang-dinh-duong",
    "name": "Kháng dinh dưỡng",
    "fullName": "Kháng dinh dưỡng (Phytate / Oxalate)",
    "family": "Độc tố & Kháng DD",
    "subFamily": "Kháng dinh dưỡng • Kẻ khóa khoáng",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Phản diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/KHÁNG DINH DƯỠNG.webp",
    "sheetCrop": {
      "cx": 17,
      "cy": 46,
      "z": 1.8,
      "cl": 2,
      "cr": 68
    },
    "appearance": "Kẻ cản trở mặc áo choàng tím than, cầm xích/khóa kìm hãm khoáng chất.",
    "lore": "Gã gác cổng khó tính trong đậu hạt sống và rau giàu oxalate. Thích dùng xích khóa chặt Tinh thể Canxi và Sắt không cho cơ thể hấp thu.",
    "quote": "Ngâm đậu đi rồi nói chuyện, còn không thì đừng hòng lấy Canxi từ tay ta!",
    "arrow": "→",
    "states": [
      {
        "label": "Khóa xích khoáng chất",
        "desc": "Tạo phức bền cản trở hấp thu Canxi, Sắt, Kẽm."
      }
    ],
    "science": "Ngâm hạt, nảy mầm, lên men hoặc nấu chín giúp giảm mạnh chất kháng dinh dưỡng.",
    "relations": [
      {
        "targetId": 20,
        "type": "Khóa tay",
        "note": "Chuyên còng tay Tinh thể Canxi thành muối khó tan"
      }
    ],
    "colors": [
      "#581C87",
      "#F3E8FF",
      "#3B0764"
    ],
    "promptAnchor": ""
  },
  {
    "id": 9,
    "slug": "khi-oxy",
    "name": "Khí Oxy (O₂)",
    "fullName": "Khí Oxy (O₂)",
    "family": "Khí thực phẩm",
    "subFamily": "Khí thực phẩm • Pet oxy hóa",
    "tier": "Pet / Slime mini",
    "role": "Phản diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/KHÍ 01 ($O_2$ & $N_2$).webp",
    "sheetCrop": {
      "cx": 15,
      "cy": 53.5,
      "z": 2,
      "cl": 3,
      "cr": 72
    },
    "appearance": "Pet bong bóng xanh dương nhạt trong suốt, in chữ O₂ trên trán.",
    "lore": "Cậu nhóc hiếu chiến thích đi phá đám đồ ăn bảo quản. Gặp Gã Dầu thì làm ôi khét, gặp Họa sĩ PPO thì tiếp tay làm thâm trái cây.",
    "quote": "Quên kéo kín túi zip rồi kìa! Để tớ vào thăm dầu ăn và vitamin C nha!",
    "arrow": "→",
    "states": [
      {
        "label": "Tấn công oxy hóa",
        "desc": "Gây ôi dầu, mất Vitamin C và thúc đẩy vi sinh vật hiếu khí."
      }
    ],
    "science": "Hút chân không hoặc nạp khí Nitơ giúp loại bỏ Oxy, kéo dài hạn sử dụng thực phẩm.",
    "relations": [
      {
        "targetId": 34,
        "type": "Khắc tinh",
        "note": "Nỗi ám ảnh kiếp trước khiến Gã Dầu bị ôi khét"
      },
      {
        "targetId": 10,
        "type": "Đối lập",
        "note": "Thường bị Khí Nitơ đẩy ra khỏi gói snack"
      }
    ],
    "colors": [
      "#38BDF8",
      "#E0F2FE",
      "#0284C7"
    ],
    "promptAnchor": ""
  },
  {
    "id": 10,
    "slug": "khi-nito",
    "name": "Khí Nitơ (N₂)",
    "fullName": "Khí Nitơ (N₂)",
    "family": "Khí thực phẩm",
    "subFamily": "Khí thực phẩm • Vệ sĩ trơ",
    "tier": "Pet / Slime mini",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/KHÍ 01 ($O_2$ & $N_2$).webp",
    "sheetCrop": {
      "cx": 39,
      "cy": 55.5,
      "z": 1.85,
      "cl": 28,
      "cr": 49
    },
    "appearance": "Pet bong bóng tím nhạt điềm tĩnh, in chữ N₂ trên trán.",
    "lore": "Chàng vệ sĩ trầm tính, trơ lỳ ngồi phồng trong gói bim bim. Không phải hãng 'bán không khí', mà là anh đang làm túi khí chống vỡ và đuổi Oxy!",
    "quote": "Đừng mắng tôi chiếm chỗ gói snack! Không có tôi là bánh vỡ nát và hôi dầu hết đó!",
    "arrow": "→",
    "states": [
      {
        "label": "Đệm khí bảo vệ",
        "desc": "Đuổi Oxy ra ngoài và tạo lớp đệm chống dập nát."
      }
    ],
    "science": "Khí Nitơ trơ về mặt hóa học, được bơm vào bao bì MAP để chống oxy hóa và chống vỡ bánh.",
    "relations": [
      {
        "targetId": 9,
        "type": "Đuổi đi",
        "note": "Chiếm chỗ không cho Oxy lọt vào bao bì"
      },
      {
        "targetId": 34,
        "type": "Bảo vệ",
        "note": "Giữ Gã Dầu trong snack không bị ôi khét"
      }
    ],
    "colors": [
      "#A855F7",
      "#F3E8FF",
      "#7E22CE"
    ],
    "promptAnchor": ""
  },
  {
    "id": 11,
    "slug": "khi-carbonic",
    "name": "Khí Carbonic (CO₂)",
    "fullName": "Khí Carbonic (CO₂)",
    "family": "Khí thực phẩm",
    "subFamily": "Khí thực phẩm • Pet sủi bọt",
    "tier": "Pet / Slime mini",
    "role": "Trung lập",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/KHÍ 02 ($CO_2$ & $C_2H_4$).webp",
    "sheetCrop": {
      "cx": 17,
      "cy": 54.5,
      "z": 2.05,
      "cl": 0,
      "cr": 58
    },
    "appearance": "Pet bong bóng trắng xám sủi bọt, in chữ CO₂ trên trán.",
    "lore": "Cậu bé mê tiệc tùng sủi bọt trong nước ngọt có gas và bánh mì nở xốp. Ngoài ra còn là trợ thủ ức chế vi khuẩn trong bao bì thịt mát.",
    "quote": "Bật nắp là tôi xì ga sảng khoái liền! Đừng lắc mạnh quá nha!",
    "arrow": "→",
    "states": [
      {
        "label": "Sủi bọt sảng khoái",
        "desc": "Tạo cảm giác tê lưỡi và nâng phồng ổ bánh mì."
      }
    ],
    "science": "CO₂ tạo bọt khí cho nước giải khát, làm nở bánh và ức chế vi sinh vật hiếu khí trong bao bì MAP.",
    "relations": [
      {
        "targetId": 29,
        "type": "Cộng tác",
        "note": "Bơm phồng mạng lưới của Công nhân Gluten làm bánh mì xốp"
      }
    ],
    "colors": [
      "#94A3B8",
      "#F1F5F9",
      "#475569"
    ],
    "promptAnchor": ""
  },
  {
    "id": 12,
    "slug": "khi-ethylene",
    "name": "Khí Ethylene (C₂H₄)",
    "fullName": "Khí Ethylene (C₂H₄)",
    "family": "Khí thực phẩm",
    "subFamily": "Khí thực phẩm • Hormone chín",
    "tier": "Pet / Slime mini",
    "role": "Trung lập",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/KHÍ 02 ($CO_2$ & $C_2H_4$).webp",
    "sheetCrop": {
      "cx": 42,
      "cy": 51.5,
      "z": 2,
      "cl": 26,
      "cr": 44
    },
    "appearance": "Pet bong bóng vàng cam phát sáng, in chữ C₂H₄ trên trán.",
    "lore": "Sứ giả thúc chín của vương quốc trái cây. Chỉ cần đặt một quả táo hay chuối chín cạnh trái xanh, cậu sẽ phát tín hiệu làm cả rổ chín rộ.",
    "quote": "Ngửi thấy mùi tôi chưa? Chuẩn bị chuyển màu vàng ngọt lịm hết đi nào!",
    "arrow": "→",
    "states": [
      {
        "label": "Phát tín hiệu chín",
        "desc": "Kích hoạt phân giải tinh bột thành đường và làm mềm pectin."
      }
    ],
    "science": "Ethylene là hormone thực vật dạng khí giúp trái cây hô hấp đột biến chín nhanh và thơm hơn.",
    "relations": [
      {
        "targetId": 27,
        "type": "Làm mềm",
        "note": "Thúc đẩy phân giải Bé Pectin khiến quả chín mềm"
      }
    ],
    "colors": [
      "#FB923C",
      "#FFEDD5",
      "#C2410C"
    ],
    "promptAnchor": ""
  },
  {
    "id": 14,
    "slug": "pet-vi-man-ngot",
    "name": "Pet Vị Mặn / Ngọt",
    "fullName": "Pet Vị Mặn / Ngọt",
    "family": "Cảm quan",
    "subFamily": "Cảm quan Vị • Pet bám lưỡi",
    "tier": "Pet / Slime mini",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/PET VỊ GIÁC BÁM LƯỠI.webp",
    "sheetCrop": {
      "cx": 11,
      "cy": 52,
      "z": 2.15,
      "cl": 2,
      "cr": 79
    },
    "appearance": "Pet khối tinh thể trắng/hồng đào đeo huy hiệu vị giác.",
    "lore": "Cặp bài trùng dễ mến nhất trên đầu lưỡi, giúp món ăn đậm đà và cân bằng hậu vị.",
    "quote": "Chút mặn đẩy chút ngọt lên tận mây xanh!",
    "arrow": "→",
    "states": [
      {
        "label": "Đánh thức gai lưỡi",
        "desc": "Kích hoạt thụ thể vị giác ngay khi hòa tan trong nước bọt."
      }
    ],
    "science": "Một lượng nhỏ muối có thể làm nổi bật cảm nhận vị ngọt bằng cách giảm cảm nhận vị đắng.",
    "relations": [
      {
        "targetId": 31,
        "type": "Đồng đội",
        "note": "Phối hợp chặt với Đường Đơn để bật vị ngọt"
      }
    ],
    "colors": [
      "#F472B6",
      "#FCE7F3",
      "#BE185D"
    ],
    "promptAnchor": ""
  },
  {
    "id": 15,
    "slug": "pet-vi-cay-nong",
    "name": "Pet Vị Cay / Nồng",
    "fullName": "Pet Vị Cay / Nồng",
    "family": "Cảm quan",
    "subFamily": "Cảm quan Vị • Pet nhiệt cay",
    "tier": "Pet / Slime mini",
    "role": "Trung lập",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/PET VỊ GIÁC BÁM LƯỠI.webp",
    "sheetCrop": {
      "cx": 30.5,
      "cy": 51,
      "z": 2.1,
      "cl": 21,
      "cr": 59
    },
    "appearance": "Pet ngọn lửa đỏ rực ranh mãnh, biểu cảm bùng nổ.",
    "lore": "Tiểu quỷ lửa Capsaicin thích đánh lừa não bộ rằng miệng đang cháy! Uống nước lọc không ăn thua đâu, phải gọi sữa có chất béo mới rửa trôi được.",
    "quote": "Uống nước lọc vô ích thôi! Tôi tan trong dầu cơ mà, hê hê!",
    "arrow": "→",
    "states": [
      {
        "label": "Bùng nổ nhiệt ảo",
        "desc": "Kích thích thụ thể nhiệt TRPV1 trên lưỡi."
      }
    ],
    "science": "Cay không phải vị giác mà là cảm giác đau/nóng; Capsaicin tan trong chất béo nên uống sữa giảm cay tốt hơn nước.",
    "relations": [
      {
        "targetId": 34,
        "type": "Hòa tan",
        "note": "Tan trong chất béo/sữa, không chịu thua Cô Nước"
      }
    ],
    "colors": [
      "#EF4444",
      "#FEE2E2",
      "#991B1B"
    ],
    "promptAnchor": ""
  },
  {
    "id": 16,
    "slug": "pet-vi-dang-chat",
    "name": "Pet Vị Đắng / Chát",
    "fullName": "Pet Vị Đắng / Chát",
    "family": "Cảm quan",
    "subFamily": "Cảm quan Vị • Pet tannin",
    "tier": "Pet / Slime mini",
    "role": "Trung lập",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/PET VỊ GIÁC BÁM LƯỠI.webp",
    "sheetCrop": {
      "cx": 49,
      "cy": 51.5,
      "z": 2.15,
      "cl": 40,
      "cr": 40
    },
    "appearance": "Pet khối xanh rêu sẫm góc cạnh, mặt nhăn cau có.",
    "lore": "Ông cụ non cau có trong trà đặc, cà phê và chuối xanh. Đắng chát lúc đầu nhưng hậu vị lại giàu chất chống oxy hóa cực xịn.",
    "quote": "Nhăn mặt thế thôi chứ không có tôi thì cà phê với trà mất hết chiều sâu!",
    "arrow": "→",
    "states": [
      {
        "label": "Se miệng nhẹ",
        "desc": "Tannin liên kết với protein nước bọt tạo cảm giác chát."
      }
    ],
    "science": "Vị chát xuất hiện khi polyphenol/tannin kết tủa nhẹ protein trong nước bọt, làm giảm độ trơn của lưỡi.",
    "relations": [
      {
        "targetId": 21,
        "type": "Tương tác",
        "note": "Thêm sữa (protein) vào trà giúp dịu hẳn vị chát"
      }
    ],
    "colors": [
      "#3F6212",
      "#ECFCCB",
      "#1A2E05"
    ],
    "promptAnchor": ""
  },
  {
    "id": 17,
    "slug": "huong-tuoi-mat",
    "name": "Tinh linh Hương Tươi Mát",
    "fullName": "Tinh linh Hương Tươi Mát",
    "family": "Cảm quan",
    "subFamily": "Cảm quan Hương • Pet có cánh",
    "tier": "Pet / Slime mini",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/TINH LINH HƯƠNG BAY HƠI.webp",
    "sheetCrop": {
      "cx": 11,
      "cy": 43.5,
      "z": 2.3,
      "cl": 2,
      "cr": 79
    },
    "appearance": "Tinh linh xanh bạc hà trong suốt có cánh bướm nhỏ bay bổng.",
    "lore": "Nàng tiên bay cực nhanh trong lá bạc hà, vỏ chanh, rau thơm. Chỉ cần đun sôi mở nắp lâu một chút là nàng vỗ cánh bay đi mất hút.",
    "quote": "Cho tôi vào lúc tắt bếp thôi nha, nấu lâu quá là tôi bay mất đó!",
    "arrow": "→",
    "states": [
      {
        "label": "Bay hơi tức thì",
        "desc": "Tỏa hương thảo mộc mát lành ngay ở nhiệt độ thấp."
      }
    ],
    "science": "Tinh dầu hương tươi mát có điểm sôi thấp nên cần thêm vào cuối quá trình nấu để giữ mùi.",
    "relations": [
      {
        "targetId": 34,
        "type": "Giữ hương",
        "note": "Chất béo giúp níu giữ các tinh linh hương lâu bay hơi hơn"
      }
    ],
    "colors": [
      "#34D399",
      "#D1FAE5",
      "#047857"
    ],
    "promptAnchor": ""
  },
  {
    "id": 18,
    "slug": "huong-hoa-qua",
    "name": "Tinh linh Hương Hoa Quả",
    "fullName": "Tinh linh Hương Hoa Quả",
    "family": "Cảm quan",
    "subFamily": "Cảm quan Hương • Ester ngọt",
    "tier": "Pet / Slime mini",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/TINH LINH HƯƠNG BAY HƠI.webp",
    "sheetCrop": {
      "cx": 30.5,
      "cy": 45,
      "z": 2.55,
      "cl": 21,
      "cr": 60
    },
    "appearance": "Tinh linh hồng phấn có cánh mỏng, tỏa hạt hương ngọt ngào.",
    "lore": "Cô tiên Ester duyên dáng tạo mùi thơm chín mọng cho xoài, dâu, chuối, trà trái cây. Rất dễ bay mùi nếu bảo quản không kín.",
    "quote": "Hương thơm chiếm tới 80% cảm nhận ngon miệng đó, nhớ đậy nắp kín nhé!",
    "arrow": "→",
    "states": [
      {
        "label": "Tỏa hương ngọt ngào",
        "desc": "Bay lên khoang mũi tạo ấn tượng trái cây tươi chín."
      }
    ],
    "science": "Các hợp chất Ester bay hơi quyết định hương thơm đặc trưng của hầu hết trái cây chín.",
    "relations": [
      {
        "targetId": 12,
        "type": "Được kích hoạt",
        "note": "Khí Ethylene thúc trái chín giải phóng nhiều hương hoa quả"
      }
    ],
    "colors": [
      "#F472B6",
      "#FCE7F3",
      "#DB2777"
    ],
    "promptAnchor": ""
  },
  {
    "id": 19,
    "slug": "huong-nuong-beo",
    "name": "Tinh linh Hương Nướng / Béo",
    "fullName": "Tinh linh Hương Nướng / Béo",
    "family": "Cảm quan",
    "subFamily": "Cảm quan Hương • Maillard",
    "tier": "Pet / Slime mini",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/TINH LINH HƯƠNG BAY HƠI.webp",
    "sheetCrop": {
      "cx": 49,
      "cy": 43.5,
      "z": 2.25,
      "cl": 40,
      "cr": 41
    },
    "appearance": "Tinh linh vàng nâu ấm có cánh khói nhỏ, mùi thơm nồng.",
    "lore": "Nghệ sĩ của lò nướng và chảo áp chảo! Chỉ xuất hiện khi Đường Đơn bắt tay Anh Chuỗi Acid Amin ở nhiệt độ cao trong phản ứng Maillard.",
    "quote": "Thơm nức mũi cả xóm chưa? Phản ứng Maillard trên 140°C là sân khấu của tôi!",
    "arrow": "→",
    "states": [
      {
        "label": "Tỏa hương Maillard",
        "desc": "Sinh ra hàng trăm hợp chất thơm lừng từ bánh nướng, thịt nướng, cà phê rang."
      }
    ],
    "science": "Phản ứng Maillard giữa đường khử và acid amin ở nhiệt độ cao tạo nên màu vàng nâu và mùi thơm nướng quyến rũ.",
    "relations": [
      {
        "targetId": 31,
        "type": "Cha mẹ",
        "note": "Sinh ra từ màn bắt tay giữa Đường Đơn và Acid Amin"
      },
      {
        "targetId": 26,
        "type": "Cha mẹ",
        "note": "Cần Anh Chuỗi Acid Amin ở nhiệt độ >140°C"
      }
    ],
    "colors": [
      "#D97706",
      "#FEF3C7",
      "#92400E"
    ],
    "promptAnchor": ""
  },
  {
    "id": 20,
    "slug": "tinh-the-canxi",
    "name": "Tinh thể Canxi (Ca²⁺)",
    "fullName": "Tinh thể Canxi (Ca²⁺)",
    "family": "Khoáng chất",
    "subFamily": "Gia tộc Khoáng chất • Chiến binh giáp",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/TINH THỂ CANXI.webp",
    "sheetCrop": {
      "cx": 12,
      "cy": 57,
      "z": 1.4,
      "cl": 0,
      "cr": 80
    },
    "appearance": "Chiến binh giáp tinh thể trắng bạc ánh xanh băng cứng cáp.",
    "lore": "Hiệp sĩ xương thép trầm tĩnh và bền bỉ. Không chỉ củng cố xương răng mà trong thực phẩm còn làm cầu nối giúp đậu hũ đông chắc và rau củ giòn cứng.",
    "quote": "Cần độ giòn chắc cho thạch hay đậu hũ? Cứ gọi cầu nối Ca²⁺ của tôi!",
    "arrow": "→",
    "states": [
      {
        "label": "Cầu nối tinh thể",
        "desc": "Gắn kết các chuỗi Pectin hoặc Protein tạo gel cứng cáp."
      }
    ],
    "science": "Ion Canxi (Ca²⁺) tạo cầu nối liên kết chéo với Pectin và Protein, giúp thực phẩm săn chắc và giòn hơn.",
    "relations": [
      {
        "targetId": 27,
        "type": "Cộng sự",
        "note": "Bắt tay Bé Pectin tạo màng gel chắc chắn"
      },
      {
        "targetId": 8,
        "type": "Bị cản trở",
        "note": "Kháng dinh dưỡng hay tìm cách khóa tay anh"
      }
    ],
    "colors": [
      "#94A3B8",
      "#F8FAFC",
      "#334155"
    ],
    "promptAnchor": ""
  },
  {
    "id": 21,
    "slug": "ve-si-albumin",
    "name": "Vệ sĩ Albumin",
    "fullName": "Vệ sĩ Albumin",
    "family": "Protein",
    "subFamily": "Gia tộc Protein • Lòng trắng trứng",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/VỆ SĨ ALBUMIN.webp",
    "sheetCrop": {
      "cx": 10.5,
      "cy": 59.5,
      "z": 1.45,
      "cl": 0,
      "cr": 80
    },
    "appearance": "Vệ sĩ áo giáp trắng ngà bồng bềnh (tạo bọt/đông tụ nhiệt).",
    "lore": "Anh vệ sĩ dẻo dai trong lòng trắng trứng. Bình thường trong suốt mềm mại, hễ bị đánh bông thì bung thành mây, còn gặp nóng trên 62°C là lập tức kết khối trắng tinh.",
    "quote": "Đánh bông thì tôi giữ bọt cho bánh xốp, gặp nhiệt thì tôi đông cứng bảo vệ đội hình!",
    "arrow": "→",
    "states": [
      {
        "label": "Đánh bông / Đông tụ nhiệt",
        "desc": "Biến tính tạo bọt khí ổn định hoặc mạng gel trắng đục."
      }
    ],
    "science": "Albumin lòng trắng trứng biến tính và đông tụ bắt đầu từ khoảng 62–65°C, tạo kết cấu vững chắc cho bánh và món trứng.",
    "relations": [
      {
        "targetId": 26,
        "type": "Gia tộc",
        "note": "Cấu tạo từ hàng trăm Anh Chuỗi Acid Amin gấp cuộn"
      }
    ],
    "colors": [
      "#E2E8F0",
      "#FFFFFF",
      "#64748B"
    ],
    "promptAnchor": ""
  },
  {
    "id": 22,
    "slug": "vitamin-tan-trong-dau",
    "name": "Vitamin Tan Trong Dầu",
    "fullName": "Vitamin Tan Trong Dầu (A, D, E, K)",
    "family": "Vitamin",
    "subFamily": "Gia tộc Vitamin • Biệt đội A-D-E-K",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/VITAMIN TAN TRONG DẦU (A, D, E, K).webp",
    "sheetCrop": {
      "cx": 11.5,
      "cy": 56.5,
      "z": 1.3,
      "cl": 0,
      "cr": 76
    },
    "appearance": "Nhân vật tông vàng cam hổ phách, mặc áo giáp viên nang dầu bóng.",
    "lore": "Biệt đội quý tộc chỉ chịu đi xe của Gã Dầu! Ăn cà rốt hay gấc mà không có chút dầu mỡ thì cả nhóm đứng yên không chịu vào cơ thể.",
    "quote": "Cho xin vài giọt dầu ăn đi, không có xe Lipid chở là tụi tôi chịu thua đó!",
    "arrow": "→",
    "states": [
      {
        "label": "Hòa tan trong Lipid",
        "desc": "Hấp thu tối ưu khi chế biến kèm chất béo lành mạnh."
      }
    ],
    "science": "Vitamin A, D, E, K chỉ tan trong chất béo; thêm một ít dầu ăn khi xào/trộn salad giúp tăng hấp thu gấp nhiều lần.",
    "relations": [
      {
        "targetId": 34,
        "type": "Bạn đồng hành",
        "note": "Cần Gã Dầu làm phương tiện vận chuyển vào cơ thể"
      }
    ],
    "colors": [
      "#F59E0B",
      "#FEF3C7",
      "#B45309"
    ],
    "promptAnchor": ""
  },
  {
    "id": 23,
    "slug": "vitamin-b",
    "name": "Vitamin B",
    "fullName": "Vitamin B (Tan trong nước)",
    "family": "Vitamin",
    "subFamily": "Gia tộc Vitamin • Pin năng lượng",
    "tier": "Pet / Slime mini",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/VITAMIN TAN TRONG NƯỚC (B & C).webp",
    "sheetCrop": {
      "cx": 14,
      "cy": 46,
      "z": 1.85,
      "cl": 4,
      "cr": 75
    },
    "appearance": "Pet viên nang phát sáng màu cam vàng năng lượng, in chữ B.",
    "lore": "Cục pin tăng lực của tế bào nhưng rất hay trôi theo nước luộc rau và nước vo gạo quá kỹ.",
    "quote": "Vo gạo nhẹ tay thôi nha, vo kỹ quá là tôi trôi tuột theo nước luôn đó!",
    "arrow": "→",
    "states": [
      {
        "label": "Nạp năng lượng chuyển hóa",
        "desc": "Hỗ trợ chuyển hóa đường, đạm, béo thành năng lượng."
      }
    ],
    "science": "Vitamin nhóm B tan trong nước và nằm nhiều ở lớp cám gạo; vo gạo quá kỹ hoặc luộc nhiều nước sẽ làm thất thoát đáng kể.",
    "relations": [
      {
        "targetId": 13,
        "type": "Dễ bị cuốn trôi",
        "note": "Tan nhanh trong Cô Nước nên cần hấp/xào nhanh"
      }
    ],
    "colors": [
      "#FB923C",
      "#FFEDD5",
      "#EA580C"
    ],
    "promptAnchor": ""
  },
  {
    "id": 24,
    "slug": "vitamin-c",
    "name": "Vitamin C",
    "fullName": "Vitamin C (Acid Ascorbic)",
    "family": "Vitamin",
    "subFamily": "Gia tộc Vitamin • Khiên chống Oxy hóa",
    "tier": "Pet / Slime mini",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/VITAMIN TAN TRONG NƯỚC (B & C).webp",
    "sheetCrop": {
      "cx": 38.5,
      "cy": 47,
      "z": 1.95,
      "cl": 20,
      "cr": 49
    },
    "appearance": "Pet viên nang phát sáng màu xanh ngọc tươi mát, in chữ C.",
    "lore": "Chú pet anh hùng sẵn sàng hy sinh thân mình chặn Khí Oxy để bảo vệ thực phẩm, nhưng lại cực kỳ sợ nhiệt độ cao và ánh nắng.",
    "quote": "Để tôi chặn Oxy cho! Nhưng nhớ đừng đun tôi quá lâu nha, tôi tan biến mất đó!",
    "arrow": "→",
    "states": [
      {
        "label": "Khiên chống oxy hóa",
        "desc": "Trung hòa gốc tự do và ngăn trái cây bị thâm nâu."
      }
    ],
    "science": "Vitamin C rất nhạy với nhiệt, ánh sáng và oxy; ăn tươi hoặc chế biến nhanh giúp giữ tối đa hàm lượng.",
    "relations": [
      {
        "targetId": 9,
        "type": "Khắc chế",
        "note": "Hy sinh thân mình chặn đứng Khí Oxy"
      },
      {
        "targetId": 7,
        "type": "Khắc chế",
        "note": "Chặn phản ứng hóa nâu của Họa sĩ PPO"
      }
    ],
    "colors": [
      "#10B981",
      "#D1FAE5",
      "#047857"
    ],
    "promptAnchor": ""
  },
  {
    "id": 25,
    "slug": "anh-cellulose",
    "name": "Anh Cellulose",
    "fullName": "Anh Cellulose",
    "family": "Glucid",
    "subFamily": "Glucid / Chất xơ • Giáp sợi gỗ",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/ANH CELLULOSE.webp",
    "sheetCrop": {
      "cx": 10.5,
      "cy": 57,
      "z": 1.45,
      "cl": 0,
      "cr": 80
    },
    "appearance": "Chiến binh trầm tĩnh mặc giáp sợi gỗ xanh rêu đậm cứng cỏi.",
    "lore": "Người anh cả điềm đạm của gia tộc Glucid. Dù cơ thể người không tiêu hóa được anh, anh vẫn làm chổi quét sạch đường ruột và giữ độ giòn cho rau củ.",
    "quote": "Enzyme người không cắt nổi giáp tôi đâu, nhưng đường ruột của bạn cần tôi mỗi ngày!",
    "arrow": "→",
    "states": [
      {
        "label": "Khung xương thực vật",
        "desc": "Giữ độ giòn cấu trúc rau củ và hỗ trợ nhu động ruột."
      }
    ],
    "science": "Cellulose là chất xơ không hòa tan giúp tăng thể tích phân, nuôi hệ vi sinh đường ruột và tạo cảm giác no lâu.",
    "relations": [
      {
        "targetId": 5,
        "type": "Miễn nhiễm",
        "note": "Enzyme Amylase không cắt được liên kết β-1,4 của anh"
      }
    ],
    "colors": [
      "#15803D",
      "#DCFCE7",
      "#14532D"
    ],
    "promptAnchor": ""
  },
  {
    "id": 26,
    "slug": "anh-chuoi-acid-amin",
    "name": "Anh Chuỗi Acid Amin",
    "fullName": "Anh Chuỗi Acid Amin",
    "family": "Protein",
    "subFamily": "Gia tộc Protein • Viên gạch sự sống",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/ANH CHUỖI ACID AMIN.webp",
    "sheetCrop": {
      "cx": 10.5,
      "cy": 57,
      "z": 1.45,
      "cl": 0,
      "cr": 80
    },
    "appearance": "Chiến binh chủ lực đỏ đô, quàng khăn bện chuỗi hạt nhiều màu.",
    "lore": "Chiến binh chủ lực xây dựng cơ bắp và tạo vị ngọt thịt Umami. Khi đứng cạnh Đường Đơn trên chảo nóng, anh lập tức tạo ra mùi thơm nướng nức mũi.",
    "quote": "20 loại hạt trên khăn tôi ghép lại là đủ xây nên cả thế giới Protein!",
    "arrow": "→",
    "states": [
      {
        "label": "Tạo vị Umami & Maillard",
        "desc": "Góp phần tạo vị ngọt đậm đà và mùi thơm khi nấu nướng."
      }
    ],
    "science": "Acid amin là đơn vị cấu tạo nên protein; các acid amin tự do như Glutamate tạo nên vị ngon ngọt Umami.",
    "relations": [
      {
        "targetId": 6,
        "type": "Được giải phóng",
        "note": "Enzyme Protease tháo chuỗi protein giải phóng anh"
      },
      {
        "targetId": 19,
        "type": "Tạo ra",
        "note": "Bắt tay Đường Đơn ở nhiệt cao sinh Hương Nướng"
      }
    ],
    "colors": [
      "#B91C1C",
      "#FEE2E2",
      "#7F1D1D"
    ],
    "promptAnchor": ""
  },
  {
    "id": 27,
    "slug": "be-pectin",
    "name": "Bé Pectin",
    "fullName": "Bé Pectin",
    "family": "Glucid",
    "subFamily": "Glucid / Chất xơ hòa tan • Tạo gel",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/BÉ PECTIN.webp",
    "sheetCrop": {
      "cx": 10.5,
      "cy": 57,
      "z": 1.45,
      "cl": 0,
      "cr": 80
    },
    "appearance": "Cô bé tóc xanh bạc hà bồng bềnh, váy gel trong suốt kết dính.",
    "lore": "Cô bé keo kết dính đáng yêu nằm giữa các tế bào trái cây. Gặp đường và acid đúng tỉ lệ, bé sẽ dệt ngay chiếc váy gel sánh mịn cho hũ mứt.",
    "quote": "Muốn mứt dẻo mịn không bị chảy nước? Cứ để váy gel của bé lo!",
    "arrow": "→",
    "states": [
      {
        "label": "Dệt mạng gel mứt",
        "desc": "Giữ nước trong mạng lưới 3D tạo độ đông mịn cho mứt, thạch."
      }
    ],
    "science": "Pectin là chất xơ hòa tan có khả năng tạo gel tự nhiên khi kết hợp với đường và môi trường acid.",
    "relations": [
      {
        "targetId": 20,
        "type": "Bắt tay",
        "note": "Kết hợp Tinh thể Canxi giúp gel chắc hơn"
      },
      {
        "targetId": 12,
        "type": "Bị làm mềm",
        "note": "Trái cây chín dưới tác động Ethylene làm Pectin phân giải"
      }
    ],
    "colors": [
      "#2DD4BF",
      "#CCFBF1",
      "#0F766E"
    ],
    "promptAnchor": ""
  },
  {
    "id": 28,
    "slug": "bo-3-anh-em-acid-beo",
    "name": "Bộ 3 Anh Em Acid Béo",
    "fullName": "Bộ 3 Anh Em Acid Béo",
    "family": "Lipid",
    "subFamily": "Gia tộc Lipid • No & Không no",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Trung lập",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/BỘ 3 ANH EM ACID BÉO.webp",
    "sheetCrop": {
      "cx": 30.5,
      "cy": 57,
      "z": 1.1,
      "cl": 3,
      "cr": 32
    },
    "appearance": "3 anh em mặc đồ vàng – cam – nâu phân biệt mạch no & không no.",
    "lore": "Ba anh em quyết định dầu ăn lỏng hay đặc: anh mạch no đứng thẳng tắp nên dễ đông đặc như mỡ/bơ, còn hai em mạch không no đứng cong queo nên lỏng ở nhiệt độ phòng.",
    "quote": "Thẳng thì xếp khít đông đặc, cong thì lỏng lẻo tốt cho tim mạch nha!",
    "arrow": "→",
    "states": [
      {
        "label": "Mạch thẳng (đặc) vs Mạch cong (lỏng)",
        "desc": "Quyết định điểm nóng chảy và độ bền nhiệt của dầu mỡ."
      }
    ],
    "science": "Cấu trúc liên kết đôi tạo độ gấp khúc trong acid béo không no khiến dầu thực vật ở thể lỏng tại nhiệt độ thường.",
    "relations": [
      {
        "targetId": 34,
        "type": "Cấu tạo nên",
        "note": "3 anh em gắn vào Glycerol tạo thành Gã Dầu Triglyceride"
      }
    ],
    "colors": [
      "#F59E0B",
      "#FEF3C7",
      "#78350F"
    ],
    "promptAnchor": ""
  },
  {
    "id": 29,
    "slug": "cong-nhan-gluten",
    "name": "Công nhân Gluten",
    "fullName": "Công nhân Gluten",
    "family": "Protein",
    "subFamily": "Gia tộc Protein • Mạng đàn hồi",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/CÔNG NHÂN GLUTEN.webp",
    "sheetCrop": {
      "cx": 10.5,
      "cy": 57,
      "z": 1.35,
      "cl": 0,
      "cr": 77
    },
    "appearance": "Công nhân mũ bảo hộ vàng nâu, găng tay đàn hồi dẻo dai.",
    "lore": "Bậc thầy nhào bột của tiệm bánh mì và mì sợi! Khi bột mì gặp nước và được nhào kỹ, anh đan lưới đàn hồi giữ chặt khí CO₂ giúp bánh nở phồng.",
    "quote": "Nhào càng tới tay, lưới tôi càng dai xốp — bánh mì nở bung nóc luôn!",
    "arrow": "→",
    "states": [
      {
        "label": "Đan mạng lưới đàn hồi",
        "desc": "Giữ khí nở và tạo độ dai đặc trưng cho bánh mì, mì gói."
      }
    ],
    "science": "Gluten hình thành khi protein Gliadin và Glutenin trong bột mì kết hợp với nước và lực nhào cơ học.",
    "relations": [
      {
        "targetId": 11,
        "type": "Giữ khí",
        "note": "Ôm chặt bọt Khí CO₂ giúp ổ bánh mì nở xốp"
      },
      {
        "targetId": 33,
        "type": "Đồng nghiệp",
        "note": "Cùng Kỹ sư Tinh Bột tạo cấu trúc bánh mì"
      }
    ],
    "colors": [
      "#D97706",
      "#FEF3C7",
      "#78350F"
    ],
    "promptAnchor": ""
  },
  {
    "id": 30,
    "slug": "duong-doi",
    "name": "Đường Đôi",
    "fullName": "Đường Đôi (Sucrose / Maltose)",
    "family": "Glucid",
    "subFamily": "Gia tộc Glucid • Cặp đôi ngọt ngào",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Trung lập",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/Đường đôi & Tinh bột.webp",
    "sheetCrop": {
      "cx": 18.5,
      "cy": 37.5,
      "z": 1.75,
      "cl": 2,
      "cr": 61
    },
    "appearance": "Cặp đôi mặc đồ cam vàng nắm chặt tay nhau (2 vòng đường).",
    "lore": "Cặp đôi dính như sam trong đường cát trắng (Sucrose) và mạch nha (Maltose). Không chỉ tạo vị ngọt mà còn giữ nước cực giỏi giúp bảo quản mứt lâu hỏng.",
    "quote": "Đừng chỉ nghĩ tụi tôi ngọt, tụi tôi còn khóa chân Cô Nước giữ mứt cực đỉnh đó!",
    "arrow": "→",
    "states": [
      {
        "label": "Tạo ngọt & Caramel hóa",
        "desc": "Nấu nóng trên 160°C sẽ chuyển thành màu cánh gián thơm lừng."
      }
    ],
    "science": "Nồng độ đường cao làm giảm hoạt độ nước (aw), giúp mứt và siro bảo quản được lâu ở nhiệt độ thường.",
    "relations": [
      {
        "targetId": 13,
        "type": "Khóa tay",
        "note": "Giữ chặt Cô Nước làm giảm hoạt độ nước trong mứt"
      },
      {
        "targetId": 31,
        "type": "Tách đôi",
        "note": "Thủy phân tách thành cặp Đường Đơn Glucose & Fructose"
      }
    ],
    "colors": [
      "#FB923C",
      "#FFEDD5",
      "#C2410C"
    ],
    "promptAnchor": ""
  },
  {
    "id": 31,
    "slug": "duong-don",
    "name": "Đường Đơn",
    "fullName": "Đường Đơn (Glucose & Fructose)",
    "family": "Glucid",
    "subFamily": "Gia tộc Glucid • Năng lượng tức thì",
    "tier": "Pet / Slime mini",
    "role": "Trung lập",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/Đường đơn (Glucose & Fructose).webp",
    "sheetCrop": {
      "cx": 16,
      "cy": 57,
      "z": 1.25,
      "cl": 0,
      "cr": 73
    },
    "appearance": "Cặp bé năng động mang huy hiệu lục giác (Glucose) & ngũ giác (Fructose).",
    "lore": "Hai bé siêu quậy nạp năng lượng nhanh nhất vũ trụ! Bé Fructose ngọt gắt khi uống lạnh, còn bé Glucose là nhiên liệu yêu thích của não bộ.",
    "quote": "Hấp thu cái vèo! Nhưng ăn vừa thôi kẻo đường huyết tụi tôi nhảy vọt nha!",
    "arrow": "→",
    "states": [
      {
        "label": "Nạp năng lượng & Maillard",
        "desc": "Tham gia trực tiếp phản ứng tạo màu vàng thơm khi nướng."
      }
    ],
    "science": "Glucose và Fructose là đường đơn hấp thu trực tiếp vào máu và dễ dàng tham gia phản ứng tạo màu Maillard.",
    "relations": [
      {
        "targetId": 19,
        "type": "Tạo hương",
        "note": "Cùng Acid Amin tạo Tinh linh Hương Nướng"
      },
      {
        "targetId": 30,
        "type": "Ghép đôi",
        "note": "Nắm tay nhau tạo thành Đường Đôi Sucrose"
      }
    ],
    "colors": [
      "#F97316",
      "#FFEDD5",
      "#9A3412"
    ],
    "promptAnchor": ""
  },
  {
    "id": 32,
    "slug": "phospholipid",
    "name": "Phospholipid",
    "fullName": "Phospholipid (Bà mối nhũ hóa)",
    "family": "Lipid",
    "subFamily": "Gia tộc Lipid • Chất nhũ hóa",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Chính diện",
    "status": "draft",
    "locked": false,
    "featured": false,
    "avatar": "",
    "sheetFile": "images/sheets/Phospholipid.webp",
    "sheetCrop": {
      "cx": 10.5,
      "cy": 57,
      "z": 1.3,
      "cl": 0,
      "cr": 80
    },
    "appearance": "Nhân vật đầu tròn hồng ưa nước, mặc đồ tím với 2 chân (1 thẳng, 1 cong).",
    "lore": "Bà mối quyền lực nhất vũ trụ FOOD WHY (nổi tiếng là Lecithin trong lòng đỏ trứng & đậu nành). Một tay ôm Cô Nước, một chân móc Gã Dầu, biến hai kẻ thù thành sốt Mayonnaise mịn mượt!",
    "quote": "Nước với Dầu cãi nhau hả? Để bà mối này kéo tay hai đứa làm sốt Mayonnaise!",
    "arrow": "→",
    "states": [
      {
        "label": "Cầu nối Nhũ hóa",
        "desc": "Đầu ưa nước hướng ra nước, đuôi ưa dầu ôm lấy giọt dầu."
      }
    ],
    "science": "Phospholipid có cấu trúc lưỡng cực (đầu ưa nước, đuôi ưa dầu), giúp ổn định hệ nhũ tương như sữa và mayonnaise.",
    "relations": [
      {
        "targetId": 13,
        "type": "Kéo tay",
        "note": "Đầu hồng ưa nước thân thiết với Cô Nước"
      },
      {
        "targetId": 34,
        "type": "Kéo tay",
        "note": "Đuôi ưa béo ôm gọn Gã Dầu giúp hòa quyện"
      }
    ],
    "colors": [
      "#EC4899",
      "#FCE7F3",
      "#7E22CE"
    ],
    "promptAnchor": ""
  },
  {
    "id": 35,
    "slug": "bi-an-35",
    "name": "Nhân vật bí ẩn #35",
    "fullName": "Nhân vật chưa lộ diện",
    "family": "Bí ẩn",
    "subFamily": "Mở khóa theo mốc Follow",
    "tier": "Chibi-Hybrid (1:2.5)",
    "role": "Trung lập",
    "status": "locked",
    "locked": true,
    "featured": false,
    "unlockGoal": "Mở khóa khi FOOD WHY đạt 1.000 Follow!",
    "avatar": "",
    "sheetFile": "",
    "appearance": "Một bóng đen bí ẩn chuẩn bị gia nhập vũ trụ vi mô FOOD WHY.",
    "lore": "Nhân vật số 35 đang ẩn mình trong phòng thí nghiệm FOOD WHY. Theo dõi kênh để sớm mở khóa hồ sơ tuyệt mật này!",
    "quote": "Đoán xem tôi là thành phần bí mật nào trong món ăn yêu thích của bạn?",
    "arrow": "→",
    "states": [],
    "science": "Theo dõi FOOD WHY để khám phá thêm các bí mật khoa học thực phẩm!",
    "relations": [],
    "colors": [
      "#334155",
      "#E2E8F0",
      "#0F172A"
    ],
    "promptAnchor": ""
  }
];
  nextChars.forEach(nc => {
    const pc = prevChars.find(x => x.id === nc.id);
    if (pc) {
      if (pc.avatar && pc.avatar.startsWith("data:")) nc.avatar = pc.avatar;
      if (nc.states && pc.states) {
        nc.states.forEach((st, i) => {
          if (pc.states[i] && pc.states[i].img && pc.states[i].img.startsWith("data:")) st.img = pc.states[i].img;
        });
      }
    }
  });
  window.FOODWHY_CHARACTERS = nextChars;
})();
