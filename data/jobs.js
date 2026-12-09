/*
  求人データ
  - 求人を追加するときは、この配列に1件ずつ追加する
  - status: "open"（募集中）のものだけがサイトに表示される。締め切ったら "closed" にするか、データごと削除する
  - langs: 表示する言語ページ（"vn" = ベトナム語, "mm" = ミャンマー語）
  - 企業名は、企業の了解がある場合のみ companyName に入れる（空なら「お問い合わせください」と表示）
*/
window.JOBS = [
  {
    id: "01",
    status: "open",
    langs: ["vn", "mm"],
    updated: "2026-12-09",
    icon: "kitchen",
    companyName: "",
    ja: { title: "病院・福祉施設の給食提供スタッフ" },

    vn: {
      title: "Nhân viên suất ăn tại bệnh viện, cơ sở phúc lợi",
      location: "Sapporo, Asahikawa, Hakodate, Kitami (Hokkaido)",
      employment: "Nhân viên hợp đồng (không thời hạn)",
      wageMain: "1.200 yên / giờ",
      wageSub: "Thu nhập tháng tham khảo: khoảng 206.400 yên (8 giờ/ngày × 21,5 ngày/tháng, chưa gồm tiền làm thêm giờ)",
      points: [
        "Giờ ăn của bệnh viện cố định, dễ sắp xếp cuộc sống",
        "Ít công việc tiếp khách",
        "Có ký túc xá, công ty trả 70% tiền nhà"
      ],
      sections: [
        { h: "Công việc", rows: [
          ["Nội dung", "Phục vụ suất ăn tại bệnh viện, cơ sở phúc lợi: chia suất ăn, bày món, phát suất ăn, rửa bát đĩa, quản lý vệ sinh, dọn dẹp bếp."],
          ["Ngành", "Suất ăn (ủy thác) cho cơ sở y tế, phúc lợi"],
          ["Nơi làm việc", "Sapporo, Asahikawa, Hakodate, Kitami (Hokkaido)"],
          ["Hình thức", "Nhân viên hợp đồng (không thời hạn). Thử việc 2 tháng (đãi ngộ và lương không thay đổi)."]
        ]},
        { h: "Lương và phụ cấp", rows: [
          ["Lương", "1.200 yên / giờ"],
          ["Thu nhập tháng tham khảo", "Khoảng 206.400 yên (trường hợp làm 8 giờ/ngày × 21,5 ngày/tháng, chưa gồm tiền làm thêm giờ)"],
          ["Ngày trả lương", "Chốt cuối tháng, trả ngày 15 tháng sau"],
          ["Thưởng nhỏ", "2 lần/năm (tháng 7, tháng 12), 3.000 – 100.000 yên/lần"],
          ["Phụ cấp ăn", "140 yên × số ngày làm việc"],
          ["Tiền đi lại", "Thanh toán theo thực tế (theo quy định công ty)"],
          ["Khoản trừ", "Phí hội thân thiện 700 yên/tháng (trừ vào lương)"]
        ]},
        { h: "Thời gian làm việc và ngày nghỉ", rows: [
          ["Giờ làm", "Làm theo ca trong khung 5:00 – 20:00. Làm thực tế 8 giờ, nghỉ giải lao nguyên tắc 1 giờ."],
          ["Làm thêm giờ", "Có (trung bình 10 – 20 giờ/tháng, tối đa 40 giờ/tháng)"],
          ["Ngày nghỉ", "9 ngày/tháng, nghỉ Tết, nghỉ hè. Từ 108 ngày/năm trở lên."],
          ["Nghỉ phép có lương", "Theo luật, sau 6 tháng làm việc liên tục và đi làm từ 80% số ngày quy định trở lên"]
        ]},
        { h: "Nhà ở và chế độ", rows: [
          ["Ký túc xá", "Có nhà do công ty thuê. Tiền nhà khoảng 16.500 – 18.000 yên/tháng (công ty trả 70% tiền thuê 55.000 – 60.000 yên). Tiền điện nước, ga và chỗ đậu xe tự trả. Bảo hiểm hỏa hoạn do công ty trả. Có thể chọn phòng có sẵn nội thất."],
          ["Bảo hiểm", "Đầy đủ bảo hiểm xã hội (y tế, hưu trí, việc làm, tai nạn lao động)"],
          ["Khác", "Cho mượn đồng phục (gồm giày bếp). Khám sức khỏe khi vào làm tự trả, sau 2 tháng làm việc được hỗ trợ tối đa 10.000 yên. Xét nghiệm phân do công ty trả. Không có trợ cấp thôi việc. Người ở xa được công ty trả tiền đi lại khi đến nhận việc (chi phí chuyển nhà tự trả)."],
          ["Hút thuốc", "Cấm hút thuốc trong khuôn viên (có chỗ hút thuốc ngoài trời)"]
        ]},
        { h: "Điều kiện ứng tuyển", rows: [
          ["Tư cách", "Đáp ứng một trong hai điều kiện: ① Đang lưu trú với tư cách Kỹ năng đặc định số 1 ngành dịch vụ ăn uống (外食業). ② Đã hoàn thành thực tập kỹ năng ngành \"chế biến suất ăn tại cơ sở y tế, phúc lợi\"."],
          ["Tiếng Nhật", "JLPT N4 trở lên"],
          ["Tuổi", "Không giới hạn"]
        ]}
      ]
    },

    mm: {
      title: "ဆေးရုံ・လူမှုဖူလုံရေးဌာန အစားအစာ ဝန်ဆောင်မှု ဝန်ထမ်း",
      location: "ဆပ်ပိုရို၊ အာဆာဟိကာဝါ၊ ဟာကိုဒါတဲ၊ ခိတ်မိ (ဟော့ကိုက်ဒို)",
      employment: "စာချုပ်ဝန်ထမ်း (သက်တမ်း ကန့်သတ်ချက် မရှိ)",
      wageMain: "တစ်နာရီ 1,200 ယန်း",
      wageSub: "လစဉ်ဝင်ငွေ ခန့်မှန်း - 206,400 ယန်းခန့် (တစ်ရက် 8 နာရီ × တစ်လ 21.5 ရက်၊ အချိန်ပိုကြေး မပါ)",
      points: [
        "ဆေးရုံ၏ ထမင်းစားချိန် သတ်မှတ်ထားသဖြင့် နေ့စဉ်ဘဝ စီစဉ်ရ လွယ်ကူ",
        "ဧည့်ဝန်ဆောင်မှု အလုပ် နည်း",
        "အဆောင်ရှိ၊ အိမ်လခ 70% ကို ကုမ္ပဏီက ကျခံ"
      ],
      sections: [
        { h: "အလုပ်", rows: [
          ["အလုပ်အကြောင်းအရာ", "ဆေးရုံနှင့် လူမှုဖူလုံရေးဌာနများတွင် အစားအစာ ပြင်ဆင်ပေးခြင်း - ဟင်းခွဲထည့်ခြင်း၊ အစားအစာ ဝေငှခြင်း၊ ပန်းကန်ဆေးခြင်း၊ သန့်ရှင်းရေး စီမံခြင်း၊ မီးဖိုချောင် သန့်ရှင်းရေး စသည်။"],
          ["လုပ်ငန်းအမျိုးအစား", "ဆေးဘက်・လူမှုဖူလုံရေးဌာနများအတွက် အစားအစာ ဝန်ဆောင်မှု (ကန်ထရိုက်)"],
          ["အလုပ်နေရာ", "ဆပ်ပိုရို၊ အာဆာဟိကာဝါ၊ ဟာကိုဒါတဲ၊ ခိတ်မိ (ဟော့ကိုက်ဒို)"],
          ["အလုပ်အမျိုးအစား", "စာချုပ်ဝန်ထမ်း (သက်တမ်း ကန့်သတ်ချက် မရှိ)။ အစမ်းခန့်ကာလ 2 လ (လစာနှင့် အခြေအနေ မပြောင်းလဲ)။"]
        ]},
        { h: "လစာနှင့် ထောက်ပံ့ကြေး", rows: [
          ["လစာ", "တစ်နာရီ 1,200 ယန်း"],
          ["လစဉ်ဝင်ငွေ ခန့်မှန်း", "206,400 ယန်းခန့် (တစ်ရက် 8 နာရီ × တစ်လ 21.5 ရက် လုပ်ကိုင်ပါက၊ အချိန်ပိုကြေး မပါ)"],
          ["လစာထုတ်ရက်", "လကုန်တွင် စာရင်းပိတ်ပြီး နောက်လ 15 ရက်နေ့တွင် ပေးချေ"],
          ["ဆုကြေး", "တစ်နှစ် 2 ကြိမ် (ဇူလိုင်၊ ဒီဇင်ဘာ)၊ တစ်ကြိမ်လျှင် 3,000 – 100,000 ယန်း"],
          ["အစားအသောက် ထောက်ပံ့ကြေး", "140 ယန်း × အလုပ်ဆင်းရက်"],
          ["ခရီးစရိတ်", "အမှန်တကယ် ကုန်ကျငွေ ပေး (ကုမ္ပဏီ စည်းမျဉ်းအတိုင်း)"],
          ["လစာမှ နုတ်ယူငွေ", "ဝန်ထမ်းအသင်းကြေး တစ်လ 700 ယန်း"]
        ]},
        { h: "အလုပ်ချိန်နှင့် ပိတ်ရက်", rows: [
          ["အလုပ်ချိန်", "5:00 – 20:00 အတွင်း အလှည့်ကျ။ အမှန်တကယ် 8 နာရီ၊ နားချိန် မူအားဖြင့် 1 နာရီ။"],
          ["အချိန်ပို", "ရှိ (တစ်လ ပျမ်းမျှ 10 – 20 နာရီ၊ အများဆုံး တစ်လ 40 နာရီ)"],
          ["ပိတ်ရက်", "တစ်လ 9 ရက်၊ နှစ်ကူး ပိတ်ရက်၊ နွေရာသီ ပိတ်ရက်။ တစ်နှစ် 108 ရက်နှင့်အထက်။"],
          ["လစာပြည့် ခွင့်", "6 လ ဆက်တိုက် လုပ်ကိုင်ပြီး သတ်မှတ်ရက်၏ 80% နှင့်အထက် တက်ရောက်ပါက ဥပဒေအတိုင်း ပေး"]
        ]},
        { h: "နေထိုင်ရေးနှင့် အခြား", rows: [
          ["အဆောင်", "ကုမ္ပဏီ ငှားထားသော အဆောင် ရှိ။ အဆောင်ခ တစ်လ 16,500 – 18,000 ယန်းခန့် (အိမ်လခ 55,000 – 60,000 ယန်း၏ 70% ကို ကုမ္ပဏီက ကျခံ)။ မီး၊ ရေ၊ ဓာတ်ငွေ့ခနှင့် ကားရပ်ခ ကိုယ်တိုင်ကျခံ။ မီးအာမခံ ကုမ္ပဏီကျခံ။ ပရိဘောဂပါ အခန်း ရွေးနိုင်။"],
          ["အာမခံ", "လူမှုဖူလုံရေး အာမခံ အပြည့်အစုံ (ကျန်းမာရေး၊ ပင်စင်၊ အလုပ်လက်မဲ့၊ အလုပ်ထိခိုက်မှု)"],
          ["အခြား", "ယူနီဖောင်း ငှားပေး (မီးဖိုချောင်ဖိနပ် အပါအဝင်)။ အလုပ်ဝင်ချိန် ကျန်းမာရေးစစ်ဆေးခ ကိုယ်တိုင်ကျခံ၊ 2 လ လုပ်ကိုင်ပြီးနောက် အများဆုံး 10,000 ယန်း ပြန်ပေး။ ဝမ်းစစ်ဆေးခ ကုမ္ပဏီကျခံ။ အလုပ်ထွက် ထောက်ပံ့ကြေး မရှိ။ အဝေးမှ လာသူအတွက် အလုပ်စဝင်ချိန် ခရီးစရိတ် ကုမ္ပဏီကျခံ (အိမ်ပြောင်းစရိတ် ကိုယ်တိုင်ကျခံ)။"],
          ["ဆေးလိပ်", "ဝင်းအတွင်း ဆေးလိပ်မသောက်ရ (အပြင်ဘက်တွင် ဆေးလိပ်သောက်ရန် နေရာ ရှိ)"]
        ]},
        { h: "လျှောက်ထားနိုင်သူ", rows: [
          ["နေထိုင်ခွင့်", "အောက်ပါ တစ်ခုခုနှင့် ကိုက်ညီသူ - ① စားသောက်ဆိုင်လုပ်ငန်း (外食業) Tokutei Ginou 1 ဖြင့် နေထိုင်နေသူ။ ② \"ဆေးရုံ・လူမှုဖူလုံရေးဌာန အစားအစာ ထုတ်လုပ်ရေး\" Ginou Jisshu ပြီးဆုံးသူ။"],
          ["ဂျပန်စာ", "JLPT N4 နှင့်အထက်"],
          ["အသက်", "ကန့်သတ်ချက် မရှိ"]
        ]}
      ]
    }
  },

  {
    id: "02",
    status: "open",
    langs: ["vn"],
    updated: "2026-12-09",
    icon: "building",
    companyName: "",
    ja: { title: "建築施工管理" },

    vn: {
      title: "Quản lý thi công xây dựng (kiến trúc)",
      location: "Trụ sở: quận Shiroishi, Sapporo / Công trường: chủ yếu ở Sapporo và vùng lân cận (không thuyên chuyển)",
      employment: "Nhân viên chính thức (không thời hạn)",
      wageMain: "Lương tháng 261.000 – 486.000 yên",
      wageSub: "Đã gồm phụ cấp cố định. Thu nhập năm dự kiến 4 – 7 triệu yên (quyết định theo kinh nghiệm, tuổi và năng lực).",
      points: [
        "Thời gian làm việc bình quân của nhân viên: 16 năm",
        "Hỗ trợ chi phí lấy chứng chỉ (施工管理技士 cấp 1, 2, kiến trúc sư...)",
        "Không thuyên chuyển, gắn bó lâu dài tại Sapporo"
      ],
      sections: [
        { h: "Công việc", rows: [
          ["Nội dung", "Quản lý thi công tại công trường xây dựng: lập kế hoạch công trình tạm, kế hoạch thi công, quản lý chi phí, an toàn, tiến độ và chất lượng. Tham gia nhiều loại công trình: tòa nhà văn phòng, cơ sở phúc lợi, công trình công cộng, thương mại, nhà chung cư, nhà ở theo thiết kế riêng..."],
          ["Ngành", "Thiết kế và thi công công trình kiến trúc / thi công công trình dân dụng"],
          ["Nơi làm việc", "Trụ sở: quận Shiroishi, thành phố Sapporo, Hokkaido. Công trường: chủ yếu ở Sapporo và vùng lân cận. Không thuyên chuyển."],
          ["Hình thức", "Nhân viên chính thức (không thời hạn)"]
        ]},
        { h: "Lương và phụ cấp", rows: [
          ["Lương", "Lương tháng 261.000 – 486.000 yên (đã gồm phụ cấp cố định). Quyết định theo kinh nghiệm, tuổi và năng lực theo quy định công ty."],
          ["Thu nhập năm dự kiến", "4 – 7 triệu yên"],
          ["Tăng lương / Thưởng", "Tăng lương 1 lần/năm. Thưởng 2 lần/năm (tháng 3, tháng 12), thực tế các năm trước: 4 tháng lương."],
          ["Các loại phụ cấp", "Phụ cấp đi lại, phụ cấp chứng chỉ, phụ cấp nhà ở, phụ cấp gia đình, phụ cấp công trường, phụ cấp nhiên liệu..."],
          ["Làm thêm giờ", "Có. Chi tiết như tiền làm thêm giờ sẽ được xác nhận và quyết định theo kinh nghiệm, điều kiện."]
        ]},
        { h: "Thời gian làm việc và ngày nghỉ", rows: [
          ["Giờ làm", "8:00 – 17:30 (nghỉ giải lao 1 giờ 30 phút)"],
          ["Ngày nghỉ", "Thứ Bảy, Chủ Nhật, ngày lễ, nghỉ hè, nghỉ Tết, nghỉ Olympic, nghỉ World Cup. Khoảng 124 ngày/năm (theo lịch công ty)."]
        ]},
        { h: "Chế độ", rows: [
          ["Bảo hiểm", "Đầy đủ bảo hiểm xã hội (y tế, hưu trí, việc làm, tai nạn lao động)"],
          ["Phúc lợi", "Trợ cấp thôi việc, chế độ tái tuyển dụng, nghỉ chăm con / chăm sóc người thân, hỗ trợ chi phí lấy chứng chỉ, tiền mừng khi lấy được chứng chỉ, hỗ trợ học bổng, du lịch công ty, tiệc giao lưu..."],
          ["Hút thuốc", "Cấm hút thuốc hoàn toàn trong nhà"]
        ]},
        { h: "Điều kiện ứng tuyển", rows: [
          ["Bắt buộc", "Có kinh nghiệm thực tế quản lý thi công kiến trúc / Có bằng lái xe ô tô thông thường"],
          ["Ưu tiên", "Có chứng chỉ 建築施工管理技士, kiến trúc sư..."],
          ["Tư cách lưu trú", "Có tư cách lưu trú được phép làm việc, hoặc có thể xin cấp / chuyển đổi"],
          ["Tiếng Nhật", "Khoảng N2. Không cần chứng chỉ N2 nếu bạn đã có trình độ tương đương nhờ chủ động giao tiếp với người Nhật trong công việc."],
          ["Tuổi", "Không giới hạn (coi trọng kinh nghiệm và năng lực)"]
        ]}
      ]
    }
  }
];
