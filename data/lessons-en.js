/* Hướng dẫn ghép câu tiếng Anh: công thức - vì sao - các bước - ví dụ - lỗi - mẹo nhớ. */
const EN_GUIDE_DATA = {
  guides: {
    greeting: {
      title: 'Chào hỏi và giới thiệu tên',
      formula: 'Hello / Hi + I am / My name is + tên.',
      why: 'Tiếng Anh chào trước rồi mới nói tên. "I am" nghĩa là "Tôi là", "My name is" nghĩa là "Tên tôi là". Chữ I luôn viết hoa vì là "tôi".',
      steps: [
        'Mở đầu bằng Hello hoặc Hi.',
        'Nói tên: I am Nam. / My name is Nam.',
        'Hỏi lại lịch sự: What is your name?',
        'Kết thúc: Nice to meet you.'
      ],
      examples: [
        { en: 'Hello! I am Nam.', vi: 'Xin chào! Tôi là Nam.' },
        { en: 'Hi! My name is Lan.', vi: 'Chào! Tên tôi là Lan.' },
        { en: 'Nice to meet you.', vi: 'Rất vui được gặp bạn.' }
      ],
      mistake: 'Bé hay viết "my name Nam" (thiếu is) hoặc viết thường chữ i.',
      tip: 'Nhớ 3 nhịp: Chào → Tên → Vui gặp. "Hello – I am – Nice to meet you."'
    },
    introduce: {
      title: 'Giới thiệu bản thân và bạn bè',
      formula: 'I am + tên / tuổi / lớp. This is + bạn.',
      why: 'Khi nói về mình dùng I am (I\'m). Khi giới thiệu một người ở ngay bên cạnh dùng This is (Đây là). Khi kể về một bạn nam hoặc bạn nữ đã nhắc đến thì dùng He is / She is.',
      steps: [
        'Giới thiệu mình: I\'m + tên.',
        'Thêm tuổi hoặc lớp: I\'m eight. I\'m in Class 2A.',
        'Giới thiệu bạn: This is my friend, Lan.',
        'Nói thêm một thông tin: She is eight, too.'
      ],
      examples: [
        { en: "I'm Minh. I'm eight years old.", vi: 'Tôi là Minh. Tôi 8 tuổi.' },
        { en: "This is my friend, Lan.", vi: 'Đây là bạn của tôi, Lan.' },
        { en: "I'm in Class 2A.", vi: 'Tôi học lớp 2A.' }
      ],
      mistake: 'Bé hay nói "I am 8 years" thiếu old, hoặc "I am class 2A" thiếu in.',
      tip: 'Công thức: I am + tên/tuổi; I am in + lớp. Nhớ chữ "in" trước tên lớp.'
    },
    'this-is': {
      title: 'Giới thiệu đồ vật: This is...',
      formula: 'This is + a/an + danh từ số ít.',
      why: '"This is" nghĩa là "Đây là", dùng cho vật ở gần. Trước một danh từ đếm được số ít phải có a hoặc an. "An" đứng trước âm nguyên âm (a, e, i, o, u).',
      steps: [
        'Chọn This is (ở gần) hoặc That is (ở xa).',
        'Thêm a/an nếu là một vật chung.',
        'Thêm danh từ: a pen, an apple, a book.',
        'Nếu nói của ai: This is my book.'
      ],
      examples: [
        { en: 'This is a pen.', vi: 'Đây là một cây bút.' },
        { en: 'This is an apple.', vi: 'Đây là một quả táo.' },
        { en: 'This is my school bag.', vi: 'Đây là cặp sách của tôi.' }
      ],
      mistake: 'Bé hay bỏ a/an ("This is pen") hoặc dùng a trước nguyên âm ("a apple").',
      tip: 'Nhớ: a + phụ âm, an + nguyên âm. Đọc to "an apple" để nghe tự nhiên.'
    },
    'this-that': {
      title: 'This và That: gần và xa',
      formula: 'This is + vật ở gần. That is + vật ở xa.',
      why: 'Tiếng Anh phân biệt vật ở gần (this) và ở xa (that). Khi hỏi, đảo is lên trước: Is this...? / Is that...?',
      steps: [
        'Nhìn khoảng cách: trong tầm tay dùng this.',
        'Xa hơn một sải tay dùng that.',
        'Câu hỏi: Is this your book?',
        'Trả lời ngắn: Yes, it is. / No, it isn\'t.'
      ],
      examples: [
        { en: 'This is my ruler.', vi: 'Đây là thước của tôi.' },
        { en: 'That is your chair.', vi: 'Kia là ghế của bạn.' },
        { en: 'Is that a kite? – Yes, it is.', vi: 'Kia có phải cái diều không? – Đúng vậy.' }
      ],
      mistake: 'Bé hay dùng that cho vật ngay trước mặt vì dịch "cái kia" theo thói quen.',
      tip: 'Giơ tay ra: chạm được → this; phải chỉ tay → that.'
    },
    colors: {
      title: 'Hỏi và nói về màu sắc',
      formula: 'What color is it? – It is + màu.',
      why: 'Tính từ màu sắc đứng sau động từ is, không đứng trước danh từ khi trả lời ngắn. Muốn nói "cái áo đỏ" thì màu đứng trước danh từ: a red shirt.',
      steps: [
        'Hỏi: What color is it?',
        'Trả lời: It is + màu. (It\'s red.)',
        'Nếu tả vật: It is a + màu + danh từ.',
        'Hỏi nhiều vật: What color are they? – They are blue.'
      ],
      examples: [
        { en: 'What color is your bag? – It is blue.', vi: 'Cặp của bạn màu gì? – Nó màu xanh dương.' },
        { en: 'I have a red shirt.', vi: 'Tôi có một chiếc áo đỏ.' },
        { en: 'The leaves are green.', vi: 'Những chiếc lá màu xanh lá.' }
      ],
      mistake: 'Bé hay nói "It is a red" (thừa a) hoặc "a shirt red" (sai trật tự).',
      tip: 'Nhớ trật tự: màu đứng trước danh từ (red shirt), đứng sau is (It is red).'
    },
    numbers: {
      title: 'Số đếm từ 1 đến 20',
      formula: 'one, two, three... twenty.',
      why: 'Số đếm dùng để đếm vật và nói tuổi. Từ 13 đến 19 thường có đuôi -teen; từ 20 là twenty.',
      steps: [
        'Học 1–10 trước: one, two, three, four, five, six, seven, eight, nine, ten.',
        'Học 11–12: eleven, twelve.',
        'Từ 13–19: thêm -teen (thirteen, fourteen...).',
        '20 là twenty; 21 là twenty-one (có gạch nối).'
      ],
      examples: [
        { en: 'I have three pencils.', vi: 'Tôi có ba cây bút chì.' },
        { en: 'There are twelve students.', vi: 'Có mười hai học sinh.' },
        { en: "I'm eight years old.", vi: 'Tôi tám tuổi.' }
      ],
      mistake: 'Bé hay nhầm thirteen (13) với thirty (30), fourteen với forty.',
      tip: 'Nhớ: -teen là "tuổi teen" (13–19), -ty là số tròn chục (20, 30...).'
    },
    like: {
      title: 'Nói về sở thích: I like...',
      formula: 'I like + danh từ / I like + V-ing.',
      why: 'Sau like có thể là đồ vật, con vật (danh từ) hoặc hoạt động (động từ thêm -ing). Phủ định dùng don\'t like.',
      steps: [
        'Mở đầu: I like (Tôi thích).',
        'Thêm thứ mình thích: apples, cats, music.',
        'Nếu là hoạt động: I like swimming / reading.',
        'Phủ định: I don\'t like + danh từ.'
      ],
      examples: [
        { en: 'I like apples.', vi: 'Tôi thích táo.' },
        { en: 'I like playing football.', vi: 'Tôi thích chơi bóng đá.' },
        { en: "I don't like milk.", vi: 'Tôi không thích sữa.' }
      ],
      mistake: 'Bé hay nói "I like play football" (thiếu -ing) hoặc "I like apple" khi nói chung.',
      tip: 'Thích một việc → động từ + ing. Thích một thứ → danh từ số nhiều.'
    },
    can: {
      title: 'Nói về khả năng: I can...',
      formula: 'I can + động từ nguyên mẫu.',
      why: 'Can nghĩa là "có thể". Sau can luôn là động từ ở dạng gốc, không thêm s/es/ing/to.',
      steps: [
        'Chọn chủ ngữ: I / you / he / she / it.',
        'Thêm can.',
        'Thêm động từ gốc: swim, run, sing, cook.',
        'Phủ định: can\'t = cannot. Hỏi: Can you swim?'
      ],
      examples: [
        { en: 'I can swim.', vi: 'Tôi biết bơi.' },
        { en: 'A bird can fly.', vi: 'Chim biết bay.' },
        { en: "I can't cook.", vi: 'Tôi không biết nấu ăn.' }
      ],
      mistake: 'Bé hay nói "I can swimming" hoặc "I can to swim". Sau can không có ing/to.',
      tip: 'Nhớ: can + V (nguyên mẫu). Câu thần chú "can đi với động từ trần".'
    },
    have: {
      title: 'Nói về sở hữu: I have...',
      formula: 'I have + a/an + danh từ số ít. / I have + số lượng + danh từ số nhiều.',
      why: 'Have nghĩa là "có". Với một vật dùng a/an; với nhiều vật dùng số đếm và thêm s/es cho danh từ.',
      steps: [
        'Mở đầu: I have.',
        'Một vật: a book, an eraser.',
        'Nhiều vật: two books, three cats.',
        'Nói bộ phận cơ thể: I have long hair.'
      ],
      examples: [
        { en: 'I have a new book.', vi: 'Tôi có một quyển sách mới.' },
        { en: 'I have two brothers.', vi: 'Tôi có hai anh trai.' },
        { en: 'She has long black hair.', vi: 'Cô ấy có mái tóc dài màu đen.' }
      ],
      mistake: 'Bé hay quên thêm s khi có số nhiều ("two book") hoặc dùng have cho she/he.',
      tip: 'I/you/we/they + have; he/she/it + has. Nhiều hơn 1 thì danh từ có s.'
    },
    wearing: {
      title: 'Nói về quần áo: I am wearing...',
      formula: 'I am wearing + a/an + màu + quần áo.',
      why: 'Wear là "mặc/đội". Thì hiện tại tiếp diễn am wearing dùng để nói hôm nay mình đang mặc gì.',
      steps: [
        'Chọn chủ ngữ + am/is/are.',
        'Thêm wearing.',
        'Thêm màu (nếu có) rồi đến quần áo.',
        'Nhiều món dùng and: a red shirt and blue jeans.'
      ],
      examples: [
        { en: 'I am wearing a blue T-shirt.', vi: 'Tôi đang mặc áo phông xanh dương.' },
        { en: 'She is wearing a red dress.', vi: 'Cô ấy đang mặc váy đỏ.' },
        { en: 'He is wearing black shoes.', vi: 'Cậu ấy đang đi giày đen.' }
      ],
      mistake: 'Bé hay bỏ am/is/are: "I wearing..." hoặc dùng wear thay wearing.',
      tip: 'Nhớ bộ ba: I am – she is – they are + wearing.'
    },
    weather: {
      title: 'Hỏi về thời tiết',
      formula: 'What is the weather like? – It is + sunny/rainy/cloudy/windy.',
      why: 'Tiếng Anh dùng "What is the weather like?" (Thời tiết như thế nào?). Trả lời bằng It is + tính từ thời tiết.',
      steps: [
        'Hỏi: What is the weather like today?',
        'Chọn tính từ: sunny, rainy, cloudy, windy, hot, cold.',
        'Trả lời: It is sunny.',
        'Thêm hoạt động: It is hot, so I go swimming.'
      ],
      examples: [
        { en: 'What is the weather like? – It is rainy.', vi: 'Thời tiết thế nào? – Trời mưa.' },
        { en: "It's sunny today.", vi: 'Hôm nay trời nắng.' },
        { en: "It's cold in winter.", vi: 'Mùa đông trời lạnh.' }
      ],
      mistake: 'Bé hay dịch "Trời đang mưa" thành "The sky is raining" — đúng hơn là "It is raining."',
      tip: 'Thời tiết luôn dùng chủ ngữ giả "It": It is hot / It is raining.'
    },
    transport: {
      title: 'Nói về phương tiện đi lại',
      formula: 'I go to + nơi chốn + by + phương tiện. / I walk to + nơi chốn.',
      why: 'By + phương tiện (không có a/the): by bike, by bus. Đi bộ thì dùng walk, không dùng by foot.',
      steps: [
        'Chọn nơi đến: school, the park.',
        'Chọn động từ: go (đi) hoặc walk (đi bộ).',
        'Thêm by + phương tiện: by bike, by car.',
        'Đi bộ: I walk to school.'
      ],
      examples: [
        { en: 'I go to school by bike.', vi: 'Tôi đi học bằng xe đạp.' },
        { en: 'My father goes to work by car.', vi: 'Bố tôi đi làm bằng ô tô.' },
        { en: 'I walk to the park.', vi: 'Tôi đi bộ đến công viên.' }
      ],
      mistake: 'Bé hay viết "by a bike" (thừa a) hoặc "go by foot".',
      tip: 'Nhớ: by + xe, còn đi bộ là walk. Không có "by foot".'
    },
    daily: {
      title: 'Kể hoạt động hằng ngày',
      formula: 'I + động từ + at + giờ.',
      why: 'Thì hiện tại đơn dùng cho việc lặp lại mỗi ngày. Với he/she/it, động từ thêm s/es.',
      steps: [
        'Chọn hoạt động: get up, have breakfast, go to school.',
        'Thêm thời gian: at six o\'clock, in the morning.',
        'Sắp theo thứ tự trong ngày.',
        'Dùng and/then để nối các câu.'
      ],
      examples: [
        { en: 'I get up at six o\'clock.', vi: 'Tôi thức dậy lúc 6 giờ.' },
        { en: 'I have breakfast, then I go to school.', vi: 'Tôi ăn sáng, sau đó đi học.' },
        { en: 'She does her homework in the evening.', vi: 'Cô ấy làm bài tập vào buổi tối.' }
      ],
      mistake: 'Bé hay quên thêm s với she/he ("She get up") hoặc dùng at sai chỗ.',
      tip: 'Vẽ dòng thời gian trong ngày, gắn mỗi hoạt động với một giờ.'
    },
    feelings: {
      title: 'Hỏi và nói về cảm xúc',
      formula: 'How are you? – I am + happy/sad/tired/hungry.',
      why: 'Sau am/is/are là tính từ cảm xúc. How are you? là câu hỏi thăm quen thuộc.',
      steps: [
        'Hỏi: How are you? / How do you feel?',
        'Trả lời: I am + tính từ.',
        'Hỏi người khác: How is she? – She is fine.',
        'Thêm lý do: I am happy because I have a new book.'
      ],
      examples: [
        { en: 'How are you? – I am fine, thank you.', vi: 'Bạn khỏe không? – Tôi khỏe, cảm ơn.' },
        { en: 'I am happy today.', vi: 'Hôm nay tôi vui.' },
        { en: 'She is tired after school.', vi: 'Cô ấy mệt sau giờ học.' }
      ],
      mistake: 'Bé hay trả lời "I fine" thiếu am, hoặc dùng "I am fine, thanks you".',
      tip: 'Nhớ: I am + cảm xúc. Cảm ơn đúng là "thank you" (không có s).'
    },
    'how-old': {
      title: 'Hỏi tuổi',
      formula: 'How old are you? – I am + số + years old.',
      why: 'How old hỏi tuổi. Tiếng Anh luôn dùng years old sau số tuổi, khác tiếng Việt chỉ nói "8 tuổi".',
      steps: [
        'Hỏi: How old are you?',
        'Trả lời: I am + số + years old.',
        'Hỏi người khác: How old is he? – He is nine.',
        'Có thể nói tắt: I\'m eight.'
      ],
      examples: [
        { en: 'How old are you? – I am eight years old.', vi: 'Bạn bao nhiêu tuổi? – Tôi tám tuổi.' },
        { en: 'My sister is five.', vi: 'Em gái tôi năm tuổi.' },
        { en: 'How old is your brother?', vi: 'Anh trai bạn bao nhiêu tuổi?' }
      ],
      mistake: 'Bé hay nói "I am eight years" thiếu old, hoặc "I have eight years".',
      tip: 'Công thức cố định: số + years old. Học như một cụm, đừng tách ra.'
    },
    time: {
      title: 'Hỏi giờ',
      formula: 'What time is it? – It is + giờ + o\'clock.',
      why: 'Tiếng Anh dùng It is để nói giờ. Giờ đúng thêm o\'clock; giờ hơn dùng past, giờ kém dùng to.',
      steps: [
        'Hỏi: What time is it?',
        'Giờ đúng: It is seven o\'clock.',
        'Giờ hơn: It is half past seven (7 giờ 30).',
        'Giờ kém: It is a quarter to eight (8 giờ kém 15).'
      ],
      examples: [
        { en: 'What time is it? – It is six o\'clock.', vi: 'Mấy giờ rồi? – Sáu giờ đúng.' },
        { en: 'It is half past seven.', vi: 'Bây giờ là 7 giờ 30.' },
        { en: 'I go to school at seven thirty.', vi: 'Tôi đi học lúc 7 giờ 30.' }
      ],
      mistake: 'Bé hay nói "It is seven hours" thay vì "seven o\'clock".',
      tip: 'Nhớ: o\'clock = giờ đúng; half = 30 phút; quarter = 15 phút.'
    },
    days: {
      title: 'Các ngày trong tuần',
      formula: 'On + thứ. / Today is + thứ.',
      why: 'Các thứ luôn viết hoa chữ đầu. Dùng giới từ on trước thứ: on Monday.',
      steps: [
        'Học thứ tự: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.',
        'Nói hôm nay: Today is Monday.',
        'Nói việc làm: On Monday, I have English.',
        'Nói cuối tuần: at the weekend.'
      ],
      examples: [
        { en: 'Today is Monday.', vi: 'Hôm nay là thứ Hai.' },
        { en: 'I have music on Wednesday.', vi: 'Tôi có tiết âm nhạc vào thứ Tư.' },
        { en: 'We play football at the weekend.', vi: 'Chúng tôi chơi bóng đá vào cuối tuần.' }
      ],
      mistake: 'Bé hay viết thường tên thứ hoặc dùng in thay vì on.',
      tip: 'Hát bài "Monday, Tuesday..." mỗi sáng. Nhớ: on + thứ, at + weekend.'
    },
    adjectives: {
      title: 'Miêu tả bằng tính từ',
      formula: 'Chủ ngữ + is/are + tính từ. / Chủ ngữ + has + tính từ + bộ phận.',
      why: 'Tính từ đứng sau is/are khi miêu tả chung; khi nói tóc, mắt thì dùng have/has + tính từ + danh từ.',
      steps: [
        'Chọn đối tượng: She / It / The bag.',
        'Chọn động từ: is (số ít), are (số nhiều).',
        'Thêm tính từ: tall, short, big, small, beautiful.',
        'Nói bộ phận: She has long hair.'
      ],
      examples: [
        { en: 'She is tall and friendly.', vi: 'Cô ấy cao và thân thiện.' },
        { en: 'It is a big school.', vi: 'Đó là một ngôi trường lớn.' },
        { en: 'He has short black hair.', vi: 'Cậu ấy có mái tóc ngắn màu đen.' }
      ],
      mistake: 'Bé hay đặt tính từ trước chủ ngữ theo tiếng Việt: "She tall" thiếu is.',
      tip: 'Tiếng Anh cần "cầu nối" is/are giữa người và tính từ: She is tall.'
    },
    family: {
      title: 'Giới thiệu gia đình',
      formula: 'This is my + thành viên. / I have + số lượng + thành viên.',
      why: 'Dùng This is để giới thiệu từng người, I have để nói số lượng. Anh/chị/em dùng brother/sister.',
      steps: [
        'Nói số người: My family has four people.',
        'Giới thiệu từng người: This is my mother.',
        'Thêm thông tin: She is a teacher.',
        'Nói tình cảm: I love my family.'
      ],
      examples: [
        { en: 'This is my mother. She is a doctor.', vi: 'Đây là mẹ tôi. Mẹ là bác sĩ.' },
        { en: 'I have one brother and one sister.', vi: 'Tôi có một anh trai và một chị gái.' },
        { en: 'My family has four people.', vi: 'Gia đình tôi có bốn người.' }
      ],
      mistake: 'Bé hay dùng he cho mẹ hoặc she cho bố; nhớ mother – she, father – he.',
      tip: 'Vẽ cây gia đình, ghi từ tiếng Anh dưới mỗi người.'
    },
    shopping: {
      title: 'Mua sắm: How much...?',
      formula: 'How much is/are + món đồ? – It is / They are + giá tiền.',
      why: 'How much hỏi giá. Một món dùng is, nhiều món dùng are. Giá tiền đọc theo đô-la hoặc đồng.',
      steps: [
        'Hỏi giá: How much is this pen?',
        'Trả lời: It is 5,000 dong.',
        'Nhiều món: How much are these books? – They are...',
        'Mua: I would like this pen, please.'
      ],
      examples: [
        { en: 'How much is this ruler? – It is 3,000 dong.', vi: 'Cây thước này giá bao nhiêu? – 3.000 đồng.' },
        { en: 'How much are these books?', vi: 'Những quyển sách này giá bao nhiêu?' },
        { en: 'I would like a red pen, please.', vi: 'Cho tôi một cây bút đỏ.' }
      ],
      mistake: 'Bé hay dùng "How many is it?" — hỏi giá phải là How much.',
      tip: 'Nhớ: How much = bao nhiêu tiền; How many = bao nhiêu cái.'
    },
    health: {
      title: 'Nói về sức khỏe và lời khuyên',
      formula: 'I have a + bệnh. / You should + động từ.',
      why: 'Should nghĩa là "nên", dùng để khuyên. Sau should là động từ gốc. Bệnh thường đi với a: a headache, a cold.',
      steps: [
        'Nói triệu chứng: I have a headache.',
        'Đưa lời khuyên: You should + V.',
        'Lời khuyên phủ định: You shouldn\'t + V.',
        'Cảm ơn: Thank you, doctor.'
      ],
      examples: [
        { en: 'I have a headache.', vi: 'Tôi bị đau đầu.' },
        { en: 'You should drink some water.', vi: 'Bạn nên uống chút nước.' },
        { en: 'You should brush your teeth every day.', vi: 'Bạn nên đánh răng mỗi ngày.' }
      ],
      mistake: 'Bé hay nói "You should to drink" — sau should không có to.',
      tip: 'Should đi với động từ trần giống can: should + V.'
    },
    jobs: {
      title: 'Hỏi về nghề nghiệp',
      formula: 'What does he/she do? – He/She is a + nghề.',
      why: 'Hỏi nghề dùng What does ... do? Trả lời dùng is a/an + nghề. Nghề bắt đầu bằng nguyên âm dùng an.',
      steps: [
        'Hỏi: What does your father do?',
        'Trả lời: He is a doctor.',
        'Hỏi mình: What do you do? – I am a student.',
        'Thêm nơi làm: He works in a hospital.'
      ],
      examples: [
        { en: 'What does your mother do? – She is a teacher.', vi: 'Mẹ bạn làm nghề gì? – Mẹ là giáo viên.' },
        { en: 'He is an engineer.', vi: 'Ông ấy là kỹ sư.' },
        { en: 'She works in a hospital.', vi: 'Cô ấy làm việc trong bệnh viện.' }
      ],
      mistake: 'Bé hay bỏ a/an ("She is teacher") hoặc dùng "What is he do?".',
      tip: 'Nhớ cặp: What does he do? – He is a + nghề.'
    },
    countries: {
      title: 'Hỏi quốc tịch và quê quán',
      formula: 'Where are you from? – I am from + nước. / I am + quốc tịch.',
      why: 'Where ... from hỏi quê quán. Tên nước khác quốc tịch: Vietnam – Vietnamese, Japan – Japanese.',
      steps: [
        'Hỏi: Where are you from?',
        'Trả lời: I am from Vietnam.',
        'Nói quốc tịch: I am Vietnamese.',
        'Hỏi người khác: Where is she from?'
      ],
      examples: [
        { en: 'Where are you from? – I am from Vietnam.', vi: 'Bạn đến từ đâu? – Tôi đến từ Việt Nam.' },
        { en: 'She is Japanese.', vi: 'Cô ấy là người Nhật.' },
        { en: 'He is from England.', vi: 'Anh ấy đến từ nước Anh.' }
      ],
      mistake: 'Bé hay nói "I am from Vietnamese" (dùng quốc tịch thay tên nước).',
      tip: 'from + tên nước; am + quốc tịch. Việt Nam: from Vietnam, I am Vietnamese.'
    },
    festival: {
      title: 'Nói về ngày lễ, lễ hội',
      formula: 'My favorite holiday is + lễ. / We + hoạt động + at + lễ.',
      why: 'Tên lễ hội viết hoa. Dùng at trước tên lễ: at Tet, at Christmas. Hoạt động dùng hiện tại đơn.',
      steps: [
        'Nêu tên lễ: Tet, Christmas, Mid-Autumn Festival.',
        'Nói lý do thích: I like Tet because...',
        'Kể hoạt động: We visit grandparents.',
        'Nói cảm xúc: It is wonderful.'
      ],
      examples: [
        { en: 'Tet is my favourite holiday.', vi: 'Tết là ngày lễ yêu thích của tôi.' },
        { en: 'We visit our grandparents at Tet.', vi: 'Chúng tôi thăm ông bà vào dịp Tết.' },
        { en: 'Children get lucky money.', vi: 'Trẻ em được nhận tiền lì xì.' }
      ],
      mistake: 'Bé hay dùng in Tet thay vì at Tet, hoặc viết thường tên lễ.',
      tip: 'Nhớ: at + lễ (at Tet, at Christmas); tên lễ luôn viết hoa.'
    },
    comparative: {
      title: 'So sánh hơn',
      formula: 'A + is + tính từ ngắn + er + than + B. / more + tính từ dài + than.',
      why: 'Tính từ ngắn (1 âm tiết) thêm -er; tính từ dài (2 âm tiết trở lên) dùng more. Luôn có than khi so sánh hai vật.',
      steps: [
        'Xác định tính từ ngắn hay dài.',
        'Ngắn: big → bigger, tall → taller.',
        'Dài: interesting → more interesting.',
        'Ghép: A is bigger than B.'
      ],
      examples: [
        { en: 'A tiger is bigger than a cat.', vi: 'Con hổ to hơn con mèo.' },
        { en: 'This book is more interesting than that one.', vi: 'Quyển sách này thú vị hơn quyển kia.' },
        { en: 'She is taller than me.', vi: 'Cô ấy cao hơn tôi.' }
      ],
      mistake: 'Bé hay dùng "more bigger" (vừa more vừa er) hoặc quên than.',
      tip: 'Nhớ: ngắn + er, dài + more. Không bao giờ dùng cả hai.'
    },
    'past-simple': {
      title: 'Thì quá khứ đơn',
      formula: 'Chủ ngữ + động từ thêm -ed / động từ bất quy tắc.',
      why: 'Quá khứ đơn kể việc đã xong. Động từ có quy tắc thêm -ed; động từ bất quy tắc phải học thuộc (go → went, have → had).',
      steps: [
        'Xác định việc đã xảy ra: yesterday, last week.',
        'Động từ quy tắc: play → played, visit → visited.',
        'Bất quy tắc: go → went, see → saw, eat → ate.',
        'Phủ định: didn\'t + động từ gốc.'
      ],
      examples: [
        { en: 'Yesterday, I went to the park.', vi: 'Hôm qua, tôi đi công viên.' },
        { en: 'Last Sunday, we played football.', vi: 'Chủ nhật trước, chúng tôi chơi bóng đá.' },
        { en: "I didn't watch TV last night.", vi: 'Tối qua tôi không xem ti vi.' }
      ],
      mistake: 'Bé hay viết "I didn\'t went" (sau didn\'t dùng động từ gốc) hoặc "I goed".',
      tip: 'Học 10 động từ bất quy tắc mỗi tuần: go-went, see-saw, eat-ate, have-had...'
    },
    directions: {
      title: 'Chỉ đường',
      formula: 'Turn left/right. Go straight. It is + giới từ + nơi.',
      why: 'Câu chỉ đường dùng động từ mệnh lệnh (turn, go). Sau đó nói vị trí bằng giới từ: next to, opposite, between.',
      steps: [
        'Bắt đầu: Go straight.',
        'Rẽ: Turn left / Turn right.',
        'Nói vị trí: It is on your left.',
        'Dùng giới từ: next to, opposite, between A and B.'
      ],
      examples: [
        { en: 'Turn left. Then go straight.', vi: 'Rẽ trái. Sau đó đi thẳng.' },
        { en: 'The bank is next to the school.', vi: 'Ngân hàng ở cạnh trường học.' },
        { en: 'It is between the park and the hospital.', vi: 'Nó nằm giữa công viên và bệnh viện.' }
      ],
      mistake: 'Bé hay nói "go straightly" — đúng là go straight (không thêm -ly).',
      tip: 'Vẽ bản đồ nhỏ, vừa đi ngón tay vừa nói turn left/right.'
    },
    spelling: {
      title: 'Đánh vần tên bằng tiếng Anh',
      formula: 'How do you spell your name? – N-A-M.',
      why: 'Khi đánh vần, đọc từng chữ cái. Chữ cái tiếng Anh có tên riêng, khác âm đọc trong từ.',
      steps: [
        'Hỏi: How do you spell your name?',
        'Đọc từng chữ: N – A – M.',
        'Nói lại cả tên: Nam.',
        'Luyện các chữ hay nhầm: B/V, G/J, I/E.'
      ],
      examples: [
        { en: 'How do you spell your name? – L-A-N.', vi: 'Bạn đánh vần tên thế nào? – L-A-N.' },
        { en: 'My name is Minh. M-I-N-H.', vi: 'Tôi tên Minh. M-I-N-H.' },
        { en: 'Double L: L-L.', vi: 'Hai chữ L.' }
      ],
      mistake: 'Bé hay đọc chữ cái theo tiếng Việt (B đọc là "bê") thay vì tên chữ tiếng Anh (/biː/).',
      tip: 'Hát bảng chữ cái tiếng Anh mỗi ngày, sau đó đánh vần tên mình 3 lần.'
    },
    'there-is': {
      title: 'Nói "có" với There is / There are',
      formula: 'There is + a/an + danh từ số ít. / There are + số nhiều + danh từ.',
      why: 'There is/are dùng để nói có gì đó ở một nơi. Số ít dùng is, số nhiều dùng are. Khác với "I have" (tôi có).',
      steps: [
        'Nhìn số lượng: một vật → There is.',
        'Nhiều vật → There are.',
        'Thêm nơi chốn: in the room, on the table.',
        'Câu hỏi: Is there...? / Are there...?'
      ],
      examples: [
        { en: 'There is a book on the table.', vi: 'Có một quyển sách trên bàn.' },
        { en: 'There are two cats in the garden.', vi: 'Có hai con mèo trong vườn.' },
        { en: 'Are there any pens? – Yes, there are.', vi: 'Có cây bút nào không? – Có.' }
      ],
      mistake: 'Bé hay dùng "There is two cats" vì không để ý số nhiều.',
      tip: 'Đếm trước khi nói: 1 → is, 2+ → are.'
    },
    where: {
      title: 'Hỏi vị trí: Where is/are...?',
      formula: 'Where is/are + chủ ngữ? – It is / They are + giới từ + nơi.',
      why: 'Where nghĩa là "ở đâu". Số ít dùng is, số nhiều dùng are. Trả lời bằng It is / They are + giới từ chỉ vị trí.',
      steps: [
        'Hỏi: Where is the book?',
        'Trả lời: It is on the table.',
        'Nhiều vật: Where are the books? – They are...',
        'Dùng giới từ: in, on, under, next to, behind.'
      ],
      examples: [
        { en: 'Where is my bag? – It is under the chair.', vi: 'Cặp của tôi đâu? – Nó ở dưới ghế.' },
        { en: 'Where are the children? – They are in the yard.', vi: 'Bọn trẻ đâu? – Chúng ở ngoài sân.' },
        { en: 'The pen is next to the book.', vi: 'Cây bút ở cạnh quyển sách.' }
      ],
      mistake: 'Bé hay trả lời "It on the table" thiếu is.',
      tip: 'Nhớ khung: It is + giới từ + nơi. Không bỏ is.'
    },
    prepositions: {
      title: 'Giới từ chỉ vị trí: in, on, under...',
      formula: 'The + vật + is + in/on/under/next to/behind + nơi.',
      why: 'Giới từ cho biết vị trí. Tiếng Anh đặt giới từ trước nơi chốn, ngược với tiếng Việt ("trên bàn" → on the table).',
      steps: [
        'Xác định vật và nơi.',
        'Chọn giới từ: in (trong), on (trên), under (dưới).',
        'Ghép: The cat is under the table.',
        'Kiểm tra lại bằng hình dung.'
      ],
      examples: [
        { en: 'The book is on the desk.', vi: 'Quyển sách ở trên bàn.' },
        { en: 'The ball is in the box.', vi: 'Quả bóng ở trong hộp.' },
        { en: 'The dog is behind the door.', vi: 'Con chó ở sau cánh cửa.' }
      ],
      mistake: 'Bé hay dịch thẳng "bàn trên" thành "table on". Phải là on the table.',
      tip: 'Nhớ cặp đối lập: in – out, on – under, in front of – behind.'
    },
    'how-many': {
      title: 'Hỏi số lượng: How many...?',
      formula: 'How many + danh từ số nhiều + are there? / do you have?',
      why: 'How many hỏi số lượng đếm được. Danh từ sau How many luôn ở số nhiều (có s/es).',
      steps: [
        'Chọn danh từ đếm được: books, cats, pens.',
        'Thêm s/es: books.',
        'Hỏi: How many books are there?',
        'Trả lời: There are five books.'
      ],
      examples: [
        { en: 'How many books are there? – There are five.', vi: 'Có bao nhiêu quyển sách? – Có năm quyển.' },
        { en: 'How many cats do you have?', vi: 'Bạn có bao nhiêu con mèo?' },
        { en: 'How many students are in your class?', vi: 'Lớp bạn có bao nhiêu học sinh?' }
      ],
      mistake: 'Bé hay viết "How many book" (thiếu s) hoặc dùng How much cho vật đếm được.',
      tip: 'How many + đếm được (có s); How much + không đếm được (nước, tiền).'
    }
  },
  map: {
    'en-greeting': ['greeting', 'introduce'],
    'en-classroom': ['this-is', 'how-many'],
    'en-colors': ['colors', 'this-is'],
    'en-numbers-10': ['numbers', 'how-many'],
    'en-family': ['family', 'this-is'],
    'en-toys': ['this-is', 'have'],
    'en-animals': ['this-is', 'can'],
    'en-body': ['have', 'adjectives'],
    'en-food': ['like'],
    'en-like': ['like'],
    'en-actions': ['can', 'daily'],
    'en-school': ['this-is', 'where'],
    'en-house': ['there-is', 'where'],
    'en-clothes': ['wearing', 'colors'],
    'en-weather': ['weather'],
    'en-transport': ['transport'],
    'en-places': ['where', 'there-is'],
    'en-daily': ['daily', 'time'],
    'en-feelings': ['feelings'],
    'en-can': ['can'],
    'en-thisthat': ['this-that'],
    'en-preposition': ['prepositions'],
    'en-birthday': ['how-old', 'numbers'],
    'en-numbers-20': ['numbers', 'how-many'],
    'en-adjectives': ['adjectives', 'comparative'],
    'en-friends': ['introduce', 'greeting'],
    'en-nature': ['there-is', 'this-is'],
    'en-time': ['time', 'daily'],
    'en-hobbies': ['like', 'can'],
    'en-spelling': ['spelling'],
    'en-sports': ['can'],
    'en-countries': ['countries'],
    'en-jobs': ['jobs'],
    'en-days': ['days'],
    'en-shopping': ['shopping'],
    'en-health': ['health'],
    'en-festival': ['festival'],
    'en-holiday': ['past-simple', 'festival'],
    'en-comparative': ['comparative'],
    'en-past-simple': ['past-simple'],
    'en-directions': ['directions']
  }
};
