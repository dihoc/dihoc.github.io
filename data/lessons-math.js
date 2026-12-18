/* Kho bài học Toán tiểu học - nội dung ngắn gọn, có ví dụ và mẹo nhớ.
   Mỗi bài: title, goal, rules[], example{q,steps[],answer}, mistake, tip.
   map: gắn từng tag kiến thức trong curriculum với một bài học. */
const MATH_LESSON_DATA = {
  lessons: {
    'dem-so-10': {
      title: 'Đếm, đọc và xếp thứ tự các số trong phạm vi 10',
      goal: 'Bé đếm thành thạo 0 đến 10, nhận ra số liền trước – liền sau và xếp đúng thứ tự.',
      rules: [
        'Dãy số từ bé đến lớn: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10.',
        'Số liền sau = số đó thêm 1. Số liền trước = số đó bớt 1.',
        'Trong dãy số, số đứng sau luôn lớn hơn số đứng trước.'
      ],
      example: { q: 'Điền số còn thiếu: 3, 4, ..., 6', steps: ['Đếm tiếp sau 4 là 5.', 'Thử lại: 3, 4, 5, 6 đúng thứ tự.'], answer: '5' },
      mistake: 'Bé hay viết ngược số (6 thành 9) hoặc đếm sót. Hãy chỉ tay vào từng số khi đếm.',
      tip: 'Mỗi ngày đếm to 3 lần: 0 đến 10 rồi 10 về 0. Đếm cả khi xếp dép, cất bút.'
    },
    'so-sanh-10': {
      title: 'So sánh các số trong phạm vi 10',
      goal: 'Bé dùng đúng dấu >, <, = khi so sánh hai số.',
      rules: [
        'Dấu > đọc là "lớn hơn", dấu < đọc là "bé hơn", dấu = đọc là "bằng".',
        'Đầu nhọn của dấu luôn quay về số bé hơn: 3 < 5, 7 > 2.',
        'Hai số giống nhau thì dùng dấu =.'
      ],
      example: { q: 'Điền dấu: 4 ... 6', steps: ['4 đứng trước 6 trong dãy số nên 4 bé hơn 6.', 'Đầu nhọn quay về 4: 4 < 6.'], answer: '4 < 6' },
      mistake: 'Bé hay quay dấu sai chiều. Mẹo: "miệng cá" luôn há về phía số lớn.',
      tip: 'Đọc thành câu: "Bốn bé hơn sáu" rồi mới viết dấu, sẽ ít nhầm hơn.'
    },
    'cau-tao-10': {
      title: 'Tách – gộp số trong phạm vi 10',
      goal: 'Bé biết một số gồm hai phần nào, từ đó cộng trừ nhanh hơn.',
      rules: [
        'Mỗi số từ 2 đến 10 đều tách được thành hai số bé hơn.',
        'Ví dụ: 7 = 3 + 4 = 5 + 2 = 6 + 1.',
        'Tách rồi gộp lại thì vẫn được số ban đầu.'
      ],
      example: { q: 'Điền số: 8 = 5 + ...', steps: ['Đếm từ 5 thêm mấy bước thì tới 8: 6, 7, 8 là 3 bước.', 'Vậy 8 = 5 + 3.'], answer: '3' },
      mistake: 'Bé hay đếm cả số 5 thành một bước. Hãy đếm phần còn thiếu, không đếm lại số đã có.',
      tip: 'Dùng 10 que tính: gạt 5 que sang trái, nhìn số que còn lại để thấy 8 = 5 + 3.'
    },
    'cong-tru-10': {
      title: 'Cộng, trừ trong phạm vi 10',
      goal: 'Bé cộng trừ nhẩm đúng và điền được số còn thiếu.',
      rules: [
        'Cộng là thêm vào, trừ là bớt ra.',
        'Đổi chỗ hai số khi cộng, kết quả không đổi: 2 + 6 = 6 + 2.',
        'Muốn tìm số còn thiếu trong phép cộng: lấy tổng trừ số đã biết.'
      ],
      example: { q: 'Tính: 9 - 4 = ?', steps: ['Đếm ngược từ 9 bớt 4 bước: 8, 7, 6, 5.', 'Vậy 9 - 4 = 5.'], answer: '5' },
      mistake: 'Bé hay trừ ngược (4 - 9) hoặc quên bớt đủ số bước. Số lớn luôn đứng trước khi trừ.',
      tip: 'Học thuộc các cặp số "bạn thân" tạo thành 10: 1+9, 2+8, 3+7, 4+6, 5+5.'
    },
    'toan-loi-van-10': {
      title: 'Giải toán có lời văn (phạm vi 10)',
      goal: 'Bé biết tìm số liệu, chọn phép tính và viết đáp số.',
      rules: [
        'Có chữ "thêm", "tất cả" thường làm phép cộng.',
        'Có chữ "bớt", "cho đi", "còn lại" thường làm phép trừ.',
        'Đáp số phải ghi kèm đơn vị (cái, quả, con...).'
      ],
      example: { q: 'Lan có 4 cái kẹo, mẹ cho thêm 3 cái. Hỏi Lan có tất cả mấy cái kẹo?', steps: ['Tóm tắt: có 4, thêm 3.', 'Làm phép cộng: 4 + 3 = 7.', 'Đáp số: 7 cái kẹo.'], answer: '4 + 3 = 7 (cái kẹo)' },
      mistake: 'Bé hay quên ghi đơn vị hoặc trả lời "7" mà không nói rõ 7 cái gì.',
      tip: 'Đọc đề 2 lần, gạch chân số và từ khóa "thêm / bớt" trước khi tính.'
    },
    'hinh-phang': {
      title: 'Nhận biết hình vuông, hình tròn, hình tam giác, hình chữ nhật',
      goal: 'Bé gọi đúng tên và nhận ra các hình cơ bản xung quanh.',
      rules: [
        'Hình vuông: 4 cạnh bằng nhau, 4 góc vuông.',
        'Hình chữ nhật: 4 góc vuông, hai cặp cạnh dài bằng nhau.',
        'Hình tam giác: 3 cạnh. Hình tròn: không có cạnh thẳng.'
      ],
      example: { q: 'Mặt đồng hồ treo tường có dạng hình gì?', steps: ['Mặt đồng hồ tròn, không có góc.', 'Đó là hình tròn.'], answer: 'Hình tròn' },
      mistake: 'Bé hay nhầm hình vuông với hình chữ nhật. Hãy đo hoặc ước lượng 4 cạnh.',
      tip: 'Tìm hình trong nhà: viên gạch (vuông), cửa sổ (chữ nhật), biển báo (tam giác), bánh xe (tròn).'
    },
    'do-dai-cm': {
      title: 'Đo độ dài với đơn vị xăng-ti-mét',
      goal: 'Bé đo và tính độ dài đoạn thẳng bằng cm.',
      rules: [
        'Đặt vạch 0 của thước trùng đầu đoạn thẳng.',
        'Đọc số ở đầu kia, thêm đơn vị cm.',
        'Muốn biết cả hai đoạn dài bao nhiêu thì cộng lại.'
      ],
      example: { q: 'Đoạn AB dài 5 cm, đoạn BC dài 4 cm. Cả hai đoạn dài bao nhiêu?', steps: ['5 + 4 = 9.', 'Đơn vị là cm.'], answer: '9 cm' },
      mistake: 'Bé hay đặt vạch 1 thay vì vạch 0, làm kết quả lệch 1 cm.',
      tip: 'Đo lại 2 lần. Khi cộng độ dài, luôn viết đơn vị sau kết quả.'
    },
    'so-20': {
      title: 'Các số đến 20: chục và đơn vị',
      goal: 'Bé đọc, viết và phân tích số có hai chữ số đến 20.',
      rules: [
        'Số 13 gồm 1 chục và 3 đơn vị, đọc là "mười ba".',
        'Chữ số bên trái chỉ số chục, chữ số bên phải chỉ số đơn vị.',
        '10, 20 là các số tròn chục.'
      ],
      example: { q: 'Số 17 gồm mấy chục và mấy đơn vị?', steps: ['Chữ số 1 đứng trước: 1 chục.', 'Chữ số 7 đứng sau: 7 đơn vị.'], answer: '1 chục và 7 đơn vị' },
      mistake: 'Bé hay đọc "mười bảy" thành "mười bẩy" khi viết, hoặc nhầm 12 với 21.',
      tip: 'Dùng bó que tính 1 chục và các que rời để "nhìn thấy" từng số.'
    },
    'cong-tru-20': {
      title: 'Cộng, trừ trong phạm vi 20',
      goal: 'Bé tính đúng các phép cộng trừ có nhớ trong phạm vi 20.',
      rules: [
        'Cộng qua 10: tách số thứ hai để đủ 10 trước. Ví dụ 8 + 5 = 8 + 2 + 3 = 13.',
        'Trừ qua 10: bớt về 10 rồi bớt tiếp. Ví dụ 14 - 6 = 14 - 4 - 2 = 8.',
        'Đặt tính thẳng cột: đơn vị thẳng đơn vị, chục thẳng chục.'
      ],
      example: { q: 'Tính: 9 + 6 = ?', steps: ['Tách 6 = 1 + 5.', '9 + 1 = 10.', '10 + 5 = 15.'], answer: '15' },
      mistake: 'Bé hay quên "nhớ 1" khi đặt tính hoặc cộng sai khi tách số.',
      tip: 'Học thuộc "bảng cộng 10": 9+1, 8+2, 7+3... để tách số nhanh.'
    },
    'toan-loi-van-20': {
      title: 'Giải toán có lời văn (phạm vi 20)',
      goal: 'Bé tóm tắt đề, chọn phép tính và trình bày bài giải 3 bước.',
      rules: [
        'Bước 1: Tóm tắt bằng số liệu ngắn gọn.',
        'Bước 2: Viết phép tính và tính.',
        'Bước 3: Viết đáp số kèm đơn vị.'
      ],
      example: { q: 'Có 12 con gà, bán đi 5 con. Hỏi còn lại mấy con?', steps: ['Tóm tắt: 12 con, bớt 5 con.', '12 - 5 = 7.', 'Đáp số: 7 con gà.'], answer: '12 - 5 = 7 (con gà)' },
      mistake: 'Bé hay làm phép cộng vì thấy hai số, mà không đọc từ khóa "bán đi".',
      tip: 'Trước khi tính, nói to: "Đề hỏi gì? Còn lại hay tất cả?"'
    },
    'so-100': {
      title: 'Các số đến 100',
      goal: 'Bé so sánh, sắp xếp và phân tích số có hai chữ số.',
      rules: [
        'So sánh số có hai chữ số: so chữ số hàng chục trước, bằng nhau mới so hàng đơn vị.',
        'Số tròn chục: 10, 20, 30, ..., 100.',
        'Số 100 gồm 10 chục.'
      ],
      example: { q: 'So sánh: 47 ... 52', steps: ['Hàng chục: 4 < 5.', 'Vậy 47 < 52, không cần so hàng đơn vị.'], answer: '47 < 52' },
      mistake: 'Bé hay so hàng đơn vị trước (7 > 2 nên nghĩ 47 > 52). Luôn so từ hàng chục.',
      tip: 'Viết hai số thẳng cột chục – đơn vị rồi so từ trái sang phải.'
    },
    'cong-tru-100': {
      title: 'Cộng, trừ trong phạm vi 100',
      goal: 'Bé đặt tính và tính đúng phép cộng trừ có nhớ, không nhớ.',
      rules: [
        'Đặt tính: hàng đơn vị thẳng hàng đơn vị, hàng chục thẳng hàng chục.',
        'Tính từ phải sang trái, bắt đầu từ hàng đơn vị.',
        'Có nhớ thì viết 1 nhỏ lên hàng chục.'
      ],
      example: { q: 'Tính: 36 + 27 = ?', steps: ['6 + 7 = 13, viết 3 nhớ 1.', '3 + 2 = 5, thêm 1 nhớ = 6.', 'Kết quả: 63.'], answer: '63' },
      mistake: 'Bé hay quên số nhớ hoặc đặt lệch cột làm tính sai hàng.',
      tip: 'Kẻ ô ly khi đặt tính. Viết chữ "nhớ" nhỏ phía trên để không quên.'
    },
    'toan-loi-van-100': {
      title: 'Giải toán hơn – kém và toán có lời văn',
      goal: 'Bé phân biệt "nhiều hơn", "ít hơn" và trình bày bài giải đúng.',
      rules: [
        '"Nhiều hơn" thì làm phép cộng, "ít hơn" thì làm phép trừ.',
        'Đọc kỹ câu hỏi: hỏi số của ai, so với ai.',
        'Đáp số ghi rõ đơn vị.'
      ],
      example: { q: 'An có 18 viên bi, Bình có ít hơn An 5 viên. Hỏi Bình có mấy viên?', steps: ['Ít hơn nên làm phép trừ.', '18 - 5 = 13.', 'Đáp số: 13 viên bi.'], answer: '18 - 5 = 13 (viên bi)' },
      mistake: 'Bé hay thấy "hơn" là cộng, kể cả khi đề ghi "ít hơn". Đọc cả cụm từ.',
      tip: 'Gạch chân cụm "nhiều hơn / ít hơn" và tên người được hỏi.'
    },
    'xem-dong-ho': {
      title: 'Xem đồng hồ, ngày trong tuần, ngày tháng',
      goal: 'Bé đọc được giờ đúng, giờ hơn và tính được ngày, thứ.',
      rules: [
        'Kim ngắn chỉ giờ, kim dài chỉ phút. Kim dài chỉ 12 là giờ đúng.',
        'Kim dài chỉ 6 là 30 phút (giờ rưỡi).',
        'Một tuần có 7 ngày, thứ Hai đến Chủ nhật.'
      ],
      example: { q: 'Đồng hồ chỉ 3 giờ 15 phút. Sau 15 phút nữa là mấy giờ?', steps: ['15 phút + 15 phút = 30 phút.', 'Vẫn 3 giờ, thêm 30 phút.'], answer: '3 giờ 30 phút' },
      mistake: 'Bé hay nhầm kim giờ và kim phút vì kim phút dài hơn nhưng chỉ số nhỏ.',
      tip: 'Nói giờ mỗi lúc: "Bây giờ 7 giờ 15, con đi học." Học qua việc thật.'
    },
    'do-dai-dm-m': {
      title: 'Đề-xi-mét và mét',
      goal: 'Bé đổi đúng giữa m, dm và cm.',
      rules: [
        '1 m = 10 dm = 100 cm.',
        '1 dm = 10 cm.',
        'Khi đổi đơn vị lớn sang bé, nhân 10 (hoặc 100).'
      ],
      example: { q: 'Đổi: 3 m 5 dm = ... dm', steps: ['3 m = 30 dm.', '30 + 5 = 35.'], answer: '35 dm' },
      mistake: 'Bé hay quên nhân 10 khi đổi m sang dm, hoặc cộng sai phần lẻ.',
      tip: 'Vẽ bảng m – dm – cm, mỗi bước là ×10. Đổi từ trái sang phải thì nhân.'
    },
    'khoi-luong': {
      title: 'Ki-lô-gam',
      goal: 'Bé đọc, so sánh và tính toán với đơn vị kg.',
      rules: [
        'Ki-lô-gam viết tắt là kg, dùng để đo khối lượng.',
        'Cân hai đĩa: bên nặng hơn thì thấp xuống.',
        'Khi tính tổng khối lượng, cộng các số đo cùng đơn vị kg.'
      ],
      example: { q: 'Bao gạo 15 kg, bao ngô 9 kg. Cả hai bao nặng bao nhiêu?', steps: ['Cùng đơn vị kg nên cộng trực tiếp.', '15 + 9 = 24.'], answer: '24 kg' },
      mistake: 'Bé hay viết "24" mà quên đơn vị kg, hoặc đổi kg sang g không đúng.',
      tip: 'Cầm thử đồ vật: chai nước 1 lít nặng khoảng 1 kg, bé ~20 kg để có cảm giác về kg.'
    },
    'doan-thang': {
      title: 'Điểm, đoạn thẳng, đường thẳng',
      goal: 'Bé phân biệt đoạn thẳng và đường thẳng, biết vẽ và đặt tên.',
      rules: [
        'Đoạn thẳng có hai đầu mút rõ ràng, ví dụ đoạn AB.',
        'Đường thẳng kéo dài mãi về hai phía, không có đầu mút.',
        'Ba điểm cùng nằm trên một đường thẳng gọi là thẳng hàng.'
      ],
      example: { q: 'Đoạn thẳng AB khác đường thẳng ở điểm nào?', steps: ['Đoạn AB bị giới hạn bởi A và B.', 'Đường thẳng không bị giới hạn.'], answer: 'Đoạn thẳng có hai đầu mút, đường thẳng kéo dài vô tận.' },
      mistake: 'Bé hay vẽ đường thẳng nhưng viết tên hai đầu như đoạn thẳng.',
      tip: 'Nhớ: "đoạn" là một khúc, "đường" là con đường dài mãi.'
    },
    'phep-nhan': {
      title: 'Phép nhân và bảng nhân',
      goal: 'Bé hiểu nhân là cộng nhiều lần và thuộc bảng nhân 2–9.',
      rules: [
        'Phép nhân là cách viết gọn của phép cộng các số hạng bằng nhau: 3 × 4 = 3 + 3 + 3 + 3.',
        'Đổi chỗ hai thừa số, tích không đổi: 4 × 6 = 6 × 4.',
        'Bất kỳ số nào nhân với 0 đều bằng 0; nhân với 1 bằng chính số đó.'
      ],
      example: { q: 'Tính: 7 × 6 = ?', steps: ['7 × 6 = 7 × 5 + 7.', '7 × 5 = 35.', '35 + 7 = 42.'], answer: '42' },
      mistake: 'Bé hay nhầm 7 × 6 với 7 × 7, hoặc cộng thay vì nhân khi đề dài.',
      tip: 'Học bảng nhân theo cột dọc, mỗi ngày 1 bảng. Đọc to: "bảy sáu bốn mươi hai".'
    },
    'phep-chia': {
      title: 'Phép chia và bảng chia',
      goal: 'Bé hiểu chia là chia đều và thuộc bảng chia 2–9.',
      rules: [
        'Chia là tách đều thành các phần bằng nhau.',
        'Phép chia là phép ngược của phép nhân: 42 : 7 = 6 vì 6 × 7 = 42.',
        'Không có phép chia cho 0.'
      ],
      example: { q: 'Tính: 36 : 6 = ?', steps: ['Hỏi: 6 nhân mấy bằng 36?', '6 × 6 = 36.', 'Vậy 36 : 6 = 6.'], answer: '6' },
      mistake: 'Bé hay lẫn số bị chia và số chia, hoặc quên bảng chia vừa học.',
      tip: 'Học bảng chia bằng cách đọc ngược bảng nhân tương ứng.'
    },
    'gap-giam': {
      title: 'Gấp lên nhiều lần và giảm đi nhiều lần',
      goal: 'Bé phân biệt "gấp lên" (nhân) và "giảm đi" (chia).',
      rules: [
        'Gấp một số lên n lần: lấy số đó nhân với n.',
        'Giảm một số đi n lần: lấy số đó chia cho n.',
        'Gấp lên thì số lớn hơn, giảm đi thì số bé hơn.'
      ],
      example: { q: 'Có 8 cái bánh. Số bánh của Hoa gấp 3 lần. Hoa có bao nhiêu cái?', steps: ['Gấp 3 lần nên nhân 3.', '8 × 3 = 24.'], answer: '24 cái bánh' },
      mistake: 'Bé hay nhầm "gấp" với "thêm" nên cộng 3 thay vì nhân 3.',
      tip: 'Nhớ: "gấp" là nhân, "giảm" là chia. Gạch chân từ khóa trong đề.'
    },
    'so-1000': {
      title: 'Các số đến 1000',
      goal: 'Bé đọc, viết, so sánh số có ba chữ số.',
      rules: [
        'Số có ba chữ số gồm hàng trăm, hàng chục, hàng đơn vị.',
        'So sánh: so hàng trăm trước, rồi hàng chục, cuối cùng hàng đơn vị.',
        'Số 1000 gồm 10 trăm.'
      ],
      example: { q: 'So sánh: 507 ... 570', steps: ['Hàng trăm bằng nhau (5 = 5).', 'Hàng chục: 0 < 7.', 'Vậy 507 < 570.'], answer: '507 < 570' },
      mistake: 'Bé hay so theo số chữ số hoặc nhìn chữ số cuối, dẫn tới sai.',
      tip: 'Kẻ ba cột trăm – chục – đơn vị rồi so từ trái sang phải.'
    },
    'cong-tru-1000': {
      title: 'Cộng, trừ các số có ba chữ số',
      goal: 'Bé đặt tính và tính đúng, kể cả có nhớ.',
      rules: [
        'Đặt tính thẳng cột theo hàng trăm, chục, đơn vị.',
        'Tính từ phải sang trái.',
        'Có nhớ thì thêm vào hàng kế tiếp bên trái.'
      ],
      example: { q: 'Tính: 428 + 195 = ?', steps: ['8 + 5 = 13, viết 3 nhớ 1.', '2 + 9 = 11, thêm 1 = 12, viết 2 nhớ 1.', '4 + 1 = 5, thêm 1 = 6.', 'Kết quả: 623.'], answer: '623' },
      mistake: 'Bé hay quên nhớ khi cộng hàng chục, hoặc trừ không mượn.',
      tip: 'Viết số nhớ nhỏ phía trên. Tính xong thử lại bằng phép trừ.'
    },
    'tien-viet-nam': {
      title: 'Tiền Việt Nam',
      goal: 'Bé nhận biết các tờ tiền và tính tiền thừa, tiền mua hàng.',
      rules: [
        'Các mệnh giá thường gặp: 1 000, 2 000, 5 000, 10 000, 20 000, 50 000, 100 000 đồng.',
        'Tiền thừa = số tiền đưa – số tiền phải trả.',
        'Muốn biết mua nhiều món hết bao nhiêu thì cộng giá tiền.'
      ],
      example: { q: 'Mẹ đưa 20 000 đồng mua bánh giá 12 000 đồng. Còn lại bao nhiêu?', steps: ['20 000 - 12 000.', '20 - 12 = 8, thêm ba số 0.'], answer: '8 000 đồng' },
      mistake: 'Bé hay quên ba số 0 hoặc tính sai khi trả lời "8 đồng".',
      tip: 'Chơi "đi chợ" ở nhà với tiền giấy, luôn đọc đủ nghìn đồng.'
    },
    'hinh-khoi': {
      title: 'Khối hộp chữ nhật, khối lập phương, khối cầu',
      goal: 'Bé nhận biết các khối trong thực tế và đếm mặt, đỉnh, cạnh.',
      rules: [
        'Khối hộp chữ nhật: 6 mặt là hình chữ nhật.',
        'Khối lập phương: 6 mặt là hình vuông bằng nhau, 8 đỉnh, 12 cạnh.',
        'Khối cầu: tròn đều như quả bóng, không có đỉnh, cạnh.'
      ],
      example: { q: 'Khối lập phương có bao nhiêu mặt, đỉnh, cạnh?', steps: ['6 mặt vuông.', '8 đỉnh.', '12 cạnh.'], answer: '6 mặt, 8 đỉnh, 12 cạnh' },
      mistake: 'Bé hay đếm thiếu cạnh vì chỉ nhìn thấy 3 mặt phía trước.',
      tip: 'Lấy hộp quà thật, dán nhãn mặt – đỉnh – cạnh rồi đếm cùng bé.'
    },
    'thong-ke': {
      title: 'Bảng số liệu, biểu đồ và thống kê',
      goal: 'Bé đọc bảng, biểu đồ và trả lời câu hỏi về số liệu.',
      rules: [
        'Đọc tên cột, tên hàng trước khi đọc số.',
        'So sánh bằng cách tìm số lớn nhất, bé nhất trong bảng.',
        'Tổng = cộng tất cả số liệu; trung bình = tổng chia số nhóm.'
      ],
      example: { q: 'Tổ 1: 12 quyển, Tổ 2: 15 quyển, Tổ 3: 9 quyển. Tổ nào nhiều nhất?', steps: ['So sánh 12, 15, 9.', '15 lớn nhất.'], answer: 'Tổ 2 (15 quyển)' },
      mistake: 'Bé hay đọc nhầm hàng với cột hoặc quên đơn vị khi trả lời.',
      tip: 'Dùng bút chì đánh dấu số liệu tương ứng trước khi tính.'
    },
    'tim-x': {
      title: 'Tìm thành phần chưa biết (tìm x)',
      goal: 'Bé vận dụng quy tắc để tìm x trong phép cộng, trừ, nhân, chia.',
      rules: [
        'x + a = b → x = b - a.',
        'x - a = b → x = b + a.',
        'a - x = b → x = a - b.',
        'x × a = b → x = b : a; x : a = b → x = b × a.'
      ],
      example: { q: 'Tìm x: x + 27 = 65', steps: ['x là số hạng chưa biết.', 'x = 65 - 27 = 38.', 'Thử lại: 38 + 27 = 65 đúng.'], answer: 'x = 38' },
      mistake: 'Bé hay làm ngược phép tính (cộng thay vì trừ) khi tìm số hạng.',
      tip: 'Nhớ: muốn tìm số hạng thì lấy tổng trừ số hạng kia. Luôn thử lại.'
    },
    'bieu-thuc': {
      title: 'Tính giá trị biểu thức',
      goal: 'Bé thực hiện đúng thứ tự phép tính và xử lý dấu ngoặc.',
      rules: [
        'Biểu thức chỉ có cộng trừ (hoặc nhân chia) thì làm từ trái sang phải.',
        'Có nhân chia và cộng trừ: nhân chia trước, cộng trừ sau.',
        'Có ngoặc: làm trong ngoặc trước.'
      ],
      example: { q: 'Tính: 8 + 4 × 5', steps: ['Nhân trước: 4 × 5 = 20.', 'Cộng sau: 8 + 20 = 28.'], answer: '28' },
      mistake: 'Bé hay tính từ trái sang phải bất kể có nhân chia, ra 60 thay vì 28.',
      tip: 'Trước khi tính, khoanh tròn phép nhân/chia hoặc dấu ngoặc để nhắc thứ tự.'
    },
    'toan-2-buoc': {
      title: 'Bài toán giải bằng hai bước tính',
      goal: 'Bé chia bài toán thành hai bước và trình bày lời giải rõ ràng.',
      rules: [
        'Bước 1: tìm phần thứ nhất (thường là tổng hoặc hiệu).',
        'Bước 2: dùng kết quả đó để tìm câu trả lời cuối.',
        'Mỗi bước đều có lời giải, phép tính và đơn vị.'
      ],
      example: { q: 'Có 24 cái kẹo, cho thêm 6 cái rồi chia đều 5 bạn. Mỗi bạn mấy cái?', steps: ['Bước 1: 24 + 6 = 30 (cái).', 'Bước 2: 30 : 5 = 6 (cái).', 'Đáp số: 6 cái kẹo.'], answer: '6 cái kẹo' },
      mistake: 'Bé hay gộp hai bước làm một và quên đơn vị trung gian.',
      tip: 'Đặt câu hỏi "Muốn trả lời câu cuối, con cần biết gì trước?"'
    },
    'chu-vi': {
      title: 'Chu vi hình tam giác, tứ giác, chữ nhật, vuông',
      goal: 'Bé tính chu vi bằng cách cộng độ dài các cạnh.',
      rules: [
        'Chu vi = tổng độ dài các cạnh của hình.',
        'Hình chữ nhật: P = (dài + rộng) × 2.',
        'Hình vuông: P = cạnh × 4.'
      ],
      example: { q: 'Hình chữ nhật dài 8 cm, rộng 5 cm. Tính chu vi.', steps: ['8 + 5 = 13.', '13 × 2 = 26.'], answer: '26 cm' },
      mistake: 'Bé hay quên nhân 2 với hình chữ nhật, chỉ cộng một dài một rộng.',
      tip: 'Đi một vòng quanh hình: hai chiều dài + hai chiều rộng.'
    },
    'goc-duong': {
      title: 'Góc vuông, góc nhọn, góc tù; song song và vuông góc',
      goal: 'Bé nhận biết các loại góc và quan hệ giữa hai đường thẳng.',
      rules: [
        'Góc vuông bằng góc ê-ke; góc nhọn bé hơn; góc tù lớn hơn góc vuông nhưng bé hơn góc bẹt.',
        'Hai đường thẳng vuông góc cắt nhau tạo 4 góc vuông.',
        'Hai đường thẳng song song không bao giờ cắt nhau.'
      ],
      example: { q: 'Góc của kim đồng hồ lúc 3 giờ là góc gì?', steps: ['Kim giờ và kim phút tạo góc 90 độ.', '90 độ là góc vuông.'], answer: 'Góc vuông' },
      mistake: 'Bé hay nhầm góc tù với góc bẹt. Góc bẹt là hai cạnh thành một đường thẳng.',
      tip: 'Dùng ê-ke áp vào góc: trùng khít là vuông, nhỏ hơn là nhọn, lớn hơn là tù.'
    },
    'do-mm-g': {
      title: 'Mi-li-mét, gam và bảng đơn vị đo',
      goal: 'Bé đổi đúng các đơn vị đo độ dài, khối lượng.',
      rules: [
        '1 cm = 10 mm; 1 m = 1000 mm.',
        '1 kg = 1000 g; 1 tấn = 1000 kg; 1 tạ = 100 kg.',
        'Đổi đơn vị lớn sang bé: nhân 10, 100, 1000.'
      ],
      example: { q: 'Đổi: 2 kg 350 g = ... g', steps: ['2 kg = 2000 g.', '2000 + 350 = 2350.'], answer: '2350 g' },
      mistake: 'Bé hay quên nhân 1000 khi đổi kg sang g, hoặc viết thiếu số 0.',
      tip: 'Kẻ bảng đơn vị, mỗi ô cách nhau một dấu nhân 10. Điền số rồi đọc kết quả.'
    },
    'so-10000': {
      title: 'Các số đến 100 000 và số lớn',
      goal: 'Bé đọc, viết, so sánh số có nhiều chữ số.',
      rules: [
        'Tách số thành từng nhóm ba chữ số từ phải sang trái để đọc.',
        'So sánh: số nào nhiều chữ số hơn thì lớn hơn; bằng nhau thì so từng hàng từ trái sang phải.',
        'Chữ số 0 ở giữa vẫn phải đọc "không trăm" khi đọc số.'
      ],
      example: { q: 'So sánh: 12 507 ... 12 570', steps: ['Cùng 5 chữ số.', 'So từng hàng: 5 = 5, 0 < 7 ở hàng chục.', 'Vậy 12 507 < 12 570.'], answer: '12 507 < 12 570' },
      mistake: 'Bé hay bỏ qua số 0 khi đọc hoặc so sánh theo độ dài con số.',
      tip: 'Đặt hai số thẳng cột và đọc từ trái sang phải như so từng "hàng nhà".'
    },
    'cong-tru-lon': {
      title: 'Cộng, trừ số lớn và tính chất phép cộng',
      goal: 'Bé đặt tính chính xác và biết nhóm số thuận tiện.',
      rules: [
        'Đặt tính thẳng cột, tính từ phải sang trái.',
        'Tính chất giao hoán: a + b = b + a.',
        'Tính chất kết hợp: (a + b) + c = a + (b + c); nhóm các số tròn chục, tròn trăm để tính nhanh.'
      ],
      example: { q: 'Tính thuận tiện: 27 + 46 + 73', steps: ['Nhóm 27 + 73 = 100.', '100 + 46 = 146.'], answer: '146' },
      mistake: 'Bé hay cộng lần lượt mà không nhận ra cặp số tròn trăm.',
      tip: 'Tìm "bạn thân" cộng lại thành 10, 100, 1000 trước khi tính.'
    },
    'nhan-chia-lon': {
      title: 'Nhân, chia số có nhiều chữ số',
      goal: 'Bé thực hiện đúng phép nhân, chia nhiều chữ số.',
      rules: [
        'Nhân: nhân từng hàng từ phải sang trái, viết kết quả lùi sang trái một cột mỗi lượt.',
        'Chia: chia từ trái sang phải, mỗi bước gồm chia – nhân – trừ – hạ.',
        'Thử lại: thương × số chia + số dư = số bị chia.'
      ],
      example: { q: 'Tính: 1 234 × 5', steps: ['4 × 5 = 20, viết 0 nhớ 2.', '3 × 5 = 15, thêm 2 = 17, viết 7 nhớ 1.', 'Tiếp tục với 2 và 1.', 'Kết quả: 6 170.'], answer: '6 170' },
      mistake: 'Bé hay quên lùi cột khi nhân với hàng chục, hoặc bỏ bước "hạ" khi chia.',
      tip: 'Kẻ ô ly, viết số nhớ nhỏ. Chia xong luôn thử lại bằng phép nhân.'
    },
    'so-la-ma': {
      title: 'Số La Mã từ I đến XII',
      goal: 'Bé đọc và viết các số La Mã thường gặp.',
      rules: [
        'I = 1, V = 5, X = 10.',
        'Viết số nhỏ trước số lớn là trừ: IV = 4, IX = 9.',
        'Viết số nhỏ sau số lớn là cộng: VI = 6, XI = 11, XII = 12.'
      ],
      example: { q: 'Viết số 9 bằng số La Mã.', steps: ['9 = 10 - 1.', 'Viết I trước X: IX.'], answer: 'IX' },
      mistake: 'Bé hay viết VIIII cho 9. Không viết quá 3 chữ I liên tiếp.',
      tip: 'Nhìn mặt đồng hồ có số La Mã để nhớ I, II, III... XII.'
    },
    'dien-tich': {
      title: 'Diện tích các hình',
      goal: 'Bé tính diện tích hình chữ nhật, vuông, tam giác, bình hành, thoi, thang.',
      rules: [
        'Hình chữ nhật: S = dài × rộng. Hình vuông: S = cạnh × cạnh.',
        'Tam giác: S = (đáy × cao) : 2. Bình hành: S = đáy × cao.',
        'Hình thoi: S = (chéo 1 × chéo 2) : 2. Hình thang: S = (đáy lớn + đáy bé) × cao : 2.'
      ],
      example: { q: 'Tam giác có đáy 12 cm, cao 7 cm. Tính diện tích.', steps: ['12 × 7 = 84.', '84 : 2 = 42.'], answer: '42 cm²' },
      mistake: 'Bé hay quên chia 2 với tam giác, thoi, thang, hoặc nhầm đơn vị cm với cm².',
      tip: 'Nhớ nhóm "chia 2": tam giác, thoi, thang. Diện tích luôn dùng đơn vị vuông.'
    },
    'thoi-gian': {
      title: 'Thời gian: thế kỉ, ngày tháng, cộng trừ số đo',
      goal: 'Bé đổi và tính toán với giờ, phút, ngày, tháng, thế kỉ.',
      rules: [
        '1 giờ = 60 phút; 1 ngày = 24 giờ; 1 thế kỉ = 100 năm.',
        'Tháng 1,3,5,7,8,10,12 có 31 ngày; tháng 4,6,9,11 có 30 ngày; tháng 2 có 28 hoặc 29 ngày.',
        'Cộng trừ số đo thời gian theo từng đơn vị, đổi 60 phút = 1 giờ khi cần.'
      ],
      example: { q: '2 giờ 40 phút + 1 giờ 35 phút = ?', steps: ['40 + 35 = 75 phút = 1 giờ 15 phút.', '2 + 1 + 1 = 4 giờ.', 'Kết quả: 4 giờ 15 phút.'], answer: '4 giờ 15 phút' },
      mistake: 'Bé hay cộng thẳng phút vượt 60 mà không đổi ra giờ.',
      tip: 'Đổi tất cả ra phút, tính xong đổi lại giờ nếu thấy dễ hơn.'
    },
    'chan-le': {
      title: 'Số chẵn, số lẻ',
      goal: 'Bé nhận biết số chẵn, số lẻ qua chữ số tận cùng.',
      rules: [
        'Số chẵn có chữ số tận cùng là 0, 2, 4, 6, 8.',
        'Số lẻ có chữ số tận cùng là 1, 3, 5, 7, 9.',
        'Số chẵn chia hết cho 2, số lẻ không chia hết cho 2.'
      ],
      example: { q: 'Số 347 là số chẵn hay số lẻ?', steps: ['Chữ số tận cùng là 7.', '7 là số lẻ.'], answer: 'Số lẻ' },
      mistake: 'Bé hay nhìn chữ số đầu thay vì chữ số cuối.',
      tip: 'Che hết các chữ số, chỉ nhìn số cuối cùng để đoán nhanh.'
    },
    'chia-het': {
      title: 'Dấu hiệu chia hết cho 2, 3, 5, 9',
      goal: 'Bé dùng dấu hiệu để nhận biết số chia hết mà không cần tính.',
      rules: [
        'Chia hết cho 2: tận cùng là 0,2,4,6,8.',
        'Chia hết cho 5: tận cùng là 0 hoặc 5.',
        'Chia hết cho 3 hoặc 9: tổng các chữ số chia hết cho 3 hoặc 9.'
      ],
      example: { q: 'Số 234 có chia hết cho 3 không?', steps: ['Tổng các chữ số: 2 + 3 + 4 = 9.', '9 chia hết cho 3.'], answer: 'Có' },
      mistake: 'Bé hay nhầm dấu hiệu chia hết cho 9 với chia hết cho 3 (số chia hết cho 9 thì chia hết cho 3, nhưng ngược lại không đúng).',
      tip: 'Nhớ câu: "2 – 5 nhìn cuối, 3 – 9 cộng tổng".'
    },
    'trung-binh-cong': {
      title: 'Trung bình cộng',
      goal: 'Bé tính trung bình cộng và giải bài toán liên quan.',
      rules: [
        'Trung bình cộng = tổng các số : số các số hạng.',
        'Muốn tìm tổng khi biết trung bình cộng: trung bình × số số hạng.',
        'Trung bình cộng nằm giữa số bé nhất và số lớn nhất.'
      ],
      example: { q: 'Tìm trung bình cộng của 12, 15, 18.', steps: ['Tổng: 12 + 15 + 18 = 45.', 'Có 3 số: 45 : 3 = 15.'], answer: '15' },
      mistake: 'Bé hay quên chia cho số các số hạng, hoặc đếm sai số lượng số.',
      tip: 'Đếm số hạng bằng cách đánh số 1,2,3... ngay trên đề.'
    },
    'phan-so': {
      title: 'Phân số: đọc, rút gọn, quy đồng, so sánh',
      goal: 'Bé hiểu tử số – mẫu số và xử lý phân số cơ bản.',
      rules: [
        'Mẫu số cho biết chia thành mấy phần, tử số cho biết lấy mấy phần.',
        'Rút gọn: chia cả tử và mẫu cho cùng một số lớn hơn 1.',
        'Quy đồng: đưa về cùng mẫu bằng cách nhân tử và mẫu với cùng một số.'
      ],
      example: { q: 'Rút gọn 12/18.', steps: ['Cả 12 và 18 cùng chia hết cho 6.', '12 : 6 = 2; 18 : 6 = 3.'], answer: '2/3' },
      mistake: 'Bé hay rút gọn bằng cách trừ tử và mẫu, hoặc chỉ chia mẫu.',
      tip: 'Tìm ước chung lớn nhất của tử và mẫu rồi chia cả hai. Thử chia 2, 3, 5 trước.'
    },
    'phep-tinh-phan-so': {
      title: 'Cộng, trừ, nhân, chia phân số và hỗn số',
      goal: 'Bé thực hiện bốn phép tính với phân số đúng quy tắc.',
      rules: [
        'Cộng, trừ: phải cùng mẫu rồi cộng/trừ tử, giữ mẫu.',
        'Nhân: tử × tử, mẫu × mẫu. Chia: nhân với phân số đảo ngược.',
        'Hỗn số: a b/c = (a × c + b)/c.'
      ],
      example: { q: 'Tính: 2/3 + 1/4', steps: ['Quy đồng mẫu 12: 2/3 = 8/12; 1/4 = 3/12.', '8/12 + 3/12 = 11/12.'], answer: '11/12' },
      mistake: 'Bé hay cộng tử với tử, mẫu với mẫu khi cộng phân số khác mẫu.',
      tip: 'Nhớ: cộng trừ thì "cùng mẫu mới cộng tử"; nhân chia thì không cần quy đồng.'
    },
    'tong-hieu': {
      title: 'Tìm hai số khi biết tổng và hiệu',
      goal: 'Bé áp dụng công thức tổng – hiệu để giải toán.',
      rules: [
        'Số lớn = (tổng + hiệu) : 2.',
        'Số bé = (tổng - hiệu) : 2 hoặc tổng - số lớn.',
        'Kiểm tra: số lớn - số bé phải bằng hiệu đề cho.'
      ],
      example: { q: 'Tổng hai số là 46, hiệu là 12. Tìm hai số.', steps: ['Số lớn = (46 + 12) : 2 = 29.', 'Số bé = 46 - 29 = 17.'], answer: 'Số lớn 29, số bé 17' },
      mistake: 'Bé hay dùng nhầm công thức số bé khi đề hỏi số lớn.',
      tip: 'Vẽ đoạn thẳng: đoạn dài là số lớn, đoạn ngắn là số bé, phần chênh là hiệu.'
    },
    'tong-ti': {
      title: 'Tìm hai số khi biết tổng – tỉ hoặc hiệu – tỉ',
      goal: 'Bé giải bài toán tỉ số bằng phương pháp "số phần bằng nhau".',
      rules: [
        'Tổng – tỉ: tổng số phần = tổng các phần; giá trị 1 phần = tổng : tổng số phần.',
        'Hiệu – tỉ: hiệu số phần = phần lớn - phần bé; giá trị 1 phần = hiệu : hiệu số phần.',
        'Số lớn = giá trị 1 phần × số phần lớn.'
      ],
      example: { q: 'Tổng hai số là 48, số bé bằng 1/3 số lớn. Tìm hai số.', steps: ['Tổng số phần: 1 + 3 = 4.', 'Giá trị 1 phần: 48 : 4 = 12.', 'Số bé 12, số lớn 36.'], answer: 'Số bé 12, số lớn 36' },
      mistake: 'Bé hay quên cộng/trừ số phần, hoặc lấy tổng chia cho số phần lớn.',
      tip: 'Luôn vẽ sơ đồ đoạn thẳng chia phần trước khi tính.'
    },
    'so-thap-phan': {
      title: 'Số thập phân: đọc, so sánh, đổi đơn vị',
      goal: 'Bé hiểu phần nguyên – phần thập phân và so sánh đúng.',
      rules: [
        'Dấu phẩy ngăn phần nguyên và phần thập phân: 12,35.',
        'So sánh: so phần nguyên trước, rồi từng chữ số sau dấu phẩy.',
        'Thêm số 0 vào bên phải phần thập phân thì giá trị không đổi: 2,5 = 2,50.'
      ],
      example: { q: 'So sánh: 3,45 ... 3,5', steps: ['Phần nguyên bằng nhau (3 = 3).', 'Hàng phần mười: 4 < 5.', 'Vậy 3,45 < 3,5.'], answer: '3,45 < 3,5' },
      mistake: 'Bé hay nghĩ 3,45 > 3,5 vì "45 > 5". Phải so từng hàng.',
      tip: 'Viết thêm số 0 cho đủ hàng (3,50) rồi so như số tự nhiên.'
    },
    'phep-tinh-thap-phan': {
      title: 'Cộng, trừ, nhân, chia số thập phân',
      goal: 'Bé đặt tính đúng và xử lý dấu phẩy chính xác.',
      rules: [
        'Cộng trừ: đặt dấu phẩy thẳng dấu phẩy, tính như số tự nhiên.',
        'Nhân: nhân như số tự nhiên, đếm tổng số chữ số sau dấu phẩy để đặt dấu phẩy.',
        'Chia: dời dấu phẩy ở số chia để thành số tự nhiên, dời số bị chia tương ứng.'
      ],
      example: { q: 'Tính: 1,2 × 0,3', steps: ['12 × 3 = 36.', 'Có 2 chữ số sau dấu phẩy.', 'Đặt dấu phẩy: 0,36.'], answer: '0,36' },
      mistake: 'Bé hay quên đếm chữ số thập phân khi nhân, hoặc đặt dấu phẩy lệch.',
      tip: 'Đếm và ghi số chữ số sau dấu phẩy ra nháp trước khi nhân.'
    },
    'phan-tram': {
      title: 'Tỉ số phần trăm',
      goal: 'Bé tính phần trăm của một số và tìm số khi biết phần trăm.',
      rules: [
        'a% = a/100.',
        'Muốn tìm a% của B: B × a : 100.',
        'Muốn tìm số khi biết a% của nó là C: C × 100 : a.'
      ],
      example: { q: 'Tìm 25% của 80.', steps: ['80 × 25 = 2000.', '2000 : 100 = 20.'], answer: '20' },
      mistake: 'Bé hay nhân với 100 thay vì chia, hoặc quên đổi % thành /100.',
      tip: '25% là một phần tư, 50% là một nửa, 10% là chia 10. Ước lượng trước khi tính.'
    },
    'hinh-tron': {
      title: 'Hình tròn: chu vi và diện tích',
      goal: 'Bé tính chu vi, diện tích hình tròn với π = 3,14.',
      rules: [
        'Chu vi: C = r × 2 × 3,14 hoặc C = d × 3,14.',
        'Diện tích: S = r × r × 3,14.',
        'Đường kính d = r × 2.'
      ],
      example: { q: 'Hình tròn bán kính 5 cm. Tính diện tích.', steps: ['5 × 5 = 25.', '25 × 3,14 = 78,5.'], answer: '78,5 cm²' },
      mistake: 'Bé hay dùng đường kính thay bán kính khi tính diện tích.',
      tip: 'Nhớ: chu vi "một vòng" dùng 2 × r; diện tích "phủ kín" dùng r × r.'
    },
    'hinh-hop': {
      title: 'Hình hộp chữ nhật, hình lập phương: diện tích, thể tích',
      goal: 'Bé tính diện tích xung quanh, toàn phần và thể tích.',
      rules: [
        'Sxq hộp chữ nhật = (dài + rộng) × 2 × cao.',
        'Stp = Sxq + diện tích 2 đáy.',
        'Thể tích hộp = dài × rộng × cao; lập phương = cạnh × cạnh × cạnh.'
      ],
      example: { q: 'Hộp chữ nhật 5 cm, 4 cm, 3 cm. Tính thể tích.', steps: ['5 × 4 = 20.', '20 × 3 = 60.'], answer: '60 cm³' },
      mistake: 'Bé hay nhầm đơn vị cm² (diện tích) với cm³ (thể tích).',
      tip: 'Nhớ: diện tích là "mặt" (cm²), thể tích là "khối" (cm³).'
    },
    'chuyen-dong': {
      title: 'Toán chuyển động: vận tốc, quãng đường, thời gian',
      goal: 'Bé dùng đúng công thức s = v × t, v = s : t, t = s : v.',
      rules: [
        'Quãng đường = vận tốc × thời gian.',
        'Vận tốc = quãng đường : thời gian.',
        'Thời gian = quãng đường : vận tốc.'
      ],
      example: { q: 'Ô tô đi 45 km/giờ trong 3 giờ. Đi được bao nhiêu km?', steps: ['s = v × t.', '45 × 3 = 135.'], answer: '135 km' },
      mistake: 'Bé hay lẫn đơn vị giờ và phút (45 phút chưa đổi ra giờ).',
      tip: 'Vẽ tam giác công thức: s ở trên, v và t ở dưới. Che đại lượng cần tìm.'
    }
  },
  map: {
    'count-10': 'dem-so-10',
    'compare-10': 'so-sanh-10',
    'order-10': 'dem-so-10',
    'decompose-10': 'cau-tao-10',
    'add-10': 'cong-tru-10',
    'sub-10': 'cong-tru-10',
    'missing-10': 'cong-tru-10',
    'word-add-10': 'toan-loi-van-10',
    'word-sub-10': 'toan-loi-van-10',
    'shapes': 'hinh-phang',
    'measure-cm': 'do-dai-cm',
    'count-20': 'so-20',
    'place-20': 'so-20',
    'add-20': 'cong-tru-20',
    'sub-20': 'cong-tru-20',
    'missing-20': 'cong-tru-20',
    'word-add-20': 'toan-loi-van-20',
    'word-sub-20': 'toan-loi-van-20',
    'count-100': 'so-100',
    'compare-100': 'so-100',
    'place-100': 'so-100',
    'add-100-nc': 'cong-tru-100',
    'sub-100-nc': 'cong-tru-100',
    'missing-100': 'cong-tru-100',
    'word-add-100': 'toan-loi-van-100',
    'word-sub-100': 'toan-loi-van-100',
    'time-hour': 'xem-dong-ho',
    'weekday': 'xem-dong-ho',
    'add-100-c': 'cong-tru-100',
    'sub-100-c': 'cong-tru-100',
    'word-more-less': 'toan-loi-van-100',
    'measure-dm-m': 'do-dai-dm-m',
    'measure-kg': 'khoi-luong',
    'geometry-line': 'doan-thang',
    'mul-intro': 'phep-nhan',
    'mul-2': 'phep-nhan',
    'mul-5': 'phep-nhan',
    'div-intro': 'phep-chia',
    'div-2': 'phep-chia',
    'div-5': 'phep-chia',
    'mul-3': 'phep-nhan',
    'div-3': 'phep-chia',
    'mul-4': 'phep-nhan',
    'div-4': 'phep-chia',
    'count-1000': 'so-1000',
    'place-1000': 'so-1000',
    'compare-1000': 'so-1000',
    'add-1000-nc': 'cong-tru-1000',
    'sub-1000-nc': 'cong-tru-1000',
    'add-1000-c': 'cong-tru-1000',
    'sub-1000-c': 'cong-tru-1000',
    'word-add-1000': 'cong-tru-1000',
    'money': 'tien-viet-nam',
    'time-minute': 'xem-dong-ho',
    'shapes-3d': 'hinh-khoi',
    'stats': 'thong-ke',
    'mul-6': 'phep-nhan',
    'div-6': 'phep-chia',
    'mul-7': 'phep-nhan',
    'div-7': 'phep-chia',
    'mul-8': 'phep-nhan',
    'div-8': 'phep-chia',
    'mul-9': 'phep-nhan',
    'div-9': 'phep-chia',
    'mul-times': 'gap-giam',
    'div-times': 'gap-giam',
    'find-x': 'tim-x',
    'measure-mm-g': 'do-mm-g',
    'geometry-angle': 'goc-duong',
    'expression-2': 'bieu-thuc',
    'expression-bracket': 'bieu-thuc',
    'word-2step': 'toan-2-buoc',
    'perimeter': 'chu-vi',
    'count-10000': 'so-10000',
    'compare-10000': 'so-10000',
    'add-10000': 'cong-tru-lon',
    'sub-10000': 'cong-tru-lon',
    'mul-10000-1': 'nhan-chia-lon',
    'div-10000-1': 'nhan-chia-lon',
    'roman': 'so-la-ma',
    'stats-table': 'thong-ke',
    'area-cm2': 'dien-tich',
    'area-rect': 'dien-tich',
    'area-square': 'dien-tich',
    'money-large': 'tien-viet-nam',
    'time-calendar': 'xem-dong-ho',
    'shapes-3d-2': 'hinh-khoi',
    'large-numbers': 'so-10000',
    'compare-large': 'so-10000',
    'even-odd': 'chan-le',
    'add-large': 'cong-tru-lon',
    'sub-large': 'cong-tru-lon',
    'add-properties': 'cong-tru-lon',
    'geometry-angles': 'goc-duong',
    'geometry-lines': 'goc-duong',
    'measure-mass-large': 'do-mm-g',
    'time-century': 'thoi-gian',
    'average': 'trung-binh-cong',
    'bar-chart': 'thong-ke',
    'mul-large-1': 'nhan-chia-lon',
    'mul-large-2': 'nhan-chia-lon',
    'div-large-1': 'nhan-chia-lon',
    'div-large-2': 'nhan-chia-lon',
    'divisible-2-5': 'chia-het',
    'divisible-3-9': 'chia-het',
    'fraction-intro': 'phan-so',
    'fraction-simplify': 'phan-so',
    'fraction-common-denom': 'phan-so',
    'fraction-compare': 'phan-so',
    'fraction-add': 'phep-tinh-phan-so',
    'fraction-sub': 'phep-tinh-phan-so',
    'fraction-mul': 'phep-tinh-phan-so',
    'fraction-div': 'phep-tinh-phan-so',
    'fraction-of-number': 'phep-tinh-phan-so',
    'area-parallelogram-rhombus': 'dien-tich',
    'sum-diff': 'tong-hieu',
    'sum-ratio': 'tong-ti',
    'diff-ratio': 'tong-ti',
    'mixed-number': 'phep-tinh-phan-so',
    'decimal-intro': 'so-thap-phan',
    'decimal-compare': 'so-thap-phan',
    'decimal-convert': 'so-thap-phan',
    'decimal-add': 'phep-tinh-thap-phan',
    'decimal-sub': 'phep-tinh-thap-phan',
    'decimal-mul-int': 'phep-tinh-thap-phan',
    'decimal-mul': 'phep-tinh-thap-phan',
    'decimal-div-int': 'phep-tinh-thap-phan',
    'decimal-div': 'phep-tinh-thap-phan',
    'percent-intro': 'phan-tram',
    'percent-of': 'phan-tram',
    'percent-find': 'phan-tram',
    'area-triangle': 'dien-tich',
    'area-trapezoid': 'dien-tich',
    'circle-circumference': 'hinh-tron',
    'circle-area': 'hinh-tron',
    'box-surface': 'hinh-hop',
    'volume-box': 'hinh-hop',
    'volume-cube': 'hinh-hop',
    'time-calc': 'thoi-gian',
    'time-mul-div': 'thoi-gian',
    'speed': 'chuyen-dong'
  }
};
