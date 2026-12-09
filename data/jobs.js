/*
  求人データ（日本語 ja を基準に、英語 en・ベトナム語 vn・ミャンマー語 mm を同じ意味でそろえる）
  - 求人を追加するときは、この配列に1件ずつ追加する
  - status: "open"（募集中）のものだけがサイトに表示される。締め切ったら "closed" にするか、データごと削除する
  - langs: 公開する言語ページ（"vn" = ベトナム語, "mm" = ミャンマー語）。ja / en は確認用で、募集中の求人をすべて表示する
  - 企業名は、企業の了解がある場合のみ companyName に入れる（空なら「お問い合わせください」と表示）
*/
window.JOBS = [
  {
    id: "01",
    status: "open",
    langs: ["vn","mm"],
    updated: "2026-12-09",
    icon: "kitchen",
    companyName: "",

    ja: {
      title: "病院・福祉施設の給食提供スタッフ",
      location: "札幌市、旭川市、函館市、北見市（北海道）",
      employment: "契約社員（期間の定めなし）",
      wageMain: "時給1,200円",
      wageSub: "月収の目安：約206,400円（1日8時間×月21.5日勤務の場合。残業代を含まない）",
      points: [
        "病院の食事の時間が決まっているので、生活リズムを整えやすい",
        "接客の仕事が少ない",
        "寮あり（家賃の70%を会社が負担）"
      ],
      sections: [
        { h: "仕事", rows: [
          ["仕事内容", "病院・福祉施設での給食提供業務。盛り付け、配膳、食事提供、食器洗浄、衛生管理、厨房内の清掃など。"],
          ["業種", "医療・福祉施設の給食（委託給食）"],
          ["勤務地", "札幌市、旭川市、函館市、北見市（北海道）"],
          ["雇用形態", "契約社員（期間の定めなし）。試用期間2か月（その間の待遇・給与の変更なし）。"]
        ]},
        { h: "給与・手当", rows: [
          ["賃金", "時給1,200円"],
          ["月収の目安", "約206,400円（1日8時間×月21.5日勤務の場合。残業代を含まない）"],
          ["給与支払日", "月末締め・翌月15日払い"],
          ["ミニボーナス", "年2回（7月・12月）、1回3,000円〜100,000円"],
          ["食事手当", "140円×勤務日数"],
          ["通勤交通費", "実費支給（会社規定による）"],
          ["控除", "親睦会費 月700円（給与から控除）"]
        ]},
        { h: "勤務時間・休日", rows: [
          ["勤務時間", "5:00〜20:00の間でシフト制。実働8時間、休憩は原則1時間。"],
          ["時間外労働", "あり（月平均10〜20時間、上限は月40時間）"],
          ["休日", "月9日、年末年始休暇、夏季休暇。年間休日108日以上。"],
          ["有給休暇", "入社6か月継続勤務し、所定労働日の8割以上出勤した場合、法定どおり付与"]
        ]},
        { h: "住まい・待遇", rows: [
          ["寮", "会社借り上げ寮あり。寮費は月16,500〜18,000円程度（家賃55,000〜60,000円の70%を会社負担）。光熱費・駐車場代は本人負担。火災保険は会社負担。希望すれば家具付きの部屋も可。"],
          ["保険", "社会保険完備（健康保険、厚生年金、雇用保険、労災保険）"],
          ["その他", "制服貸与（コックシューズ含む）。入社時の健康診断は自己負担、在籍2か月で上限10,000円を支給。検便は会社負担。退職金制度なし。遠方から入社する場合、赴任時の交通費は会社負担（引越し費用は自己負担）。"],
          ["受動喫煙防止", "敷地内禁煙（屋外に喫煙場所あり）"]
        ]},
        { h: "応募資格", rows: [
          ["在留資格", "次のいずれかに当てはまる方。①外食業分野の特定技能1号で在留している方 ②技能実習「医療・福祉施設給食製造作業」を修了した方"],
          ["日本語", "JLPT N4以上"],
          ["年齢", "不問"]
        ]}
      ]
    },

    en: {
      title: "Meal service staff at hospitals and welfare facilities",
      location: "Sapporo, Asahikawa, Hakodate, Kitami (Hokkaido)",
      employment: "Contract employee (no fixed term)",
      wageMain: "1,200 yen per hour",
      wageSub: "Monthly income guide: about 206,400 yen (8 hours/day × 21.5 days/month, excluding overtime pay)",
      points: [
        "Hospital meal times are fixed, so it is easy to keep a regular daily rhythm",
        "Little customer-service work",
        "Dormitory available (the company pays 70% of the rent)"
      ],
      sections: [
        { h: "Job", rows: [
          ["Job description", "Meal service at hospitals and welfare facilities: portioning and plating, serving meals, washing dishes, hygiene management, cleaning the kitchen, etc."],
          ["Industry", "Meal service for medical and welfare facilities (contracted)"],
          ["Work location", "Sapporo, Asahikawa, Hakodate, Kitami (Hokkaido)"],
          ["Employment type", "Contract employee (no fixed term). 2-month probation period (no change in conditions or pay)."]
        ]},
        { h: "Pay and allowances", rows: [
          ["Pay", "1,200 yen per hour"],
          ["Monthly income guide", "About 206,400 yen (when working 8 hours/day × 21.5 days/month, excluding overtime pay)"],
          ["Payday", "Closing at the end of the month, paid on the 15th of the following month"],
          ["Mini bonus", "Twice a year (July and December), 3,000 – 100,000 yen each time"],
          ["Meal allowance", "140 yen × number of working days"],
          ["Commuting allowance", "Actual cost (according to company rules)"],
          ["Deduction", "Social club fee 700 yen/month (deducted from salary)"]
        ]},
        { h: "Working hours and days off", rows: [
          ["Working hours", "Shifts between 5:00 and 20:00. 8 hours of actual work, 1-hour break in principle."],
          ["Overtime", "Yes (10 – 20 hours/month on average, up to 40 hours/month)"],
          ["Days off", "9 days/month, New Year holidays, summer holidays. 108 or more days off per year."],
          ["Paid leave", "Granted by law after 6 months of continuous work with attendance of 80% or more of scheduled working days"]
        ]},
        { h: "Housing and benefits", rows: [
          ["Dormitory", "Company-leased dormitory available. About 16,500 – 18,000 yen/month (the company pays 70% of the 55,000 – 60,000 yen rent). Utilities and parking are paid by the employee. Fire insurance is paid by the company. Furnished rooms available on request."],
          ["Insurance", "Full social insurance (health insurance, pension, employment insurance, workers' accident insurance)"],
          ["Other", "Uniform provided (including kitchen shoes). Health check at joining is paid by the employee; up to 10,000 yen is provided after 2 months of employment. Stool test is paid by the company. No retirement allowance. If joining from far away, travel costs to start work are paid by the company (moving costs are paid by the employee)."],
          ["Smoking", "No smoking on the premises (outdoor smoking area available)"]
        ]},
        { h: "Requirements", rows: [
          ["Residence status", "One of the following: ① Currently living in Japan with Specified Skilled Worker (i) status in the food service industry (外食業) ② Completed Technical Intern Training in \"meal production at medical and welfare facilities\""],
          ["Japanese", "JLPT N4 or above"],
          ["Age", "No limit"]
        ]}
      ]
    },

    vn: {
      title: "Nhân viên phục vụ suất ăn tại bệnh viện và cơ sở phúc lợi",
      location: "Sapporo, Asahikawa, Hakodate, Kitami (Hokkaido)",
      employment: "Nhân viên hợp đồng (hợp đồng không xác định thời hạn)",
      wageMain: "1.200 yên/giờ",
      wageSub: "Thu nhập tháng tham khảo: khoảng 206.400 yên (trường hợp làm 8 giờ/ngày × 21,5 ngày/tháng; chưa bao gồm tiền làm thêm giờ)",
      points: [
        "Giờ ăn ở bệnh viện cố định nên dễ duy trì nếp sinh hoạt đều đặn",
        "Ít phải tiếp xúc, phục vụ khách hàng",
        "Có ký túc xá (công ty chi trả 70% tiền thuê nhà)"
      ],
      sections: [
        { h: "Công việc", rows: [
          ["Nội dung công việc", "Phục vụ suất ăn tại bệnh viện và cơ sở phúc lợi: chia và trình bày món ăn, chuẩn bị và phát suất ăn, rửa bát đĩa, quản lý vệ sinh, dọn dẹp trong bếp, v.v."],
          ["Ngành nghề", "Cung cấp suất ăn cho cơ sở y tế và phúc lợi (dịch vụ suất ăn theo hợp đồng ủy thác)"],
          ["Nơi làm việc", "Sapporo, Asahikawa, Hakodate, Kitami (Hokkaido)"],
          ["Hình thức tuyển dụng", "Nhân viên hợp đồng (hợp đồng không xác định thời hạn). Thời gian thử việc 2 tháng (chế độ đãi ngộ và mức lương không thay đổi trong thời gian này)."]
        ]},
        { h: "Lương và phụ cấp", rows: [
          ["Mức lương", "1.200 yên/giờ"],
          ["Thu nhập tháng tham khảo", "Khoảng 206.400 yên (trường hợp làm 8 giờ/ngày × 21,5 ngày/tháng; chưa bao gồm tiền làm thêm giờ)"],
          ["Ngày chốt lương / trả lương", "Chốt lương vào cuối tháng, trả lương vào ngày 15 tháng sau"],
          ["Thưởng nhỏ", "2 lần/năm (tháng 7 và tháng 12), mỗi lần từ 3.000 đến 100.000 yên"],
          ["Phụ cấp ăn uống", "140 yên × số ngày đi làm"],
          ["Phí đi lại", "Thanh toán theo chi phí thực tế (theo quy định của công ty)"],
          ["Khoản khấu trừ", "Phí hội giao lưu nhân viên 700 yên/tháng (khấu trừ vào lương)"]
        ]},
        { h: "Thời gian làm việc và ngày nghỉ", rows: [
          ["Giờ làm việc", "Làm theo ca trong khung giờ 5:00 – 20:00. Thời gian làm việc thực tế 8 giờ, thời gian nghỉ giải lao về nguyên tắc là 1 giờ."],
          ["Làm thêm giờ", "Có (trung bình 10 – 20 giờ/tháng, tối đa 40 giờ/tháng)"],
          ["Ngày nghỉ", "9 ngày/tháng, nghỉ cuối năm – đầu năm, nghỉ hè. Tổng số ngày nghỉ trong năm từ 108 ngày trở lên."],
          ["Nghỉ phép có lương hằng năm", "Được cấp theo quy định của pháp luật khi làm việc liên tục 6 tháng kể từ ngày vào làm và đi làm từ 80% trở lên số ngày làm việc quy định"]
        ]},
        { h: "Nhà ở và chế độ đãi ngộ", rows: [
          ["Ký túc xá", "Có ký túc xá do công ty thuê. Phí ký túc xá khoảng 16.500 – 18.000 yên/tháng (công ty chi trả 70% tiền thuê nhà 55.000 – 60.000 yên). Tiền điện, nước, ga và phí đỗ xe do người lao động tự chi trả. Bảo hiểm hỏa hoạn do công ty chi trả. Có thể chọn phòng có sẵn đồ nội thất nếu có nhu cầu."],
          ["Bảo hiểm", "Đầy đủ bảo hiểm xã hội (bảo hiểm y tế, bảo hiểm hưu trí phúc lợi, bảo hiểm việc làm, bảo hiểm tai nạn lao động)"],
          ["Chế độ khác", "Cho mượn đồng phục (bao gồm giày bếp). Chi phí khám sức khỏe khi vào làm do người lao động tự chi trả; sau 2 tháng làm việc được hỗ trợ tối đa 10.000 yên. Chi phí xét nghiệm phân do công ty chi trả. Không có chế độ trợ cấp thôi việc. Trường hợp ở xa, công ty chi trả chi phí đi lại khi đến nhận việc (chi phí chuyển nhà do người lao động tự chi trả)."],
          ["Phòng chống hút thuốc thụ động", "Cấm hút thuốc trong khuôn viên (có khu vực hút thuốc ngoài trời)"]
        ]},
        { h: "Điều kiện ứng tuyển", rows: [
          ["Tư cách lưu trú", "Đáp ứng một trong các điều kiện sau: ① Đang lưu trú tại Nhật với tư cách Kỹ năng đặc định số 1, lĩnh vực dịch vụ ăn uống (外食業) ② Đã hoàn thành thực tập kỹ năng ngành nghề \"Chế biến suất ăn tại cơ sở y tế, phúc lợi\" (医療・福祉施設給食製造)"],
          ["Tiếng Nhật", "JLPT N4 trở lên"],
          ["Độ tuổi", "Không giới hạn"]
        ]}
      ]
    },

    mm: {
      title: "ဆေးရုံ・လူမှုဖူလုံရေးဌာနများရှိ အစားအစာ ဝန်ဆောင်မှု ဝန်ထမ်း",
      location: "ဆပ်ပိုရို၊ အာဆာဟိကာဝါ၊ ဟာကိုဒါတေး၊ ခိတမိ (ဟော့ကိုင်းဒိုး)",
      employment: "စာချုပ်ဝန်ထမ်း (သက်တမ်းကန့်သတ်ချက် မရှိသော စာချုပ်)",
      wageMain: "တစ်နာရီ 1,200 ယန်း",
      wageSub: "လစဉ်ဝင်ငွေ ခန့်မှန်းခြေ - 206,400 ယန်းခန့် (တစ်ရက် 8 နာရီ × တစ်လ 21.5 ရက် လုပ်ကိုင်ပါက၊ အချိန်ပိုလုပ်ခ မပါဝင်)",
      points: [
        "ဆေးရုံ၏ ထမင်းကျွေးချိန် သတ်မှတ်ထားသောကြောင့် နေ့စဉ် လူနေမှုပုံစံကို ပုံမှန် ထိန်းရ လွယ်ကူသည်",
        "ဧည့်သည်ကို တိုက်ရိုက် ဝန်ဆောင်မှုပေးရသော အလုပ် နည်းသည်",
        "အဆောင် ရှိသည် (အိမ်လခ၏ 70% ကို ကုမ္ပဏီက ကျခံ)"
      ],
      sections: [
        { h: "အလုပ်", rows: [
          ["အလုပ်အကြောင်းအရာ", "ဆေးရုံနှင့် လူမှုဖူလုံရေးဌာနများတွင် အစားအစာ ဝန်ဆောင်မှုလုပ်ငန်း - ဟင်းပွဲ ခွဲထည့်ခြင်း၊ အစားအစာ ဝေငှခြင်း၊ ပန်းကန်ဆေးခြင်း၊ အစားအသောက် သန့်ရှင်းရေး စီမံခြင်း၊ မီးဖိုချောင် သန့်ရှင်းရေး စသည်။"],
          ["လုပ်ငန်းအမျိုးအစား", "ဆေးဘက်ဆိုင်ရာနှင့် လူမှုဖူလုံရေးဌာနများအတွက် အစားအစာ ဝန်ဆောင်မှု (ကန်ထရိုက်ဖြင့် တာဝန်ယူ)"],
          ["အလုပ်နေရာ", "ဆပ်ပိုရို၊ အာဆာဟိကာဝါ၊ ဟာကိုဒါတေး၊ ခိတမိ (ဟော့ကိုင်းဒိုး)"],
          ["ခန့်အပ်မှု ပုံစံ", "စာချုပ်ဝန်ထမ်း (သက်တမ်းကန့်သတ်ချက် မရှိသော စာချုပ်)။ အစမ်းခန့်ကာလ 2 လ (ထိုကာလအတွင်း လစာနှင့် ခံစားခွင့်များ မပြောင်းလဲပါ)။"]
        ]},
        { h: "လစာနှင့် ထောက်ပံ့ကြေး", rows: [
          ["လုပ်ခ", "တစ်နာရီ 1,200 ယန်း"],
          ["လစဉ်ဝင်ငွေ ခန့်မှန်းခြေ", "206,400 ယန်းခန့် (တစ်ရက် 8 နာရီ × တစ်လ 21.5 ရက် လုပ်ကိုင်ပါက၊ အချိန်ပိုလုပ်ခ မပါဝင်)"],
          ["လစာ စာရင်းပိတ်ရက် / ထုတ်ပေးရက်", "လကုန်တွင် စာရင်းပိတ်ပြီး နောက်လ 15 ရက်နေ့တွင် ထုတ်ပေး"],
          ["ဆုကြေး (အသေး)", "တစ်နှစ် 2 ကြိမ် (ဇူလိုင်လ၊ ဒီဇင်ဘာလ)၊ တစ်ကြိမ်လျှင် 3,000 – 100,000 ယန်း"],
          ["ထမင်းစရိတ် ထောက်ပံ့ကြေး", "140 ယန်း × အလုပ်ဆင်းရက်"],
          ["အသွားအပြန် ခရီးစရိတ်", "အမှန်တကယ် ကုန်ကျစရိတ်အတိုင်း ပေး (ကုမ္ပဏီ စည်းမျဉ်းအရ)"],
          ["လစာမှ နုတ်ယူငွေ", "ဝန်ထမ်း ချစ်ကြည်ရေးအသင်းကြေး တစ်လ 700 ယန်း (လစာမှ နုတ်ယူ)"]
        ]},
        { h: "အလုပ်ချိန်နှင့် ပိတ်ရက်", rows: [
          ["အလုပ်ချိန်", "5:00 – 20:00 အတွင်း အလှည့်ကျ (Shift) စနစ်။ အမှန်တကယ် အလုပ်ချိန် 8 နာရီ၊ နားချိန် မူအားဖြင့် 1 နာရီ။"],
          ["အချိန်ပို အလုပ်", "ရှိ (တစ်လ ပျမ်းမျှ 10 – 20 နာရီ၊ အများဆုံး တစ်လ 40 နာရီ)"],
          ["ပိတ်ရက်", "တစ်လ 9 ရက်၊ နှစ်ကုန်နှစ်ဆန်း ပိတ်ရက်၊ နွေရာသီ ပိတ်ရက်။ တစ်နှစ်လျှင် ပိတ်ရက် 108 ရက်နှင့်အထက်။"],
          ["လစာပြည့် ခွင့်ရက် (နှစ်စဉ်)", "အလုပ်ဝင်ပြီး 6 လ ဆက်တိုက် လုပ်ကိုင်ကာ သတ်မှတ်အလုပ်ရက်၏ 80% နှင့်အထက် တက်ရောက်ပါက ဥပဒေအတိုင်း ရရှိမည်"]
        ]},
        { h: "နေထိုင်ရေးနှင့် ခံစားခွင့်", rows: [
          ["အဆောင်", "ကုမ္ပဏီက ငှားရမ်းထားသော အဆောင် ရှိ။ အဆောင်ခ တစ်လ 16,500 – 18,000 ယန်းခန့် (အိမ်လခ 55,000 – 60,000 ယန်း၏ 70% ကို ကုမ္ပဏီက ကျခံ)။ မီးခ၊ ရေခ၊ ဂက်စ်ခနှင့် ကားရပ်နားခ ကိုယ်တိုင်ကျခံ။ မီးအာမခံ ကုမ္ပဏီကျခံ။ လိုအပ်ပါက ပရိဘောဂ ပါဝင်သော အခန်းလည်း ရွေးချယ်နိုင်။"],
          ["အာမခံ", "လူမှုဖူလုံရေး အာမခံ အပြည့်အစုံ (ကျန်းမာရေးအာမခံ၊ ဝန်ထမ်းပင်စင် (厚生年金)၊ အလုပ်အကိုင်အာမခံ၊ အလုပ်ခွင်ထိခိုက်မှု လျော်ကြေးအာမခံ)"],
          ["အခြား", "ယူနီဖောင်း ငှားပေး (မီးဖိုချောင်သုံး ဖိနပ် အပါအဝင်)။ အလုပ်ဝင်ချိန် ကျန်းမာရေး စစ်ဆေးခကို ကိုယ်တိုင်ကျခံရပြီး၊ 2 လ လုပ်ကိုင်ပြီးနောက် အများဆုံး 10,000 ယန်း ထောက်ပံ့ပေး။ ဝမ်းစစ်ဆေးခ ကုမ္ပဏီကျခံ။ အလုပ်ထွက် ထောက်ပံ့ကြေး (退職金) စနစ် မရှိ။ အဝေးမှ လာရောက် အလုပ်ဝင်ပါက အလုပ်စဝင်ချိန် ခရီးစရိတ်ကို ကုမ္ပဏီက ကျခံ (အိမ်ပြောင်းစရိတ် ကိုယ်တိုင်ကျခံ)။"],
          ["ဆေးလိပ်ငွေ့ ကာကွယ်ရေး", "ဝင်းအတွင်း ဆေးလိပ်သောက်ခွင့် မပြု (အပြင်ဘက်တွင် ဆေးလိပ်သောက်ရန် နေရာ ရှိ)"]
        ]},
        { h: "လျှောက်ထားနိုင်သူ အရည်အချင်း", rows: [
          ["နေထိုင်ခွင့် အမျိုးအစား", "အောက်ပါ တစ်ခုခုနှင့် ကိုက်ညီသူ - ① စားသောက်ဆိုင်လုပ်ငန်း (外食業) နယ်ပယ်၏ \"အထူးနည်းပညာကျွမ်းကျင် နံပါတ် ၁\" (特定技能1号) နေထိုင်ခွင့်ဖြင့် ဂျပန်တွင် နေထိုင်နေသူ ② \"ဆေးဘက်・လူမှုဖူလုံရေးဌာန အစားအစာ ထုတ်လုပ်ရေး\" (医療・福祉施設給食製造) နည်းပညာကျွမ်းကျင်အလုပ်သင် (技能実習) ပြီးဆုံးသူ"],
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

    ja: {
      title: "建築施工管理",
      location: "本社：札幌市白石区／現場：札幌市および札幌近郊が中心（転勤なし）",
      employment: "正社員（無期雇用）",
      wageMain: "月給261,000円〜486,000円",
      wageSub: "一律手当を含む。想定年収400万円〜700万円（経験・年齢・能力等を考慮し、会社規定により決定）",
      points: [
        "社員の平均勤続年数16年",
        "資格取得の費用を援助（建築施工管理技士1級・2級、建築士など）",
        "転勤なし。札幌に腰を据えて長く働ける"
      ],
      sections: [
        { h: "仕事", rows: [
          ["仕事内容", "建設現場の施工管理。仮設計画、施工計画、原価管理、安全管理、工程管理、品質管理など、一連の施工管理業務を担当。オフィスビル、福祉施設、公共施設、商業施設、集合住宅、注文住宅など、幅広い案件に携わります。"],
          ["業種", "建築工事の設計・施工／土木工事の施工"],
          ["勤務地", "本社：北海道札幌市白石区。現場：札幌市および札幌近郊が中心。転勤なし。"],
          ["雇用形態", "正社員（無期雇用）"]
        ]},
        { h: "給与・手当", rows: [
          ["賃金", "月給261,000円〜486,000円（一律手当を含む）。経験・年齢・能力等を考慮し、会社規定により決定。"],
          ["想定年収", "400万円〜700万円"],
          ["昇給・賞与", "昇給 年1回。賞与 年2回（3月・12月）、過去実績4か月分。"],
          ["各種手当", "通勤手当、資格手当、住宅手当、扶養手当、現場手当、燃料手当など"],
          ["時間外労働", "あり。時間外手当などの詳細は、経験・条件に応じて確認のうえ決定。"]
        ]},
        { h: "勤務時間・休日", rows: [
          ["勤務時間", "8:00〜17:30（休憩1時間30分）"],
          ["休日", "土曜日、日曜日、祝日、夏季休暇、年末年始休暇、オリンピック休暇、ワールドカップ休暇。年間休日124日前後（会社のカレンダーによる）。"]
        ]},
        { h: "待遇", rows: [
          ["保険", "社会保険完備（健康保険、厚生年金、雇用保険、労災保険）"],
          ["福利厚生", "退職金制度、再雇用制度、育児・介護休業制度、資格取得資金援助、資格取得お祝い金、奨学金助成制度、社員旅行、社員懇親会など"],
          ["受動喫煙防止", "屋内全面禁煙"]
        ]},
        { h: "応募資格", rows: [
          ["必須", "建築施工管理の実務経験／普通自動車運転免許"],
          ["歓迎", "建築施工管理技士、建築士などの資格をお持ちの方"],
          ["在留資格", "就労可能な在留資格をお持ちの方、または取得・変更が可能な方"],
          ["日本語", "N2程度を想定。資格がなくても、日本の職場で日本人と積極的にコミュニケーションを取り、仕事を通じて同程度の日本語力を身につけている方も対象。"],
          ["年齢", "不問（経験・能力を重視）"]
        ]}
      ]
    },

    en: {
      title: "Construction site manager (building construction)",
      location: "Head office: Shiroishi-ku, Sapporo / Sites: mainly Sapporo and nearby areas (no transfers)",
      employment: "Full-time employee (permanent)",
      wageMain: "Monthly salary 261,000 – 486,000 yen",
      wageSub: "Includes a fixed allowance. Expected annual income 4 – 7 million yen (decided by company rules, considering experience, age and ability).",
      points: [
        "Average length of employment: 16 years",
        "Financial support for qualifications (1st/2nd-class construction management engineer, architect, etc.)",
        "No transfers. You can settle in Sapporo and work long-term"
      ],
      sections: [
        { h: "Job", rows: [
          ["Job description", "Construction site management: temporary works planning, construction planning, cost control, safety management, schedule management, quality control and other site management tasks. You will work on a wide range of projects: office buildings, welfare facilities, public facilities, commercial facilities, apartment buildings, custom-built houses, etc."],
          ["Industry", "Building design and construction / civil engineering construction"],
          ["Work location", "Head office: Shiroishi-ku, Sapporo, Hokkaido. Sites: mainly Sapporo and nearby areas. No transfers."],
          ["Employment type", "Full-time employee (permanent)"]
        ]},
        { h: "Pay and allowances", rows: [
          ["Pay", "Monthly salary 261,000 – 486,000 yen (including a fixed allowance). Decided by company rules, considering experience, age and ability."],
          ["Expected annual income", "4 – 7 million yen"],
          ["Pay raise / Bonus", "Pay raise once a year. Bonus twice a year (March and December); past record: 4 months' salary."],
          ["Allowances", "Commuting, qualification, housing, family, site, fuel allowances, etc."],
          ["Overtime", "Yes. Details such as overtime pay are confirmed and decided according to experience and conditions."]
        ]},
        { h: "Working hours and days off", rows: [
          ["Working hours", "8:00 – 17:30 (1 hour 30 minutes break)"],
          ["Days off", "Saturdays, Sundays, national holidays, summer holidays, New Year holidays, Olympic holidays, World Cup holidays. About 124 days off per year (according to the company calendar)."]
        ]},
        { h: "Benefits", rows: [
          ["Insurance", "Full social insurance (health insurance, pension, employment insurance, workers' accident insurance)"],
          ["Welfare", "Retirement allowance, re-employment system, childcare/family care leave, financial support for qualifications, congratulatory payment for qualifications, scholarship support, company trips, staff social events, etc."],
          ["Smoking", "No smoking anywhere indoors"]
        ]},
        { h: "Requirements", rows: [
          ["Required", "Practical experience in building construction management / ordinary driver's license"],
          ["Preferred", "Qualifications such as construction management engineer or architect"],
          ["Residence status", "A residence status that allows work, or the ability to obtain or change to one"],
          ["Japanese", "Around N2. Even without the certificate, you are eligible if you have reached a similar level through actively communicating with Japanese colleagues at work in Japan."],
          ["Age", "No limit (experience and ability are valued)"]
        ]}
      ]
    },

    vn: {
      title: "Quản lý thi công xây dựng (công trình kiến trúc)",
      location: "Trụ sở: quận Shiroishi, Sapporo / Công trường: chủ yếu tại Sapporo và khu vực lân cận (không thuyên chuyển nơi làm việc)",
      employment: "Nhân viên chính thức (hợp đồng không xác định thời hạn)",
      wageMain: "Lương tháng 261.000 – 486.000 yên",
      wageSub: "Đã bao gồm phụ cấp cố định. Thu nhập năm dự kiến: 4 – 7 triệu yên (quyết định theo quy định của công ty, có xem xét kinh nghiệm, độ tuổi và năng lực).",
      points: [
        "Thâm niên làm việc bình quân của nhân viên: 16 năm",
        "Hỗ trợ chi phí lấy chứng chỉ (Kỹ sư quản lý thi công kiến trúc hạng 1, hạng 2, kiến trúc sư, v.v.)",
        "Không thuyên chuyển — có thể an cư và gắn bó lâu dài tại Sapporo"
      ],
      sections: [
        { h: "Công việc", rows: [
          ["Nội dung công việc", "Quản lý thi công tại công trường xây dựng: phụ trách toàn bộ nghiệp vụ quản lý thi công như lập kế hoạch công trình tạm, lập kế hoạch thi công, quản lý chi phí, quản lý an toàn, quản lý tiến độ, quản lý chất lượng. Bạn sẽ tham gia nhiều loại công trình đa dạng: tòa nhà văn phòng, cơ sở phúc lợi, công trình công cộng, công trình thương mại, nhà chung cư, nhà ở xây theo yêu cầu, v.v."],
          ["Ngành nghề", "Thiết kế và thi công công trình kiến trúc / Thi công công trình hạ tầng kỹ thuật (土木)"],
          ["Nơi làm việc", "Trụ sở: quận Shiroishi, thành phố Sapporo, Hokkaido. Công trường: chủ yếu tại Sapporo và khu vực lân cận. Không thuyên chuyển nơi làm việc."],
          ["Hình thức tuyển dụng", "Nhân viên chính thức (hợp đồng không xác định thời hạn)"]
        ]},
        { h: "Lương và phụ cấp", rows: [
          ["Mức lương", "Lương tháng 261.000 – 486.000 yên (đã bao gồm phụ cấp cố định). Quyết định theo quy định của công ty, có xem xét kinh nghiệm, độ tuổi và năng lực."],
          ["Thu nhập năm dự kiến", "4 – 7 triệu yên"],
          ["Tăng lương / Thưởng", "Tăng lương 1 lần/năm. Thưởng 2 lần/năm (tháng 3 và tháng 12); thực tế các năm trước: tương đương 4 tháng lương."],
          ["Các khoản phụ cấp", "Phụ cấp đi lại, phụ cấp chứng chỉ, phụ cấp nhà ở, phụ cấp gia đình (người phụ thuộc), phụ cấp công trường, phụ cấp nhiên liệu, v.v."],
          ["Làm thêm giờ", "Có. Chi tiết như tiền làm thêm giờ sẽ được xác nhận và quyết định tùy theo kinh nghiệm và điều kiện."]
        ]},
        { h: "Thời gian làm việc và ngày nghỉ", rows: [
          ["Giờ làm việc", "8:00 – 17:30 (nghỉ giải lao 1 giờ 30 phút)"],
          ["Ngày nghỉ", "Thứ Bảy, Chủ Nhật, ngày lễ, nghỉ hè, nghỉ cuối năm – đầu năm, nghỉ dịp Thế vận hội (Olympic), nghỉ dịp World Cup. Tổng số ngày nghỉ trong năm khoảng 124 ngày (theo lịch của công ty)."]
        ]},
        { h: "Chế độ đãi ngộ", rows: [
          ["Bảo hiểm", "Đầy đủ bảo hiểm xã hội (bảo hiểm y tế, bảo hiểm hưu trí phúc lợi, bảo hiểm việc làm, bảo hiểm tai nạn lao động)"],
          ["Phúc lợi", "Chế độ trợ cấp thôi việc, chế độ tái tuyển dụng, chế độ nghỉ chăm con và nghỉ chăm sóc người thân, hỗ trợ chi phí lấy chứng chỉ, tiền thưởng chúc mừng khi đạt chứng chỉ, chế độ hỗ trợ học bổng (奨学金), du lịch công ty, tiệc giao lưu nhân viên, v.v."],
          ["Phòng chống hút thuốc thụ động", "Cấm hút thuốc hoàn toàn trong nhà"]
        ]},
        { h: "Điều kiện ứng tuyển", rows: [
          ["Bắt buộc", "Có kinh nghiệm thực tế về quản lý thi công công trình kiến trúc / Có bằng lái xe ô tô thông thường của Nhật (普通自動車運転免許)"],
          ["Ưu tiên", "Người có chứng chỉ như Kỹ sư quản lý thi công kiến trúc (建築施工管理技士), kiến trúc sư (建築士), v.v."],
          ["Tư cách lưu trú", "Có tư cách lưu trú được phép làm việc, hoặc có thể xin cấp mới / chuyển đổi sang tư cách đó"],
          ["Tiếng Nhật", "Dự kiến khoảng trình độ N2. Dù không có chứng chỉ, bạn vẫn có thể ứng tuyển nếu đã đạt trình độ tiếng Nhật tương đương thông qua công việc, nhờ chủ động giao tiếp với người Nhật tại nơi làm việc ở Nhật Bản."],
          ["Độ tuổi", "Không giới hạn (coi trọng kinh nghiệm và năng lực)"]
        ]}
      ]
    }
  }
];
