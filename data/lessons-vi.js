/* Kho bài học Tiếng Việt tiểu học - kiến thức, ví dụ, lỗi thường gặp, mẹo nhớ. */
const VI_LESSON_DATA = {
  lessons: {
    'am-van': {
      title: 'Bảng chữ cái, dấu thanh và cấu tạo tiếng',
      goal: 'Bé đọc đúng chữ cái, đặt dấu thanh và tách được tiếng thành âm đầu – vần – thanh.',
      rules: [
        'Bảng chữ cái có 29 chữ: a, ă, â, b, c, d, đ, e, ê, g, h, i, k, l, m, n, o, ô, ơ, p, q, r, s, t, u, ư, v, x, y.',
        'Tiếng thường gồm: âm đầu + vần + thanh. Ví dụ "bàn": b + an + huyền.',
        'Dấu thanh đặt trên âm chính của vần: cá, cà, cả, cã, cạ.'
      ],
      example: { q: 'Tách tiếng "bàn" thành âm đầu, vần, thanh.', steps: ['Âm đầu là b.', 'Vần là an.', 'Thanh là thanh huyền.'], answer: 'b + an + huyền' },
      mistake: 'Bé hay đặt dấu thanh lệch chỗ, ví dụ viết "hoàng" thành "hòang" hay "thủy" thành "thũy". Với vần có 2–3 chữ, dấu thanh đặt trên nguyên âm chính (âm giữa khi vần có âm cuối).',
      tip: 'Hát bảng chữ cái mỗi ngày. Viết tiếng ra giấy rồi dùng bút màu tô âm đầu, vần, thanh.'
    },
    'chinh-ta': {
      title: 'Chính tả: phân biệt c/k, g/gh, s/x, ch/tr',
      goal: 'Bé viết đúng các cặp âm dễ lẫn.',
      rules: [
        'c đi với a, o, ô, ơ, u, ư; k đi với i, e, ê: cái ca, cái kéo.',
        'g đi với a, o, ô, ơ, u, ư; gh đi với i, e, ê: con gà, ghế gỗ.',
        'ng đi với a, o, ô, ơ, u, ư; ngh đi với i, e, ê: ngôi nhà, nghỉ hè.'
      ],
      example: { q: 'Điền c hay k: ...on mèo, ...im chỉ', steps: ['"on" bắt đầu bằng o nên dùng c: con mèo.', '"im" bắt đầu bằng i nên dùng k: kim chỉ.'], answer: 'con mèo, kim chỉ' },
      mistake: 'Bé hay viết "kiến" thành "cíến" hoặc "nghỉ" thành "ngỉ". Nhớ: i, e, ê luôn đi với k/gh/ngh.',
      tip: 'Học theo nhóm: "k – gh – ngh" là ba bạn thân chỉ đứng trước i, e, ê.'
    },
    'doc-hieu': {
      title: 'Đọc hiểu đoạn văn, bài thơ, câu chuyện',
      goal: 'Bé tìm được thông tin và trả lời đúng ý câu hỏi.',
      rules: [
        'Đọc lần 1 để hiểu nội dung, lần 2 để tìm từ khóa của câu hỏi.',
        'Câu hỏi "Ai? Cái gì? Ở đâu? Khi nào? Vì sao? Như thế nào?" chỉ ra chỗ cần tìm.',
        'Trả lời bằng câu ngắn, đúng ý, không chép cả đoạn.'
      ],
      example: { q: 'Đoạn: "Sáng nào Lan cũng tưới cây và cho gà ăn." Hỏi: Lan làm gì mỗi sáng?', steps: ['Từ khóa: "mỗi sáng", "làm gì".', 'Tìm trong câu: "tưới cây và cho gà ăn".'], answer: 'Lan tưới cây và cho gà ăn.' },
      mistake: 'Bé hay chép lại cả đoạn hoặc trả lời lan man không đúng câu hỏi.',
      tip: 'Dùng bút chì gạch chân từ khóa trong câu hỏi rồi mới tìm trong bài.'
    },
    'cau-chu-de': {
      title: 'Câu chủ đề và ý chính của đoạn văn',
      goal: 'Bé tìm được câu nêu ý chính của đoạn.',
      rules: [
        'Câu chủ đề thường đứng đầu hoặc cuối đoạn.',
        'Câu chủ đề khái quát nội dung, các câu sau giải thích, làm rõ.',
        'Muốn kiểm tra, hãy hỏi: "Cả đoạn đang nói về điều gì?"'
      ],
      example: { q: 'Đoạn: "Con trâu là người bạn thân của nhà nông. Trâu giúp cày ruộng, kéo xe. Trâu còn cho thịt, sữa."', steps: ['Các câu sau đều nói về việc trâu giúp nông dân.', 'Câu đầu khái quát nhất.'], answer: 'Câu chủ đề: "Con trâu là người bạn thân của nhà nông."' },
      mistake: 'Bé hay chọn câu nêu chi tiết thay vì câu khái quát.',
      tip: 'Đọc câu đầu và câu cuối trước, vì đó là hai vị trí hay đặt câu chủ đề.'
    },
    'tu-chi-su-vat': {
      title: 'Từ chỉ sự vật',
      goal: 'Bé nhận ra từ chỉ người, đồ vật, con vật, cây cối.',
      rules: [
        'Từ chỉ sự vật trả lời câu hỏi "Ai? Cái gì? Con gì?".',
        'Gồm từ chỉ người (mẹ, thầy giáo), đồ vật (bàn, sách), con vật (mèo, gà), cây cối (cây bàng, hoa).',
        'Không phải từ chỉ hoạt động (chạy) hay đặc điểm (xinh).'
      ],
      example: { q: 'Tìm từ chỉ sự vật: bàn ghế, chạy nhảy, mẹ, xinh đẹp.', steps: ['bàn ghế: đồ vật.', 'mẹ: người.', 'chạy nhảy là hoạt động, xinh đẹp là đặc điểm.'], answer: 'bàn ghế, mẹ' },
      mistake: 'Bé hay chọn "chạy nhảy" vì đó là từ quen thuộc, nhưng đó là hoạt động.',
      tip: 'Thử hỏi "Cái gì? Ai?" trước từ đó: "Cái bàn" đúng, "Cái chạy" sai.'
    },
    'tu-chi-hoat-dong': {
      title: 'Từ chỉ hoạt động, trạng thái',
      goal: 'Bé tìm được từ nói về việc làm của người, vật.',
      rules: [
        'Từ chỉ hoạt động trả lời câu hỏi "Làm gì?".',
        'Ví dụ: chạy, nhảy, đọc, viết, tưới cây, cho ăn.',
        'Từ chỉ trạng thái: buồn, vui, ngủ, thức.'
      ],
      example: { q: 'Tìm từ chỉ hoạt động: "Các bạn nhỏ đang chạy nhảy trên sân trường."', steps: ['Hỏi: các bạn nhỏ đang làm gì?', 'Trả lời: chạy nhảy.'], answer: 'chạy nhảy' },
      mistake: 'Bé hay nhầm "sân trường" (sự vật) với hoạt động.',
      tip: 'Đặt câu hỏi "Làm gì?" cho từng từ, từ nào trả lời được là từ hoạt động.'
    },
    'tu-chi-dac-diem': {
      title: 'Từ chỉ đặc điểm, tính chất',
      goal: 'Bé dùng từ miêu tả hình dáng, màu sắc, tính nết.',
      rules: [
        'Từ chỉ đặc điểm trả lời câu hỏi "Như thế nào?".',
        'Ví dụ: cao, thấp, xinh, chăm chỉ, đỏ, mềm mại.',
        'Có thể ghép với "rất", "lắm" để tăng mức độ.'
      ],
      example: { q: 'Tìm 3 từ chỉ đặc điểm của một người bạn.', steps: ['Nghĩ về tính nết: chăm chỉ, hiền lành.', 'Nghĩ về hình dáng: cao.'], answer: 'chăm chỉ, hiền lành, cao' },
      mistake: 'Bé hay lẫn "chạy" (hoạt động) với "nhanh" (đặc điểm).',
      tip: 'Trò chơi "tả bạn": mỗi bạn nói 1 từ đặc điểm về bạn bên cạnh.'
    },
    'tu-don-phuc': {
      title: 'Từ đơn và từ phức',
      goal: 'Bé phân biệt từ một tiếng và từ nhiều tiếng.',
      rules: [
        'Từ đơn chỉ có một tiếng: học, đẹp, bàn.',
        'Từ phức có hai tiếng trở lên: học tập, xinh đẹp, bàn ghế.',
        'Từ phức gồm từ ghép (các tiếng có nghĩa) và từ láy (láy âm đầu/vần).'
      ],
      example: { q: 'Xếp các từ: học, học tập, đẹp, xinh đẹp vào hai nhóm.', steps: ['Từ một tiếng: học, đẹp.', 'Từ hai tiếng: học tập, xinh đẹp.'], answer: 'Từ đơn: học, đẹp. Từ phức: học tập, xinh đẹp.' },
      mistake: 'Bé hay đếm chữ cái thay vì đếm tiếng. Một tiếng đọc lên là một âm tiết.',
      tip: 'Vỗ tay theo từng tiếng: "học" 1 tiếng, "học tập" 2 tiếng.'
    },
    'cau-ai-la-gi': {
      title: 'Câu kể "Ai là gì?"',
      goal: 'Bé đặt câu giới thiệu, nhận xét về người, vật.',
      rules: [
        'Cấu trúc: Ai (cái gì, con gì) + là + gì (ai).',
        'Dùng để giới thiệu nghề nghiệp, quan hệ, đặc điểm nhận dạng.',
        'Ví dụ: Mẹ em là bác sĩ. Bố em là công nhân.'
      ],
      example: { q: 'Đặt câu giới thiệu về mẹ em theo mẫu "Ai là gì?".', steps: ['Chọn người: mẹ em.', 'Chọn nghề: giáo viên.', 'Ghép: Mẹ em là giáo viên.'], answer: 'Mẹ em là giáo viên.' },
      mistake: 'Bé hay thêm thừa "là" ở cuối câu (vd "Mẹ em là giáo viên là") hoặc quên "là" ("Mẹ em giáo viên").',
      tip: 'Thử bỏ chữ "là": nếu câu vô nghĩa thì câu đó thuộc kiểu "Ai là gì?".'
    },
    'cau-ai-lam-gi': {
      title: 'Câu kể "Ai làm gì?"',
      goal: 'Bé kể lại hoạt động của người, con vật.',
      rules: [
        'Cấu trúc: Ai (con gì) + làm gì.',
        'Vị ngữ thường là động từ chỉ hoạt động.',
        'Ví dụ: Bạn Lan đang nhảy dây. Đàn gà đang mổ thóc.'
      ],
      example: { q: 'Đặt câu tả hoạt động của một bạn trong giờ ra chơi.', steps: ['Chọn bạn: bạn Nam.', 'Chọn hoạt động: đá cầu.', 'Ghép: Bạn Nam đang đá cầu.'], answer: 'Bạn Nam đang đá cầu trên sân.' },
      mistake: 'Bé hay thêm "rất" trước động từ chỉ việc làm (vd "bạn Nam rất đá cầu"). "Rất" thường đi với tính từ hoặc từ chỉ trạng thái (rất vui, rất thích).',
      tip: 'Hỏi "Ai? Làm gì?" rồi trả lời thành hai phần, ghép lại thành câu.'
    },
    'cau-ai-the-nao': {
      title: 'Câu kể "Ai thế nào?"',
      goal: 'Bé miêu tả đặc điểm, trạng thái của người, vật.',
      rules: [
        'Cấu trúc: Ai (cái gì) + thế nào.',
        'Vị ngữ thường là tính từ hoặc cụm từ chỉ đặc điểm.',
        'Ví dụ: Con mèo nhà em rất ngoan. Bầu trời hôm nay trong xanh.'
      ],
      example: { q: 'Đặt câu tả một con vật em yêu thích.', steps: ['Chọn con vật: con chó.', 'Chọn đặc điểm: thông minh.', 'Ghép: Chú chó của em rất thông minh.'], answer: 'Chú chó của em rất thông minh.' },
      mistake: 'Bé hay nhầm với "Ai làm gì?" khi đặt câu có cả hoạt động.',
      tip: 'Nếu sau chủ ngữ là từ chỉ đặc điểm (ngoan, đẹp) thì là "Ai thế nào?"; nếu là việc làm thì "Ai làm gì?".'
    },
    'cau-khien-cam': {
      title: 'Câu khiến và câu cảm',
      goal: 'Bé biết yêu cầu, đề nghị và bộc lộ cảm xúc.',
      rules: [
        'Câu khiến dùng để yêu cầu, đề nghị: hãy, đừng, nhé, với, giúp.',
        'Câu cảm bộc lộ cảm xúc: ôi, quá, lắm, thật, biết bao.',
        'Câu khiến thường kết thúc bằng dấu chấm hoặc dấu chấm than; câu cảm dùng dấu chấm than.'
      ],
      example: { q: 'Đặt câu khiến nhờ bạn đóng giúp cửa sổ.', steps: ['Dùng từ "nhờ/giúp".', 'Nêu việc cần làm: đóng cửa sổ.', 'Thêm "nhé/với" cho lịch sự.'], answer: 'Bạn đóng giúp mình cửa sổ với!' },
      mistake: 'Bé hay quên dấu chấm than ở câu cảm, hoặc dùng "hãy" trong câu cảm.',
      tip: 'Câu khiến = "nhờ vả", câu cảm = "ồ, à". Nghe giọng đọc là nhận ra.'
    },
    'chu-vi-ngu': {
      title: 'Chủ ngữ và vị ngữ',
      goal: 'Bé xác định được bộ phận chính của câu.',
      rules: [
        'Chủ ngữ trả lời "Ai? Cái gì? Con gì?".',
        'Vị ngữ trả lời "Làm gì? Thế nào? Là gì?".',
        'Câu thường có một chủ ngữ và một vị ngữ; có thể có trạng ngữ.'
      ],
      example: { q: 'Xác định chủ ngữ, vị ngữ: "Những bông hoa hồng đang nở rộ trong vườn."', steps: ['Ai/cái gì đang nở? Những bông hoa hồng → chủ ngữ.', 'Nở rộ trong vườn → vị ngữ.'], answer: 'Chủ ngữ: Những bông hoa hồng. Vị ngữ: đang nở rộ trong vườn.' },
      mistake: 'Bé hay gộp cả cụm "trong vườn" vào chủ ngữ hoặc bỏ sót từ "những".',
      tip: 'Đặt câu hỏi "Ai? / Cái gì?" để tìm chủ ngữ, phần còn lại là vị ngữ.'
    },
    'cau-ghep': {
      title: 'Câu ghép và cách nối các vế',
      goal: 'Bé nhận biết câu ghép và các từ nối.',
      rules: [
        'Câu ghép có hai vế trở lên, mỗi vế có chủ ngữ – vị ngữ.',
        'Các vế nối bằng quan hệ từ: và, nhưng, vì...nên, tuy...nhưng, nếu...thì.',
        'Có thể nối trực tiếp bằng dấu phẩy, dấu chấm phẩy.'
      ],
      example: { q: 'Xác định các vế: "Trời mưa to nhưng các bạn vẫn đi học đúng giờ."', steps: ['Vế 1: Trời / mưa to.', 'Vế 2: các bạn / vẫn đi học đúng giờ.', 'Nối bằng "nhưng".'], answer: 'Hai vế nối bằng quan hệ từ "nhưng".' },
      mistake: 'Bé hay coi cả câu là một vế vì không tìm đủ chủ ngữ – vị ngữ.',
      tip: 'Tách câu ở chỗ có quan hệ từ rồi kiểm tra mỗi bên có đủ "Ai – làm gì" chưa.'
    },
    'trang-ngu': {
      title: 'Trạng ngữ',
      goal: 'Bé tìm được trạng ngữ chỉ thời gian, nơi chốn, nguyên nhân, mục đích.',
      rules: [
        'Trạng ngữ bổ sung thông tin cho câu, thường đứng đầu câu.',
        'Trả lời: Khi nào? Ở đâu? Vì sao? Để làm gì? Bằng gì?',
        'Trạng ngữ ngăn cách với phần còn lại bằng dấu phẩy.'
      ],
      example: { q: 'Tìm trạng ngữ: "Vào buổi sáng, chim hót líu lo trên cành cây."', steps: ['Hỏi: khi nào chim hót?', 'Trả lời: vào buổi sáng.'], answer: 'Trạng ngữ: "Vào buổi sáng" (chỉ thời gian).' },
      mistake: 'Bé hay chọn "trên cành cây" là trạng ngữ vì thấy đó là từ chỉ nơi chốn. Nhưng trong câu này, "trên cành cây" trả lời câu hỏi "chim hót ở đâu?" nên là bộ phận của vị ngữ. Trạng ngữ phải xác định được theo câu hỏi "Khi nào? Ở đâu? Vì sao? Để làm gì?" cho toàn câu và thường đứng trước dấu phẩy.',
      tip: 'Trạng ngữ thường đứng trước dấu phẩy đầu câu. Nhìn dấu phẩy để tìm.'
    },
    'lien-ket-cau': {
      title: 'Liên kết câu bằng từ nối',
      goal: 'Bé dùng đúng quan hệ từ để câu văn mạch lạc.',
      rules: [
        'Từ nối thể hiện quan hệ: và (thêm), nhưng (tương phản), vì...nên (nguyên nhân – kết quả).',
        'Không dùng hai từ nối cùng nghĩa trong một câu.',
        'Đại từ thay thế (nó, họ, đó) cũng giúp liên kết câu.'
      ],
      example: { q: 'Điền từ nối: "Nam bị ốm ... Nam vẫn đi học."', steps: ['Hai ý tương phản.', 'Dùng "nhưng".'], answer: 'Nam bị ốm nhưng Nam vẫn đi học.' },
      mistake: 'Bé hay viết "nhưng...nhưng" hoặc "vì...nên...nhưng" làm câu rối.',
      tip: 'Đọc to câu lên: chỗ nào nghe "gãy" thì cần từ nối, chỗ nào thừa thì bỏ.'
    },
    'viet-hoa': {
      title: 'Quy tắc viết hoa',
      goal: 'Bé viết hoa đúng đầu câu và tên riêng.',
      rules: [
        'Viết hoa chữ đầu câu, sau dấu chấm, dấu chấm hỏi, dấu chấm than.',
        'Viết hoa tên người, tên địa lí: Nguyễn Minh An, Hà Nội.',
        'Viết hoa tên cơ quan, trường học: Trường Tiểu học Trần Phú.'
      ],
      example: { q: 'Viết lại: "bạn lan học ở trường tiểu học trần phú."', steps: ['Đầu câu: Bạn.', 'Tên riêng: Lan, Trần Phú.', 'Tên trường: Trường Tiểu học Trần Phú.'], answer: 'Bạn Lan học ở Trường Tiểu học Trần Phú.' },
      mistake: 'Bé hay viết hoa cả từ chỉ loại ("Trường", "Tiểu học") nhưng quên tên riêng, hoặc ngược lại.',
      tip: 'Đọc câu, chỗ nào là "tên riêng" thì viết hoa chữ đầu của tên đó.'
    },
    'dau-cau': {
      title: 'Dấu chấm, dấu chấm hỏi, dấu chấm than',
      goal: 'Bé chọn đúng dấu câu theo mục đích nói.',
      rules: [
        'Dấu chấm (.) kết thúc câu kể.',
        'Dấu chấm hỏi (?) kết thúc câu hỏi.',
        'Dấu chấm than (!) kết thúc câu cảm, câu khiến.'
      ],
      example: { q: 'Điền dấu: "Ôi, bông hoa này đẹp quá ..."', steps: ['Câu bộc lộ cảm xúc "ôi", "quá".', 'Dùng dấu chấm than.'], answer: 'Ôi, bông hoa này đẹp quá!' },
      mistake: 'Bé hay dùng dấu chấm cho câu hỏi hoặc quên dấu ở cuối câu.',
      tip: 'Hỏi "Câu này kể, hỏi hay cảm?" rồi chọn dấu tương ứng.'
    },
    'so-sanh': {
      title: 'Biện pháp so sánh',
      goal: 'Bé tìm và đặt câu có hình ảnh so sánh.',
      rules: [
        'So sánh dùng từ: như, giống như, tựa, là, hơn.',
        'So sánh giúp hình ảnh sinh động, dễ hiểu.',
        'Cấu trúc: A + từ so sánh + B.'
      ],
      example: { q: 'Tìm hình ảnh so sánh: "Những đám mây trắng bồng bềnh như những con cừu."', steps: ['Từ so sánh: "như".', 'A: đám mây trắng; B: con cừu.'], answer: 'Đám mây trắng bồng bềnh như những con cừu.' },
      mistake: 'Bé hay chỉ chép lại cả câu mà không chỉ ra hai sự vật được so sánh.',
      tip: 'Khoanh từ "như/giống" rồi gạch chân hai bên: bên trái là A, bên phải là B.'
    },
    'nhan-hoa': {
      title: 'Biện pháp nhân hóa',
      goal: 'Bé nhận ra sự vật được gọi hoặc tả như con người.',
      rules: [
        'Nhân hóa là gọi vật bằng từ chỉ người (ông, bà, anh, chị).',
        'Hoặc tả vật bằng hoạt động, tính cách của người (mỉm cười, thức dậy).',
        'Nhân hóa làm câu văn gần gũi, sinh động.'
      ],
      example: { q: 'Tìm sự vật được nhân hóa: "Ông mặt trời thức dậy, mỉm cười rạng rỡ."', steps: ['Gọi "ông" → từ chỉ người.', '"Thức dậy", "mỉm cười" là hoạt động của người.'], answer: 'Ông mặt trời được nhân hóa.' },
      mistake: 'Bé hay nhầm so sánh với nhân hóa. Nhân hóa không cần từ "như".',
      tip: 'Nếu sự vật "biết cười, biết nói, biết đi" thì đó là nhân hóa.'
    },
    'dong-nghia-trai-nghia': {
      title: 'Từ đồng nghĩa, trái nghĩa, đồng âm',
      goal: 'Bé phân biệt ba nhóm từ dễ nhầm.',
      rules: [
        'Đồng nghĩa: nghĩa giống nhau (siêng năng – chăm chỉ).',
        'Trái nghĩa: nghĩa ngược nhau (cao – thấp).',
        'Đồng âm: viết/đọc giống nhau nhưng nghĩa khác (đường đi – đường ăn).'
      ],
      example: { q: 'Tìm từ trái nghĩa: cao, nhanh, vui vẻ.', steps: ['cao ↔ thấp.', 'nhanh ↔ chậm.', 'vui vẻ ↔ buồn bã.'], answer: 'cao – thấp; nhanh – chậm; vui vẻ – buồn bã' },
      mistake: 'Bé hay nhầm đồng âm với đồng nghĩa vì hai từ giống nhau về âm.',
      tip: 'Đồng nghĩa "cùng nghĩa", trái nghĩa "ngược nghĩa", đồng âm "cùng âm khác nghĩa".'
    },
    'dai-tu': {
      title: 'Đại từ xưng hô',
      goal: 'Bé dùng đúng từ xưng hô theo vai giao tiếp.',
      rules: [
        'Đại từ xưng hô: tôi, bạn, em, anh, chị, ông, bà, chúng em...',
        'Chọn từ theo vai: nói với thầy cô dùng "em – thầy/cô".',
        'Đại từ thay thế danh từ để tránh lặp từ.'
      ],
      example: { q: 'Tìm đại từ xưng hô: "Cô giáo hỏi: Em đã làm bài chưa?"', steps: ['"Cô" chỉ người nói.', '"Em" chỉ người nghe.'], answer: 'Đại từ: "Cô", "Em".' },
      mistake: 'Bé hay dùng "nó" khi nói với người lớn, thiếu lễ phép.',
      tip: 'Trước khi nói, xác định "mình là ai, nói với ai" để chọn từ xưng hô.'
    },
    'tu-ngu-gia-dinh': {
      title: 'Từ ngữ về gia đình',
      goal: 'Bé gọi đúng tên các thành viên và nói về tình cảm gia đình.',
      rules: [
        'Từ chỉ người thân: ông, bà, bố, mẹ, anh, chị, em, cô, dì, chú, bác.',
        'Có thể dùng từ ghép: ông nội, bà ngoại, anh trai, em gái.',
        'Câu mẫu: Gia đình em có bốn người.'
      ],
      example: { q: 'Kể 5 từ chỉ người thân trong gia đình.', steps: ['Nghĩ về các thế hệ.', 'Kể: ông, bà, bố, mẹ, em.'], answer: 'ông, bà, bố, mẹ, em' },
      mistake: 'Bé hay nhầm "bác" với "chú" — bác là anh/chị của bố mẹ, chú là em trai của bố.',
      tip: 'Vẽ sơ đồ gia đình và ghi tên từng người, vừa học từ vừa nhớ.'
    },
    'tu-ngu-truong-hoc': {
      title: 'Từ ngữ về trường học',
      goal: 'Bé gọi đúng đồ dùng học tập và hoạt động ở trường.',
      rules: [
        'Đồ dùng: bút, thước, sách, vở, cặp, tẩy, bảng, phấn.',
        'Hoạt động: học bài, đọc sách, viết bài, chào cờ, ra chơi.',
        'Người: thầy giáo, cô giáo, học sinh, bảo vệ.'
      ],
      example: { q: 'Kể 5 từ chỉ đồ dùng học tập.', steps: ['Nhìn vào cặp sách.', 'Kể: bút, thước, sách, vở, tẩy.'], answer: 'bút, thước, sách, vở, tẩy' },
      mistake: 'Bé hay viết "cặp sách" thành "cặp xách".',
      tip: 'Mỗi tối soạn cặp, gọi tên từng món đồ bằng tiếng Việt.'
    },
    'tu-ngu-thien-nhien': {
      title: 'Từ ngữ về thiên nhiên',
      goal: 'Bé gọi tên và miêu tả cảnh vật tự nhiên.',
      rules: [
        'Sự vật: mặt trời, mặt trăng, mây, mưa, gió, sông, núi, cây, hoa.',
        'Màu sắc, âm thanh: xanh, đỏ, rì rào, líu lo.',
        'Có thể dùng nhân hóa, so sánh để tả đẹp hơn.'
      ],
      example: { q: 'Kể 5 từ chỉ sự vật trong thiên nhiên.', steps: ['Nghĩ về bầu trời, mặt đất.', 'Kể: mặt trời, mây, mưa, núi, sông.'], answer: 'mặt trời, mây, mưa, núi, sông' },
      mistake: 'Bé hay lẫn "cây" (thiên nhiên) với "bàn" (đồ vật).',
      tip: 'Ra ngoài quan sát 5 phút, gọi tên mọi thứ nhìn thấy.'
    },
    'tu-ngu-que-huong': {
      title: 'Từ ngữ về quê hương, đất nước',
      goal: 'Bé nói và viết được về quê hương.',
      rules: [
        'Từ ngữ: quê hương, Tổ quốc, làng xóm, ruộng đồng, dòng sông, bờ tre.',
        'Tình cảm: yêu quê, tự hào, gắn bó, nhớ thương.',
        'Câu mẫu: Quê em có cánh đồng lúa xanh mướt.'
      ],
      example: { q: 'Kể 3 từ ngữ nói về quê hương.', steps: ['Nghĩ về nơi mình sống.', 'Kể: quê hương, làng xóm, ruộng đồng.'], answer: 'quê hương, làng xóm, ruộng đồng' },
      mistake: 'Bé hay viết "quê hương" thành "quê hường".',
      tip: 'Hỏi ông bà về quê, ghi lại 3 từ mới nghe được.'
    },
    'tu-ngu-nghe-nghiep': {
      title: 'Từ ngữ về nghề nghiệp',
      goal: 'Bé gọi tên nghề và công việc của nghề đó.',
      rules: [
        'Nghề: bác sĩ, giáo viên, công nhân, nông dân, kĩ sư, bộ đội.',
        'Mỗi nghề gắn với việc làm: bác sĩ chữa bệnh, giáo viên dạy học.',
        'Câu mẫu: Bố em là kĩ sư xây dựng.'
      ],
      example: { q: 'Kể 3 nghề và công việc của mỗi nghề.', steps: ['Chọn nghề quen thuộc.', 'Nêu việc làm chính.'], answer: 'bác sĩ – chữa bệnh; giáo viên – dạy học; công nhân – làm sản phẩm' },
      mistake: 'Bé hay viết "bác sỹ" không thống nhất; trong bài nên dùng "bác sĩ".',
      tip: 'Chơi "đoán nghề": mô tả việc làm, người kia đoán tên nghề.'
    },
    'tu-ngu-cam-xuc': {
      title: 'Từ ngữ về cảm xúc',
      goal: 'Bé gọi tên cảm xúc và dùng đúng trong câu.',
      rules: [
        'Cảm xúc tích cực: vui, hạnh phúc, tự hào, thích thú.',
        'Cảm xúc tiêu cực: buồn, lo lắng, sợ hãi, tức giận.',
        'Câu mẫu: Em rất vui khi được điểm tốt.'
      ],
      example: { q: 'Kể 4 từ chỉ cảm xúc.', steps: ['Nghĩ về lúc vui, lúc buồn.', 'Kể: vui, buồn, lo lắng, tự hào.'], answer: 'vui, buồn, lo lắng, tự hào' },
      mistake: 'Bé hay dùng "vui vẻ" cho mọi trường hợp, thiếu từ chính xác.',
      tip: 'Mỗi tối kể 1 cảm xúc trong ngày và 1 từ mới thay thế "vui/buồn".'
    },
    'tu-ngu-cong-dong': {
      title: 'Từ ngữ về cộng đồng',
      goal: 'Bé nói về hoạt động chung của tập thể.',
      rules: [
        'Từ ngữ: đoàn kết, giúp đỡ, tình nguyện, quyên góp, chung sức.',
        'Hoạt động cộng đồng: dọn vệ sinh, trồng cây, ủng hộ bạn khó khăn.',
        'Câu mẫu: Cả lớp chung tay quyên góp sách cho các bạn vùng lũ.'
      ],
      example: { q: 'Kể 3 từ ngữ về hoạt động cộng đồng.', steps: ['Nghĩ về việc làm chung.', 'Kể: đoàn kết, giúp đỡ, quyên góp.'], answer: 'đoàn kết, giúp đỡ, quyên góp' },
      mistake: 'Bé hay viết "xung phong" thành "sung phong".',
      tip: 'Kể lại một việc tốt em đã làm cùng tập thể.'
    },
    'tu-ngu-le-hoi': {
      title: 'Từ ngữ về lễ hội',
      goal: 'Bé kể tên lễ hội và hoạt động trong lễ hội.',
      rules: [
        'Lễ hội: Tết Nguyên đán, Tết Trung thu, hội chọi trâu, hội đua thuyền.',
        'Hoạt động: rước đèn, múa lân, gói bánh chưng, thả đèn hoa đăng.',
        'Câu mẫu: Vào Tết Trung thu, em được rước đèn ông sao.'
      ],
      example: { q: 'Kể tên 2 lễ hội và 1 hoạt động trong lễ hội đó.', steps: ['Chọn lễ hội em biết.', 'Nêu hoạt động đặc trưng.'], answer: 'Tết Trung thu – rước đèn; hội chọi trâu – xem chọi trâu' },
      mistake: 'Bé hay viết "lễ hội" thành "lể hội".',
      tip: 'Xem ảnh lễ hội và kể lại bằng 3 câu có từ vừa học.'
    },
    'tu-ngu-dao-duc': {
      title: 'Từ ngữ về phẩm chất tốt đẹp',
      goal: 'Bé dùng từ chỉ đức tính và đặt câu.',
      rules: [
        'Phẩm chất: trung thực, nhân hậu, dũng cảm, chăm chỉ, khiêm tốn.',
        'Câu mẫu: Bạn Lan rất trung thực khi nhặt được của rơi.'
      ],
      example: { q: 'Đặt câu với từ "trung thực".', steps: ['Chọn tình huống: nhặt được bút.', 'Nêu hành động: trả lại bạn.'], answer: 'Bạn Nam rất trung thực, nhặt được bút đã trả lại bạn.' },
      mistake: 'Bé hay dùng "trung thực" để khen việc học giỏi, không đúng nghĩa.',
      tip: 'Mỗi phẩm chất gắn với một câu chuyện em nhớ.'
    },
    'tu-ngu-hoa-binh': {
      title: 'Từ ngữ về hòa bình, hữu nghị',
      goal: 'Bé nói về hòa bình và tình bạn giữa các dân tộc.',
      rules: [
        'Từ ngữ: hòa bình, hữu nghị, đoàn kết, hợp tác, tự do.',
        'Câu mẫu: Thiếu nhi thế giới mong muốn sống trong hòa bình.'
      ],
      example: { q: 'Nêu 2 từ ngữ nói về hòa bình.', steps: ['Nghĩ đến không chiến tranh.', 'Kể: hòa bình, hữu nghị.'], answer: 'hòa bình, hữu nghị' },
      mistake: 'Bé hay viết nhầm "hòa bình" thành "hòa binh" (thiếu dấu huyền ở "bình"). Nhớ: cả "hòa" và "bình" đều mang dấu huyền.',
      tip: 'Học từ qua bài hát "Trái đất này là của chúng mình".'
    },
    'tu-ngu-cong-dan': {
      title: 'Từ ngữ về công dân, trách nhiệm',
      goal: 'Bé hiểu và dùng từ về quyền, nghĩa vụ của công dân.',
      rules: [
        'Từ ngữ: công dân, trách nhiệm, quyền lợi, nghĩa vụ, bổn phận.',
        'Câu mẫu: Mỗi học sinh có trách nhiệm giữ gìn vệ sinh trường lớp.'
      ],
      example: { q: 'Đặt câu có từ "trách nhiệm".', steps: ['Chọn việc làm cụ thể.', 'Nêu ai có trách nhiệm làm gì.'], answer: 'Mỗi học sinh có trách nhiệm giữ gìn vệ sinh trường lớp.' },
      mistake: 'Bé hay dùng "trách nhiệm" như động từ ("em trách nhiệm..."), sai.',
      tip: 'Nhớ cụm "có trách nhiệm + làm gì".'
    },
    'viet-doan': {
      title: 'Viết đoạn văn miêu tả ngắn',
      goal: 'Bé viết 3–5 câu tả người, vật, cảnh theo trình tự.',
      rules: [
        'Mở đoạn: giới thiệu đối tượng.',
        'Thân đoạn: tả đặc điểm nổi bật (hình dáng, màu sắc, hoạt động).',
        'Kết đoạn: nêu tình cảm của em.'
      ],
      example: { q: 'Viết 3 câu tả con mèo nhà em.', steps: ['Câu 1: Nhà em có con mèo tam thể.', 'Câu 2: Bộ lông nó mềm mại, màu vàng trắng.', 'Câu 3: Em rất yêu chú mèo.'], answer: 'Nhà em có con mèo tam thể. Bộ lông nó mềm mại, màu vàng trắng. Em rất yêu chú mèo.' },
      mistake: 'Bé hay liệt kê rời rạc, không có câu mở và câu kết.',
      tip: 'Dùng khung 3 câu: "Có... – Nó... – Em...".'
    },
    'viet-ke': {
      title: 'Viết đoạn văn kể chuyện',
      goal: 'Bé kể lại sự việc theo thứ tự thời gian.',
      rules: [
        'Mở đoạn: giới thiệu việc, người liên quan.',
        'Thân đoạn: kể các việc theo thứ tự (đầu – giữa – cuối).',
        'Kết đoạn: cảm nghĩ hoặc bài học.'
      ],
      example: { q: 'Viết 3 câu kể việc tốt em đã làm.', steps: ['Câu 1: Chiều qua, em nhặt được chiếc ví.', 'Câu 2: Em mang đến phòng bảo vệ.', 'Câu 3: Em thấy rất vui.'], answer: 'Chiều qua, em nhặt được chiếc ví. Em mang đến phòng bảo vệ. Em thấy rất vui vì làm được việc tốt.' },
      mistake: 'Bé hay kể lộn thứ tự hoặc thiếu kết đoạn.',
      tip: 'Trả lời 3 câu hỏi: Chuyện gì? Diễn ra thế nào? Em nghĩ gì?'
    },
    'viet-y-kien': {
      title: 'Viết đoạn văn nêu ý kiến',
      goal: 'Bé nêu quan điểm và lý do rõ ràng.',
      rules: [
        'Câu 1: nêu ý kiến (em đồng ý/không đồng ý, em thích...).',
        'Câu 2–3: đưa lý do, ví dụ.',
        'Câu cuối: khẳng định lại.'
      ],
      example: { q: 'Viết 3 câu nêu ý kiến: em thích học online hay học ở trường?', steps: ['Nêu lựa chọn: Em thích học ở trường.', 'Lý do: được gặp bạn, hỏi cô ngay.', 'Kết: Vì vậy em thích đến lớp.'], answer: 'Em thích học ở trường hơn. Ở trường em được gặp bạn bè và hỏi cô ngay khi chưa hiểu. Vì vậy em luôn mong đến lớp.' },
      mistake: 'Bé hay nêu ý kiến mà không có lý do.',
      tip: 'Dùng từ nối: "vì", "bởi vì", "vì vậy" để câu chặt chẽ.'
    },
    'viet-tin-nhan': {
      title: 'Viết tin nhắn, lời nhắn',
      goal: 'Bé viết lời nhắn ngắn, đủ ý, lịch sự.',
      rules: [
        'Ghi rõ người nhận, nội dung, người gửi.',
        'Nội dung ngắn gọn: việc gì, khi nào, ở đâu.',
        'Dùng lời lịch sự: "mẹ ơi", "con xin phép", "cảm ơn".'
      ],
      example: { q: 'Viết lời nhắn cho mẹ khi con sang nhà bạn học bài.', steps: ['Mở: Mẹ ơi.', 'Nội dung: con sang nhà Lan học nhóm, 5 giờ về.', 'Ký: Con – Minh.'], answer: 'Mẹ ơi, con sang nhà Lan học nhóm, khoảng 5 giờ con về. Con: Minh.' },
      mistake: 'Bé hay viết tắt, thiếu thời gian về nhà.',
      tip: 'Kiểm tra 4 câu hỏi: Gửi ai? Việc gì? Khi nào? Ai gửi?'
    },
    'noi-gioi-thieu': {
      title: 'Nói lời giới thiệu bản thân',
      goal: 'Bé tự tin nói 3–4 câu về mình.',
      rules: [
        'Giới thiệu: tên, tuổi, lớp, trường.',
        'Thêm sở thích, ước mơ.',
        'Nói to, rõ, nhìn người nghe.'
      ],
      example: { q: 'Nói 3 câu giới thiệu bản thân.', steps: ['Tên và tuổi.', 'Lớp, trường.', 'Sở thích.'], answer: 'Em tên là Minh An, 8 tuổi. Em học lớp 2A, Trường Tiểu học Trần Phú. Em thích đọc sách và đá bóng.' },
      mistake: 'Bé hay nói quá nhanh hoặc lí nhí, người nghe không rõ.',
      tip: 'Tập trước gương 3 lần, mỗi lần chậm hơn một chút.'
    }
  },
  map: {
    'tv-alphabet': 'am-van',
    'tv-tone': 'am-van',
    'tv-syllable': 'am-van',
    'tv-rhyme': 'am-van',
    'tv-reading-short': 'doc-hieu',
    'tv-noun': 'tu-chi-su-vat',
    'tv-verb': 'tu-chi-hoat-dong',
    'tv-sentence-intro': 'cau-ai-la-gi',
    'tv-capitalization': 'viet-hoa',
    'tv-punctuation': 'dau-cau',
    'tv-spelling': 'chinh-ta',
    'tv-adjective': 'tu-chi-dac-diem',
    'tv-sentence-action': 'cau-ai-lam-gi',
    'tv-speaking': 'noi-gioi-thieu',
    'tv-vocab-family': 'tu-ngu-gia-dinh',
    'tv-vocab-school': 'tu-ngu-truong-hoc',
    'tv-sentence-desc': 'cau-ai-the-nao',
    'tv-vocab-nature': 'tu-ngu-thien-nhien',
    'tv-vocab-country': 'tu-ngu-que-huong',
    'tv-writing-short': 'viet-doan',
    'tv-spelling-rules': 'chinh-ta',
    'tv-reading-poem': 'doc-hieu',
    'tv-vocab-jobs': 'tu-ngu-nghe-nghiep',
    'tv-sentence-feeling': 'cau-khien-cam',
    'tv-compare': 'so-sanh',
    'tv-writing-desc': 'viet-doan',
    'tv-vocab-feelings': 'tu-ngu-cam-xuc',
    'tv-reading-info': 'doc-hieu',
    'tv-writing-message': 'viet-tin-nhan',
    'tv-reading-story': 'doc-hieu',
    'tv-personify': 'nhan-hoa',
    'tv-writing-narrative': 'viet-ke',
    'tv-vocab-community': 'tu-ngu-cong-dong',
    'tv-vocab-festival': 'tu-ngu-le-hoi',
    'tv-subject-predicate': 'chu-vi-ngu',
    'tv-word-types': 'tu-don-phuc',
    'tv-noun-adv': 'tu-chi-su-vat',
    'tv-verb-adv': 'tu-chi-hoat-dong',
    'tv-adj-adv': 'tu-chi-dac-diem',
    'tv-main-idea': 'cau-chu-de',
    'tv-adverbial': 'trang-ngu',
    'tv-sentence-types': 'cau-ai-la-gi',
    'tv-vocab-morals': 'tu-ngu-dao-duc',
    'tv-sentence-command': 'cau-khien-cam',
    'tv-cohesion': 'lien-ket-cau',
    'tv-writing-opinion': 'viet-y-kien',
    'tv-synonym': 'dong-nghia-trai-nghia',
    'tv-antonym': 'dong-nghia-trai-nghia',
    'tv-homonym': 'dong-nghia-trai-nghia',
    'tv-pronoun': 'dai-tu',
    'tv-sentence-compound': 'cau-ghep',
    'tv-compound-link': 'cau-ghep',
    'tv-writing-scene': 'viet-ke',
    'tv-vocab-peace': 'tu-ngu-hoa-binh',
    'tv-writing-person': 'viet-ke',
    'tv-conjunction': 'lien-ket-cau',
    'tv-vocab-civic': 'tu-ngu-cong-dan',
    'tv-reading-drama': 'doc-hieu'
  }
};
