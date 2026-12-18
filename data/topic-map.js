/* Bảng ánh xạ chủ đề -> tag kiến thức và trọng tâm ôn tập cho từng lớp/môn.
   Khóa chủ đề đã được chuẩn hóa (không dấu, chữ thường) để tra cứu ổn định. */
const TOPIC_TAG_MAP = {
  "1|toan": {
    "dem va so sanh so trong pham vi 10": {
      "tags": [
        "count-10",
        "compare-10",
        "order-10"
      ],
      "focus": "Đếm, đọc, viết, so sánh và xếp thứ tự các số trong phạm vi 10."
    },
    "cong trong pham vi 10": {
      "tags": [
        "add-10",
        "missing-10",
        "word-add-10"
      ],
      "focus": "Cộng trong phạm vi 10, điền số còn thiếu và toán có lời văn."
    },
    "tru trong pham vi 10": {
      "tags": [
        "sub-10",
        "missing-10",
        "word-sub-10"
      ],
      "focus": "Trừ trong phạm vi 10, điền số còn thiếu và toán có lời văn."
    },
    "so den 20": {
      "tags": [
        "count-20",
        "place-20",
        "compare-10"
      ],
      "focus": "Đọc, viết, so sánh số đến 20; nắm chục và đơn vị."
    },
    "cong tru trong pham vi 20": {
      "tags": [
        "add-20",
        "sub-20",
        "missing-20",
        "word-add-20",
        "word-sub-20"
      ],
      "focus": "Cộng trừ trong phạm vi 20 và giải toán có lời văn."
    },
    "so den 100": {
      "tags": [
        "count-100",
        "compare-100",
        "place-100"
      ],
      "focus": "Các số đến 100: đọc, viết, so sánh, chục và đơn vị."
    },
    "cong tru trong pham vi 100": {
      "tags": [
        "add-100-nc",
        "sub-100-nc",
        "missing-100",
        "word-add-100",
        "word-sub-100"
      ],
      "focus": "Cộng trừ trong phạm vi 100 và toán có lời văn."
    },
    "hinh hoc co ban": {
      "tags": [
        "shapes"
      ],
      "focus": "Nhận biết hình vuông, hình tròn, hình tam giác, hình chữ nhật."
    },
    "do do dai cm": {
      "tags": [
        "measure-cm"
      ],
      "focus": "Đo, so sánh và tính toán độ dài với đơn vị xăng-ti-mét."
    },
    "xem gio va ngay trong tuan": {
      "tags": [
        "time-hour",
        "weekday"
      ],
      "focus": "Xem giờ đúng trên đồng hồ và các ngày trong tuần."
    },
    "bai toan co loi van": {
      "tags": [
        "word-add-10",
        "word-sub-10",
        "word-add-20",
        "word-sub-20",
        "word-add-100",
        "word-sub-100"
      ],
      "focus": "Giải các bài toán có lời văn bằng một phép cộng hoặc trừ."
    }
  },
  "1|tieng-viet": {
    "chu cai va dau thanh": {
      "tags": [
        "tv-alphabet",
        "tv-tone",
        "tv-syllable",
        "tv-rhyme"
      ],
      "focus": "Bảng chữ cái, dấu thanh, tách tiếng và tìm vần."
    },
    "tu chi su vat": {
      "tags": [
        "tv-noun"
      ],
      "focus": "Nhận biết các từ chỉ người, đồ vật, con vật, cây cối."
    },
    "tu chi hoat dong": {
      "tags": [
        "tv-verb"
      ],
      "focus": "Nhận biết các từ chỉ hoạt động trong câu."
    },
    "tu chi dac diem": {
      "tags": [
        "tv-adjective"
      ],
      "focus": "Tìm các từ chỉ đặc điểm, màu sắc, tính chất."
    },
    "cau gioi thieu": {
      "tags": [
        "tv-sentence-intro"
      ],
      "focus": "Đặt câu giới thiệu theo mẫu Ai là gì?"
    },
    "dau cau va viet hoa": {
      "tags": [
        "tv-punctuation",
        "tv-capitalization"
      ],
      "focus": "Dùng đúng dấu chấm, dấu hỏi, dấu chấm than và viết hoa."
    },
    "doc hieu doan ngan": {
      "tags": [
        "tv-reading-short",
        "tv-reading-story"
      ],
      "focus": "Đọc đoạn văn ngắn và trả lời câu hỏi đơn giản."
    },
    "chinh ta nghe viet": {
      "tags": [
        "tv-spelling",
        "tv-spelling-rules"
      ],
      "focus": "Luyện chính tả: phân biệt c/k, g/gh, s/x, ch/tr và các vần dễ lẫn."
    },
    "ke chuyen theo tranh": {
      "tags": [
        "tv-speaking",
        "tv-writing-short"
      ],
      "focus": "Kể lại câu chuyện theo tranh và viết câu phù hợp."
    }
  },
  "1|tieng-anh": {
    "greetings chao hoi": {
      "tags": [
        "en-greeting"
      ],
      "focus": "Chào hỏi và giới thiệu tên: Hello / Hi, I am ..."
    },
    "colors mau sac": {
      "tags": [
        "en-colors"
      ],
      "focus": "Màu sắc cơ bản: red, blue, green, yellow ..."
    },
    "numbers 1 10 so dem": {
      "tags": [
        "en-numbers-10"
      ],
      "focus": "Số đếm từ 1 đến 10."
    },
    "family gia dinh": {
      "tags": [
        "en-family"
      ],
      "focus": "Từ vựng về các thành viên trong gia đình."
    },
    "animals con vat": {
      "tags": [
        "en-animals"
      ],
      "focus": "Tên các con vật quen thuộc."
    },
    "school things do dung hoc tap": {
      "tags": [
        "en-classroom"
      ],
      "focus": "Đồ dùng học tập: book, pen, ruler, bag ..."
    },
    "food do an": {
      "tags": [
        "en-food",
        "en-like"
      ],
      "focus": "Đồ ăn, thức uống và mẫu câu I like ..."
    },
    "actions hanh dong": {
      "tags": [
        "en-actions",
        "en-can"
      ],
      "focus": "Động từ chỉ hoạt động và mẫu câu I can ..."
    },
    "this that prepositions": {
      "tags": [
        "en-thisthat",
        "en-preposition"
      ],
      "focus": "This is / That is và giới từ in, on, under."
    }
  },
  "2|toan": {
    "cong tru co nho trong pham vi 100": {
      "tags": [
        "add-100-c",
        "sub-100-c",
        "missing-100"
      ],
      "focus": "Cộng trừ có nhớ trong phạm vi 100 và điền số còn thiếu."
    },
    "bang nhan 2 5": {
      "tags": [
        "mul-intro",
        "mul-2",
        "mul-5"
      ],
      "focus": "Ý nghĩa phép nhân; bảng nhân 2 và bảng nhân 5."
    },
    "bang chia 2 5": {
      "tags": [
        "div-intro",
        "div-2",
        "div-5"
      ],
      "focus": "Ý nghĩa phép chia; bảng chia 2 và bảng chia 5."
    },
    "bang nhan 3 4": {
      "tags": [
        "mul-3",
        "mul-4"
      ],
      "focus": "Bảng nhân 3 và bảng nhân 4."
    },
    "bang chia 3 4": {
      "tags": [
        "div-3",
        "div-4"
      ],
      "focus": "Bảng chia 3 và bảng chia 4."
    },
    "so co ba chu so": {
      "tags": [
        "count-1000",
        "place-1000",
        "compare-1000"
      ],
      "focus": "Đọc, viết, cấu tạo và so sánh các số có ba chữ số."
    },
    "cong tru trong pham vi 1000": {
      "tags": [
        "add-1000-nc",
        "sub-1000-nc",
        "add-1000-c",
        "sub-1000-c",
        "word-add-1000"
      ],
      "focus": "Cộng trừ trong phạm vi 1000 (có nhớ và không nhớ)."
    },
    "tien viet nam": {
      "tags": [
        "money"
      ],
      "focus": "Nhận biết tờ tiền Việt Nam và tính tiền khi mua bán."
    },
    "xem gio phut": {
      "tags": [
        "time-hour",
        "time-minute",
        "weekday"
      ],
      "focus": "Xem đồng hồ: giờ đúng, giờ rưỡi, 15 phút; ngày trong tuần."
    },
    "do do dai dm m": {
      "tags": [
        "measure-dm-m",
        "measure-cm"
      ],
      "focus": "Đo độ dài với đề-xi-mét, mét và đổi đơn vị."
    },
    "hinh khoi co ban": {
      "tags": [
        "shapes-3d",
        "shapes"
      ],
      "focus": "Nhận biết khối trụ, khối cầu, khối hộp chữ nhật và hình phẳng."
    },
    "bai toan nhieu hon it hon": {
      "tags": [
        "word-more-less",
        "word-add-1000",
        "word-add-100"
      ],
      "focus": "Giải toán có lời văn: nhiều hơn, ít hơn, cộng trừ."
    }
  },
  "2|tieng-viet": {
    "tu chi su vat hoat dong dac diem": {
      "tags": [
        "tv-noun",
        "tv-verb",
        "tv-adjective"
      ],
      "focus": "Phân biệt từ chỉ sự vật, hoạt động và đặc điểm."
    },
    "cau ai la gi ai lam gi ai the nao": {
      "tags": [
        "tv-sentence-intro",
        "tv-sentence-action",
        "tv-sentence-desc"
      ],
      "focus": "Đặt câu theo các mẫu Ai là gì?, Ai làm gì?, Ai thế nào?."
    },
    "dau cau": {
      "tags": [
        "tv-punctuation"
      ],
      "focus": "Dùng đúng dấu chấm, dấu hỏi, dấu chấm than, dấu phẩy."
    },
    "viet hoa ten rieng": {
      "tags": [
        "tv-capitalization"
      ],
      "focus": "Quy tắc viết hoa tên người và tên địa danh Việt Nam."
    },
    "chinh ta c k g gh s x ch tr": {
      "tags": [
        "tv-spelling",
        "tv-spelling-rules"
      ],
      "focus": "Chính tả: phân biệt c/k, g/gh, s/x, ch/tr, l/n."
    },
    "doc hieu doan van": {
      "tags": [
        "tv-reading-short",
        "tv-reading-story"
      ],
      "focus": "Đọc đoạn văn ngắn và trả lời câu hỏi nội dung."
    },
    "doc hieu tho": {
      "tags": [
        "tv-reading-poem",
        "tv-reading-short"
      ],
      "focus": "Đọc bài thơ ngắn, hiểu hình ảnh và trả lời câu hỏi."
    },
    "viet doan van ngan 3 5 cau": {
      "tags": [
        "tv-writing-short",
        "tv-writing-desc"
      ],
      "focus": "Viết đoạn văn ngắn 3–5 câu kể hoặc tả theo gợi ý."
    },
    "noi va dap lich su": {
      "tags": [
        "tv-speaking",
        "tv-sentence-feeling"
      ],
      "focus": "Nói lời cảm ơn, xin lỗi lịch sự; đặt câu cảm, câu khiến."
    }
  },
  "2|tieng-anh": {
    "greetings introductions": {
      "tags": [
        "en-greeting",
        "en-friends",
        "en-birthday"
      ],
      "focus": "Chào hỏi, giới thiệu tên, hỏi tuổi và nói về bạn bè."
    },
    "numbers 1 20": {
      "tags": [
        "en-numbers-10",
        "en-numbers-20",
        "en-birthday"
      ],
      "focus": "Đếm số từ 1 đến 20 và hỏi tuổi."
    },
    "family friends": {
      "tags": [
        "en-family",
        "en-friends"
      ],
      "focus": "Từ vựng về gia đình và bạn bè."
    },
    "animals pets": {
      "tags": [
        "en-animals",
        "en-adjectives"
      ],
      "focus": "Con vật và tính từ miêu tả."
    },
    "food drinks": {
      "tags": [
        "en-food",
        "en-like"
      ],
      "focus": "Đồ ăn, thức uống và mẫu câu I like / I don't like."
    },
    "colors clothes": {
      "tags": [
        "en-colors",
        "en-clothes"
      ],
      "focus": "Màu sắc và trang phục cơ bản."
    },
    "hobbies actions": {
      "tags": [
        "en-hobbies",
        "en-actions",
        "en-can"
      ],
      "focus": "Hoạt động, sở thích và mẫu câu Can you ...?"
    },
    "time daily routines": {
      "tags": [
        "en-time",
        "en-daily"
      ],
      "focus": "Hỏi giờ và kể thói quen hằng ngày."
    },
    "weather places": {
      "tags": [
        "en-weather",
        "en-places",
        "en-clothes"
      ],
      "focus": "Thời tiết, trang phục phù hợp và địa điểm quen thuộc."
    }
  },
  "3|toan": {
    "bang nhan chia 6 7 8 9": {
      "tags": [
        "mul-6",
        "div-6",
        "mul-7",
        "div-7",
        "mul-8",
        "div-8",
        "mul-9",
        "div-9"
      ],
      "focus": "Bảng nhân và bảng chia 6, 7, 8, 9."
    },
    "gap len giam di mot so lan": {
      "tags": [
        "mul-times",
        "div-times"
      ],
      "focus": "Gấp một số lên nhiều lần và giảm đi một số lần."
    },
    "tim thanh phan chua biet": {
      "tags": [
        "find-x"
      ],
      "focus": "Tìm thành phần chưa biết của phép tính."
    },
    "bieu thuc va dau ngoac": {
      "tags": [
        "expression-2",
        "expression-bracket"
      ],
      "focus": "Tính giá trị biểu thức và biểu thức có dấu ngoặc."
    },
    "so den 10 000": {
      "tags": [
        "count-10000",
        "compare-10000"
      ],
      "focus": "Đọc, viết, so sánh các số đến 10 000."
    },
    "cong tru trong pham vi 10 000": {
      "tags": [
        "add-10000",
        "sub-10000",
        "word-add-1000"
      ],
      "focus": "Cộng trừ trong phạm vi 10 000 và toán có lời văn."
    },
    "nhan chia so co 4 chu so cho 1 chu so": {
      "tags": [
        "mul-10000-1",
        "div-10000-1"
      ],
      "focus": "Nhân, chia số có bốn chữ số cho số có một chữ số."
    },
    "chu vi hinh tam giac tu giac": {
      "tags": [
        "perimeter"
      ],
      "focus": "Tính chu vi hình tam giác, hình tứ giác."
    },
    "dien tich hinh chu nhat hinh vuong": {
      "tags": [
        "area-cm2",
        "area-rect",
        "area-square"
      ],
      "focus": "Xăng-ti-mét vuông; diện tích hình chữ nhật, hình vuông."
    },
    "xem lich dong ho": {
      "tags": [
        "time-calendar",
        "time-hour",
        "time-minute",
        "weekday"
      ],
      "focus": "Xem lịch, xem đồng hồ và đổi đơn vị thời gian."
    },
    "bai toan 2 buoc tinh": {
      "tags": [
        "word-2step",
        "money-large",
        "word-add-1000"
      ],
      "focus": "Giải bài toán bằng hai bước tính; bài toán về tiền."
    }
  },
  "3|tieng-viet": {
    "so sanh": {
      "tags": [
        "tv-compare"
      ],
      "focus": "Nhận biết hình ảnh so sánh và đặt câu có hình ảnh so sánh."
    },
    "nhan hoa": {
      "tags": [
        "tv-personify",
        "tv-compare"
      ],
      "focus": "Nhận biết và vận dụng biện pháp nhân hóa, so sánh."
    },
    "tu loai danh dong tinh tu": {
      "tags": [
        "tv-noun",
        "tv-verb",
        "tv-adjective"
      ],
      "focus": "Ôn và phân loại danh từ, động từ, tính từ."
    },
    "cau va thanh phan cau": {
      "tags": [
        "tv-subject-predicate",
        "tv-sentence-action",
        "tv-sentence-desc"
      ],
      "focus": "Câu và các thành phần chính: chủ ngữ, vị ngữ."
    },
    "dau cau": {
      "tags": [
        "tv-punctuation"
      ],
      "focus": "Công dụng của dấu phẩy, dấu hai chấm, dấu ngoặc kép, dấu gạch ngang."
    },
    "doc hieu truyen": {
      "tags": [
        "tv-reading-story",
        "tv-reading-short"
      ],
      "focus": "Đọc hiểu truyện thiếu nhi và rút ra nội dung chính."
    },
    "doc hieu tho": {
      "tags": [
        "tv-reading-poem",
        "tv-reading-short"
      ],
      "focus": "Đọc hiểu thơ, nhận biết hình ảnh và cảm xúc."
    },
    "doc hieu van ban thong tin": {
      "tags": [
        "tv-reading-info",
        "tv-reading-short"
      ],
      "focus": "Đọc văn bản thông tin, tìm ý chính và chi tiết."
    },
    "viet doan van ke chuyen": {
      "tags": [
        "tv-writing-narrative",
        "tv-writing-short"
      ],
      "focus": "Viết đoạn văn kể lại một sự việc theo trình tự."
    },
    "viet doan van ta": {
      "tags": [
        "tv-writing-desc",
        "tv-writing-short"
      ],
      "focus": "Viết đoạn văn tả đồ vật, cây cối hoặc con vật."
    }
  },
  "3|tieng-anh": {
    "greetings introductions": {
      "tags": [
        "en-greeting",
        "en-friends",
        "en-spelling"
      ],
      "focus": "Chào hỏi, giới thiệu bản thân, bạn bè và đánh vần tên."
    },
    "family jobs": {
      "tags": [
        "en-family",
        "en-jobs"
      ],
      "focus": "Gia đình và nghề nghiệp của người thân."
    },
    "school classroom": {
      "tags": [
        "en-school",
        "en-classroom",
        "en-thisthat"
      ],
      "focus": "Trường học, đồ dùng học tập và mẫu câu This is / That is."
    },
    "animals body parts": {
      "tags": [
        "en-animals",
        "en-body"
      ],
      "focus": "Con vật và các bộ phận cơ thể."
    },
    "food drinks": {
      "tags": [
        "en-food",
        "en-like"
      ],
      "focus": "Đồ ăn, thức uống và mẫu câu I like ..."
    },
    "house prepositions": {
      "tags": [
        "en-house",
        "en-preposition"
      ],
      "focus": "Các phòng trong nhà và giới từ chỉ vị trí."
    },
    "time daily routines": {
      "tags": [
        "en-time",
        "en-daily"
      ],
      "focus": "Hỏi giờ và kể hoạt động hằng ngày."
    },
    "sports hobbies": {
      "tags": [
        "en-sports",
        "en-hobbies",
        "en-can"
      ],
      "focus": "Thể thao, sở thích và mẫu câu I can / I can't."
    },
    "weather places": {
      "tags": [
        "en-weather",
        "en-places",
        "en-clothes"
      ],
      "focus": "Thời tiết, quần áo và các địa điểm."
    },
    "transport countries": {
      "tags": [
        "en-transport",
        "en-countries"
      ],
      "focus": "Phương tiện giao thông, các nước và quốc tịch."
    }
  },
  "4|toan": {
    "so tu nhien lon va so sanh": {
      "tags": [
        "large-numbers",
        "compare-large"
      ],
      "focus": "Đọc, viết, cấu tạo và so sánh các số tự nhiên lớn."
    },
    "bon phep tinh voi so lon": {
      "tags": [
        "add-large",
        "sub-large",
        "mul-large-1",
        "mul-large-2",
        "div-large-1",
        "div-large-2"
      ],
      "focus": "Bốn phép tính với số có nhiều chữ số."
    },
    "tinh chat phep cong nhan": {
      "tags": [
        "add-properties",
        "expression-bracket"
      ],
      "focus": "Tính chất giao hoán, kết hợp; tính thuận tiện."
    },
    "dau hieu chia het 2 3 5 9": {
      "tags": [
        "divisible-2-5",
        "divisible-3-9",
        "even-odd"
      ],
      "focus": "Dấu hiệu chia hết cho 2, 3, 5, 9; số chẵn, số lẻ."
    },
    "phan so va rut gon": {
      "tags": [
        "fraction-intro",
        "fraction-simplify",
        "fraction-common-denom"
      ],
      "focus": "Khái niệm phân số, rút gọn và quy đồng mẫu số."
    },
    "cong tru phan so": {
      "tags": [
        "fraction-add",
        "fraction-sub"
      ],
      "focus": "Cộng, trừ phân số cùng và khác mẫu số."
    },
    "nhan chia phan so": {
      "tags": [
        "fraction-mul",
        "fraction-div",
        "fraction-of-number"
      ],
      "focus": "Nhân, chia phân số và tìm phân số của một số."
    },
    "tim hai so biet tong hieu": {
      "tags": [
        "sum-diff"
      ],
      "focus": "Giải bài toán tìm hai số khi biết tổng và hiệu."
    },
    "tim hai so biet tong ti hieu ti": {
      "tags": [
        "sum-ratio",
        "diff-ratio"
      ],
      "focus": "Giải bài toán tìm hai số khi biết tổng–tỉ hoặc hiệu–tỉ."
    },
    "goc va duong thang": {
      "tags": [
        "geometry-angles",
        "geometry-lines",
        "geometry-angle"
      ],
      "focus": "Góc nhọn, góc tù, góc bẹt; đường thẳng vuông góc, song song."
    },
    "hinh binh hanh hinh thoi": {
      "tags": [
        "area-parallelogram-rhombus"
      ],
      "focus": "Hình bình hành, hình thoi: nhận biết và tính diện tích."
    },
    "bieu do cot va trung binh cong": {
      "tags": [
        "bar-chart",
        "stats-table",
        "average"
      ],
      "focus": "Biểu đồ cột, bảng thống kê và số trung bình cộng."
    }
  },
  "4|tieng-viet": {
    "tu don tu phuc tu ghep tu lay": {
      "tags": [
        "tv-word-types"
      ],
      "focus": "Từ đơn, từ phức, từ ghép, từ láy."
    },
    "danh tu dong tu tinh tu": {
      "tags": [
        "tv-noun-adv",
        "tv-verb-adv",
        "tv-adj-adv",
        "tv-noun",
        "tv-verb",
        "tv-adjective"
      ],
      "focus": "Danh từ, động từ, tính từ và cách nhận biết."
    },
    "trang ngu": {
      "tags": [
        "tv-adverbial"
      ],
      "focus": "Trạng ngữ chỉ thời gian, nơi chốn, nguyên nhân, mục đích."
    },
    "cau ke va cac kieu cau": {
      "tags": [
        "tv-sentence-types",
        "tv-sentence-action",
        "tv-sentence-desc",
        "tv-sentence-intro"
      ],
      "focus": "Câu kể và các kiểu câu Ai làm gì?, Ai thế nào?, Ai là gì?."
    },
    "chu ngu vi ngu": {
      "tags": [
        "tv-subject-predicate"
      ],
      "focus": "Xác định và mở rộng chủ ngữ, vị ngữ."
    },
    "dau cau": {
      "tags": [
        "tv-punctuation"
      ],
      "focus": "Công dụng của dấu ngoặc kép, dấu gạch ngang, dấu hỏi, dấu phẩy."
    },
    "bien phap tu tu": {
      "tags": [
        "tv-compare",
        "tv-personify"
      ],
      "focus": "Biện pháp tu từ so sánh và nhân hóa."
    },
    "doc hieu truyen tho thong tin": {
      "tags": [
        "tv-reading-story",
        "tv-reading-poem",
        "tv-reading-info"
      ],
      "focus": "Đọc hiểu truyện, thơ và văn bản thông tin."
    },
    "viet van ke chuyen": {
      "tags": [
        "tv-writing-narrative",
        "tv-writing-short"
      ],
      "focus": "Viết đoạn/bài văn kể chuyện theo trình tự."
    },
    "viet van ta do vat cay coi con vat": {
      "tags": [
        "tv-writing-desc",
        "tv-writing-short"
      ],
      "focus": "Viết đoạn/bài văn tả đồ vật, cây cối, con vật."
    }
  },
  "4|tieng-anh": {
    "daily routines time": {
      "tags": [
        "en-daily",
        "en-time"
      ],
      "focus": "Thói quen hằng ngày và cách nói giờ."
    },
    "school subjects activities": {
      "tags": [
        "en-school",
        "en-can",
        "en-days"
      ],
      "focus": "Môn học, hoạt động ở trường và các ngày trong tuần."
    },
    "family jobs": {
      "tags": [
        "en-family",
        "en-jobs"
      ],
      "focus": "Gia đình và nghề nghiệp."
    },
    "weather clothes": {
      "tags": [
        "en-weather",
        "en-clothes"
      ],
      "focus": "Thời tiết và trang phục phù hợp."
    },
    "animals nature": {
      "tags": [
        "en-animals",
        "en-nature",
        "en-can"
      ],
      "focus": "Động vật, thiên nhiên và khả năng."
    },
    "food shopping": {
      "tags": [
        "en-food",
        "en-shopping",
        "en-like"
      ],
      "focus": "Đồ ăn, mua sắm và mẫu câu I like ..."
    },
    "places directions": {
      "tags": [
        "en-places",
        "en-directions",
        "en-preposition"
      ],
      "focus": "Địa điểm, chỉ đường và giới từ chỉ vị trí."
    },
    "transport": {
      "tags": [
        "en-transport"
      ],
      "focus": "Phương tiện giao thông và cách di chuyển."
    },
    "health sports": {
      "tags": [
        "en-health",
        "en-sports"
      ],
      "focus": "Sức khỏe, lời khuyên và thể thao."
    },
    "comparisons so sanh": {
      "tags": [
        "en-comparative",
        "en-adjectives"
      ],
      "focus": "So sánh hơn với tính từ ngắn và dài."
    }
  },
  "5|toan": {
    "phan so va hon so": {
      "tags": [
        "fraction-intro",
        "fraction-simplify",
        "fraction-compare",
        "fraction-common-denom",
        "mixed-number"
      ],
      "focus": "Phân số, rút gọn, so sánh, quy đồng và hỗn số."
    },
    "so thap phan": {
      "tags": [
        "decimal-intro",
        "decimal-compare",
        "decimal-convert"
      ],
      "focus": "Khái niệm, so sánh số thập phân và đổi đơn vị đo."
    },
    "cong tru nhan chia so thap phan": {
      "tags": [
        "decimal-add",
        "decimal-sub",
        "decimal-mul-int",
        "decimal-mul",
        "decimal-div-int",
        "decimal-div"
      ],
      "focus": "Cộng, trừ, nhân, chia số thập phân."
    },
    "ti so phan tram": {
      "tags": [
        "percent-intro",
        "percent-of",
        "percent-find"
      ],
      "focus": "Tỉ số phần trăm và ba dạng toán về tỉ số phần trăm."
    },
    "dien tich tam giac hinh thang": {
      "tags": [
        "area-triangle",
        "area-trapezoid"
      ],
      "focus": "Diện tích hình tam giác và hình thang."
    },
    "chu vi dien tich hinh tron": {
      "tags": [
        "circle-circumference",
        "circle-area"
      ],
      "focus": "Chu vi và diện tích hình tròn."
    },
    "dien tich xung quanh toan phan hinh hop": {
      "tags": [
        "box-surface"
      ],
      "focus": "Diện tích xung quanh và diện tích toàn phần hình hộp chữ nhật, hình lập phương."
    },
    "the tich hinh hop chu nhat lap phuong": {
      "tags": [
        "volume-box",
        "volume-cube"
      ],
      "focus": "Thể tích hình hộp chữ nhật và hình lập phương."
    },
    "so do thoi gian va phep tinh": {
      "tags": [
        "time-calc",
        "time-mul-div"
      ],
      "focus": "Cộng, trừ, nhân, chia số đo thời gian."
    },
    "toan chuyen dong deu": {
      "tags": [
        "speed"
      ],
      "focus": "Vận tốc, quãng đường, thời gian trong toán chuyển động đều."
    }
  },
  "5|tieng-viet": {
    "tu dong nghia trai nghia dong am": {
      "tags": [
        "tv-synonym",
        "tv-antonym",
        "tv-homonym"
      ],
      "focus": "Từ đồng nghĩa, từ trái nghĩa, từ đồng âm và từ nhiều nghĩa."
    },
    "dai tu quan he tu": {
      "tags": [
        "tv-pronoun",
        "tv-conjunction"
      ],
      "focus": "Đại từ xưng hô, quan hệ từ và cặp quan hệ từ."
    },
    "cau don va cau ghep": {
      "tags": [
        "tv-sentence-compound",
        "tv-compound-link",
        "tv-sentence-types"
      ],
      "focus": "Câu đơn, câu ghép và cách nối các vế câu."
    },
    "lien ket cau": {
      "tags": [
        "tv-cohesion",
        "tv-compound-link"
      ],
      "focus": "Liên kết câu bằng lặp từ, thay thế từ ngữ, từ nối."
    },
    "dau cau": {
      "tags": [
        "tv-punctuation"
      ],
      "focus": "Ôn tập công dụng các dấu câu đã học."
    },
    "doc hieu truyen tho thong tin": {
      "tags": [
        "tv-reading-story",
        "tv-reading-poem",
        "tv-reading-info",
        "tv-main-idea",
        "tv-reading-drama"
      ],
      "focus": "Đọc hiểu truyện, thơ, văn bản thông tin và kịch bản."
    },
    "ta canh": {
      "tags": [
        "tv-writing-scene",
        "tv-writing-desc"
      ],
      "focus": "Viết bài văn tả cảnh theo cấu trúc mở bài – thân bài – kết bài."
    },
    "ta nguoi": {
      "tags": [
        "tv-writing-person",
        "tv-writing-desc"
      ],
      "focus": "Viết bài văn tả người: ngoại hình, hoạt động, tính cách."
    },
    "ke chuyen": {
      "tags": [
        "tv-writing-narrative",
        "tv-writing-short"
      ],
      "focus": "Viết bài văn kể chuyện sáng tạo."
    },
    "neu y kien nghi luan don gian": {
      "tags": [
        "tv-writing-opinion",
        "tv-cohesion"
      ],
      "focus": "Viết đoạn văn nêu ý kiến, lí do và dẫn chứng đơn giản."
    }
  },
  "5|tieng-anh": {
    "about me friends": {
      "tags": [
        "en-greeting",
        "en-friends",
        "en-countries",
        "en-adjectives"
      ],
      "focus": "Giới thiệu bản thân, bạn bè, quốc tịch và tính cách."
    },
    "home school": {
      "tags": [
        "en-house",
        "en-school",
        "en-preposition",
        "en-classroom"
      ],
      "focus": "Nhà ở, trường học, phòng ốc và vị trí đồ vật."
    },
    "jobs future": {
      "tags": [
        "en-jobs",
        "en-daily"
      ],
      "focus": "Nghề nghiệp mơ ước và lí do lựa chọn."
    },
    "free time hobbies": {
      "tags": [
        "en-hobbies",
        "en-like",
        "en-can",
        "en-daily"
      ],
      "focus": "Hoạt động lúc rảnh rỗi và sở thích."
    },
    "health advice": {
      "tags": [
        "en-health",
        "en-daily",
        "en-body"
      ],
      "focus": "Vấn đề sức khỏe và lời khuyên should / shouldn't."
    },
    "weather seasons": {
      "tags": [
        "en-weather",
        "en-clothes",
        "en-actions",
        "en-nature"
      ],
      "focus": "Thời tiết, các mùa và hoạt động phù hợp."
    },
    "transport directions": {
      "tags": [
        "en-transport",
        "en-directions",
        "en-places"
      ],
      "focus": "Phương tiện giao thông và chỉ đường."
    },
    "festivals holidays": {
      "tags": [
        "en-festival",
        "en-holiday",
        "en-countries"
      ],
      "focus": "Các ngày lễ, lễ hội và kì nghỉ."
    },
    "comparisons so sanh": {
      "tags": [
        "en-comparative",
        "en-adjectives"
      ],
      "focus": "So sánh hơn và so sánh nhất đơn giản."
    },
    "past activities qua khu don gian": {
      "tags": [
        "en-past-simple",
        "en-festival",
        "en-holiday",
        "en-daily"
      ],
      "focus": "Thì quá khứ đơn với động từ có quy tắc và bất quy tắc."
    }
  }
};
