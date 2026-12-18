/** Du lieu khung chuong trinh tieu hoc VN - cap nhat theo Chuong trinh GDPT 2026.
 *  Co so phap ly: Chuong trinh GDPT 2018 (Thong tu 32/2018/TT-BGDĐT) duoc sua doi, bo sung
 *  boi Thong tu 101/2026/TT-BGDĐT (ban hanh 30/11/2026) - giao trinh tieu hoc ap dung tu nam hoc 2026-2027. */
const APP_DATA = {
  "meta": {
    "program": "Chương trình GDPT 2026",
    "curriculum": "Chương trình GDPT 2026 (Chương trình GDPT 2018 sửa đổi, bổ sung theo Thông tư 101/2026/TT-BGDĐT)",
    "legalBasis": "Thông tư 101/2026/TT-BGDĐT sửa đổi, bổ sung Chương trình GDPT ban hành kèm theo Thông tư 32/2018/TT-BGDĐT",
    "schoolYear": "Năm học 2026–2027",
    "author": "Giáo sư Dương Văn Sinh",
    "grades": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "subjects": {
      "toan": "Toán",
      "tieng-viet": "Tiếng Việt",
      "tieng-anh": "Tiếng Anh"
    }
  },
  "curriculum": {
    "1": {
      "toan": {
        "name": "Toán",
        "weeks": {
          "1": {
            "topic": "Làm quen với các số trong phạm vi 10",
            "summary": "Đếm, đọc, viết số 1-5; so sánh số lượng.",
            "tags": [
              "count-10",
              "compare-10"
            ]
          },
          "2": {
            "topic": "Các số đến 10",
            "summary": "Đọc, viết, đếm các số 6-10; thứ tự số.",
            "tags": [
              "count-10",
              "order-10"
            ]
          },
          "3": {
            "topic": "So sánh số trong phạm vi 10",
            "summary": "Lớn hơn, bé hơn, bằng nhau; dấu >, <, =.",
            "tags": [
              "compare-10"
            ]
          },
          "4": {
            "topic": "Tách - gộp số",
            "summary": "Tách gộp các số trong phạm vi 10.",
            "tags": [
              "decompose-10"
            ]
          },
          "5": {
            "topic": "Phép cộng trong phạm vi 10",
            "summary": "Cộng trong phạm vi 10 bằng hình ảnh và phép tính.",
            "tags": [
              "add-10"
            ]
          },
          "6": {
            "topic": "Phép trừ trong phạm vi 10",
            "summary": "Trừ trong phạm vi 10; mối quan hệ cộng trừ.",
            "tags": [
              "sub-10"
            ]
          },
          "7": {
            "topic": "Luyện tập cộng trừ phạm vi 10",
            "summary": "Tính nhẩm, tính viết, điền số còn thiếu.",
            "tags": [
              "add-10",
              "sub-10",
              "missing-10"
            ]
          },
          "8": {
            "topic": "Bài toán có lời văn (cộng)",
            "summary": "Nhìn tranh nêu phép tính; giải bài toán cộng đơn giản.",
            "tags": [
              "word-add-10"
            ]
          },
          "9": {
            "topic": "Bài toán có lời văn (trừ)",
            "summary": "Bài toán trừ đơn giản; tìm phần còn lại.",
            "tags": [
              "word-sub-10"
            ]
          },
          "10": {
            "topic": "Hình vuông, tròn, tam giác, chữ nhật",
            "summary": "Nhận biết, gọi tên, đếm hình phẳng cơ bản.",
            "tags": [
              "shapes"
            ]
          },
          "11": {
            "topic": "Dài hơn - ngắn hơn; đo độ dài",
            "summary": "So sánh độ dài; đo bằng xăng-ti-mét (cm).",
            "tags": [
              "measure-cm"
            ]
          },
          "12": {
            "topic": "Các số đến 20",
            "summary": "Đọc, viết, so sánh số đến 20; chục và đơn vị.",
            "tags": [
              "count-20",
              "place-20"
            ]
          },
          "13": {
            "topic": "Cộng trừ trong phạm vi 20 (không nhớ)",
            "summary": "Cộng trừ không nhớ trong phạm vi 20.",
            "tags": [
              "add-20",
              "sub-20"
            ]
          },
          "14": {
            "topic": "Luyện tập cộng trừ đến 20",
            "summary": "Tính nhanh, điền dấu, tìm số còn thiếu.",
            "tags": [
              "add-20",
              "sub-20",
              "missing-20"
            ]
          },
          "15": {
            "topic": "Bài toán có lời văn đến 20",
            "summary": "Giải toán có lời văn cộng/trừ trong phạm vi 20.",
            "tags": [
              "word-add-20",
              "word-sub-20"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Ôn số, phép tính, hình và đo độ dài HK1.",
            "tags": [
              "add-10",
              "sub-10",
              "compare-10",
              "shapes",
              "add-20"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện đề tổng hợp học kỳ 1.",
            "tags": [
              "word-add-10",
              "word-sub-10",
              "add-20",
              "sub-20",
              "compare-10"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện kiểm tra học kỳ 1.",
            "tags": [
              "add-20",
              "sub-20",
              "word-add-20",
              "compare-10",
              "shapes"
            ]
          },
          "19": {
            "topic": "Các số đến 40",
            "summary": "Đếm, đọc, viết, so sánh số đến 40; chục và đơn vị.",
            "tags": [
              "count-100",
              "compare-100",
              "place-100"
            ]
          },
          "20": {
            "topic": "Cộng trừ trong phạm vi 40",
            "summary": "Cộng trừ không nhớ trong phạm vi 40.",
            "tags": [
              "add-100-nc",
              "sub-100-nc"
            ]
          },
          "21": {
            "topic": "Các số đến 70",
            "summary": "Đếm, đọc, viết, so sánh số đến 70.",
            "tags": [
              "count-100",
              "compare-100",
              "place-100"
            ]
          },
          "22": {
            "topic": "Cộng trừ trong phạm vi 70",
            "summary": "Cộng trừ không nhớ trong phạm vi 70.",
            "tags": [
              "add-100-nc",
              "sub-100-nc"
            ]
          },
          "23": {
            "topic": "Các số đến 100",
            "summary": "Số tròn chục; đọc, viết, so sánh số đến 100.",
            "tags": [
              "count-100",
              "compare-100",
              "place-100"
            ]
          },
          "24": {
            "topic": "Cộng trong phạm vi 100 (không nhớ)",
            "summary": "Cộng số có hai chữ số với số có một/hai chữ số (không nhớ).",
            "tags": [
              "add-100-nc"
            ]
          },
          "25": {
            "topic": "Trừ trong phạm vi 100 (không nhớ)",
            "summary": "Trừ số có hai chữ số (không nhớ).",
            "tags": [
              "sub-100-nc"
            ]
          },
          "26": {
            "topic": "Luyện tập cộng trừ đến 100",
            "summary": "Tính nhẩm, tính viết, điền số còn thiếu.",
            "tags": [
              "add-100-nc",
              "sub-100-nc",
              "missing-100"
            ]
          },
          "27": {
            "topic": "Bài toán có lời văn đến 100",
            "summary": "Giải toán có lời văn cộng/trừ phạm vi 100.",
            "tags": [
              "word-add-100",
              "word-sub-100"
            ]
          },
          "28": {
            "topic": "Đo độ dài (cm)",
            "summary": "Thực hành đo độ dài, ước lượng bằng cm.",
            "tags": [
              "measure-cm"
            ]
          },
          "29": {
            "topic": "Đồng hồ - giờ đúng; ngày trong tuần",
            "summary": "Xem giờ đúng; thứ tự ngày trong tuần.",
            "tags": [
              "time-hour",
              "weekday"
            ]
          },
          "30": {
            "topic": "Ôn tập các số và phép tính",
            "summary": "Ôn số đến 100 và phép cộng trừ.",
            "tags": [
              "add-100-nc",
              "sub-100-nc",
              "compare-100"
            ]
          },
          "31": {
            "topic": "Ôn tập hình học và đo lường",
            "summary": "Hình phẳng, độ dài, thời gian.",
            "tags": [
              "shapes",
              "measure-cm",
              "time-hour"
            ]
          },
          "32": {
            "topic": "Ôn tập giải toán có lời văn",
            "summary": "Luyện giải toán có lời văn tổng hợp.",
            "tags": [
              "word-add-100",
              "word-sub-100"
            ]
          },
          "33": {
            "topic": "Ôn tập cuối năm",
            "summary": "Đề tổng hợp cuối năm lớp 1.",
            "tags": [
              "add-100-nc",
              "sub-100-nc",
              "word-add-20",
              "compare-100",
              "shapes"
            ]
          },
          "34": {
            "topic": "Ôn tập cuối năm (tiếp)",
            "summary": "Luyện đề tổng hợp nâng cao vừa sức.",
            "tags": [
              "add-100-nc",
              "sub-100-nc",
              "word-add-100",
              "word-sub-100",
              "time-hour"
            ]
          },
          "35": {
            "topic": "Luyện đề kiểm tra cuối năm",
            "summary": "Đề mô phỏng kiểm tra cuối năm.",
            "tags": [
              "add-100-nc",
              "sub-100-nc",
              "word-add-100",
              "compare-100",
              "measure-cm"
            ]
          }
        }
      },
      "tieng-viet": {
        "name": "Tiếng Việt",
        "weeks": {
          "1": {
            "topic": "Làm quen chữ cái và dấu thanh",
            "summary": "Nhận biết chữ cái, dấu huyền/sắc/hỏi/ngã/nặng.",
            "tags": [
              "tv-alphabet",
              "tv-tone"
            ]
          },
          "2": {
            "topic": "Âm và chữ (nhóm 1)",
            "summary": "Đọc, viết chữ cái và tiếng đơn giản.",
            "tags": [
              "tv-alphabet",
              "tv-syllable"
            ]
          },
          "3": {
            "topic": "Âm và chữ (nhóm 2)",
            "summary": "Ghép vần đơn giản; đọc tiếng mới.",
            "tags": [
              "tv-syllable",
              "tv-rhyme"
            ]
          },
          "4": {
            "topic": "Vần đơn giản",
            "summary": "Nhận biết vần, ghép tiếng có vần.",
            "tags": [
              "tv-rhyme",
              "tv-syllable"
            ]
          },
          "5": {
            "topic": "Đọc hiểu câu ngắn",
            "summary": "Đọc câu ngắn, trả lời câu hỏi đơn giản.",
            "tags": [
              "tv-reading-short"
            ]
          },
          "6": {
            "topic": "Từ chỉ sự vật",
            "summary": "Nhận biết từ chỉ người, đồ vật, con vật, cây cối.",
            "tags": [
              "tv-noun"
            ]
          },
          "7": {
            "topic": "Từ chỉ hoạt động",
            "summary": "Nhận biết từ chỉ hoạt động trong câu.",
            "tags": [
              "tv-verb"
            ]
          },
          "8": {
            "topic": "Câu giới thiệu",
            "summary": "Nói/viết câu giới thiệu bản thân, đồ vật.",
            "tags": [
              "tv-sentence-intro"
            ]
          },
          "9": {
            "topic": "Luyện viết câu đúng",
            "summary": "Viết hoa đầu câu, dấu chấm cuối câu.",
            "tags": [
              "tv-capitalization",
              "tv-punctuation"
            ]
          },
          "10": {
            "topic": "Chính tả nghe - viết ngắn",
            "summary": "Nghe viết chữ, tiếng, câu ngắn.",
            "tags": [
              "tv-spelling"
            ]
          },
          "11": {
            "topic": "Đọc hiểu đoạn ngắn",
            "summary": "Đọc đoạn 2-3 câu và trả lời câu hỏi.",
            "tags": [
              "tv-reading-short"
            ]
          },
          "12": {
            "topic": "Từ chỉ đặc điểm",
            "summary": "Từ chỉ màu sắc, kích thước, hình dáng.",
            "tags": [
              "tv-adjective"
            ]
          },
          "13": {
            "topic": "Câu nêu hoạt động",
            "summary": "Đặt câu kể ai làm gì.",
            "tags": [
              "tv-sentence-action"
            ]
          },
          "14": {
            "topic": "Luyện nói và kể chuyện",
            "summary": "Kể lại chuyện ngắn theo tranh.",
            "tags": [
              "tv-speaking"
            ]
          },
          "15": {
            "topic": "Ôn tập giữa HK1",
            "summary": "Ôn đọc, viết, từ và câu.",
            "tags": [
              "tv-reading-short",
              "tv-noun",
              "tv-punctuation"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Ôn tổng hợp học kỳ 1.",
            "tags": [
              "tv-reading-short",
              "tv-spelling",
              "tv-sentence-intro"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện đọc hiểu và viết câu.",
            "tags": [
              "tv-reading-short",
              "tv-capitalization",
              "tv-noun"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện đọc hiểu và luyện viết.",
            "tags": [
              "tv-reading-short",
              "tv-punctuation",
              "tv-spelling"
            ]
          },
          "19": {
            "topic": "Từ ngữ về gia đình",
            "summary": "Từ chỉ người thân, tình cảm gia đình.",
            "tags": [
              "tv-vocab-family"
            ]
          },
          "20": {
            "topic": "Từ ngữ về trường học",
            "summary": "Từ chỉ đồ dùng học tập, hoạt động ở trường.",
            "tags": [
              "tv-vocab-school"
            ]
          },
          "21": {
            "topic": "Câu nêu đặc điểm",
            "summary": "Đặt câu kể ai/cái gì thế nào.",
            "tags": [
              "tv-sentence-desc"
            ]
          },
          "22": {
            "topic": "Dấu chấm, dấu hỏi",
            "summary": "Dùng đúng dấu chấm, dấu hỏi.",
            "tags": [
              "tv-punctuation"
            ]
          },
          "23": {
            "topic": "Đọc hiểu: câu chuyện ngắn",
            "summary": "Đọc và trả lời câu hỏi về nội dung.",
            "tags": [
              "tv-reading-short"
            ]
          },
          "24": {
            "topic": "Từ ngữ về thiên nhiên",
            "summary": "Từ chỉ cây cối, con vật, thời tiết.",
            "tags": [
              "tv-vocab-nature"
            ]
          },
          "25": {
            "topic": "Từ ngữ về quê hương, đất nước",
            "summary": "Từ ngữ thân thuộc về quê hương.",
            "tags": [
              "tv-vocab-country"
            ]
          },
          "26": {
            "topic": "Luyện viết đoạn ngắn",
            "summary": "Viết 2-3 câu về một bức tranh.",
            "tags": [
              "tv-writing-short"
            ]
          },
          "27": {
            "topic": "Quy tắc viết hoa",
            "summary": "Viết hoa tên riêng, đầu câu.",
            "tags": [
              "tv-capitalization"
            ]
          },
          "28": {
            "topic": "Chính tả: phân biệt âm dễ lẫn",
            "summary": "Phân biệt c/k, g/gh, ng/ngh.",
            "tags": [
              "tv-spelling-rules"
            ]
          },
          "29": {
            "topic": "Kể chuyện theo tranh",
            "summary": "Nói và viết câu theo tranh có trình tự.",
            "tags": [
              "tv-speaking",
              "tv-writing-short"
            ]
          },
          "30": {
            "topic": "Ôn tập từ và câu",
            "summary": "Ôn từ loại và kiểu câu đã học.",
            "tags": [
              "tv-noun",
              "tv-verb",
              "tv-adjective"
            ]
          },
          "31": {
            "topic": "Ôn tập đọc hiểu",
            "summary": "Luyện đọc hiểu đoạn ngắn.",
            "tags": [
              "tv-reading-short"
            ]
          },
          "32": {
            "topic": "Ôn tập chính tả và viết câu",
            "summary": "Luyện viết đúng chính tả, viết câu đủ ý.",
            "tags": [
              "tv-spelling",
              "tv-punctuation",
              "tv-capitalization"
            ]
          },
          "33": {
            "topic": "Ôn tập cuối năm",
            "summary": "Tổng hợp đọc hiểu, từ ngữ, câu.",
            "tags": [
              "tv-reading-short",
              "tv-noun",
              "tv-verb",
              "tv-punctuation"
            ]
          },
          "34": {
            "topic": "Ôn tập cuối năm (tiếp)",
            "summary": "Luyện đề tổng hợp cuối năm.",
            "tags": [
              "tv-reading-short",
              "tv-spelling",
              "tv-writing-short"
            ]
          },
          "35": {
            "topic": "Luyện đề kiểm tra cuối năm",
            "summary": "Đề mô phỏng kiểm tra cuối năm.",
            "tags": [
              "tv-reading-short",
              "tv-punctuation",
              "tv-capitalization",
              "tv-spelling"
            ]
          }
        }
      },
      "tieng-anh": {
        "name": "Tiếng Anh",
        "weeks": {
          "1": {
            "topic": "Hello - Greetings",
            "summary": "Chào hỏi, giới thiệu tên: Hello/Hi, I'm...",
            "tags": [
              "en-greeting"
            ]
          },
          "2": {
            "topic": "Classroom objects",
            "summary": "Đồ dùng học tập: book, pen, ruler, bag.",
            "tags": [
              "en-classroom"
            ]
          },
          "3": {
            "topic": "Colors",
            "summary": "Màu sắc cơ bản: red, blue, green, yellow...",
            "tags": [
              "en-colors"
            ]
          },
          "4": {
            "topic": "Numbers 1-10",
            "summary": "Số đếm 1-10.",
            "tags": [
              "en-numbers-10"
            ]
          },
          "5": {
            "topic": "Family",
            "summary": "Từ vựng gia đình: father, mother, brother, sister.",
            "tags": [
              "en-family"
            ]
          },
          "6": {
            "topic": "Toys",
            "summary": "Đồ chơi: doll, car, ball, kite.",
            "tags": [
              "en-toys"
            ]
          },
          "7": {
            "topic": "Animals",
            "summary": "Con vật quen thuộc: cat, dog, bird, fish.",
            "tags": [
              "en-animals"
            ]
          },
          "8": {
            "topic": "Body parts",
            "summary": "Bộ phận cơ thể: eye, ear, nose, hand.",
            "tags": [
              "en-body"
            ]
          },
          "9": {
            "topic": "Food",
            "summary": "Đồ ăn đơn giản: apple, banana, rice, milk.",
            "tags": [
              "en-food"
            ]
          },
          "10": {
            "topic": "I like / I don't like",
            "summary": "Nói về sở thích đơn giản.",
            "tags": [
              "en-like"
            ]
          },
          "11": {
            "topic": "Actions",
            "summary": "Động từ hành động: run, jump, sit, stand.",
            "tags": [
              "en-actions"
            ]
          },
          "12": {
            "topic": "At school",
            "summary": "Hoạt động ở trường, câu lệnh đơn giản.",
            "tags": [
              "en-school"
            ]
          },
          "13": {
            "topic": "My house",
            "summary": "Đồ vật trong nhà: table, chair, bed.",
            "tags": [
              "en-house"
            ]
          },
          "14": {
            "topic": "Review 1",
            "summary": "Ôn từ vựng và mẫu câu đã học.",
            "tags": [
              "en-greeting",
              "en-colors",
              "en-numbers-10",
              "en-family"
            ]
          },
          "15": {
            "topic": "Review 2",
            "summary": "Ôn tập tổng hợp.",
            "tags": [
              "en-animals",
              "en-food",
              "en-actions"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Ôn tổng hợp học kỳ 1.",
            "tags": [
              "en-greeting",
              "en-classroom",
              "en-colors",
              "en-numbers-10"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện từ vựng và mẫu câu HK1.",
            "tags": [
              "en-family",
              "en-animals",
              "en-body",
              "en-food"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện học kỳ 1.",
            "tags": [
              "en-colors",
              "en-numbers-10",
              "en-animals",
              "en-like"
            ]
          },
          "19": {
            "topic": "Pets",
            "summary": "Thú cưng và mô tả đơn giản.",
            "tags": [
              "en-animals"
            ]
          },
          "20": {
            "topic": "Clothes",
            "summary": "Quần áo: shirt, dress, hat, shoes.",
            "tags": [
              "en-clothes"
            ]
          },
          "21": {
            "topic": "Weather",
            "summary": "Thời tiết: sunny, rainy, hot, cold.",
            "tags": [
              "en-weather"
            ]
          },
          "22": {
            "topic": "Seasons/Outdoor",
            "summary": "Hoạt động ngoài trời.",
            "tags": [
              "en-weather",
              "en-actions"
            ]
          },
          "23": {
            "topic": "Transport",
            "summary": "Phương tiện: car, bus, bike, boat.",
            "tags": [
              "en-transport"
            ]
          },
          "24": {
            "topic": "Places",
            "summary": "Địa điểm: park, school, home, zoo.",
            "tags": [
              "en-places"
            ]
          },
          "25": {
            "topic": "My day",
            "summary": "Hoạt động hằng ngày đơn giản.",
            "tags": [
              "en-daily"
            ]
          },
          "26": {
            "topic": "Feelings",
            "summary": "Cảm xúc: happy, sad, tired, hungry.",
            "tags": [
              "en-feelings"
            ]
          },
          "27": {
            "topic": "Can/Can't",
            "summary": "Nói về khả năng: I can run.",
            "tags": [
              "en-can"
            ]
          },
          "28": {
            "topic": "This/That",
            "summary": "Chỉ định: This is / That is.",
            "tags": [
              "en-thisthat"
            ]
          },
          "29": {
            "topic": "In/On/Under",
            "summary": "Giới từ vị trí đơn giản.",
            "tags": [
              "en-preposition"
            ]
          },
          "30": {
            "topic": "Review 3",
            "summary": "Ôn tập từ vựng HK2.",
            "tags": [
              "en-clothes",
              "en-weather",
              "en-transport",
              "en-places"
            ]
          },
          "31": {
            "topic": "Review 4",
            "summary": "Ôn mẫu câu HK2.",
            "tags": [
              "en-daily",
              "en-can",
              "en-preposition"
            ]
          },
          "32": {
            "topic": "Ôn tập cuối năm",
            "summary": "Tổng hợp từ vựng và mẫu câu lớp 1.",
            "tags": [
              "en-greeting",
              "en-colors",
              "en-animals",
              "en-actions"
            ]
          },
          "33": {
            "topic": "Ôn tập cuối năm (tiếp)",
            "summary": "Luyện đề tổng hợp.",
            "tags": [
              "en-numbers-10",
              "en-family",
              "en-food",
              "en-preposition"
            ]
          },
          "34": {
            "topic": "Luyện đề cuối năm",
            "summary": "Đề mô phỏng cuối năm.",
            "tags": [
              "en-colors",
              "en-animals",
              "en-like",
              "en-thisthat"
            ]
          },
          "35": {
            "topic": "Fun review",
            "summary": "Ôn vui tổng hợp.",
            "tags": [
              "en-greeting",
              "en-numbers-10",
              "en-actions",
              "en-feelings"
            ]
          }
        }
      }
    },
    "2": {
      "toan": {
        "name": "Toán",
        "weeks": {
          "1": {
            "topic": "Ôn tập các số đến 100",
            "summary": "Đọc, viết, so sánh, phân tích số đến 100.",
            "tags": [
              "count-100",
              "compare-100",
              "place-100"
            ]
          },
          "2": {
            "topic": "Ôn tập phép cộng, phép trừ (không nhớ) trong phạm vi 100",
            "summary": "Cộng trừ không nhớ, tính nhẩm.",
            "tags": [
              "add-100-nc",
              "sub-100-nc"
            ]
          },
          "3": {
            "topic": "Phép cộng có nhớ trong phạm vi 100",
            "summary": "Cộng có nhớ qua 10 trong phạm vi 100.",
            "tags": [
              "add-100-c"
            ]
          },
          "4": {
            "topic": "Phép trừ có nhớ trong phạm vi 100",
            "summary": "Trừ có nhớ trong phạm vi 100.",
            "tags": [
              "sub-100-c"
            ]
          },
          "5": {
            "topic": "Luyện tập cộng trừ có nhớ",
            "summary": "Tính nhẩm, tính viết, tìm thành phần chưa biết.",
            "tags": [
              "add-100-c",
              "sub-100-c",
              "missing-100"
            ]
          },
          "6": {
            "topic": "Bài toán liên quan đến nhiều hơn, ít hơn",
            "summary": "Giải toán nhiều hơn, ít hơn (đơn giản).",
            "tags": [
              "word-more-less"
            ]
          },
          "7": {
            "topic": "Đề-xi-mét; mét",
            "summary": "Đơn vị đo độ dài dm, m; đổi đơn vị.",
            "tags": [
              "measure-dm-m"
            ]
          },
          "8": {
            "topic": "Ki-lô-gam",
            "summary": "Đơn vị đo khối lượng kg; tính toán với kg.",
            "tags": [
              "measure-kg"
            ]
          },
          "9": {
            "topic": "Ôn tập hình học: điểm, đoạn thẳng, đường thẳng",
            "summary": "Nhận biết điểm, đoạn thẳng, đường thẳng, đường cong.",
            "tags": [
              "geometry-line"
            ]
          },
          "10": {
            "topic": "Phép nhân (giới thiệu)",
            "summary": "Ý nghĩa phép nhân; tổng các số hạng bằng nhau.",
            "tags": [
              "mul-intro"
            ]
          },
          "11": {
            "topic": "Bảng nhân 2",
            "summary": "Lập và học bảng nhân 2; vận dụng tính.",
            "tags": [
              "mul-2"
            ]
          },
          "12": {
            "topic": "Bảng nhân 5",
            "summary": "Lập và học bảng nhân 5; vận dụng tính.",
            "tags": [
              "mul-5"
            ]
          },
          "13": {
            "topic": "Phép chia (giới thiệu)",
            "summary": "Ý nghĩa phép chia; chia đều.",
            "tags": [
              "div-intro"
            ]
          },
          "14": {
            "topic": "Bảng chia 2",
            "summary": "Lập và học bảng chia 2; quan hệ nhân chia.",
            "tags": [
              "div-2"
            ]
          },
          "15": {
            "topic": "Bảng chia 5",
            "summary": "Lập và học bảng chia 5; vận dụng.",
            "tags": [
              "div-5"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Ôn cộng trừ có nhớ, nhân chia 2,5, đo lường.",
            "tags": [
              "add-100-c",
              "sub-100-c",
              "mul-2",
              "div-2",
              "mul-5"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện giải toán và hình học HK1.",
            "tags": [
              "word-more-less",
              "measure-dm-m",
              "mul-5",
              "div-5",
              "sub-100-c"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện kiểm tra học kỳ 1.",
            "tags": [
              "add-100-c",
              "sub-100-c",
              "mul-2",
              "div-2",
              "word-more-less"
            ]
          },
          "19": {
            "topic": "Bảng nhân 3",
            "summary": "Bảng nhân 3; bài toán vận dụng.",
            "tags": [
              "mul-3"
            ]
          },
          "20": {
            "topic": "Bảng chia 3",
            "summary": "Bảng chia 3; quan hệ nhân chia.",
            "tags": [
              "div-3"
            ]
          },
          "21": {
            "topic": "Bảng nhân 4",
            "summary": "Bảng nhân 4; bài toán vận dụng.",
            "tags": [
              "mul-4"
            ]
          },
          "22": {
            "topic": "Bảng chia 4",
            "summary": "Bảng chia 4; quan hệ nhân chia.",
            "tags": [
              "div-4"
            ]
          },
          "23": {
            "topic": "Luyện tập nhân chia 2,3,4,5",
            "summary": "Tổng hợp bảng nhân chia 2-5; tìm thừa số/số bị chia.",
            "tags": [
              "mul-2",
              "mul-3",
              "mul-4",
              "mul-5",
              "div-2",
              "div-3",
              "div-4",
              "div-5"
            ]
          },
          "24": {
            "topic": "Các số có ba chữ số",
            "summary": "Đọc, viết, cấu tạo số có ba chữ số (trăm, chục, đơn vị).",
            "tags": [
              "count-1000",
              "place-1000"
            ]
          },
          "25": {
            "topic": "So sánh các số có ba chữ số",
            "summary": "So sánh, sắp xếp số trong phạm vi 1000.",
            "tags": [
              "compare-1000"
            ]
          },
          "26": {
            "topic": "Phép cộng (không nhớ) trong phạm vi 1000",
            "summary": "Cộng các số có ba chữ số (không nhớ).",
            "tags": [
              "add-1000-nc"
            ]
          },
          "27": {
            "topic": "Phép cộng, phép trừ (không nhớ) trong phạm vi 1000",
            "summary": "Cộng trừ các số có ba chữ số (không nhớ).",
            "tags": [
              "add-1000-nc",
              "sub-1000-nc"
            ]
          },
          "28": {
            "topic": "Phép cộng, phép trừ (có nhớ) trong phạm vi 1000",
            "summary": "Cộng trừ có nhớ trong phạm vi 1000.",
            "tags": [
              "add-1000-c",
              "sub-1000-c"
            ]
          },
          "29": {
            "topic": "Luyện tập cộng trừ phạm vi 1000",
            "summary": "Tính nhẩm, tính viết, bài toán có lời văn.",
            "tags": [
              "add-1000-c",
              "sub-1000-c",
              "word-add-1000"
            ]
          },
          "30": {
            "topic": "Tiền Việt Nam",
            "summary": "Nhận biết tờ tiền; tính toán với tiền.",
            "tags": [
              "money"
            ]
          },
          "31": {
            "topic": "Ngày - giờ; giờ - phút",
            "summary": "Xem đồng hồ (giờ, giờ rưỡi, 15 phút); ngày tháng.",
            "tags": [
              "time-hour",
              "time-minute"
            ]
          },
          "32": {
            "topic": "Hình khối: khối trụ, khối cầu, khối hộp chữ nhật",
            "summary": "Nhận biết hình khối cơ bản trong thực tế.",
            "tags": [
              "shapes-3d"
            ]
          },
          "33": {
            "topic": "Yếu tố thống kê và xác suất",
            "summary": "Đọc biểu đồ tranh; chắc chắn/có thể/không thể.",
            "tags": [
              "stats"
            ]
          },
          "34": {
            "topic": "Ôn tập cuối năm",
            "summary": "Ôn tổng hợp số, phép tính, đo lường.",
            "tags": [
              "add-1000-c",
              "sub-1000-c",
              "mul-2",
              "mul-3",
              "mul-4",
              "mul-5"
            ]
          },
          "35": {
            "topic": "Luyện đề kiểm tra cuối năm",
            "summary": "Đề mô phỏng kiểm tra cuối năm lớp 2.",
            "tags": [
              "add-1000-c",
              "sub-1000-c",
              "word-add-1000",
              "measure-dm-m",
              "time-hour"
            ]
          }
        }
      },
      "tieng-viet": {
        "name": "Tiếng Việt",
        "weeks": {
          "1": {
            "topic": "Từ ngữ về bản thân và gia đình",
            "summary": "Mở rộng vốn từ về bản thân, người thân.",
            "tags": [
              "tv-vocab-family"
            ]
          },
          "2": {
            "topic": "Câu giới thiệu, câu nêu hoạt động",
            "summary": "Ôn câu Ai là gì? Ai làm gì?",
            "tags": [
              "tv-sentence-intro",
              "tv-sentence-action"
            ]
          },
          "3": {
            "topic": "Từ chỉ sự vật, hoạt động, đặc điểm",
            "summary": "Phân loại từ theo sự vật/hoạt động/đặc điểm.",
            "tags": [
              "tv-noun",
              "tv-verb",
              "tv-adjective"
            ]
          },
          "4": {
            "topic": "Dấu câu: chấm, hỏi, chấm than",
            "summary": "Chọn và dùng đúng dấu câu.",
            "tags": [
              "tv-punctuation"
            ]
          },
          "5": {
            "topic": "Quy tắc viết hoa tên riêng",
            "summary": "Viết hoa tên người, địa danh Việt Nam.",
            "tags": [
              "tv-capitalization"
            ]
          },
          "6": {
            "topic": "Đọc hiểu: chuyện thiếu nhi",
            "summary": "Đọc đoạn văn ngắn, trả lời câu hỏi.",
            "tags": [
              "tv-reading-short"
            ]
          },
          "7": {
            "topic": "Từ ngữ về trường học",
            "summary": "Mở rộng vốn từ về trường lớp, bạn bè.",
            "tags": [
              "tv-vocab-school"
            ]
          },
          "8": {
            "topic": "Câu nêu đặc điểm",
            "summary": "Luyện câu Ai thế nào?",
            "tags": [
              "tv-sentence-desc"
            ]
          },
          "9": {
            "topic": "Chính tả: phân biệt c/k, g/gh, ng/ngh",
            "summary": "Quy tắc chính tả âm đầu dễ lẫn.",
            "tags": [
              "tv-spelling-rules"
            ]
          },
          "10": {
            "topic": "Đặt câu theo mẫu",
            "summary": "Đặt câu theo mẫu Ai là gì/làm gì/thế nào.",
            "tags": [
              "tv-sentence-intro",
              "tv-sentence-action",
              "tv-sentence-desc"
            ]
          },
          "11": {
            "topic": "Từ ngữ về thiên nhiên",
            "summary": "Từ chỉ hiện tượng, cây cối, con vật.",
            "tags": [
              "tv-vocab-nature"
            ]
          },
          "12": {
            "topic": "Đọc hiểu: thơ thiếu nhi",
            "summary": "Đọc thơ ngắn và trả lời câu hỏi.",
            "tags": [
              "tv-reading-poem"
            ]
          },
          "13": {
            "topic": "Luyện viết đoạn văn ngắn (3-5 câu)",
            "summary": "Viết đoạn văn kể/ngắn theo gợi ý.",
            "tags": [
              "tv-writing-short"
            ]
          },
          "14": {
            "topic": "Nói và đáp lời cảm ơn, xin lỗi",
            "summary": "Luyện cách nói lịch sự trong giao tiếp.",
            "tags": [
              "tv-speaking"
            ]
          },
          "15": {
            "topic": "Ôn tập giữa HK1",
            "summary": "Ôn từ loại, dấu câu, đọc hiểu.",
            "tags": [
              "tv-noun",
              "tv-verb",
              "tv-punctuation",
              "tv-reading-short"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Ôn tổng hợp học kỳ 1.",
            "tags": [
              "tv-reading-short",
              "tv-spelling",
              "tv-sentence-action"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện đọc hiểu và viết đoạn.",
            "tags": [
              "tv-reading-short",
              "tv-capitalization",
              "tv-writing-short"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện đọc hiểu và viết.",
            "tags": [
              "tv-reading-short",
              "tv-punctuation",
              "tv-spelling",
              "tv-writing-short"
            ]
          },
          "19": {
            "topic": "Từ ngữ về quê hương",
            "summary": "Mở rộng vốn từ về quê hương, làng xóm.",
            "tags": [
              "tv-vocab-country"
            ]
          },
          "20": {
            "topic": "Từ ngữ về nghề nghiệp",
            "summary": "Tên nghề nghiệp và hoạt động nghề nghiệp.",
            "tags": [
              "tv-vocab-jobs"
            ]
          },
          "21": {
            "topic": "Câu cảm, câu khiến",
            "summary": "Nhận biết và đặt câu cảm, câu khiến.",
            "tags": [
              "tv-sentence-feeling"
            ]
          },
          "22": {
            "topic": "Chính tả: phân biệt s/x, ch/tr, l/n",
            "summary": "Luyện viết đúng các cặp âm dễ lẫn.",
            "tags": [
              "tv-spelling-rules"
            ]
          },
          "23": {
            "topic": "Đọc hiểu: truyện ngụ ngôn ngắn",
            "summary": "Đọc hiểu và rút ra bài học đơn giản.",
            "tags": [
              "tv-reading-short"
            ]
          },
          "24": {
            "topic": "Từ chỉ đặc điểm, so sánh đơn giản",
            "summary": "Dùng từ chỉ đặc điểm và câu so sánh đơn giản.",
            "tags": [
              "tv-adjective",
              "tv-compare"
            ]
          },
          "25": {
            "topic": "Viết đoạn văn tả ngắn",
            "summary": "Viết 3-5 câu tả đồ vật/con vật.",
            "tags": [
              "tv-writing-desc"
            ]
          },
          "26": {
            "topic": "Mở rộng vốn từ: cảm xúc",
            "summary": "Từ ngữ chỉ tình cảm, cảm xúc.",
            "tags": [
              "tv-vocab-feelings"
            ]
          },
          "27": {
            "topic": "Dấu phẩy trong câu",
            "summary": "Nhận biết tác dụng của dấu phẩy.",
            "tags": [
              "tv-punctuation"
            ]
          },
          "28": {
            "topic": "Đọc hiểu: thông tin thực tế",
            "summary": "Đọc bảng tin, thông báo ngắn và trả lời.",
            "tags": [
              "tv-reading-info"
            ]
          },
          "29": {
            "topic": "Kể chuyện ngắn",
            "summary": "Kể lại một câu chuyện đã đọc/nghe.",
            "tags": [
              "tv-speaking"
            ]
          },
          "30": {
            "topic": "Luyện viết: bưu thiếp, tin nhắn",
            "summary": "Viết bưu thiếp hoặc tin nhắn ngắn.",
            "tags": [
              "tv-writing-message"
            ]
          },
          "31": {
            "topic": "Ôn tập từ và câu",
            "summary": "Ôn từ loại, kiểu câu, dấu câu.",
            "tags": [
              "tv-noun",
              "tv-verb",
              "tv-adjective",
              "tv-punctuation"
            ]
          },
          "32": {
            "topic": "Ôn tập chính tả",
            "summary": "Luyện các quy tắc chính tả đã học.",
            "tags": [
              "tv-spelling",
              "tv-spelling-rules"
            ]
          },
          "33": {
            "topic": "Ôn tập đọc hiểu",
            "summary": "Luyện đọc hiểu nhiều thể loại ngắn.",
            "tags": [
              "tv-reading-short",
              "tv-reading-poem"
            ]
          },
          "34": {
            "topic": "Ôn tập cuối năm",
            "summary": "Tổng hợp kỹ năng đọc, viết, từ và câu.",
            "tags": [
              "tv-reading-short",
              "tv-writing-short",
              "tv-punctuation"
            ]
          },
          "35": {
            "topic": "Luyện đề kiểm tra cuối năm",
            "summary": "Đề mô phỏng kiểm tra cuối năm lớp 2.",
            "tags": [
              "tv-reading-short",
              "tv-capitalization",
              "tv-spelling",
              "tv-sentence-action"
            ]
          }
        }
      },
      "tieng-anh": {
        "name": "Tiếng Anh",
        "weeks": {
          "1": {
            "topic": "At my birthday party",
            "summary": "Từ vựng tiệc sinh nhật, tuổi: How old are you?",
            "tags": [
              "en-birthday",
              "en-numbers-20"
            ]
          },
          "2": {
            "topic": "I'm strong / body",
            "summary": "Tính từ miêu tả cơ thể: tall, short, strong.",
            "tags": [
              "en-body",
              "en-adjectives"
            ]
          },
          "3": {
            "topic": "My friends",
            "summary": "Miêu tả bạn bè đơn giản.",
            "tags": [
              "en-friends",
              "en-adjectives"
            ]
          },
          "4": {
            "topic": "In the classroom",
            "summary": "Đồ dùng, câu lệnh lớp học.",
            "tags": [
              "en-classroom"
            ]
          },
          "5": {
            "topic": "My toys",
            "summary": "Đồ chơi và mẫu câu This is my...",
            "tags": [
              "en-toys",
              "en-thisthat"
            ]
          },
          "6": {
            "topic": "On the farm",
            "summary": "Con vật nông trại và âm thanh.",
            "tags": [
              "en-animals"
            ]
          },
          "7": {
            "topic": "Foods and drinks",
            "summary": "Đồ ăn thức uống, I like...",
            "tags": [
              "en-food",
              "en-like"
            ]
          },
          "8": {
            "topic": "Colors and clothes",
            "summary": "Màu sắc và quần áo cơ bản.",
            "tags": [
              "en-colors",
              "en-clothes"
            ]
          },
          "9": {
            "topic": "My house",
            "summary": "Phòng trong nhà và đồ vật.",
            "tags": [
              "en-house"
            ]
          },
          "10": {
            "topic": "At the playground",
            "summary": "Hoạt động ngoài trời, Let's...",
            "tags": [
              "en-actions",
              "en-places"
            ]
          },
          "11": {
            "topic": "Can you ...?",
            "summary": "Hỏi và trả lời về khả năng: Can you swim?",
            "tags": [
              "en-can"
            ]
          },
          "12": {
            "topic": "Weather",
            "summary": "Thời tiết và trang phục phù hợp.",
            "tags": [
              "en-weather",
              "en-clothes"
            ]
          },
          "13": {
            "topic": "Numbers 1-20",
            "summary": "Đếm và làm toán đơn giản bằng tiếng Anh.",
            "tags": [
              "en-numbers-20"
            ]
          },
          "14": {
            "topic": "Review 1",
            "summary": "Ôn HK1: chào hỏi, đồ vật, màu sắc.",
            "tags": [
              "en-greeting",
              "en-classroom",
              "en-colors",
              "en-numbers-10"
            ]
          },
          "15": {
            "topic": "Review 2",
            "summary": "Ôn HK1: con vật, đồ ăn, khả năng.",
            "tags": [
              "en-animals",
              "en-food",
              "en-can"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Tổng hợp học kỳ 1.",
            "tags": [
              "en-greeting",
              "en-family",
              "en-colors",
              "en-animals"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện mẫu câu HK1.",
            "tags": [
              "en-like",
              "en-can",
              "en-thisthat"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện học kỳ 1.",
            "tags": [
              "en-colors",
              "en-numbers-10",
              "en-animals",
              "en-food"
            ]
          },
          "19": {
            "topic": "My family",
            "summary": "Thành viên gia đình và giới thiệu.",
            "tags": [
              "en-family"
            ]
          },
          "20": {
            "topic": "My face",
            "summary": "Bộ phận khuôn mặt và miêu tả.",
            "tags": [
              "en-body"
            ]
          },
          "21": {
            "topic": "My pets",
            "summary": "Thú cưng, miêu tả to/small.",
            "tags": [
              "en-animals",
              "en-adjectives"
            ]
          },
          "22": {
            "topic": "In the garden",
            "summary": "Thiên nhiên, côn trùng, cây cối.",
            "tags": [
              "en-nature"
            ]
          },
          "23": {
            "topic": "At the zoo",
            "summary": "Động vật hoang dã, hành động.",
            "tags": [
              "en-animals",
              "en-actions"
            ]
          },
          "24": {
            "topic": "My daily routines",
            "summary": "Hoạt động hằng ngày.",
            "tags": [
              "en-daily"
            ]
          },
          "25": {
            "topic": "Time",
            "summary": "Hỏi giờ đơn giản: What time is it?",
            "tags": [
              "en-time"
            ]
          },
          "26": {
            "topic": "School subjects",
            "summary": "Môn học yêu thích.",
            "tags": [
              "en-school",
              "en-like"
            ]
          },
          "27": {
            "topic": "Hobbies",
            "summary": "Sở thích: singing, drawing, dancing.",
            "tags": [
              "en-hobbies"
            ]
          },
          "28": {
            "topic": "Places in town",
            "summary": "Địa điểm trong thị trấn.",
            "tags": [
              "en-places"
            ]
          },
          "29": {
            "topic": "Transport",
            "summary": "Phương tiện giao thông.",
            "tags": [
              "en-transport"
            ]
          },
          "30": {
            "topic": "Review 3",
            "summary": "Ôn HK2: gia đình, cơ thể, thú cưng.",
            "tags": [
              "en-family",
              "en-body",
              "en-animals"
            ]
          },
          "31": {
            "topic": "Review 4",
            "summary": "Ôn HK2: thói quen, thời gian, sở thích.",
            "tags": [
              "en-daily",
              "en-time",
              "en-hobbies"
            ]
          },
          "32": {
            "topic": "Ôn tập cuối năm",
            "summary": "Tổng hợp từ vựng lớp 2.",
            "tags": [
              "en-colors",
              "en-animals",
              "en-food",
              "en-actions"
            ]
          },
          "33": {
            "topic": "Ôn tập cuối năm (tiếp)",
            "summary": "Tổng hợp mẫu câu lớp 2.",
            "tags": [
              "en-like",
              "en-can",
              "en-thisthat",
              "en-preposition"
            ]
          },
          "34": {
            "topic": "Luyện đề cuối năm",
            "summary": "Đề mô phỏng cuối năm.",
            "tags": [
              "en-family",
              "en-numbers-20",
              "en-animals",
              "en-weather"
            ]
          },
          "35": {
            "topic": "Fun review",
            "summary": "Ôn vui tổng hợp cả năm.",
            "tags": [
              "en-greeting",
              "en-colors",
              "en-actions",
              "en-feelings"
            ]
          }
        }
      }
    },
    "3": {
      "toan": {
        "name": "Toán",
        "weeks": {
          "1": {
            "topic": "Ôn tập cộng trừ trong phạm vi 1000",
            "summary": "Cộng trừ có nhớ trong phạm vi 1000; bài toán lời văn.",
            "tags": [
              "add-1000-c",
              "sub-1000-c",
              "word-add-1000"
            ]
          },
          "2": {
            "topic": "Ôn tập bảng nhân chia 2-5",
            "summary": "Nhân chia bảng 2-5; tìm thành phần chưa biết.",
            "tags": [
              "mul-2",
              "mul-3",
              "mul-4",
              "mul-5",
              "div-2",
              "div-5"
            ]
          },
          "3": {
            "topic": "Bảng nhân 6, bảng chia 6",
            "summary": "Lập bảng nhân/chia 6; vận dụng.",
            "tags": [
              "mul-6",
              "div-6"
            ]
          },
          "4": {
            "topic": "Bảng nhân 7, bảng chia 7",
            "summary": "Lập bảng nhân/chia 7; vận dụng.",
            "tags": [
              "mul-7",
              "div-7"
            ]
          },
          "5": {
            "topic": "Bảng nhân 8, bảng chia 8",
            "summary": "Lập bảng nhân/chia 8; vận dụng.",
            "tags": [
              "mul-8",
              "div-8"
            ]
          },
          "6": {
            "topic": "Bảng nhân 9, bảng chia 9",
            "summary": "Lập bảng nhân/chia 9; vận dụng.",
            "tags": [
              "mul-9",
              "div-9"
            ]
          },
          "7": {
            "topic": "Gấp một số lên nhiều lần / giảm đi một số lần",
            "summary": "So sánh gấp/giảm; giải toán.",
            "tags": [
              "mul-times",
              "div-times"
            ]
          },
          "8": {
            "topic": "Tìm thành phần chưa biết của phép tính",
            "summary": "Tìm số hạng, số bị trừ, thừa số, số bị chia...",
            "tags": [
              "find-x"
            ]
          },
          "9": {
            "topic": "Mi-li-mét; gam",
            "summary": "Đơn vị mm, g; đổi đơn vị đo độ dài, khối lượng.",
            "tags": [
              "measure-mm-g"
            ]
          },
          "10": {
            "topic": "Góc vuông, góc không vuông; hình tam giác, tứ giác",
            "summary": "Nhận biết góc, hình; dùng ê-ke.",
            "tags": [
              "geometry-angle"
            ]
          },
          "11": {
            "topic": "Tính giá trị biểu thức (2 phép tính)",
            "summary": "Thứ tự thực hiện phép tính trong biểu thức.",
            "tags": [
              "expression-2"
            ]
          },
          "12": {
            "topic": "Tính giá trị biểu thức có dấu ngoặc",
            "summary": "Quy tắc ngoặc; tính biểu thức.",
            "tags": [
              "expression-bracket"
            ]
          },
          "13": {
            "topic": "Bài toán giải bằng hai bước tính",
            "summary": "Phân tích và giải bài toán 2 bước.",
            "tags": [
              "word-2step"
            ]
          },
          "14": {
            "topic": "Chu vi hình tam giác, hình tứ giác",
            "summary": "Tính chu vi các hình.",
            "tags": [
              "perimeter"
            ]
          },
          "15": {
            "topic": "Ôn tập giữa HK1",
            "summary": "Ôn nhân chia, biểu thức, hình học.",
            "tags": [
              "mul-6",
              "div-6",
              "mul-7",
              "expression-2",
              "perimeter"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Tổng hợp kiến thức học kỳ 1.",
            "tags": [
              "mul-8",
              "div-9",
              "expression-bracket",
              "word-2step",
              "perimeter"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện đề tổng hợp HK1.",
            "tags": [
              "find-x",
              "measure-mm-g",
              "geometry-angle",
              "word-2step"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện kiểm tra học kỳ 1.",
            "tags": [
              "mul-7",
              "div-8",
              "expression-2",
              "word-2step",
              "perimeter"
            ]
          },
          "19": {
            "topic": "Các số đến 10 000",
            "summary": "Đọc, viết, so sánh số đến 10 000.",
            "tags": [
              "count-10000",
              "compare-10000"
            ]
          },
          "20": {
            "topic": "Phép cộng, phép trừ trong phạm vi 10 000",
            "summary": "Cộng trừ có nhớ trong phạm vi 10 000.",
            "tags": [
              "add-10000",
              "sub-10000"
            ]
          },
          "21": {
            "topic": "Nhân số có bốn chữ số với số có một chữ số",
            "summary": "Nhân có nhớ trong phạm vi 10 000.",
            "tags": [
              "mul-10000-1"
            ]
          },
          "22": {
            "topic": "Chia số có bốn chữ số cho số có một chữ số",
            "summary": "Chia hết và chia có dư trong phạm vi 10 000.",
            "tags": [
              "div-10000-1"
            ]
          },
          "23": {
            "topic": "Làm quen với chữ số La Mã",
            "summary": "Đọc, viết số La Mã cơ bản (I-XII, XX...).",
            "tags": [
              "roman"
            ]
          },
          "24": {
            "topic": "Thống kê và xác suất",
            "summary": "Đọc bảng số liệu, biểu đồ; khả năng xảy ra sự kiện.",
            "tags": [
              "stats-table"
            ]
          },
          "25": {
            "topic": "Diện tích một hình; xăng-ti-mét vuông",
            "summary": "Khái niệm diện tích; đơn vị cm².",
            "tags": [
              "area-cm2"
            ]
          },
          "26": {
            "topic": "Diện tích hình chữ nhật",
            "summary": "Công thức và bài toán diện tích HCN.",
            "tags": [
              "area-rect"
            ]
          },
          "27": {
            "topic": "Diện tích hình vuông",
            "summary": "Công thức và bài toán diện tích hình vuông.",
            "tags": [
              "area-square"
            ]
          },
          "28": {
            "topic": "Thu thập, phân loại, ghi chép số liệu",
            "summary": "Bảng thống kê đơn giản, đọc số liệu.",
            "tags": [
              "stats-table"
            ]
          },
          "29": {
            "topic": "Tiền Việt Nam",
            "summary": "Tính toán với các mệnh giá tiền; bài toán mua bán.",
            "tags": [
              "money-large"
            ]
          },
          "30": {
            "topic": "Tháng - năm; ngày - giờ",
            "summary": "Đọc lịch, xem đồng hồ, đổi đơn vị thời gian.",
            "tags": [
              "time-calendar"
            ]
          },
          "31": {
            "topic": "Khối hộp chữ nhật, khối lập phương",
            "summary": "Nhận biết đỉnh, cạnh, mặt; đếm khối.",
            "tags": [
              "shapes-3d-2"
            ]
          },
          "32": {
            "topic": "Luyện tập chung: số và phép tính",
            "summary": "Ôn 4 phép tính trong phạm vi 10 000.",
            "tags": [
              "add-10000",
              "sub-10000",
              "mul-10000-1",
              "div-10000-1"
            ]
          },
          "33": {
            "topic": "Luyện tập chung: hình học và đo lường",
            "summary": "Ôn chu vi, diện tích, đơn vị đo.",
            "tags": [
              "perimeter",
              "area-rect",
              "area-square"
            ]
          },
          "34": {
            "topic": "Ôn tập cuối năm",
            "summary": "Đề tổng hợp cuối năm lớp 3.",
            "tags": [
              "expression-2",
              "word-2step",
              "area-rect",
              "add-10000",
              "div-10000-1"
            ]
          },
          "35": {
            "topic": "Luyện đề kiểm tra cuối năm",
            "summary": "Đề mô phỏng kiểm tra cuối năm.",
            "tags": [
              "word-2step",
              "perimeter",
              "area-square",
              "mul-10000-1",
              "sub-10000"
            ]
          }
        }
      },
      "tieng-viet": {
        "name": "Tiếng Việt",
        "weeks": {
          "1": {
            "topic": "Từ ngữ về thiếu nhi; câu Ai là gì?",
            "summary": "Mở rộng vốn từ, ôn câu giới thiệu.",
            "tags": [
              "tv-vocab-school",
              "tv-sentence-intro"
            ]
          },
          "2": {
            "topic": "Ôn câu Ai làm gì? Ai thế nào?",
            "summary": "Phân biệt và đặt câu theo mẫu.",
            "tags": [
              "tv-sentence-action",
              "tv-sentence-desc"
            ]
          },
          "3": {
            "topic": "So sánh",
            "summary": "Nhận biết và đặt câu có hình ảnh so sánh.",
            "tags": [
              "tv-compare"
            ]
          },
          "4": {
            "topic": "Từ chỉ sự vật, đặc điểm, hoạt động",
            "summary": "Ôn và mở rộng từ loại.",
            "tags": [
              "tv-noun",
              "tv-adjective",
              "tv-verb"
            ]
          },
          "5": {
            "topic": "Dấu phẩy, dấu hai chấm",
            "summary": "Công dụng của dấu phẩy, dấu hai chấm.",
            "tags": [
              "tv-punctuation"
            ]
          },
          "6": {
            "topic": "Đọc hiểu: truyện thiếu nhi",
            "summary": "Đọc hiểu văn bản kể chuyện ngắn.",
            "tags": [
              "tv-reading-story"
            ]
          },
          "7": {
            "topic": "Từ ngữ về gia đình, trường học",
            "summary": "Mở rộng vốn từ theo chủ điểm.",
            "tags": [
              "tv-vocab-family",
              "tv-vocab-school"
            ]
          },
          "8": {
            "topic": "Nhân hóa",
            "summary": "Nhận biết biện pháp nhân hóa đơn giản.",
            "tags": [
              "tv-personify"
            ]
          },
          "9": {
            "topic": "Viết đoạn văn kể chuyện",
            "summary": "Viết đoạn 5-7 câu kể một sự việc.",
            "tags": [
              "tv-writing-narrative"
            ]
          },
          "10": {
            "topic": "Chính tả: âm đầu, vần dễ lẫn",
            "summary": "Phân biệt tr/ch, s/x, an/ang, in/inh...",
            "tags": [
              "tv-spelling-rules"
            ]
          },
          "11": {
            "topic": "Đọc hiểu: thơ",
            "summary": "Đọc thơ, hiểu hình ảnh và cảm xúc.",
            "tags": [
              "tv-reading-poem"
            ]
          },
          "12": {
            "topic": "Từ ngữ về quê hương, đất nước",
            "summary": "Mở rộng vốn từ yêu quê hương.",
            "tags": [
              "tv-vocab-country"
            ]
          },
          "13": {
            "topic": "Câu cảm, câu khiến",
            "summary": "Nhận biết, đặt câu cảm và câu khiến.",
            "tags": [
              "tv-sentence-feeling"
            ]
          },
          "14": {
            "topic": "Viết đoạn văn bày tỏ suy nghĩ",
            "summary": "Viết đoạn văn bày tỏ suy nghĩ, cảm xúc.",
            "tags": [
              "tv-writing-short"
            ]
          },
          "15": {
            "topic": "Ôn tập giữa HK1",
            "summary": "Ôn từ loại, biện pháp tu từ, dấu câu.",
            "tags": [
              "tv-compare",
              "tv-personify",
              "tv-punctuation"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Tổng hợp kiến thức HK1.",
            "tags": [
              "tv-reading-story",
              "tv-spelling",
              "tv-sentence-action"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện đọc hiểu và viết đoạn.",
            "tags": [
              "tv-reading-poem",
              "tv-writing-narrative",
              "tv-capitalization"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện đọc hiểu và viết.",
            "tags": [
              "tv-reading-story",
              "tv-punctuation",
              "tv-compare",
              "tv-writing-short"
            ]
          },
          "19": {
            "topic": "Từ ngữ về cộng đồng",
            "summary": "Mở rộng vốn từ về cộng đồng, xã hội.",
            "tags": [
              "tv-vocab-community"
            ]
          },
          "20": {
            "topic": "Từ ngữ về lễ hội",
            "summary": "Từ ngữ về lễ hội, truyền thống.",
            "tags": [
              "tv-vocab-festival"
            ]
          },
          "21": {
            "topic": "Câu và thành phần câu (chủ ngữ, vị ngữ)",
            "summary": "Xác định và mở rộng bộ phận câu.",
            "tags": [
              "tv-subject-predicate"
            ]
          },
          "22": {
            "topic": "Viết đoạn văn tả đồ vật",
            "summary": "Viết đoạn tả đồ vật quen thuộc.",
            "tags": [
              "tv-writing-desc"
            ]
          },
          "23": {
            "topic": "Đọc hiểu: văn bản thông tin",
            "summary": "Đọc văn bản thông tin ngắn, tìm ý chính.",
            "tags": [
              "tv-reading-info"
            ]
          },
          "24": {
            "topic": "Từ ngữ về thiên nhiên",
            "summary": "Mở rộng vốn từ về cảnh vật, thiên nhiên.",
            "tags": [
              "tv-vocab-nature"
            ]
          },
          "25": {
            "topic": "So sánh và nhân hóa (luyện tập)",
            "summary": "Luyện nhận biết và vận dụng so sánh, nhân hóa.",
            "tags": [
              "tv-compare",
              "tv-personify"
            ]
          },
          "26": {
            "topic": "Viết đoạn văn tả cây cối/con vật",
            "summary": "Viết đoạn văn tả ngắn có hình ảnh.",
            "tags": [
              "tv-writing-desc"
            ]
          },
          "27": {
            "topic": "Dấu ngoặc kép, dấu gạch ngang",
            "summary": "Tác dụng dấu ngoặc kép, gạch ngang lời nói.",
            "tags": [
              "tv-punctuation"
            ]
          },
          "28": {
            "topic": "Đọc hiểu: truyện khoa học",
            "summary": "Đọc hiểu văn bản khoa học thường thức.",
            "tags": [
              "tv-reading-info"
            ]
          },
          "29": {
            "topic": "Luyện nói: kể chuyện, thuyết trình ngắn",
            "summary": "Nói rõ ràng, mạch lạc về một chủ đề.",
            "tags": [
              "tv-speaking"
            ]
          },
          "30": {
            "topic": "Viết tin nhắn, giấy mời",
            "summary": "Viết văn bản thông tin ngắn theo mẫu.",
            "tags": [
              "tv-writing-message"
            ]
          },
          "31": {
            "topic": "Ôn tập từ và câu",
            "summary": "Ôn từ loại, câu, dấu câu.",
            "tags": [
              "tv-noun",
              "tv-verb",
              "tv-adjective",
              "tv-punctuation"
            ]
          },
          "32": {
            "topic": "Ôn tập biện pháp tu từ",
            "summary": "Ôn so sánh, nhân hóa.",
            "tags": [
              "tv-compare",
              "tv-personify"
            ]
          },
          "33": {
            "topic": "Ôn tập đọc hiểu",
            "summary": "Luyện đọc hiểu các kiểu văn bản.",
            "tags": [
              "tv-reading-story",
              "tv-reading-poem",
              "tv-reading-info"
            ]
          },
          "34": {
            "topic": "Ôn tập cuối năm",
            "summary": "Tổng hợp kỹ năng lớp 3.",
            "tags": [
              "tv-reading-story",
              "tv-writing-narrative",
              "tv-punctuation"
            ]
          },
          "35": {
            "topic": "Luyện đề kiểm tra cuối năm",
            "summary": "Đề mô phỏng kiểm tra cuối năm.",
            "tags": [
              "tv-reading-story",
              "tv-compare",
              "tv-subject-predicate",
              "tv-spelling"
            ]
          }
        }
      },
      "tieng-anh": {
        "name": "Tiếng Anh",
        "weeks": {
          "1": {
            "topic": "Hello / Greetings",
            "summary": "Chào hỏi, giới thiệu bản thân, hỏi thăm.",
            "tags": [
              "en-greeting"
            ]
          },
          "2": {
            "topic": "Our names",
            "summary": "Hỏi và trả lời tên, đánh vần đơn giản.",
            "tags": [
              "en-greeting",
              "en-spelling"
            ]
          },
          "3": {
            "topic": "Our friends",
            "summary": "Giới thiệu bạn bè, quốc tịch đơn giản.",
            "tags": [
              "en-friends"
            ]
          },
          "4": {
            "topic": "Our bodies",
            "summary": "Bộ phận cơ thể và mô tả.",
            "tags": [
              "en-body"
            ]
          },
          "5": {
            "topic": "My hobbies",
            "summary": "Sở thích: I like playing...",
            "tags": [
              "en-hobbies",
              "en-like"
            ]
          },
          "6": {
            "topic": "Our school",
            "summary": "Phòng ban, đồ vật ở trường.",
            "tags": [
              "en-school"
            ]
          },
          "7": {
            "topic": "Classroom instructions",
            "summary": "Câu lệnh lớp học: Stand up, Open your book.",
            "tags": [
              "en-classroom"
            ]
          },
          "8": {
            "topic": "School things",
            "summary": "Đồ dùng học tập và màu sắc.",
            "tags": [
              "en-classroom",
              "en-colors"
            ]
          },
          "9": {
            "topic": "My family",
            "summary": "Thành viên gia đình, nghề nghiệp đơn giản.",
            "tags": [
              "en-family"
            ]
          },
          "10": {
            "topic": "Animals and pets",
            "summary": "Con vật và mô tả.",
            "tags": [
              "en-animals",
              "en-adjectives"
            ]
          },
          "11": {
            "topic": "Food and drink",
            "summary": "Đồ ăn thức uống, Would you like...?",
            "tags": [
              "en-food"
            ]
          },
          "12": {
            "topic": "My house",
            "summary": "Các phòng và đồ vật trong nhà.",
            "tags": [
              "en-house"
            ]
          },
          "13": {
            "topic": "My room",
            "summary": "Vị trí đồ vật: in, on, under, next to.",
            "tags": [
              "en-preposition"
            ]
          },
          "14": {
            "topic": "Review 1",
            "summary": "Ôn HK1.",
            "tags": [
              "en-greeting",
              "en-body",
              "en-school",
              "en-family"
            ]
          },
          "15": {
            "topic": "Review 2",
            "summary": "Ôn HK1 (tiếp).",
            "tags": [
              "en-animals",
              "en-food",
              "en-preposition"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Tổng hợp HK1.",
            "tags": [
              "en-greeting",
              "en-hobbies",
              "en-classroom",
              "en-food"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện mẫu câu HK1.",
            "tags": [
              "en-family",
              "en-house",
              "en-preposition"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện HK1.",
            "tags": [
              "en-colors",
              "en-animals",
              "en-like",
              "en-thisthat"
            ]
          },
          "19": {
            "topic": "My toys",
            "summary": "Đồ chơi và miêu tả.",
            "tags": [
              "en-toys",
              "en-adjectives"
            ]
          },
          "20": {
            "topic": "Playing and doing",
            "summary": "Hoạt động: playing, swimming, cooking.",
            "tags": [
              "en-actions",
              "en-can"
            ]
          },
          "21": {
            "topic": "What time is it?",
            "summary": "Hỏi và trả lời giờ.",
            "tags": [
              "en-time"
            ]
          },
          "22": {
            "topic": "My day",
            "summary": "Thói quen hằng ngày.",
            "tags": [
              "en-daily"
            ]
          },
          "23": {
            "topic": "Sports",
            "summary": "Môn thể thao và I can/I can't.",
            "tags": [
              "en-sports",
              "en-can"
            ]
          },
          "24": {
            "topic": "Seasons and weather",
            "summary": "Mùa và thời tiết.",
            "tags": [
              "en-weather"
            ]
          },
          "25": {
            "topic": "At the park",
            "summary": "Hoạt động ở công viên.",
            "tags": [
              "en-places",
              "en-actions"
            ]
          },
          "26": {
            "topic": "Places in the neighborhood",
            "summary": "Địa điểm gần nhà.",
            "tags": [
              "en-places"
            ]
          },
          "27": {
            "topic": "Transport",
            "summary": "Phương tiện giao thông: by car/bus/bike.",
            "tags": [
              "en-transport"
            ]
          },
          "28": {
            "topic": "Countries and nationalities",
            "summary": "Nước và quốc tịch cơ bản.",
            "tags": [
              "en-countries"
            ]
          },
          "29": {
            "topic": "What do you want to be?",
            "summary": "Nghề nghiệp mơ ước.",
            "tags": [
              "en-jobs"
            ]
          },
          "30": {
            "topic": "Review 3",
            "summary": "Ôn HK2.",
            "tags": [
              "en-time",
              "en-daily",
              "en-sports",
              "en-weather"
            ]
          },
          "31": {
            "topic": "Review 4",
            "summary": "Ôn HK2 (tiếp).",
            "tags": [
              "en-places",
              "en-transport",
              "en-jobs"
            ]
          },
          "32": {
            "topic": "Ôn tập cuối năm",
            "summary": "Tổng hợp từ vựng lớp 3.",
            "tags": [
              "en-animals",
              "en-food",
              "en-house",
              "en-actions"
            ]
          },
          "33": {
            "topic": "Ôn tập cuối năm (tiếp)",
            "summary": "Tổng hợp mẫu câu lớp 3.",
            "tags": [
              "en-like",
              "en-can",
              "en-preposition",
              "en-time"
            ]
          },
          "34": {
            "topic": "Luyện đề cuối năm",
            "summary": "Đề mô phỏng cuối năm.",
            "tags": [
              "en-greeting",
              "en-family",
              "en-weather",
              "en-sports"
            ]
          },
          "35": {
            "topic": "Fun review",
            "summary": "Ôn vui tổng hợp.",
            "tags": [
              "en-colors",
              "en-numbers-20",
              "en-hobbies",
              "en-places"
            ]
          }
        }
      }
    },
    "4": {
      "toan": {
        "name": "Toán",
        "weeks": {
          "1": {
            "topic": "Ôn tập các số đến 100 000",
            "summary": "Đọc, viết, so sánh, cấu tạo số đến 100 000.",
            "tags": [
              "large-numbers",
              "compare-large"
            ]
          },
          "2": {
            "topic": "Số chẵn, số lẻ",
            "summary": "Nhận biết số chẵn, số lẻ; quy luật đơn giản.",
            "tags": [
              "even-odd"
            ]
          },
          "3": {
            "topic": "Phép cộng, phép trừ các số có nhiều chữ số",
            "summary": "Cộng trừ có nhớ với số lớn.",
            "tags": [
              "add-large",
              "sub-large"
            ]
          },
          "4": {
            "topic": "Tính chất giao hoán, kết hợp của phép cộng",
            "summary": "Vận dụng tính chất để tính thuận tiện.",
            "tags": [
              "add-properties"
            ]
          },
          "5": {
            "topic": "Góc nhọn, góc tù, góc bẹt",
            "summary": "Nhận biết các loại góc; đo góc bằng thước đo góc.",
            "tags": [
              "geometry-angles"
            ]
          },
          "6": {
            "topic": "Hai đường thẳng vuông góc, song song",
            "summary": "Nhận biết và vẽ đường thẳng vuông góc/song song.",
            "tags": [
              "geometry-lines"
            ]
          },
          "7": {
            "topic": "Đơn vị đo khối lượng: yến, tạ, tấn",
            "summary": "Đổi đơn vị yến, tạ, tấn; bài toán khối lượng.",
            "tags": [
              "measure-mass-large"
            ]
          },
          "8": {
            "topic": "Giây, thế kỉ",
            "summary": "Đổi đơn vị thời gian; đọc năm thế kỉ.",
            "tags": [
              "time-century"
            ]
          },
          "9": {
            "topic": "Bài toán tìm số trung bình cộng",
            "summary": "Tính trung bình cộng; giải toán.",
            "tags": [
              "average"
            ]
          },
          "10": {
            "topic": "Biểu đồ cột",
            "summary": "Đọc và phân tích biểu đồ cột đơn giản.",
            "tags": [
              "bar-chart"
            ]
          },
          "11": {
            "topic": "Phép nhân với số có một chữ số",
            "summary": "Nhân số lớn với số có 1 chữ số.",
            "tags": [
              "mul-large-1"
            ]
          },
          "12": {
            "topic": "Phép nhân với số có hai chữ số",
            "summary": "Nhân số có nhiều chữ số với số có 2 chữ số.",
            "tags": [
              "mul-large-2"
            ]
          },
          "13": {
            "topic": "Phép chia cho số có một chữ số",
            "summary": "Chia số lớn cho số có 1 chữ số.",
            "tags": [
              "div-large-1"
            ]
          },
          "14": {
            "topic": "Phép chia cho số có hai chữ số",
            "summary": "Chia cho số có 2 chữ số; chia hết và chia có dư.",
            "tags": [
              "div-large-2"
            ]
          },
          "15": {
            "topic": "Ôn tập giữa HK1",
            "summary": "Ôn số lớn, 4 phép tính, hình học.",
            "tags": [
              "add-large",
              "sub-large",
              "mul-large-2",
              "geometry-angles"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Tổng hợp kiến thức HK1.",
            "tags": [
              "div-large-2",
              "average",
              "measure-mass-large",
              "geometry-lines"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện đề tổng hợp HK1.",
            "tags": [
              "mul-large-2",
              "div-large-2",
              "average",
              "bar-chart"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện kiểm tra HK1.",
            "tags": [
              "add-large",
              "mul-large-2",
              "div-large-1",
              "average",
              "geometry-angles"
            ]
          },
          "19": {
            "topic": "Dấu hiệu chia hết cho 2, 5",
            "summary": "Nhận biết số chia hết cho 2, 5.",
            "tags": [
              "divisible-2-5"
            ]
          },
          "20": {
            "topic": "Dấu hiệu chia hết cho 3, 9",
            "summary": "Nhận biết số chia hết cho 3, 9.",
            "tags": [
              "divisible-3-9"
            ]
          },
          "21": {
            "topic": "Phân số",
            "summary": "Khái niệm phân số; đọc, viết phân số.",
            "tags": [
              "fraction-intro"
            ]
          },
          "22": {
            "topic": "Phân số bằng nhau; rút gọn phân số",
            "summary": "Tính chất cơ bản của phân số; rút gọn.",
            "tags": [
              "fraction-simplify"
            ]
          },
          "23": {
            "topic": "Quy đồng mẫu số các phân số",
            "summary": "Quy đồng mẫu số hai phân số.",
            "tags": [
              "fraction-common-denom"
            ]
          },
          "24": {
            "topic": "So sánh phân số",
            "summary": "So sánh phân số cùng/khác mẫu số.",
            "tags": [
              "fraction-compare"
            ]
          },
          "25": {
            "topic": "Phép cộng phân số",
            "summary": "Cộng phân số cùng/khác mẫu số.",
            "tags": [
              "fraction-add"
            ]
          },
          "26": {
            "topic": "Phép trừ phân số",
            "summary": "Trừ phân số cùng/khác mẫu số.",
            "tags": [
              "fraction-sub"
            ]
          },
          "27": {
            "topic": "Phép nhân phân số",
            "summary": "Nhân phân số với phân số/số tự nhiên.",
            "tags": [
              "fraction-mul"
            ]
          },
          "28": {
            "topic": "Phép chia phân số",
            "summary": "Chia phân số cho phân số/số tự nhiên.",
            "tags": [
              "fraction-div"
            ]
          },
          "29": {
            "topic": "Tìm phân số của một số",
            "summary": "Giải toán tìm phân số của một số.",
            "tags": [
              "fraction-of-number"
            ]
          },
          "30": {
            "topic": "Hình bình hành, hình thoi",
            "summary": "Nhận biết, tính chu vi/diện tích hình bình hành, hình thoi.",
            "tags": [
              "area-parallelogram-rhombus"
            ]
          },
          "31": {
            "topic": "Bài toán tìm hai số khi biết tổng và hiệu",
            "summary": "Dạng toán tổng - hiệu.",
            "tags": [
              "sum-diff"
            ]
          },
          "32": {
            "topic": "Bài toán tìm hai số khi biết tổng và tỉ",
            "summary": "Dạng toán tổng - tỉ.",
            "tags": [
              "sum-ratio"
            ]
          },
          "33": {
            "topic": "Bài toán tìm hai số khi biết hiệu và tỉ",
            "summary": "Dạng toán hiệu - tỉ.",
            "tags": [
              "diff-ratio"
            ]
          },
          "34": {
            "topic": "Ôn tập cuối năm",
            "summary": "Ôn phân số, hình học, bài toán điển hình.",
            "tags": [
              "fraction-add",
              "fraction-mul",
              "sum-diff",
              "sum-ratio"
            ]
          },
          "35": {
            "topic": "Luyện đề kiểm tra cuối năm",
            "summary": "Đề mô phỏng kiểm tra cuối năm lớp 4.",
            "tags": [
              "fraction-compare",
              "fraction-div",
              "sum-ratio",
              "area-parallelogram-rhombus",
              "average"
            ]
          }
        }
      },
      "tieng-viet": {
        "name": "Tiếng Việt",
        "weeks": {
          "1": {
            "topic": "Từ đơn, từ phức, từ ghép, từ láy",
            "summary": "Phân loại từ đơn/từ phức/từ ghép/từ láy.",
            "tags": [
              "tv-word-types"
            ]
          },
          "2": {
            "topic": "Danh từ",
            "summary": "Nhận biết danh từ chung, danh từ riêng.",
            "tags": [
              "tv-noun-adv"
            ]
          },
          "3": {
            "topic": "Động từ",
            "summary": "Nhận biết động từ, động từ chỉ hoạt động/trạng thái.",
            "tags": [
              "tv-verb-adv"
            ]
          },
          "4": {
            "topic": "Tính từ",
            "summary": "Nhận biết tính từ, tính từ chỉ đặc điểm/tính chất.",
            "tags": [
              "tv-adj-adv"
            ]
          },
          "5": {
            "topic": "Câu chủ đề của đoạn văn",
            "summary": "Xác định câu chủ đề, ý chính đoạn văn.",
            "tags": [
              "tv-main-idea"
            ]
          },
          "6": {
            "topic": "Đọc hiểu: truyện",
            "summary": "Đọc hiểu truyện, nhân vật, ý nghĩa.",
            "tags": [
              "tv-reading-story"
            ]
          },
          "7": {
            "topic": "Luyện từ và câu: nhân hóa",
            "summary": "Nhân hóa và cách dùng nhân hóa.",
            "tags": [
              "tv-personify"
            ]
          },
          "8": {
            "topic": "Trạng ngữ",
            "summary": "Nhận biết trạng ngữ chỉ thời gian, nơi chốn, nguyên nhân.",
            "tags": [
              "tv-adverbial"
            ]
          },
          "9": {
            "topic": "Viết đoạn văn kể chuyện",
            "summary": "Kể lại câu chuyện có mở đầu, diễn biến, kết thúc.",
            "tags": [
              "tv-writing-narrative"
            ]
          },
          "10": {
            "topic": "Chính tả và quy tắc viết hoa",
            "summary": "Viết hoa tên riêng, tên cơ quan, tổ chức.",
            "tags": [
              "tv-capitalization",
              "tv-spelling"
            ]
          },
          "11": {
            "topic": "Luyện tập về câu kể",
            "summary": "Câu kể Ai làm gì? Ai thế nào? Ai là gì?",
            "tags": [
              "tv-sentence-types"
            ]
          },
          "12": {
            "topic": "Đọc hiểu: thơ",
            "summary": "Đọc thơ, nhận biết hình ảnh, vần, nhịp.",
            "tags": [
              "tv-reading-poem"
            ]
          },
          "13": {
            "topic": "Viết bài văn tả đồ vật",
            "summary": "Cấu tạo bài văn tả đồ vật.",
            "tags": [
              "tv-writing-desc"
            ]
          },
          "14": {
            "topic": "Dấu ngoặc kép, dấu gạch ngang",
            "summary": "Tác dụng của dấu ngoặc kép, gạch ngang.",
            "tags": [
              "tv-punctuation"
            ]
          },
          "15": {
            "topic": "Ôn tập giữa HK1",
            "summary": "Ôn từ loại, câu, đọc hiểu.",
            "tags": [
              "tv-word-types",
              "tv-adverbial",
              "tv-reading-story"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Tổng hợp HK1.",
            "tags": [
              "tv-reading-story",
              "tv-sentence-types",
              "tv-writing-narrative"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện đọc hiểu và viết.",
            "tags": [
              "tv-reading-poem",
              "tv-main-idea",
              "tv-writing-desc"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện đọc hiểu và viết.",
            "tags": [
              "tv-reading-story",
              "tv-punctuation",
              "tv-adverbial",
              "tv-spelling"
            ]
          },
          "19": {
            "topic": "Mở rộng vốn từ: nhân hậu, trung thực",
            "summary": "Từ ngữ thuộc chủ điểm đạo đức.",
            "tags": [
              "tv-vocab-morals"
            ]
          },
          "20": {
            "topic": "Câu hỏi và dấu chấm hỏi",
            "summary": "Tác dụng câu hỏi, dùng đúng dấu hỏi.",
            "tags": [
              "tv-punctuation"
            ]
          },
          "21": {
            "topic": "Câu khiến và cách đặt câu khiến",
            "summary": "Nhận biết, đặt câu khiến phù hợp.",
            "tags": [
              "tv-sentence-command"
            ]
          },
          "22": {
            "topic": "Câu cảm",
            "summary": "Nhận biết và đặt câu cảm.",
            "tags": [
              "tv-sentence-feeling"
            ]
          },
          "23": {
            "topic": "Đọc hiểu: văn bản thông tin",
            "summary": "Đọc hiểu văn bản khoa học/thông tin.",
            "tags": [
              "tv-reading-info"
            ]
          },
          "24": {
            "topic": "Luyện tập về chủ ngữ, vị ngữ",
            "summary": "Xác định, mở rộng chủ ngữ và vị ngữ.",
            "tags": [
              "tv-subject-predicate"
            ]
          },
          "25": {
            "topic": "Viết bài văn tả cây cối",
            "summary": "Quan sát và viết bài văn tả cây cối.",
            "tags": [
              "tv-writing-desc"
            ]
          },
          "26": {
            "topic": "Biện pháp tu từ: so sánh, nhân hóa",
            "summary": "Ôn và vận dụng so sánh, nhân hóa.",
            "tags": [
              "tv-compare",
              "tv-personify"
            ]
          },
          "27": {
            "topic": "Luyện tập liên kết câu",
            "summary": "Liên kết câu bằng từ ngữ nối, lặp từ.",
            "tags": [
              "tv-cohesion"
            ]
          },
          "28": {
            "topic": "Đọc hiểu: kịch, truyện ngắn",
            "summary": "Đọc hiểu và nêu bài học.",
            "tags": [
              "tv-reading-story"
            ]
          },
          "29": {
            "topic": "Viết bài văn tả con vật",
            "summary": "Lập dàn ý và viết bài văn tả con vật.",
            "tags": [
              "tv-writing-desc"
            ]
          },
          "30": {
            "topic": "Luyện tập viết đoạn văn nghị luận đơn giản",
            "summary": "Nêu ý kiến và lí do đơn giản.",
            "tags": [
              "tv-writing-opinion"
            ]
          },
          "31": {
            "topic": "Ôn tập từ và câu",
            "summary": "Ôn từ loại, trạng ngữ, câu.",
            "tags": [
              "tv-noun-adv",
              "tv-verb-adv",
              "tv-adj-adv",
              "tv-adverbial"
            ]
          },
          "32": {
            "topic": "Ôn tập dấu câu",
            "summary": "Ôn công dụng các dấu câu đã học.",
            "tags": [
              "tv-punctuation"
            ]
          },
          "33": {
            "topic": "Ôn tập đọc hiểu",
            "summary": "Luyện đọc hiểu nhiều thể loại.",
            "tags": [
              "tv-reading-story",
              "tv-reading-poem",
              "tv-reading-info"
            ]
          },
          "34": {
            "topic": "Ôn tập cuối năm",
            "summary": "Tổng hợp kỹ năng lớp 4.",
            "tags": [
              "tv-reading-story",
              "tv-writing-narrative",
              "tv-subject-predicate"
            ]
          },
          "35": {
            "topic": "Luyện đề kiểm tra cuối năm",
            "summary": "Đề mô phỏng kiểm tra cuối năm lớp 4.",
            "tags": [
              "tv-reading-info",
              "tv-word-types",
              "tv-punctuation",
              "tv-writing-desc"
            ]
          }
        }
      },
      "tieng-anh": {
        "name": "Tiếng Anh",
        "weeks": {
          "1": {
            "topic": "All about me",
            "summary": "Giới thiệu bản thân, sở thích, môn học.",
            "tags": [
              "en-greeting",
              "en-hobbies"
            ]
          },
          "2": {
            "topic": "My day",
            "summary": "Hoạt động hằng ngày và giờ giấc.",
            "tags": [
              "en-daily",
              "en-time"
            ]
          },
          "3": {
            "topic": "My things / School things",
            "summary": "Đồ dùng, tính từ sở hữu.",
            "tags": [
              "en-classroom",
              "en-thisthat"
            ]
          },
          "4": {
            "topic": "My family",
            "summary": "Gia đình, nghề nghiệp, hoạt động.",
            "tags": [
              "en-family",
              "en-jobs"
            ]
          },
          "5": {
            "topic": "My school activities",
            "summary": "Hoạt động ở trường, tần suất đơn giản.",
            "tags": [
              "en-school",
              "en-daily"
            ]
          },
          "6": {
            "topic": "My classroom",
            "summary": "Vị trí đồ vật, there is/are.",
            "tags": [
              "en-classroom",
              "en-preposition"
            ]
          },
          "7": {
            "topic": "Our activities",
            "summary": "Can/can't và hoạt động.",
            "tags": [
              "en-can",
              "en-actions"
            ]
          },
          "8": {
            "topic": "My favourite subjects",
            "summary": "Môn học, because/days of week.",
            "tags": [
              "en-school",
              "en-days"
            ]
          },
          "9": {
            "topic": "My friends",
            "summary": "Miêu tả ngoại hình, tính cách.",
            "tags": [
              "en-friends",
              "en-adjectives"
            ]
          },
          "10": {
            "topic": "My home",
            "summary": "Phòng và đồ vật trong nhà.",
            "tags": [
              "en-house",
              "en-preposition"
            ]
          },
          "11": {
            "topic": "Weather and clothes",
            "summary": "Thời tiết và trang phục.",
            "tags": [
              "en-weather",
              "en-clothes"
            ]
          },
          "12": {
            "topic": "Animals",
            "summary": "Động vật, nơi sống, khả năng.",
            "tags": [
              "en-animals",
              "en-can"
            ]
          },
          "13": {
            "topic": "Food and drink",
            "summary": "Món ăn, sở thích, yêu cầu lịch sự.",
            "tags": [
              "en-food",
              "en-like"
            ]
          },
          "14": {
            "topic": "Review 1",
            "summary": "Ôn HK1.",
            "tags": [
              "en-daily",
              "en-family",
              "en-school",
              "en-preposition"
            ]
          },
          "15": {
            "topic": "Review 2",
            "summary": "Ôn HK1 (tiếp).",
            "tags": [
              "en-weather",
              "en-animals",
              "en-food"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Tổng hợp HK1.",
            "tags": [
              "en-greeting",
              "en-time",
              "en-can",
              "en-house"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện mẫu câu HK1.",
            "tags": [
              "en-like",
              "en-jobs",
              "en-adjectives"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện HK1.",
            "tags": [
              "en-school",
              "en-family",
              "en-animals",
              "en-food"
            ]
          },
          "19": {
            "topic": "At the supermarket",
            "summary": "Mua sắm, giá cả đơn giản.",
            "tags": [
              "en-shopping"
            ]
          },
          "20": {
            "topic": "Places in town",
            "summary": "Địa điểm và chỉ đường đơn giản.",
            "tags": [
              "en-places"
            ]
          },
          "21": {
            "topic": "Transport",
            "summary": "Phương tiện, How do you go to...?",
            "tags": [
              "en-transport"
            ]
          },
          "22": {
            "topic": "Health",
            "summary": "Sức khỏe, lời khuyên đơn giản.",
            "tags": [
              "en-health"
            ]
          },
          "23": {
            "topic": "Sports and games",
            "summary": "Thể thao, I like playing...",
            "tags": [
              "en-sports"
            ]
          },
          "24": {
            "topic": "Holidays and festivals",
            "summary": "Ngày lễ, hoạt động lễ hội.",
            "tags": [
              "en-festival"
            ]
          },
          "25": {
            "topic": "Free time",
            "summary": "Hoạt động lúc rảnh rỗi.",
            "tags": [
              "en-hobbies",
              "en-daily"
            ]
          },
          "26": {
            "topic": "Summer holiday",
            "summary": "Kế hoạch nghỉ hè, Where were you?",
            "tags": [
              "en-holiday"
            ]
          },
          "27": {
            "topic": "Comparisons",
            "summary": "So sánh hơn đơn giản (bigger, taller).",
            "tags": [
              "en-comparative"
            ]
          },
          "28": {
            "topic": "Nature",
            "summary": "Thiên nhiên, môi trường.",
            "tags": [
              "en-nature"
            ]
          },
          "29": {
            "topic": "Jobs",
            "summary": "Nghề nghiệp và nơi làm việc.",
            "tags": [
              "en-jobs"
            ]
          },
          "30": {
            "topic": "Review 3",
            "summary": "Ôn HK2.",
            "tags": [
              "en-places",
              "en-transport",
              "en-health",
              "en-sports"
            ]
          },
          "31": {
            "topic": "Review 4",
            "summary": "Ôn HK2 (tiếp).",
            "tags": [
              "en-holiday",
              "en-comparative",
              "en-jobs"
            ]
          },
          "32": {
            "topic": "Ôn tập cuối năm",
            "summary": "Tổng hợp từ vựng lớp 4.",
            "tags": [
              "en-daily",
              "en-family",
              "en-food",
              "en-places"
            ]
          },
          "33": {
            "topic": "Ôn tập cuối năm (tiếp)",
            "summary": "Tổng hợp mẫu câu lớp 4.",
            "tags": [
              "en-like",
              "en-can",
              "en-preposition",
              "en-comparative"
            ]
          },
          "34": {
            "topic": "Luyện đề cuối năm",
            "summary": "Đề mô phỏng cuối năm.",
            "tags": [
              "en-weather",
              "en-animals",
              "en-sports",
              "en-time"
            ]
          },
          "35": {
            "topic": "Fun review",
            "summary": "Ôn vui tổng hợp.",
            "tags": [
              "en-greeting",
              "en-hobbies",
              "en-transport",
              "en-nature"
            ]
          }
        }
      }
    },
    "5": {
      "toan": {
        "name": "Toán",
        "weeks": {
          "1": {
            "topic": "Ôn tập số tự nhiên và các phép tính",
            "summary": "Ôn đọc, viết, so sánh số tự nhiên; 4 phép tính.",
            "tags": [
              "large-numbers",
              "add-large",
              "sub-large",
              "mul-large-2"
            ]
          },
          "2": {
            "topic": "Ôn tập phân số",
            "summary": "Ôn khái niệm, rút gọn, quy đồng, so sánh phân số.",
            "tags": [
              "fraction-simplify",
              "fraction-compare"
            ]
          },
          "3": {
            "topic": "Phép cộng, trừ phân số",
            "summary": "Cộng trừ phân số; bài toán có lời văn.",
            "tags": [
              "fraction-add",
              "fraction-sub"
            ]
          },
          "4": {
            "topic": "Phép nhân, chia phân số",
            "summary": "Nhân chia phân số; tìm phân số của một số.",
            "tags": [
              "fraction-mul",
              "fraction-div",
              "fraction-of-number"
            ]
          },
          "5": {
            "topic": "Hỗn số",
            "summary": "Khái niệm hỗn số; chuyển đổi hỗn số và phân số.",
            "tags": [
              "mixed-number"
            ]
          },
          "6": {
            "topic": "Số thập phân",
            "summary": "Khái niệm số thập phân; hàng của số thập phân.",
            "tags": [
              "decimal-intro"
            ]
          },
          "7": {
            "topic": "So sánh số thập phân",
            "summary": "So sánh, sắp xếp số thập phân.",
            "tags": [
              "decimal-compare"
            ]
          },
          "8": {
            "topic": "Viết số đo đại lượng dưới dạng số thập phân",
            "summary": "Đổi đơn vị độ dài, khối lượng, diện tích sang thập phân.",
            "tags": [
              "decimal-convert"
            ]
          },
          "9": {
            "topic": "Phép cộng số thập phân",
            "summary": "Cộng số thập phân; tính chất phép cộng.",
            "tags": [
              "decimal-add"
            ]
          },
          "10": {
            "topic": "Phép trừ số thập phân",
            "summary": "Trừ số thập phân; bài toán lời văn.",
            "tags": [
              "decimal-sub"
            ]
          },
          "11": {
            "topic": "Luyện tập cộng trừ số thập phân",
            "summary": "Tính nhanh, tìm x, bài toán.",
            "tags": [
              "decimal-add",
              "decimal-sub"
            ]
          },
          "12": {
            "topic": "Nhân số thập phân với số tự nhiên",
            "summary": "Nhân số thập phân với số tự nhiên.",
            "tags": [
              "decimal-mul-int"
            ]
          },
          "13": {
            "topic": "Nhân số thập phân với số thập phân",
            "summary": "Nhân hai số thập phân.",
            "tags": [
              "decimal-mul"
            ]
          },
          "14": {
            "topic": "Chia số thập phân cho số tự nhiên",
            "summary": "Chia số thập phân cho số tự nhiên.",
            "tags": [
              "decimal-div-int"
            ]
          },
          "15": {
            "topic": "Ôn tập giữa HK1",
            "summary": "Ôn phân số, số thập phân, các phép tính.",
            "tags": [
              "fraction-mul",
              "decimal-add",
              "decimal-sub",
              "decimal-mul"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Tổng hợp kiến thức HK1.",
            "tags": [
              "decimal-mul",
              "decimal-div-int",
              "mixed-number",
              "fraction-div"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện đề tổng hợp HK1.",
            "tags": [
              "decimal-add",
              "decimal-compare",
              "fraction-of-number"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện kiểm tra HK1.",
            "tags": [
              "decimal-mul",
              "decimal-div-int",
              "fraction-add",
              "decimal-compare"
            ]
          },
          "19": {
            "topic": "Chia số thập phân cho số thập phân",
            "summary": "Chia số thập phân cho số thập phân.",
            "tags": [
              "decimal-div"
            ]
          },
          "20": {
            "topic": "Tỉ số phần trăm",
            "summary": "Khái niệm tỉ số phần trăm; viết phân số dưới dạng %.",
            "tags": [
              "percent-intro"
            ]
          },
          "21": {
            "topic": "Giải toán về tỉ số phần trăm (tìm % của một số)",
            "summary": "Tính giá trị phần trăm của một số.",
            "tags": [
              "percent-of"
            ]
          },
          "22": {
            "topic": "Giải toán về tỉ số phần trăm (tìm một số)",
            "summary": "Tìm một số khi biết giá trị phần trăm.",
            "tags": [
              "percent-find"
            ]
          },
          "23": {
            "topic": "Hình tam giác; diện tích hình tam giác",
            "summary": "Nhận biết đáy, chiều cao; công thức diện tích.",
            "tags": [
              "area-triangle"
            ]
          },
          "24": {
            "topic": "Hình thang; diện tích hình thang",
            "summary": "Đặc điểm hình thang; công thức diện tích.",
            "tags": [
              "area-trapezoid"
            ]
          },
          "25": {
            "topic": "Hình tròn, đường tròn; chu vi hình tròn",
            "summary": "Bán kính, đường kính; chu vi hình tròn.",
            "tags": [
              "circle-circumference"
            ]
          },
          "26": {
            "topic": "Diện tích hình tròn",
            "summary": "Công thức diện tích hình tròn; bài toán.",
            "tags": [
              "circle-area"
            ]
          },
          "27": {
            "topic": "Hình hộp chữ nhật, hình lập phương",
            "summary": "Đặc điểm; diện tích xung quanh, toàn phần.",
            "tags": [
              "box-surface"
            ]
          },
          "28": {
            "topic": "Thể tích; thể tích hình hộp chữ nhật",
            "summary": "Đơn vị thể tích; thể tích HHCN.",
            "tags": [
              "volume-box"
            ]
          },
          "29": {
            "topic": "Thể tích hình lập phương",
            "summary": "Công thức thể tích hình lập phương; bài toán.",
            "tags": [
              "volume-cube"
            ]
          },
          "30": {
            "topic": "Số đo thời gian; cộng trừ số đo thời gian",
            "summary": "Bảng đơn vị thời gian; cộng trừ số đo thời gian.",
            "tags": [
              "time-calc"
            ]
          },
          "31": {
            "topic": "Nhân, chia số đo thời gian",
            "summary": "Nhân/chia số đo thời gian với một số.",
            "tags": [
              "time-mul-div"
            ]
          },
          "32": {
            "topic": "Vận tốc, quãng đường, thời gian",
            "summary": "Bài toán chuyển động đều cơ bản.",
            "tags": [
              "speed"
            ]
          },
          "33": {
            "topic": "Ôn tập về số và phép tính",
            "summary": "Ôn tập tổng hợp số tự nhiên, phân số, thập phân.",
            "tags": [
              "decimal-div",
              "percent-of",
              "fraction-mul"
            ]
          },
          "34": {
            "topic": "Ôn tập hình học và đo lường",
            "summary": "Ôn chu vi, diện tích, thể tích, thời gian.",
            "tags": [
              "area-triangle",
              "circle-area",
              "volume-box",
              "speed"
            ]
          },
          "35": {
            "topic": "Luyện đề kiểm tra cuối năm",
            "summary": "Đề mô phỏng kiểm tra cuối năm lớp 5.",
            "tags": [
              "decimal-div",
              "percent-of",
              "area-trapezoid",
              "volume-cube",
              "speed"
            ]
          }
        }
      },
      "tieng-viet": {
        "name": "Tiếng Việt",
        "weeks": {
          "1": {
            "topic": "Từ đồng nghĩa",
            "summary": "Nhận biết và sử dụng từ đồng nghĩa.",
            "tags": [
              "tv-synonym"
            ]
          },
          "2": {
            "topic": "Từ trái nghĩa",
            "summary": "Nhận biết và sử dụng từ trái nghĩa.",
            "tags": [
              "tv-antonym"
            ]
          },
          "3": {
            "topic": "Từ đồng âm, từ nhiều nghĩa",
            "summary": "Phân biệt từ đồng âm và từ nhiều nghĩa.",
            "tags": [
              "tv-homonym"
            ]
          },
          "4": {
            "topic": "Đại từ, đại từ xưng hô",
            "summary": "Nhận biết đại từ và cách dùng đại từ xưng hô.",
            "tags": [
              "tv-pronoun"
            ]
          },
          "5": {
            "topic": "Câu đơn, câu ghép",
            "summary": "Phân biệt câu đơn và câu ghép.",
            "tags": [
              "tv-sentence-compound"
            ]
          },
          "6": {
            "topic": "Cách nối các vế câu ghép",
            "summary": "Nối vế câu bằng quan hệ từ, cặp từ hô ứng.",
            "tags": [
              "tv-compound-link"
            ]
          },
          "7": {
            "topic": "Đọc hiểu: truyện",
            "summary": "Đọc hiểu truyện, rút ra ý nghĩa.",
            "tags": [
              "tv-reading-story"
            ]
          },
          "8": {
            "topic": "Tả cảnh (mở bài, thân bài, kết bài)",
            "summary": "Cấu tạo bài văn tả cảnh.",
            "tags": [
              "tv-writing-scene"
            ]
          },
          "9": {
            "topic": "Luyện tập tả cảnh: tả một buổi trong ngày",
            "summary": "Viết đoạn/bài tả buổi sáng/trưa/chiều/tối.",
            "tags": [
              "tv-writing-scene"
            ]
          },
          "10": {
            "topic": "Từ ngữ về hòa bình, hữu nghị",
            "summary": "Mở rộng vốn từ theo chủ điểm.",
            "tags": [
              "tv-vocab-peace"
            ]
          },
          "11": {
            "topic": "Chính tả: dấu thanh, âm đầu/vần khó",
            "summary": "Luyện chính tả nâng cao.",
            "tags": [
              "tv-spelling",
              "tv-spelling-rules"
            ]
          },
          "12": {
            "topic": "Đọc hiểu: thơ",
            "summary": "Đọc hiểu thơ, biện pháp nghệ thuật.",
            "tags": [
              "tv-reading-poem"
            ]
          },
          "13": {
            "topic": "Tả người (ngoại hình)",
            "summary": "Viết đoạn tả ngoại hình nhân vật.",
            "tags": [
              "tv-writing-person"
            ]
          },
          "14": {
            "topic": "Tả người (hoạt động, tính cách)",
            "summary": "Viết đoạn tả hoạt động, tính cách.",
            "tags": [
              "tv-writing-person"
            ]
          },
          "15": {
            "topic": "Ôn tập giữa HK1",
            "summary": "Ôn từ vựng, câu, đọc hiểu.",
            "tags": [
              "tv-synonym",
              "tv-antonym",
              "tv-sentence-compound"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Tổng hợp HK1.",
            "tags": [
              "tv-reading-story",
              "tv-writing-scene",
              "tv-compound-link"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện đọc hiểu và viết.",
            "tags": [
              "tv-reading-poem",
              "tv-writing-person",
              "tv-punctuation"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện đọc hiểu và làm văn.",
            "tags": [
              "tv-reading-story",
              "tv-sentence-compound",
              "tv-synonym",
              "tv-spelling"
            ]
          },
          "19": {
            "topic": "Quan hệ từ",
            "summary": "Nhận biết quan hệ từ và cặp quan hệ từ.",
            "tags": [
              "tv-conjunction"
            ]
          },
          "20": {
            "topic": "Luyện tập về quan hệ từ",
            "summary": "Dùng quan hệ từ nối câu, nối vế câu.",
            "tags": [
              "tv-conjunction",
              "tv-compound-link"
            ]
          },
          "21": {
            "topic": "Mở rộng vốn từ: công dân, trật tự",
            "summary": "Mở rộng vốn từ theo chủ điểm.",
            "tags": [
              "tv-vocab-civic"
            ]
          },
          "22": {
            "topic": "Viết bài văn tả người (hoàn chỉnh)",
            "summary": "Viết bài văn tả một người thân/bạn.",
            "tags": [
              "tv-writing-person"
            ]
          },
          "23": {
            "topic": "Đọc hiểu: văn bản thông tin",
            "summary": "Đọc hiểu văn bản thông tin, lập luận đơn giản.",
            "tags": [
              "tv-reading-info"
            ]
          },
          "24": {
            "topic": "Luyện tập tả cảnh (đoạn văn)",
            "summary": "Viết đoạn tả cảnh sông nước, biển, núi.",
            "tags": [
              "tv-writing-scene"
            ]
          },
          "25": {
            "topic": "Ôn tập về dấu câu",
            "summary": "Ôn dấu chấm, phẩy, hai chấm, ngoặc kép, gạch ngang.",
            "tags": [
              "tv-punctuation"
            ]
          },
          "26": {
            "topic": "Liên kết câu trong bài",
            "summary": "Liên kết câu bằng lặp từ, thay thế từ, từ nối.",
            "tags": [
              "tv-cohesion"
            ]
          },
          "27": {
            "topic": "Viết bài văn kể chuyện",
            "summary": "Kể chuyện theo lời nhân vật hoặc kể sáng tạo.",
            "tags": [
              "tv-writing-narrative"
            ]
          },
          "28": {
            "topic": "Đọc hiểu: kịch bản văn học",
            "summary": "Đọc và hiểu kịch bản ngắn.",
            "tags": [
              "tv-reading-drama"
            ]
          },
          "29": {
            "topic": "Luyện viết văn nghị luận đơn giản",
            "summary": "Nêu ý kiến về một hiện tượng gần gũi.",
            "tags": [
              "tv-writing-opinion"
            ]
          },
          "30": {
            "topic": "Ôn tập từ loại",
            "summary": "Ôn danh từ, động từ, tính từ, đại từ, quan hệ từ.",
            "tags": [
              "tv-noun-adv",
              "tv-verb-adv",
              "tv-adj-adv",
              "tv-pronoun"
            ]
          },
          "31": {
            "topic": "Ôn tập câu",
            "summary": "Ôn câu đơn, câu ghép, các kiểu câu.",
            "tags": [
              "tv-sentence-compound",
              "tv-compound-link"
            ]
          },
          "32": {
            "topic": "Ôn tập đọc hiểu",
            "summary": "Luyện đọc hiểu nhiều thể loại.",
            "tags": [
              "tv-reading-story",
              "tv-reading-poem",
              "tv-reading-info"
            ]
          },
          "33": {
            "topic": "Ôn tập tập làm văn",
            "summary": "Ôn tả cảnh, tả người, kể chuyện.",
            "tags": [
              "tv-writing-scene",
              "tv-writing-person",
              "tv-writing-narrative"
            ]
          },
          "34": {
            "topic": "Ôn tập cuối năm",
            "summary": "Tổng hợp kỹ năng lớp 5.",
            "tags": [
              "tv-reading-story",
              "tv-synonym",
              "tv-sentence-compound",
              "tv-writing-person"
            ]
          },
          "35": {
            "topic": "Luyện đề kiểm tra cuối năm",
            "summary": "Đề mô phỏng kiểm tra cuối năm lớp 5.",
            "tags": [
              "tv-reading-info",
              "tv-antonym",
              "tv-punctuation",
              "tv-writing-scene"
            ]
          }
        }
      },
      "tieng-anh": {
        "name": "Tiếng Anh",
        "weeks": {
          "1": {
            "topic": "All about me",
            "summary": "Giới thiệu bản thân, quê quán, sở thích.",
            "tags": [
              "en-greeting",
              "en-countries"
            ]
          },
          "2": {
            "topic": "Our homes",
            "summary": "Nhà ở, phòng, đồ vật, vị trí.",
            "tags": [
              "en-house",
              "en-preposition"
            ]
          },
          "3": {
            "topic": "My foreign friends",
            "summary": "Quốc tịch, ngôn ngữ, tính cách.",
            "tags": [
              "en-countries",
              "en-adjectives"
            ]
          },
          "4": {
            "topic": "Our free-time activities",
            "summary": "Hoạt động rảnh rỗi, tần suất.",
            "tags": [
              "en-hobbies",
              "en-daily"
            ]
          },
          "5": {
            "topic": "My future job",
            "summary": "Nghề nghiệp mơ ước, lí do.",
            "tags": [
              "en-jobs"
            ]
          },
          "6": {
            "topic": "Our school rooms",
            "summary": "Phòng học, đồ vật, vị trí.",
            "tags": [
              "en-school",
              "en-preposition"
            ]
          },
          "7": {
            "topic": "School activities",
            "summary": "Hoạt động học đường, because.",
            "tags": [
              "en-school",
              "en-like"
            ]
          },
          "8": {
            "topic": "In our classroom",
            "summary": "Vị trí, mệnh lệnh, yêu cầu lịch sự.",
            "tags": [
              "en-classroom",
              "en-preposition"
            ]
          },
          "9": {
            "topic": "Outdoor activities",
            "summary": "Hoạt động ngoài trời, đang làm gì.",
            "tags": [
              "en-actions"
            ]
          },
          "10": {
            "topic": "Our school trip",
            "summary": "Chuyến đi, địa điểm, hoạt động.",
            "tags": [
              "en-places",
              "en-past-simple"
            ]
          },
          "11": {
            "topic": "Family time",
            "summary": "Hoạt động gia đình cuối tuần.",
            "tags": [
              "en-family",
              "en-daily"
            ]
          },
          "12": {
            "topic": "Our Tet holiday",
            "summary": "Tết và hoạt động ngày lễ.",
            "tags": [
              "en-festival"
            ]
          },
          "13": {
            "topic": "Our special days",
            "summary": "Ngày đặc biệt, sinh nhật.",
            "tags": [
              "en-birthday",
              "en-festival"
            ]
          },
          "14": {
            "topic": "Review 1",
            "summary": "Ôn HK1.",
            "tags": [
              "en-greeting",
              "en-house",
              "en-jobs",
              "en-school"
            ]
          },
          "15": {
            "topic": "Review 2",
            "summary": "Ôn HK1 (tiếp).",
            "tags": [
              "en-hobbies",
              "en-places",
              "en-past-simple"
            ]
          },
          "16": {
            "topic": "Ôn tập học kỳ 1",
            "summary": "Tổng hợp HK1.",
            "tags": [
              "en-family",
              "en-countries",
              "en-actions",
              "en-preposition"
            ]
          },
          "17": {
            "topic": "Ôn tập học kỳ 1 (tiếp)",
            "summary": "Luyện mẫu câu HK1.",
            "tags": [
              "en-like",
              "en-daily",
              "en-classroom"
            ]
          },
          "18": {
            "topic": "Kiểm tra học kỳ 1",
            "summary": "Đề luyện HK1.",
            "tags": [
              "en-greeting",
              "en-school",
              "en-places",
              "en-hobbies"
            ]
          },
          "19": {
            "topic": "What's the matter?",
            "summary": "Sức khỏe, vấn đề, lời khuyên should.",
            "tags": [
              "en-health"
            ]
          },
          "20": {
            "topic": "Staying healthy",
            "summary": "Thói quen khỏe mạnh.",
            "tags": [
              "en-health",
              "en-daily"
            ]
          },
          "21": {
            "topic": "Weather",
            "summary": "Thời tiết các mùa, trang phục.",
            "tags": [
              "en-weather",
              "en-clothes"
            ]
          },
          "22": {
            "topic": "Seasons and activities",
            "summary": "Mùa và hoạt động phù hợp.",
            "tags": [
              "en-weather",
              "en-actions"
            ]
          },
          "23": {
            "topic": "What will the weather be like?",
            "summary": "Dự báo thời tiết đơn giản.",
            "tags": [
              "en-weather"
            ]
          },
          "24": {
            "topic": "Transport",
            "summary": "Phương tiện, khoảng cách, how far.",
            "tags": [
              "en-transport"
            ]
          },
          "25": {
            "topic": "Directions",
            "summary": "Hỏi và chỉ đường.",
            "tags": [
              "en-directions",
              "en-places"
            ]
          },
          "26": {
            "topic": "At the campsite",
            "summary": "Hoạt động cắm trại, nature.",
            "tags": [
              "en-nature",
              "en-actions"
            ]
          },
          "27": {
            "topic": "Summer activities",
            "summary": "Hoạt động mùa hè.",
            "tags": [
              "en-holiday",
              "en-hobbies"
            ]
          },
          "28": {
            "topic": "Comparisons",
            "summary": "So sánh hơn và so sánh nhất đơn giản.",
            "tags": [
              "en-comparative"
            ]
          },
          "29": {
            "topic": "Review 3",
            "summary": "Ôn HK2.",
            "tags": [
              "en-health",
              "en-weather",
              "en-transport",
              "en-directions"
            ]
          },
          "30": {
            "topic": "Review 4",
            "summary": "Ôn HK2 (tiếp).",
            "tags": [
              "en-nature",
              "en-holiday",
              "en-comparative"
            ]
          },
          "31": {
            "topic": "Ôn tập cuối năm",
            "summary": "Tổng hợp từ vựng lớp 5.",
            "tags": [
              "en-family",
              "en-jobs",
              "en-places",
              "en-food"
            ]
          },
          "32": {
            "topic": "Ôn tập cuối năm (tiếp)",
            "summary": "Tổng hợp mẫu câu lớp 5.",
            "tags": [
              "en-like",
              "en-can",
              "en-preposition",
              "en-past-simple"
            ]
          },
          "33": {
            "topic": "Luyện đề cuối năm",
            "summary": "Đề mô phỏng cuối năm.",
            "tags": [
              "en-weather",
              "en-health",
              "en-transport",
              "en-comparative"
            ]
          },
          "34": {
            "topic": "Fun review",
            "summary": "Ôn vui tổng hợp cả năm.",
            "tags": [
              "en-greeting",
              "en-hobbies",
              "en-animals",
              "en-countries"
            ]
          },
          "35": {
            "topic": "Luyện đề kiểm tra cuối năm",
            "summary": "Đề mô phỏng cuối năm: từ vựng, mẫu câu, so sánh và quá khứ đơn.",
            "tags": [
              "en-weather",
              "en-health",
              "en-transport",
              "en-comparative",
              "en-past-simple",
              "en-directions"
            ]
          }
        }
      }
    }
  },
  "topics": {
    "1": {
      "toan": [
        "Đếm và so sánh số trong phạm vi 10",
        "Cộng trong phạm vi 10",
        "Trừ trong phạm vi 10",
        "Số đến 20",
        "Cộng trừ trong phạm vi 20",
        "Số đến 100",
        "Cộng trừ trong phạm vi 100",
        "Hình học cơ bản",
        "Đo độ dài (cm)",
        "Xem giờ và ngày trong tuần",
        "Bài toán có lời văn"
      ],
      "tieng-viet": [
        "Chữ cái và dấu thanh",
        "Từ chỉ sự vật",
        "Từ chỉ hoạt động",
        "Từ chỉ đặc điểm",
        "Câu giới thiệu",
        "Dấu câu và viết hoa",
        "Đọc hiểu đoạn ngắn",
        "Chính tả nghe - viết",
        "Kể chuyện theo tranh"
      ],
      "tieng-anh": [
        "Greetings (Chào hỏi)",
        "Colors (Màu sắc)",
        "Numbers 1-10 (Số đếm)",
        "Family (Gia đình)",
        "Animals (Con vật)",
        "School things (Đồ dùng học tập)",
        "Food (Đồ ăn)",
        "Actions (Hành động)",
        "This/That & Prepositions"
      ]
    },
    "2": {
      "toan": [
        "Cộng trừ có nhớ trong phạm vi 100",
        "Bảng nhân 2,5",
        "Bảng chia 2,5",
        "Bảng nhân 3,4",
        "Bảng chia 3,4",
        "Số có ba chữ số",
        "Cộng trừ trong phạm vi 1000",
        "Tiền Việt Nam",
        "Xem giờ - phút",
        "Đo độ dài (dm, m)",
        "Hình khối cơ bản",
        "Bài toán nhiều hơn/ít hơn"
      ],
      "tieng-viet": [
        "Từ chỉ sự vật/hoạt động/đặc điểm",
        "Câu Ai là gì? Ai làm gì? Ai thế nào?",
        "Dấu câu",
        "Viết hoa tên riêng",
        "Chính tả (c/k, g/gh, s/x, ch/tr)",
        "Đọc hiểu đoạn văn",
        "Đọc hiểu thơ",
        "Viết đoạn văn ngắn 3-5 câu",
        "Nói và đáp lịch sự"
      ],
      "tieng-anh": [
        "Greetings & Introductions",
        "Numbers 1-20",
        "Family & Friends",
        "Animals & Pets",
        "Food & Drinks",
        "Colors & Clothes",
        "Hobbies & Actions",
        "Time & Daily routines",
        "Weather & Places"
      ]
    },
    "3": {
      "toan": [
        "Bảng nhân chia 6,7,8,9",
        "Gấp lên/Giảm đi một số lần",
        "Tìm thành phần chưa biết",
        "Biểu thức và dấu ngoặc",
        "Số đến 10 000",
        "Cộng trừ trong phạm vi 10 000",
        "Nhân chia số có 4 chữ số cho 1 chữ số",
        "Chu vi hình tam giác/tứ giác",
        "Diện tích hình chữ nhật/hình vuông",
        "Xem lịch - đồng hồ",
        "Bài toán 2 bước tính"
      ],
      "tieng-viet": [
        "So sánh",
        "Nhân hóa",
        "Từ loại (danh/động/tính từ)",
        "Câu và thành phần câu",
        "Dấu câu",
        "Đọc hiểu truyện",
        "Đọc hiểu thơ",
        "Đọc hiểu văn bản thông tin",
        "Viết đoạn văn kể chuyện",
        "Viết đoạn văn tả"
      ],
      "tieng-anh": [
        "Greetings & Introductions",
        "Family & Jobs",
        "School & Classroom",
        "Animals & Body parts",
        "Food & Drinks",
        "House & Prepositions",
        "Time & Daily routines",
        "Sports & Hobbies",
        "Weather & Places",
        "Transport & Countries"
      ]
    },
    "4": {
      "toan": [
        "Số tự nhiên lớn và so sánh",
        "Bốn phép tính với số lớn",
        "Tính chất phép cộng/nhân",
        "Dấu hiệu chia hết 2,3,5,9",
        "Phân số và rút gọn",
        "Cộng trừ phân số",
        "Nhân chia phân số",
        "Tìm hai số biết tổng-hiệu",
        "Tìm hai số biết tổng-tỉ/hiệu-tỉ",
        "Góc và đường thẳng",
        "Hình bình hành, hình thoi",
        "Biểu đồ cột và trung bình cộng"
      ],
      "tieng-viet": [
        "Từ đơn/từ phức/từ ghép/từ láy",
        "Danh từ, động từ, tính từ",
        "Trạng ngữ",
        "Câu kể và các kiểu câu",
        "Chủ ngữ - vị ngữ",
        "Dấu câu",
        "Biện pháp tu từ",
        "Đọc hiểu truyện/thơ/thông tin",
        "Viết văn kể chuyện",
        "Viết văn tả đồ vật/cây cối/con vật"
      ],
      "tieng-anh": [
        "Daily routines & Time",
        "School subjects & Activities",
        "Family & Jobs",
        "Weather & Clothes",
        "Animals & Nature",
        "Food & Shopping",
        "Places & Directions",
        "Transport",
        "Health & Sports",
        "Comparisons (So sánh)"
      ]
    },
    "5": {
      "toan": [
        "Phân số và hỗn số",
        "Số thập phân",
        "Cộng trừ nhân chia số thập phân",
        "Tỉ số phần trăm",
        "Diện tích tam giác, hình thang",
        "Chu vi, diện tích hình tròn",
        "Diện tích xung quanh/toàn phần hình hộp",
        "Thể tích hình hộp chữ nhật, lập phương",
        "Số đo thời gian và phép tính",
        "Toán chuyển động đều"
      ],
      "tieng-viet": [
        "Từ đồng nghĩa/trái nghĩa/đồng âm",
        "Đại từ, quan hệ từ",
        "Câu đơn và câu ghép",
        "Liên kết câu",
        "Dấu câu",
        "Đọc hiểu truyện/thơ/thông tin",
        "Tả cảnh",
        "Tả người",
        "Kể chuyện",
        "Nêu ý kiến (nghị luận đơn giản)"
      ],
      "tieng-anh": [
        "About me & Friends",
        "Home & School",
        "Jobs & Future",
        "Free time & Hobbies",
        "Health & Advice",
        "Weather & Seasons",
        "Transport & Directions",
        "Festivals & Holidays",
        "Comparisons (So sánh)",
        "Past activities (Quá khứ đơn giản)"
      ]
    }
  }
};

const SUBJECTS = APP_DATA.meta.subjects;
const GRADE_NAMES = {1:'Lớp 1',2:'Lớp 2',3:'Lớp 3',4:'Lớp 4',5:'Lớp 5'};
const CURRICULUM = APP_DATA.curriculum;
const TOPICS = APP_DATA.topics;
