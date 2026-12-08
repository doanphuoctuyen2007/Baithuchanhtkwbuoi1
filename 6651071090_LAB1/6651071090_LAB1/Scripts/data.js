const groups = [
  "Truyền thống",
  "Nhân nóng",
  "Đặc sản vùng miền"
];
const products = [
  {
    "id": 1,
    "name": "Đặc biệt Sài Gòn",
    "description": "Thịt nguội, chả lụa, pâté, đồ chua và ngò rí.",
    "price": 32000,
    "group": "Truyền thống",
    "image": "Images/banh-mi-1.jpg"
  },
  {
    "id": 2,
    "name": "Chả lụa",
    "description": "Chả lụa thái lát, dưa leo, ngò rí và nước tương.",
    "price": 22000,
    "group": "Truyền thống",
    "image": "Images/banh-mi-2.jpg"
  },
  {
    "id": 3,
    "name": "Trứng ốp la",
    "description": "Trứng ốp la, tiêu, dưa leo và xốt tương.",
    "price": 20000,
    "group": "Truyền thống",
    "image": "Images/banh-mi-3.jpg"
  },
  {
    "id": 4,
    "name": "Bánh mì bì",
    "description": "Bì heo trộn thính, cà rốt ngâm và nước mắm chua ngọt.",
    "price": 25000,
    "group": "Truyền thống",
    "image": "Images/banh-mi-4.jpg"
  },
  {
    "id": 5,
    "name": "Heo quay",
    "description": "Heo quay da giòn, dưa leo, hành ngò và xốt đậm vị.",
    "price": 35000,
    "group": "Nhân nóng",
    "image": "Images/banh-mi-5.jpg"
  },
  {
    "id": 6,
    "name": "Thịt nướng sả",
    "description": "Thịt heo ướp sả nướng, rau ngò và đồ chua.",
    "price": 30000,
    "group": "Nhân nóng",
    "image": "Images/banh-mi-6.jpg"
  },
  {
    "id": 7,
    "name": "Xíu mại xốt cà",
    "description": "Xíu mại mềm, xốt cà chua, hành lá và tiêu.",
    "price": 28000,
    "group": "Nhân nóng",
    "image": "Images/banh-mi-7.jpg"
  },
  {
    "id": 8,
    "name": "Bò lá lốt",
    "description": "Bò cuốn lá lốt nướng, đậu phộng rang và đồ chua.",
    "price": 34000,
    "group": "Nhân nóng",
    "image": "Images/banh-mi-8.jpg"
  },
  {
    "id": 9,
    "name": "Bánh mì cay Hải Phòng",
    "description": "Một phần hai bánh que nhỏ kẹp pâté, ăn cùng chí chương.",
    "price": 18000,
    "group": "Đặc sản vùng miền",
    "image": "Images/banh-mi-9.jpg"
  },
  {
    "id": 10,
    "name": "Xíu mại Đà Lạt",
    "description": "Bánh mì giòn ăn kèm chén nước dùng xíu mại nóng.",
    "price": 35000,
    "group": "Đặc sản vùng miền",
    "image": "Images/banh-mi-10.webp"
  },
  {
    "id": 11,
    "name": "Chả cá Nha Trang",
    "description": "Chả cá chiên, dưa leo, rau thơm và tương ớt.",
    "price": 29000,
    "group": "Đặc sản vùng miền",
    "image": "Images/banh-mi-11.jpg"
  },
  {
    "id": 12,
    "name": "Thập cẩm Hội An",
    "description": "Xá xíu, pâté, rau thơm và xốt đậm đà.",
    "price": 38000,
    "group": "Đặc sản vùng miền",
    "image": "Images/banh-mi-12.jpg"
  }
];
const articles = [
  {
    "title": "Bên trong ổ bánh mì Sài Gòn",
    "tag": "Chuyện món",
    "pic": 0,
    "intro": "Lát chả mềm, dưa leo mát và lớp vỏ giòn tạo nên ba cảm giác trong cùng một miếng cắn.",
    "body": [
      "Ở Tuyên bán banhmi's, pâté được phết lên mặt trong của bánh trước khi xếp thịt nguội và chả lụa. Lớp phết mỏng giúp vị béo trải đều từ đầu đến cuối ổ.",
      "Đồ chua được để ráo rồi mới cho vào. Vài cọng ngò đặt sau cùng để khi mở gói bánh, bạn ngửi thấy mùi rau thơm trước tiên."
    ]
  },
  {
    "title": "Chén xíu mại bên ổ bánh nóng",
    "tag": "Góc vùng miền",
    "pic": 9,
    "intro": "Với phần xíu mại Đà Lạt, niềm vui nằm ở lần bẻ bánh đầu tiên.",
    "body": [
      "Một phần ở tiệm gồm bánh mì và chén xíu mại nước dùng riêng. Bẻ một miếng vừa tay, chấm phần ruột bánh vào nước dùng rồi ăn cùng viên xíu mại.",
      "Nếu thích cay, hãy thêm ớt từng chút vào chén. Để phần bánh còn lại bên ngoài cho tới lúc ăn để giữ được độ giòn."
    ]
  },
  {
    "title": "Vì sao bánh que đi cùng chí chương?",
    "tag": "Chuyện món",
    "pic": 8,
    "intro": "Bánh que thon nhỏ dành phần nổi bật cho hai vị: pâté và tương ớt.",
    "body": [
      "Trong thực đơn của tiệm, một phần có hai chiếc bánh que. Vỏ mỏng và giòn, bên trong là một lớp pâté dọc theo thân bánh.",
      "Chí chương được để riêng để mỗi người tự chọn độ cay. Chấm nhẹ một đầu bánh, bạn sẽ cảm nhận vị cay cùng độ béo của nhân."
    ]
  }
];
