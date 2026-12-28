/* Ứng dụng tạo bài tập tiểu học - logic chính */
(() => {
  'use strict';

  // ---------- Utilities ----------
  const $ = (id) => document.getElementById(id);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => arr.map(v => [Math.random(), v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const clamp = (n,a,b) => Math.max(a, Math.min(b,n));
  const sample = (arr, n) => shuffle(arr).slice(0, n);
  const uid = () => Math.random().toString(36).slice(2,9);

  // Môn "Tư duy" là môn bổ trợ (không nằm trong chương trình 3 môn chính) dùng cho tab Tư duy.
  if(typeof SUBJECTS !== 'undefined' && SUBJECTS) SUBJECTS['tu-duy'] = 'Tư duy';

  function escapeHtml(s){
    return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  }

  const NAMES = ['An','Bình','Chi','Dũng','Hà','Hoa','Hùng','Lan','Linh','Mai','Minh','Nam','Ngọc','Quân','Trang','Tuấn','Vy','My','Khang','Bảo'];
  const OBJECTS = [
    {s:'quyển vở', unit:'quyển'}, {s:'cái bút', unit:'cái'}, {s:'viên bi', unit:'viên'},
    {s:'quả cam', unit:'quả'}, {s:'cái kẹo', unit:'cái'}, {s:'bông hoa', unit:'bông'},
    {s:'con tem', unit:'con'}, {s:'quyển truyện', unit:'quyển'}, {s:'cái bánh', unit:'cái'},
    {s:'quả táo', unit:'quả'}, {s:'hòn sỏi', unit:'hòn'}, {s:'cây bút chì', unit:'cây'}
  ];
  const name = () => pick(NAMES);
  // Hai nhân vật khác tên nhau (tránh câu vô lý kiểu "Chi có ít hơn Chi 8 cây").
  const twoNames = () => {
    const p1 = name();
    let p2 = name();
    while (p2 === p1) p2 = name();
    return [p1, p2];
  };
  const obj = () => pick(OBJECTS);

  // ---------- State ----------
  const VOCAB_EN = {
      'en-colors': [['red','đỏ'],['blue','xanh dương'],['green','xanh lá'],['yellow','vàng'],['black','đen'],['white','trắng'],['pink','hồng'],['orange','cam'],['brown','nâu'],['purple','tím']],
      'en-numbers-10': [['one','1'],['two','2'],['three','3'],['four','4'],['five','5'],['six','6'],['seven','7'],['eight','8'],['nine','9'],['ten','10']],
      'en-numbers-20': [['eleven','11'],['twelve','12'],['thirteen','13'],['fourteen','14'],['fifteen','15'],['sixteen','16'],['seventeen','17'],['eighteen','18'],['nineteen','19'],['twenty','20']],
      'en-animals': [['cat','con mèo'],['dog','con chó'],['bird','con chim'],['fish','con cá'],['rabbit','con thỏ'],['tiger','con hổ'],['lion','con sư tử'],['monkey','con khỉ'],['duck','con vịt'],['elephant','con voi']],
      'en-family': [['father','bố/cha'],['mother','mẹ'],['brother','anh/em trai'],['sister','chị/em gái'],['grandfather','ông'],['grandmother','bà'],['parents','bố mẹ'],['baby','em bé']],
      'en-food': [['rice','cơm'],['bread','bánh mì'],['milk','sữa'],['egg','trứng'],['chicken','thịt gà'],['fish','cá'],['apple','táo'],['banana','chuối'],['water','nước'],['noodles','mì/phở']],
      'en-body': [['head','đầu'],['eye','mắt'],['ear','tai'],['nose','mũi'],['mouth','miệng'],['hand','bàn tay'],['arm','cánh tay'],['leg','chân'],['foot','bàn chân'],['hair','tóc']],
      'en-classroom': [['teacher','giáo viên'],['student','học sinh'],['board','bảng'],['desk','bàn học'],['chair','ghế'],['pen','bút mực'],['pencil','bút chì'],['ruler','thước kẻ'],['eraser','cục tẩy'],['book','quyển sách']],
      'en-school': [['school','trường học'],['classroom','lớp học'],['library','thư viện'],['playground','sân chơi'],['bag','cặp sách'],['notebook','vở'],['lesson','bài học'],['homework','bài tập về nhà']],
      'en-toys': [['doll','búp bê'],['ball','quả bóng'],['car','xe ô tô đồ chơi'],['kite','con diều'],['robot','rô-bốt'],['puzzle','trò ghép hình'],['teddy bear','gấu bông'],['lego','đồ chơi lắp ráp']],
      'en-house': [['house','ngôi nhà'],['room','phòng'],['living room','phòng khách'],['bedroom','phòng ngủ'],['kitchen','nhà bếp'],['bathroom','phòng tắm'],['door','cửa'],['window','cửa sổ'],['table','cái bàn'],['chair','cái ghế']],
      'en-clothes': [['shirt','áo sơ mi'],['T-shirt','áo phông'],['dress','váy'],['pants','quần dài'],['shorts','quần ngắn'],['shoes','giày'],['hat','mũ'],['socks','tất'],['jacket','áo khoác'],['skirt','chân váy']],
      'en-weather': [['sunny','nắng'],['rainy','mưa'],['cloudy','nhiều mây'],['windy','có gió'],['hot','nóng'],['cold','lạnh'],['warm','ấm'],['cool','mát'],['stormy','có bão'],['weather','thời tiết']],
      'en-actions': [['run','chạy'],['jump','nhảy'],['walk','đi bộ'],['swim','bơi'],['sing','hát'],['dance','nhảy múa'],['read','đọc'],['write','viết'],['listen','nghe'],['speak','nói']],
      'en-jobs': [['teacher','giáo viên'],['doctor','bác sĩ'],['nurse','y tá'],['farmer','nông dân'],['worker','công nhân'],['driver','tài xế'],['police officer','cảnh sát'],['firefighter','lính cứu hỏa'],['singer','ca sĩ'],['cook','đầu bếp']],
      'en-transport': [['bike','xe đạp'],['bus','xe buýt'],['car','ô tô'],['motorbike','xe máy'],['train','tàu hỏa'],['plane','máy bay'],['boat','thuyền'],['ship','tàu thủy'],['taxi','taxi'],['truck','xe tải']],
      'en-places': [['school','trường học'],['hospital','bệnh viện'],['park','công viên'],['market','chợ'],['supermarket','siêu thị'],['zoo','sở thú'],['museum','bảo tàng'],['library','thư viện'],['beach','bãi biển'],['post office','bưu điện']],
      'en-daily': [['get up','thức dậy'],['brush teeth','đánh răng'],['have breakfast','ăn sáng'],['go to school','đi học'],['have lunch','ăn trưa'],['go home','về nhà'],['do homework','làm bài tập'],['have dinner','ăn tối'],['take a bath','tắm'],['go to bed','đi ngủ']],
      'en-hobbies': [['reading','đọc sách'],['drawing','vẽ'],['singing','hát'],['dancing','nhảy múa'],['cooking','nấu ăn'],['fishing','câu cá'],['gardening','làm vườn'],['playing football','chơi bóng đá'],['listening to music','nghe nhạc'],['watching TV','xem TV']],
      'en-sports': [['football','bóng đá'],['badminton','cầu lông'],['basketball','bóng rổ'],['swimming','bơi lội'],['volleyball','bóng chuyền'],['table tennis','bóng bàn'],['tennis','quần vợt'],['chess','cờ vua'],['running','chạy bộ'],['skipping','nhảy dây']],
      'en-nature': [['sun','mặt trời'],['moon','mặt trăng'],['star','ngôi sao'],['tree','cây'],['flower','hoa'],['river','sông'],['mountain','núi'],['sea','biển'],['rain','mưa'],['cloud','đám mây']],
      'en-countries': [['Vietnam','Việt Nam'],['England','nước Anh'],['America','nước Mỹ'],['Japan','Nhật Bản'],['Korea','Hàn Quốc'],['China','Trung Quốc'],['Thailand','Thái Lan'],['France','Pháp'],['Australia','Úc'],['Singapore','Singapore']],
      'en-feelings': [['happy','vui'],['sad','buồn'],['angry','tức giận'],['tired','mệt'],['scared','sợ hãi'],['excited','háo hức'],['surprised','ngạc nhiên'],['hungry','đói'],['thirsty','khát'],['fine','khỏe/ổn']],
      'en-friends': [['best friend','bạn thân'],['friendly','thân thiện'],['kind','tốt bụng'],['funny','vui tính'],['clever','thông minh'],['shy','nhút nhát'],['nice','tử tế'],['classmate','bạn cùng lớp'],['share','chia sẻ'],['help','giúp đỡ']],
      'en-days': [['Monday','thứ Hai'],['Tuesday','thứ Ba'],['Wednesday','thứ Tư'],['Thursday','thứ Năm'],['Friday','thứ Sáu'],['Saturday','thứ Bảy'],['Sunday','Chủ nhật'],['weekend','cuối tuần'],['week','tuần'],['today','hôm nay']],
      'en-time': [['o\'clock','giờ đúng'],['morning','buổi sáng'],['afternoon','buổi chiều'],['evening','buổi tối'],['night','ban đêm'],['breakfast','bữa sáng'],['lunch','bữa trưa'],['dinner','bữa tối'],['early','sớm'],['late','muộn']],
      'en-holiday': [['holiday','kỳ nghỉ'],['summer','mùa hè'],['travel','du lịch'],['beach','bãi biển'],['hotel','khách sạn'],['souvenir','quà lưu niệm'],['camera','máy ảnh'],['suitcase','va li'],['trip','chuyến đi'],['visit','thăm']],
      'en-festival': [['festival','lễ hội'],['Tet','Tết'],['Christmas','Giáng sinh'],['lantern','đèn lồng'],['firework','pháo hoa'],['parade','diễu hành'],['costume','trang phục'],['traditional','truyền thống'],['celebrate','tổ chức/kỷ niệm'],['gift','món quà']],
      'en-health': [['healthy','khỏe mạnh'],['headache','đau đầu'],['toothache','đau răng'],['stomachache','đau bụng'],['fever','sốt'],['cough','ho'],['medicine','thuốc'],['rest','nghỉ ngơi'],['should','nên'],['sore throat','đau họng']],
      'en-directions': [['left','bên trái'],['right','bên phải'],['straight','thẳng'],['turn','rẽ'],['corner','góc phố'],['traffic light','đèn giao thông'],['crossroad','ngã tư'],['near','gần'],['far','xa'],['opposite','đối diện']],
      'en-comparative': [['bigger','to hơn'],['smaller','nhỏ hơn'],['taller','cao hơn'],['shorter','thấp hơn'],['faster','nhanh hơn'],['slower','chậm hơn'],['older','lớn tuổi hơn'],['younger','trẻ hơn'],['stronger','khỏe hơn'],['better','tốt hơn']],
      'en-greeting': [['hello','xin chào'],['hi','chào'],['good morning','chào buổi sáng'],['good afternoon','chào buổi chiều'],['goodbye','tạm biệt'],['name','tên'],['meet','gặp gỡ'],['again','lại'],['welcome','chào mừng'],['fine','khỏe'],['thank you','cảm ơn'],['sorry','xin lỗi']],
      'en-like': [['like','thích'],['love','yêu'],['enjoy','thưởng thức'],['hate','ghét'],['dislike','không thích'],['favorite','ưa thích nhất'],['delicious','ngon miệng'],['want','muốn'],['prefer','thích hơn'],['favorite food','món ăn yêu thích']],
      'en-can': [['can','có thể'],['cannot','không thể'],['swim','bơi'],['fly','bay'],['sing','hát'],['dance','nhảy múa'],['ride','đi/cưỡi'],['draw','vẽ'],['cook','nấu ăn'],['play','chơi']],
      'en-thisthat': [['this','cái này'],['that','cái kia'],['these','những cái này'],['those','những cái kia'],['here','ở đây'],['there','ở đó'],['over there','ở kia'],['near here','gần đây'],['books','những quyển sách'],['pens','những cái bút']],
      'en-preposition': [['in','ở trong'],['on','ở trên'],['under','ở dưới'],['behind','phía sau'],['in front of','phía trước'],['next to','bên cạnh'],['between','ở giữa'],['above','phía trên'],['over','phía trên/bên kia'],['below','phía dưới'],['inside','bên trong'],['outside','bên ngoài']],
      'en-birthday': [['birthday','sinh nhật'],['cake','bánh kem'],['candle','nến'],['gift','quà tặng'],['party','bữa tiệc'],['card','tấm thiệp'],['balloon','bóng bay'],['invite','mời'],['age','tuổi'],['wish','điều ước / lời chúc'],['blow out','thổi tắt'],['present','món quà']],
      'en-adjectives': [['tall','cao'],['short','thấp/ngắn'],['big','to'],['small','nhỏ'],['long','dài'],['old','già/cũ'],['young','trẻ'],['strong','khỏe/mạnh'],['weak','yếu'],['thin','gầy/mỏng'],['beautiful','đẹp'],['pretty','xinh'],['fast','nhanh'],['slow','chậm'],['heavy','nặng'],['light','nhẹ']],
      'en-spelling': [['name','tên'],['cat','con mèo'],['book','quyển sách'],['friend','bạn'],['school','trường học'],['banana','quả chuối'],['beautiful','đẹp'],['letter','chữ cái'],['spell','đánh vần'],['alphabet','bảng chữ cái'],['pencil','bút chì'],['teacher','giáo viên']],
      'en-shopping': [['buy','mua'],['sell','bán'],['price','giá'],['cheap','rẻ'],['expensive','đắt'],['money','tiền'],['change','tiền thừa'],['customer','khách hàng'],['shop','cửa hàng'],['thousand','nghìn'],['supermarket','siêu thị'],['market','chợ'],['shopping','mua sắm'],['dollar','đô la'],['cost','có giá']],
      'en-past-simple': [['went','đã đi'],['came','đã đến'],['saw','đã thấy'],['ate','đã ăn'],['had','đã có'],['did','đã làm'],['played','đã chơi'],['watched','đã xem'],['visited','đã thăm'],['bought','đã mua'],['was','đã là / đã ở'],['were','đã là / đã ở (số nhiều)'],['ran','đã chạy'],['sang','đã hát'],['wrote','đã viết'],['slept','đã ngủ']]
    };

  // Nhãn tiếng Việt cho từng nhóm từ vựng (dùng làm tên kỹ năng trong phần nhận xét kết quả).
  const VOCAB_LABEL = {
    'en-colors':'Màu sắc', 'en-numbers-10':'Số đếm 1–10', 'en-numbers-20':'Số đếm 11–20', 'en-animals':'Con vật',
    'en-family':'Gia đình', 'en-food':'Đồ ăn, thức uống', 'en-body':'Bộ phận cơ thể', 'en-classroom':'Đồ dùng học tập',
    'en-school':'Trường học', 'en-toys':'Đồ chơi', 'en-house':'Nhà cửa', 'en-clothes':'Trang phục',
    'en-weather':'Thời tiết', 'en-actions':'Hoạt động', 'en-jobs':'Nghề nghiệp', 'en-transport':'Giao thông',
    'en-places':'Địa điểm', 'en-daily':'Thói quen hằng ngày', 'en-hobbies':'Sở thích', 'en-sports':'Thể thao',
    'en-nature':'Thiên nhiên', 'en-countries':'Quốc gia', 'en-feelings':'Cảm xúc', 'en-friends':'Bạn bè',
    'en-days':'Ngày trong tuần', 'en-time':'Thời gian', 'en-holiday':'Kỳ nghỉ', 'en-festival':'Lễ hội',
    'en-health':'Sức khỏe', 'en-directions':'Chỉ đường', 'en-comparative':'So sánh',
    'en-greeting':'Chào hỏi', 'en-like':'Mẫu câu I like...', 'en-can':'Mẫu câu Can...', 'en-thisthat':'This / That',
    'en-preposition':'Giới từ chỉ vị trí', 'en-birthday':'Sinh nhật và tuổi', 'en-adjectives':'Tính từ miêu tả',
    'en-spelling':'Đánh vần tiếng Anh', 'en-shopping':'Mua sắm', 'en-past-simple':'Thì quá khứ đơn'
  };

  const state = {
    grade: 2,
    subject: 'toan',
    mode: 'week',
    week: 27,
    topic: '',
    count: 15,
    level: 'mixed',
    paperKind: 'subject', // 'subject' | 'thinking'
    thinking: { grade: 2, group: 'mix', level: 'mixed', count: 10 },
    lastQuestions: []
  };

  // ---------- Curriculum access ----------
  function getSubjectData(grade, subject){
    return (CURRICULUM[String(grade)] || {})[subject] || null;
  }
  function getWeekEntry(grade, subject, week){
    const sd = getSubjectData(grade, subject);
    if(!sd) return null;
    return sd.weeks[String(week)] || null;
  }
  function getTopics(grade, subject){
    return (TOPICS[String(grade)] || {})[subject] || [];
  }
  function weeksForMode(mode, week){
    if(mode === 'week') return [week];
    if(mode === 'exam-hk1') return range(1, 18);
    if(mode === 'exam-hk2') return range(19, 35);
    if(mode === 'exam-cuoi-nam') return range(1, 35);
    return [week];
  }
  function range(a,b){ const r=[]; for(let i=a;i<=b;i++) r.push(i); return r; }

  function getFocusTags(){
    const {grade, subject, mode, week, topic} = state;
    if(mode === 'topic'){
      // 1) Bảng ánh xạ chủ đề -> tag kiến thức (data/topic-map.js)
      const map = (typeof TOPIC_TAG_MAP !== 'undefined' && TOPIC_TAG_MAP[grade + '|' + subject]) || null;
      const entry = map ? map[normalize(topic)] : null;
      if(entry && Array.isArray(entry.tags) && entry.tags.length){
        return {tags: entry.tags.slice(), focus: (topic || 'Chủ đề') + ': ' + entry.focus};
      }
      // 2) Dự phòng: tìm tuần có tên chủ đề gần giống
      const sd = getSubjectData(grade, subject);
      if(sd){
        const nt = normalize(topic);
        const match = Object.values(sd.weeks).find(w => {
          const nw = normalize(w.topic);
          return nw && nt && (nw.includes(nt) || nt.includes(nw));
        });
        if(match) return {tags: match.tags.slice(), focus: match.topic + ': ' + match.summary};
      }
      // 3) Dự phòng cuối: gom toàn bộ tag của môn
      const all = collectTagsFromWeeks(grade, subject, range(1,35));
      return {tags: all.length?all:['generic'], focus: (topic || 'Luyện tập theo chủ đề') + ': tổng hợp kiến thức lớp ' + grade + '.'};
    }
    const weeks = weeksForMode(mode, week);
    const tags = collectTagsFromWeeks(grade, subject, weeks);
    const focus = buildFocusText(grade, subject, mode, weeks);
    return {tags: tags.length?tags:['generic'], focus};
  }

  function collectTagsFromWeeks(grade, subject, weeks){
    const sd = getSubjectData(grade, subject);
    if(!sd) return [];
    const set = [];
    weeks.forEach(w => {
      const e = sd.weeks[String(w)];
      if(e && e.tags) e.tags.forEach(t => { if(!set.includes(t)) set.push(t); });
    });
    return set;
  }

  function buildFocusText(grade, subject, mode, weeks){
    const sd = getSubjectData(grade, subject);
    if(!sd) return 'Luyện tập tổng hợp.';
    if(mode === 'week'){
      const e = sd.weeks[String(weeks[0])];
      return e ? (e.topic + '. ' + e.summary) : 'Luyện tập theo tuần.';
    }
    // exam modes: summarize key topics (deterministic pick so preview & worksheet match)
    const names = [];
    weeks.forEach(w => { const e = sd.weeks[String(w)]; if(e && !/Ôn tập|Kiểm tra|Luyện đề|Ôn vui|Ôn thi/i.test(e.topic)) names.push(e.topic); });
    const picked = [];
    if(names.length <= 5) picked.push(...names);
    else {
      for(let i=0;i<5;i++){
        const idx = Math.round(i * (names.length - 1) / 4);
        if(!picked.includes(names[idx])) picked.push(names[idx]);
      }
    }
    const label = mode === 'exam-hk1' ? 'Ôn thi Học kỳ 1' : mode === 'exam-hk2' ? 'Ôn thi Học kỳ 2' : 'Ôn tập cuối năm';
    return label + ': ' + (picked.join('; ') || 'tổng hợp kiến thức đã học') + '.';
  }

  function normalize(s){
    return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
  }

  // ---------- Question generators ----------
  // Each generator returns {text, answer, hint, skill}
  function makeMathGenerators(){
    const G = {};

    const add = (max, carryMode) => () => {
      let a,b;
      const minA = max>=1000 ? Math.floor(max*0.1) : 1;
      for(let t=0;t<80;t++){
        a = randInt(minA, max-1); b = randInt(minA, max-a);
        if(b < 1) { b = randInt(1, max-a); }
        const ones = (a%10)+(b%10);
        const tens = (Math.floor(a/10)%10)+(Math.floor(b/10)%10);
        if(carryMode==='carry' && max>=1000){
          // với số đến 1000: có nhớ khi hàng đơn vị hoặc hàng chục có nhớ
          if(ones < 10 && tens < 10) continue;
        } else if(carryMode==='carry' && ones < 10) continue;
        if(carryMode==='nocarry' && ones >= 10) continue;
        if(carryMode==='nocarry' && tens >= 10 && max>=100) continue;
        if(carryMode==='nocarry' && max>=1000 && (Math.floor(a/100)%10 + Math.floor(b/100)%10) >= 10) continue;
        break;
      }
      return {text:`Tính: ${a} + ${b} = ?`, answer:`${a + b}`, skill:'Phép cộng'};
    };
    const sub = (max, carryMode) => () => {
      let a,b;
      const minA = max>=1000 ? Math.floor(max*0.2) : 2;
      for(let t=0;t<80;t++){
        a = randInt(minA, max); b = randInt(Math.max(1, Math.floor(minA/2)), a-1);
        const onesA=a%10, onesB=b%10, tensA=Math.floor(a/10)%10, tensB=Math.floor(b/10)%10;
        if(carryMode==='carry' && max>=1000){
          // có nhớ (mượn) khi hàng đơn vị hoặc hàng chục phải mượn
          const borrowOnes = onesA < onesB;
          if(!(borrowOnes || (tensA - (borrowOnes ? 1 : 0)) < tensB)) continue;
        } else if(carryMode==='carry' && onesA >= onesB) continue;
        if(carryMode==='nocarry' && onesA < onesB) continue;
        if(carryMode==='nocarry' && tensA < tensB && max>=100) continue;
        break;
      }
      return {text:`Tính: ${a} - ${b} = ?`, answer:`${a - b}`, skill:'Phép trừ'};
    };

    G['add-10'] = add(10,'any');
    G['sub-10'] = sub(10,'any');
    G['add-20'] = add(20,'any');
    G['sub-20'] = sub(20,'any');
    G['add-100-nc'] = add(100,'nocarry');
    G['sub-100-nc'] = sub(100,'nocarry');
    G['add-100-c'] = add(100,'carry');
    G['sub-100-c'] = sub(100,'carry');
    G['add-1000-nc'] = add(1000,'nocarry');
    G['sub-1000-nc'] = sub(1000,'nocarry');
    G['add-1000-c'] = add(1000,'carry');
    G['sub-1000-c'] = sub(1000,'carry');
    G['add-10000'] = add(10000,'any');
    G['sub-10000'] = sub(10000,'any');
    G['mul-10000-1'] = () => {
      const a = randInt(1000, 9999);
      const b = randInt(2, 9);
      return {text:`Tính: ${a} × ${b} = ?`, answer:`${a * b}`, skill:'Nhân số có bốn chữ số với số có một chữ số'};
    };
    G['div-10000-1'] = () => {
      const b = randInt(2, 9);
      let a = 0, q = 0, r = 0;
      for(let t = 0; t < 40; t++){
        a = randInt(1000, 9999);
        q = Math.floor(a / b);
        r = a % b;
        if(r > 0) break;
      }
      if(r === 0){
        a = b * q; // chia hết
        return {text:`Tính: ${a} : ${b} = ?`, answer:`${q}`, skill:'Chia số có bốn chữ số cho số có một chữ số'};
      }
      return {text:`Tính: ${a} : ${b} = ?`, answer:`${q} dư ${r}`, skill:'Chia số có bốn chữ số cho số có một chữ số'};
    };

    G['count-10'] = () => {
      const dir = Math.random() < 0.5 ? 'sau' : 'trước';
      if(Math.random() < 0.4){
        const n = randInt(1,10);
        return {text:`Số liền ${dir} của ${n} là số mấy?`, answer:`${dir === 'sau' ? n + 1 : n - 1}`, skill:'Đếm số'};
      }
      const start = randInt(1,7);
      const seq = [start, start + 1, start + 2];
      const miss = Math.random() < 0.5 ? 1 : 2;
      const ans = seq[miss];
      seq[miss] = '...';
      return {text:`Điền số còn thiếu: ${seq.join(', ')}`, answer:`${ans}`, skill:'Đếm số'};
    };
    G['count-20'] = () => { const n=randInt(10,19); return {text:`Số liền sau của ${n} là: ...\nSố liền trước của ${n} là: ...`, answer:`Liền sau: ${n+1}; Liền trước: ${n-1}`, skill:'Số đến 20'}; };
    G['order-10'] = () => { const a=randInt(1,7); const arr=[a,a+1,a+2,a+3].map(String); const miss=randInt(0,3); const ans=arr[miss]; arr[miss]='...'; return {text:`Điền số còn thiếu: ${arr.join(', ')}`, answer:ans, skill:'Thứ tự số'}; };
    G['compare-10'] = () => { const a=randInt(0,10), b=randInt(0,10); return {text:`Điền dấu >, < hoặc = vào chỗ chấm:  ${a} .... ${b}`, answer: a>b?`${a} > ${b}`:a<b?`${a} < ${b}`:`${a} = ${b}`, skill:'So sánh'}; };
    G['compare-100'] = () => { const a=randInt(10,99), b=randInt(10,99); return {text:`Điền dấu >, < hoặc =:  ${a} .... ${b}`, answer: a>b?`${a} > ${b}`:a<b?`${a} < ${b}`:`${a} = ${b}`, skill:'So sánh'}; };
    G['compare-1000'] = () => { const a=randInt(100,999), b=randInt(100,999); return {text:`Điền dấu >, < hoặc =:  ${a} .... ${b}`, answer: a>b?`${a} > ${b}`:a<b?`${a} < ${b}`:`${a} = ${b}`, skill:'So sánh'}; };
    G['compare-10000'] = () => { const a=randInt(1000,9999), b=randInt(1000,9999); return {text:`Điền dấu >, < hoặc =:  ${a} .... ${b}`, answer: a>b?`${a} > ${b}`:a<b?`${a} < ${b}`:`${a} = ${b}`, skill:'So sánh'}; };
    G['compare-large'] = () => { const a=randInt(10000,999999), b=randInt(10000,999999); return {text:`Điền dấu >, < hoặc =:  ${a.toLocaleString('vi-VN')} .... ${b.toLocaleString('vi-VN')}`, answer: a>b?'>':a<b?'<':'=', skill:'So sánh'}; };

    G['decompose-10'] = () => { const n=randInt(4,10); const a=randInt(1,n-1); return {text:`Điền số thích hợp: ${n} = ${a} + ...`, answer:`${n-a}`, skill:'Tách gộp số'}; };
    G['place-20'] = () => { const n=randInt(11,19); return {text:`Số ${n} gồm ... chục và ... đơn vị.`, answer:`1 chục và ${n-10} đơn vị`, skill:'Chục và đơn vị'}; };
    G['place-100'] = () => { const n=randInt(10,99); const t=Math.floor(n/10), o=n%10; return {text:`Số ${n} gồm ... chục và ... đơn vị.`, answer:`${t} chục và ${o} đơn vị`, skill:'Cấu tạo số'}; };
    G['place-1000'] = () => { const n=randInt(100,999); const h=Math.floor(n/100), t=Math.floor((n%100)/10), o=n%10; return {text:`Số ${n} gồm ... trăm, ... chục và ... đơn vị.`, answer:`${h} trăm, ${t} chục và ${o} đơn vị`, skill:'Cấu tạo số'}; };
    G['count-100'] = () => { const base=randInt(1,9)*10; return {text:`Viết các số tròn chục từ ${base} đến ${Math.min(base+40,100)}: ...`, answer: range(base/10, Math.min(base/10+4,10)).map(x=>x*10).join(', '), skill:'Đếm số'}; };
    G['count-1000'] = () => { const n=randInt(100,998); return {text:`Viết số liền trước và liền sau của ${n}.`, answer:`Liền trước: ${n-1}; Liền sau: ${n+1}`, skill:'Số đến 1000'}; };
    G['count-10000'] = () => { const n=randInt(1000,9998); return {text:`Số liền trước của ${n} là ..., số liền sau của ${n} là ...`, answer:`${n-1} và ${n+1}`, skill:'Số đến 10000'}; };
    G['large-numbers'] = () => { const n=randInt(10000,999999); return {text:`Đọc số sau và cho biết chữ số hàng nghìn là chữ số nào: ${n.toLocaleString('vi-VN')}`, answer:`Chữ số hàng nghìn là ${Math.floor(n/1000)%10}`, skill:'Số tự nhiên'}; };

    G['missing-10'] = () => { const a=randInt(1,9); const b=randInt(1,10-a); return {text:`Điền số thích hợp: ${a} + ... = ${a+b}`, answer:`${b}`, skill:'Tìm số còn thiếu'}; };
    G['missing-20'] = () => { const a=randInt(1,15); const b=randInt(1,20-a); if(Math.random()<0.5) return {text:`Điền số thích hợp: ${a} + ... = ${a+b}`, answer:`${b}`, skill:'Tìm số còn thiếu'}; return {text:`Điền số thích hợp: ${a+b} - ... = ${a}`, answer:`${b}`, skill:'Tìm số còn thiếu'}; };
    G['missing-100'] = () => { const a=randInt(10,80); const b=randInt(5,99-a); if(Math.random()<0.5) return {text:`Tìm số còn thiếu: ${a} + ... = ${a+b}`, answer:`${b}`, skill:'Tìm số còn thiếu'}; const s=a+b; return {text:`Tìm số còn thiếu: ${s} - ... = ${a}`, answer:`${b}`, skill:'Tìm số còn thiếu'}; };

    function wordAdd(max){ return () => { const a=randInt(2,Math.max(3,Math.floor(max*0.6))); const b=randInt(1,Math.max(2,Math.floor(max*0.4))); const p=name(), o=obj(); return {text:`${p} có ${a} ${o.s}. Mẹ cho ${p} thêm ${b} ${o.s} nữa. Hỏi ${p} có tất cả bao nhiêu ${o.s}?`, answer:`${a} + ${b} = ${a+b} (${o.unit}). Đáp số: ${a+b} ${o.s}.`, skill:'Toán có lời văn'}; }; }
    function wordSub(max){ return () => { const a=randInt(5,Math.max(6,max)); const b=randInt(1,a-1); const p=name(), o=obj(); return {text:`${p} có ${a} ${o.s}. ${p} cho bạn ${b} ${o.s}. Hỏi ${p} còn lại bao nhiêu ${o.s}?`, answer:`${a} - ${b} = ${a-b} (${o.unit}). Đáp số: ${a-b} ${o.s}.`, skill:'Toán có lời văn'}; }; }
    G['word-add-10'] = wordAdd(10); G['word-sub-10'] = wordSub(10);
    G['word-add-20'] = wordAdd(20); G['word-sub-20'] = wordSub(20);
    G['word-add-100'] = wordAdd(100); G['word-sub-100'] = wordSub(100);
    G['word-add-1000'] = () => { const a=randInt(100,700); const b=randInt(50,999-a); const p=name(), o=obj(); return {text:`Một cửa hàng buổi sáng bán được ${a} ${o.s}, buổi chiều bán được ${b} ${o.s}. Hỏi cả ngày cửa hàng bán được bao nhiêu ${o.s}?`, answer:`${a} + ${b} = ${a+b} (${o.unit}). Đáp số: ${a+b} ${o.s}.`, skill:'Toán có lời văn'}; };

    G['word-more-less'] = () => {
      const a = randInt(10,60); const d = randInt(2,20);
      const [p1, p2] = twoNames();
      const o = obj();
      if(Math.random()<0.5){
        return {text:`${p1} có ${a} ${o.s}. ${p2} có nhiều hơn ${p1} ${d} ${o.s}. Hỏi ${p2} có bao nhiêu ${o.s}?`, answer:`${a} + ${d} = ${a+d} (${o.unit}). Đáp số: ${a+d} ${o.s}.`, skill:'Nhiều hơn/ít hơn'};
      } else {
        return {text:`${p1} có ${a} ${o.s}. ${p2} có ít hơn ${p1} ${d} ${o.s}. Hỏi ${p2} có bao nhiêu ${o.s}?`, answer:`${a} - ${d} = ${a-d} (${o.unit}). Đáp số: ${a-d} ${o.s}.`, skill:'Nhiều hơn/ít hơn'};
      }
    };

    G['mul-intro'] = () => { const a=randInt(2,5), n=randInt(2,4); const terms=Array(n).fill(a).join(' + '); return {text:`Viết phép cộng sau thành phép nhân rồi tính: ${terms} = ?`, answer:`${a} x ${n} = ${a*n}`, skill:'Ý nghĩa phép nhân'}; };
    const mulTable = (n) => () => { const b=randInt(1,10); return {text:`Tính: ${n} × ${b} = ?`, answer:`${n*b}`, skill:`Bảng nhân ${n}`}; };
    const divTable = (n) => () => { const b=randInt(1,10); return {text:`Tính: ${n*b} : ${n} = ?`, answer:`${b}`, skill:`Bảng chia ${n}`}; };
    [2,3,4,5,6,7,8,9].forEach(n=>{ G[`mul-${n}`]=mulTable(n); G[`div-${n}`]=divTable(n); });
    G['div-intro'] = () => { const n=randInt(2,5), b=randInt(2,5); return {text:`Có ${n*b} cái kẹo chia đều cho ${n} bạn. Hỏi mỗi bạn được mấy cái kẹo?`, answer:`${n*b} : ${n} = ${b} (cái). Đáp số: ${b} cái kẹo.`, skill:'Ý nghĩa phép chia'}; };

    G['mul-times'] = () => { const a=randInt(3,12), k=randInt(2,6); const [p1, p2] = twoNames(), o=obj(); return {text:`${p1} có ${a} ${o.s}. Số ${o.s} của ${p2} gấp ${k} lần số ${o.s} của ${p1}. Hỏi ${p2} có bao nhiêu ${o.s}?`, answer:`${a} x ${k} = ${a*k} (${o.unit}). Đáp số: ${a*k} ${o.s}.`, skill:'Gấp một số lên nhiều lần'}; };
    G['div-times'] = () => { const k=randInt(2,6), b=randInt(2,10), a=b*k; const [p1, p2] = twoNames(), o=obj(); return {text:`${p1} có ${a} ${o.s}. Số ${o.s} của ${p1} giảm đi ${k} lần thì bằng số ${o.s} của ${p2}. Hỏi ${p2} có bao nhiêu ${o.s}?`, answer:`${a} : ${k} = ${b} (${o.unit}). Đáp số: ${b} ${o.s}.`, skill:'Giảm đi một số lần'}; };

    G['find-x'] = () => {
      const kind = randInt(1,4);
      const a = randInt(10,99);
      const b = randInt(10,99);
      const sumv = a + b;
      if (kind === 1) return {text: `Tìm x: x + ${b} = ${sumv}`, answer: `x = ${sumv} - ${b} = ${a}`, skill: 'Tìm thành phần chưa biết'};
      if (kind === 2) return {text: `Tìm x: ${a} + x = ${sumv}`, answer: `x = ${sumv} - ${a} = ${b}`, skill: 'Tìm thành phần chưa biết'};
      if (kind === 3) return {text: `Tìm x: x - ${b} = ${a}`, answer: `x = ${a} + ${b} = ${sumv}`, skill: 'Tìm thành phần chưa biết'};
      return {text: `Tìm x: ${sumv} - x = ${a}`, answer: `x = ${sumv} - ${a} = ${b}`, skill: 'Tìm thành phần chưa biết'};
    };

    G['expression-2'] = () => {
      const a = randInt(20, 120);
      const b = randInt(2, 9);
      const c = randInt(2, 9);
      if (Math.random() < 0.5) return {text: `Tính giá trị biểu thức: ${a} + ${b} × ${c} = ?`, answer: `${a} + ${b * c} = ${a + b * c}`, skill: 'Tính giá trị biểu thức'};
      return {text: `Tính giá trị biểu thức: ${a} - ${b} × ${c} = ?`, answer: `${a} - ${b * c} = ${a - b * c}`, skill: 'Tính giá trị biểu thức'};
    };
    G['expression-bracket'] = () => { const a=randInt(20,90), b=randInt(10,50), c=randInt(2,9); return {text:`Tính giá trị biểu thức: (${a} + ${b}) × ${c} = ?`, answer:`${a+b} × ${c} = ${(a+b)*c}`, skill:'Biểu thức có ngoặc'}; };

    G['word-2step'] = () => { const a=randInt(10,40), b=randInt(5,30), c=randInt(2,10); const o=obj(), p=name(); return {text:`${p} có ${a} ${o.s}. Bạn cho thêm ${b} ${o.s}, sau đó ${p} tặng em ${c} ${o.s}. Hỏi ${p} còn lại bao nhiêu ${o.s}?`, answer:`${a} + ${b} = ${a+b}; ${a+b} - ${c} = ${a+b-c} (${o.unit}). Đáp số: ${a+b-c} ${o.s}.`, skill:'Bài toán 2 bước tính'}; };

    G['compare'] = G['compare-100'];
    G['place-value'] = G['place-100'];

    G['measure-cm'] = () => { const a=randInt(2,15), b=randInt(1,10); return {text:`Đoạn thẳng AB dài ${a} cm, đoạn thẳng BC dài ${b} cm. Hỏi cả hai đoạn thẳng dài bao nhiêu xăng-ti-mét?`, answer:`${a} + ${b} = ${a+b} (cm). Đáp số: ${a+b} cm.`, skill:'Đo độ dài'}; };
    G['measure-dm-m'] = () => { const m=randInt(1,5), dm=randInt(1,9); if(Math.random()<0.5) return {text:`Đổi: ${m} m = ... dm`, answer:`${m*10} dm`, skill:'Đổi đơn vị đo'}; return {text:`Đổi: ${m} m ${dm} dm = ... dm`, answer:`${m*10+dm} dm`, skill:'Đổi đơn vị đo'}; };
    G['measure-kg'] = () => { const a=randInt(2,20), b=randInt(1,15); return {text:`Một bao gạo nặng ${a} kg, một bao ngô nặng ${b} kg. Hỏi cả hai bao nặng bao nhiêu ki-lô-gam?`, answer:`${a} + ${b} = ${a+b} (kg). Đáp số: ${a+b} kg.`, skill:'Ki-lô-gam'}; };
    G['measure-mm-g'] = () => { if(Math.random()<0.5){ const cm=randInt(2,9), mm=randInt(1,9); return {text:`Đổi: ${cm} cm ${mm} mm = ... mm`, answer:`${cm*10+mm} mm`, skill:'Đổi đơn vị đo'};} const kg=randInt(1,5); return {text:`Đổi: ${kg} kg = ... g`, answer:`${kg*1000} g`, skill:'Đổi đơn vị đo'}; };

    G['time-hour'] = () => { const h=randInt(1,12); return {text:`Đồng hồ chỉ ${h} giờ đúng. Kim ngắn chỉ số mấy, kim dài chỉ số mấy?`, answer:`Kim ngắn chỉ số ${h}, kim dài chỉ số 12.`, skill:'Xem đồng hồ'}; };
    G['time-minute'] = () => { const h=randInt(1,11), m=pick([15,30,45]); const mText=m===30?'30 phút (giờ rưỡi)':`${m} phút`; return {text:`Đồng hồ chỉ ${h} giờ ${mText}. Sau 15 phút nữa đồng hồ chỉ mấy giờ mấy phút?`, answer: (m+15===60)?`${h+1} giờ đúng`:`${h} giờ ${m+15} phút`, skill:'Giờ - phút'}; };
    G['time-calendar'] = () => { const d=randInt(1,23), m=randInt(1,12); return {text:`Hôm nay là ngày ${d} tháng ${m}. Hỏi 5 ngày nữa là ngày mấy tháng ${m}?`, answer:`Ngày ${d+5} tháng ${m}`, skill:'Ngày - tháng'}; };
    G['weekday'] = () => { const days=['thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy','Chủ nhật']; const i=randInt(0,6); if(Math.random()<0.5) return {text:`Hôm nay là ${days[i]}. Hỏi ngày mai là thứ mấy?`, answer: days[(i+1)%7], skill:'Ngày trong tuần'}; return {text:`Hôm nay là ${days[i]}. Hỏi hôm qua là thứ mấy?`, answer: days[(i+6)%7], skill:'Ngày trong tuần'}; };

    G['shapes'] = () => { return {text:`Trong các hình sau, hình nào có 4 cạnh bằng nhau và 4 góc vuông: hình tròn, hình tam giác, hình vuông, hình chữ nhật?`, answer:`Hình vuông.`, skill:'Nhận biết hình'}; };
    G['geometry-line'] = () => { return {text:`Vẽ (hoặc nêu tên) một đoạn thẳng AB. Đoạn thẳng khác với đường thẳng ở điểm nào?`, answer:`Đoạn thẳng có hai điểm đầu mút (A và B), còn đường thẳng kéo dài vô tận về hai phía.`, skill:'Đoạn thẳng - đường thẳng'}; };
    G['geometry-angle'] = () => { return {text:`Góc vuông là góc như thế nào? Dùng ê-ke để kiểm tra một góc, em làm ra sao?`, answer:`Góc vuông là góc bằng góc của ê-ke. Đặt đỉnh góc vuông của ê-ke trùng đỉnh góc cần kiểm tra, nếu hai cạnh trùng nhau thì đó là góc vuông.`, skill:'Góc vuông'}; };
    G['shapes-3d'] = () => { return {text:`Kể tên 2 đồ vật trong thực tế có dạng khối hộp chữ nhật và 2 đồ vật có dạng khối cầu.`, answer:`Khối hộp chữ nhật: hộp sữa, hộp quà, tủ lạnh... Khối cầu: quả bóng, viên bi, quả cam...`, skill:'Hình khối'}; };
    G['shapes-3d-2'] = () => { return {text:`Khối lập phương có bao nhiêu mặt, bao nhiêu đỉnh, bao nhiêu cạnh?`, answer:`Khối lập phương có 6 mặt, 8 đỉnh, 12 cạnh.`, skill:'Khối lập phương'}; };

    G['money'] = () => { const a=pick([1000,2000,5000,10000,20000]); const b=pick([1000,2000,5000,10000]); return {text:`Mẹ đưa ${a.toLocaleString('vi-VN')} đồng để mua bánh, bánh giá ${b.toLocaleString('vi-VN')} đồng. Hỏi cô bán hàng trả lại bao nhiêu tiền?`, answer:`${a.toLocaleString('vi-VN')} - ${b.toLocaleString('vi-VN')} = ${(a-b).toLocaleString('vi-VN')} (đồng). Đáp số: ${(a-b).toLocaleString('vi-VN')} đồng.`, skill:'Tiền Việt Nam'}; };
    G['money-large'] = () => { const b=randInt(1,5)*10000; const a=b+randInt(1,4)*10000; return {text:`An có ${a.toLocaleString('vi-VN')} đồng. An mua một quyển sách giá ${b.toLocaleString('vi-VN')} đồng. Hỏi An còn lại bao nhiêu tiền?`, answer:`${(a-b).toLocaleString('vi-VN')} đồng.`, skill:'Tiền Việt Nam'}; };

    G['stats'] = () => { const [a,b,c] = sample(range(3,15),3); return {text:`Lớp 2A có ${a} bạn thích táo, ${b} bạn thích cam, ${c} bạn thích chuối.\n a) Loại quả nào được nhiều bạn thích nhất?\n b) Có tất cả bao nhiêu bạn tham gia khảo sát?`, answer:`a) ${['Táo','Cam','Chuối'][[a,b,c].indexOf(Math.max(a,b,c))]}. b) ${a}+${b}+${c} = ${a+b+c} (bạn).`, skill:'Thống kê'}; };
    G['stats-table'] = () => { const [a,b,c] = sample(range(5,25),3); return {text:`Một bảng thống kê số cây trồng được: Lớp 3A: ${a} cây, Lớp 3B: ${b} cây, Lớp 3C: ${c} cây.\n a) Lớp nào trồng nhiều cây nhất?\n b) Cả ba lớp trồng được bao nhiêu cây?`, answer:`a) ${['Lớp 3A','Lớp 3B','Lớp 3C'][[a,b,c].indexOf(Math.max(a,b,c))]}. b) ${a+b+c} cây.`, skill:'Bảng thống kê'}; };

    G['perimeter'] = () => { const a=randInt(3,15), b=randInt(3,15), c=randInt(3,15); return {text:`Tính chu vi hình tam giác có độ dài các cạnh là ${a} cm, ${b} cm và ${c} cm.`, answer:`${a} + ${b} + ${c} = ${a+b+c} (cm). Đáp số: ${a+b+c} cm.`, skill:'Chu vi'}; };
    G['area-rect'] = () => { const a=randInt(3,12), b=randInt(2,10); return {text:`Một hình chữ nhật có chiều dài ${a} cm, chiều rộng ${b} cm. Tính diện tích hình chữ nhật đó.`, answer:`${a} × ${b} = ${a*b} (cm²). Đáp số: ${a*b} cm².`, skill:'Diện tích HCN'}; };
    G['area-square'] = () => { const a=randInt(2,12); return {text:`Một hình vuông có cạnh dài ${a} cm. Tính diện tích hình vuông đó.`, answer:`${a} × ${a} = ${a*a} (cm²). Đáp số: ${a*a} cm².`, skill:'Diện tích hình vuông'}; };
    G['area-cm2'] = () => { const a=randInt(2,8), b=randInt(2,8); return {text:`Một hình chữ nhật được chia thành các ô vuông 1 cm². Hình có ${a} hàng và ${b} cột. Diện tích hình đó là bao nhiêu cm²?`, answer:`${a} × ${b} = ${a*b} (cm²)`, skill:'Diện tích'}; };
    G['roman'] = () => { const map=[[1,'I'],[2,'II'],[3,'III'],[4,'IV'],[5,'V'],[6,'VI'],[7,'VII'],[8,'VIII'],[9,'IX'],[10,'X'],[11,'XI'],[12,'XII']]; const p=pick(map); return Math.random()<0.5?{text:`Viết số La Mã của số ${p[0]}.`, answer:p[1], skill:'Số La Mã'}:{text:`Số La Mã ${p[1]} tương ứng với số nào?`, answer:String(p[0]), skill:'Số La Mã'}; };

    // Grade 4
    G['add-large'] = () => { const a=randInt(1000,99999), b=randInt(1000,99999); return {text:`Đặt tính rồi tính: ${a.toLocaleString('vi-VN')} + ${b.toLocaleString('vi-VN')} = ?`, answer:(a+b).toLocaleString('vi-VN'), skill:'Phép cộng số lớn'}; };
    G['sub-large'] = () => { const a=randInt(10000,99999), b=randInt(1000,a); return {text:`Đặt tính rồi tính: ${a.toLocaleString('vi-VN')} - ${b.toLocaleString('vi-VN')} = ?`, answer:(a-b).toLocaleString('vi-VN'), skill:'Phép trừ số lớn'}; };
    G['mul-large-1'] = () => { const a=randInt(1000,9999), b=randInt(2,9); return {text:`Tính: ${a.toLocaleString('vi-VN')} × ${b} = ?`, answer:(a*b).toLocaleString('vi-VN'), skill:'Nhân số lớn'}; };
    G['mul-large-2'] = () => { const a=randInt(123,999), b=randInt(12,99); return {text:`Đặt tính rồi tính: ${a} × ${b} = ?`, answer:(a*b).toLocaleString('vi-VN'), skill:'Nhân số lớn'}; };
    G['div-large-1'] = () => { const b=randInt(2,9), q=randInt(200,9999); return {text:`Tính: ${(b*q).toLocaleString('vi-VN')} : ${b} = ?`, answer:q.toLocaleString('vi-VN'), skill:'Chia số lớn'}; };
    G['div-large-2'] = () => { const b=randInt(12,49), q=randInt(12,99); return {text:`Đặt tính rồi tính: ${(b*q).toLocaleString('vi-VN')} : ${b} = ?`, answer:q.toLocaleString('vi-VN'), skill:'Chia số lớn'}; };
    G['even-odd'] = () => { const a=randInt(10,999); return {text:`Số ${a} là số chẵn hay số lẻ? Vì sao?`, answer:`${a} là số ${a%2===0?'chẵn':'lẻ'} vì chữ số tận cùng là ${a%10} (${a%2===0?'chia hết cho 2':'không chia hết cho 2'}).`, skill:'Số chẵn, số lẻ'}; };
    G['add-properties'] = () => { let a; do { a = randInt(11,78); } while(a % 10 === 0); const c = (10 - (a % 10)) + randInt(1,8) * 10; const b = randInt(11,89); return {text:`Tính bằng cách thuận tiện: ${a} + ${b} + ${c} = ?`, answer:`(${a} + ${c}) + ${b} = ${a+c} + ${b} = ${a+b+c}`, skill:'Tính chất phép cộng'}; };
    G['average'] = () => { const avg=randInt(8,20), d1=randInt(1,5), d2=randInt(1,5); const a=avg-d1, b=avg, c=avg+d2; return {text:`Tìm số trung bình cộng của các số: ${a}, ${b}, ${c}.`, answer:`(${a} + ${b} + ${c}) : 3 = ${a+b+c} : 3 = ${avg}`, skill:'Trung bình cộng'}; };
    G['divisible-2-5'] = () => { const n=randInt(100,999); return {text:`Số ${n} có chia hết cho 2 không? Có chia hết cho 5 không? Vì sao?`, answer:`Chia hết cho 2: ${n%2===0?'Có':'Không'}. Chia hết cho 5: ${n%5===0?'Có':'Không'} (dựa vào chữ số tận cùng ${n%10}).`, skill:'Dấu hiệu chia hết'}; };
    G['divisible-3-9'] = () => { const n=randInt(100,999); const sum=String(n).split('').reduce((s,d)=>s+ +d,0); return {text:`Số ${n} có chia hết cho 3 không? Có chia hết cho 9 không? Vì sao?`, answer:`Tổng các chữ số là ${sum}. Chia hết cho 3: ${sum%3===0?'Có':'Không'}. Chia hết cho 9: ${sum%9===0?'Có':'Không'}.`, skill:'Dấu hiệu chia hết'}; };

    function frac(){ const d=randInt(2,9); const n=randInt(1,d-1); return {n,d}; }
    G['fraction-intro'] = () => { const f=frac(); return {text:`Đọc phân số ${f.n}/${f.d} và cho biết tử số, mẫu số.`, answer:`Đọc là: ${['','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'][f.n]} phần ${['','','hai','ba','bốn','năm','sáu','bảy','tám','chín'][f.d]}. Tử số là ${f.n}, mẫu số là ${f.d}.`, skill:'Phân số'}; };
    G['fraction-simplify'] = () => { const pairs=[[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[4,5],[1,5],[3,7],[2,7],[5,6],[1,6],[5,8],[3,8]]; const p=pick(pairs); const k=randInt(2,5); return {text:`Rút gọn phân số ${p[0]*k}/${p[1]*k}.`, answer:`${p[0]*k}/${p[1]*k} = ${p[0]}/${p[1]}`, skill:'Rút gọn phân số'}; };
    G['fraction-common-denom'] = () => { const d1=pick([2,3,4,5]); let d2=pick([2,3,4,6]); if(d1===d2) d2=d1+1; const n1=randInt(1,d1-1), n2=randInt(1,d2-1); const l=lcm(d1,d2); return {text:`Quy đồng mẫu số hai phân số: ${n1}/${d1} và ${n2}/${d2}.`, answer:`${n1}/${d1} = ${n1*(l/d1)}/${l}; ${n2}/${d2} = ${n2*(l/d2)}/${l}.`, skill:'Quy đồng mẫu số'}; };
    G['fraction-compare'] = () => { const d=randInt(3,9); const a=randInt(1,d-1), b=randInt(1,d-1); return {text:`Điền dấu >, < hoặc =: ${a}/${d} .... ${b}/${d}`, answer: a>b?'>':a<b?'<':'=', skill:'So sánh phân số'}; };
    G['fraction-add'] = () => { const d=pick([4,5,6,8,10]); const a=randInt(1,d-2), b=randInt(1,d-a-1); return {text:`Tính: ${a}/${d} + ${b}/${d} = ?`, answer:`${a+b}/${d}${simplifyFrac(a+b,d)}`, skill:'Cộng phân số'}; };
    G['fraction-sub'] = () => { const d=pick([4,5,6,8,10]); const a=randInt(2,d-1), b=randInt(1,a-1); return {text:`Tính: ${a}/${d} - ${b}/${d} = ?`, answer:`${a-b}/${d}${simplifyFrac(a-b,d)}`, skill:'Trừ phân số'}; };
    G['fraction-mul'] = () => { const a=randInt(1,5), b=randInt(2,7), c=randInt(1,5), d=randInt(2,7); return {text:`Tính: ${a}/${b} × ${c}/${d} = ?`, answer:`${a*c}/${b*d}${simplifyFrac(a*c,b*d)}`, skill:'Nhân phân số'}; };
    G['fraction-div'] = () => { const a=randInt(1,5), b=randInt(2,7), c=randInt(1,5), d=randInt(2,7); return {text:`Tính: ${a}/${b} : ${c}/${d} = ?`, answer:`${a}/${b} × ${d}/${c} = ${a*d}/${b*c}${simplifyFrac(a*d,b*c)}`, skill:'Chia phân số'}; };
    G['fraction-of-number'] = () => { const d=pick([2,3,4,5]); const n=randInt(1,d-1); const base=d*randInt(2,12); return {text:`Tìm ${n}/${d} của ${base}.`, answer:`${base} × ${n}/${d} = ${base*n/d}`, skill:'Tìm phân số của một số'}; };

    G['area-parallelogram-rhombus'] = () => { if(Math.random()<0.5){ const a=randInt(5,20), h=randInt(3,15); return {text:`Tính diện tích hình bình hành có độ dài đáy ${a} cm và chiều cao ${h} cm.`, answer:`${a} × ${h} = ${a*h} (cm²)`, skill:'Diện tích hình bình hành'}; } const d1=randInt(4,16), d2=randInt(4,16); return {text:`Tính diện tích hình thoi có độ dài hai đường chéo là ${d1} cm và ${d2} cm.`, answer:`(${d1} × ${d2}) : 2 = ${(d1*d2)/2} (cm²)`, skill:'Diện tích hình thoi'}; };
    G['sum-diff'] = () => { const diff=randInt(4,30); const small=randInt(10,60); const big=small+diff; const sum=big+small; return {text:`Tổng của hai số là ${sum}, hiệu của hai số là ${diff}. Tìm hai số đó.`, answer:`Số lớn: (${sum} + ${diff}) : 2 = ${big}. Số bé: ${sum} - ${big} = ${small}.`, skill:'Tổng - hiệu'}; };
    G['sum-ratio'] = () => { const small=randInt(5,20); const r=randInt(2,5); const big=small*r; return {text:`Tổng của hai số là ${small+big}. Số bé bằng 1/${r} số lớn. Tìm hai số đó.`, answer:`Tổng số phần bằng nhau: 1 + ${r} = ${1+r}. Số bé: ${small+big} : ${1+r} = ${small}. Số lớn: ${small} × ${r} = ${big}.`, skill:'Tổng - tỉ'}; };
    G['diff-ratio'] = () => { const small=randInt(5,20); const r=randInt(2,5); const big=small*r; return {text:`Hiệu của hai số là ${big-small}. Số bé bằng 1/${r} số lớn. Tìm hai số đó.`, answer:`Hiệu số phần bằng nhau: ${r} - 1 = ${r-1}. Số bé: ${big-small} : ${r-1} = ${small}. Số lớn: ${small} × ${r} = ${big}.`, skill:'Hiệu - tỉ'}; };

    // Grade 5
    G['mixed-number'] = () => { const whole=randInt(1,5), n=randInt(1,4), d=randInt(n+1,9); return {text:`Chuyển hỗn số ${whole} ${n}/${d} thành phân số.`, answer:`${whole} ${n}/${d} = ${(whole*d+n)}/${d}`, skill:'Hỗn số'}; };
    G['decimal-intro'] = () => { const a=randInt(1,99); const b=randInt(1,99); return {text:`Đọc số thập phân ${a},${String(b).padStart(2,'0')} và nêu phần nguyên, phần thập phân.`, answer:`Phần nguyên là ${a}, phần thập phân là ${String(b).padStart(2,'0')}.`, skill:'Số thập phân'}; };
    G['decimal-compare'] = () => { const a=(randInt(10,999)/10).toFixed(1); const b=(randInt(10,999)/10).toFixed(1); return {text:`Điền dấu >, < hoặc =: ${a.replace('.',',')} .... ${b.replace('.',',')}`, answer: parseFloat(a)>parseFloat(b)?'>':parseFloat(a)<parseFloat(b)?'<':'=', skill:'So sánh số thập phân'}; };
    G['decimal-add'] = () => { const a=(randInt(10,999)/10); const b=(randInt(10,999)/10); return {text:`Tính: ${a.toFixed(1).replace('.',',')} + ${b.toFixed(1).replace('.',',')} = ?`, answer:(a+b).toFixed(1).replace('.',','), skill:'Cộng số thập phân'}; };
    G['decimal-sub'] = () => { const a=(randInt(200,999)/10); const b=(randInt(10,199)/10); return {text:`Tính: ${a.toFixed(1).replace('.',',')} - ${b.toFixed(1).replace('.',',')} = ?`, answer:(a-b).toFixed(1).replace('.',','), skill:'Trừ số thập phân'}; };
    G['decimal-mul-int'] = () => { const a=(randInt(11,199)/10); const b=randInt(2,9); return {text:`Tính: ${a.toFixed(1).replace('.',',')} × ${b} = ?`, answer:(a*b).toFixed(1).replace('.',','), skill:'Nhân số thập phân'}; };
    G['decimal-mul'] = () => { const a=(randInt(11,99)/10); const b=(randInt(11,99)/10); return {text:`Tính: ${a.toFixed(1).replace('.',',')} × ${b.toFixed(1).replace('.',',')} = ?`, answer:(a*b).toFixed(2).replace('.',','), skill:'Nhân số thập phân'}; };
    G['decimal-div-int'] = () => { const b=randInt(2,9); const q=(randInt(11,199)/10); const a=+(b*q).toFixed(1); return {text:`Tính: ${a.toFixed(1).replace('.',',')} : ${b} = ?`, answer:q.toFixed(1).replace('.',','), skill:'Chia số thập phân'}; };
    G['decimal-div'] = () => { const b=(randInt(2,19)/10); const q=randInt(2,25); const a=+(b*q).toFixed(2); return {text:`Tính: ${String(a).replace('.',',')} : ${b.toFixed(1).replace('.',',')} = ?`, answer:String(q), skill:'Chia số thập phân'}; };
    G['decimal-convert'] = () => { const m=randInt(1,9); const cm=randInt(1,99); return {text:`Viết số đo sau dưới dạng số thập phân với đơn vị mét: ${m} m ${cm} cm = ... m`, answer:`${(m+cm/100).toFixed(2).replace('.',',')} m`, skill:'Đổi đơn vị'}; };

    G['percent-intro'] = () => { const a=randInt(1,99); return {text:`Viết phân số ${a}/100 dưới dạng tỉ số phần trăm.`, answer:`${a}%`, skill:'Tỉ số phần trăm'}; };
    G['percent-of'] = () => { const p=pick([10,20,25,50,5]); const result=randInt(4,60); const base=result*100/p; return {text:`Tìm ${p}% của ${base}.`, answer:`${base} × ${p} : 100 = ${result}`, skill:'Tỉ số phần trăm'}; };
    G['percent-find'] = () => { const p=pick([10,20,25,50]); const result=p*randInt(2,20); const base=result*100/p; return {text:`Tìm một số biết ${p}% của số đó là ${result}.`, answer:`${result} × 100 : ${p} = ${base}`, skill:'Tỉ số phần trăm'}; };

    G['area-triangle'] = () => { const a=randInt(4,20), h=randInt(3,15); return {text:`Tính diện tích hình tam giác có độ dài đáy ${a} cm và chiều cao ${h} cm.`, answer:`(${a} × ${h}) : 2 = ${(a*h)/2} (cm²)`, skill:'Diện tích tam giác'}; };
    G['area-trapezoid'] = () => { const a=randInt(5,15), b=randInt(a+2,20), h=randInt(3,12); return {text:`Tính diện tích hình thang có đáy lớn ${b} cm, đáy bé ${a} cm, chiều cao ${h} cm.`, answer:`(${a} + ${b}) × ${h} : 2 = ${((a+b)*h)/2} (cm²)`, skill:'Diện tích hình thang'}; };
    G['circle-circumference'] = () => { const r=randInt(2,10); return {text:`Tính chu vi hình tròn có bán kính r = ${r} cm. (Lấy π = 3,14)`, answer:`C = 2 × ${r} × 3,14 = ${(2*r*3.14).toFixed(2).replace('.',',')} (cm)`, skill:'Chu vi hình tròn'}; };
    G['circle-area'] = () => { const r=randInt(2,10); return {text:`Tính diện tích hình tròn có bán kính r = ${r} cm. (Lấy π = 3,14)`, answer:`S = ${r} × ${r} × 3,14 = ${(r*r*3.14).toFixed(2).replace('.',',')} (cm²)`, skill:'Diện tích hình tròn'}; };
    G['box-surface'] = () => {
      const a=randInt(3,10), b=randInt(3,10), c=randInt(2,8), sxq=(a+b)*2*c;
      if(Math.random()<0.5) return {text:`Một hình hộp chữ nhật có chiều dài ${a} cm, chiều rộng ${b} cm, chiều cao ${c} cm. Tính diện tích xung quanh.`, answer:`Sxq = (${a} + ${b}) × 2 × ${c} = ${sxq} (cm²)`, skill:'Diện tích xung quanh'};
      return {text:`Một hình hộp chữ nhật có chiều dài ${a} cm, chiều rộng ${b} cm, chiều cao ${c} cm. Tính diện tích toàn phần.`, answer:`Stp = ${sxq} + ${a} × ${b} × 2 = ${sxq + a*b*2} (cm²)`, skill:'Diện tích toàn phần'};
    };
    G['volume-box'] = () => { const a=randInt(3,10), b=randInt(2,8), c=randInt(2,8); return {text:`Tính thể tích hình hộp chữ nhật có chiều dài ${a} cm, chiều rộng ${b} cm, chiều cao ${c} cm.`, answer:`V = ${a} × ${b} × ${c} = ${a*b*c} (cm³)`, skill:'Thể tích'}; };
    G['volume-cube'] = () => { const a=randInt(2,10); return {text:`Tính thể tích hình lập phương có cạnh ${a} cm.`, answer:`V = ${a} × ${a} × ${a} = ${a*a*a} (cm³)`, skill:'Thể tích hình lập phương'}; };
    G['time-calc'] = () => { const h1=randInt(1,3), m1=randInt(10,50); const h2=randInt(1,2), m2=randInt(10,40); return {text:`Tính: ${h1} giờ ${m1} phút + ${h2} giờ ${m2} phút = ?`, answer: formatDuration(h1*60+m1 + h2*60+m2), skill:'Cộng số đo thời gian'}; };
    G['time-mul-div'] = () => {
      const h=randInt(1,3), m=randInt(5,20), k=randInt(2,4), total=(h*60+m)*k;
      if(Math.random()<0.5) return {text:`Tính: ${h} giờ ${m} phút × ${k} = ?`, answer: formatDuration(total), skill:'Nhân số đo thời gian'};
      return {text:`Tính: ${formatDuration(total)} : ${k} = ?`, answer: formatDuration(total/k), skill:'Chia số đo thời gian'};
    };
    G['speed'] = () => {
      const v=randInt(30,60), t=randInt(2,5), s=v*t;
      const kind = Math.random();
      if(kind < 0.5) return {text:`Một ô tô đi với vận tốc ${v} km/giờ trong ${t} giờ. Tính quãng đường ô tô đi được.`, answer:`s = ${v} × ${t} = ${s} (km). Đáp số: ${s} km.`, skill:'Toán chuyển động'};
      if(kind < 0.75) return {text:`Quãng đường AB dài ${s} km. Một ô tô đi hết ${t} giờ. Tính vận tốc của ô tô.`, answer:`v = ${s} : ${t} = ${v} (km/giờ). Đáp số: ${v} km/giờ.`, skill:'Toán chuyển động'};
      return {text:`Một xe máy đi với vận tốc ${v} km/giờ và đi được quãng đường ${s} km. Hỏi xe đi hết bao nhiêu giờ?`, answer:`t = ${s} : ${v} = ${t} (giờ). Đáp số: ${t} giờ.`, skill:'Toán chuyển động'};
    };

    G['geometry-angles'] = () => { return {text:`Nêu đặc điểm của góc nhọn, góc tù, góc bẹt.`, answer:`Góc nhọn bé hơn góc vuông. Góc tù lớn hơn góc vuông nhưng bé hơn góc bẹt. Góc bẹt bằng hai góc vuông.`, skill:'Góc'}; };
    G['geometry-lines'] = () => { return {text:`Hai đường thẳng song song là gì? Hai đường thẳng vuông góc là gì?`, answer:`Hai đường thẳng song song không bao giờ cắt nhau. Hai đường thẳng vuông góc cắt nhau tạo thành 4 góc vuông.`, skill:'Đường thẳng', manual:true}; };
    G['measure-mass-large'] = () => { const t=randInt(1,5), q=randInt(1,9); return {text:`Đổi: ${t} tấn ${q} tạ = ... kg`, answer:`${t*1000 + q*100} kg`, skill:'Đổi đơn vị khối lượng'}; };
    G['time-century'] = () => { const year=pick([1010,1492,1789,1945,2026]); return {text:`Năm ${year} thuộc thế kỉ nào?`, answer:`Thế kỉ ${Math.ceil(year/100)} (${romanize(Math.ceil(year/100))})`, skill:'Thế kỉ'}; };
    G['bar-chart'] = () => { const [a,b,c,d] = sample(range(10,45),4); const vals=[['Tổ 1',a],['Tổ 2',b],['Tổ 3',c],['Tổ 4',d]]; const max=vals.reduce((m,v)=>v[1]>m[1]?v:m,vals[0]); const avg=(a+b+c+d)/4; const avgText=Number.isInteger(avg) ? `${avg}` : `${(a+b+c+d)} : 4 = ${avg.toFixed(2).replace('.',',')}`; return {text:`Số sách quyên góp của các tổ: Tổ 1: ${a} quyển, Tổ 2: ${b} quyển, Tổ 3: ${c} quyển, Tổ 4: ${d} quyển.\n a) Tổ nào quyên góp nhiều nhất?\n b) Trung bình mỗi tổ quyên góp bao nhiêu quyển?`, answer:`a) ${max[0]} (${max[1]} quyển). b) (${a}+${b}+${c}+${d}) : 4 = ${avgText} quyển.`, skill:'Biểu đồ / trung bình cộng'}; };

    return G;
  }

  function lcm(a,b){ const g=(x,y)=>y?g(y,x%y):x; return a*b/g(a,b); }
  function simplifyFrac(n,d){ const g=(x,y)=>y?g(y,x%y):x; const gg=g(n,d); if(gg===d) return ` = ${n/d}`; if(gg>1) return ` = ${n/gg}/${d/gg}`; return ''; }
  function formatDuration(mins){ const h=Math.floor(mins/60), m=mins%60; if(h===0) return `${m} phút`; if(m===0) return `${h} giờ`; return `${h} giờ ${m} phút`; }
  function romanize(num){ const vals=[[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]; let res=''; for(const [v,s] of vals){ while(num>=v){res+=s; num-=v;} } return res; }

  // ---------- Vietnamese generators ----------
  function makeVietnameseGenerators(){
    const G = {};
    const readings = [
      {type:'story', t:'Sáng nào, trước khi đi học, Lan cũng tưới cây và cho gà ăn. Lan rất chăm chỉ và yêu thương mọi người.', qs:[['Lan làm gì mỗi sáng trước khi đi học?','Lan tưới cây và cho gà ăn.'],['Theo em, Lan là người như thế nào?','Lan là người chăm chỉ và yêu thương mọi người.']]},
      {type:'story', t:'Mùa xuân đến, cây cối đâm chồi nảy lộc. Những cánh hoa đào nở rộ, báo hiệu một năm mới bắt đầu.', qs:[['Mùa xuân đến, cây cối như thế nào?','Cây cối đâm chồi nảy lộc.'],['Hoa gì nở rộ vào mùa xuân trong đoạn văn?','Hoa đào nở rộ.']]},
      {type:'story', t:'Bạn Nam rất thích đọc sách. Mỗi tối, Nam đều đọc sách khoảng 30 phút trước khi đi ngủ.', qs:[['Bạn Nam thích làm gì?','Bạn Nam rất thích đọc sách.'],['Mỗi tối Nam đọc sách trong bao lâu?','Nam đọc sách khoảng 30 phút.']]},
      {type:'story', t:'Con mèo nhà em có bộ lông mềm mại màu vàng. Mỗi khi em đi học về, nó chạy ra đón em rất ngoan.', qs:[['Con mèo nhà em có bộ lông như thế nào?','Bộ lông mềm mại màu vàng.'],['Khi em đi học về, con mèo làm gì?','Nó chạy ra đón em rất ngoan.']]},
      {type:'story', t:'Buổi sáng ở công viên rất yên tĩnh. Các cụ già tập thể dục, các bạn nhỏ chơi đùa vui vẻ dưới tán cây xanh.', qs:[['Buổi sáng ở công viên như thế nào?','Buổi sáng ở công viên rất yên tĩnh.'],['Các cụ già và các bạn nhỏ làm gì ở công viên?','Các cụ già tập thể dục, các bạn nhỏ chơi đùa vui vẻ.']]},
      {type:'story', t:'Sẻ con bị ngã khỏi tổ. Bác Gấu đi qua, bác nhẹ nhàng đặt Sẻ con vào lại trong tổ. Sẻ mẹ bay quanh bác Gấu, hót líu lo như lời cảm ơn.', qs:[['Sẻ con bị làm sao?','Sẻ con bị ngã khỏi tổ.'],['Bác Gấu đã giúp Sẻ con như thế nào?','Bác nhẹ nhàng đặt Sẻ con vào lại trong tổ.'],['Sẻ mẹ đã làm gì để cảm ơn bác Gấu?','Sẻ mẹ bay quanh bác Gấu, hót líu lo như lời cảm ơn.']]},
      {type:'story', t:'Cây phượng ở sân trường đã nở hoa đỏ rực. Tiếng ve kêu râm ran báo hiệu mùa hè đã đến.', qs:[['Hoa phượng ở sân trường có màu gì?','Hoa phượng màu đỏ rực.'],['Tiếng ve báo hiệu điều gì?','Báo hiệu mùa hè đã đến.']]},
      {type:'story', t:'Bé Hà giúp mẹ nhặt rau và quét nhà. Mẹ khen Hà là cô bé ngoan ngoãn, biết giúp đỡ gia đình.', qs:[['Bé Hà giúp mẹ những việc gì?','Hà giúp mẹ nhặt rau và quét nhà.'],['Mẹ khen Hà như thế nào?','Mẹ khen Hà là cô bé ngoan ngoãn, biết giúp đỡ gia đình.']]},
      {type:'story', t:'Dòng sông quê em uốn lượn như một dải lụa xanh. Hai bên bờ sông, những rặng tre xanh rì rào trong gió.', qs:[['Dòng sông quê em được so sánh với gì?','Được so sánh với một dải lụa xanh.'],['Hai bên bờ sông có gì?','Có những rặng tre xanh.']]},
      {type:'poem', t:'Trăng tròn như cái đĩa\nLơ lửng mà không rơi.\nNhững đêm nào trăng khuyết\nTrông giống con thuyền trôi.', qs:[['Trong bài thơ, trăng tròn được so sánh với gì?','Với cái đĩa.'],['Khi trăng khuyết, trăng trông giống gì?','Giống con thuyền trôi.']]},
      {type:'poem', t:'Cây dừa xanh tỏa nhiều tàu\nDang tay đón gió, gật đầu gọi trăng.\nLá dừa thành những chiếc lược\nChải vào mây xanh.', qs:[['Cây dừa trong bài thơ tỏa ra nhiều gì?','Cây dừa tỏa nhiều tàu (những tàu lá).'],['Lá dừa được so sánh với vật gì?','Với những chiếc lược chải vào mây xanh.'],['Hình ảnh nào cho thấy cây dừa được nhân hóa?','“Dang tay đón gió, gật đầu gọi trăng.”']]},
      {type:'info', t:'Trường Tiểu học Hoa Sen có ba dãy nhà. Thư viện nằm ở tầng hai, mở cửa từ 7 giờ 30 phút đến 16 giờ 30 phút mỗi ngày. Học sinh có thể mượn sách về nhà trong hai tuần.', qs:[['Thư viện trường nằm ở đâu?','Thư viện nằm ở tầng hai.'],['Thư viện mở cửa từ mấy giờ đến mấy giờ?','Từ 7 giờ 30 phút đến 16 giờ 30 phút.'],['Học sinh được mượn sách về nhà trong bao lâu?','Trong hai tuần.']]},
      {type:'info', t:'Thông báo: Ngày mai, lớp 3A đi tham quan Bảo tàng Dân tộc học. Các bạn tập trung tại cổng trường lúc 7 giờ 30 phút, mặc đồng phục và mang theo bình nước.', qs:[['Lớp 3A đi tham quan ở đâu?','Bảo tàng Dân tộc học.'],['Các bạn tập trung lúc mấy giờ, ở đâu?','Tập trung tại cổng trường lúc 7 giờ 30 phút.'],['Các bạn cần mặc và mang theo gì?','Mặc đồng phục và mang theo bình nước.']]},
      {type:'drama', t:'Nhân vật Hươu: Trời sắp mưa rồi, mình phải nhanh chân về nhà thôi!\nNhân vật Thỏ: Đừng lo, mình sẽ nhường cây nấm khổng lồ này cho bạn trú mưa.\nNhân vật Hươu: Cảm ơn Thỏ nhiều lắm!', qs:[['Trời sắp mưa, Hươu muốn làm gì?','Hươu muốn nhanh chân về nhà.'],['Thỏ đã làm gì để giúp Hươu?','Thỏ nhường cây nấm khổng lồ cho Hươu trú mưa.'],['Câu nói nào cho thấy Hươu biết ơn Thỏ?','Câu “Cảm ơn Thỏ nhiều lắm!”']]},
      {type:'drama', t:'Nhân vật Sẻ: Bác Gấu ơi, cháu bị lạc đường rồi!\nNhân vật Gấu: Đừng khóc, cháu đi theo con đường này sẽ tới khu rừng.\nNhân vật Sẻ: Cháu cảm ơn bác ạ!', qs:[['Sẻ con gặp chuyện gì?','Sẻ con bị lạc đường.'],['Bác Gấu chỉ đường cho Sẻ như thế nào?','Bác bảo Sẻ đi theo con đường này sẽ tới khu rừng.'],['Sẻ nói gì với bác Gấu?','Sẻ nói: “Cháu cảm ơn bác ạ!”']]}
    ];
    const readingGen = (type) => () => {
      const pool = readings.filter(r => type === 'all' || r.type === type);
      const r = pick(pool.length ? pool : readings);
      const qa = pick(r.qs);
      return {text:`Đọc đoạn văn sau:\n"${r.t}"\n\nCâu hỏi: ${qa[0]}`, answer: qa[1], skill:'Đọc hiểu'};
    };
    G['tv-reading-short'] = readingGen('all');
    G['tv-reading-story'] = readingGen('story');
    G['tv-reading-poem'] = readingGen('poem');
    G['tv-reading-info'] = readingGen('info');
    G['tv-reading-drama'] = readingGen('drama');

    // ---- Từ loại ----
    G['tv-noun'] = () => {
      const nouns = ['mẹ','con mèo','quyển sách','thầy giáo','cây bàng','bàn ghế','bác nông dân','dòng sông','học sinh','chiếc cặp'];
      const others = ['chạy nhảy','xinh đẹp','học bài','chăm chỉ','bơi lội','hiền lành','đọc sách','vui vẻ','tưới cây','ngoan ngoãn'];
      const pickedNouns = sample(nouns, randInt(2,3));
      const pickedOthers = sample(others, randInt(2,3));
      const all = shuffle(pickedNouns.concat(pickedOthers));
      return {text:`Tìm các từ chỉ sự vật (danh từ) trong các từ sau: ${all.join(', ')}.`, answer:`Từ chỉ sự vật: ${all.filter(w => nouns.includes(w)).join(', ')}.`, skill:'Từ chỉ sự vật'};
    };
    G['tv-noun-adv'] = () => {
      const items = [
        {s:'Những chú chim sẻ đang nhảy nhót trên mái nhà.', a:'chú chim sẻ, mái nhà'},
        {s:'Cây bàng trước sân trường bung ra những chiếc lá non.', a:'cây bàng, sân trường, chiếc lá'},
        {s:'Bà kể cho Lan nghe câu chuyện cổ tích rất hay.', a:'bà, Lan, câu chuyện cổ tích'},
        {s:'Dòng sông chảy hiền hòa qua những bãi ngô xanh mướt.', a:'dòng sông, bãi ngô'}
      ];
      const it = pick(items);
      return {text:`Tìm các danh từ trong câu: "${it.s}"`, answer:`Danh từ: ${it.a}.`, skill:'Danh từ'};
    };
    G['tv-verb'] = () => {
      const items = [
        {s:'Các bạn nhỏ đang chạy nhảy vui vẻ trên sân trường.', a:'chạy nhảy'},
        {s:'Mẹ em đang nấu cơm trong bếp.', a:'nấu'},
        {s:'Đàn chim hót líu lo trên cành cây.', a:'hót'},
        {s:'Bác nông dân cày ruộng dưới nắng sớm.', a:'cày'},
        {s:'Lan cầm bút viết bài chăm chú.', a:'cầm, viết'},
        {s:'Bé Hà tưới cây và cho gà ăn mỗi sáng.', a:'tưới, cho ăn'}
      ];
      const it = pick(items);
      return {text:`Gạch chân (hoặc khoanh) các từ chỉ hoạt động trong câu: "${it.s}"`, answer:`Từ chỉ hoạt động: ${it.a}.`, skill:'Từ chỉ hoạt động'};
    };
    G['tv-verb-adv'] = () => {
      const items = [
        {s:'Bạn Lan đang đọc sách trong thư viện.', a:'đọc'},
        {s:'Ông mặt trời mỉm cười với em mỗi sáng.', a:'mỉm cười'},
        {s:'Chú mèo nằm cuộn tròn bên cửa sổ.', a:'nằm, cuộn'},
        {s:'Em rất yêu quý thầy cô giáo của mình.', a:'yêu quý'},
        {s:'Những giọt sương long lanh đọng trên lá.', a:'đọng'}
      ];
      const it = pick(items);
      return {text:`Tìm động từ trong câu: "${it.s}"`, answer:`Động từ: ${it.a}.`, skill:'Động từ'};
    };
    G['tv-adjective'] = () => {
      const items = [
        ['Tìm 3 từ chỉ đặc điểm của một người bạn thân của em.', 'Gợi ý: chăm chỉ, hiền lành, vui vẻ, tốt bụng, nhanh nhẹn...'],
        ['Tìm 3 từ chỉ màu sắc của các loài hoa.', 'Gợi ý: đỏ, vàng, tím, hồng, trắng, xanh...'],
        ['Tìm 3 từ chỉ đặc điểm của con mèo.', 'Gợi ý: mềm mại, nhanh nhẹn, tinh nghịch, lông xù, đáng yêu...'],
        ['Tìm 3 từ chỉ đặc điểm của một cơn mưa.', 'Gợi ý: rả rích, ào ào, nặng hạt, lất phất, tầm tã...']
      ];
      const it = pick(items);
      return {text:it[0], answer:it[1], skill:'Từ chỉ đặc điểm'};
    };
    G['tv-adj-adv'] = () => {
      const items = [
        ['Tìm 3 tính từ tả màu sắc trong đoạn: “Bầu trời mùa thu cao và xanh biếc. Những chiếc lá bàng chuyển sang màu đỏ thắm, vàng rực.”', 'Gợi ý: xanh biếc, đỏ thắm, vàng rực, cao.'],
        ['Tìm 3 tính từ tả tính cách trong đoạn: “Bạn Mai rất hiền lành, chăm chỉ và luôn vui vẻ giúp đỡ mọi người.”', 'Gợi ý: hiền lành, chăm chỉ, vui vẻ.'],
        ['Tìm 3 tính từ tả hình dáng trong đoạn: “Chú voi con có thân hình to lớn, chân cao và đôi tai rộng.”', 'Gợi ý: to lớn, cao, rộng.']
      ];
      const it = pick(items);
      return {text:it[0], answer:it[1], skill:'Tính từ'};
    };

    // ---- Câu theo mẫu ----
    G['tv-sentence-intro'] = () => pick([
      {text:'Đặt 1 câu giới thiệu về một người trong gia đình em theo mẫu Ai là gì?.', answer:'Gợi ý: Mẹ em là bác sĩ. / Bố em là công nhân.', skill:'Câu giới thiệu'},
      {text:'Đặt 1 câu giới thiệu về đồ dùng học tập của em theo mẫu Ai là gì?.', answer:'Gợi ý: Cây bút này là món quà sinh nhật của em.', skill:'Câu giới thiệu'},
      {text:'Đặt 1 câu giới thiệu về con vật em yêu thích theo mẫu Ai là gì?.', answer:'Gợi ý: Chú chó của em là người bạn thân thiết.', skill:'Câu giới thiệu'}
    ]);
    G['tv-sentence-action'] = () => pick([
      {text:'Đặt 1 câu theo mẫu Ai làm gì? để tả hoạt động của một bạn trong giờ ra chơi.', answer:'Gợi ý: Các bạn đang chơi đá cầu trên sân trường. / Bạn Lan đang nhảy dây.', skill:'Câu kể Ai làm gì?'},
      {text:'Đặt 1 câu theo mẫu Ai làm gì? để kể việc em làm giúp mẹ ở nhà.', answer:'Gợi ý: Em quét nhà giúp mẹ sau giờ học.', skill:'Câu kể Ai làm gì?'},
      {text:'Đặt 1 câu theo mẫu Ai làm gì? để tả hoạt động của bác nông dân trên cánh đồng.', answer:'Gợi ý: Bác nông dân đang cày ruộng trên cánh đồng.', skill:'Câu kể Ai làm gì?'}
    ]);
    G['tv-sentence-desc'] = () => pick([
      {text:'Đặt 1 câu theo mẫu Ai thế nào? để tả một con vật em yêu thích.', answer:'Gợi ý: Con mèo nhà em rất ngoan. / Chú chó của em rất thông minh.', skill:'Câu kể Ai thế nào?'},
      {text:'Đặt 1 câu theo mẫu Ai thế nào? để tả một loài hoa em thích.', answer:'Gợi ý: Bông hoa hồng đỏ thắm và thơm dịu.', skill:'Câu kể Ai thế nào?'},
      {text:'Đặt 1 câu theo mẫu Ai thế nào? để tả thời tiết hôm nay.', answer:'Gợi ý: Bầu trời hôm nay trong xanh và cao vời vợi.', skill:'Câu kể Ai thế nào?'}
    ]);
    G['tv-sentence-feeling'] = () => pick([
      {text:'Đặt một câu cảm để bày tỏ cảm xúc khi nhìn thấy một bông hoa đẹp.', answer:'Gợi ý: Ôi, bông hoa này đẹp quá!', skill:'Câu cảm'},
      {text:'Đặt một câu cảm để nói về cảnh biển buổi sáng.', answer:'Gợi ý: Cảnh biển buổi sáng đẹp làm sao!', skill:'Câu cảm'},
      {text:'Đặt một câu cảm khi em được nhận món quà yêu thích.', answer:'Gợi ý: Ôi, món quà này thích quá đi mất!', skill:'Câu cảm'}
    ]);
    G['tv-sentence-command'] = () => pick([
      {text:'Đặt một câu khiến để nhờ bạn đóng giúp cửa sổ.', answer:'Gợi ý: Bạn đóng giúp mình cửa sổ với! / Bạn hãy đóng cửa sổ giúp mình nhé!', skill:'Câu khiến'},
      {text:'Đặt một câu khiến để khuyên bạn giữ trật tự trong lớp.', answer:'Gợi ý: Các bạn hãy giữ trật tự để nghe cô giảng bài nhé!', skill:'Câu khiến'},
      {text:'Đặt một câu khiến để rủ bạn cùng chơi cầu lông.', answer:'Gợi ý: Chiều nay, bạn hãy ra sân chơi cầu lông với mình nhé!', skill:'Câu khiến'}
    ]);

    // ---- Dấu câu, viết hoa, chính tả ----
    G['tv-punctuation'] = () => {
      const items = [
        {q:'Em tên là gì ... (chọn dấu: . ? !)', a:'?', note:'dấu chấm hỏi'},
        {q:'Ôi, bông hoa này đẹp quá ... (chọn dấu: . ? !)', a:'!', note:'dấu chấm than'},
        {q:'Hôm nay trời rất đẹp ... (chọn dấu: . ? !)', a:'.', note:'dấu chấm'},
        {q:'Bạn có đi học không ... (chọn dấu: . ? !)', a:'?', note:'dấu chấm hỏi'},
        {q:'Chao ôi, cảnh biển buổi sáng đẹp làm sao ... (chọn dấu: . ? !)', a:'!', note:'dấu chấm than'},
        {q:'Bạn đã làm xong bài tập về nhà chưa ... (chọn dấu: . ? !)', a:'?', note:'dấu chấm hỏi'},
        {q:'Câu “Mẹ dặn em: Con nhớ học bài nhé!” dùng dấu gì sau chữ “em” ... (chọn dấu: , : .)', a:':', note:'dấu hai chấm dẫn lời nói'},
        {q:'“Hôm nay, em được nghỉ học ...” — dấu câu nào ngăn cách trạng ngữ “Hôm nay” với phần còn lại ... (chọn dấu: , : .)', a:',', note:'dấu phẩy'}
      ];
      const it = pick(items);
      return {text:`Chọn dấu câu thích hợp điền vào chỗ chấm:\n${it.q}`, answer:it.a, skill:'Dấu câu', strict:true};
    };
    G['tv-capitalization'] = () => {
      const items = [
        {q:'Viết lại cho đúng: em tên là nguyễn minh an.', a:'Em tên là Nguyễn Minh An.'},
        {q:'Viết lại cho đúng: mùa hè, gia đình em về thăm hà nội.', a:'Mùa hè, gia đình em về thăm Hà Nội.'},
        {q:'Viết lại cho đúng: bạn lan học ở trường tiểu học trần phú.', a:'Bạn Lan học ở Trường Tiểu học Trần Phú.'},
        {q:'Viết lại cho đúng: thủ đô hà nội là trái tim của cả nước.', a:'Thủ đô Hà Nội là trái tim của cả nước.'},
        {q:'Viết lại cho đúng: cô giáo dạy em tên là nguyễn thị hồng.', a:'Cô giáo dạy em tên là Nguyễn Thị Hồng.'}
      ];
      const it = pick(items);
      return {text:it.q, answer:it.a, skill:'Viết hoa', strict:true};
    };
    G['tv-spelling'] = G['tv-spelling-rules'] = () => {
      const items = [
        {q:'Điền c hoặc k: ...on mèo, ...ái bàn, ...im chỉ', a:'con mèo, cái bàn, kim chỉ'},
        {q:'Điền g hoặc gh: ...ế gỗ, con ...à, ...i nhớ', a:'ghế gỗ, con gà, ghi nhớ'},
        {q:'Điền s hoặc x: ...ách vở, ...a xôi, ...inh đẹp', a:'sách vở, xa xôi, xinh đẹp'},
        {q:'Điền ch hoặc tr: ...ăm chỉ, ...ái cây, ...ẻ em', a:'chăm chỉ, trái cây, trẻ em'},
        {q:'Điền tr hoặc ch: ...ời mưa, ...ú ý, ...úc mừng', a:'trời mưa, chú ý, chúc mừng'},
        {q:'Điền l hoặc n: ...o lắng, ...ắng nghe, ...goan ngoãn', a:'lo lắng, lắng nghe, ngoan ngoãn'},
        {q:'Điền d hoặc gi: ...òng sông, ...ữ gìn, ...ản dị', a:'dòng sông, giữ gìn, giản dị'},
        {q:'Điền an hoặc ang: b... ghế, cái b...g, h...g hái', a:'bàn ghế, cái bảng, hăng hái'}
      ];
      const it = pick(items);
      return {text:it.q, answer:it.a, skill:'Chính tả', strict:true};
    };

    // ---- Tập làm văn ----
    const writingPrompts = {
      'tv-writing-short': [
        ['Viết 2–3 câu giới thiệu về bản thân em (tên, tuổi, lớp, sở thích).', 'Gợi ý: Em tên là... Em học lớp... Em thích... (Viết đủ câu, viết hoa đầu câu, có dấu chấm cuối câu.)', 'Viết đoạn ngắn'],
        ['Viết 2–3 câu kể về một việc tốt em đã làm.', 'Gợi ý: Hôm qua, em đã nhặt được chiếc bút của bạn và trả lại cho bạn. (Kể rõ việc làm, thời gian, cảm xúc.)', 'Viết đoạn ngắn'],
        ['Viết 3–5 câu tả chiếc cặp sách em đang dùng.', 'Gợi ý: Chiếc cặp của em màu... Nó có... Mỗi ngày em... (Tả hình dáng, màu sắc, công dụng.)', 'Viết đoạn ngắn']
      ],
      'tv-writing-desc': [
        ['Viết 3–5 câu tả một đồ vật em yêu thích nhất (bút, cặp, quyển sách...).', 'Gợi ý: Tả hình dáng, màu sắc, chất liệu, công dụng và tình cảm của em với đồ vật đó.', 'Viết đoạn văn tả'],
        ['Viết 3–5 câu tả một cây em thích (cây phượng, cây bàng, cây hoa hồng...).', 'Gợi ý: Tả thân, cành, lá, hoa hoặc quả; thêm hình ảnh so sánh, nhân hóa.', 'Viết đoạn văn tả'],
        ['Viết 3–5 câu tả một con vật nuôi trong nhà.', 'Gợi ý: Tả bộ lông, đầu, mắt, chân, hoạt động và tình cảm của em với con vật.', 'Viết đoạn văn tả'],
        ['Viết 4–6 câu tả một đồ dùng học tập gắn bó với em từ đầu năm học.', 'Gợi ý: Giới thiệu đồ vật; tả đặc điểm nổi bật; kể kỉ niệm và tình cảm của em.', 'Viết đoạn văn tả']
      ],
      'tv-writing-narrative': [
        ['Viết 4–6 câu kể lại một việc tốt em đã làm hoặc chứng kiến.', 'Gợi ý: Mở đoạn giới thiệu thời gian, địa điểm; diễn biến việc làm; kết đoạn nêu cảm nghĩ.', 'Viết đoạn văn kể chuyện'],
        ['Viết 4–6 câu kể lại một kỉ niệm đáng nhớ với người thân.', 'Gợi ý: Kỉ niệm diễn ra khi nào, ở đâu; sự việc chính; cảm xúc của em.', 'Viết đoạn văn kể chuyện'],
        ['Viết 5–7 câu kể về một câu chuyện em đã đọc hoặc nghe kể.', 'Gợi ý: Giới thiệu truyện; kể những sự việc chính theo trình tự; nêu bài học rút ra.', 'Viết đoạn văn kể chuyện']
      ],
      'tv-writing-scene': [
        ['Viết 4–6 câu tả cảnh sân trường em vào giờ ra chơi.', 'Gợi ý: Tả bao quát (sân, cây, bóng mát); tả hoạt động của các bạn; nêu cảm xúc của em.', 'Viết đoạn văn tả cảnh'],
        ['Viết 4–6 câu tả cảnh một buổi sáng trên cánh đồng quê em.', 'Gợi ý: Mở bài giới thiệu cảnh; thân bài tả bầu trời, gió, cây cối, người nông dân; kết bài nêu cảm nghĩ.', 'Viết đoạn văn tả cảnh'],
        ['Viết 5–7 câu tả cảnh biển lúc bình minh.', 'Gợi ý: Tả mặt biển, sóng, bãi cát, mặt trời mọc; dùng hình ảnh so sánh, nhân hóa.', 'Viết đoạn văn tả cảnh']
      ],
      'tv-writing-person': [
        ['Viết 4–6 câu tả ngoại hình một người thân trong gia đình em.', 'Gợi ý: Tả dáng người, mái tóc, khuôn mặt, ánh mắt, nụ cười; xen tình cảm của em.', 'Viết đoạn văn tả người'],
        ['Viết 5–7 câu tả một người bạn thân của em.', 'Gợi ý: Tả ngoại hình nổi bật; tả tính cách qua việc làm, lời nói; nêu tình cảm của em.', 'Viết đoạn văn tả người'],
        ['Viết 5–7 câu tả hoạt động và tính cách của một người thân khi làm việc nhà.', 'Gợi ý: Chọn việc làm cụ thể (nấu cơm, tưới cây...); tả động tác, thái độ; nêu cảm xúc của em.', 'Viết đoạn văn tả người']
      ],
      'tv-writing-opinion': [
        ['Viết 4–5 câu nêu ý kiến của em về việc học sinh tự dọn dẹp lớp học sau giờ học.', 'Gợi ý: Nêu ý kiến (đồng ý/không đồng ý); đưa 2 lí do; kết đoạn khẳng định lại ý kiến.', 'Viết đoạn văn nêu ý kiến'],
        ['Viết 4–5 câu nêu suy nghĩ của em về việc nên hay không nên dùng điện thoại quá nhiều.', 'Gợi ý: Nêu quan điểm rõ ràng; nêu lí do và ví dụ; đề xuất cách sử dụng hợp lí.', 'Viết đoạn văn nêu ý kiến'],
        ['Viết 4–5 câu nêu ý kiến về câu “Có công mài sắt, có ngày nên kim”.', 'Gợi ý: Giải thích ngắn câu tục ngữ; nêu lí do em đồng tình; liên hệ bản thân.', 'Viết đoạn văn nêu ý kiến']
      ],
      'tv-writing-message': [
        ['Viết một bức bưu thiếp chúc mừng sinh nhật bạn thân của em.', 'Gợi ý: Có lời chào, lời chúc, chữ ký và ngày tháng; lời lẽ thân mật, ngắn gọn.', 'Viết bưu thiếp'],
        ['Viết một tin nhắn ngắn rủ bạn đến dự sinh nhật em.', 'Gợi ý: Nêu thời gian, địa điểm, lời mời và mong bạn đến.', 'Viết tin nhắn'],
        ['Viết một giấy mời mời cô giáo và các bạn đến dự buổi tiệc cuối năm của lớp em.', 'Gợi ý: Tên giấy mời, người mời, thời gian, địa điểm, nội dung buổi tiệc.', 'Viết giấy mời']
      ]
    };
    Object.keys(writingPrompts).forEach(tag => {
      G[tag] = () => {
        const p = pick(writingPrompts[tag]);
        return {text:p[0], answer:p[1], skill:p[2]};
      };
    });

    // ---- Luyện từ và câu lớp 3–5 ----
    G['tv-subject-predicate'] = () => pick([
      {text:'Gạch một gạch dưới chủ ngữ, hai gạch dưới vị ngữ trong câu: "Những bông hoa hồng đang nở rộ trong vườn."', answer:'Chủ ngữ: "Những bông hoa hồng". Vị ngữ: "đang nở rộ trong vườn".', skill:'Chủ ngữ - Vị ngữ'},
      {text:'Xác định chủ ngữ và vị ngữ trong câu: "Chú mèo mướp nằm dài sưởi nắng trên mái nhà."', answer:'Chủ ngữ: "Chú mèo mướp". Vị ngữ: "nằm dài sưởi nắng trên mái nhà".', skill:'Chủ ngữ - Vị ngữ'},
      {text:'Xác định chủ ngữ và vị ngữ trong câu: "Dưới ánh nắng sớm, những giọt sương long lanh như những viên ngọc."', answer:'Chủ ngữ: "những giọt sương". Vị ngữ: "long lanh như những viên ngọc". ("Dưới ánh nắng sớm" là trạng ngữ.)', skill:'Chủ ngữ - Vị ngữ'}
    ]);
    G['tv-word-types'] = () => pick([
      {text:'Xếp các từ sau vào nhóm từ đơn và từ phức: học, học tập, đẹp, xinh đẹp, bàn, bàn ghế.', answer:'Từ đơn: học, đẹp, bàn. Từ phức: học tập, xinh đẹp, bàn ghế.', skill:'Từ đơn - từ phức'},
      {text:'Trong các từ sau, từ nào là từ ghép, từ nào là từ láy: xinh xắn, học sinh, lung linh, bàn ghế, chăm chỉ, nhà cửa.', answer:'Từ ghép: học sinh, bàn ghế, nhà cửa. Từ láy: xinh xắn, lung linh, chăm chỉ.', skill:'Từ ghép - từ láy'},
      {text:'Phân loại các từ sau thành từ đơn và từ phức: sách, quyển sách, đọc, đọc bài, vui, vui vẻ.', answer:'Từ đơn: sách, đọc, vui. Từ phức: quyển sách, đọc bài, vui vẻ.', skill:'Từ đơn - từ phức'}
    ]);
    G['tv-synonym'] = () => pick([
      {text:'Tìm 2 từ đồng nghĩa với từ "siêng năng".', answer:'Gợi ý: chăm chỉ, cần cù, chịu khó.', skill:'Từ đồng nghĩa'},
      {text:'Tìm 2 từ đồng nghĩa với từ "hòa bình".', answer:'Gợi ý: thanh bình, thái bình, yên bình.', skill:'Từ đồng nghĩa'},
      {text:'Tìm 2 từ đồng nghĩa với từ "to lớn".', answer:'Gợi ý: khổng lồ, vĩ đại, lớn lao.', skill:'Từ đồng nghĩa'},
      {text:'Tìm 2 từ đồng nghĩa với "Tổ quốc" trong các từ sau: đất nước, làng xóm, quê hương, non sông.', answer:'Gợi ý: đất nước, non sông (quê hương cũng gần nghĩa).', skill:'Từ đồng nghĩa'}
    ]);
    G['tv-antonym'] = () => pick([
      {text:'Tìm từ trái nghĩa với các từ sau: cao, nhanh, vui vẻ.', answer:'cao – thấp; nhanh – chậm; vui vẻ – buồn bã.', skill:'Từ trái nghĩa'},
      {text:'Tìm từ trái nghĩa với các từ sau: siêng năng, dũng cảm, đoàn kết.', answer:'siêng năng – lười biếng; dũng cảm – nhút nhát; đoàn kết – chia rẽ.', skill:'Từ trái nghĩa'},
      {text:'Tìm từ trái nghĩa với các từ sau: hòa bình, giàu có, sáng sủa.', answer:'hòa bình – chiến tranh; giàu có – nghèo khổ; sáng sủa – tối tăm.', skill:'Từ trái nghĩa'}
    ]);
    G['tv-homonym'] = () => pick([
      {text:'Từ "đường" trong hai câu sau có nghĩa giống hay khác nhau?\n- Mẹ mua một gói đường.\n- Con đường này rất đẹp.', answer:'Khác nghĩa (từ đồng âm): "đường" (gia vị) và "đường" (lối đi).', skill:'Từ đồng âm'},
      {text:'Từ "chân" trong hai câu sau được dùng với nghĩa gốc hay nghĩa chuyển?\n- Bé đau chân.\n- Chân trời phía xa đỏ rực.', answer:'"Chân" (bộ phận cơ thể) là nghĩa gốc; "chân trời" là nghĩa chuyển.', skill:'Từ nhiều nghĩa'},
      {text:'Từ "mắt" trong "mắt bé" và "mắt lưới" có phải từ đồng âm không? Vì sao?', answer:'Không phải từ đồng âm mà là từ nhiều nghĩa: "mắt lưới" được chuyển nghĩa từ "mắt" (bộ phận cơ thể).', skill:'Từ nhiều nghĩa'}
    ]);
    G['tv-pronoun'] = () => pick([
      {text:'Tìm các đại từ trong câu: "Tôi và Lan là bạn thân. Chúng tôi cùng học lớp 5A."', answer:'Đại từ: tôi, chúng tôi.', skill:'Đại từ'},
      {text:'Tìm đại từ xưng hô trong đoạn hội thoại: "Lan hỏi Nam: Bạn đã làm bài chưa? Nam đáp: Tớ làm xong rồi."', answer:'Đại từ xưng hô: bạn, tớ.', skill:'Đại từ xưng hô'},
      {text:'Thay từ lặp lại bằng đại từ thích hợp: "Mẹ mua cho em một quyển sách. Em rất thích quyển sách ấy."', answer:'Em rất thích nó. (dùng đại từ "nó" thay cho "quyển sách ấy")', skill:'Đại từ'}
    ]);
    G['tv-sentence-compound'] = () => pick([
      {text:'Xác định các vế câu trong câu ghép sau: "Trời mưa to nhưng các bạn vẫn đi học đúng giờ."', answer:'Vế 1: "Trời mưa to" (CN: Trời, VN: mưa to). Vế 2: "các bạn vẫn đi học đúng giờ" (CN: các bạn, VN: vẫn đi học đúng giờ). Nối bằng quan hệ từ "nhưng".', skill:'Câu ghép'},
      {text:'Câu sau là câu đơn hay câu ghép? "Vì trời rét nên em mặc thêm áo ấm."', answer:'Câu ghép, gồm hai vế nối với nhau bằng cặp quan hệ từ "Vì ... nên ...".', skill:'Câu ghép'},
      {text:'Xác định các vế câu trong câu ghép: "Mùa xuân đến, cây cối đâm chồi nảy lộc và chim chóc hót líu lo."', answer:'Vế 1: "cây cối đâm chồi nảy lộc". Vế 2: "chim chóc hót líu lo". Nối bằng quan hệ từ "và".', skill:'Câu ghép'}
    ]);
    G['tv-compound-link'] = () => pick([
      {text:'Điền cặp quan hệ từ thích hợp: "... trời mưa to ... các bạn vẫn đi học đúng giờ."', answer:'Tuy trời mưa to nhưng các bạn vẫn đi học đúng giờ.', skill:'Nối vế câu ghép'},
      {text:'Nối hai vế câu sau thành câu ghép: "Trời rét." + "Em vẫn đến trường." (dùng quan hệ từ "nhưng")', answer:'Trời rét nhưng em vẫn đến trường.', skill:'Nối vế câu ghép'},
      {text:'Điền quan hệ từ thích hợp: "Lan chăm chỉ học tập ... bạn ấy luôn đạt điểm cao."', answer:'vì ... nên: Vì Lan chăm chỉ học tập nên bạn ấy luôn đạt điểm cao. (hoặc "nên")', skill:'Nối vế câu ghép'}
    ]);
    G['tv-adverbial'] = () => pick([
      {text:'Tìm trạng ngữ trong câu: "Vào buổi sáng, chim hót líu lo trên cành cây."', answer:'Trạng ngữ: "Vào buổi sáng" (chỉ thời gian).', skill:'Trạng ngữ'},
      {text:'Tìm trạng ngữ trong câu: "Trên bãi cỏ xanh, đàn trâu đang thong thả gặm cỏ."', answer:'Trạng ngữ: "Trên bãi cỏ xanh" (chỉ nơi chốn).', skill:'Trạng ngữ'},
      {text:'Tìm trạng ngữ trong câu: "Vì trời mưa, trận bóng phải tạm hoãn."', answer:'Trạng ngữ: "Vì trời mưa" (chỉ nguyên nhân).', skill:'Trạng ngữ'},
      {text:'Tìm trạng ngữ trong câu: "Để đạt kết quả tốt, em phải chăm chỉ học tập."', answer:'Trạng ngữ: "Để đạt kết quả tốt" (chỉ mục đích).', skill:'Trạng ngữ'}
    ]);
    G['tv-sentence-types'] = () => pick([
      {text:'Câu sau thuộc kiểu câu nào (Ai làm gì? Ai thế nào? Ai là gì?): "Bố em là kĩ sư."', answer:'Kiểu câu: Ai là gì? (Bố em – là kĩ sư).', skill:'Kiểu câu kể'},
      {text:'Câu sau thuộc kiểu câu nào (Ai làm gì? Ai thế nào? Ai là gì?): "Đàn cò trắng bay lượn trên cánh đồng."', answer:'Kiểu câu: Ai làm gì? (Đàn cò trắng – bay lượn trên cánh đồng).', skill:'Kiểu câu kể'},
      {text:'Câu sau thuộc kiểu câu nào (Ai làm gì? Ai thế nào? Ai là gì?): "Nước hồ mùa thu xanh và trong."', answer:'Kiểu câu: Ai thế nào? (Nước hồ mùa thu – xanh và trong).', skill:'Kiểu câu kể'}
    ]);
    G['tv-cohesion'] = () => pick([
      {text:'Chọn từ nối phù hợp (nhưng, và, vì...nên) để điền vào chỗ trống: "Nam bị ốm ... Nam vẫn cố gắng đi học."', answer:'"Nam bị ốm nhưng Nam vẫn cố gắng đi học."', skill:'Liên kết câu'},
      {text:'Hai câu sau liên kết với nhau bằng cách nào? "Mùa hè đến. Những bông hoa phượng đỏ rực nở khắp sân trường."', answer:'Liên kết bằng cách lặp từ ngữ (hoặc dùng từ nối chỉ thời gian "Mùa hè đến").', skill:'Liên kết câu'},
      {text:'Thay từ lặp lại bằng từ ngữ đồng nghĩa để liên kết: "Chú mèo nhà em rất ngoan. Chú mèo luôn nghe lời em."', answer:'Chú mèo nhà em rất ngoan. Nó luôn nghe lời em. (thay bằng đại từ "nó")', skill:'Liên kết câu'}
    ]);
    G['tv-main-idea'] = () => pick([
      {text:'Đọc đoạn sau và nêu câu chủ đề:\n"Con trâu là người bạn thân của nhà nông. Trâu giúp người cày ruộng, kéo xe. Trâu còn cho thịt và sữa."', answer:'Câu chủ đề: "Con trâu là người bạn thân của nhà nông."', skill:'Câu chủ đề'},
      {text:'Đọc đoạn sau và nêu câu chủ đề:\n"Ô nhiễm nguồn nước gây ra nhiều tác hại. Nước bẩn làm cá chết hàng loạt. Người uống phải nước bẩn dễ mắc bệnh. Vì vậy, chúng ta cần bảo vệ nguồn nước."', answer:'Câu chủ đề: "Ô nhiễm nguồn nước gây ra nhiều tác hại."', skill:'Câu chủ đề'},
      {text:'Đọc đoạn sau và cho biết ý chính:\n"Thư viện trường em có rất nhiều sách hay. Sách khoa học giúp em hiểu biết thêm về thế giới. Truyện cổ tích đưa em đến những giấc mơ đẹp."', answer:'Ý chính: Thư viện trường có nhiều sách hay và ích lợi của việc đọc sách.', skill:'Ý chính đoạn văn'}
    ]);
    G['tv-alphabet'] = () => {
      const pool = ['a','ă','â','b','c','d','đ','e','ê','g','h','i','k','l','m','n','o','ô','ơ','p','q','r','s','t','u','ư','v','x','y'];
      if(Math.random() < 0.5){
        const start = randInt(0, 20); const set = pool.slice(start, start + 4); const ans = set.slice().join(', ');
        return {text:`Sắp xếp các chữ cái sau theo thứ tự bảng chữ cái: ${shuffle(set).join(', ')}.`, answer:ans, skill:'Bảng chữ cái', strict:true};
      }
      const start = randInt(0, 22); const seq = pool.slice(start, start + 4); const miss = randInt(1, 2); const ans = seq[miss]; seq[miss] = '...';
      return {text:`Điền chữ cái còn thiếu: ${seq.join(', ')}`, answer:ans, skill:'Bảng chữ cái', strict:true};
    };
    G['tv-tone'] = () => pick([
      {text:'Điền dấu thanh thích hợp để tạo từ có nghĩa: "ca" + dấu sắc = ...; "ca" + dấu huyền = ...', answer:'cá, cà', skill:'Dấu thanh', strict:true},
      {text:'Điền dấu thanh thích hợp: "ma" + dấu ngã = ...; "ma" + dấu nặng = ...', answer:'mã, mạ', skill:'Dấu thanh', strict:true},
      {text:'Thêm dấu thanh để được từ chỉ con vật: "meo" + dấu huyền = ...', answer:'mèo', skill:'Dấu thanh', strict:true}
    ]);
    G['tv-syllable'] = () => pick([
      {text:'Tách tiếng sau thành âm đầu, vần và thanh: "bàn".', answer:'b (âm đầu) + an (vần) + thanh huyền.', skill:'Cấu tạo tiếng'},
      {text:'Tách tiếng sau thành âm đầu, vần và thanh: "trường".', answer:'tr (âm đầu) + ương (vần) + thanh huyền.', skill:'Cấu tạo tiếng'},
      {text:'Tách tiếng sau thành âm đầu, vần và thanh: "sen".', answer:'s (âm đầu) + en (vần) + thanh ngang.', skill:'Cấu tạo tiếng'}
    ]);
    G['tv-rhyme'] = () => pick([
      {text:'Tìm 2 tiếng có vần "an".', answer:'Gợi ý: bàn, lan, can, than, màn...', skill:'Vần'},
      {text:'Tìm 2 tiếng có vần "ương".', answer:'Gợi ý: trường, thương, vườn? (vườn vần ươn) – tường, nương, đường...', skill:'Vần'},
      {text:'Tìm 2 tiếng có vần "iên".', answer:'Gợi ý: tiên, biển (biên), kiên, miền, điền...', skill:'Vần'}
    ]);
    G['tv-speaking'] = () => pick([
      {text:'Nói 2–3 câu giới thiệu về bản thân em (tên, tuổi, lớp, sở thích).', answer:'Gợi ý: Em tên là... Em học lớp... Em thích... (Nói rõ ràng, đủ ý, lễ phép.)', skill:'Nói/giới thiệu'},
      {text:'Nói 2–3 câu kể lại việc em đã làm để giúp đỡ bố mẹ.', answer:'Gợi ý: Sau giờ học, em quét nhà giúp mẹ... (Kể theo trình tự, dùng từ nối.)', skill:'Nói/giới thiệu'},
      {text:'Nói lời cảm ơn và lời xin lỗi trong hai tình huống: a) Bạn cho em mượn bút. b) Em đến lớp muộn.', answer:'Gợi ý: a) Cảm ơn bạn đã cho mình mượn bút! b) Em xin lỗi cô vì đến lớp muộn ạ!', skill:'Nói/giới thiệu'},
      {text:'Nói 2–3 câu kể về một người bạn thân của em.', answer:'Gợi ý: Bạn thân của em tên là... Bạn ấy rất...', skill:'Nói/giới thiệu'}
    ]);

    // ---- Mở rộng vốn từ ----
    const vocabPrompts = {
      'tv-vocab-family': [
        ['Kể 5 từ chỉ người thân trong gia đình.', 'Gợi ý: ông, bà, bố, mẹ, anh, chị, em...', 'Từ ngữ gia đình'],
        ['Đặt 1 câu với từ "yêu thương" nói về gia đình em.', 'Gợi ý: Ông bà luôn yêu thương con cháu.', 'Từ ngữ gia đình'],
        ['Kể 3 từ chỉ tình cảm giữa các thành viên trong gia đình.', 'Gợi ý: yêu thương, kính trọng, chăm sóc.', 'Từ ngữ gia đình']
      ],
      'tv-vocab-school': [
        ['Kể 5 từ chỉ đồ dùng học tập.', 'Gợi ý: bút, thước, sách, vở, cặp, tẩy, bảng...', 'Từ ngữ trường học'],
        ['Kể 5 từ chỉ hoạt động thường diễn ra ở trường học.', 'Gợi ý: giảng bài, học tập, đọc sách, chào cờ, vui chơi...', 'Từ ngữ trường học'],
        ['Đặt 1 câu với từ "thư viện".', 'Gợi ý: Giờ ra chơi, em thường vào thư viện đọc sách.', 'Từ ngữ trường học']
      ],
      'tv-vocab-nature': [
        ['Kể 5 từ chỉ sự vật trong thiên nhiên.', 'Gợi ý: mặt trời, mặt trăng, cây, sông, núi, mây, mưa...', 'Từ ngữ thiên nhiên'],
        ['Kể 5 từ chỉ hiện tượng thời tiết.', 'Gợi ý: mưa, nắng, gió, bão, sấm, chớp, tuyết...', 'Từ ngữ thiên nhiên'],
        ['Đặt 1 câu tả cảnh thiên nhiên có dùng từ chỉ màu sắc.', 'Gợi ý: Mặt hồ xanh biếc in bóng những hàng cây.', 'Từ ngữ thiên nhiên']
      ],
      'tv-vocab-country': [
        ['Kể 3 từ ngữ nói về quê hương hoặc đất nước.', 'Gợi ý: quê hương, Tổ quốc, yêu nước, ruộng đồng, làng xóm...', 'Từ ngữ quê hương'],
        ['Kể 3 danh lam thắng cảnh hoặc di tích lịch sử của nước ta.', 'Gợi ý: Vịnh Hạ Long, Cố đô Huế, Hoàng thành Thăng Long, Phố cổ Hội An...', 'Từ ngữ quê hương'],
        ['Đặt 1 câu với từ "quê hương".', 'Gợi ý: Quê hương em có cánh đồng lúa vàng óng.', 'Từ ngữ quê hương']
      ],
      'tv-vocab-jobs': [
        ['Kể tên 3 nghề nghiệp và nói mỗi nghề làm công việc gì.', 'Gợi ý: bác sĩ – chữa bệnh; giáo viên – dạy học; công nhân – làm sản phẩm...', 'Từ ngữ nghề nghiệp'],
        ['Kể tên 3 người làm nghề mà em biết ơn và lí do.', 'Gợi ý: bác sĩ chữa bệnh cho mọi người, bộ đội canh gác biển đảo...', 'Từ ngữ nghề nghiệp'],
        ['Đặt 1 câu với từ "bác sĩ".', 'Gợi ý: Bác sĩ đang khám bệnh cho bà em.', 'Từ ngữ nghề nghiệp']
      ],
      'tv-vocab-feelings': [
        ['Kể 4 từ chỉ cảm xúc của con người.', 'Gợi ý: vui, buồn, lo lắng, hồi hộp, tự hào, tức giận...', 'Từ ngữ cảm xúc'],
        ['Kể 3 từ chỉ cảm xúc vui tươi.', 'Gợi ý: vui vẻ, phấn khởi, hào hứng, vui mừng...', 'Từ ngữ cảm xúc'],
        ['Đặt 1 câu nói về cảm xúc của em khi đạt điểm tốt.', 'Gợi ý: Em rất vui và tự hào khi đạt điểm tốt.', 'Từ ngữ cảm xúc']
      ],
      'tv-vocab-community': [
        ['Kể 3 từ ngữ nói về hoạt động cộng đồng.', 'Gợi ý: đoàn kết, giúp đỡ, tình nguyện, quyên góp, chung sức...', 'Từ ngữ cộng đồng'],
        ['Kể 3 việc làm thể hiện tinh thần đoàn kết, giúp đỡ mọi người.', 'Gợi ý: quyên góp sách cho vùng lũ, nhặt rác làm sạch đường phố, thăm hỏi người già...', 'Từ ngữ cộng đồng'],
        ['Đặt 1 câu với từ "sẻ chia".', 'Gợi ý: Bạn bè nên sẻ chia khó khăn với nhau.', 'Từ ngữ cộng đồng']
      ],
      'tv-vocab-festival': [
        ['Kể tên 2 lễ hội ở Việt Nam và một hoạt động trong lễ hội đó.', 'Gợi ý: Tết Trung thu – rước đèn; Hội chọi trâu – xem chọi trâu...', 'Từ ngữ lễ hội'],
        ['Kể 3 từ ngữ chỉ hoạt động trong ngày Tết.', 'Gợi ý: gói bánh chưng, trang trí nhà cửa, chúc Tết, lì xì...', 'Từ ngữ lễ hội'],
        ['Đặt 1 câu với từ "lễ hội".', 'Gợi ý: Lễ hội Đền Hùng diễn ra vào ngày 10 tháng 3 âm lịch.', 'Từ ngữ lễ hội']
      ],
      'tv-vocab-morals': [
        ['Đặt câu với một từ ngữ thể hiện phẩm chất tốt (trung thực, nhân hậu, dũng cảm...).', 'Gợi ý: Bạn Lan rất trung thực vì đã trả lại chiếc bút nhặt được.', 'Từ ngữ đạo đức'],
        ['Kể 3 từ ngữ chỉ phẩm chất tốt của con người.', 'Gợi ý: trung thực, nhân hậu, dũng cảm, chăm chỉ, khiêm tốn...', 'Từ ngữ đạo đức'],
        ['Tìm từ trái nghĩa với "trung thực".', 'Gợi ý: dối trá, gian dối.', 'Từ ngữ đạo đức']
      ],
      'tv-vocab-peace': [
        ['Nêu 2 từ ngữ nói về hòa bình.', 'Gợi ý: hòa bình, hữu nghị, đoàn kết, thanh bình...', 'Từ ngữ hòa bình'],
        ['Đặt 1 câu với từ "hữu nghị".', 'Gợi ý: Nhân dân hai nước luôn giữ tình hữu nghị.', 'Từ ngữ hòa bình'],
        ['Kể 3 từ ngữ nói về ước vọng hòa bình.', 'Gợi ý: hòa bình, yên vui, thanh bình, tự do...', 'Từ ngữ hòa bình']
      ],
      'tv-vocab-civic': [
        ['Đặt câu có từ "trách nhiệm".', 'Gợi ý: Mỗi học sinh cần có trách nhiệm giữ gìn vệ sinh trường lớp.', 'Từ ngữ công dân'],
        ['Kể 3 việc làm thể hiện trách nhiệm của một công dân nhỏ tuổi.', 'Gợi ý: chấp hành luật giao thông, giữ vệ sinh nơi công cộng, bảo vệ cây xanh...', 'Từ ngữ công dân'],
        ['Nêu 2 từ ngữ nói về quyền và bổn phận của trẻ em.', 'Gợi ý: quyền được học tập, bổn phận vâng lời cha mẹ, chăm chỉ học hành...', 'Từ ngữ công dân']
      ]
    };
    Object.keys(vocabPrompts).forEach(tag => {
      G[tag] = () => {
        const p = pick(vocabPrompts[tag]);
        return {text:p[0], answer:p[1], skill:p[2]};
      };
    });

    G['tv-conjunction'] = () => pick([
      {text:'Điền quan hệ từ thích hợp: "Tuy trời mưa ... Lan vẫn đi học đều."', answer:'Tuy trời mưa nhưng Lan vẫn đi học đều.', skill:'Quan hệ từ'},
      {text:'Điền cặp quan hệ từ thích hợp: "... em chăm chỉ học tập ... em đạt kết quả tốt."', answer:'Vì em chăm chỉ học tập nên em đạt kết quả tốt.', skill:'Quan hệ từ'},
      {text:'Điền quan hệ từ thích hợp: "Chiếc bàn này bằng gỗ ... rất chắc chắn."', answer:'Chiếc bàn này bằng gỗ và rất chắc chắn. (hoặc "nhưng" tùy ý nghĩa)', skill:'Quan hệ từ'}
    ]);

    // ---- Biện pháp tu từ: so sánh, nhân hóa ----
    G['tv-compare'] = () => {
      const compareItems = [
        {s:'Mặt trăng tròn như cái đĩa.', a:'Mặt trăng', b:'cái đĩa'},
        {s:'Bạn Lan xinh như hoa.', a:'Bạn Lan', b:'bông hoa'},
        {s:'Mặt trời đỏ rực như quả cầu lửa.', a:'Mặt trời', b:'quả cầu lửa'},
        {s:'Dòng sông uốn lượn như một dải lụa.', a:'Dòng sông', b:'dải lụa'},
        {s:'Tiếng suối hát róc rách tựa tiếng đàn.', a:'Tiếng suối', b:'tiếng đàn'},
        {s:'Cô giáo dịu hiền như người mẹ hiền.', a:'Cô giáo', b:'người mẹ hiền'},
        {s:'Đôi mắt bé tròn xoe như hai hòn bi ve.', a:'Đôi mắt bé', b:'hai hòn bi ve'},
        {s:'Mặt biển xanh tựa tấm thảm khổng lồ.', a:'Mặt biển', b:'tấm thảm khổng lồ'}
      ];
      const it = pick(compareItems);
      const kind = randInt(1, 4);
      if(kind === 1){
        // Điền từ so sánh: chấp nhận cả "như" và "tựa"
        const blank = it.s.replace(/(như|tựa)/, '...');
        return {text:`Điền từ so sánh thích hợp vào chỗ chấm: "${blank}"`, answer:'như/tựa', skill:'So sánh', strict:true};
      }
      if(kind === 2){
        const plain = ['Bông hoa nở đỏ thắm.', 'Mẹ em nấu cơm rất ngon.', 'Bầu trời hôm nay cao và xanh.', 'Bạn Nam đang đọc sách.', 'Đàn cá bơi lội tung tăng.'];
        const opts = shuffle([it.s].concat(sample(plain, 3)));
        const letters = ['A','B','C','D'];
        const idx = opts.indexOf(it.s);
        const lines = opts.map((o, i) => `${letters[i]}. ${o}`).join('\n');
        return {text:`Câu nào có hình ảnh so sánh?\n${lines}`, answer:`${letters[idx]}. ${it.s}`, skill:'So sánh', strict:true};
      }
      if(kind === 3){
        return {text:`Trong câu "${it.s}", ${it.a} được so sánh với gì?`, answer:`${it.b}.`, skill:'So sánh'};
      }
      const topic = pick(['mặt trăng', 'bạn bè', 'cây cối', 'con vật em yêu thích', 'cô giáo em']);
      return {text:`Đặt 1 câu có hình ảnh so sánh về ${topic}.`, answer:'Gợi ý: Mặt trăng tròn như cái đĩa. / Bạn nhỏ xinh như bông hoa.', skill:'So sánh'};
    };

    G['tv-personify'] = () => {
      const personItems = [
        {s:'Ông mặt trời mỉm cười với em mỗi sáng.', w:'mỉm cười'},
        {s:'Những bông hoa phượng cười tươi trong nắng sớm.', w:'cười tươi'},
        {s:'Chị gió chải tóc cho hàng cây.', w:'chải tóc'},
        {s:'Đàn chim ca hát ríu rít trên cành.', w:'ca hát'},
        {s:'Cây bàng dang tay đón gió.', w:'dang tay'},
        {s:'Mặt trời thức dậy sau rặng núi.', w:'thức dậy'},
        {s:'Dòng suối thì thầm kể chuyện suốt đêm ngày.', w:'thì thầm'},
        {s:'Chiếc lá vàng nhảy múa trong gió thu.', w:'nhảy múa'},
        {s:'Bác trăng mỉm cười nhìn xuống trần gian.', w:'mỉm cười'}
      ];
      const it = pick(personItems);
      const kind = randInt(1, 3);
      if(kind === 1){
        return {text:`Trong câu "${it.s}", từ ngữ nào cho thấy sự vật được nhân hóa?`, answer:it.w, skill:'Nhân hóa'};
      }
      if(kind === 2){
        const plain = ['Mặt trời chiếu sáng khắp sân trường.', 'Cây bàng đứng ở giữa sân.', 'Dòng suối chảy qua làng.', 'Chiếc lá rụng xuống sân.', 'Mặt trăng sáng tỏ trên bầu trời.'];
        const opts = shuffle([it.s].concat(sample(plain, 3)));
        const letters = ['A','B','C','D'];
        const idx = opts.indexOf(it.s);
        const lines = opts.map((o, i) => `${letters[i]}. ${o}`).join('\n');
        return {text:`Câu nào có hình ảnh nhân hóa?\n${lines}`, answer:`${letters[idx]}. ${it.s}`, skill:'Nhân hóa', strict:true};
      }
      const topic = pick(['con vật em yêu thích', 'cây cối quanh em', 'mặt trời', 'dòng sông quê em', 'đồ dùng học tập của em']);
      return {text:`Đặt 1 câu có hình ảnh nhân hóa về ${topic}.`, answer:'Gợi ý: Ông mặt trời mỉm cười với em mỗi sáng. / Chị gió chải tóc cho hàng cây.', skill:'Nhân hóa'};
    };

    return G;
  }

  // ---------- English generators ----------
  function makeEnglishGenerators(){
    const G = {};
    const vocab = VOCAB_EN;

    // ---------- Vocabulary bank helpers ----------
    const ALL_PAIRS = [];
    Object.keys(vocab).forEach(tag => {
      vocab[tag].forEach(pair => ALL_PAIRS.push({ en: pair[0], vi: pair[1], tag }));
    });
    const EN_KEY = s => String(s || '').trim().toLowerCase();
    const VI_KEY = s => normalize(s);
    const EN_MEANINGS = {};
    const VI_MEANINGS = {};
    ALL_PAIRS.forEach(p => {
      (EN_MEANINGS[EN_KEY(p.en)] = EN_MEANINGS[EN_KEY(p.en)] || new Set()).add(p.vi);
      (VI_MEANINGS[VI_KEY(p.vi)] = VI_MEANINGS[VI_KEY(p.vi)] || new Set()).add(p.en);
    });
    function enIsAmbiguous(en){ return EN_MEANINGS[EN_KEY(en)].size > 1; }
    function viIsAmbiguous(vi){ return VI_MEANINGS[VI_KEY(vi)].size > 1; }

    function pickDistractors(kind, pair, n){
      const key = kind === 'en' ? 'en' : 'vi';
      const keyFn = kind === 'en' ? EN_KEY : VI_KEY;
      // pair có thể là mảng [en, vi] hoặc đối tượng {en, vi}
      const pairArr = Array.isArray(pair);
      const correctVal = pairArr ? pair[key === 'en' ? 0 : 1] : pair[key];
      const pairEn = pairArr ? pair[0] : pair.en;
      const pairVi = pairArr ? pair[1] : pair.vi;
      const seen = new Set([keyFn(correctVal)]);
      const seenRaw = new Set([String(correctVal).trim().toLowerCase()]);
      const pool = shuffle(ALL_PAIRS).filter(x => {
        const v = keyFn(x[key]);
        const raw = String(x[key]).trim().toLowerCase();
        if(seen.has(v) || seenRaw.has(raw)) return false;
        if(kind === 'en' && VI_KEY(x.vi) === VI_KEY(pairVi)) return false;
        if(kind === 'vi' && EN_KEY(x.en) === EN_KEY(pairEn)) return false;
        seen.add(v);
        seenRaw.add(raw);
        return true;
      });
      return pool.slice(0, n).map(x => x[key]);
    }

    function makeChoice(prompt, correct, distractors, answerValue, skill){
      if(!correct || distractors.length < 3) return null;
      const opts = shuffle([{ v: correct, ok: true }].concat(distractors.map(v => ({ v: v, ok: false }))));
      const idx = opts.findIndex(o => o.ok);
      if(idx < 0) return null;
      const letters = ['A', 'B', 'C', 'D'];
      const lines = opts.map((o, i) => `${letters[i]}. ${o.v}`);
      return {
        text: `${prompt}\n${lines.join('\n')}`,
        answer: `${letters[idx]}. ${answerValue}`,
        skill: skill,
        strict: true
      };
    }

    const VOCAB_TYPES = ['vi-en', 'en-vi', 'mcq-vi-en', 'mcq-en-vi', 'missing-letter', 'scramble', 'odd-one-out'];

    function vocabQuiz(tag){
      const pairs = (vocab[tag] || []).slice();
      if(!pairs.length) return null;
      const skill = VOCAB_LABEL[tag] || 'Từ vựng';
      for(let attempt = 0; attempt < 10; attempt++){
        const p = pick(pairs);
        const enWord = p[0], viMeaning = p[1];
        const type = pick(VOCAB_TYPES);
        let q = null;

        if(type === 'vi-en'){
          if(!viIsAmbiguous(viMeaning)){
            q = { text: `Dịch sang tiếng Anh: "${viMeaning}"`, answer: enWord, skill: skill, strict: true };
          }
        } else if(type === 'en-vi'){
          q = { text: `Từ tiếng Anh "${enWord}" có nghĩa là gì?`, answer: viMeaning, skill: skill, strict: true };
        } else if(type === 'mcq-vi-en'){
          if(!viIsAmbiguous(viMeaning)){
            const ds = pickDistractors('en', p, 3);
            if(ds.length === 3) q = makeChoice(`Chọn từ tiếng Anh đúng cho nghĩa "${viMeaning}":`, enWord, ds, enWord, skill);
          }
        } else if(type === 'mcq-en-vi'){
          const ds = pickDistractors('vi', p, 3);
          if(ds.length === 3) q = makeChoice(`Chọn nghĩa đúng của từ tiếng Anh "${enWord}":`, viMeaning, ds, viMeaning, skill);
        } else if(type === 'missing-letter'){
          if(/^[A-Za-z]{3,}$/.test(enWord)){
            const idx = randInt(0, enWord.length - 1);
            const shown = enWord.slice(0, idx) + '_' + enWord.slice(idx + 1);
            q = { text: `Điền chữ cái còn thiếu: "${shown}" (nghĩa: ${viMeaning})`, answer: enWord[idx], skill: skill, strict: true };
          } else {
            const words = enWord.split(' ');
            const wIdx = randInt(0, words.length - 1);
            const target = words[wIdx];
            if(/^[A-Za-z]{3,}$/.test(target)){
              const cIdx = randInt(0, target.length - 1);
              const broken = target.slice(0, cIdx) + '_' + target.slice(cIdx + 1);
              const copy = words.slice(); copy[wIdx] = broken;
              q = { text: `Điền chữ cái còn thiếu: "${copy.join(' ')}" (nghĩa: ${viMeaning})`, answer: target[cIdx], skill: skill, strict: true };
            }
          }
        } else if(type === 'scramble'){
          if(/^[A-Za-z]{3,9}$/.test(enWord)){
            let letters = shuffle(enWord.split(''));
            if(letters.join('').toLowerCase() === enWord.toLowerCase()) letters = letters.reverse();
            q = { text: `Sắp xếp các chữ cái để được từ tiếng Anh có nghĩa "${viMeaning}": ${letters.join(', ')}`, answer: enWord, skill: skill, strict: true };
          } else if(enWord.indexOf(' ') > 0 && enWord.length <= 22){
            let parts = shuffle(enWord.split(' '));
            if(parts.join(' ').toLowerCase() === enWord.toLowerCase()) parts = parts.reverse();
            q = { text: `Sắp xếp các từ để được cụm từ tiếng Anh có nghĩa "${viMeaning}": ${parts.join(' / ')}`, answer: enWord, skill: skill, strict: true };
          }
        } else if(type === 'odd-one-out'){
          const samePool = pairs.filter(x => EN_KEY(x[0]) !== EN_KEY(enWord) && VI_KEY(x[1]) !== VI_KEY(viMeaning));
          const same = sample(samePool, 2);
          if(same.length === 2){
            const usedEn = new Set([enWord, same[0][0], same[1][0]].map(EN_KEY));
            const usedVi = new Set([viMeaning, same[0][1], same[1][1]].map(VI_KEY));
            const intruders = ALL_PAIRS.filter(x => x.tag !== tag && !usedEn.has(EN_KEY(x.en)) && !usedVi.has(VI_KEY(x.vi)));
            if(intruders.length){
              const intr = pick(intruders);
              q = makeChoice('Từ nào khác nhóm nhất?', intr.en, [enWord, same[0][0], same[1][0]], intr.en, skill);
            }
          }
        }

        if(q && q.text && q.answer) return q;
      }
      const p = pick(pairs);
      return { text: `Từ tiếng Anh "${p[0]}" có nghĩa là gì?`, answer: p[1], skill: skill, strict: true };
    }

    const VOCAB_GENS = {};
    Object.keys(vocab).forEach(tag => { const g = () => vocabQuiz(tag); VOCAB_GENS[tag] = g; G[tag] = g; });

    // ---------- Sentence & grammar generators ----------
    G['en-greeting'] = () => pick([
      {text:'Chọn câu trả lời đúng:\n"Hello! What\'s your name?"\nA. I\'m fine.\nB. My name is Lan.\nC. I\'m eight.', answer:'B. My name is Lan.', skill:'Chào hỏi', strict:true},
      {text:'Điền từ thích hợp vào chỗ trống: "____, Nam! How are you?" (chọn: Hello / Goodbye)', answer:'Hello', skill:'Chào hỏi', strict:true},
      {text:'Dịch sang tiếng Việt: "Nice to meet you."', answer:'Rất vui được gặp bạn.', skill:'Chào hỏi'},
      {text:'Chọn câu đúng để giới thiệu tên em:\nA. Hello, my name is Lan.\nB. Hello, my name Lan.\nC. Hello, name is Lan.', answer:'A. Hello, my name is Lan.', skill:'Chào hỏi', strict:true},
      {text:'Hoàn thành câu: "Hello! My ____ is Nam." (name / old)', answer:'name', skill:'Chào hỏi', strict:true},
      {text:'Chọn câu hỏi tên đúng:\nA. What your name?\nB. What is your name?\nC. How your name?', answer:'B. What is your name?', skill:'Chào hỏi', strict:true},
      {text:'Sắp xếp các từ để tạo câu: name / My / is / Lan / .', answer:'My name is Lan.', skill:'Chào hỏi', strict:true},
      {text:'Dịch sang tiếng Anh: "Tạm biệt, hẹn gặp lại!"', answer:'Goodbye, see you again!', skill:'Chào hỏi'}
    ]);

    G['en-like'] = () => pick([
      {text:'Sắp xếp câu: like / I / apples / .', answer:'I like apples.', skill:'Mẫu câu I like...', strict:true},
      {text:'Sắp xếp câu: bananas / I / like / don\'t / .', answer:'I don\'t like bananas.', skill:'Mẫu câu I like...', strict:true},
      {text:'Dịch sang tiếng Anh: "Tôi thích chuối."', answer:'I like bananas.', skill:'Mẫu câu I like...'},
      {text:'Chọn câu đúng:\nA. I like apples.\nB. I likes apples.\nC. I liking apples.', answer:'A. I like apples.', skill:'Mẫu câu I like...', strict:true},
      {text:'Hoàn thành câu: I ____ (like) milk.', answer:'like', skill:'Mẫu câu I like...', strict:true},
      {text:'Hoàn thành câu: She ____ (like) bananas.', answer:'likes', skill:'Mẫu câu I like...', strict:true},
      {text:'Chọn từ đúng: I don\'t ____ fish.\nA. likes\nB. like\nC. liking', answer:'B. like', skill:'Mẫu câu I like...', strict:true},
      {text:'Dịch sang tiếng Việt: "I like apples."', answer:'Tôi thích táo.', skill:'Mẫu câu I like...'}
    ]);

    G['en-can'] = () => pick([
      {text:'Chọn đáp án đúng: "A bird can ____."\nA. swim\nB. fly\nC. read', answer:'B. fly', skill:'Can/Can\'t', strict:true},
      {text:'Dịch sang tiếng Việt: "I can swim but I can\'t fly."', answer:'Tôi có thể bơi nhưng tôi không thể bay.', skill:'Can/Can\'t'},
      {text:'Hoàn thành câu: A fish can ____. (swim / read)', answer:'swim', skill:'Can/Can\'t', strict:true},
      {text:'Chọn câu đúng:\nA. I can swim.\nB. I can swims.\nC. I can swimming.', answer:'A. I can swim.', skill:'Can/Can\'t', strict:true},
      {text:'Hoàn thành câu: A cat can ____ (climb) a tree.', answer:'climb', skill:'Can/Can\'t', strict:true},
      {text:'Hoàn thành câu: I ____ (can) ride a bike.', answer:'can', skill:'Can/Can\'t', strict:true},
      {text:'Chọn câu hỏi đúng:\nA. Can you swim?\nB. You can swim?\nC. Can you swims?', answer:'A. Can you swim?', skill:'Can/Can\'t', strict:true},
      {text:'Dịch sang tiếng Anh: "Tôi có thể hát."', answer:'I can sing.', skill:'Can/Can\'t'}
    ]);

    G['en-thisthat'] = () => pick([
      {text:'Điền This hoặc That: "____ is my book." (quyển sách ở gần)', answer:'This', skill:'This/That', strict:true},
      {text:'Điền This hoặc That: "____ is a kite." (cái diều ở xa)', answer:'That', skill:'This/That', strict:true},
      {text:'Điền This hoặc That: "____ is my pen." (cây bút ở gần)', answer:'This', skill:'This/That', strict:true},
      {text:'Điền This hoặc That: "____ is my school bag." (cặp sách ở xa)', answer:'That', skill:'This/That', strict:true},
      {text:'Điền This hoặc That: "Is ____ your ruler?" (thước kẻ ở gần)', answer:'this', skill:'This/That', strict:true},
      {text:'Điền This hoặc That: "Is ____ your pencil?" (bút chì ở xa)', answer:'that', skill:'This/That', strict:true},
      {text:'Chọn câu đúng:\nA. This is a book.\nB. This a book.\nC. This are a book.', answer:'A. This is a book.', skill:'This/That', strict:true},
      {text:'Dịch sang tiếng Anh: "Đây là cái bàn của tôi."', answer:'This is my table.', skill:'This/That'}
    ]);

    G['en-preposition'] = () => pick([
      {text:'Điền in / on / under: The cat is ____ the table. (con mèo ở dưới cái bàn)', answer:'under', skill:'Giới từ', strict:true},
      {text:'Điền in / on / under: The book is ____ the bag. (quyển sách ở trong cặp)', answer:'in', skill:'Giới từ', strict:true},
      {text:'Điền in / on / under: The pen is ____ the desk. (cây bút ở trên bàn)', answer:'on', skill:'Giới từ', strict:true},
      {text:'Điền in / on / under: The dog is ____ the chair. (con chó ở dưới cái ghế)', answer:'under', skill:'Giới từ', strict:true},
      {text:'Điền in / on / under: The apples are ____ the box. (những quả táo ở trong hộp)', answer:'in', skill:'Giới từ', strict:true},
      {text:'Điền in / on / under: The picture is ____ the wall. (bức tranh ở trên tường)', answer:'on', skill:'Giới từ', strict:true},
      {text:'Điền in / on / under: The ball is ____ the bed. (quả bóng ở dưới giường)', answer:'under', skill:'Giới từ', strict:true},
      {text:'Điền in / on / under: The ruler is ____ the notebook. (thước kẻ ở trên quyển vở)', answer:'on', skill:'Giới từ', strict:true}
    ]);

    G['en-time'] = () => {
      const h = randInt(1, 12);
      const nums = ['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
      const kind = randInt(1, 4);
      if(kind === 1) return {text:`What time is it? It's ${h} o'clock. (Dịch sang tiếng Việt)`, answer:`Bây giờ là ${h} giờ đúng.`, skill:'Giờ giấc'};
      if(kind === 2) return {text:`Dịch sang tiếng Anh: "Bây giờ là ${h} giờ."`, answer:`It's ${h} o'clock.`, skill:'Giờ giấc'};
      if(kind === 3) return {text:'Sắp xếp các từ để tạo câu hỏi: is / What / it / time / ?', answer:'What time is it?', skill:'Giờ giấc', strict:true};
      return {text:`Chọn câu đúng:\nA. It's ${nums[h]} o'clock.\nB. It's ${nums[h]} oclock.\nC. It's ${nums[h]} clock.`, answer:`A. It's ${nums[h]} o'clock.`, skill:'Giờ giấc', strict:true};
    };

    G['en-days'] = () => {
      const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
      const viDays = ['thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy','Chủ nhật'];
      const kind = randInt(1, 4);
      if(kind === 1){
        const i = randInt(0, 6);
        return {text:`Hôm nay là ${viDays[i]}. Hỏi ngày mai là thứ mấy?`, answer:viDays[(i + 1) % 7], skill:'Ngày trong tuần', strict:true};
      }
      if(kind === 2){
        const start = randInt(0, 3), len = randInt(4, 5);
        const seq = []; for(let k = 0; k < len; k++) seq.push(days[start + k]);
        const shuffled = shuffle(seq.slice());
        if(shuffled.join(',') === seq.join(',')) shuffled.reverse();
        return {text:`Sắp xếp các ngày sau theo đúng thứ tự: ${shuffled.join(', ')}`, answer:seq.join(', '), skill:'Ngày trong tuần', strict:true};
      }
      if(kind === 3){
        const i = randInt(0, 6);
        return {text:`Từ tiếng Anh "${days[i]}" là thứ mấy trong tuần?`, answer:viDays[i], skill:'Ngày trong tuần', strict:true};
      }
      const i = randInt(0, 6);
      return {text:`Điền từ tiếng Anh: "${viDays[i]}" = ____`, answer:days[i], skill:'Ngày trong tuần', strict:true};
    };

    G['en-birthday'] = () => pick([
      {text:'Hoàn thành câu hỏi: "How old ____ you?" (are / is / am)', answer:'are', skill:'Tuổi', strict:true},
      {text:'Chọn câu đúng để nói em 8 tuổi:\nA. I\'m eight years old.\nB. I\'m eight years.\nC. I eight years old.', answer:'A. I\'m eight years old.', skill:'Tuổi', strict:true},
      {text:'Chọn câu hỏi đúng:\nA. How old are you?\nB. How are old you?\nC. How old you are?', answer:'A. How old are you?', skill:'Tuổi', strict:true},
      {text:'Sắp xếp các từ: old / How / you / are / ?', answer:'How old are you?', skill:'Tuổi', strict:true},
      {text:'Điền số tuổi bằng chữ tiếng Anh: "I\'m ____ years old." (8 tuổi)', answer:'eight', skill:'Tuổi', strict:true},
      {text:'Điền số tuổi bằng chữ tiếng Anh: "She is ____ years old." (10 tuổi)', answer:'ten', skill:'Tuổi', strict:true},
      {text:'Điền từ còn thiếu: "This is my sister. ____ is six years old." (He / She)', answer:'She', skill:'Tuổi', strict:true}
    ]);

    G['en-comparative'] = () => pick([
      {text:'Điền dạng đúng của tính từ trong ngoặc: A tiger is ____ (big) than a cat.', answer:'bigger', skill:'So sánh hơn', strict:true},
      {text:'Điền dạng đúng của tính từ trong ngoặc: This book is ____ (interesting) than that one.', answer:'more interesting', skill:'So sánh hơn', strict:true},
      {text:'Điền dạng đúng của tính từ trong ngoặc: A car is ____ (fast) than a bike.', answer:'faster', skill:'So sánh hơn', strict:true},
      {text:'Điền dạng đúng của tính từ trong ngoặc: An elephant is ____ (strong) than a monkey.', answer:'stronger', skill:'So sánh hơn', strict:true},
      {text:'Điền dạng đúng của tính từ trong ngoặc: My brother is ____ (tall) than me.', answer:'taller', skill:'So sánh hơn', strict:true},
      {text:'Điền dạng đúng của tính từ trong ngoặc: In summer, it is ____ (hot) than in winter.', answer:'hotter', skill:'So sánh hơn', strict:true},
      {text:'Điền dạng đúng của tính từ trong ngoặc: This bag is ____ (good) than that bag.', answer:'better', skill:'So sánh hơn', strict:true},
      {text:'Điền dạng đúng của tính từ trong ngoặc: A mouse is ____ (small) than a cat.', answer:'smaller', skill:'So sánh hơn', strict:true},
      {text:'Chọn câu đúng:\nA. She is taller than me.\nB. She is more tall than me.\nC. She is taller me.', answer:'A. She is taller than me.', skill:'So sánh hơn', strict:true}
    ]);

    G['en-past-simple'] = () => pick([
      {text:'Chia động từ trong ngoặc ở thì quá khứ đơn: Yesterday, I ____ (go) to the park.', answer:'went', skill:'Quá khứ đơn', strict:true},
      {text:'Chia động từ trong ngoặc ở thì quá khứ đơn: Last Sunday, we ____ (play) football.', answer:'played', skill:'Quá khứ đơn', strict:true},
      {text:'Chia động từ trong ngoặc ở thì quá khứ đơn: Last night, my mother ____ (cook) noodles.', answer:'cooked', skill:'Quá khứ đơn', strict:true},
      {text:'Chia động từ trong ngoặc ở thì quá khứ đơn: Yesterday, Lan ____ (watch) TV.', answer:'watched', skill:'Quá khứ đơn', strict:true},
      {text:'Chia động từ trong ngoặc ở thì quá khứ đơn: Last week, my family ____ (visit) our grandparents.', answer:'visited', skill:'Quá khứ đơn', strict:true},
      {text:'Chia động từ trong ngoặc ở thì quá khứ đơn: Last weekend, Nam ____ (help) his mum.', answer:'helped', skill:'Quá khứ đơn', strict:true},
      {text:'Chia động từ trong ngoặc ở thì quá khứ đơn: Yesterday, the weather ____ (be) sunny.', answer:'was', skill:'Quá khứ đơn', strict:true},
      {text:'Chọn câu đúng:\nA. I went to school yesterday.\nB. I go to school yesterday.\nC. I goed to school yesterday.', answer:'A. I went to school yesterday.', skill:'Quá khứ đơn', strict:true},
      {text:'Chọn câu đúng:\nA. She watched TV last night.\nB. She watch TV last night.\nC. She watches TV last night.', answer:'A. She watched TV last night.', skill:'Quá khứ đơn', strict:true}
    ]);

    G['en-health'] = () => pick([
      {text:'Chọn lời khuyên đúng: "I have a headache."\nA. You should drink some water and rest.\nB. You should eat more candy.', answer:'A. You should drink some water and rest.', skill:'Sức khỏe', strict:true},
      {text:'Dịch sang tiếng Việt: "You should brush your teeth every day."', answer:'Bạn nên đánh răng mỗi ngày.', skill:'Sức khỏe'},
      {text:'Chọn lời khuyên đúng: "I have a toothache."\nA. You should go to the dentist.\nB. You should eat ice cream.', answer:'A. You should go to the dentist.', skill:'Sức khỏe', strict:true},
      {text:'Hoàn thành câu: "I have a fever." - "You should ____ some medicine." (take / eat)', answer:'take', skill:'Sức khỏe', strict:true},
      {text:'Hoàn thành câu: You shouldn\'t ____ too much candy. (eat / drink)', answer:'eat', skill:'Sức khỏe', strict:true},
      {text:'Dịch sang tiếng Anh: "Bạn nên nghỉ ngơi."', answer:'You should rest.', skill:'Sức khỏe'},
      {text:'Chọn lời khuyên tốt:\nA. You should wash your hands before eating.\nB. You should play outside in the rain.', answer:'A. You should wash your hands before eating.', skill:'Sức khỏe', strict:true},
      {text:'Hoàn thành câu: I have a sore ____. (throat / nose)', answer:'throat', skill:'Sức khỏe', strict:true}
    ]);

    G['en-directions'] = () => pick([
      {text:'Dịch sang tiếng Việt: "Turn left. Then go straight."', answer:'Rẽ trái. Sau đó đi thẳng.', skill:'Chỉ đường'},
      {text:'Dịch sang tiếng Việt: "Turn right at the corner."', answer:'Rẽ phải ở góc phố.', skill:'Chỉ đường'},
      {text:'Dịch sang tiếng Anh: "Rẽ trái."', answer:'Turn left.', skill:'Chỉ đường'},
      {text:'Dịch sang tiếng Anh: "Đi thẳng."', answer:'Go straight.', skill:'Chỉ đường'},
      {text:'Chọn câu đúng để nói bưu điện ở đối diện ngân hàng:\nA. The post office is opposite the bank.\nB. The post office is near the bank.', answer:'A. The post office is opposite the bank.', skill:'Chỉ đường', strict:true},
      {text:'Điền từ thích hợp: The park is ____ my house. (gần nhà em)', answer:'near', skill:'Chỉ đường', strict:true},
      {text:'Chọn câu đúng:\nA. Go straight.\nB. Go straightly.\nC. Going straight.', answer:'A. Go straight.', skill:'Chỉ đường', strict:true},
      {text:'Điền từ thích hợp: Turn ____ at the corner. (rẽ trái)', answer:'left', skill:'Chỉ đường', strict:true}
    ]);

    G['en-shopping'] = () => pick([
      {text:'Hoàn thành câu: "How much ____ this pen?" (is / are)', answer:'is', skill:'Mua sắm', strict:true},
      {text:'Hoàn thành câu: "How much ____ these books?" (is / are)', answer:'are', skill:'Mua sắm', strict:true},
      {text:'Sắp xếp các từ: much / How / is / this / bag / ?', answer:'How much is this bag?', skill:'Mua sắm', strict:true},
      {text:'Chọn câu hỏi đúng để hỏi giá:\nA. How much is this T-shirt?\nB. How many is this T-shirt?\nC. How is much this T-shirt?', answer:'A. How much is this T-shirt?', skill:'Mua sắm', strict:true},
      {text:'Dịch sang tiếng Anh: "Cái mũ này giá bao nhiêu?"', answer:'How much is this hat?', skill:'Mua sắm'},
      {text:'Hoàn thành câu: "It ____ ten thousand dong." (is / are)', answer:'is', skill:'Mua sắm', strict:true},
      {text:'Chọn câu đúng:\nA. How much are these shoes?\nB. How much is these shoes?\nC. How much these shoes are?', answer:'A. How much are these shoes?', skill:'Mua sắm', strict:true},
      {text:'Điền từ: I want to ____ a new book. (buy / sell)', answer:'buy', skill:'Mua sắm', strict:true}
    ]);

    G['en-festival'] = () => pick([
      {text:'Chọn từ đúng: We ____ Tet in January or February. (celebrate / decorate)', answer:'celebrate', skill:'Lễ hội', strict:true},
      {text:'Hoàn thành câu: At Tet, children get lucky money in red ____. (envelopes / presents)', answer:'envelopes', skill:'Lễ hội', strict:true},
      {text:'Chọn nghĩa đúng của câu: "Tet is my favourite holiday."\nA. Tết là ngày lễ yêu thích của tôi.\nB. Tết là ngày lễ buồn.\nC. Tết là một món ăn.', answer:'A. Tết là ngày lễ yêu thích của tôi.', skill:'Lễ hội', strict:true},
      {text:'Sắp xếp các từ: celebrate / We / Tet / .', answer:'We celebrate Tet.', skill:'Lễ hội', strict:true},
      {text:'Điền từ: Children get ____ money at Tet. (lucky / happy)', answer:'lucky', skill:'Lễ hội', strict:true},
      {text:'Dịch sang tiếng Anh: "Tết là một ngày lễ lớn ở Việt Nam."', answer:'Tet is a big holiday in Vietnam.', skill:'Lễ hội'},
      {text:'Chọn từ đúng: People ____ their houses before Tet. (clean / cleaning)', answer:'clean', skill:'Lễ hội', strict:true}
    ]);

    G['en-holiday'] = () => pick([
      {text:'Điền từ: We go to the ____ in summer. (beach / school)', answer:'beach', skill:'Kỳ nghỉ', strict:true},
      {text:'Chọn câu đúng:\nA. Last summer, I went to Da Nang.\nB. Last summer, I go to Da Nang.\nC. Last summer, I goed to Da Nang.', answer:'A. Last summer, I went to Da Nang.', skill:'Kỳ nghỉ', strict:true},
      {text:'Chia động từ ở quá khứ đơn: Last summer, we ____ (visit) Ha Long Bay.', answer:'visited', skill:'Kỳ nghỉ', strict:true},
      {text:'Điền từ: I need a ____ to carry my clothes on holiday. (suitcase / camera)', answer:'suitcase', skill:'Kỳ nghỉ', strict:true},
      {text:'Điền từ: We took a lot of photos with a ____. (camera / suitcase)', answer:'camera', skill:'Kỳ nghỉ', strict:true},
      {text:'Chọn từ đúng: We ____ a lot of souvenirs for our friends. (buyed / bought)', answer:'bought', skill:'Kỳ nghỉ', strict:true},
      {text:'Sắp xếp các từ: holiday / a / It\'s / wonderful / .', answer:'It\'s a wonderful holiday.', skill:'Kỳ nghỉ', strict:true},
      {text:'Dịch sang tiếng Anh: "Tôi thích đi biển vào mùa hè."', answer:'I like going to the beach in summer.', skill:'Kỳ nghỉ'}
    ]);

    G['en-adjectives'] = () => pick([
      {text:'Chọn từ trái nghĩa của "tall":\nA. big\nB. short\nC. strong', answer:'B. short', skill:'Tính từ', strict:true},
      {text:'Dịch sang tiếng Việt: "She has long black hair."', answer:'Cô ấy có mái tóc dài màu đen.', skill:'Miêu tả'},
      {text:'Điền từ trái nghĩa: big >< ____', answer:'small', skill:'Tính từ', strict:true},
      {text:'Điền từ trái nghĩa: young >< ____', answer:'old', skill:'Tính từ', strict:true},
      {text:'Điền từ trái nghĩa: fast >< ____', answer:'slow', skill:'Tính từ', strict:true},
      {text:'Điền từ trái nghĩa: long >< ____', answer:'short', skill:'Tính từ', strict:true},
      {text:'Điền từ trái nghĩa: hot >< ____', answer:'cold', skill:'Tính từ', strict:true},
      {text:'Điền từ trái nghĩa: happy >< ____', answer:'sad', skill:'Tính từ', strict:true},
      {text:'Chọn câu đúng:\nA. He is tall and strong.\nB. He is tall and strongly.\nC. He tall and strong.', answer:'A. He is tall and strong.', skill:'Tính từ', strict:true}
    ]);

    G['en-spelling'] = () => pick([
      {text:'Đánh vần từ sau bằng tiếng Anh: "name"', answer:'n - a - m - e', skill:'Đánh vần', strict:true},
      {text:'Đánh vần từ sau bằng tiếng Anh: "cat"', answer:'c - a - t', skill:'Đánh vần', strict:true},
      {text:'Đánh vần từ sau bằng tiếng Anh: "book"', answer:'b - o - o - k', skill:'Đánh vần', strict:true},
      {text:'Đánh vần từ sau bằng tiếng Anh: "friend"', answer:'f - r - i - e - n - d', skill:'Đánh vần', strict:true},
      {text:'Điền chữ cái còn thiếu: "fr_end" (bạn bè)', answer:'i', skill:'Đánh vần', strict:true},
      {text:'Chọn cách viết đúng:\nA. banana\nB. bananna\nC. bannana', answer:'A. banana', skill:'Đánh vần', strict:true},
      {text:'Chọn cách viết đúng:\nA. school\nB. shool\nC. schoool', answer:'A. school', skill:'Đánh vần', strict:true},
      {text:'Chọn cách viết đúng:\nA. beautiful\nB. beatiful\nC. beautifull', answer:'A. beautiful', skill:'Đánh vần', strict:true}
    ]);

    // Các tag vừa có bộ từ vựng vừa có câu hỏi mẫu câu/ngữ pháp: trộn đều hai nhóm câu hỏi
    // để bài luyện tập phong phú, không lặp lại một kiểu duy nhất.
    Object.keys(vocab).forEach(tag => {
      const hand = G[tag];
      if(hand && hand !== VOCAB_GENS[tag]){
        const vocabGen = VOCAB_GENS[tag];
        G[tag] = () => (Math.random() < 0.5 ? vocabGen() : hand());
      }
    });

    return G;
  }

  // ---------- Build generator map ----------
  const MATH = makeMathGenerators();
  const VI = makeVietnameseGenerators();
  const EN = makeEnglishGenerators();

  function getGenerator(subject, tag){
    if(subject === 'toan') return MATH[tag] || null;
    if(subject === 'tieng-viet') return VI[tag] || null;
    if(subject === 'tieng-anh') return EN[tag] || null;
    return null;
  }

  function genericFor(subject){
    if(subject === 'toan') return MATH['add-100-nc'];
    if(subject === 'tieng-viet') return VI['tv-reading-short'];
    if(subject === 'tieng-anh') return EN['en-greeting'];
    return () => ({text:'Câu hỏi luyện tập.', answer:'—', skill:'Luyện tập'});
  }

  // ---------- Tư duy: bộ sinh câu hỏi rèn tư duy (module riêng) ----------
  // Mỗi câu tư duy: { text, answer, hint, explain, steps[], skill, strict }.
  // - hint: gợi ý hướng suy nghĩ (không phải đáp án)
  // - steps: các bước phương pháp (không chứa số liệu/đáp án)
  // - explain: lời giải thích ngắn vì sao ra đáp án (hiện riêng khi xem đáp án)
  const THINK_GROUPS = [
    { id: 'quy-luat', name: 'Quy luật & dãy số', icon: '🔢', desc: 'Nhìn ra quy luật ẩn trong dãy số, hình và chữ cái để đoán phần tiếp theo.', skills: ['Quan sát', 'Dự đoán', 'Kiểm chứng'] },
    { id: 'suy-luan', name: 'Suy luận logic', icon: '🧩', desc: 'Từ vài dữ kiện rời rạc, biết loại trừ và suy ra điều chắc chắn đúng.', skills: ['Loại trừ', 'Lập luận', 'Suy luận có điều kiện'] },
    { id: 'toan-tu-duy', name: 'Toán tư duy', icon: '🧮', desc: 'Các bài toán đố cần đi ngược, lập luận nhiều bước thay vì áp công thức.', skills: ['Tính ngược', 'Mô hình hóa', 'Lập luận số học'] },
    { id: 'hinh-hoc', name: 'Hình học & không gian', icon: '📐', desc: 'Đếm hình, tưởng tượng gấp – cắt – xoay và nhìn hình học bằng mắt tư duy.', skills: ['Quan sát có hệ thống', 'Tưởng tượng không gian', 'Đếm không sót'] },
    { id: 'ngon-ngu', name: 'Tư duy ngôn ngữ', icon: '📖', desc: 'Hiểu nghĩa, tìm quan hệ giữa các từ, phát hiện cái khác nhóm và giải câu đố.', skills: ['Liên tưởng', 'Phân loại', 'Hiểu nghĩa bóng'] },
    { id: 'english', name: 'Tư duy Tiếng Anh', icon: '🌍', desc: 'Đố vui, tìm từ khác nhóm, suy luận đơn giản bằng tiếng Anh để dùng ngôn ngữ để nghĩ.', skills: ['Vocabulary logic', 'Word play', 'Mini logic'] }
  ];

  function thinkTier(level){
    const l = String(level || '').toLowerCase();
    if(l === 'kham-pha' || l === 'easy') return 'easy';
    if(l === 'thach-thuc' || l === 'hard') return 'hard';
    return 'medium';
  }
  function tdCtx(o){
    const opts = (o && typeof o === 'object') ? o : {};
    return { grade: clamp(parseInt(opts.grade, 10) || 3, 1, 5), tier: thinkTier(opts.level) };
  }
  function tdPick(tier, easy, medium, hard){
    return tier === 'easy' ? easy : tier === 'hard' ? hard : medium;
  }
  const TD_STEPS = {
    pattern: [
      'Viết các số (hoặc ký hiệu) ra nháp và quan sát xem chúng thay đổi theo chiều nào.',
      'Thử tìm hiệu hoặc thương giữa hai số liền nhau để phát hiện quy luật.',
      'Kiểm tra quy luật vừa đoán với tất cả các số trong dãy, không chỉ một cặp.',
      'Áp dụng quy luật cho phần còn thiếu rồi thử lại một lần nữa.'
    ],
    logic: [
      'Gạch dưới các dữ kiện quan trọng và câu hỏi cần trả lời.',
      'Tóm tắt dữ kiện thành sơ đồ, bảng hoặc các mũi tên ra nháp.',
      'Loại dần những khả năng không thể xảy ra, giữ lại điều chắc chắn đúng.',
      'Thử lại bằng cách kiểm tra từng dữ kiện đề bài với kết quả vừa tìm.'
    ],
    reverse: [
      'Xác định rõ các bước đã làm và kết quả cuối cùng của bài toán.',
      'Đi ngược từ kết quả: phép cộng đổi thành phép trừ, phép trừ đổi thành phép cộng, phép nhân đổi thành phép chia.',
      'Thực hiện lần lượt các phép tính ngược theo đúng thứ tự ngược lại.',
      'Thử lại bằng cách làm xuôi từ kết quả vừa tìm xem có ra đúng đề bài không.'
    ],
    assumption: [
      'Cứ giả sử một tình huống cực đoan (ví dụ tất cả đều là một loại) rồi tính xem khi đó được bao nhiêu.',
      'So sánh kết quả giả sử với dữ kiện thật của đề bài để xem chênh lệch bao nhiêu.',
      'Mỗi lần thay một đối tượng này bằng đối tượng khác thì đại lượng đang xét thay đổi bao nhiêu?',
      'Tính số lần cần thay rồi suy ra số lượng từng loại, cuối cùng thử lại tổng và hiệu.'
    ],
    count: [
      'Đánh số hoặc đặt tên cho từng đối tượng để dễ theo dõi.',
      'Đếm có thứ tự: bắt đầu từ đối tượng thứ nhất, lần lượt sang các đối tượng tiếp theo.',
      'Mỗi lần đếm nhớ loại bỏ những trường hợp đã bị tính trùng.',
      'Kiểm tra lại bằng một cách đếm khác (ví dụ đếm theo chiều ngược lại).'
    ],
    space: [
      'Vẽ hoặc tưởng tượng hình ra nháp, đánh dấu những phần đề bài nhắc tới.',
      'Chia hình thành các nhóm nhỏ theo hình dạng hoặc kích thước để đếm cho gọn.',
      'Tưởng tượng thao tác gấp, cắt hoặc xoay từng bước một.',
      'Cộng các nhóm lại và kiểm tra xem có bỏ sót hay đếm trùng hình nào không.'
    ],
    word: [
      'Đọc kỹ từng từ trong câu hỏi và xác định mối liên hệ giữa chúng.',
      'Tìm điểm chung của các đối tượng được nhắc tới.',
      'Loại phương án không cùng nhóm hoặc không cùng quan hệ với các đối tượng còn lại.',
      'Đọc lại cả câu với phương án đã chọn để chắc chắn nó hợp lý.'
    ],
    english: [
      'Đọc to câu hỏi tiếng Anh và gạch dưới các từ khóa.',
      'Dịch nhanh ý chính sang tiếng Việt để hiểu đề đang hỏi gì.',
      'Loại dần các phương án không hợp nghĩa hoặc không đúng ngữ pháp.',
      'Đọc lại cả câu với đáp án đã chọn để kiểm tra.'
    ]
  };

  // Tạo câu hỏi trắc nghiệm A–D (hoặc 3 phương án): trộn phương án, trả về đáp án "B. nội dung".
  function tdMcq(stem, opts, correctIdx, explain){
    const letters = ['A', 'B', 'C', 'D'];
    const arr = opts.map((t, i) => ({ t: t, ok: i === correctIdx }));
    const mixed = shuffle(arr);
    const pos = mixed.findIndex(x => x.ok);
    const lines = mixed.map((x, k) => `${letters[k]}. ${x.t}`);
    return {
      text: stem + '\n' + lines.join('\n'),
      answer: `${letters[pos]}. ${opts[correctIdx]}`,
      explain: explain || '',
      strict: true
    };
  }
  // Trộn 3–4 phương án sai quanh đáp án đúng (dùng cho các câu dạng chữ).
  function tdMcqWith(stem, correct, wrongs, explain){
    const opts = [correct].concat(sample(wrongs.filter(w => w !== correct), 3));
    return tdMcq(stem, opts, 0, explain);
  }
  const TD_NUM_WRONG = (ans, spread) => {
    const s = spread || 1;
    const out = [];
    [ans + s, ans - s, ans + s * 2, Math.max(1, ans - s * 2)].forEach(v => { if(v !== ans && v > 0 && !out.includes(v)) out.push(v); });
    return out;
  };

  const TD_MCQ_HINT = 'Đọc kỹ câu hỏi và gạch dưới từ khóa. Lần lượt xét từng phương án: loại phương án không khớp với dữ kiện hoặc không cùng nhóm với các phương án còn lại, rồi kiểm tra lại phương án đã chọn.';
  function makeThinkingGenerators(){
    const G = {};
    const META = {};
    const add = (group, key, min, max, fn, name) => {
      const tag = 'td-' + key;
      META[tag] = { group: group, name: name, min: min, max: max };
      G[tag] = (o) => {
        const q = fn(o || {});
        if(q){
          if(!q.skill) q.skill = name;
          if(q.explain === undefined) q.explain = '';
          if(!q.steps) q.steps = TD_STEPS.logic;
          if(q.strict === undefined) q.strict = true;
          if(q.hint === undefined) q.hint = /^[A-D]\.\s/.test(String(q.answer || '')) ? TD_MCQ_HINT : '';
        }
        return q;
      };
    };

    // ===== NHÓM 1: QUY LUẬT & DÃY SỐ =====
    add('quy-luat', 'quy-luat-cong', 1, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      let step, start, n = 5, up = true;
      if(grade <= 2){ step = tdPick(tier, randInt(1, 3), randInt(2, 4), randInt(3, 6)); start = randInt(1, 9); }
      else if(grade === 3){ step = tdPick(tier, randInt(2, 4), randInt(4, 8), randInt(6, 12)); start = randInt(2, 20); }
      else { step = tdPick(tier, randInt(3, 6), randInt(6, 12), randInt(10, 25)); start = randInt(3, 40); }
      if(tier !== 'easy' && Math.random() < 0.4) up = false;
      const seq = [];
      if(up){ for(let i = 0; i < n; i++) seq.push(start + i * step); }
      else {
        const top = step * n + step + randInt(1, 3 * step);
        start = top;
        for(let i = 0; i < n; i++) seq.push(top - i * step);
      }
      const ans = up ? start + n * step : start - n * step;
      return {
        text: `Điền số tiếp theo của dãy: ${seq.join(', ')}, ...`,
        answer: String(ans),
        hint: 'Tính hiệu của hai số liền nhau trong dãy để xem mỗi bước thay đổi bao nhiêu, rồi xem dãy tăng hay giảm.',
        explain: up
          ? `Hai số liền nhau hơn kém nhau ${step} đơn vị và dãy tăng dần, nên số tiếp theo là ${seq[n - 1]} + ${step} = ${ans}.`
          : `Hai số liền nhau kém nhau ${step} đơn vị và dãy giảm dần, nên số tiếp theo là ${seq[n - 1]} - ${step} = ${ans}.`,
        steps: TD_STEPS.pattern,
        skill: 'Quy luật: dãy cộng – trừ đều'
      };
    }, 'Dãy số cách đều');

    add('quy-luat', 'quy-luat-nhan', 1, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      let k, start, n = 4, down = false;
      if(grade <= 2){ k = 2; start = pick([1, 2, 3, 4]); n = 4; }
      else {
        k = tdPick(tier, pick([2, 3]), pick([2, 3, 4]), pick([3, 4, 5]));
        start = randInt(2, k === 2 ? 6 : 4);
        if(tier === 'hard' && Math.random() < 0.4) down = true;
      }
      if(tier === 'easy' && grade >= 3) k = 2;
      const seq = [];
      let ans;
      if(down){
        // dãy giảm: chia đều cho k
        const top = start * Math.pow(k, n);
        for(let i = 0; i <= n; i++) seq.push(top / Math.pow(k, i));
        ans = top / Math.pow(k, n + 1);
        seq.pop();
      } else {
        for(let i = 0; i < n; i++) seq.push(start * Math.pow(k, i));
        ans = start * Math.pow(k, n);
      }
      return {
        text: `Điền số tiếp theo của dãy: ${seq.join(', ')}, ...`,
        answer: String(ans),
        hint: 'Thử lấy số đứng sau chia cho số đứng ngay trước nó xem được mấy lần.',
        explain: down
          ? `Mỗi số giảm đi ${k} lần so với số liền trước, nên số tiếp theo là ${seq[n - 1]} : ${k} = ${ans}.`
          : `Mỗi số gấp ${k} lần số liền trước, nên số tiếp theo là ${seq[n - 1]} × ${k} = ${ans}.`,
        steps: TD_STEPS.pattern,
        skill: 'Quy luật: dãy nhân – chia đều'
      };
    }, 'Dãy số gấp – giảm đều');

    add('quy-luat', 'quy-luat-xen', 2, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      const hi = (grade <= 2 || tier === 'easy') ? 4 : (tier === 'hard' ? 9 : 6);
      let a = randInt(2, hi), b = randInt(2, hi);
      if(a === b) b = a + 1;
      const x0 = randInt(1, 6), y0 = randInt(2, 9);
      const seq = [];
      for(let i = 0; i < 4; i++){ seq.push(x0 + i * a); seq.push(y0 + i * b); }
      const ans = y0 + 4 * b;
      return {
        text: `Điền số còn thiếu: ${seq.join(', ')}, ...`,
        answer: String(ans),
        hint: 'Tách dãy thành hai dãy: các số ở vị trí thứ 1, 3, 5, 7... và các số ở vị trí thứ 2, 4, 6, 8... Mỗi dãy có quy luật riêng.',
        explain: `Các số ở vị trí lẻ: ${x0}, ${x0 + a}, ${x0 + 2 * a}, ${x0 + 3 * a} (cộng thêm ${a}). Các số ở vị trí chẵn: ${y0}, ${y0 + b}, ${y0 + 2 * b}, ${y0 + 3 * b} (cộng thêm ${b}). Số cần tìm là số chẵn tiếp theo: ${y0 + 3 * b} + ${b} = ${ans}.`,
        steps: TD_STEPS.pattern,
        skill: 'Quy luật: dãy xen kẽ'
      };
    }, 'Dãy số xen kẽ');

    add('quy-luat', 'quy-luat-hieu', 3, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      const start = randInt(1, tier === 'hard' ? 8 : 5);
      const d0 = randInt(1, 3);
      const inc = (tier === 'hard' || grade >= 4) ? pick([2, 3]) : 1;
      const n = 5;
      const seq = [start];
      let d = d0;
      for(let i = 1; i < n; i++){ seq.push(seq[i - 1] + d); d += inc; }
      const ans = seq[n - 1] + d;
      const diffs = seq.slice(1).map((v, i) => v - seq[i]);
      return {
        text: `Điền số tiếp theo của dãy: ${seq.join(', ')}, ...`,
        answer: String(ans),
        hint: 'Tính hiệu của từng cặp số liền nhau rồi xem chính các hiệu đó có quy luật gì.',
        explain: `Hiệu giữa hai số liền nhau là ${diffs.join(', ')}; các hiệu này tăng dần ${inc} đơn vị nên hiệu tiếp theo là ${d}. Vậy số tiếp theo là ${seq[n - 1]} + ${d} = ${ans}.`,
        steps: TD_STEPS.pattern,
        skill: 'Quy luật: hiệu tăng dần'
      };
    }, 'Dãy số hiệu tăng dần');

    add('quy-luat', 'quy-luat-fibonacci', 2, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      let a = randInt(1, grade <= 2 ? 2 : 4), b = randInt(2, grade <= 2 ? 4 : 6);
      if(tier === 'hard'){ a = randInt(2, 6); b = randInt(3, 8); }
      const seq = [a, b];
      for(let i = 2; i < 5; i++) seq.push(seq[i - 1] + seq[i - 2]);
      const ans = seq[4] + seq[3];
      return {
        text: `Điền số tiếp theo của dãy: ${seq.join(', ')}, ...`,
        answer: String(ans),
        hint: 'Thử cộng hai số liền nhau xem có bằng số đứng ngay sau chúng không.',
        explain: `Mỗi số (từ số thứ ba) bằng tổng hai số liền trước: ${seq[2]} = ${seq[0]} + ${seq[1]}, ... Số tiếp theo là ${seq[3]} + ${seq[4]} = ${ans}.`,
        steps: TD_STEPS.pattern,
        skill: 'Quy luật: tổng hai số liền trước'
      };
    }, 'Dãy kiểu Fibonacci');

    add('quy-luat', 'quy-luat-hinh', 1, 5, (o) => {
      const { tier } = tdCtx(o);
      const shapes = ['tròn', 'vuông', 'tam giác', 'ngôi sao'];
      const blocks = tier === 'easy'
        ? [['tròn', 'vuông'], ['tròn', 'tròn', 'vuông'], ['vuông', 'tam giác', 'vuông', 'tam giác']]
        : tier === 'medium'
          ? [['tròn', 'vuông', 'tam giác'], ['tròn', 'vuông', 'tròn', 'ngôi sao'], ['tam giác', 'tròn', 'vuông', 'vuông']]
          : [['tròn', 'vuông', 'tam giác', 'vuông'], ['ngôi sao', 'tròn', 'tròn', 'vuông', 'vuông'], ['tam giác', 'vuông', 'tròn', 'ngôi sao', 'tròn']];
      const block = pick(blocks);
      const seq = [];
      for(let i = 0; i < block.length * 2 + 1; i++) seq.push(block[i % block.length]);
      const next = block[(block.length * 2 + 1) % block.length];
      const label = s => s.charAt(0).toUpperCase() + s.slice(1);
      const stem = `Hình nào tiếp theo trong dãy sau?\n${seq.map(label).join(', ')}, ...`;
      const correct = 'Hình ' + next;
      const wrongs = shapes.filter(s => s !== next).map(s => 'Hình ' + s);
      const q = tdMcqWith(stem, correct, wrongs, `Dãy lặp lại theo nhóm ${block.map(label).join(' – ')}. Sau ${seq.length} hình, hình tiếp theo là ${label(next)}.`);
      q.skill = 'Quy luật: chuỗi hình';
      q.steps = TD_STEPS.pattern;
      return q;
    }, 'Quy luật hình');

    add('quy-luat', 'quy-luat-bang', 2, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      const mult = (grade >= 4 && tier !== 'easy') || tier === 'hard';
      const lim = grade <= 2 ? 9 : 12;
      const rows = [];
      for(let i = 0; i < 3; i++){
        const a = randInt(2, lim), b = randInt(2, lim);
        rows.push(mult ? [a, b, a * b] : [a, b, a + b]);
      }
      // hàng cuối thường chứa ô ? (đôi khi là hàng đầu/cuối để tránh đoán mò)
      const hideRow = Math.random() < 0.7 ? 2 : randInt(0, 1);
      const hideCol = randInt(0, 2);
      const ans = rows[hideRow][hideCol];
      const shown = rows.map((r, ri) => r.map((v, ci) => (ri === hideRow && ci === hideCol) ? '?' : String(v)).join('    ')).join('\n');
      // Lời giải phải khớp với vị trí ô ?: ô thứ ba thì tính xuôi, ô thứ nhất/thứ hai thì tính ngược.
      const hr = rows[hideRow];
      let how;
      if(hideCol === 2) how = mult ? `${hr[0]} × ${hr[1]} = ${ans}` : `${hr[0]} + ${hr[1]} = ${ans}`;
      else {
        const known = hideCol === 1 ? hr[0] : hr[1];
        how = mult ? `${hr[2]} : ${known} = ${ans}` : `${hr[2]} - ${known} = ${ans}`;
      }
      return {
        text: `Tìm số còn thiếu ở dấu ? trong bảng sau:\n${shown}`,
        answer: String(ans),
        hint: 'Quan sát từng hàng đã đủ số: thử xem số thứ ba liên hệ thế nào với hai số đầu (cộng hay nhân?).',
        explain: `Mỗi hàng: số thứ ba bằng ${mult ? 'tích' : 'tổng'} hai số đầu. Ở hàng chứa dấu ?, ${how}.`,
        steps: TD_STEPS.pattern,
        skill: 'Quy luật: bảng số'
      };
    }, 'Bảng số có quy luật');

    add('quy-luat', 'quy-luat-o-vuong', 4, 5, (o) => {
      const { tier } = tdCtx(o);
      const base = [[8, 1, 6], [3, 5, 7], [4, 9, 2]];
      const k = randInt(tier === 'hard' ? 3 : 1, tier === 'hard' ? 20 : 9);
      const grid = base.map(r => r.map(v => v + k));
      const total = 15 + 3 * k;
      const hide = [randInt(0, 2), randInt(0, 2)];
      const ans = grid[hide[0]][hide[1]];
      const shown = grid.map((r, ri) => r.map((v, ci) => (ri === hide[0] && ci === hide[1]) ? ' ?' : String(v).padStart(2, ' ')).join('   ')).join('\n');
      return {
        text: `Trong bảng 3 × 3 dưới đây, mỗi hàng, mỗi cột và mỗi đường chéo đều có cùng một tổng. Tìm số còn thiếu ở dấu ?:\n${shown}`,
        answer: String(ans),
        hint: 'Trước hết hãy tìm tổng chung của mỗi hàng (hoặc cột, đường chéo) bằng một hàng đã có đủ ba số.',
        explain: `Một hàng đủ ba số có tổng ${total}. Ô còn thiếu = ${total} trừ đi tổng hai ô đã biết cùng hàng (hoặc cùng cột) với nó = ${ans}.`,
        steps: TD_STEPS.count,
        skill: 'Ô vuông kỳ diệu'
      };
    }, 'Ô vuông kỳ diệu 3×3');

    add('quy-luat', 'quy-luat-chu-cai', 3, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      let step = tier === 'easy' ? 2 : tier === 'hard' ? pick([3, 4, 5]) : pick([2, 3]);
      let s;
      if(Math.random() < 0.3 && tier !== 'easy'){
        // dãy giảm
        s = step * 4 + randInt(2, 10);
        const seq = [0, 1, 2, 3].map(i => A[s - i * step]);
        const ans = A[s - 4 * step];
        return {
          text: `Điền chữ cái tiếp theo: ${seq.join(', ')}, ...`,
          answer: ans,
          hint: 'Đổi mỗi chữ cái thành vị trí của nó trong bảng chữ cái A–Z (A là 1, B là 2, ...) rồi tìm quy luật.',
          explain: `Theo thứ tự bảng chữ cái, các chữ cái lùi đều ${step} bước mỗi lần, nên chữ tiếp theo là ${ans}.`,
          steps: TD_STEPS.pattern,
          skill: 'Quy luật: chữ cái'
        };
      }
      s = randInt(0, Math.min(8, 25 - 4 * step));
      if(s + 4 * step > 25) s = Math.max(0, 25 - 4 * step);
      const seq = [0, 1, 2, 3].map(i => A[s + i * step]);
      const ans = A[s + 4 * step];
      return {
        text: `Điền chữ cái tiếp theo: ${seq.join(', ')}, ...`,
        answer: ans,
        hint: 'Đổi mỗi chữ cái thành vị trí của nó trong bảng chữ cái A–Z (A là 1, B là 2, ...) rồi tìm quy luật.',
        explain: `Theo thứ tự bảng chữ cái, các chữ cái tiến đều ${step} bước mỗi lần (${seq.map(c => c + '=' + (A.indexOf(c) + 1)).join(', ')}), nên chữ tiếp theo là ${ans}.`,
        steps: TD_STEPS.pattern,
        skill: 'Quy luật: chữ cái'
      };
    }, 'Quy luật chữ cái');

    // ===== NHÓM 2: SUY LUẬN LOGIC =====
    const TD_DAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
    add('suy-luan', 'suy-luan-thu', 1, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      const i = randInt(0, 6);
      let k, mode = 'next';
      if(tier === 'easy'){ k = randInt(1, 3); mode = Math.random() < 0.5 ? 'next' : 'prev'; }
      else if(tier === 'medium'){ k = randInt(4, Math.min(12, 4 + grade * 2)); mode = Math.random() < 0.6 ? 'next' : 'prev'; }
      else {
        const r = Math.random();
        if(r < 0.4){ k = randInt(15, grade >= 4 ? 100 : 30); mode = 'next'; }
        else if(r < 0.7){ k = randInt(15, grade >= 4 ? 100 : 30); mode = 'prev'; }
        else mode = 'date';
      }
      if(mode === 'date'){
        const day = randInt(1, 10), m = randInt(1, 10), delta = randInt(4, 20);
        const ansIdx = (i + delta) % 7;
        return {
          text: `Ngày ${day} tháng ${m} là ${TD_DAYS[i]}. Hỏi ngày ${day + delta} tháng ${m} đó là thứ mấy?`,
          answer: TD_DAYS[ansIdx],
          hint: 'Mỗi tuần có bảy ngày. Hãy tìm số ngày dư ra khi chia khoảng cách giữa hai ngày cho 7 rồi đếm tiếp từ ngày đã cho.',
          explain: `Từ ngày ${day} đến ngày ${day + delta} là ${delta} ngày. ${delta} chia 7 dư ${delta % 7}, nên tiến thêm ${delta % 7} ngày từ ${TD_DAYS[i]} ta được ${TD_DAYS[ansIdx]}.`,
          steps: ['Một tuần có bảy ngày nên hãy tìm số ngày dư ra sau khi chia khoảng cách cho bảy.', 'Bắt đầu từ ngày đã cho, đếm tiếp (hoặc lùi lại) đúng số ngày dư đó.', 'Nếu đếm vượt quá bảy ngày thì quay vòng lại từ đầu tuần.', 'Ghi tên ngày bằng chữ và kiểm tra lại bằng cách đếm trên tờ lịch.'],
          skill: 'Suy luận ngày trong tuần'
        };
      }
      const r = k % 7;
      const ansIdx = mode === 'next' ? (i + r) % 7 : (i - r + 7) % 7;
      return {
        text: `Hôm nay là ${TD_DAYS[i]}. Hỏi ${k} ngày ${mode === 'next' ? 'nữa' : 'trước'} là thứ mấy?`,
        answer: TD_DAYS[ansIdx],
        hint: 'Mỗi tuần có bảy ngày nên hãy tìm số ngày dư ra khi chia cho 7, rồi đếm tiếp hoặc lùi lại từ ngày hôm nay.',
        explain: `${k} chia 7 dư ${r}, nên chỉ cần ${mode === 'next' ? 'tiến' : 'lùi'} ${r} ngày từ ${TD_DAYS[i]}. Kết quả là ${TD_DAYS[ansIdx]}.`,
        steps: ['Một tuần có bảy ngày nên hãy tìm số ngày dư ra sau khi chia cho bảy.', 'Bắt đầu từ ngày hôm nay, đếm tiếp (hoặc lùi lại) đúng số ngày dư đó.', 'Nếu đếm vượt quá bảy ngày thì quay vòng lại từ đầu tuần.', 'Ghi tên ngày bằng chữ và kiểm tra lại bằng cách đếm trên ngón tay.'],
        skill: 'Suy luận ngày trong tuần'
      };
    }, 'Ngày trong tuần');

    const TD_CMP = [
      { more: 'cao hơn', most: 'cao nhất', least: 'thấp nhất' },
      { more: 'chạy nhanh hơn', most: 'chạy nhanh nhất', least: 'chạy chậm nhất' },
      { more: 'nặng hơn', most: 'nặng nhất', least: 'nhẹ nhất' },
      { more: 'nhiều kẹo hơn', most: 'nhiều kẹo nhất', least: 'ít kẹo nhất' },
      { more: 'đến sớm hơn', most: 'đến sớm nhất', least: 'đến muộn nhất' },
      { more: 'học giỏi hơn', most: 'giỏi nhất', least: 'kém nhất' }
    ];
    add('suy-luan', 'suy-luan-xep', 1, 5, (o) => {
      const { tier } = tdCtx(o);
      const people = sample(NAMES, tier === 'hard' ? 4 : 3);
      const c = pick(TD_CMP);
      // xếp từ "nhất" đến "kém nhất": p[0] > p[1] > p[2] (> p[3])
      const clues = [];
      for(let i = 0; i < people.length - 1; i++) clues.push(`${people[i]} ${c.more} ${people[i + 1]}.`);
      const askMost = Math.random() < 0.5;
      const ans = askMost ? people[0] : people[people.length - 1];
      return {
        text: `${clues.join(' ')}\nHỏi ai ${askMost ? c.most : c.least}?`,
        answer: ans,
        hint: 'Tóm tắt mỗi câu thành một mũi tên theo chiều "hơn – kém" rồi xếp các bạn thành một hàng từ trên xuống dưới.',
        explain: `Xếp theo chiều ${c.more} thành một hàng: ${people.join(' → ')}. Người ${askMost ? c.most : c.least} là ${ans}.`,
        steps: ['Tóm tắt mỗi câu thành một mũi tên: người đứng trước hơn người đứng sau.', 'Xếp các mũi tên thành một hàng từ hơn nhất đến kém nhất.', 'Đọc câu hỏi xem cần tìm người đứng đầu hay đứng cuối hàng.', 'Thử lại bằng cách kiểm tra từng câu gợi ý trên hàng vừa xếp.'],
        skill: 'So sánh – sắp thứ tự'
      };
    }, 'So sánh thứ tự');

    add('suy-luan', 'suy-luan-tuoi', 2, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      const p = pick(NAMES);
      const variant = tier === 'easy' ? 'after' : tier === 'medium' ? pick(['after', 'diff']) : pick(['diff', 'double']);
      if(variant === 'double' && grade < 4) variant = 'diff';
      if(variant === 'after'){
        const child = randInt(5, 9), d = randInt(22, 34), k = randInt(2, 6);
        const ans = child + d + k;
        return {
          text: `Năm nay ${p} ${child} tuổi, mẹ hơn ${p} ${d} tuổi. Hỏi ${k} năm nữa mẹ bao nhiêu tuổi?`,
          answer: String(ans),
          hint: 'Tính tuổi mẹ năm nay trước, rồi mới cộng thêm số năm ở tương lai.',
          explain: `Tuổi mẹ năm nay: ${child} + ${d} = ${child + d} tuổi. ${k} năm nữa mẹ có: ${child + d} + ${k} = ${ans} tuổi.`,
          steps: ['Đọc kỹ xem đề cho tuổi hiện tại hay tuổi trong tương lai.', 'Tính tuổi người cần tìm ở hiện tại trước (nếu đề chưa cho).', 'Cộng thêm số năm nếu hỏi tương lai, trừ đi nếu hỏi quá khứ.', 'Thử lại bằng cách lấy tuổi vừa tìm trừ ngược lại xem có khớp đề bài không.'],
          skill: 'Toán tuổi'
        };
      }
      if(variant === 'double'){
        // Mẹ phải lớn hơn con ít nhất 20 tuổi cho hợp lý: mẹ = 2 × con + k (sau k năm thì mẹ gấp đôi con).
        const child = randInt(5, 9), k = randInt(20 - child, 28 - child), mom = child * 2 + k;
        return {
          text: `Hiện nay con ${child} tuổi, mẹ ${mom} tuổi. Hỏi sau bao nhiêu năm nữa tuổi mẹ gấp đôi tuổi con?`,
          answer: String(k + 0),
          hint: 'Mỗi năm cả mẹ và con đều thêm một tuổi nên mẹ vẫn hơn con số tuổi không đổi. Khi tuổi mẹ gấp đôi tuổi con thì tuổi mẹ hơn con đúng bằng tuổi con lúc đó.',
          explain: `Mẹ hơn con: ${mom} - ${child} = ${mom - child} tuổi. Khi tuổi mẹ gấp đôi tuổi con thì tuổi con bằng hiệu số tuổi: ${mom - child} tuổi. Vậy cần thêm: ${mom - child} - ${child} = ${k} năm.`,
          steps: ['Nhớ rằng hiệu số tuổi giữa hai người không thay đổi theo thời gian.', 'Khi tuổi mẹ gấp đôi tuổi con thì tuổi mẹ hơn con đúng bằng tuổi con lúc đó.', 'Lấy hiệu số tuổi chia đôi để tìm tuổi con lúc đó (hoặc so sánh với tuổi con hiện nay).', 'Lấy tuổi con lúc đó trừ tuổi con hiện nay để biết còn bao nhiêu năm nữa.'],
          skill: 'Toán tuổi'
        };
      }
      const mom = randInt(30, 40), child = randInt(5, 9), d = mom - child, k = randInt(2, 10);
      return {
        text: `Hiện nay mẹ ${mom} tuổi, con ${child} tuổi. Hỏi ${k} năm nữa mẹ hơn con bao nhiêu tuổi?`,
        answer: String(d),
        hint: 'Thử tính tuổi mỗi người sau vài năm rồi lấy hiệu. Em thấy hiệu đó thay đổi thế nào?',
        explain: `Sau ${k} năm: mẹ ${mom + k} tuổi, con ${child + k} tuổi. Hiệu: ${mom + k} - ${child + k} = ${mom} - ${child} = ${d} tuổi. Hiệu số tuổi luôn không đổi.`,
        steps: ['Đọc kỹ xem đề hỏi tổng, hiệu hay tuổi của một người sau vài năm.', 'Nếu hỏi hiệu số tuổi: nhớ rằng mỗi năm mỗi người đều thêm một tuổi nên hiệu không đổi.', 'Nếu hỏi tuổi một người: tính tuổi người đó sau khi thêm (hoặc bớt) số năm.', 'Thử lại bằng cách thay số năm vào và tính hiệu số tuổi.'],
        skill: 'Toán tuổi'
      };
    }, 'Bài toán tuổi');

    const TD_HOBBIES = ['bơi', 'vẽ', 'đá bóng', 'hát', 'đọc sách', 'đàn', 'cờ vua', 'nhảy dây'];
    add('suy-luan', 'suy-luan-mon', 1, 5, (o) => {
      const { tier } = tdCtx(o);
      const people = sample(NAMES, 3);
      const acts = sample(TD_HOBBIES, 3);
      // p3 thích a3; p1 không thích a2  => p1 = a1, p2 = a2
      const askWhoLikes = Math.random() < 0.5 ? 0 : 1; // a1 -> p1, a2 -> p2
      const ans = askWhoLikes === 0 ? people[0] : people[1];
      const targetAct = acts[askWhoLikes];
      const extra = tier === 'hard' ? ` ${people[1]} không thích ${acts[2]}.` : '';
      return {
        text: `Ba bạn ${people.join(', ')} mỗi bạn thích đúng một hoạt động: ${acts.join(', ')}.\nBiết ${people[2]} thích ${acts[2]} và ${people[0]} không thích ${acts[1]}.${extra}\nHỏi bạn nào thích ${targetAct}?`,
        answer: ans,
        hint: 'Kẻ một bảng nhỏ: ba bạn là ba hàng, ba hoạt động là ba cột. Đánh dấu ✗ vào ô không thể rồi điền dần ô còn lại.',
        explain: `${people[2]} đã thích ${acts[2]}. ${people[0]} không thích ${acts[1]} và cũng không thể thích ${acts[2]}, nên ${people[0]} thích ${acts[0]}. Còn lại ${people[1]} thích ${acts[1]}. Vậy bạn thích ${targetAct} là ${ans}.`,
        steps: ['Kẻ bảng các bạn và các hoạt động để dễ theo dõi.', 'Điền ngay những ô đã biết từ câu nói trực tiếp.', 'Gạch dấu ✗ vào các ô không thể rồi loại dần cho tới khi mỗi bạn chỉ còn một hoạt động.', 'Đọc lại từng câu gợi ý để kiểm tra bảng vừa điền.'],
        skill: 'Suy luận loại trừ'
      };
    }, 'Suy luận loại trừ');

    add('suy-luan', 'suy-luan-nguoi-thua', 3, 5, (o) => {
      const { tier } = tdCtx(o);
      let variant, text, ans, explain;
      const pair = () => { const a = randInt(tier === 'hard' ? 6 : 3, tier === 'hard' ? 12 : 8); const b = randInt(tier === 'hard' ? 5 : 2, tier === 'hard' ? 10 : 7); return [a, b]; };
      if(tier === 'easy'){
        const [r, b] = pair();
        variant = pick(['red', 'same']);
        if(variant === 'red'){
          ans = b + 1;
          text = `Trong hộp có ${r} quả bóng đỏ và ${b} quả bóng xanh. Không nhìn vào hộp, phải lấy ra ít nhất bao nhiêu quả bóng để chắc chắn có 1 quả bóng đỏ?`;
          explain = `Xui nhất là lấy hết ${b} quả xanh trước. Lấy thêm 1 quả nữa thì chắc chắn là bóng đỏ. Vậy cần ${b} + 1 = ${ans} quả.`;
        } else {
          ans = 3;
          text = `Trong hộp có ${r} quả bóng đỏ và ${b} quả bóng xanh. Không nhìn vào hộp, phải lấy ra ít nhất bao nhiêu quả bóng để chắc chắn có 2 quả cùng màu?`;
          explain = `Chỉ có 2 màu. Xui nhất là 2 quả đầu khác màu nhau. Quả thứ 3 chắc chắn trùng màu với một trong hai quả đầu. Vậy cần ${ans} quả.`;
        }
      } else if(tier === 'medium'){
        const [r, b] = pair();
        variant = pick(['blue', 'three-same']);
        if(variant === 'blue'){
          ans = r + 1;
          text = `Trong hộp có ${r} quả bóng đỏ và ${b} quả bóng xanh. Không nhìn vào hộp, phải lấy ra ít nhất bao nhiêu quả bóng để chắc chắn có 1 quả bóng xanh?`;
          explain = `Xui nhất là lấy hết ${r} quả đỏ trước. Lấy thêm 1 quả nữa thì chắc chắn là bóng xanh. Vậy cần ${r} + 1 = ${ans} quả.`;
        } else {
          ans = 5;
          text = `Trong hộp có bóng đỏ và bóng xanh (mỗi màu nhiều hơn 3 quả). Không nhìn vào hộp, phải lấy ra ít nhất bao nhiêu quả để chắc chắn có 3 quả cùng màu?`;
          explain = `Xui nhất là lấy 2 đỏ và 2 xanh (4 quả) mà chưa có 3 quả cùng màu. Quả thứ 5 chắc chắn tạo nhóm 3 quả cùng màu. Vậy cần ${ans} quả.`;
        }
      } else {
        ans = 7;
        text = `Trong hộp có 5 quả bóng đỏ, 5 quả bóng xanh và 5 quả bóng vàng. Không nhìn vào hộp, phải lấy ra ít nhất bao nhiêu quả để chắc chắn có 3 quả cùng màu?`;
        explain = `Xui nhất là mỗi màu lấy 2 quả: 2 + 2 + 2 = 6 quả mà vẫn chưa có 3 quả cùng màu. Quả thứ 7 chắc chắn cùng màu với một trong ba màu. Vậy cần ${ans} quả.`;
      }
      return {
        text: text,
        answer: String(ans),
        hint: 'Hãy tưởng tượng điều xui nhất có thể xảy ra: em cứ bốc nhầm toàn loại không mong muốn. Sau đó cần thêm bao nhiêu quả nữa để không thể xui hơn?',
        explain: explain,
        steps: ['Tưởng tượng trường hợp xấu nhất: cứ bốc phải toàn loại không mong muốn.', 'Đếm xem nhiều nhất có thể bốc bao nhiêu quả mà vẫn chưa đạt yêu cầu.', 'Cộng thêm một quả nữa để chắc chắn phá vỡ trường hợp xấu nhất.', 'Kiểm tra lại: với số quả vừa tìm, mọi cách bốc đều phải thỏa yêu cầu.'],
        skill: 'Nguyên lý trường hợp xấu nhất'
      };
    }, 'Trường hợp xấu nhất');

    add('suy-luan', 'suy-luan-trong-so', 2, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      const names = ['hộp lớn', 'hộp vừa', 'hộp nhỏ'];
      const choose3 = () => {
        const a = randInt(2, tier === 'hard' ? 5 : 4), b = randInt(2, tier === 'hard' ? 5 : 4), c = randInt(2, tier === 'hard' ? 4 : 3);
        return [a, b, c];
      };
      const r = Math.random();
      if(r < 0.4){
        const [a, b] = [randInt(2, 4), randInt(2, 4)];
        const ans = a * b;
        return {
          text: `Một hộp lớn đựng vừa đúng ${a} hộp vừa. Một hộp vừa đựng vừa đúng ${b} hộp nhỏ. Hỏi một hộp lớn đựng được bằng mấy hộp nhỏ?`,
          answer: String(ans),
          hint: 'Mỗi hộp vừa chứa được bao nhiêu hộp nhỏ? Có tất cả bao nhiêu hộp vừa trong hộp lớn?',
          explain: `Mỗi hộp vừa chứa ${b} hộp nhỏ, mà hộp lớn chứa ${a} hộp vừa, nên hộp lớn chứa ${a} × ${b} = ${ans} hộp nhỏ.`,
          steps: ['Vẽ sơ đồ ba loại hộp từ lớn đến nhỏ, mỗi mũi tên ghi số hộp nhỏ hơn chứa trong một hộp lớn hơn.', 'Bắt đầu từ loại nhỏ nhất, tính dần lên loại lớn hơn bằng cách nhân.', 'Nếu đề cho biết tổng và hỏi ngược thì dùng phép chia.', 'Thử lại bằng cách đi từ loại lớn xuống loại nhỏ xem có khớp đề bài không.'],
          skill: 'So sánh gián tiếp'
        };
      }
      if(r < 0.72 || grade < 4){
        const [a, b, c] = choose3();
        const ans = a * b * c;
        return {
          text: `Một túi lớn đựng vừa đúng ${a} túi vừa. Một túi vừa đựng vừa đúng ${b} túi nhỏ. Một túi nhỏ đựng vừa đúng ${c} túi siêu nhỏ. Hỏi một túi lớn đựng được bằng mấy túi siêu nhỏ?`,
          answer: String(ans),
          hint: 'Tính từ túi nhỏ nhất trở lên: một túi vừa đựng bao nhiêu túi siêu nhỏ? Rồi một túi lớn thì sao?',
          explain: `Một túi vừa = ${b} × ${c} = ${b * c} túi siêu nhỏ. Một túi lớn = ${a} × ${b * c} = ${ans} túi siêu nhỏ.`,
          steps: ['Vẽ sơ đồ các loại túi từ lớn đến nhỏ, mỗi mũi tên ghi số túi nhỏ hơn nằm trong một túi lớn hơn.', 'Bắt đầu từ loại nhỏ nhất, tính dần lên loại lớn hơn bằng cách nhân.', 'Nếu đề cho biết tổng và hỏi ngược thì dùng phép chia.', 'Thử lại bằng cách đi từ loại lớn xuống loại nhỏ xem có khớp đề bài không.'],
          skill: 'So sánh gián tiếp'
        };
      }
      // hard: phép chia ngược
      const smallPerMid = randInt(2, 5), mids = randInt(2, 5), total = smallPerMid * mids;
      return {
        text: `Một hộp lớn đựng được ${total} hộp nhỏ. Một hộp vừa đựng được ${smallPerMid} hộp nhỏ. Hỏi một hộp lớn đựng được bằng mấy hộp vừa?`,
        answer: String(mids),
        hint: 'Em hãy chia đều số hộp nhỏ trong hộp lớn thành từng nhóm, mỗi nhóm đúng bằng số hộp nhỏ mà một hộp vừa chứa được.',
        explain: `Mỗi hộp vừa chứa ${smallPerMid} hộp nhỏ. Hộp lớn chứa ${total} hộp nhỏ nên chứa được: ${total} : ${smallPerMid} = ${mids} hộp vừa.`,
        steps: ['Vẽ sơ đồ các loại hộp từ lớn đến nhỏ, mỗi mũi tên ghi số hộp nhỏ hơn nằm trong một hộp lớn hơn.', 'Bắt đầu từ loại nhỏ nhất, tính dần lên loại lớn hơn bằng cách nhân.', 'Nếu đề cho biết tổng và hỏi ngược thì dùng phép chia.', 'Thử lại bằng cách đi từ loại lớn xuống loại nhỏ xem có khớp đề bài không.'],
        skill: 'So sánh gián tiếp'
      };
    }, 'So sánh gián tiếp');

    add('suy-luan', 'suy-luan-hang', 1, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      const p = pick(NAMES), q = pick(NAMES.filter(n => n !== p));
      const n = tier === 'easy' ? randInt(5, 10) : tier === 'medium' ? randInt(8, 16) : randInt(12, 25);
      const variant = tier === 'easy' ? 'from-end' : tier === 'medium' ? pick(['from-end', 'between']) : pick(['from-end', 'between', 'between']);
      if(variant === 'between'){
        const k1 = randInt(1, n - 3), k2 = randInt(k1 + 2, Math.min(n, k1 + 7));
        const ans = k2 - k1 - 1;
        return {
          text: `Trong hàng có ${n} bạn xếp thành một hàng dọc. ${p} đứng thứ ${k1} từ đầu hàng, ${q} đứng thứ ${k2} từ đầu hàng. Hỏi giữa ${p} và ${q} có bao nhiêu bạn?`,
          answer: String(ans),
          hint: 'Vẽ hàng bạn thành các ô vuông rồi đánh số thứ tự từ đầu hàng. Đánh dấu vị trí của hai bạn rồi đếm các ô nằm giữa.',
          explain: `${p} ở vị trí ${k1}, ${q} ở vị trí ${k2}. Các bạn nằm giữa là các vị trí từ ${k1 + 1} đến ${k2 - 1}: có ${k2} - ${k1} - 1 = ${ans} bạn.`,
          steps: ['Vẽ hàng bạn thành các ô vuông và đánh số thứ tự từ đầu hàng.', 'Đánh dấu vị trí của những bạn được nhắc tới.', 'Nếu hỏi vị trí từ cuối hàng: lấy tổng số bạn trừ vị trí từ đầu rồi cộng thêm một.', 'Nếu hỏi số bạn ở giữa: đếm các ô nằm giữa hai vị trí đã đánh dấu.', 'Đếm lại trực tiếp trên sơ đồ để kiểm tra.'],
          skill: 'Thứ tự trong hàng'
        };
      }
      let k = randInt(1, n);
      if(tier !== 'easy' && k === 1) k = 2;
      const ans = n - k + 1;
      return {
        text: `Trong hàng có ${n} bạn xếp thành một hàng dọc. ${p} đứng thứ ${k} từ đầu hàng. Hỏi ${p} đứng thứ mấy từ cuối hàng?`,
        answer: String(ans),
        hint: 'Vẽ hàng bạn thành các ô vuông rồi đánh số thứ tự từ đầu hàng. Đếm xem từ chỗ bạn ấy đến cuối hàng còn những vị trí nào.',
        explain: `Từ đầu đến ${p} có ${k} bạn (tính cả ${p}). Còn lại sau ${p}: ${n} - ${k} = ${n - k} bạn. Tính cả ${p} thì từ cuối hàng đếm lên ${p} đứng thứ ${n - k} + 1 = ${ans}.`,
        steps: ['Vẽ hàng bạn thành các ô vuông và đánh số thứ tự từ đầu hàng.', 'Đánh dấu vị trí của những bạn được nhắc tới.', 'Nếu hỏi vị trí từ cuối hàng: lấy tổng số bạn trừ vị trí từ đầu rồi cộng thêm một.', 'Nếu hỏi số bạn ở giữa: đếm các ô nằm giữa hai vị trí đã đánh dấu.', 'Đếm lại trực tiếp trên sơ đồ để kiểm tra.'],
        skill: 'Thứ tự trong hàng'
      };
    }, 'Thứ tự trong hàng');

    add('suy-luan', 'suy-luan-dung-sai', 2, 5, (o) => {
      const { tier } = tdCtx(o);
      const people = sample(NAMES, 3);
      // vai trò: top (nhiều nhất), mid, low (ít nhất)
      const low = randInt(2, 4), mid = low + randInt(2, 4), top = mid + randInt(2, 5);
      const role = { top: people[0], mid: people[1], low: people[2] };
      const nums = {}; nums[role.top] = top; nums[role.mid] = mid; nums[role.low] = low;
      const shown = people.map(n => `${n} có ${nums[n]} cái kẹo`).join('; ');
      let stmts, askTrue, ans, explain;
      const scen = tier === 'easy' ? 0 : pick([0, 1, 2]);
      if(scen === 0){
        stmts = [
          `${role.top} nói: "${'Tôi có nhiều kẹo nhất.'}"`,
          `${role.mid} nói: "Tôi có nhiều kẹo hơn ${role.top}."`,
          `${role.low} nói: "Tôi có ít kẹo hơn ${role.mid}."`
        ];
        askTrue = false; ans = role.mid;
        explain = `${role.top} có ${top} kẹo (nhiều nhất) nên nói đúng. ${role.mid} có ${mid} kẹo, ít hơn ${role.top} nên nói sai. ${role.low} có ${low} kẹo, ít hơn ${role.mid} nên nói đúng. Vậy bạn nói sai là ${role.mid}.`;
      } else if(scen === 1){
        stmts = [
          `${role.top} nói: "Tôi có nhiều kẹo hơn ${role.low}."`,
          `${role.mid} nói: "Tôi có ít kẹo hơn ${role.top} và nhiều hơn ${role.low}."`,
          `${role.low} nói: "Tôi có nhiều kẹo hơn ${role.mid}."`
        ];
        askTrue = false; ans = role.low;
        explain = `${role.top} (${top}) nhiều hơn ${role.low} (${low}): đúng. ${role.mid} (${mid}) ít hơn ${role.top} và nhiều hơn ${role.low}: đúng. ${role.low} (${low}) không thể nhiều hơn ${role.mid} (${mid}): sai. Vậy bạn nói sai là ${role.low}.`;
      } else {
        stmts = [
          `${role.top} nói: "Tôi có ít kẹo nhất."`,
          `${role.mid} nói: "Tôi có nhiều kẹo hơn ${role.top}."`,
          `${role.low} nói: "Tôi có ít kẹo hơn ${role.top}."`
        ];
        askTrue = true; ans = role.low;
        explain = `${role.top} có ${top} kẹo, nhiều nhất nên câu "ít kẹo nhất" sai. ${role.mid} có ${mid}, ít hơn ${role.top} nên nói nhiều hơn là sai. ${role.low} có ${low}, ít hơn ${role.top} nên nói đúng. Vậy bạn nói đúng là ${role.low}.`;
      }
      const ordered = shuffle(stmts);
      return {
        text: `Ba bạn có số kẹo: ${shown}.\n${ordered.join('\n')}\nHỏi bạn nào nói ${askTrue ? 'đúng' : 'sai'}?`,
        answer: ans,
        hint: 'Ghi số kẹo của từng bạn ra nháp rồi đọc từng câu nói, đánh dấu Đ (đúng) hoặc S (sai) vào bên cạnh.',
        explain: explain,
        steps: ['Ghi số kẹo của từng bạn ra nháp theo thứ tự từ nhiều đến ít.', 'Đọc từng câu nói và so sánh với số kẹo thật, đánh dấu đúng hay sai.', 'Đếm xem có mấy câu đúng, mấy câu sai để trả lời đúng câu hỏi.', 'Kiểm tra lại câu nói của bạn được chọn xem có thật sự đúng hoặc sai như yêu cầu không.'],
        skill: 'Suy luận đúng – sai'
      };
    }, 'Ai nói đúng – sai');

    add('suy-luan', 'suy-luan-dieu-kien', 3, 5, (o) => {
      const { tier } = tdCtx(o);
      const rules = [
        { rule: 'hễ trời mưa thì cầu vồng xuất hiện', a: 'trời mưa', b: 'cầu vồng xuất hiện', notA: 'trời không mưa', notB: 'cầu vồng không xuất hiện' },
        { rule: 'hễ An thức dậy sớm thì An kịp chuyến xe buýt', a: 'An thức dậy sớm', b: 'An kịp chuyến xe buýt', notA: 'An không thức dậy sớm', notB: 'An không kịp chuyến xe buýt' },
        { rule: 'hễ đèn đỏ thì mọi xe phải dừng lại', a: 'đèn đỏ', b: 'mọi xe phải dừng lại', notB: 'mọi xe không dừng lại', notA: 'đèn không đỏ' },
        { rule: 'hễ cây được tưới đủ nước thì cây xanh tốt', a: 'cây được tưới đủ nước', b: 'cây xanh tốt', notA: 'cây không được tưới đủ nước', notB: 'cây không xanh tốt' },
        { rule: 'hễ trời lạnh dưới 10 độ thì nước trong xô đóng băng', a: 'trời lạnh dưới 10 độ', b: 'nước trong xô đóng băng', notA: 'trời không lạnh dưới 10 độ', notB: 'nước trong xô không đóng băng' }
      ];
      const r = pick(rules);
      const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
      // Ba kiểu suy luận: khẳng định tiền đề (Có), phủ định kết quả (Không), và trường hợp không đủ dữ kiện (Chưa đủ để biết).
      const mode = pick(['affirm', 'affirm', 'tollens', 'tollens', 'unknown']);
      let text, ans, explain;
      if(mode === 'affirm'){
        ans = 'Có';
        text = `Biết rằng ${r.rule}. Hôm nay ${r.a}.\nHỏi điều sau có đúng không: "${cap(r.b)}"?`;
        explain = `Đề cho "${r.a}" đã xảy ra. Theo quy tắc "${r.rule}", hễ có "${r.a}" thì chắc chắn có "${r.b}". Vậy câu trả lời là Có.`;
      } else if(mode === 'tollens'){
        ans = 'Không';
        text = `Biết rằng ${r.rule}. Hôm nay ${r.notB}.\nHỏi điều sau có đúng không: "${cap(r.a)}"?`;
        explain = `Đề cho biết "${r.notB}" (tức là "${r.b}" không xảy ra). Nếu "${r.a}" xảy ra thì theo quy tắc "${r.b}" phải xảy ra, mâu thuẫn. Vậy "${r.a}" không xảy ra, câu trả lời là Không.`;
      } else {
        ans = 'Chưa đủ để biết';
        if(Math.random() < 0.5){
          text = `Biết rằng ${r.rule}. Hôm nay ${r.b}.\nHỏi điều sau có đúng không: "${cap(r.a)}"?`;
          explain = `Đề cho biết "${r.b}" xảy ra. Quy tắc "${r.rule}" chỉ nói rằng có "${r.a}" thì chắc chắn có "${r.b}", chứ không nói "${r.b}" chỉ xảy ra khi có "${r.a}". Vậy "${r.a}" có thể xảy ra, cũng có thể không – chưa đủ để biết.`;
        } else {
          text = `Biết rằng ${r.rule}. Hôm nay ${r.notA}.\nHỏi điều sau có đúng không: "${cap(r.b)}"?`;
          explain = `Đề cho biết "${r.notA}" (tức là "${r.a}" không xảy ra). Quy tắc "${r.rule}" không nói gì về trường hợp "${r.a}" không xảy ra: "${r.b}" vẫn có thể xảy ra hoặc không. Vậy chưa đủ để biết.`;
        }
      }
      const q = tdMcq(text, ['Có', 'Không', 'Chưa đủ để biết'], 0, '');
      // tdMcq xếp đáp án đúng vào vị trí đã trộn — dò lại đúng chữ cái của phương án.
      let letter = '';
      q.text.split('\n').forEach(l => { const m = l.match(/^([A-C])\.\s+(.+)$/); if(m && m[2] === ans) letter = m[1]; });
      q.answer = letter + '. ' + ans;
      q.explain = explain;
      q.hint = mode === 'affirm'
        ? 'Gạch dưới vế "hễ" và vế "thì" của quy tắc. Xem hôm nay đề cho điều gì đã xảy ra rồi đối chiếu với quy tắc.'
        : mode === 'tollens'
          ? 'Đọc kỹ quy tắc "hễ ... thì ...". Hãy thử đặt ngược lại: nếu điều ở vế "thì" không xảy ra thì điều ở vế "hễ" có thể xảy ra được không?'
          : 'Cẩn thận: quy tắc chỉ nói "hễ có A thì có B", không nói "chỉ cần có B thì chắc chắn có A". Hãy tự hỏi: có cách nào khác cũng làm B xảy ra không, hoặc khi A không xảy ra thì B có thể xảy ra không?';
      q.steps = ['Viết quy tắc thành dạng: nếu A xảy ra thì B xảy ra.', 'Xem đề cho biết A hay B (hoặc điều ngược lại của chúng).', 'Nếu A xảy ra thì chắc chắn B xảy ra; nếu B không xảy ra thì A cũng không thể xảy ra.', 'Còn các trường hợp khác (B xảy ra, hoặc A không xảy ra) thì chưa thể kết luận điều gì.', 'Đối chiếu với câu hỏi để chọn Có, Không hoặc Chưa đủ để biết.'];
      q.skill = 'Suy luận nếu – thì';
      q.strict = true;
      return q;
    }, 'Suy luận nếu – thì');

    // ===== NHÓM 3: TOÁN TƯ DUY =====
    add('toan-tu-duy', 'toan-nguoc', 1, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      const p = pick(NAMES);
      const r = Math.random();
      // Dạng 1: x + a - b = c  (cộng rồi trừ)
      if(grade <= 2 || (grade === 3 && tier === 'easy') || r < 0.3){
        const x = randInt(2, 15), a = randInt(2, 12), b = randInt(1, 9);
        const c = x + a - b;
        if(c <= 0) return null;
        return {
          text: `${p} nghĩ ra một số. Lấy số đó cộng với ${a} rồi trừ đi ${b} thì được ${c}. Hỏi ${p} đã nghĩ ra số nào?`,
          answer: String(x),
          hint: 'Đi ngược lại các phép tính theo thứ tự ngược lại: phép trừ đổi thành phép cộng, phép cộng đổi thành phép trừ.',
          explain: `Gọi số cần tìm là x. Ta có: x + ${a} - ${b} = ${c}. Đi ngược: x = ${c} + ${b} - ${a} = ${x}. Thử lại: ${x} + ${a} - ${b} = ${c}.`,
          steps: TD_STEPS.reverse,
          skill: 'Tính ngược'
        };
      }
      // Dạng 2: (x + a) × b = c  hoặc  x × a + b = c
      if(r < 0.65){
        const a = randInt(2, 9), k = randInt(2, tier === 'hard' ? 5 : 4), b = randInt(2, 15);
        const c = (a + k) * b;
        return {
          text: `${p} nghĩ ra một số. Lấy số đó cộng với ${a} rồi nhân tất cả với ${b} thì được ${c}. Hỏi ${p} đã nghĩ ra số nào?`,
          answer: String(k),
          hint: 'Trong phép tính cuối cùng, cả tổng (số cần tìm cộng a) bị nhân với b để ra c. Vậy trước hết phải làm ngược phép nhân đó.',
          explain: `Gọi số cần tìm là x. Ta có: (x + ${a}) × ${b} = ${c}. Trước hết: x + ${a} = ${c} : ${b} = ${a + k}. Vậy x = ${a + k} - ${a} = ${k}. Thử lại: (${k} + ${a}) × ${b} = ${c}.`,
          steps: TD_STEPS.reverse,
          skill: 'Tính ngược'
        };
      }
      // Dạng 3: x × a - b = c
      const x = randInt(2, tier === 'hard' ? 12 : 9), a = randInt(2, tier === 'hard' ? 6 : 4), b = randInt(1, 12);
      const c = x * a - b;
      if(c <= 0) return null;
      return {
        text: `${p} nghĩ ra một số. Lấy số đó nhân với ${a} rồi trừ đi ${b} thì được ${c}. Hỏi ${p} đã nghĩ ra số nào?`,
        answer: String(x),
        hint: 'Làm ngược từ kết quả: trừ đi b thì trước đó phải là bao nhiêu? Từ đó tìm số ban đầu bằng cách làm ngược phép nhân.',
        explain: `Gọi số cần tìm là x. Ta có: x × ${a} - ${b} = ${c}. Trước hết: x × ${a} = ${c} + ${b} = ${x * a}. Vậy x = ${x * a} : ${a} = ${x}. Thử lại: ${x} × ${a} - ${b} = ${c}.`,
        steps: TD_STEPS.reverse,
        skill: 'Tính ngược'
      };
    }, 'Bài toán tính ngược');

    add('toan-tu-duy', 'toan-tong-hieu', 2, 5, (o) => {
      const { tier } = tdCtx(o);
      const small = randInt(3, tier === 'hard' ? 60 : 30);
      const d = randInt(2, tier === 'hard' ? 30 : 12);
      const big = small + d, total = small + big;
      const askBig = Math.random() < 0.5;
      return {
        text: `Tổng của hai số là ${total}. Số thứ nhất hơn số thứ hai ${d} đơn vị. Tìm số thứ ${askBig ? 'nhất' : 'hai'}.`,
        answer: String(askBig ? big : small),
        hint: 'Hãy vẽ sơ đồ đoạn thẳng: số thứ hai là một đoạn, số thứ nhất dài hơn một đoạn bằng phần hơn. Nếu bớt phần hơn đi thì hai số bằng nhau.',
        explain: `Nếu bớt của số thứ nhất phần hơn ${d} đơn vị thì hai số bằng nhau và tổng mới là ${total} - ${d} = ${2 * small}. Vậy số thứ hai là ${2 * small} : 2 = ${small}; số thứ nhất là ${small} + ${d} = ${big}.`,
        steps: ['Vẽ sơ đồ đoạn thẳng biểu diễn hai số, số lớn hơn dài hơn số bé đúng phần hơn đã cho.', 'Tưởng tượng bớt phần hơn đi để hai số bằng nhau, rồi tính tổng mới.', 'Chia đôi tổng mới để được số bé.', 'Cộng phần hơn vào số bé để được số lớn. Thử lại bằng cách cộng hai số xem có đúng tổng đề cho không.'],
        skill: 'Tổng – hiệu ẩn'
      };
    }, 'Tổng và hiệu (ẩn)');

    add('toan-tu-duy', 'toan-gia-su', 3, 5, (o) => {
      const { tier } = tdCtx(o);
      const H = randInt(tier === 'hard' ? 12 : 8, tier === 'hard' ? 24 : 14);
      const four = randInt(1, H - 1);
      const legs = 2 * H + 2 * four;
      const ctx = pick(['ga', 'xe']);
      let text, explain, ask4;
      if(ctx === 'ga'){
        ask4 = Math.random() < 0.5;
        text = `Trang trại có gà và thỏ, tất cả ${H} con và đếm được ${legs} cái chân. Hỏi có bao nhiêu con ${ask4 ? 'thỏ' : 'gà'}?`;
        explain = `Giả sử tất cả ${H} con đều là gà (2 chân) thì có ${H} × 2 = ${2 * H} chân. Thừa ra ${legs} - ${2 * H} = ${2 * four} chân, mỗi con thỏ hơn gà 2 chân nên có ${2 * four} : 2 = ${four} con thỏ. Số gà là ${H} - ${four} = ${H - four} con.`;
      } else {
        ask4 = Math.random() < 0.5;
        text = `Bãi xe có xe đạp (2 bánh) và ô tô (4 bánh), tất cả ${H} xe và ${legs} bánh. Hỏi có bao nhiêu ${ask4 ? 'ô tô' : 'xe đạp'}?`;
        explain = `Giả sử tất cả ${H} xe đều là xe đạp (2 bánh) thì có ${H} × 2 = ${2 * H} bánh. Thừa ra ${legs} - ${2 * H} = ${2 * four} bánh, mỗi ô tô hơn xe đạp 2 bánh nên có ${2 * four} : 2 = ${four} ô tô. Số xe đạp là ${H} - ${four} = ${H - four} xe.`;
      }
      return {
        text: text,
        answer: String(ask4 ? four : H - four),
        hint: 'Hãy giả sử tất cả đều là loại ít chân/ít bánh hơn. Tính xem khi đó có bao nhiêu chân (bánh), so với đề bài thừa ra bao nhiêu. Mỗi đối tượng nhiều hơn 2 chân/bánh, vậy thừa ra đó là do mấy đối tượng?',
        explain: explain,
        steps: TD_STEPS.assumption,
        skill: 'Giả thiết tạm'
      };
    }, 'Giả thiết tạm (gà – thỏ)');

    add('toan-tu-duy', 'toan-chia-tui', 2, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      const per = randInt(2, grade <= 2 ? 4 : tier === 'hard' ? 9 : 6);
      const bags = randInt(3, tier === 'hard' ? 12 : 7);
      const rem = Math.random() < 0.75 ? randInt(1, per - 1) : 0;
      const N = per * bags + rem;
      const ans = rem === 0 ? bags : bags + 1;
      return {
        text: `Có ${N} cái kẹo, xếp vào các túi, mỗi túi ${per} cái. Hỏi cần ít nhất bao nhiêu túi để đựng hết số kẹo đó?`,
        answer: String(ans),
        hint: 'Trước hết hãy chia xem được bao nhiêu túi đầy và còn thừa bao nhiêu kẹo. Phần kẹo thừa dù ít cũng phải đựng vào một túi nữa.',
        explain: rem === 0
          ? `Ta có ${N} : ${per} = ${bags}, không dư. Vậy cần đúng ${bags} túi.`
          : `Ta có ${N} : ${per} = ${bags} dư ${rem}. ${bags} túi đầy chỉ đựng được ${per * bags} cái, còn thừa ${rem} cái cần thêm 1 túi nữa. Vậy cần ${bags} + 1 = ${ans} túi.`,
        steps: ['Lấy tổng số kẹo chia cho số kẹo của một túi.', 'Xem kết quả chia được bao nhiêu túi đầy và còn dư bao nhiêu cái.', 'Nếu còn dư thì phần dư cũng cần thêm một túi.', 'Thử lại: số túi tìm được nhân với số kẹo mỗi túi phải đủ chứa hết số kẹo.'],
        skill: 'Chia đều và phần dư'
      };
    }, 'Chia kẹo vào túi (chia có dư)');

    add('toan-tu-duy', 'toan-trong-cay', 3, 5, (o) => {
      const { tier } = tdCtx(o);
      const d = randInt(2, tier === 'hard' ? 8 : 5);
      const gaps = randInt(4, tier === 'hard' ? 12 : 8);
      const len = gaps * d;
      const mode = tier === 'easy' ? 'both' : pick(tier === 'hard' ? ['both', 'one', 'two-sides'] : ['both', 'one']);
      let ans, text, explain;
      if(mode === 'both'){
        ans = gaps + 1;
        text = `Trên một đoạn đường dài ${len} mét, người ta trồng cây cách đều nhau ${d} mét, có trồng cây ở cả hai đầu đường. Hỏi trồng được bao nhiêu cây?`;
        explain = `Đoạn đường chia thành ${len} : ${d} = ${gaps} khoảng. Trồng ở cả hai đầu nên số cây nhiều hơn số khoảng 1 cây: ${gaps} + 1 = ${ans} cây.`;
      } else if(mode === 'one'){
        ans = gaps;
        text = `Trên một đoạn đường dài ${len} mét, người ta trồng cây cách đều nhau ${d} mét, chỉ trồng cây ở một đầu đường (đầu kia là cổng, không trồng). Hỏi trồng được bao nhiêu cây?`;
        explain = `Đoạn đường chia thành ${len} : ${d} = ${gaps} khoảng. Mỗi cây đứng ở đầu một khoảng (không trồng ở đầu kia) nên số cây đúng bằng số khoảng: ${gaps} cây.`;
      } else {
        ans = 2 * (gaps + 1);
        text = `Trên một con đường dài ${len} mét, người ta trồng cây cách đều nhau ${d} mét ở cả hai bên đường, và mỗi bên đều trồng ở cả hai đầu. Hỏi trồng được bao nhiêu cây?`;
        explain = `Mỗi bên đường dài ${len} mét chia thành ${len} : ${d} = ${gaps} khoảng; trồng cả hai đầu nên mỗi bên có ${gaps} + 1 = ${gaps + 1} cây. Hai bên có tất cả ${gaps + 1} × 2 = ${ans} cây.`;
      }
      return {
        text: text,
        answer: String(ans),
        hint: 'Hãy vẽ đoạn đường thành các khoảng cách đều nhau. Số khoảng chia khác với số cây: hãy tự hỏi trồng một đầu, hai đầu hay cả hai bên đường.',
        explain: explain,
        steps: ['Lấy độ dài đoạn đường chia cho khoảng cách giữa hai cây liền nhau để biết có bao nhiêu khoảng.', 'Xác định đề trồng cây ở một đầu, hai đầu hay cả hai bên đường.', 'Nếu trồng cả hai đầu thì số cây = số khoảng + 1; nếu một đầu thì số cây = số khoảng.', 'Nếu trồng cả hai bên đường thì tính một bên rồi nhân đôi. Thử lại bằng một đoạn đường ngắn hơn.'],
        skill: 'Trồng cây – đếm khoảng'
      };
    }, 'Bài toán trồng cây');

    add('toan-tu-duy', 'toan-cong-viec', 4, 5, (o) => {
      const pairs = [[6, 3], [6, 6], [4, 4], [10, 10], [12, 4], [12, 6], [20, 5], [8, 8], [15, 10], [9, 18], [12, 12], [30, 15]];
      const [a, b] = pick(pairs);
      const ans = (a * b) / (a + b);
      return {
        text: `Tổ 1 làm xong một công việc trong ${a} ngày, tổ 2 làm xong công việc đó trong ${b} ngày. Hỏi nếu cả hai tổ cùng làm thì xong công việc trong bao nhiêu ngày?`,
        answer: String(ans),
        hint: 'Hãy nghĩ theo "phần công việc làm được trong 1 ngày": tổ 1 làm được một phần mấy công việc? tổ 2 làm được bao nhiêu? Cộng hai phần đó lại rồi xem bao nhiêu ngày thì đầy 1 công việc.',
        explain: `Mỗi ngày tổ 1 làm được 1/${a} công việc, tổ 2 làm được 1/${b} công việc. Cả hai tổ làm được 1/${a} + 1/${b} = ${a + b}/${a * b} công việc. Vậy cần ${a * b} : ${a + b} = ${ans} ngày.`,
        steps: ['Coi cả công việc là 1 đơn vị.', 'Tính phần công việc mỗi tổ làm được trong một ngày (một phần mấy công việc).', 'Cộng hai phần đó để biết cả hai tổ làm được bao nhiêu phần trong một ngày.', 'Lấy 1 chia cho phần làm được trong một ngày để ra số ngày. Thử lại xem kết quả có hợp lý (ít hơn số ngày của tổ làm nhanh hơn) không.'],
        skill: 'Làm chung công việc'
      };
    }, 'Hai tổ cùng làm việc');

    // ===== NHÓM 4: HÌNH HỌC & KHÔNG GIAN =====
    add('hinh-hoc', 'hinh-doan-thang', 1, 5, (o) => {
      const { tier } = tdCtx(o);
      const n = tier === 'easy' ? randInt(2, 7) : tier === 'medium' ? randInt(4, 10) : randInt(6, 12);
      const ans = n * (n - 1) / 2;
      return {
        text: `Trên một đường thẳng có ${n} điểm. Hỏi có bao nhiêu đoạn thẳng được tạo bởi hai điểm trong các điểm đó?`,
        answer: String(ans),
        hint: 'Mỗi đoạn thẳng cần đúng hai điểm. Hãy chọn một điểm rồi ghép với từng điểm còn lại, nhưng nhớ rằng đoạn nối hai điểm bị tính hai lần khi làm như vậy.',
        explain: `Có ${n} điểm. Từ mỗi điểm nối được với ${n - 1} điểm còn lại, nên có ${n} × ${n - 1} = ${n * (n - 1)} đoạn, nhưng mỗi đoạn được tính 2 lần (đầu này và đầu kia). Vậy có ${n * (n - 1)} : 2 = ${ans} đoạn thẳng.`,
        steps: TD_STEPS.count,
        skill: 'Đếm đoạn thẳng'
      };
    }, 'Đếm đoạn thẳng');

    // Xếp que tính thành các hình vuông liền kề: quan hệ "dùng chung cạnh" (3n + 1).
    add('hinh-hoc', 'hinh-xep-que', 1, 5, (o) => {
      const { tier } = tdCtx(o);
      const n = tier === 'easy' ? randInt(2, 6) : tier === 'medium' ? randInt(5, 10) : randInt(8, 16);
      const ans = 3 * n + 1;
      return {
        text: `Bé dùng các que tính dài bằng nhau để xếp thành một hàng gồm ${n} hình vuông nhỏ ghép liền nhau (mỗi que là một cạnh, hai hình liền kề dùng chung một que). Hỏi cần tất cả bao nhiêu que tính?`,
        answer: String(ans),
        hint: 'Vẽ hình vuông thứ nhất ra nháp xem cần mấy que. Khi ghép thêm một hình vuông liền kề, nó dùng chung một cạnh với hình đã có nên chỉ phải thêm mấy que nữa? Từ đó tính số que cho cả hàng.',
        explain: `Hình vuông đầu tiên cần 4 que. Mỗi hình vuông ghép thêm vào dùng chung 1 que (một cạnh) với hình liền trước nên chỉ cần thêm 3 que. Vậy ${n} hình cần 4 + 3 × ${n - 1} = ${ans} que tính.`,
        steps: TD_STEPS.count,
        skill: 'Đếm que tính xếp hình'
      };
    }, 'Xếp que tính thành hình vuông');

    // Hình học trực quan: nhận biết đặc điểm hình/khối qua câu hỏi trắc nghiệm có suy luận.
    const TD_SHAPE_FACTS = [
      { min: 1, q: 'Hình nào có 3 cạnh?', ok: 'Hình tam giác', wrongs: ['Hình vuông', 'Hình chữ nhật', 'Hình tròn'], ex: 'Hình tam giác có 3 cạnh và 3 góc; hình vuông, hình chữ nhật có 4 cạnh còn hình tròn không có cạnh thẳng.' },
      { min: 1, q: 'Hình nào không có góc nào?', ok: 'Hình tròn', wrongs: ['Hình tam giác', 'Hình vuông', 'Hình chữ nhật'], ex: 'Hình tròn có đường bao cong nên không có góc; các hình còn lại đều có góc.' },
      { min: 1, q: 'Đồ vật nào có dạng khối cầu (lăn được về mọi phía)?', ok: 'Quả bóng', wrongs: ['Viên gạch', 'Hộp quà', 'Cục tẩy hình hộp'], ex: 'Quả bóng có dạng khối cầu nên lăn được về mọi phía; ba đồ vật kia có dạng khối hộp, các mặt phẳng.' },
      { min: 1, q: 'Khối nào có 6 mặt đều là hình vuông bằng nhau?', ok: 'Khối lập phương', wrongs: ['Khối hộp chữ nhật', 'Khối trụ', 'Khối cầu'], ex: 'Khối lập phương có 6 mặt, mỗi mặt đều là một hình vuông bằng nhau; khối hộp chữ nhật có mặt là hình chữ nhật, khối trụ và khối cầu có mặt cong.' },
      { min: 2, q: 'Hình nào có 4 cạnh dài bằng nhau và 4 góc vuông?', ok: 'Hình vuông', wrongs: ['Hình chữ nhật', 'Hình bình hành', 'Hình thoi'], ex: 'Hình vuông có 4 cạnh bằng nhau và 4 góc vuông; hình chữ nhật có 4 góc vuông nhưng hai cạnh dài hơn hai cạnh kia; hình thoi, hình bình hành có 4 cạnh bằng nhau nhưng góc không vuông.' },
      { min: 2, q: 'Hình nào có hai cặp cạnh đối diện song song và 4 góc vuông nhưng bốn cạnh không nhất thiết bằng nhau?', ok: 'Hình chữ nhật', wrongs: ['Hình vuông', 'Hình thoi', 'Hình tam giác đều'], ex: 'Hình chữ nhật có hai cặp cạnh đối diện song song, 4 góc vuông và hai cạnh dài bằng nhau, hai cạnh ngắn bằng nhau (có thể khác độ dài cạnh dài).' },
      { min: 2, q: 'Khối nào có hai mặt đáy là hai hình tròn bằng nhau và một mặt cong xung quanh?', ok: 'Khối trụ', wrongs: ['Khối cầu', 'Khối lập phương', 'Khối hộp chữ nhật'], ex: 'Khối trụ có hai mặt đáy hình tròn bằng nhau, mặt xung quanh cong (như hộp sữa đặc, lon nước ngọt); khối cầu chỉ có một mặt cong.' },
      { min: 3, q: 'Một hình tam giác đều có mấy trục đối xứng?', ok: '3 trục', wrongs: ['2 trục', '1 trục', '4 trục'], ex: 'Tam giác đều có 3 trục đối xứng: mỗi đường thẳng đi qua một đỉnh và trung điểm cạnh đối diện.' },
      { min: 3, q: 'Một hình vuông có mấy trục đối xứng?', ok: '4 trục', wrongs: ['2 trục', '3 trục', '6 trục'], ex: 'Hình vuông có 4 trục đối xứng: 2 đường chéo và 2 đường nối trung điểm các cạnh đối diện.' },
      { min: 3, q: 'Hình nào có đúng 4 trục đối xứng?', ok: 'Hình vuông', wrongs: ['Hình chữ nhật', 'Hình thoi', 'Tam giác đều'], ex: 'Hình vuông có 4 trục đối xứng; hình chữ nhật có 2 trục, hình thoi có 2 trục, tam giác đều có 3 trục.' },
      { min: 4, q: 'Một hình chữ nhật có mấy trục đối xứng?', ok: '2 trục', wrongs: ['1 trục', '4 trục', '3 trục'], ex: 'Hình chữ nhật (không phải hình vuông) có 2 trục đối xứng: hai đường nối trung điểm các cạnh đối diện; đường chéo không phải trục đối xứng.' },
      { min: 4, q: 'Một hình thoi có đúng mấy trục đối xứng?', ok: '2 trục', wrongs: ['1 trục', '4 trục', '0 trục'], ex: 'Hình thoi có 2 trục đối xứng là hai đường chéo của nó.' }
    ];
    add('hinh-hoc', 'hinh-nhan-biet', 1, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      const pool = TD_SHAPE_FACTS.filter(f => grade >= f.min && (tier === 'easy' ? f.min <= 2 : true));
      const f = pick(pool.length ? pool : TD_SHAPE_FACTS);
      const q = tdMcqWith(f.q, f.ok, f.wrongs, f.ex);
      q.skill = 'Nhận biết hình và khối';
      return q;
    }, 'Nhận biết hình và khối');

    add('hinh-hoc', 'hinh-vuong-luoi', 2, 5, (o) => {
      const { tier } = tdCtx(o);
      const set = tier === 'easy' ? [[2, 2], [1, 3], [2, 3]]
        : tier === 'medium' ? [[3, 3], [2, 4], [3, 4]]
          : [[3, 4], [4, 4], [4, 5]];
      const [m, n] = pick(set);
      const k = Math.min(m, n);
      const parts = [];
      let ans = 0;
      for(let s = 1; s <= k; s++){ const c = (m - s + 1) * (n - s + 1); ans += c; parts.push(`${c} hình ${s} × ${s}`); }
      return {
        text: `Một hình chữ nhật được chia thành lưới ${m} hàng, ${n} cột ô vuông nhỏ bằng nhau. Hỏi có tất cả bao nhiêu hình vuông (kể cả hình vuông lớn ghép từ nhiều ô nhỏ)?`,
        answer: String(ans),
        hint: 'Hãy đếm hình vuông theo kích thước: loại 1 × 1 ô, loại 2 × 2 ô, loại 3 × 3 ô... Mỗi loại có bao nhiêu hình? Cẩn thận kẻo bỏ sót loại lớn.',
        explain: `Đếm theo kích thước: ${parts.join('; ')}. Tổng cộng ${ans} hình vuông.`,
        steps: TD_STEPS.count,
        skill: 'Đếm hình vuông trong lưới'
      };
    }, 'Đếm hình vuông trong lưới');

    add('hinh-hoc', 'hinh-chu-vi-ghep', 2, 5, (o) => {
      const { tier } = tdCtx(o);
      const a = tier === 'easy' ? randInt(2, 3) : tier === 'medium' ? randInt(3, 5) : randInt(5, 8);
      const s = randInt(2, tier === 'hard' ? 8 : 5);
      const ans = 2 * s * (a + 1);
      return {
        text: `Người ta ghép ${a} hình vuông cạnh ${s} cm liền nhau thành một hàng thẳng để được một hình chữ nhật dài. Hỏi chu vi hình chữ nhật đó là bao nhiêu xăng-ti-mét?`,
        answer: String(ans),
        hint: 'Hãy vẽ các hình vuông ghép thành một hàng. Hình chữ nhật mới có chiều rộng bằng mấy lần cạnh hình vuông? Chiều dài bằng mấy lần cạnh? Các cạnh chung ở chỗ ghép có còn nằm trên chu vi không?',
        explain: `Mỗi hình vuông có cạnh ${s} cm. Hình chữ nhật ghép được có chiều rộng ${s} cm, chiều dài ${a} × ${s} = ${a * s} cm. Chu vi là (${a * s} + ${s}) × 2 = ${ans} cm.`,
        steps: TD_STEPS.space,
        skill: 'Chu vi hình ghép'
      };
    }, 'Chu vi hình vuông ghép hàng');

    add('hinh-hoc', 'hinh-cat-canh', 3, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      const a = randInt(1, 4);
      const c = a + randInt(3, tier === 'hard' ? 12 : 7);
      const askDiff = tier === 'hard' && grade >= 4 && Math.random() < 0.6;
      const ans = askDiff ? 4 * a : 4 * (c - a);
      return {
        text: askDiff
          ? `Một hình vuông có cạnh dài ${c} cm. Người ta cắt bớt mỗi cạnh đi ${a} cm để được một hình vuông nhỏ hơn. Hỏi chu vi hình vuông mới giảm đi bao nhiêu xăng-ti-mét so với hình vuông cũ?`
          : `Một hình vuông có cạnh dài ${c} cm. Người ta cắt bớt mỗi cạnh đi ${a} cm để được một hình vuông nhỏ hơn. Hỏi chu vi hình vuông mới là bao nhiêu xăng-ti-mét?`,
        answer: String(ans),
        hint: askDiff
          ? 'Mỗi cạnh bị ngắn đi bao nhiêu? Hình vuông có mấy cạnh? Hãy nghĩ xem chu vi giảm đi phụ thuộc vào cạnh ban đầu hay chỉ phụ thuộc vào phần bị cắt.'
          : 'Cạnh hình vuông mới còn dài bao nhiêu? Từ cạnh mới hãy tính chu vi hình vuông.',
        explain: askDiff
          ? `Mỗi cạnh ngắn đi ${a} cm, hình vuông có 4 cạnh nên chu vi giảm ${a} × 4 = ${ans} cm (không phụ thuộc vào cạnh ban đầu ${c} cm).`
          : `Cạnh hình vuông mới là ${c} - ${a} = ${c - a} cm. Chu vi hình vuông mới là ${c - a} × 4 = ${ans} cm.`,
        steps: TD_STEPS.space,
        skill: 'Cạnh và chu vi hình vuông'
      };
    }, 'Cắt bớt cạnh hình vuông');

    add('hinh-hoc', 'hinh-gap-giay', 2, 5, (o) => {
      const { tier } = tdCtx(o);
      const folds = tier === 'easy' ? 2 : tier === 'medium' ? 3 : 4;
      const ans = Math.pow(2, folds);
      return {
        text: `Người ta gấp đôi một tờ giấy ${folds} lần (mỗi lần gấp làm hai lớp). Sau đó dùi một lỗ xuyên qua tất cả các lớp giấy, ở chỗ không trùng với nếp gấp. Hỏi khi mở tờ giấy ra sẽ thấy bao nhiêu lỗ?`,
        answer: String(ans),
        hint: 'Mỗi lần gấp đôi, số lớp giấy thay đổi thế nào? Một lỗ dùi xuyên qua tất cả các lớp thì khi mở ra mỗi lớp sẽ có một lỗ.',
        explain: `Sau mỗi lần gấp đôi, số lớp giấy tăng gấp đôi: sau ${folds} lần có 2 × 2 × ... (${folds} lần) = ${ans} lớp. Mỗi lớp bị dùi một lỗ nên mở ra có ${ans} lỗ.`,
        steps: ['Mỗi lần gấp đôi tờ giấy thì số lớp giấy tăng lên gấp đôi.', 'Tính số lớp giấy sau tất cả các lần gấp.', 'Một lỗ dùi xuyên qua tất cả các lớp nên khi mở ra mỗi lớp có đúng một lỗ.', 'Kiểm tra bằng cách gấp thử một tờ giấy nhỏ và đếm.'],
        skill: 'Tưởng tượng gấp giấy'
      };
    }, 'Gấp giấy và dùi lỗ');

    add('hinh-hoc', 'hinh-lap-phuong-son', 4, 5, (o) => {
      const { tier } = tdCtx(o);
      const n = tier === 'easy' ? 3 : tier === 'medium' ? 3 : pick([3, 4]);
      const optK = tier === 'easy' ? [3, 2, 1] : tier === 'medium' ? [2, 1, 0] : [2, 1, 0];
      const k = pick(optK);
      let ans;
      if(k === 3) ans = 8;
      else if(k === 2) ans = 12 * (n - 2);
      else if(k === 1) ans = 6 * (n - 2) * (n - 2);
      else ans = Math.pow(n - 2, 3);
      const where = k === 3 ? 'ở các góc của khối lớn' : k === 2 ? 'dọc theo các cạnh nhưng không ở góc' : k === 1 ? 'giữa mỗi mặt nhưng không sát cạnh' : 'hoàn toàn ở bên trong, không chạm mặt nào';
      return {
        text: `Một khối lập phương lớn gồm ${n} × ${n} × ${n} khối lập phương nhỏ bằng nhau. Người ta sơn kín toàn bộ mặt ngoài của khối lớn rồi tách rời các khối nhỏ ra. Hỏi có bao nhiêu khối nhỏ được sơn đúng ${k} mặt?`,
        answer: String(ans),
        hint: 'Hãy tưởng tượng vị trí của các khối nhỏ trong khối lớn: khối ở góc, khối nằm dọc cạnh, khối ở giữa một mặt, khối ở lõi bên trong. Mỗi vị trí được sơn mấy mặt? Có bao nhiêu khối ở vị trí đó?',
        explain: `Khối được sơn đúng ${k} mặt phải nằm ${where}. ${k === 3 ? 'Khối lớn có 8 góc nên có 8 khối như vậy.' : k === 2 ? `Mỗi cạnh có ${n - 2} khối như vậy, khối lớn có 12 cạnh nên có 12 × ${n - 2} = ${ans} khối.` : k === 1 ? `Mỗi mặt có ${n - 2} × ${n - 2} khối như vậy, khối lớn có 6 mặt nên có 6 × ${n - 2} × ${n - 2} = ${ans} khối.` : `Các khối bên trong tạo thành một khối lập phương cạnh ${n - 2}, nên có ${n - 2} × ${n - 2} × ${n - 2} = ${ans} khối.`}`,
        steps: TD_STEPS.space,
        skill: 'Khối lập phương được sơn'
      };
    }, 'Khối lập phương sơn màu');

    // ===== NHÓM 5: TƯ DUY NGÔN NGỮ =====
    const TD_NGON_GROUPS = [
      { name: 'trái cây', items: ['cam', 'chuối', 'xoài', 'nho', 'dưa hấu', 'dâu tây'], odd: ['cà rốt', 'bắp cải', 'khoai tây', 'củ cải', 'bí đao'] },
      { name: 'con vật', items: ['mèo', 'chó', 'thỏ', 'voi', 'hổ', 'chim sẻ'], odd: ['cây bàng', 'xe đạp', 'bút chì', 'bàn học', 'quả bóng'] },
      { name: 'đồ dùng học tập', items: ['bút', 'thước', 'tẩy', 'vở', 'com-pa', 'bảng con'], odd: ['con gà', 'quả cam', 'cái nồi', 'cây cầu', 'đôi dép'] },
      { name: 'phương tiện giao thông', items: ['xe đạp', 'ô tô', 'tàu hỏa', 'máy bay', 'thuyền', 'xe buýt'], odd: ['cái bàn', 'quyển sách', 'con mèo', 'bông hoa', 'cái thìa'] },
      { name: 'màu sắc', items: ['đỏ', 'xanh', 'tím', 'vàng', 'trắng', 'hồng'], odd: ['cái ghế', 'con cá', 'quyển truyện', 'cái kéo', 'quả nho'] },
      { name: 'quần áo', items: ['áo', 'quần', 'váy', 'mũ', 'giày', 'tất'], odd: ['cái bút', 'con voi', 'quả táo', 'cái chảo', 'xe máy'] },
      { name: 'đồ vật trong nhà', items: ['bàn', 'ghế', 'giường', 'tủ', 'nồi', 'bát'], odd: ['con hổ', 'quả chuối', 'bút màu', 'xe lửa', 'cây xoài'] },
      { name: 'cây cối', items: ['cây bàng', 'cây phượng', 'cây tre', 'cây lúa', 'cây xoài', 'cây thông'], odd: ['con chim', 'cái thang', 'quả bóng', 'chiếc xe', 'đôi giày'] }
    ];
    add('ngon-ngu', 'ngon-khac-nhom', 1, 5, (o) => {
      const g = pick(TD_NGON_GROUPS);
      const three = sample(g.items, 3);
      const odd = pick(g.odd);
      const q = tdMcqWith('Từ nào khác nhóm nhất?', odd, three, `${odd} không thuộc nhóm "${g.name}", còn ba từ kia đều chỉ ${g.name}.`);
      q.hint = 'Hãy tự hỏi ba từ kia có điểm gì chung (cùng chỉ con vật, đồ vật, màu sắc...). Từ nào không có điểm chung đó thì là từ khác nhóm.';
      q.steps = TD_STEPS.word;
      q.skill = 'Tìm từ khác nhóm';
      return q;
    }, 'Từ khác nhóm');

    const TD_TRAI = [
      ['cao', 'thấp'], ['nóng', 'lạnh'], ['vui', 'buồn'], ['nhanh', 'chậm'], ['sớm', 'muộn'],
      ['dài', 'ngắn'], ['to', 'nhỏ'], ['khỏe', 'yếu'], ['bẩn', 'sạch'], ['đóng', 'mở'],
      ['thức', 'ngủ'], ['khóc', 'cười'], ['nặng', 'nhẹ'], ['cứng', 'mềm'], ['sáng', 'tối']
    ];
    add('ngon-ngu', 'ngon-trai-nghia', 1, 5, (o) => {
      const [w, opp] = pick(TD_TRAI);
      const others = [];
      TD_TRAI.forEach(p => { if(p[0] !== w && p[1] !== w && p[0] !== opp && p[1] !== opp) others.push(p[0], p[1]); });
      const wrongs = sample(Array.from(new Set(others)), 3);
      const q = tdMcqWith(`Từ nào trái nghĩa với từ "${w}"?`, opp, wrongs, `"${w}" và "${opp}" là hai từ trái nghĩa (một từ chỉ ý ngược lại với từ kia).`);
      q.hint = 'Hãy tìm một từ chỉ điều ngược lại với điều mà từ đã cho muốn nói.';
      q.steps = TD_STEPS.word;
      q.skill = 'Từ trái nghĩa';
      return q;
    }, 'Từ trái nghĩa');

    const TD_DONG = [
      ['chăm chỉ', 'siêng năng'], ['dũng cảm', 'gan dạ'], ['thông minh', 'sáng dạ'], ['kiên trì', 'bền bỉ'],
      ['đoàn kết', 'gắn bó'], ['yêu thương', 'quý mến'], ['sợ hãi', 'khiếp sợ'], ['to lớn', 'khổng lồ'],
      ['nhỏ bé', 'tí hon'], ['im lặng', 'yên tĩnh'], ['mong đợi', 'trông ngóng'], ['bảo vệ', 'gìn giữ'],
      ['vui vẻ', 'phấn khởi'], ['hiền lành', 'hiền hậu']
    ];
    add('ngon-ngu', 'ngon-dong-nghia', 2, 5, (o) => {
      const [w, same] = pick(TD_DONG);
      const pool = [];
      TD_DONG.forEach(p => { if(p[0] !== w && p[1] !== w && p[0] !== same && p[1] !== same) pool.push(p[0], p[1]); });
      const wrongs = sample(pool, 3);
      const q = tdMcqWith(`Từ nào gần nghĩa nhất với từ "${w}"?`, same, wrongs, `"${w}" và "${same}" là hai từ gần nghĩa, cùng diễn tả một ý tương tự nhau.`);
      q.hint = 'Hãy tìm từ diễn tả ý gần giống với từ đã cho. Có thể thay từ đó vào một câu và thử xem từ nào thay thế nghe hợp nhất.';
      q.steps = TD_STEPS.word;
      q.skill = 'Từ gần nghĩa';
      return q;
    }, 'Từ gần nghĩa');

    const TD_DO = [
      { q: 'Con gì chân ngắn, mỏ dài, kêu "cạp cạp" và thích bơi dưới ao?', a: 'con vịt', w: ['con gà', 'con mèo', 'con cá'] },
      { q: 'Con gì có bốn chân, kêu "gâu gâu" và trông nhà rất giỏi?', a: 'con chó', w: ['con mèo', 'con gà', 'con thỏ'] },
      { q: 'Quả gì vỏ xanh, ruột đỏ, có nhiều hạt đen?', a: 'quả dưa hấu', w: ['quả cam', 'quả chuối', 'quả táo'] },
      { q: 'Con gì nhỏ bé, bay quanh bông hoa và làm ra mật ngọt?', a: 'con ong', w: ['con bướm', 'con chim', 'con kiến'] },
      { q: 'Con gì có mai trên lưng, bò chậm và sống rất lâu?', a: 'con rùa', w: ['con ốc', 'con cua', 'con cá'] },
      { q: 'Con gì có vòi dài, tai to và thích tắm nước?', a: 'con voi', w: ['con trâu', 'con ngựa', 'con tê giác'] },
      { q: 'Con gì có túi ở bụng và nhảy rất xa bằng hai chân sau?', a: 'con chuột túi', w: ['con thỏ', 'con ếch', 'con sóc'] },
      { q: 'Con gì nhỏ xíu, tha mồi về tổ thành từng đoàn dài?', a: 'con kiến', w: ['con ong', 'con nhện', 'con giun'] }
    ];
    add('ngon-ngu', 'ngon-cau-do', 1, 5, (o) => {
      const d = pick(TD_DO);
      const q = tdMcqWith(`Câu đố: ${d.q}\nĐáp án là gì?`, d.a, d.w, `Các chi tiết trong câu đố đều tả ${d.a}.`);
      q.hint = 'Đọc từng chi tiết trong câu đố và gạch bỏ những phương án không có đặc điểm đó.';
      q.steps = TD_STEPS.word;
      q.skill = 'Giải câu đố';
      return q;
    }, 'Câu đố dân gian');

    const TD_TUC = [
      { s: 'Học ăn, học ___, học gói, học mở.', a: 'nói' },
      { s: 'Có công mài sắt, có ngày nên ___.', a: 'kim' },
      { s: 'Uống nước nhớ ___.', a: 'nguồn' },
      { s: 'Tốt gỗ hơn tốt nước ___.', a: 'sơn' },
      { s: 'Lá lành đùm lá ___.', a: 'rách' },
      { s: 'Một cây làm chẳng nên ___, ba cây chụm lại nên hòn núi cao.', a: 'non' },
      { s: 'Ăn quả nhớ kẻ trồng ___.', a: 'cây' },
      { s: 'Đi một ngày đàng, học một sàng ___.', a: 'khôn' }
    ];
    add('ngon-ngu', 'ngon-tuc-ngu', 2, 5, (o) => {
      const t = pick(TD_TUC);
      return {
        text: `Điền từ còn thiếu vào chỗ trống: "${t.s}"`,
        answer: t.a,
        hint: 'Đọc to cả câu và lắng nghe nhịp điệu, vần điệu quen thuộc của câu tục ngữ. Từ còn thiếu thường tạo thành cặp có vần hoặc ý đối với từ đứng cạnh.',
        explain: `Câu đầy đủ là: "${t.s.replace('___', t.a)}".`,
        steps: ['Đọc to câu tục ngữ và chú ý các cặp từ có vần hoặc đối ý với nhau.', 'Đoán từ còn thiếu dựa vào nghĩa của cả câu.', 'Đọc lại cả câu với từ vừa điền để xem có thuận tai và đúng nghĩa không.'],
        skill: 'Thành ngữ – tục ngữ'
      };
    }, 'Điền từ trong câu tục ngữ');

    const TD_TUONGTU = [
      { a: 'bút', b: 'viết', c: 'kéo', d: 'cắt', w: ['giấy', 'thước', 'màu'] },
      { a: 'mắt', b: 'nhìn', c: 'tai', d: 'nghe', w: ['nói', 'viết', 'cười'] },
      { a: 'chim', b: 'bay', c: 'cá', d: 'bơi', w: ['chạy', 'nhảy', 'leo'] },
      { a: 'ong', b: 'mật', c: 'tằm', d: 'tơ', w: ['sữa', 'trứng', 'lông'] },
      { a: 'bò', b: 'sữa', c: 'gà', d: 'trứng', w: ['thịt', 'lông', 'cánh'] },
      { a: 'mũ', b: 'đội', c: 'giày', d: 'mang', w: ['rửa', 'vứt', 'may'] },
      { a: 'nhiệt kế', b: 'đo nhiệt độ', c: 'thước', d: 'đo độ dài', w: ['vẽ hình', 'cắt giấy', 'tô màu'] },
      { a: 'mưa', b: 'ẩm ướt', c: 'nắng', d: 'khô ráo', w: ['lạnh lẽo', 'mát mẻ', 'tối tăm'] }
    ];
    add('ngon-ngu', 'ngon-tuong-tu', 2, 5, (o) => {
      const { tier } = tdCtx(o);
      const pool = tier === 'easy' ? TD_TUONGTU.slice(0, 6) : TD_TUONGTU;
      const t = pick(pool);
      const q = tdMcqWith(`Chọn từ thích hợp điền vào chỗ trống: "${t.a} : ${t.b} = ${t.c} : ___"`, t.d, t.w, `"${t.a}" gắn với hoạt động/đặc điểm "${t.b}", tương tự "${t.c}" gắn với "${t.d}".`);
      q.hint = 'Hãy xem từ đứng trước có quan hệ gì với từ đứng sau (ví dụ: đồ vật – việc nó làm, con vật – tiếng kêu/thức ăn...). Rồi tìm từ tạo quan hệ giống hệt như vậy với từ còn lại.';
      q.steps = TD_STEPS.word;
      q.skill = 'Tư duy tương tự';
      return q;
    }, 'Cặp từ tương tự');

    // ===== NHÓM 6: TƯ DUY TIẾNG ANH =====
    const TD_EN_GROUPS = [
      { name: 'animals', good: ['cat', 'dog', 'bird', 'rabbit', 'tiger', 'monkey'], odd: ['chair', 'table', 'book', 'pencil', 'apple', 'shirt'] },
      { name: 'fruits', good: ['apple', 'banana', 'orange', 'mango', 'grape', 'pear'], odd: ['carrot', 'potato', 'onion', 'cabbage', 'book', 'chair'] },
      { name: 'school things', good: ['book', 'ruler', 'pencil', 'eraser', 'pen', 'bag'], odd: ['cat', 'dog', 'shirt', 'banana', 'table', 'car'] },
      { name: 'colours', good: ['red', 'blue', 'green', 'yellow', 'pink', 'purple'], odd: ['cat', 'book', 'chair', 'apple', 'bus', 'hat'] },
      { name: 'clothes', good: ['shirt', 'dress', 'shoes', 'hat', 'skirt', 'coat'], odd: ['dog', 'apple', 'book', 'table', 'bus', 'carrot'] },
      { name: 'family', good: ['mother', 'father', 'sister', 'brother', 'aunt', 'uncle'], odd: ['teacher', 'doctor', 'farmer', 'driver', 'pilot', 'nurse'] },
      { name: 'body parts', good: ['hand', 'eye', 'ear', 'nose', 'leg', 'mouth'], odd: ['chair', 'book', 'apple', 'dog', 'bus', 'hat'] },
      { name: 'transport', good: ['bus', 'car', 'bike', 'train', 'plane', 'boat'], odd: ['apple', 'chair', 'book', 'cat', 'shirt', 'table'] }
    ];
    add('english', 'en-khac-nhom', 1, 5, (o) => {
      const g = pick(TD_EN_GROUPS);
      const three = sample(g.good, 3);
      const odd = pick(g.odd);
      const q = tdMcqWith('Which word does NOT belong in the group?', odd, three, `"${odd}" không thuộc nhóm "${g.name}"; ba từ còn lại đều thuộc nhóm này.`);
      q.hint = 'Đọc to bốn từ tiếng Anh. Ba từ cùng thuộc một nhóm (con vật, trái cây, màu sắc, quần áo...). Từ nào không cùng nhóm đó?';
      q.steps = TD_STEPS.english;
      q.skill = 'English: odd one out';
      return q;
    }, 'English – từ khác nhóm');

    const TD_EN_RIDDLE = [
      { q: "I am an animal. I say 'meow'. I like fish. What am I?", a: 'cat', w: ['dog', 'cow', 'duck'] },
      { q: "I am an animal. I say 'woof'. I am a good friend. What am I?", a: 'dog', w: ['cat', 'pig', 'hen'] },
      { q: 'I am yellow and long. Monkeys love me. What am I?', a: 'banana', w: ['apple', 'carrot', 'orange'] },
      { q: 'I have two wheels. I have no engine. You ride me to school. What am I?', a: 'bike', w: ['bus', 'car', 'train'] },
      { q: 'I am in the sky. I am hot and bright. I give you light. What am I?', a: 'the sun', w: ['the moon', 'a star', 'a cloud'] },
      { q: "I have four legs. I give you milk. I say 'moo'. What am I?", a: 'cow', w: ['cat', 'dog', 'horse'] },
      { q: 'I am a fruit. I am red or green. I am round and crunchy. What am I?', a: 'apple', w: ['banana', 'grape', 'lemon'] },
      { q: 'I have a long neck and four legs. I eat leaves from tall trees. What am I?', a: 'giraffe', w: ['zebra', 'elephant', 'monkey'] }
    ];
    add('english', 'en-cau-do', 1, 5, (o) => {
      const d = pick(TD_EN_RIDDLE);
      const q = tdMcqWith(`${d.q}\nWhat is the answer?`, d.a, d.w, `Các chi tiết trong câu đố đều tả "${d.a}".`);
      q.hint = 'Đọc to câu đố tiếng Anh, gạch dưới các từ khóa chỉ đặc điểm (tiếng kêu, màu sắc, thức ăn, nơi sống...) rồi loại các đáp án không có đặc điểm đó.';
      q.steps = TD_STEPS.english;
      q.skill = 'English riddle';
      return q;
    }, 'English – câu đố');

    const TD_EN_ANALOGY = [
      { a: 'Bird', b: 'fly', c: 'Fish', d: 'swim', w: ['walk', 'jump', 'sing'] },
      { a: 'Teacher', b: 'school', c: 'Doctor', d: 'hospital', w: ['market', 'farm', 'station'] },
      { a: 'Cat', b: 'kitten', c: 'Dog', d: 'puppy', w: ['calf', 'chick', 'duckling'] },
      { a: 'Hot', b: 'cold', c: 'Big', d: 'small', w: ['tall', 'long', 'fast'] },
      { a: 'Sun', b: 'day', c: 'Moon', d: 'night', w: ['morning', 'evening', 'noon'] },
      { a: 'Pen', b: 'write', c: 'Knife', d: 'cut', w: ['read', 'draw', 'count'] },
      { a: 'Hungry', b: 'eat', c: 'Thirsty', d: 'drink', w: ['sleep', 'run', 'read'] },
      { a: 'Foot', b: 'walk', c: 'Hand', d: 'hold', w: ['eat', 'hear', 'see'] }
    ];
    add('english', 'en-tuong-tu', 2, 5, (o) => {
      const { tier } = tdCtx(o);
      const t = pick(tier === 'easy' ? TD_EN_ANALOGY.slice(0, 5) : TD_EN_ANALOGY);
      const q = tdMcqWith(`Choose the best word: ${t.a} is to ${t.b} as ${t.c} is to ____.`, t.d, t.w, `${t.a} đi với ${t.b}, tương tự ${t.c} đi với ${t.d}.`);
      q.hint = 'Đọc câu theo dạng "A đi với B thì C đi với ...". Hãy tìm mối quan hệ giữa hai từ đầu tiên (con vật – hành động, nơi làm việc – người làm, từ trái nghĩa...) rồi áp dụng cho cặp sau.';
      q.steps = TD_STEPS.english;
      q.skill = 'English analogy';
      return q;
    }, 'English – cặp từ tương tự');

    const TD_EN_CATS = [
      { en: 'fruit', vi: 'trái cây', items: ['apple', 'banana', 'orange', 'mango', 'grape', 'pear'] },
      { en: 'animal', vi: 'con vật', items: ['tiger', 'monkey', 'elephant', 'rabbit', 'lion', 'zebra'] },
      { en: 'colour', vi: 'màu sắc', items: ['red', 'blue', 'green', 'yellow', 'pink', 'purple'] },
      { en: 'school thing', vi: 'đồ dùng học tập', items: ['book', 'ruler', 'pencil', 'eraser', 'pen', 'bag'] },
      { en: 'clothes', vi: 'quần áo', items: ['shirt', 'dress', 'shoes', 'hat', 'skirt', 'coat'] },
      { en: 'family member', vi: 'người trong gia đình', items: ['mother', 'father', 'sister', 'brother', 'aunt', 'uncle'] },
      { en: 'transport', vi: 'phương tiện giao thông', items: ['bus', 'car', 'bike', 'train', 'plane', 'boat'] }
    ];
    add('english', 'en-nhom', 1, 5, (o) => {
      const idx = randInt(0, TD_EN_CATS.length - 1);
      const cat = TD_EN_CATS[idx];
      const good = pick(cat.items);
      const others = [];
      TD_EN_CATS.forEach((c, i) => { if(i !== idx) others.push(...c.items); });
      const wrongs = sample(others, 3);
      const article = /^[aeiou]/i.test(cat.en) ? 'an' : 'a';
      const q = tdMcqWith(`Which word is ${article} ${cat.en}?`, good, wrongs, `"${good}" chỉ ${cat.vi} (${cat.en}).`);
      q.hint = 'Dịch câu hỏi để biết đang tìm từ thuộc nhóm nào, sau đó dịch nhanh bốn từ tiếng Anh để chọn từ đúng nhóm.';
      q.steps = TD_STEPS.english;
      q.skill = 'English: vocabulary group';
      return q;
    }, 'English – đúng nhóm từ');

    add('english', 'en-dem-chu', 1, 5, (o) => {
      const words = [
        { w: 'cat', n: 3 }, { w: 'dog', n: 3 }, { w: 'book', n: 4 }, { w: 'apple', n: 5 }, { w: 'school', n: 6 },
        { w: 'banana', n: 6 }, { w: 'teacher', n: 7 }, { w: 'family', n: 6 }, { w: 'giraffe', n: 7 },
        { w: 'elephant', n: 8 }, { w: 'umbrella', n: 8 }, { w: 'chocolate', n: 9 }, { w: 'butterfly', n: 9 }, { w: 'strawberry', n: 10 }
      ];
      const { grade, tier } = tdCtx(o);
      const pool = words.filter(x => x.n <= (grade <= 2 ? 7 : tier === 'easy' ? 6 : 10));
      const t = pick(pool);
      return {
        text: `How many letters are there in the English word "${t.w}"?`,
        answer: String(t.n),
        hint: 'Đọc to từ tiếng Anh thật chậm rồi viết từng chữ cái ra nháp, đếm số chữ cái đã viết. Cẩn thận với các chữ cái đứng cạnh nhau.',
        explain: `Từ "${t.w}" được viết bởi ${t.n} chữ cái: ${t.w.toUpperCase().split('').join(' - ')}.`,
        steps: ['Đọc chậm từ tiếng Anh trong đề.', 'Viết từng chữ cái ra nháp theo thứ tự để không bỏ sót chữ nào.', 'Đếm số chữ cái vừa viết và kiểm tra lại bằng cách đếm ngược.'],
        skill: 'English: đếm chữ cái'
      };
    }, 'English – đếm chữ cái');

    add('english', 'en-chu-cai', 3, 5, (o) => {
      const { tier } = tdCtx(o);
      const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const step = tier === 'easy' ? 2 : tier === 'hard' ? randInt(3, 5) : pick([2, 3, 4]);
      const start = randInt(0, Math.max(0, 25 - 4 * step));
      const seq = [0, 1, 2, 3].map(i => A[start + i * step]);
      const ans = A[start + 4 * step];
      return {
        text: `What letter comes next? ${seq.join(', ')}, ___`,
        answer: ans,
        hint: 'Đổi mỗi chữ cái thành số thứ tự của nó trong bảng chữ cái tiếng Anh (A = 1, B = 2, ...), rồi xem các số đó cách nhau bao nhiêu.',
        explain: `Theo bảng chữ cái, các chữ cái cách đều ${step} bước (${seq.map(c => c + ' = ' + (A.indexOf(c) + 1)).join(', ')}). Tiếp theo là chữ cái thứ ${A.indexOf(ans) + 1}: ${ans}.`,
        steps: ['Viết bảng chữ cái A–Z ra nháp và đánh số thứ tự cho từng chữ.', 'Đổi các chữ cái trong dãy thành số thứ tự rồi tìm quy luật.', 'Áp dụng quy luật để tìm số thứ tự tiếp theo, rồi đổi lại thành chữ cái.'],
        skill: 'English alphabet pattern'
      };
    }, 'English – quy luật chữ cái');

    add('english', 'en-toan-nho', 1, 5, (o) => {
      const { grade, tier } = tdCtx(o);
      const r = Math.random();
      if(tier === 'easy' || grade <= 2){
        if(r < 0.5){
          const a = randInt(3, 9), b = randInt(2, 6);
          return {
            text: `Tom has ${a} apples. His mother gives him ${b} more apples. How many apples does Tom have now?`,
            answer: String(a + b),
            hint: 'Từ "gives him ... more" nghĩa là mẹ cho thêm. Hãy dịch nhanh đề toán sang tiếng Việt rồi thực hiện phép tính phù hợp.',
            explain: `Tom có ${a} quả táo, mẹ cho thêm ${b} quả nữa, nên Tom có ${a} + ${b} = ${a + b} quả táo.`,
            steps: TD_STEPS.english,
            skill: 'English mini logic'
          };
        }
        const g = randInt(3, 6), each = randInt(3, 8);
        return {
          text: `Each box has ${each} pencils. There are ${g} boxes. How many pencils are there in all?`,
          answer: String(each * g),
          hint: 'Đề cho biết mỗi hộp có bao nhiêu bút chì và có tất cả bao nhiêu hộp. "In all" nghĩa là hỏi tổng cộng.',
          explain: `Mỗi hộp có ${each} bút chì, có ${g} hộp nên có tất cả ${each} × ${g} = ${each * g} bút chì.`,
          steps: TD_STEPS.english,
          skill: 'English mini logic'
        };
      }
      if(r < 0.5){
        const a = randInt(12, 20), b = randInt(2, 5), c = randInt(2, 5);
        return {
          text: `There are ${a} books on a shelf. Children take ${b} books in the morning and ${c} books in the afternoon. How many books are left on the shelf?`,
          answer: String(a - b - c),
          hint: 'Có hai lần lấy sách ra. Hãy tính tổng số sách đã lấy đi rồi trừ khỏi số sách ban đầu, hoặc trừ dần từng lần.',
          explain: `Buổi sáng và chiều lấy đi tất cả ${b} + ${c} = ${b + c} quyển. Còn lại: ${a} - ${b + c} = ${a - b - c} quyển.`,
          steps: TD_STEPS.english,
          skill: 'English mini logic'
        };
      }
      if(tier === 'hard' || grade >= 4){
        const a = randInt(3, 8), k = randInt(2, 5);
        return {
          text: `Mary has ${a} stickers. Nam has ${k} times as many stickers as Mary. How many stickers do they have altogether?`,
          answer: String(a + a * k),
          hint: '"Times as many as Mary" nghĩa là nhiều gấp mấy lần Mary. Hãy tính số nhãn của Nam trước, rồi cộng với số nhãn của Mary ("altogether" = tổng cộng).',
          explain: `Nam có ${a} × ${k} = ${a * k} nhãn. Cả hai bạn có ${a} + ${a * k} = ${a + a * k} nhãn.`,
          steps: TD_STEPS.english,
          skill: 'English mini logic'
        };
      }
      const g = randInt(3, 6), each = randInt(4, 9);
      return {
        text: `Each bag has ${each} oranges. How many oranges are there in ${g} bags?`,
        answer: String(each * g),
        hint: 'Mỗi túi có cùng một số cam. Hãy dịch đề và chọn phép tính lặp lại số cam theo số túi.',
        explain: `Mỗi túi ${each} quả, ${g} túi có ${each} × ${g} = ${each * g} quả cam.`,
        steps: TD_STEPS.english,
        skill: 'English mini logic'
      };
    }, 'English – toán đố nhỏ');

    return { G: G, META: META };
  }

  // ---------- Tư duy: khởi tạo bộ sinh & sinh đề ----------
  const THINKING = makeThinkingGenerators();
  const THINK_GENS = THINKING.G;
  const THINK_META = THINKING.META;

  function thinkingGroupById(id){
    return THINK_GROUPS.find(g => g.id === id) || null;
  }
  function thinkingLevelLabel(level){
    const t = thinkTier(level);
    return t === 'easy' ? 'Khám phá' : t === 'hard' ? 'Thử thách' : 'Suy luận';
  }
  function thinkingTagsFor(group, grade){
    const g = clamp(parseInt(grade, 10) || 3, 1, 5);
    const keys = Object.keys(THINK_META);
    const tags = keys.filter(tag => {
      const m = THINK_META[tag];
      if(group && group !== 'mix' && m.group !== group) return false;
      return g >= m.min && g <= m.max;
    });
    if(tags.length) return tags;
    // Nhóm đã chọn chưa có dạng bài phù hợp lớp này: dùng tạm mọi nhóm phù hợp lớp
    const fallback = keys.filter(tag => g >= THINK_META[tag].min && g <= THINK_META[tag].max);
    return fallback.length ? fallback : keys;
  }
  function generateThinkingQuestions(){
    const th = state.thinking || {};
    const grade = clamp(parseInt(th.grade, 10) || state.grade || 3, 1, 5);
    const level = th.level || 'mixed';
    const count = clamp(parseInt(th.count, 10) || state.count || 10, 1, 40);
    const group = th.group || 'mix';
    const seen = new Set();
    const questions = [];
    const keyOf = (q) => normalizeText((q.text || '') + ' | ' + (q.answer || '')).slice(0, 200);
    const tryPush = (tag) => {
      const g = THINK_GENS[tag];
      if(!g) return false;
      let q;
      try { q = g({grade: grade, level: level}); } catch(e) { return false; }
      if(!q || !q.text || q.answer === undefined || q.answer === null || q.answer === '') return false;
      const key = keyOf(q);
      if(seen.has(key)) return false;
      seen.add(key);
      q._genKey = tag;
      q._subject = 'tu-duy';
      q._grade = grade;
      q._group = THINK_META[tag].group;
      q._thinking = true;
      q.skill = q.skill || THINK_META[tag].name;
      q.tag = q.skill;
      if(!q.steps || !q.steps.length) q.steps = TD_STEPS.logic;
      if(q.hint === undefined) q.hint = '';
      if(q.explain === undefined) q.explain = '';
      questions.push(q);
      return true;
    };
    const specific = thinkingTagsFor(group, grade);
    const allForGrade = thinkingTagsFor('mix', grade);
    // Luyện tập trung một dạng bài (bấm từ bảng lỗ hổng kiến thức): ưu tiên dạng đó trước
    const focusTag = (th.tag && THINK_GENS[th.tag]) ? th.tag : '';
    if(focusTag){
      let fa = 0;
      while(questions.length < count && fa < Math.max(count * 80, 800)){ fa++; tryPush(focusTag); }
    }
    let attempts = 0;
    const maxAttempts = Math.max(count * 80, 800);
    while(questions.length < count && attempts < maxAttempts){
      attempts++;
      tryPush(pick(specific));
    }
    if(questions.length < count && specific !== allForGrade){
      let guard = 0;
      while(questions.length < count && guard < count * 80){
        guard++;
        tryPush(pick(allForGrade));
      }
    }
    // Trường hợp hiếm: vẫn thiếu thì lặp có kiểm soát để đủ số câu
    let guard2 = 0;
    while(questions.length < count && guard2 < count * 30){
      guard2++;
      tryPush(pick(allForGrade));
      if(guard2 > count * 10){ seen.clear(); }
    }
    const grp = thinkingGroupById(group);
    const gName = grp ? grp.name : 'Tổng hợp nhiều nhóm';
    const focus = `Tư duy lớp ${grade} • ${gName} • Mức ${thinkingLevelLabel(level)} • ${questions.length} câu thử thách`;
    return {questions: questions.slice(0, Math.max(count, 1)), focus: focus};
  }

  // Rút vài câu hỏi tư duy phù hợp để ghép vào cuối đề của môn chính (câu thử thách vận dụng).
  function drawThinkingForPaper(groups, grade, level, n, seen, keyOf){
    const out = [];
    const lv = thinkTier(level) === 'easy' ? 'easy' : thinkTier(level) === 'hard' ? 'hard' : 'mixed';
    const g = clamp(parseInt(grade, 10) || 3, 1, 5);
    const allowed = Object.keys(THINK_META).filter(t => groups.includes(THINK_META[t].group) && g >= THINK_META[t].min && g <= THINK_META[t].max);
    const pool = allowed.length ? allowed : thinkingTagsFor('mix', g);
    let attempts = 0;
    while(out.length < n && attempts < 400){
      attempts++;
      const tag = pick(pool);
      let q;
      try { q = THINK_GENS[tag]({grade: g, level: lv}); } catch(e) { continue; }
      if(!q || !q.text || q.answer === undefined || q.answer === null || q.answer === '') continue;
      const key = keyOf(q);
      if(seen.has(key)) continue;
      seen.add(key);
      q._genKey = tag;
      q._subject = 'tu-duy';
      q._grade = g;
      q._group = THINK_META[tag].group;
      q._thinking = true;
      q._extraThink = true;
      q.skill = q.skill || THINK_META[tag].name;
      q.tag = q.skill;
      if(!q.steps || !q.steps.length) q.steps = TD_STEPS.logic;
      if(q.hint === undefined) q.hint = '';
      if(q.explain === undefined) q.explain = '';
      out.push(q);
    }
    return out;
  }

  // ---------- Generate worksheet ----------
  function generateQuestions(){
    if(state.paperKind === 'thinking') return generateThinkingQuestions();
    const {grade, subject, count} = state;
    const {tags, focus} = getFocusTags();
    const seen = new Set();
    const questions = [];
    let pool = [];
    const added = new Set();
    const addTag = (tag) => {
      if(added.has(tag)) return;
      const g = getGenerator(subject, tag);
      if(!g) return;
      added.add(tag);
      pool.push({tag, g});
    };
    const addWeeks = (weeks) => {
      weeks.forEach(w => {
        if(w < 1 || w > 35) return;
        const e = getWeekEntry(grade, subject, w);
        if(e && e.tags) e.tags.forEach(addTag);
      });
    };
    const keyOf = (q) => normalizeText((q.text || '') + ' | ' + (q.answer || '')).slice(0, 200);
    const tryPush = (item) => {
      let q;
      try { q = item.g({grade, level: state.level}); } catch(e) { return false; }
      if(!q || !q.text) return false;
      const key = keyOf(q);
      if(seen.has(key)) return false;
      seen.add(key);
      q._genKey = item.tag;
      q.tag = q.skill || item.tag;
      q._subject = subject;
      q._grade = grade;
      questions.push(q);
      return true;
    };
    const draw = (limit) => {
      let attempts = 0;
      const maxAttempts = Math.max(limit * 25, 200);
      while(questions.length < count && attempts < maxAttempts && pool.length){
        attempts++;
        tryPush(pick(pool));
      }
    };

    tags.forEach(addTag);
    // Vòng 1: chỉ dùng tag của tuần / chủ đề / đề đang chọn
    draw(count);
    // Vòng 2: mở rộng dần nếu chưa đủ số câu khác nhau
    if(questions.length < count){
      if(state.mode === 'week'){
        addWeeks([state.week - 1, state.week + 1, state.week - 2, state.week + 2, state.week - 3, state.week + 3]);
        draw(count);
      }
      if(questions.length < count){
        // cùng lớp, cùng môn: mọi tag trong năm học
        addWeeks(range(1, 35));
        draw(count);
      }
      if(questions.length < count){
        // mọi generator của môn
        const all = subject === 'toan' ? MATH : subject === 'tieng-viet' ? VI : subject === 'tieng-anh' ? EN : {};
        Object.keys(all).forEach(tag => addTag(tag));
        draw(count);
      }
    }
    // Vòng 3: điền bằng câu luyện tập chung (vẫn ưu tiên không trùng)
    if(questions.length < count){
      const fallbacks = [];
      const gen = genericFor(subject);
      if(gen) fallbacks.push({tag: 'luyen-tap', g: gen});
      const all = subject === 'toan' ? MATH : subject === 'tieng-viet' ? VI : subject === 'tieng-anh' ? EN : {};
      Object.keys(all).forEach(tag => fallbacks.push({tag, g: all[tag]}));
      let guard = 0;
      while(questions.length < count && guard < count * 30 && fallbacks.length){
        guard++;
        tryPush(pick(fallbacks));
      }
      // Bộ câu quá nhỏ: lặp có kiểm soát để đủ số câu
      let idx = 0;
      while(questions.length < count && fallbacks.length){
        const item = fallbacks[idx % fallbacks.length]; idx++;
        let q;
        try { q = item.g({grade, level: state.level}); } catch(e) { break; }
        if(!q || !q.text) break;
        q._genKey = item.tag;
        q.tag = q.skill || item.tag;
        q._subject = subject;
        q._grade = grade;
        questions.push(q);
      }
    }
    // Vòng 4: ghép thêm vài câu thử thách tư duy vận dụng vào cuối đề môn chính.
    // Nhờ vậy mỗi đề Toán / Tiếng Việt / Tiếng Anh đều có phần "vận dụng cao" riêng.
    let extraFocus = '';
    try {
      const extraGroups = subject === 'toan' ? ['toan-tu-duy', 'hinh-hoc', 'quy-luat', 'suy-luan']
        : subject === 'tieng-viet' ? ['ngon-ngu', 'suy-luan', 'quy-luat']
        : subject === 'tieng-anh' ? ['english', 'ngon-ngu', 'suy-luan'] : [];
      if(extraGroups.length && questions.length >= count){
        const extraN = Math.min(count >= 15 ? 3 : 2, Math.max(0, count - 1));
        const extra = drawThinkingForPaper(extraGroups, grade, state.level, extraN, seen, keyOf);
        if(extra.length){
          questions.length = Math.max(1, count - extra.length);
          extra.forEach(q => questions.push(q));
          extraFocus = ' • kèm ' + extra.length + ' câu thử thách tư duy vận dụng ở cuối đề';
        }
      }
    } catch(e) {}
    return {questions, focus: focus + extraFocus};
  }

  // ---------- Grading ----------
  function isManualQuestion(q){
    const a = String(q.answer || '').toLowerCase();
    const t = String(q.text || '').toLowerCase();
    // 1) Đáp án có ghi chú mở (nhiều đáp án đúng, hướng dẫn chấm) => phụ huynh chấm
    const manualHints = ['gợi ý', 'tùy', 'chấp nhận', 'phụ huynh', 'ví dụ', 'vd:', 'có thể chọn', 'đúng mẫu', 'đủ ý', 'nói 2-3 câu', 'nói 2–3 câu', 'nói rõ ràng', 'đặt 1 câu', 'đặt câu', 'đặt một câu', 'viết 2-3 câu', 'viết 2–3 câu', 'viết 3-5 câu', 'viết 3–5 câu', 'viết 4-6 câu', 'viết 4–6 câu', 'viết 5-7 câu', 'viết 5–7 câu', 'viết một đoạn', 'viết đoạn', 'hãy kể', 'hãy nói', 'hãy viết', 'trình bày', 'nêu cảm nghĩ', 'nêu cảm nhận', 'nêu suy nghĩ', 'nêu quan điểm', 'nêu lí do', 'nêu lý do', 'nêu ý kiến', 'cảm nghĩ của em', 'suy nghĩ của em', 'ý kiến của em'];
    if(manualHints.some(h => a.includes(h) || t.includes(h))) return true;
    // 2) Đáp án tự luận dài (đoạn văn, bài văn)
    if((q.answer || '').length > 120) return true;
    // 3) Yêu cầu mở: viết đoạn/bài, kể lại, nói, đặt câu, giải thích, đọc hiểu trả lời bằng câu
    const openPrompt = /(giải thích|vì sao|tại sao|trình bày|đặt (?:1 |một |\d+ )?câu|viết (?:đoạn|bài|\d+\s*[-–]\s*\d+\s*câu|một đoạn|một bài|giấy|bưu thiếp|lá thư|thư|tin nhắn|đơn|thông báo|biên bản|chương trình|lời)|kể (?:lại|về|cho|câu chuyện|một|3 từ|3 danh|3 việc)|nói (?:2|lời|với|về|\d+\s*[-–]\s*\d+\s*câu|rõ|cho)|nêu (?:cảm|cảm nghĩ|cảm nhận|suy nghĩ|quan điểm|đặc điểm|lí do|lý do|ý kiến|định nghĩa)|em hãy|hãy viết|hãy kể|hãy nói|hãy đặt|kể tên|liệt kê|đọc đoạn văn sau|đọc đoạn sau|theo em|viết tiếp|viết thêm|viết câu|viết lời)/i;
    if(openPrompt.test(t)) return true;
    return false;
  }

  function normalizeText(s){
    return String(s||'')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')
      .replace(/[^a-z0-9\s\.,<>=:%-]/g,' ')
      .replace(/\s+/g,' ')
      .trim();
  }

  // Bỏ dấu câu, dấu tiếng Việt để so khớp câu trả lời tự do (không phân biệt hoa/thường)
  function stripForCompare(s){
    return normalizeText(s).replace(/[.,;:!?\/()\-–—"']/g,' ').replace(/\s+/g,' ').trim();
  }

  function tokenise(s){
    return stripForCompare(s).split(' ').filter(Boolean);
  }

  // Giữ dấu tiếng Việt, chỉ bỏ dấu câu (dùng cho câu hỏi dấu thanh, chính tả, bảng chữ cái)
  function stripPunctKeepDiacritics(s){
    return String(s||'').toLowerCase().normalize('NFC')
      .replace(/[.,;:!?\/()\-–—"“”'‘’]/g,' ')
      .replace(/\s+/g,' ').trim();
  }

  function normalizeCaseSensitive(s){
    return String(s||'').normalize('NFC').replace(/\s+/g,' ').trim().replace(/[.!?]+$/,'');
  }

  function gcd(a,b){
    a = Math.abs(a); b = Math.abs(b);
    while(b){ const t = b; b = a % b; a = t; }
    return a;
  }

  // Gộp "1 234" / "30 000" (dấu cách ngăn nghìn kiểu Việt Nam) thành "1234" / "30000"
  function joinSpacedThousands(s){
    return String(s == null ? '' : s).replace(/(\d)\s+(?=\d{3}(?!\d))/g, '$1');
  }

  // Đọc số theo cách viết Việt Nam (dấu chấm ngăn nghìn, dấu phẩy thập phân)
  function parseViNumber(str){
    let s = joinSpacedThousands(str).trim();
    if(!/^[-+]?[\d.,]+$/.test(s)) return null;
    const hasComma = s.indexOf(',') >= 0;
    const hasDot = s.indexOf('.') >= 0;
    if(hasComma && hasDot){
      if(s.lastIndexOf(',') > s.lastIndexOf('.')){
        s = s.replace(/\./g,'').replace(',', '.');
      } else {
        s = s.replace(/,/g,'');
      }
    } else if(hasComma){
      if(/^[-+]?\d{1,3}(,\d{3})+$/.test(s)) s = s.replace(/,/g,'');
      else s = s.replace(',', '.');
    } else if(hasDot){
      if(/^[-+]?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g,'');
    }
    const n = parseFloat(s);
    return Number.isNaN(n) ? null : n;
  }

  function extractPrimaryNumber(s){
    if(s === null || s === undefined) return null;
    const str = joinSpacedThousands(s).trim();
    if(/^[-+]?\d+(?:[.,]\d+)?$/.test(str)) return parseViNumber(str);
    return null;
  }

  function extractNumbers(s){
    const str = joinSpacedThousands(s == null ? '' : s);
    const matches = str.match(/[-+]?\d[\d.,]*\d|[-+]?\d/g) || [];
    const out = [];
    matches.forEach(m => { const n = parseViNumber(m); if(n !== null) out.push(n); });
    return out;
  }

  function wordBoundaryIncludes(longer, shorter){
    if(!longer || !shorter || shorter.length < 2) return false;
    const esc = shorter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp('(^|[^a-z0-9])' + esc + '($|[^a-z0-9])').test(longer);
  }

  function parseFractionAnswer(ans){
    if(!ans || /[;]/.test(ans)) return null;
    const segs = String(ans).split('=').map(s => s.trim()).filter(Boolean);
    if(!segs.length) return null;
    const last = segs[segs.length - 1].replace(/[.)]+$/,'').trim();
    const m = last.match(/^(\d+)\s*\/\s*(\d+)$/);
    if(!m) return null;
    const d = parseInt(m[2], 10);
    if(!d) return null;
    return { n: parseInt(m[1], 10), d: d };
  }

  function parseUserFraction(user){
    let s = String(user || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
    // Chấp nhận chuỗi có nhiều bước tính ("6/8 = 3/4", "2 3/6 = 15/6"): lấy phân số ở bước cuối.
    const segs = s.split('=').map(x => x.trim()).filter(Boolean);
    if(!segs.length) return null;
    s = segs[segs.length - 1].replace(/[.)\]]+$/,'').replace(/\s+/g, ' ').trim();
    const m = s.match(/^(\d+)\s*\/\s*(\d+)$/) || s.match(/^(\d+)\s*phan\s*(\d+)$/);
    if(!m) return null;
    const d = parseInt(m[2], 10);
    if(!d) return null;
    return { n: parseInt(m[1], 10), d: d };
  }

  // Danh sách đáp án dạng "Từ chỉ sự vật: mẹ, con mèo, quyển sách." -> so khớp không kể thứ tự
  function toAnswerSet(s){
    const raw = String(s || '').toLowerCase().replace(/[.!?]+$/,'').trim();
    if(!/[,;]/.test(raw) && !/\s+và\s+/.test(raw)) return null;
    let parts = raw.split(/\s*(?:,|;)\s*|\s+và\s+/).map(x => x.trim()).filter(Boolean);
    if(parts.length < 2) return null;
    const ci = parts[0].lastIndexOf(':');
    if(ci >= 0){
      const rest = parts[0].slice(ci + 1).trim();
      if(rest) parts[0] = rest; else parts.shift();
    }
    parts = parts.map(x => stripForCompare(x)).filter(Boolean);
    return parts.length >= 2 ? parts : null;
  }

  // Các "phần lõi" của đáp án: bỏ nhãn đầu dòng, chú thích trong ngoặc, dấu ngoặc kép, từ nối "và"
  function answerCoreCandidates(ans){
    const raw = String(ans || '').trim();
    const variants = new Set();
    const push = (s) => { const t = stripForCompare(s); if(t) variants.add(t); };
    push(raw);
    if(/\bvà\b/i.test(raw)) push(raw.replace(/\s+và\s+/gi, ' '));
    const label = raw.match(/^[^:\n]{1,40}:\s*([\s\S]+)$/);
    if(label) push(label[1]);
    const bases = [raw];
    if(label) bases.push(label[1]);
    bases.forEach(b => {
      const noParen = b.replace(/\s*\([^)]*\)/g,' ').trim();
      if(noParen && noParen !== b){
        push(noParen);
        if(/\bvà\b/i.test(noParen)) push(noParen.replace(/\s+và\s+/gi, ' '));
      }
      const noQuote = b.replace(/[“”"']/g,'').trim();
      if(noQuote !== b) push(noQuote);
    });
    return Array.from(variants);
  }

  function gradeOne(q, userInput){
    const user = String(userInput||'').trim();
    const ans = String(q.answer||'').trim();
    if(!user) return {status:'empty', auto:false};
    const text = String(q.text || '');
    const skill = String(q.skill || '');
    const genKey = String(q._genKey || '');
    const strict = !!q.strict;
    const mathText = /^(tính|tìm x|đặt tính|viết số|viết các số|viết phân số|viết hỗn số|so sánh|điền dấu [<>=+\-×x:]|xem đồng hồ)/i.test(text.trim());
    const isMathQ = /^(add|sub|mul|div|count|order|compare|decompose|place|large-numbers|missing|word|find-x|expression|measure|time|weekday|money|stats|perimeter|area|roman|even-odd|add-properties|average|divisible|fraction|sum-|diff-|mixed-number|decimal|percent|volume|circle|box-surface|speed|shapes|geometry)/.test(genKey) || mathText;

    // 0) Câu hỏi dấu thanh / chính tả / cách viết / bảng chữ cái: bắt buộc đúng dấu tiếng Việt
    //    (chỉ áp dụng khi đáp án có dấu tiếng Việt; câu tiếng Anh không dấu sẽ đi tiếp luồng trắc nghiệm)
    const VI_DIACRITIC = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
    const diacriticSensitive = /dấu thanh|dấu sắc|dấu huyền|dấu ngã|dấu nặng|dấu hỏi|chính tả|bảng chữ cái|chọn cách viết|cách viết đúng/i.test(text + ' ' + skill);
    if(diacriticSensitive && VI_DIACRITIC.test(ans)){
      const keepAns = stripPunctKeepDiacritics(ans);
      const keepUser = stripPunctKeepDiacritics(user);
      if(keepAns && keepUser && keepAns === keepUser) return {status:'correct', auto:true};
      const setA = keepAns.split(/\s*(?:,|;)\s*/).map(x=>x.trim()).filter(Boolean).sort();
      const setU = keepUser.split(/\s*(?:,|;)\s*/).map(x=>x.trim()).filter(Boolean).sort();
      if(setA.length > 1 && setA.length === setU.length && setA.join('|') === setU.join('|')) return {status:'correct', auto:true};
      return {status:'wrong', auto:true};
    }

    // 0b) Câu hỏi viết hoa: phân biệt chữ hoa/thường và dấu câu cuối câu
    const capSensitive = /viết lại cho đúng|viết hoa/i.test(text + ' ' + skill);
    if(capSensitive){
      const caRaw = String(ans || '').normalize('NFC').replace(/\s+/g, ' ').trim();
      const cuRaw = String(user || '').normalize('NFC').replace(/\s+/g, ' ').trim();
      if(caRaw && cuRaw){
        if(caRaw === cuRaw) return {status:'correct', auto:true};
        const caNoP = caRaw.replace(/[.,;:!?]+$/,'').trim();
        const cuNoP = cuRaw.replace(/[.,;:!?]+$/,'').trim();
        if(caNoP && cuNoP && caNoP.toLowerCase() === cuNoP.toLowerCase()) return {status:'wrong', auto:true};
      }
    }

    // 1) So sánh > < =
    const isCompare = /điền dấu|so sánh|lớn hơn|bé hơn/i.test(text + ' ' + skill);
    const cmpAns = ans.match(/(>|<|=)/);
    const cmpUser = user.match(/(>|<|=)/);
    if(isCompare && cmpAns){
      if(cmpUser) return {status: cmpUser[1] === cmpAns[1] ? 'correct' : 'wrong', auto:true};
      const nuCmp = normalizeText(user);
      if(nuCmp === 'lon hon') return {status: cmpAns[1] === '>' ? 'correct':'wrong', auto:true};
      if(nuCmp === 'be hon' || nuCmp === 'nho hon') return {status: cmpAns[1] === '<' ? 'correct':'wrong', auto:true};
      if(nuCmp === 'bang') return {status: cmpAns[1] === '=' ? 'correct':'wrong', auto:true};
      return {status:'wrong', auto:true};
    }

    // 2) Đáp án là dấu câu
    if(ans.length <= 2 && /^[.,;:?!]+$/.test(ans)){
      const u = user.replace(/\s+/g,' ').trim();
      if(u === ans) return {status:'correct', auto:true};
      const nu = normalizeText(user);
      if(nu){
        if(ans === '?' && /^(cau hoi|dau hoi|cham hoi|dau cham hoi)$/.test(nu)) return {status:'correct', auto:true};
        if(ans === '!' && /^(cham than|dau cham than)$/.test(nu)) return {status:'correct', auto:true};
        if(ans === '.' && /^(cham|dau cham|cham cau|dau cham cau)$/.test(nu)) return {status:'correct', auto:true};
        if(ans === ',' && /^(phay|dau phay)$/.test(nu)) return {status:'correct', auto:true};
        if(ans === ':' && /^(hai cham|dau hai cham)$/.test(nu)) return {status:'correct', auto:true};
        if(ans === ';' && /^(cham phay|dau cham phay)$/.test(nu)) return {status:'correct', auto:true};
      }
      return {status:'wrong', auto:true};
    }

    // 2b) Đáp án phép chia có dư: "123 dư 4"
    const remA = stripForCompare(ans).match(/^(\d+)\s*du\s*(\d+)$/);
    if(remA){
      const remU = stripForCompare(user).match(/^(\d+)\s*du\s*(\d+)$/);
      if(remU) return {status: remU[1] === remA[1] && remU[2] === remA[2] ? 'correct' : 'wrong', auto:true};
      return {status:'wrong', auto:true};
    }

    // 3) Đáp án số thuần (kể cả kèm đơn vị đo)
    const UNIT_WORDS = 'cm²|cm³|cm2|cm3|dm²|dm³|dm2|dm3|m²|m³|m2|m3|mm²|mm³|km/giờ|km/h|kg|km|dm|cm|mm|giờ|phút|giây|đồng|quả|cái|con|bạn|tuổi|quyển|viên|chiếc|bông|ngày|tháng|năm|lít|ml|g|m|l';
    const unitRe = new RegExp('(?:' + UNIT_WORDS + ')(?=$|[\\s).,;])','gi');
    const stripUnits = s => String(s||'').replace(/%/g,'').replace(unitRe,' ').replace(/[()]/g,' ').replace(/[\s.,;]+$/,'').replace(/\s+/g,' ').trim();
    const ansClean = stripUnits(ans);
    const userClean = stripUnits(user);
    const ansNum = parseViNumber(ansClean);
    const userNum = parseViNumber(userClean);
    if(ansNum !== null && userNum !== null){
      return {status: Math.abs(ansNum - userNum) < 0.001 ? 'correct' : 'wrong', auto:true};
    }

    // 4) Đáp án phân số: chấp nhận phân số tương đương; câu "rút gọn" phải tối giản
    const fracAns = parseFractionAnswer(ans);
    if(fracAns){
      const fracUser = parseUserFraction(user);
      if(fracUser){
        const equal = fracUser.n * fracAns.d === fracUser.d * fracAns.n;
        if(equal && /rút gọn/i.test(text) && gcd(fracUser.n, fracUser.d) !== 1) return {status:'wrong', auto:true};
        return {status: equal ? 'correct' : 'wrong', auto:true};
      }
      return {status:'wrong', auto:true};
    }

    // 4b) Câu xem đồng hồ: đáp án "Kim ngắn chỉ số 4, kim dài chỉ số 12." ~ bé ghi "4 giờ" / "4 giờ 00 phút"
    const clockM = ans.match(/kim\s*ngắn[^0-9]*(\d{1,2})[^0-9]*kim\s*dài[^0-9]*(\d{1,2})/i);
    if(clockM){
      const ah = parseInt(clockM[1], 10) % 12;
      const mm = parseInt(clockM[2], 10);
      const am = (mm === 12 || mm === 60) ? 0 : (mm % 60);
      const cu = stripForCompare(user);
      let um = cu.match(/^(\d{1,2})\s*(?:gio|h)(?:\s*(\d{1,2})\s*(?:phut|p))?$/);
      if(um){
        const uh = parseInt(um[1], 10) % 12;
        const umin = um[2] ? parseInt(um[2], 10) % 60 : 0;
        return {status: (uh === ah && umin === am) ? 'correct' : 'wrong', auto:true};
      }
      um = cu.match(/^(\d{1,2})\s*gio\s*ruoi$/);
      if(um){
        const uh = parseInt(um[1], 10) % 12;
        return {status: (uh === ah && am === 30) ? 'correct' : 'wrong', auto:true};
      }
    }

    const userNums = extractNumbers(user);
    const ansNumAll = extractNumbers(ans);
    const isMultiPart = /(^|\n|\s)[ab]\)\s/i.test(ans) || (/s[ốo] (lớn|bé)/i.test(ans) && ansNumAll.length >= 2) || (/;/.test(ans) && ansNumAll.length > 2 && /=/.test(ans));

    // 5a) Bài toán có lời văn: "… Đáp số: X"
    const dpRe = /đáp\s*số\s*:\s*([0-9]+(?:[.,][0-9]+)*)/gi;
    let dpLast = null, dpM;
    while((dpM = dpRe.exec(ans))) dpLast = dpM[1];
    if(dpLast !== null){
      const a = parseViNumber(dpLast);
      const u = userNums.length ? userNums[userNums.length - 1] : null;
      if(a !== null && u !== null) return {status: Math.abs(a - u) < 0.001 ? 'correct' : 'wrong', auto:true};
    }

    // 5b) Đáp án dạng phép tính "… = kết quả" (một kết quả cuối, không phải câu nhiều phần)
    if(!isMultiPart){
      const eqIdx = ans.lastIndexOf('=');
      if(eqIdx >= 0){
        const tail = ans.slice(eqIdx + 1);
        const tailNums = extractNumbers(tail);
        if(tailNums.length === 1){
          const tailNoNum = tail.replace(/[0-9.,]+/,'').replace(/[()]/g,'').replace(/[\s.,;:]+$/,'').trim();
          if(tailNoNum.length <= 14){
            const a = tailNums[0];
            const u = userNums.length ? userNums[userNums.length - 1] : null;
            if(u !== null) return {status: Math.abs(a - u) < 0.001 ? 'correct' : 'wrong', auto:true};
          }
        }
      }
    }

    // 5c) Đáp án toán có đúng một con số (kèm đơn vị/chữ): so với con số cuối trong bài làm
    if(isMathQ && !isMultiPart && ansNumAll.length === 1 && !/=/.test(ans) && !/đáp số/i.test(ans)){
      const a = ansNumAll[0];
      const u = userNums.length ? userNums[userNums.length - 1] : null;
      if(u !== null) return {status: Math.abs(a - u) < 0.001 ? 'correct' : 'wrong', auto:true};
    }

    // 5d) Đáp án toán liệt kê nhiều số (không có phép tính): so khớp dãy số theo thứ tự
    const exprLike = /[=+×*\/]/.test(ans) || /\d\s*:\s*\d/.test(ans);
    if(isMathQ && !isMultiPart && ansNumAll.length > 0 && !exprLike){
      const ok = userNums.length === ansNumAll.length && userNums.every((v, i) => Math.abs(v - ansNumAll[i]) < 0.001);
      if(userNums.length) return {status: ok ? 'correct' : 'wrong', auto:true};
    }

    // 6) Trắc nghiệm A/B/C/D (nhận "B", "B.", "B. nội dung" hoặc nguyên nội dung)
    //    Chỉ nhận đáp án mở đầu bằng chữ IN HOA để không nhầm với câu nhiều phần "a) ... b) ...".
    const mcAns = ans.match(/^([A-D])[.)]\s*(.+)$/);
    if(mcAns){
      const correctLetter = mcAns[1].toLowerCase();
      const correctBody = stripForCompare(mcAns[2]);
      const opts = [];
      text.split(/\r?\n/).forEach(line => {
        const m = line.trim().match(/^([A-Da-d])[.)]\s*(.+)$/);
        if(m) opts.push({ letter: m[1].toLowerCase(), body: stripForCompare(m[2]) });
      });
      const trimmed = user.trim();
      const uLetterOnly = trimmed.match(/^([A-Da-d])(?:[.)])?$/);
      if(uLetterOnly){
        const ul = uLetterOnly[1].toLowerCase();
        if(!opts.length || opts.some(o => o.letter === ul)) return {status: ul === correctLetter ? 'correct' : 'wrong', auto:true};
      }
      const uWithLetter = trimmed.match(/^([A-Da-d])[.)]\s*(.+)$/);
      if(uWithLetter){
        const ul = uWithLetter[1].toLowerCase();
        const ub = stripForCompare(uWithLetter[2]);
        const hit = opts.find(o => o.letter === ul);
        if(hit){
          const bodyMatch = ub && (ub === hit.body || ub.replace(/ /g,'') === hit.body.replace(/ /g,''));
          if(bodyMatch) return {status: ul === correctLetter ? 'correct' : 'wrong', auto:true};
          // Bé ghi chữ cái nhưng nội dung không khớp phương án đó => chọn sai
          return {status:'wrong', auto:true};
        }
        if(ub && correctBody && (ub === correctBody || ub.replace(/ /g,'') === correctBody.replace(/ /g,''))){
          return {status: ul === correctLetter ? 'correct' : 'wrong', auto:true};
        }
      }
      const su0 = stripForCompare(user);
      if(su0 && opts.length >= 2){
        const hit = opts.find(o => o.body && (o.body === su0 || o.body.replace(/ /g,'') === su0.replace(/ /g,'')));
        if(hit) return {status: hit.letter === correctLetter ? 'correct' : 'wrong', auto:true};
      }
      if(su0 && correctBody && (su0 === correctBody || su0.replace(/ /g,'') === correctBody.replace(/ /g,''))) return {status:'correct', auto:true};
      if(strict) return {status:'wrong', auto:true};
    }

    // 6b) Đáp án ngắn 1–2 ký tự (chữ cái còn thiếu, số La Mã 1 ký tự…)
    const uShort = user.replace(/[.!?\s]+$/,'');
    if(ans.length <= 2 && uShort.toLowerCase() === ans.toLowerCase()) return {status:'correct', auto:true};
    if(/^[a-z]{1,2}$/i.test(ans) && uShort.length <= 2 && /^[a-z]+$/i.test(uShort)) return {status:'wrong', auto:true};

    // 7) So khớp văn bản (không phân biệt hoa/thường, dấu tiếng Việt, dấu câu)
    const nu = normalizeText(user), na = normalizeText(ans);
    if(na && nu && (na === nu || na.replace(/\s/g,'') === nu.replace(/\s/g,''))) return {status:'correct', auto:true};
    const sa = stripForCompare(ans), su = stripForCompare(user);
    if(sa && su && (sa === su || sa.replace(/ /g,'') === su.replace(/ /g,''))) return {status:'correct', auto:true};
    // 7a) Câu trả lời có dấu tiếng Việt: gõ thiếu dấu (sai chính tả) => sai
    if(sa && su && sa === su && VI_DIACRITIC.test(ans)){
      const keepA = stripPunctKeepDiacritics(ans), keepU = stripPunctKeepDiacritics(user);
      if(keepA && keepU && keepA !== keepU) return {status:'wrong', auto:true};
    }
    // 7a2) Đáp án dạng dãy có "và"/dấu phẩy: chỉ khác dấu câu nối => đúng (giữ nguyên thứ tự)
    const seqA = tokenise(ans).filter(t => t !== 'va');
    const seqU = tokenise(user).filter(t => t !== 'va');
    if(seqA.length >= 2 && seqA.join(' ') === seqU.join(' ')) return {status:'correct', auto:true};

    // 7b) Đáp án có nhiều cách viết ngăn bởi dấu "/" (VD: như/tựa, bố/cha)
    if(ans.indexOf('/') >= 0 && !/\d/.test(ans)){
      const alts = ans.split('/').map(x => stripForCompare(x)).filter(Boolean);
      if(alts.length >= 2 && alts.length <= 4 && alts.every(x => x.length <= 30) && su){
        return {status: alts.includes(su) ? 'correct' : 'wrong', auto:true};
      }
    }

    // 7c) Bỏ nhãn / chú thích trong ngoặc của đáp án mẫu (VD: "Động từ: đọc.", "Trạng ngữ: … (chỉ thời gian).")
    const cores = answerCoreCandidates(ans);
    if(su && cores.includes(su)) return {status:'correct', auto:true};

    // 7c2) Câu hỏi có trích dẫn nguyên văn ("...") và bé chép lại phần không phải đáp án => sai
    const closedLabel = /^(tìm|gạch|thay danh từ|thay từ|chọn|điền|viết lại|sắp xếp|từ (đồng|trái) nghĩa)/i.test(text.trim());
    const quoted = text.match(/["“]([^"”]+)["”]/);
    if(closedLabel && quoted && su){
      const qSrc = stripForCompare(quoted[1]);
      const suInQuote = !!qSrc && wordBoundaryIncludes(qSrc, su);
      const inAnyCore = cores.some(c => wordBoundaryIncludes(c, su));
      const extendsCore = cores.some(c => c && c.length >= 2 && wordBoundaryIncludes(su, c));
      if(suInQuote && !inAnyCore && !extendsCore) return {status:'wrong', auto:true};
    }

    // 7d) Câu hỏi liệt kê: so khớp danh sách không kể thứ tự
    const listFriendly = /tìm (?:\d+\s+)?(?:các )?(?:từ|danh từ|động từ|tính từ|đại từ|trạng ngữ)|gạch (chân|dưới)|kể (tên )?\d|liệt kê/i.test(text) && !/thứ tự/i.test(text);
    if(listFriendly){
      const la = toAnswerSet(ans), lu = toAnswerSet(user);
      if(la && lu && la.length === lu.length){
        const okList = la.every(x => lu.includes(x));
        return {status: okList ? 'correct' : 'wrong', auto:true};
      }
    }

    // 7e) Câu hỏi sắp xếp thứ tự / sắp xếp thành câu: đủ các phần nhưng sai thứ tự => sai
    const ordering = /thứ tự|sắp xếp/i.test(text);
    if(ordering){
      const ta = tokenise(ans), tu = tokenise(user);
      if(ta.length && ta.length === tu.length && ta.slice().sort().join(' ') === tu.slice().sort().join(' ') && ta.join(' ') !== tu.join(' ')) return {status:'wrong', auto:true};
    }

    // 7f) Trả lời ngắn nằm trong phần lõi đáp án (chấp nhận thiếu nhãn/giải thích), yêu cầu đủ ý
    if(!ordering && !listFriendly && su && sa){
      for(const core of cores){
        const tu = su.split(' ').filter(Boolean), ca = core.split(' ').filter(Boolean);
        if(!tu.length || !ca.length || ca.length < tu.length) continue;
        const ratio = tu.length / ca.length;
        if(wordBoundaryIncludes(core, su) && (ratio >= 0.75 || (ca.length <= 3 && ratio >= 0.5))) return {status:'correct', auto:true};
      }
    }

    // 8) Không đủ chắc chắn
    if(strict || /^en-/.test(genKey)) return {status:'wrong', auto:true};
    return {status:'manual', auto:false};
  }

  function gradeQuestionAt(index, options){
    const q = state.lastQuestions[index];
    if(!q) return null;
    const input = $('ans-'+index);
    const statusEl = $('status-'+index);
    const manualEl = $('manual-'+index);
    const item = input ? input.closest('.question-item') : null;
    const val = input ? input.value : '';
    const isManual = isManualQuestion(q);
    const force = options && options.force;

    let result;
    if(isManual){
      // preserve parent's manual mark if already set
      if(q._result === 'correct' || q._result === 'wrong'){
        result = {status: q._result, auto:false, preserved:true};
      } else {
        result = {status:'manual', auto:false};
      }
    } else {
      result = gradeOne(q, val);
      if(result.status === 'empty' && !force){
        // keep empty state quiet? but for explicit submit we show
      }
      // if cannot confidently auto-grade, treat as manual pending
      if(result.status === 'manual'){
        // keep as manual
      }
    }

    if(input){ input.classList.remove('correct','wrong','manual'); }
    if(item){ item.classList.remove('is-correct','is-wrong','is-manual'); }
    if(statusEl){ statusEl.className='q-status show'; }

    if(result.status === 'correct'){
      if(input) input.classList.add('correct');
      if(item) item.classList.add('is-correct');
      if(statusEl){ statusEl.classList.add('ok'); statusEl.textContent = isManual ? '✅ Phụ huynh xác nhận: Đúng.' : '✅ Đúng rồi! Giỏi lắm.'; }
      if(manualEl) manualEl.classList.toggle('show', isManual);
      if(item) item.classList.remove('reveal-answer');
    } else if(result.status === 'wrong'){
      if(input) input.classList.add('wrong');
      if(item) item.classList.add('is-wrong');
      if(statusEl){ statusEl.classList.add('bad'); statusEl.textContent = isManual ? '❌ Phụ huynh xác nhận: Chưa đúng. Cần ôn lại.' : '❌ Chưa đúng. Hãy thử lại hoặc xem gợi ý bên dưới.'; }
      if(manualEl) manualEl.classList.toggle('show', isManual);
      if(item) item.classList.add('reveal-answer');
      if(options && options.single) toggleHelp(index);
    } else if(result.status === 'empty'){
      if(statusEl){ statusEl.classList.add('pending'); statusEl.textContent = '🟡 Bé chưa nhập đáp án. Hãy điền rồi bấm "Nộp".'; }
      if(manualEl) manualEl.classList.remove('show');
      if(item) item.classList.remove('reveal-answer');
    } else {
      // manual / cannot auto-grade
      if(input) input.classList.add('manual');
      if(item) item.classList.add('is-manual');
      if(statusEl){ statusEl.classList.add('pending'); statusEl.textContent = val.trim() ? '🟡 Đã ghi nhận bài làm. Câu này cần phụ huynh bấm Đúng/Chưa đúng.' : '🟡 Bé chưa làm câu này (phụ huynh có thể chấm hoặc bỏ qua).'; }
      if(manualEl) manualEl.classList.add('show');
      // show answer hint for parent when submitted
      if(val.trim() && item) item.classList.add('reveal-answer');
    }

    q._result = result.status;
    q._user = val;
    recordAnswer(q, result.status);
    return result.status;
  }

  function submitOne(index){
    gradeQuestionAt(index, {force:true, single:true});
    // show running summary (without forcing full "cham diem" tone)
    recomputeFromState(true);
  }

  function gradeWorksheet(){
    const questions = state.lastQuestions || [];
    if(!questions.length) return;
    questions.forEach((q,i) => { gradeQuestionAt(i, {force:true}); });
    recomputeFromState(false);
    recordSession();
  }

  function applyManualMark(index, isCorrect){
    const q = state.lastQuestions[index];
    if(!q) return;
    const input = $('ans-'+index);
    const statusEl = $('status-'+index);
    const item = input ? input.closest('.question-item') : null;
    if(input) input.classList.remove('correct','wrong','manual');
    if(item) item.classList.remove('is-correct','is-wrong','is-manual','reveal-answer');
    if(statusEl) statusEl.className='q-status show';

    if(isCorrect){
      q._result = 'correct';
      if(input) input.classList.add('correct');
      if(item) item.classList.add('is-correct');
      statusEl.classList.add('ok'); statusEl.textContent='✅ Phụ huynh xác nhận: Đúng.';
    } else {
      q._result = 'wrong';
      if(input) input.classList.add('wrong');
      if(item) item.classList.add('is-wrong');
      if(item) item.classList.add('reveal-answer');
      statusEl.classList.add('bad'); statusEl.textContent='❌ Phụ huynh xác nhận: Chưa đúng. Cần ôn lại.';
    }
    recordAnswer(q, q._result);
    // recompute summary
    recomputeFromState(true);
  }

  function recomputeFromState(quiet){
    const questions = state.lastQuestions || [];
    let correct=0, wrong=0, pendingManual=0, pendingEmpty=0;
    const wrongTags = {};
    questions.forEach(q => {
      if(q._result === 'correct') correct++;
      else if(q._result === 'wrong') { wrong++; const tag=q.tag||q.skill||'Kiến thức chung'; wrongTags[tag]=(wrongTags[tag]||0)+1; }
      else if(q._result === 'manual' || isManualQuestion(q)) pendingManual++;
      else pendingEmpty++;
    });
    renderResultPanel(correct, wrong, pendingManual + pendingEmpty, questions.length, wrongTags, quiet, {manualPending: pendingManual, autoEmpty: pendingEmpty});
  }

  function renderResultPanel(correct, wrong, manual, total, wrongTags, quiet, pending){
    const panel = $('resultPanel');
    panel.classList.add('show');
    const graded = correct + wrong;
    const percent = graded > 0 ? Math.round((correct / total) * 100) : 0;
    const manualPending = pending ? pending.manualPending : manual;
    const autoEmpty = pending ? pending.autoEmpty : 0;

    $('scorePercent').textContent = percent + '%';
    $('scoreInline').textContent = String(correct);
    $('statCorrect').textContent = String(correct);
    $('statWrong').textContent = String(wrong);
    $('statManual').textContent = String(manual);
    const manualLabel = $('statManualLabel');
    if(manualLabel) manualLabel.textContent = (manualPending > 0 || autoEmpty === 0) ? '🟡 Cần phụ huynh chấm: ' : '🟡 Chưa làm: ';

    // ring
    const deg = Math.round((percent/100)*360);
    const ring = $('scoreRing');
    const color = percent >= 80 ? '#2bb3a3' : percent >= 50 ? '#f0a23a' : '#ef7a6a';
    ring.style.background = `conic-gradient(${color} ${deg}deg, #e6ece9 ${deg}deg)`;

    // title & line
    let title = 'Kết quả bài làm';
    let line = '';
    if(graded === 0){
      title = 'Đang chấm bài';
      line = 'Bé hãy làm bài và bấm "Nộp" ở từng câu. Với câu tự luận, phụ huynh bấm "Đúng/Chưa đúng" để xác nhận.';
    } else if(wrong === 0 && manual > 0){
      if(manualPending === 0){
        title = 'Đã chấm phần bé làm ⏳';
        line = `Bé làm đúng ${correct}/${graded} câu đã làm, chưa sai câu nào. Còn ${manual} câu bé chưa trả lời – hãy làm nốt rồi bấm "Chấm tất cả" nhé.`;
      } else {
        title = 'Đã chấm phần tự động ⏳';
        line = `Bé làm đúng ${correct}/${graded} câu chấm tự động, chưa sai câu nào. Còn ${manualPending} câu tự luận cần phụ huynh bấm "Đúng/Chưa đúng" để có kết quả đầy đủ.` + (autoEmpty > 0 ? ` Bé cũng chưa làm ${autoEmpty} câu.` : '');
      }
    } else if(percent >= 90){
      title = 'Rất tốt! 🌟';
      line = `Bé làm đúng ${correct}/${total} câu (${percent}%). Bé nắm bài rất chắc, có thể thử mức nâng cao hoặc đổi đề mới để luyện thêm.`;
    } else if(percent >= 70){
      title = 'Làm tốt! 👍';
      line = `Bé làm đúng ${correct}/${total} câu (${percent}%). Bé đã hiểu phần lớn kiến thức, chỉ cần ôn lại một vài chỗ còn sai.`;
    } else if(percent >= 50){
      title = 'Cần cố gắng thêm 💪';
      line = `Bé làm đúng ${correct}/${total} câu (${percent}%). Bé đã có nền tảng nhưng còn một số phần cần ôn kỹ hơn.`;
    } else {
      title = 'Mình ôn lại nhé 🌱';
      line = `Bé làm đúng ${correct}/${total} câu (${percent}%). Đừng lo, hãy cùng bé xem lại phần đáp án/gợi ý và luyện thêm các dạng còn sai.`;
    }
    if(manual > 0 && graded > 0 && !(wrong === 0 && manual > 0)){
      const parts = [];
      if(manualPending > 0) parts.push(`${manualPending} câu tự luận cần phụ huynh xác nhận`);
      if(autoEmpty > 0) parts.push(`${autoEmpty} câu bé chưa làm`);
      if(parts.length) line += ` Còn ${parts.join(' và ')}.`;
      else line += ` Có ${manual} câu cần phụ huynh xác nhận thêm.`;
    }
    $('resultTitle').textContent = title;
    $('resultLine').textContent = line;

    // advice
    const adviceList = $('adviceList');
    adviceList.innerHTML = '';
    const entries = Object.entries(wrongTags).sort((a,b)=>b[1]-a[1]);
    if(entries.length === 0 && wrong === 0){
      $('adviceText').textContent = manualPending > 0
        ? 'Chưa có câu sai nào được ghi nhận. Phụ huynh xác nhận các câu tự luận để có nhận xét chính xác hơn.'
        : autoEmpty > 0
          ? 'Bé chưa làm hết các câu. Hãy hoàn thành những câu còn lại rồi bấm "Chấm tất cả" để có nhận xét đầy đủ.'
          : 'Bé không sai câu nào. Có thể chuyển sang mức "Nâng cao" hoặc tăng số câu để luyện thêm.';
    } else {
      $('adviceText').textContent = 'Dựa trên các câu chưa đúng, bé nên ôn lại các phần sau:';
      entries.forEach(([tag, count]) => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="tag">${escapeHtml(tag)}</span>: sai ${count} câu — nên xem lại lý thuyết và làm thêm 3-5 câu tương tự.`;
        adviceList.appendChild(li);
      });
      // add general suggestion
      const li = document.createElement('li');
      li.innerHTML = `<span class="tag">Cách ôn nhanh</span>: Bấm "Đổi đề khác" để luyện lại cùng chủ đề, hoặc quay lại tuần trước đó nếu bé còn lúng túng.`;
      adviceList.appendChild(li);
    }

    // danh sách câu sai để dò lại và làm lại
    renderReviewList();

    // scroll to result only for full grading action
    if(!quiet) panel.scrollIntoView({behavior:'smooth', block:'nearest'});
  }

  function buildResultText(){
    const {grade, subject, mode, week} = state;
    const subName = SUBJECTS[subject] || subject;
    const modeLabel = mode==='week' ? `Tuần ${week}` : mode==='topic' ? `Chủ đề: ${state.topic}` : mode==='exam-hk1' ? 'Ôn thi Học kỳ 1' : mode==='exam-hk2' ? 'Ôn thi Học kỳ 2' : 'Ôn cuối năm';
    const total = (state.lastQuestions||[]).length;
    const correct = $('statCorrect').textContent;
    const wrong = $('statWrong').textContent;
    const manual = $('statManual').textContent;
    const percent = $('scorePercent').textContent;
    const lines = [];
    lines.push(`📚 KẾT QUẢ BÀI TẬP`);
    lines.push(`Lớp: ${GRADE_NAMES[grade]} | Môn: ${subName} | ${modeLabel}`);
    lines.push(`Kết quả: ${correct}/${total} câu đúng (${percent})`);
    const manualLabelEl = $('statManualLabel');
    const manualLabel = manualLabelEl ? manualLabelEl.textContent.trim().replace(/^[^\p{L}]+/u, '') : 'Cần phụ huynh chấm:';
    lines.push(`Đúng: ${correct} | Sai: ${wrong} | ${manualLabel} ${manual}`);
    const adviceItems = Array.from($('adviceList').querySelectorAll('li')).map(li=>li.textContent.trim()).filter(Boolean);
    if(adviceItems.length){
      lines.push('');
      lines.push('Cần ôn lại:');
      adviceItems.slice(0,5).forEach(it => lines.push('- ' + it));
    }
    lines.push('');
    lines.push('(Gửi từ ứng dụng Bài Tập Tiểu Học)');
    return lines.join('\n');
  }

  async function shareResult(){
    const text = buildResultText();
    const note = $('shareNote');
    if(navigator.share){
      try {
        await navigator.share({title:'Kết quả bài tập', text});
        note.textContent = 'Đã mở cửa sổ chia sẻ. Bạn có thể chọn Zalo để gửi cho phụ huynh.';
        return;
      } catch(e){
        // user cancelled or not supported; fall through to copy
      }
    }
    await copyResult(true);
  }

  async function copyResult(fromShare){
    const text = buildResultText();
    const note = $('shareNote');
    try {
      await navigator.clipboard.writeText(text);
      note.textContent = fromShare
        ? 'Đã sao chép kết quả. Mở Zalo và dán để gửi cho phụ huynh.'
        : 'Đã sao chép kết quả. Bạn có thể dán vào Zalo để gửi cho phụ huynh.';
    } catch(e){
      // fallback
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position='fixed'; ta.style.left='-9999px';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); note.textContent = 'Đã sao chép kết quả. Mở Zalo và dán để gửi cho phụ huynh.'; }
      catch(err){ note.textContent = 'Không tự sao chép được. Bạn có thể chụp màn hình kết quả để gửi Zalo.'; }
      document.body.removeChild(ta);
    }
  }

  // ---------- Lọc câu sai để dò lại và làm lại ----------
  function reviewItems(){
    return (state.lastQuestions || []).map((q, i) => ({q: q, i: i})).filter(x => x.q._result === 'wrong');
  }
  function renderReviewList(){
    const panel = $('reviewPanel');
    if(!panel) return;
    const wrong = reviewItems();
    if(!wrong.length){
      panel.innerHTML = '';
      panel.classList.remove('show');
      return;
    }
    panel.classList.add('show');
    panel.innerHTML = `<div class="review-head">
        <h4>🔁 Câu cần ôn lại <span class="section-count">${wrong.length} câu sai</span></h4>
        <button type="button" class="mini-btn" data-action="retry-all">Làm lại tất cả câu sai</button>
      </div>
      <ol class="review-list">${wrong.map(x => `<li class="review-item">
          <p class="review-q">${escapeHtml(x.q.text)}</p>
          <p class="review-user"><strong>Bé trả lời:</strong> ${escapeHtml(x.q._user || '—')}</p>
          <p class="review-answer"><strong>Đáp án / cách giải:</strong> ${escapeHtml(x.q.answer || '')}</p>
          <button type="button" class="mini-btn" data-action="retry-one" data-index="${x.i}">Làm lại câu này</button>
        </li>`).join('')}</ol>`;
  }
  function retryQuestion(index, silent){
    const q = state.lastQuestions[index];
    if(!q) return;
    q._result = null;
    q._user = '';
    const input = $('ans-' + index);
    const statusEl = $('status-' + index);
    const manualEl = $('manual-' + index);
    const item = input ? input.closest('.question-item') : null;
    if(input){ input.value = ''; input.classList.remove('correct', 'wrong', 'manual'); }
    if(statusEl){ statusEl.className = 'q-status'; statusEl.textContent = ''; }
    if(manualEl) manualEl.classList.remove('show');
    if(item) item.classList.remove('is-correct', 'is-wrong', 'is-manual', 'reveal-answer');
    if(!silent){
      recomputeFromState(true);
      if(input && input.scrollIntoView) input.scrollIntoView({behavior: 'smooth', block: 'center'});
      if(input && input.focus) input.focus();
    }
  }
  function retryWrong(){
    const wrong = reviewItems();
    if(!wrong.length) return;
    wrong.forEach(x => retryQuestion(x.i, true));
    recomputeFromState(true);
    const first = $('ans-' + wrong[0].i);
    if(first && first.scrollIntoView) first.scrollIntoView({behavior: 'smooth', block: 'center'});
    if(first && first.focus) first.focus();
  }

  function resetResultPanel(){
    const panel = $('resultPanel');
    panel.classList.remove('show');
    $('scorePercent').textContent = '0%';
    $('scoreInline').textContent = '____';
    $('statCorrect').textContent = '0';
    $('statWrong').textContent = '0';
    $('statManual').textContent = '0';
    $('resultTitle').textContent = 'Kết quả bài làm';
    $('resultLine').textContent = 'Chưa chấm điểm.';
    $('adviceText').textContent = 'Sau khi chấm điểm, hệ thống sẽ gợi ý nội dung con cần ôn lại.';
    $('adviceList').innerHTML = '';
    const review = $('reviewPanel');
    if(review){ review.innerHTML = ''; review.classList.remove('show'); }
    $('scoreRing').style.background = 'conic-gradient(var(--teal) 0deg, #e6ece9 0deg)';
    const note = $('shareNote'); if(note) note.textContent = 'Trên điện thoại có Zalo, bấm "Chia sẻ..." để gửi nhanh. Nếu không được, bấm "Sao chép kết quả" rồi dán vào Zalo.';
  }

  function resetAnswers(){
    const questions = state.lastQuestions || [];
    questions.forEach((q,i) => {
      const input = $('ans-'+i);
      const statusEl = $('status-'+i);
      const manualEl = $('manual-'+i);
      const item = input ? input.closest('.question-item') : null;
      if(input){ input.value=''; input.classList.remove('correct','wrong','manual'); }
      if(statusEl){ statusEl.className='q-status'; statusEl.textContent=''; }
      if(manualEl) manualEl.classList.remove('show');
      if(item) item.classList.remove('is-correct','is-wrong','is-manual','reveal-answer');
      q._result = null; q._user = '';
    });
    resetResultPanel();
  }

  // ---------- Trợ giúp khi không giải được ----------
  function relatedLessonsFor(subject, tag){
    const out = [];
    if(subject === 'tu-duy'){
      const meta = THINK_META[tag];
      const grp = meta ? thinkingGroupById(meta.group) : null;
      out.push({title: (meta && meta.name) || 'Bài luyện tư duy'});
      if(grp) out.push({title: 'Nhóm kỹ năng: ' + grp.name});
      return out;
    }
    if(subject === 'tieng-anh'){
      const label = VOCAB_LABEL[tag];
      if(label) out.push({title: 'Từ vựng: ' + label});
      const keys = (EN_GUIDES.map || {})[tag] || [];
      keys.slice(0, 3).forEach(k => { const g = EN_GUIDES.guides[k]; if(g) out.push({title: g.title}); });
    } else {
      const lesson = lessonForTag(subject, tag);
      if(lesson) out.push({title: lesson.title});
    }
    return out;
  }
  function hintFor(q){
    if(q.hint) return q.hint;
    const subject = q._subject || state.subject;
    const tag = q._genKey || '';
    if(subject === 'tieng-anh'){
      const keys = (EN_GUIDES.map || {})[tag] || [];
      for(let i=0;i<keys.length;i++){
        const g = EN_GUIDES.guides[keys[i]];
        if(!g) continue;
        if(g.steps && g.steps.length) return g.steps[0];
        if(g.why) return g.why;
      }
      return 'Đọc to câu hỏi, xác định từ khóa rồi nhớ lại mẫu câu đã học.';
    }
    const lesson = lessonForTag(subject, tag);
    if(lesson){
      if(lesson.rules && lesson.rules.length) return lesson.rules[0];
      if(lesson.goal) return lesson.goal;
    }
    return 'Đọc kỹ đề, gạch chân số liệu và câu hỏi. Bé thử làm từng bước ra nháp rồi kiểm tra lại.';
  }
  function solutionStepsFor(q){
    const subject = q._subject || state.subject;
    const text = String(q.text || '');
    const lines = [];
    // Câu tư duy: dùng đúng các bước phương pháp riêng (không chứa số liệu/đáp án).
    if(q._thinking || subject === 'tu-duy'){
      const steps = Array.isArray(q.steps) && q.steps.length ? q.steps.slice() : ['Đọc kỹ đề, gạch chân dữ kiện quan trọng và câu hỏi.', 'Vẽ sơ đồ hoặc tóm tắt đề ra nháp.', 'Thử một hướng suy luận, rồi kiểm tra lại với mọi dữ kiện.'];
      steps.push('Bé tự làm hết các bước rồi bấm "Nộp" để xem kết quả có đúng không nhé.');
      return steps;
    }
    const m = text.match(/(\d[\d\s.,]*)\s*([+\-×x*:])\s*(\d[\d\s.,]*)\s*=?\s*\?/);
    if(m){
      const op = m[2];
      if(op === '+' || op === '-') lines.push(`Đặt tính thẳng cột (hàng đơn vị dưới hàng đơn vị, hàng chục dưới hàng chục…), rồi ${op === '+' ? 'cộng' : 'trừ'} từ phải sang trái; nhớ thêm 1 sang hàng bên trái khi cần.`);
      else if(op === ':') lines.push('Chia từ trái sang phải; mỗi bước gồm chia – nhân – trừ – hạ chữ số tiếp theo.');
      else lines.push('Đặt tính rồi nhân từ phải sang trái; tích riêng thứ hai lùi sang trái một cột rồi cộng các tích riêng.');
      lines.push(`Kiểm tra lại bằng phép ${op === '+' ? 'trừ' : op === '-' ? 'cộng' : op === ':' ? 'nhân' : 'chia'}.`);
    }
    if(/nhiều hơn/i.test(text)) lines.push('Bài toán "nhiều hơn": lấy số của người ít hơn cộng thêm phần chênh lệch.');
    else if(/ít hơn/i.test(text)) lines.push('Bài toán "ít hơn": lấy số của người nhiều hơn trừ đi phần chênh lệch.');
    if(/gấp\s+\d+\s+lần/i.test(text)) lines.push('"Gấp ... lần" nghĩa là lấy số đã biết nhân với số lần.');
    if(/giảm\s+đi\s+\d+\s+lần/i.test(text)) lines.push('"Giảm đi ... lần" nghĩa là lấy số đã biết chia cho số lần.');
    if(subject === 'tieng-anh'){
      const keys = (EN_GUIDES.map || {})[q._genKey] || [];
      const guide = keys.length ? EN_GUIDES.guides[keys[0]] : null;
      if(guide && guide.steps) lines.push(...guide.steps.slice(0, 2));
    } else {
      const lesson = lessonForTag(subject, q._genKey || '');
      if(lesson && lesson.rules){
        lines.push(...lesson.rules.slice(0, 2));
      }
    }
    if(!lines.length) lines.push('Đọc đề 2 lần, gạch chân số liệu và câu hỏi, rồi làm từng bước ra nháp.');
    lines.push('Bé tự làm hết các bước rồi bấm "Nộp" để xem kết quả có đúng không nhé.');
    return lines;
  }
  function helpHtmlFor(q){
    const subject = q._subject || state.subject;
    const grade = q._grade || state.grade;
    const tag = q._genKey || '';
    const isThink = q._thinking || subject === 'tu-duy';
    const week = isThink ? 0 : findWeekForTag(grade, subject, tag);
    const weekInfo = week ? getWeekEntry(grade, subject, week) : null;
    const lessons = relatedLessonsFor(subject, tag);
    return `<div class="help-item help-hint">
        <strong>💡 Hướng dẫn</strong>
        <p>${escapeHtml(hintFor(q))}</p>
      </div>
      <div class="help-item help-solution">
        <strong>🧭 Cách giải</strong>
        <ol>${solutionStepsFor(q).map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
      </div>
      <div class="help-item help-lesson">
        <strong>📖 Bài học liên quan</strong>
        ${lessons.length ? `<ul>${lessons.map(l => `<li>${escapeHtml(l.title)}</li>`).join('')}</ul>` : '<p>Dạng bài luyện tập tổng hợp.</p>'}
        ${weekInfo ? `<p>Kiến thức này có ở <strong>Tuần ${week}</strong>: ${escapeHtml(weekInfo.topic)}.</p>` : ''}
        ${isThink ? '<p>Đây là bài luyện tư duy: xem mẹo suy luận chung ở tab <b>Tư duy</b>.</p>' : ''}
        <button type="button" class="mini-btn" data-action="open-lesson" data-index="${q._idx || 0}">${isThink ? '🧠 Xem mẹo tư duy' : '📖 Mở bài học'}</button>
      </div>`;
  }
  function toggleHelp(index){
    const body = $('helpBody-' + index);
    const btn = $('helpToggle-' + index);
    if(!body) return;
    const hidden = body.classList.toggle('hidden');
    if(btn) btn.setAttribute('aria-expanded', String(!hidden));
    if(!hidden && !String(body.innerHTML || '').trim()){
      const q = state.lastQuestions[index];
      if(q) body.innerHTML = helpHtmlFor(q);
    }
  }

  // ---------- Render ----------
  function renderWorksheet(){
    const {grade, subject, mode, week} = state;
    const {questions, focus} = generateQuestions();
    state.lastQuestions = questions;
    state.lastFocus = focus;

    const isThink = state.paperKind === 'thinking';
    const thinkGrade = clamp(parseInt((state.thinking && state.thinking.grade), 10) || grade, 1, 5);
    const headGrade = isThink ? thinkGrade : grade;
    const modeLabel = isThink
      ? thinkingLevelLabel(state.thinking && state.thinking.level)
      : mode==='week' ? `Tuần ${week}` : mode==='topic' ? `Chủ đề: ${state.topic}` : mode==='exam-hk1' ? 'Ôn thi Học kỳ 1' : mode==='exam-hk2' ? 'Ôn thi Học kỳ 2' : 'Ôn cuối năm';
    const subName = isThink ? 'Tư duy' : (SUBJECTS[subject] || subject);
    $('paperSub').textContent = `${GRADE_NAMES[headGrade]} • ${subName} • ${modeLabel}`;
    $('focusText').textContent = focus;
    $('worksheetMeta').textContent = `${GRADE_NAMES[headGrade]} • ${subName} • ${modeLabel} • ${questions.length} câu`;
    const wsTitle = $('worksheet-title');
    if(wsTitle) wsTitle.textContent = isThink ? 'Đề thử thách tư duy của bé' : 'Đề bài của bé';
    $('totalScore').textContent = String(questions.length);
    $('scoreInline').textContent = '____';

    const list = $('questionList');
    list.innerHTML = '';
    questions.forEach((q, i) => {
      const li = document.createElement('li');
      li.className = 'question-item' + (q._subject === 'tu-duy' ? ' is-thinking' : '');
      li.dataset.index = String(i);
      const manual = isManualQuestion(q);
      q._idx = i;
      const tagLabel = q._subject === 'tu-duy' ? '🧠 ' + (q.tag || 'Tư duy') : (q.tag || '');
      li.innerHTML = `
        <p class="q-text">${escapeHtml(q.text)}</p>
        <span class="q-tag">${escapeHtml(tagLabel)}</span>
        <div class="answer-row">
          <label class="answer-label" for="ans-${i}">Trả lời:</label>
          <input class="answer-input" id="ans-${i}" type="text" placeholder="${manual ? 'Nhập câu trả lời...' : 'Nhập đáp án...'}" autocomplete="off" />
          <button type="button" class="btn-submit-q" data-action="submit-one" data-index="${i}">Nộp</button>
        </div>
        <div class="q-status" id="status-${i}"></div>
        <div class="manual-mark" id="manual-${i}">
          <span>Phụ huynh chấm:</span>
          <button type="button" class="mark-correct" data-action="correct" data-index="${i}">Đúng</button>
          <button type="button" class="mark-wrong" data-action="wrong" data-index="${i}">Chưa đúng</button>
        </div>
        <div class="q-answer"><span class="ans-label">${q.explain ? 'Đáp án / lời giải:' : 'Đáp án / gợi ý:'}</span> ${escapeHtml(q.answer || '—')}${q.explain ? `<div class="q-explain">${escapeHtml(q.explain)}</div>` : ''}</div>
        <div class="q-help">
          <button type="button" class="q-help-toggle" id="helpToggle-${i}" data-action="help" data-index="${i}" aria-expanded="false" aria-controls="helpBody-${i}">🆘 Không giải được? Xem hướng dẫn</button>
          <div class="q-help-body hidden" id="helpBody-${i}"></div>
        </div>
      `;
      list.appendChild(li);
    });
    applyAnswerVisibility();
    resetResultPanel();
  }

  function applyAnswerVisibility(){
    const show = $('showAnswers').checked;
    $('paper').classList.toggle('show-answers', show);
  }

  // ---------- UI wiring ----------
  function syncWeekUI(){
    const w = clamp(parseInt($('weekRange').value || '1',10),1,35);
    state.week = w;
    $('weekRange').value = String(w);
    $('weekInput').value = String(w);
    const pct = ((w-1)/(35-1))*100;
    $('weekRange').style.setProperty('--pct', pct + '%');
    $('weekHint').textContent = `Tuần ${w} / 35`;
    updatePreview();
  }

  function updatePreview(){
    const {grade, subject, mode, week} = state;
    let text = '';
    if(mode === 'topic'){
      text = state.topic ? `Chủ đề: ${state.topic}. Hệ thống sẽ tạo bài tập xoay quanh chủ đề này.` : 'Hãy chọn một chủ đề.';
    } else if(mode === 'week'){
      const e = getWeekEntry(grade, subject, week);
      text = e ? `${e.topic}. ${e.summary}` : 'Chưa có dữ liệu cho tuần này.';
    } else {
      const {focus} = getFocusTags();
      text = focus;
    }
    $('previewText').textContent = text;
    renderVocabPanel();
    renderLesson();
    if(currentView === 'progress') renderProgress();
  }

  function refreshTopicOptions(){
    const topics = getTopics(state.grade, state.subject);
    const sel = $('topicSelect');
    const prev = state.topic;
    sel.innerHTML = '';
    topics.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t; opt.textContent = t;
      sel.appendChild(opt);
    });
    if(topics.includes(prev)) sel.value = prev;
    else if(topics.length) sel.value = topics[0];
    state.topic = sel.value || '';
  }

  function syncModeUI(){
    const mode = state.mode;
    $('weekField').style.display = (mode === 'week') ? '' : 'none';
    $('topicField').style.display = (mode === 'topic') ? '' : 'none';
    updatePreview();
  }

  function readControls(){
    state.grade = parseInt($('gradeSelect').value,10);
    state.subject = $('subjectSelect').value;
    state.mode = $('modeSelect').value;
    state.week = clamp(parseInt($('weekInput').value||$('weekRange').value||'1',10),1,35);
    state.topic = $('topicSelect').value || '';
    state.count = parseInt($('countSelect').value,10);
    state.level = $('levelSelect').value;
  }

  function regenerate(){
    state.paperKind = 'subject';
    if(state.thinking) state.thinking.tag = '';
    readControls();
    renderWorksheet();
    renderVocabPanel();
    renderLesson();
    switchView('exercise');
    // scroll to worksheet on small screens
    if(window.innerWidth < 900){
      const t = $('worksheet-title');
      if(t) t.scrollIntoView({behavior:'smooth', block:'start'});
    }
  }

  function bind(){
    $('gradeSelect').addEventListener('change', () => { readControls(); refreshTopicOptions(); updatePreview(); });
    $('subjectSelect').addEventListener('change', () => { readControls(); refreshTopicOptions(); updatePreview(); });
    $('modeSelect').addEventListener('change', () => { readControls(); syncModeUI(); updatePreview(); });
    $('weekRange').addEventListener('input', syncWeekUI);
    $('weekInput').addEventListener('input', () => { $('weekRange').value = $('weekInput').value; syncWeekUI(); });
    $('topicSelect').addEventListener('change', () => { state.topic = $('topicSelect').value; updatePreview(); });
    $('countSelect').addEventListener('change', () => { state.count = parseInt($('countSelect').value,10); });
    $('levelSelect').addEventListener('change', () => { state.level = $('levelSelect').value; });

    $('generateBtn').addEventListener('click', regenerate);
    $('shuffleBtn').addEventListener('click', regenerate);
    $('printBtn').addEventListener('click', () => {
      // Luôn in phiếu bài tập: chuyển sang chế độ Bài tập trước khi in
      switchView('exercise');
      if($('showAnswers').checked) document.body.classList.add('print-answers');
      else document.body.classList.remove('print-answers');
      window.print();
    });
    $('showAnswers').addEventListener('change', applyAnswerVisibility);
    $('gradeBtn').addEventListener('click', gradeWorksheet);
    $('resetAnswersBtn').addEventListener('click', resetAnswers);
    const resultPanelEl = $('resultPanel');
    if(resultPanelEl) resultPanelEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if(!btn) return;
      const act = btn.getAttribute('data-action');
      if(act === 'retry-all') retryWrong();
      else if(act === 'retry-one') retryQuestion(parseInt(btn.getAttribute('data-index'), 10));
    });
    const shareBtn = $('shareResultBtn'); if(shareBtn) shareBtn.addEventListener('click', shareResult);
    const copyBtn = $('copyResultBtn'); if(copyBtn) copyBtn.addEventListener('click', () => copyResult(false));

    // view tabs
    const tabLesson = $('tabLesson');
    const tabExercise = $('tabExercise');
    if(tabLesson) tabLesson.addEventListener('click', () => switchView('lesson'));
    if(tabExercise) tabExercise.addEventListener('click', () => switchView('exercise'));
    const tabProgress = $('tabProgress');
    if(tabProgress) tabProgress.addEventListener('click', () => switchView('progress'));
    const tabThinking = $('tabThinking');
    if(tabThinking) tabThinking.addEventListener('click', () => switchView('thinking'));
    const startPracticeBtn = $('startPracticeBtn');
    if(startPracticeBtn) startPracticeBtn.addEventListener('click', regenerate);

    // tư duy: chọn nhóm, tạo đề tư duy
    const thinkingGroupsEl = $('thinkingGroups');
    if(thinkingGroupsEl) thinkingGroupsEl.addEventListener('click', (e) => {
      const card = e.target.closest('[data-tg]');
      if(!card) return;
      state.thinking.group = card.getAttribute('data-tg') || 'mix';
      const sel = $('thinkingGroup'); if(sel) sel.value = state.thinking.group;
      renderThinkingView();
    });
    const startThinkingBtn = $('startThinkingBtn');
    if(startThinkingBtn) startThinkingBtn.addEventListener('click', () => startThinking());
    const thinkingMixBtn = $('thinkingMixBtn');
    if(thinkingMixBtn) thinkingMixBtn.addEventListener('click', () => { state.thinking.group = 'mix'; startThinking({group: 'mix'}); });
    ['thinkingGrade', 'thinkingGroup', 'thinkingLevel', 'thinkingCount'].forEach(id => {
      const el = $(id);
      if(el) el.addEventListener('change', () => {
        state.thinking.touched = true;
        syncThinkingStateFromControls();
        if(id === 'thinkingGrade' || id === 'thinkingGroup') renderThinkingView();
      });
    });

    // hồ sơ học tập
    const accountBtn = $('accountBtn');
    if(accountBtn) accountBtn.addEventListener('click', () => openAccountModal());
    const accountClose = $('accountClose');
    if(accountClose) accountClose.addEventListener('click', closeAccountModal);
    const accountModal = $('accountModal');
    if(accountModal) accountModal.addEventListener('click', (e) => { if(e.target === accountModal) closeAccountModal(); });
    const accountBody = $('accountBody');
    if(accountBody) accountBody.addEventListener('click', (e) => {
      const avatarBtn = e.target.closest('[data-avatar]');
      if(avatarBtn){
        authAvatar = avatarBtn.getAttribute('data-avatar') || '🦉';
        accountBody.querySelectorAll('.avatar-option').forEach(b => b.classList.toggle('active', b.getAttribute('data-avatar') === authAvatar));
        return;
      }
      const btn = e.target.closest('[data-auth]');
      if(btn) handleAuthAction(btn.getAttribute('data-auth'), btn);
    });
    if(accountBody) accountBody.addEventListener('keydown', (e) => {
      if(e.key !== 'Enter') return;
      const id = e.target && e.target.id ? e.target.id : '';
      if(id === 'loginUser' || id === 'loginPass'){ e.preventDefault(); handleAuthAction('do-login', null); }
      else if(id.indexOf('reset') === 0){ e.preventDefault(); handleAuthAction('do-reset', null); }
      else if(id.indexOf('reg') === 0){ e.preventDefault(); handleAuthAction('do-register', null); }
    });
    const progressContent = $('progressContent');
    if(progressContent) progressContent.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pa]');
      if(btn) handleProgressAction(btn.getAttribute('data-pa'), btn);
    });

    // thú cưng học tập
    const petFace = $('petFace');
    if(petFace) petFace.addEventListener('click', () => { openPetPanel(); reactPet('love'); });
    const petClose = $('petClose');
    if(petClose) petClose.addEventListener('click', closePetPanel);
    const petModal = $('petModal');
    if(petModal) petModal.addEventListener('click', (e) => { if(e.target === petModal) closePetPanel(); });
    const petBody = $('petBody');
    if(petBody) petBody.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-pet]');
      if(opt){ choosePet(opt.getAttribute('data-pet')); return; }
      const feed = e.target.closest('#feedPetBtn');
      if(feed){ feedPet(); return; }
      if(e.target.closest('#petBig')){ reactPet(); return; }
    });
    if(petBody){
      const onPetMove = (e) => {
        if(e.target && e.target.closest && e.target.closest('#petBig')) tiltPetTo(e);
        else resetPetTilt();
      };
      petBody.addEventListener('pointermove', onPetMove);
      petBody.addEventListener('pointerdown', onPetMove);
      petBody.addEventListener('pointerleave', resetPetTilt);
      petBody.addEventListener('pointercancel', resetPetTilt);
    }

    // vocab
    const speakAllBtn = $('speakAllBtn'); if(speakAllBtn) speakAllBtn.addEventListener('click', speakAllWords);
    const showVocabMeaning = $('showVocabMeaning');
    if(showVocabMeaning) showVocabMeaning.addEventListener('change', renderVocabPanel);
    const vocabGrid = $('vocabGrid');
    if(vocabGrid) vocabGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-speak]');
      if(!btn) return;
      e.preventDefault();
      e.stopPropagation();
      speakWord(btn.getAttribute('data-speak'), btn);
    });

    // bài học: nghe phát âm, ghép câu, luyện dạng kiến thức
    const lessonContentEl = $('lessonContent');
    if(lessonContentEl) lessonContentEl.addEventListener('click', (e) => {
      const thinkJump = e.target.closest('[data-open-thinking]');
      if(thinkJump){
        startThinking({ group: thinkJump.getAttribute('data-open-thinking') || 'mix', grade: state.grade });
        return;
      }
      const speak = e.target.closest('[data-speak]');
      if(speak){ speakWord(speak.getAttribute('data-speak'), speak); return; }
      const practice = e.target.closest('[data-practice-tag]');
      if(practice){
        quickPractice(practice.getAttribute('data-practice-subject') || state.subject,
          Number(practice.getAttribute('data-practice-grade')) || state.grade,
          practice.getAttribute('data-practice-tag'));
        return;
      }
      const wordBtn = e.target.closest('.builder-word');
      if(wordBtn){
        const builder = wordBtn.closest('.builder');
        if(!builder) return;
        const pool = builder.querySelector('.builder-pool');
        const answer = builder.querySelector('.builder-answer');
        if(!pool || !answer) return;
        if(answer.contains(wordBtn)) pool.appendChild(wordBtn); else answer.appendChild(wordBtn);
        const fb = builder.querySelector('.builder-feedback');
        if(fb){ fb.textContent = ''; fb.className = 'builder-feedback'; }
        builder.classList.remove('is-done');
        return;
      }
      const act = e.target.closest('[data-action="builder-check"], [data-action="builder-reset"], [data-action="builder-speak"]');
      if(act){
        const builder = act.closest('.builder');
        if(!builder) return;
        const fb = builder.querySelector('.builder-feedback');
        const got = Array.from(builder.querySelectorAll('.builder-answer .builder-word')).map(b => b.getAttribute('data-bword')).join(' ');
        const action = act.getAttribute('data-action');
        if(action === 'builder-speak'){
          if(got) speakWord(got, act);
          else if(fb){ fb.textContent = 'Bé ghép được câu rồi hãy nghe nhé!'; fb.className = 'builder-feedback warn'; }
          return;
        }
        if(action === 'builder-check'){
          const target = builder.getAttribute('data-sentence') || '';
          const norm = s => String(s).toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
          if(!got){ if(fb){ fb.textContent = 'Bé hãy bấm các từ để ghép câu trước nhé!'; fb.className = 'builder-feedback warn'; } return; }
          const ok = norm(got) === norm(target);
          if(fb){ fb.textContent = ok ? '✅ Chính xác! Bé đọc to câu này 3 lần nhé.' : '❌ Chưa đúng thứ tự. Bé đọc lại nghĩa rồi sắp xếp lại nhé.'; fb.className = 'builder-feedback ' + (ok ? 'ok' : 'bad'); }
          builder.classList.toggle('is-done', ok);
          if(ok) speakWord(target);
        } else {
          const pool = builder.querySelector('.builder-pool');
          const answer = builder.querySelector('.builder-answer');
          if(pool && answer){ Array.from(answer.querySelectorAll('.builder-word')).forEach(w => pool.appendChild(w)); }
          if(fb){ fb.textContent = ''; fb.className = 'builder-feedback'; }
          builder.classList.remove('is-done');
        }
      }
    });
    const sentenceContentEl = $('sentenceContent');
    if(sentenceContentEl) sentenceContentEl.addEventListener('click', (e) => {
      const speak = e.target.closest('[data-speak]');
      if(speak) speakWord(speak.getAttribute('data-speak'), speak);
    });

    // manual mark / per-question submit delegation
    $('questionList').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if(!btn) return;
      const idx = parseInt(btn.dataset.index, 10);
      if(Number.isNaN(idx)) return;
      const action = btn.dataset.action;
      if(action === 'correct') applyManualMark(idx, true);
      else if(action === 'wrong') applyManualMark(idx, false);
      else if(action === 'submit-one') submitOne(idx);
      else if(action === 'help') toggleHelp(idx);
      else if(action === 'open-lesson'){
        const q = state.lastQuestions[idx];
        if(q && q._subject === 'tu-duy') openThinkingGuide(q._group || 'mix');
        else openLessonFor(q && q._subject ? q._subject : state.subject, q && q._grade ? q._grade : state.grade, q ? q._genKey : '');
      }
    });

    // Enter in answer input submits that question
    $('questionList').addEventListener('keydown', (e) => {
      if(e.key !== 'Enter') return;
      const input = e.target.closest('.answer-input');
      if(!input) return;
      e.preventDefault();
      const m = input.id.match(/^ans-(\d+)$/);
      if(m) submitOne(parseInt(m[1], 10));
    });

    // keyboard: Enter on controls generates
    document.querySelector('.controls').addEventListener('keydown', (e) => {
      if(e.key === 'Enter' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'SELECT') {
        e.preventDefault(); regenerate();
      }
    });
  }

  // ---------- Lesson & Sentence Guide ----------
  const MATH_LESSONS = (typeof MATH_LESSON_DATA !== 'undefined') ? MATH_LESSON_DATA : { lessons: {}, map: {} };
  const VI_LESSONS = (typeof VI_LESSON_DATA !== 'undefined') ? VI_LESSON_DATA : { lessons: {}, map: {} };
  const EN_GUIDES = (typeof EN_GUIDE_DATA !== 'undefined') ? EN_GUIDE_DATA : { guides: {}, map: {} };

  const SUBJECT_STUDY = {
    toan: [
      'Đọc đề 2 lần, gạch chân số liệu và câu hỏi.',
      'Viết phép tính ra nháp rồi tính từng bước, không tính nhẩm vội.',
      'Thử lại bằng cách tính ngược hoặc ước lượng kết quả.',
      'Ghi đáp số kèm đơn vị (cm, kg, cái, con...).'
    ],
    'tieng-viet': [
      'Đọc to bài đọc hoặc đề bài một lần để nắm nội dung.',
      'Gạch chân từ khóa trong câu hỏi (ai, gì, ở đâu, vì sao...).',
      'Trả lời thành câu ngắn, đủ ý, viết hoa đầu câu.',
      'Đọc lại bài viết để sốt chính tả và dấu câu.'
    ],
    'tieng-anh': [
      'Nghe phát âm mẫu, nhắc lại to 3 lần.',
      'Che nghĩa tiếng Việt, thử đoán nghĩa của từ.',
      'Đặt 1 câu ngắn với từ hoặc mẫu câu vừa học.',
      'Tự kiểm tra bằng cách viết lại 5 từ mà không nhìn.'
    ]
  };

  // Khung chương trình GDPT 2026 (Chương trình GDPT 2018 sửa đổi, bổ sung theo
  // Thông tư 101/2026/TT-BGDĐT) – số tiết/năm học của cấp tiểu học (lớp chọn Tiếng Anh).
  const PROGRAM_2026 = {
    periods: {
      toan: { 1: 105, 2: 175, 3: 175, 4: 175, 5: 175 },
      'tieng-viet': { 1: 420, 2: 350, 3: 245, 4: 245, 5: 245 },
      'tieng-anh': { 1: 70, 2: 70, 3: 140, 4: 140, 5: 140 }
    },
    role: {
      toan: 'Môn học bắt buộc ở tất cả các lớp 1–5; hình thành năng lực tư duy, tính toán, giải quyết vấn đề.',
      'tieng-viet': 'Môn học bắt buộc ở tất cả các lớp 1–5; phát triển năng lực đọc, viết, nói và nghe.',
      'tieng-anh': 'Ngoại ngữ 1 (Tiếng Anh) là môn học bắt buộc từ lớp 1 đến lớp 5; phát triển đủ 4 kĩ năng nghe – nói – đọc – viết.'
    }
  };

  function programBlock(subject, grade){
    const table = PROGRAM_2026.periods[subject];
    if(!table) return '';
    const cur = Number(grade) || 1;
    const subName = SUBJECTS[subject] || subject;
    const periods = table[cur] || 0;
    const perWeek = periods ? (Math.round((periods / 35) * 10) / 10) : 0;
    const cells = [1, 2, 3, 4, 5].map(g =>
      `<td${g === cur ? ' class="current"' : ''}>${table[g]} tiết</td>`).join('');
    const body = `
      <p class="lesson-program-summary"><strong>${escapeHtml(subName)} – ${GRADE_NAMES[cur]}:</strong> ${escapeHtml(PROGRAM_2026.role[subject] || '')} Năm học 2026–2027, môn học có <strong>${periods} tiết/năm</strong> (trung bình <strong>${perWeek} tiết/tuần</strong>).</p>
      <div class="program-table-wrap">
        <table class="program-table" aria-label="Số tiết môn ${escapeHtml(subName)} theo từng lớp">
          <thead><tr><th>${escapeHtml(subName)}</th><th>Lớp 1</th><th>Lớp 2</th><th>Lớp 3</th><th>Lớp 4</th><th>Lớp 5</th></tr></thead>
          <tbody><tr><th scope="row">${escapeHtml(subName)}</th>${cells}</tr></tbody>
        </table>
      </div>
      <ul class="program-points">
        <li><strong>Ngoại ngữ 1:</strong> Tiếng Anh là môn học bắt buộc từ lớp 1 đến lớp 5 (lớp 1–2: 70 tiết/năm; lớp 3–5: 140 tiết/năm). Các ngoại ngữ khác (ngoài Tiếng Anh) được học từ lớp 3.</li>
        <li><strong>Thời lượng cấp tiểu học:</strong> dạy học 2 buổi/ngày, không quá 7 tiết/ngày, mỗi tiết 35 phút; Tiếng Việt, Toán, Đạo đức, Tự nhiên và Xã hội (lớp 1–3), Lịch sử và Địa lí, Khoa học (lớp 4–5), Tin học và Công nghệ (lớp 3–5), Giáo dục thể chất, Nghệ thuật, Hoạt động trải nghiệm là các môn/hoạt động bắt buộc.</li>
        <li><strong>Bài học và bài tập trong ứng dụng:</strong> bám sát mạch kiến thức GDPT 2026 của 3 môn Toán, Tiếng Việt, Tiếng Anh; mỗi tuần học đều có nội dung bài học và câu hỏi luyện tập tương ứng.</li>
      </ul>
      <p class="program-source">Căn cứ: Chương trình GDPT 2018 được sửa đổi, bổ sung theo Thông tư 101/2026/TT-BGDĐT (ban hành ngày 30/11/2026).</p>`;
    return lessonBlock(`📘 Chương trình GDPT 2026 – ${escapeHtml(GRADE_NAMES[cur])}`, body, 'lesson-program');
  }

  function lessonPackFor(subject){
    if (subject === 'toan') return MATH_LESSONS;
    if (subject === 'tieng-viet') return VI_LESSONS;
    return null;
  }

  function lessonForTag(subject, tag){
    const pack = lessonPackFor(subject);
    if (!pack) return null;
    const key = pack.map[tag];
    const lesson = key ? pack.lessons[key] : null;
    return lesson ? Object.assign({ key: key }, lesson) : null;
  }

  function collectLessons(subject, tags){
    const found = new Map();
    (tags || []).forEach(tag => {
      const lesson = lessonForTag(subject, tag);
      if (!lesson) return;
      if (!found.has(lesson.key)) found.set(lesson.key, { lesson: lesson, count: 0, tag: tag });
      found.get(lesson.key).count++;
    });
    return Array.from(found.values())
      .sort((a, b) => b.count - a.count)
      .map(item => Object.assign({}, item.lesson, { tag: item.tag }));
  }

  function lessonBlock(title, body, className){
    return `<article class="lesson-block ${className || ''}">
      <h3>${title}</h3>
      ${body}
    </article>`;
  }

  function exampleHtml(example){
    if (!example) return '<p class="muted">Chưa có ví dụ cho phần này.</p>';
    const steps = (example.steps || []).map(step => `<li>${escapeHtml(step)}</li>`).join('');
    return `<div class="example-question">${escapeHtml(example.q)}</div>
      ${steps ? `<ol class="example-steps">${steps}</ol>` : ''}
      <div class="example-answer"><strong>Đáp án:</strong> ${escapeHtml(example.answer)}</div>`;
  }

  function studyBlock(subject){
    const steps = SUBJECT_STUDY[subject] || [];
    if (!steps.length) return '';
    return lessonBlock('Cách học 15 phút mỗi ngày',
      `<ol class="study-steps">${steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>`,
      'lesson-study');
  }

  // Thử thách tư duy mở (không chấm tự động) đặt trong mỗi bài học môn chính.
  const THINK_CHALLENGES = {
    toan: {
      low: [
        'Tự nghĩ ra một dãy số có quy luật (ví dụ mỗi lần thêm 3) rồi đố người thân đoán số tiếp theo. Giải thích vì sao quy luật của em đúng với mọi số trong dãy.',
        'Tìm một cách khác để tính 8 + 7 mà không nhớ sẵn kết quả (gợi ý: làm tròn lên 10 rồi bớt đi). Nói to từng bước suy nghĩ của em.',
        'Vẽ 3 hình vuông bằng nhau ghép liền thành một hàng. Hình chữ nhật mới có chu vi lớn hơn hay nhỏ hơn tổng chu vi 3 hình vuông rời? Vì sao?'
      ],
      high: [
        'Tự soạn một bài toán có kết quả cuối cùng là 24, trong đó phải dùng ít nhất một phép nhân và một phép trừ. Giải thích cách làm ngược để kiểm tra lại kết quả.',
        'Có 8 con vừa gà vừa thỏ, đếm được tất cả 22 cái chân. Hãy giải thích cách tìm số gà, số thỏ bằng hai cách khác nhau (giả thiết tạm và vẽ sơ đồ).',
        'Một hình vuông cạnh 6 cm được cắt bớt mỗi cạnh 2 cm. Chu vi giảm đi bao nhiêu? Nếu cạnh ban đầu là 10 cm thì câu trả lời có thay đổi không? Vì sao?'
      ],
      groups: ['quy-luat', 'toan-tu-duy', 'hinh-hoc', 'suy-luan']
    },
    'tieng-viet': {
      low: [
        'Tìm 3 đồ vật trong phòng em, xếp chúng thành hai nhóm (đồ dùng học tập và đồ vật khác) rồi giải thích vì sao em xếp như vậy.',
        'Đọc một câu chuyện ngắn, tự đặt 2 câu hỏi "Vì sao?" về nhân vật rồi thử trả lời bằng chi tiết trong truyện.',
        'Viết một câu ngắn, sau đó đổi chỗ hai từ trong câu và đọc to lên. Nghĩa của câu thay đổi thế nào?'
      ],
      high: [
        'Chọn một câu tục ngữ em biết, giải thích nghĩa bóng của nó và kể một tình huống thực tế có thể dùng câu đó.',
        'Viết hai câu về cùng một cảnh: một câu tả cảnh, một câu nói cảm xúc của em. Gạch dưới những từ thể hiện cảm xúc.',
        'Vì sao cùng tả cơn mưa mà có câu văn hay, có câu nhàm chán? Thử viết lại một câu cho sinh động hơn bằng một hình ảnh so sánh.'
      ],
      groups: ['ngon-ngu', 'suy-luan', 'quy-luat']
    },
    'tieng-anh': {
      low: [
        'Nhìn quanh phòng, tìm 3 đồ vật em biết tên tiếng Anh, xếp chúng thành nhóm và đặt một câu ngắn cho mỗi đồ vật.',
        'Dùng mẫu câu "Is this a ...?" để hỏi về 3 đồ vật quanh em và tự trả lời "Yes, it is." hoặc "No, it isn\'t."',
        'Tìm thật nhiều từ tiếng Anh có cùng chữ cái đầu (ví dụ: book, bag, ball) rồi đọc to từng từ.'
      ],
      high: [
        'Viết hai câu tiếng Anh về một người thân (tuổi, nghề nghiệp hoặc sở thích), sau đó đổi thành câu hỏi để bạn khác trả lời.',
        'Cho câu "I like cats." Hãy thay một từ để câu vẫn đúng ngữ pháp và hợp lý nhất về nghĩa; giải thích vì sao em chọn từ đó.',
        'Chọn 3 từ tiếng Anh thuộc hai nhóm khác nhau, rồi giải thích bằng tiếng Việt vì sao từ còn lại khác nhóm với hai từ kia.'
      ],
      groups: ['english', 'ngon-ngu', 'suy-luan']
    }
  };
  function thinkingChallengeBlock(subject){
    const cfg = THINK_CHALLENGES[subject];
    if(!cfg) return '';
    const grade = state.grade || 2;
    const prompts = grade <= 2 ? cfg.low : cfg.high;
    const btns = cfg.groups.map(id => {
      const g = thinkingGroupById(id);
      return g ? `<button type="button" class="mini-btn thinking-jump" data-open-thinking="${g.id}">${g.icon} ${escapeHtml(g.name)}</button>` : '';
    }).join('');
    return lessonBlock('Thử thách tư duy – Vận dụng &amp; lập luận',
      `<p class="challenge-lead">Không cần tính thật nhanh – hãy <strong>vẽ sơ đồ, giải thích vì sao và tìm cách làm khác</strong>. Ba thử thách dưới đây luyện đúng kiểu tư duy mà đề kiểm tra mới khuyến khích:</p>
       <ol class="challenge-list">${prompts.map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ol>
       <p class="challenge-more"><strong>Muốn luyện thêm?</strong> Mở đề thử thách tư duy riêng (có gợi ý và cách giải từng bước, không lộ đáp án):</p>
       <div class="challenge-actions">${btns}</div>`,
      'lesson-challenge');
  }

  function practiceBtnHtml(lesson, subject){
    if (!lesson.tag) return '';
    return `<button type="button" class="mini-btn practice-btn" data-practice-tag="${escapeHtml(lesson.tag)}" data-practice-subject="${escapeHtml(subject)}" data-practice-grade="${state.grade}">✏️ Luyện dạng này</button>`;
  }

  function extraLessonHtml(lesson, index, subject){
    const ex = lesson.example;
    const steps = (ex && ex.steps) || [];
    return `
      <details class="lesson-sub">
        <summary>${index + 1}. ${escapeHtml(lesson.title)}</summary>
        <div class="lesson-sub-body">
          <p><strong>Mục tiêu:</strong> ${escapeHtml(lesson.goal)}</p>
          <ul class="rule-list">${(lesson.rules || []).map(rule => `<li>${escapeHtml(rule)}</li>`).join('')}</ul>
          ${ex ? `<div class="example-question">${escapeHtml(ex.q)}</div>
            ${steps.length ? `<ol class="example-steps">${steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>` : ''}
            <div class="example-answer"><strong>Đáp án:</strong> ${escapeHtml(ex.answer)}</div>` : ''}
          <p class="lesson-sub-note"><strong>Lỗi thường gặp:</strong> ${escapeHtml(lesson.mistake)}</p>
          <p><strong>Mẹo nhớ nhanh:</strong> ${escapeHtml(lesson.tip)}</p>
          <div class="lesson-actions">${practiceBtnHtml(lesson, subject)}</div>
        </div>
      </details>`;
  }

  function buildSubjectLesson(subject, tags, focus){
    const lessons = collectLessons(subject, tags);
    if (!lessons.length){
      return [
        lessonBlock('Kiến thức cần nhớ',
          `<p>${escapeHtml(focus)}</p>
           <p>Bé đọc lại phần này trong sách giáo khoa, sau đó chuyển sang mục <strong>Bài tập</strong> để luyện.</p>`,
          'lesson-goal'),
        thinkingChallengeBlock(subject),
        programBlock(subject, state.grade)
      ].filter(Boolean);
    }

    const main = lessons[0];
    const extras = lessons.slice(1);
    const blocks = [];
    blocks.push(`<div class="lesson-topic-title">
      <span>Chủ đề bài học</span>
      <strong>${escapeHtml(main.title)}</strong>
    </div>`);
    blocks.push(lessonBlock('Mục tiêu bài học', `<p>${escapeHtml(main.goal)}</p>`, 'lesson-goal'));
    blocks.push(lessonBlock('Quy tắc cần nhớ',
      `<ul class="rule-list">${main.rules.map(rule => `<li>${escapeHtml(rule)}</li>`).join('')}</ul>
       <div class="lesson-actions">${practiceBtnHtml(main, subject)}</div>`,
      'lesson-rules'));
    blocks.push(lessonBlock('Ví dụ mẫu', exampleHtml(main.example), 'lesson-example'));
    blocks.push(lessonBlock('Lỗi thường gặp', `<p>${escapeHtml(main.mistake)}</p>`, 'lesson-mistake'));
    blocks.push(lessonBlock('Mẹo nhớ nhanh', `<p>${escapeHtml(main.tip)}</p>`, 'lesson-tip'));

    const challenge = thinkingChallengeBlock(subject);
    if (challenge) blocks.push(challenge);

    if (extras.length){
      blocks.push(`<article class="lesson-block lesson-more">
        <h3>Mở rộng thêm <span class="lesson-sub-count">${extras.length} bài học liên quan</span></h3>
        <p class="muted">Toàn bộ các bài học liên quan trong cùng tuần/chủ đề. Bấm vào từng bài để xem mục tiêu, quy tắc, ví dụ, lỗi thường gặp và mẹo nhớ.</p>
        <div class="lesson-more-list">${extras.map((l, i) => extraLessonHtml(l, i, subject)).join('')}</div>
      </article>`);
    }
    blocks.push(programBlock(subject, state.grade));

    return blocks;
  }

  function speakButtonHtml(text){
    if (!text) return '';
    return `<button type="button" class="speak-btn" data-speak="${escapeHtml(text)}" aria-label="Nghe đọc">🔊 Nghe</button>`;
  }

  function guideLessonHtml(guide, index, open){
    const examples = (guide.examples || []).map(ex => `
      <li class="guide-ex">
        <span class="ex-en">${escapeHtml(ex.en)} ${speakButtonHtml(ex.en)}</span>
        <span class="ex-vi">${escapeHtml(ex.vi)}</span>
      </li>`).join('');
    return `<details class="guide-lesson"${open ? ' open' : ''}>
      <summary>
        <span class="guide-index">${index + 1}</span>
        <span class="guide-title">${escapeHtml(guide.title)}</span>
        <code class="guide-formula">${escapeHtml(guide.formula)}</code>
      </summary>
      <div class="guide-body">
        <p class="guide-why"><strong>Vì sao ghép như vậy?</strong> ${escapeHtml(guide.why)}</p>
        <div class="guide-steps">
          <h4>Ghép câu từng bước</h4>
          <ol>${(guide.steps || []).map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
        </div>
        ${examples ? `<div class="guide-examples"><h4>Ví dụ và nghĩa</h4><ul>${examples}</ul></div>` : ''}
        ${guide.mistake ? `<p class="guide-mistake"><strong>Lỗi hay gặp:</strong> ${escapeHtml(guide.mistake)}</p>` : ''}
        ${guide.tip ? `<p class="guide-tip"><strong>💡 Mẹo nhớ:</strong> ${escapeHtml(guide.tip)}</p>` : ''}
      </div>
    </details>`;
  }

  function builderHtml(sentence, viMeaning){
    const tokens = String(sentence || '').split(/\s+/).filter(Boolean);
    if (tokens.length < 2) return '';
    const shuffled = tokens.map(t => ({t: t, k: Math.random()})).sort((a, b) => a.k - b.k).map(x => x.t);
    const word = t => `<button type="button" class="builder-word" data-bword="${escapeHtml(t)}">${escapeHtml(t)}</button>`;
    return `<div class="builder" data-sentence="${escapeHtml(sentence)}">
      <h4>🧩 Thử ghép câu</h4>
      <p class="builder-hint">Bấm các từ theo đúng thứ tự để tạo câu có nghĩa: <em>${escapeHtml(viMeaning || '')}</em></p>
      <div class="builder-answer" aria-label="Câu đang ghép"></div>
      <div class="builder-pool">${shuffled.map(word).join('')}</div>
      <div class="builder-actions">
        <button type="button" class="mini-btn" data-action="builder-speak">🔊 Nghe câu bé ghép</button>
        <button type="button" class="mini-btn" data-action="builder-check">Kiểm tra</button>
        <button type="button" class="mini-btn alt" data-action="builder-reset">Làm lại</button>
      </div>
      <p class="builder-feedback" aria-live="polite"></p>
    </div>`;
  }

  function buildEnglishLesson(tags){
    const words = [];
    const seen = new Set();
    const vocabGroups = [];
    (tags || []).forEach(tag => {
      const pairs = VOCAB_EN[tag] || [];
      if (!pairs.length) return;
      vocabGroups.push({ tag: tag, label: VOCAB_LABEL[tag] || tag, pairs: pairs });
      pairs.forEach(pair => {
        const key = pair[0].toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        words.push({ word: pair[0], meaning: pair[1] });
      });
    });

    const guides = getSentenceGuides(tags);
    const guideTitles = guides.slice(0, 4).map(guide => guide.title).join('; ');
    const blocks = [];
    if (guides.length){
      blocks.push(`<div class="lesson-topic-title">
        <span>Chủ đề bài học</span>
        <strong>${escapeHtml(guides[0].title)}</strong>
      </div>`);
    }
    blocks.push(lessonBlock('Mục tiêu tuần này',
      `<p>Bé nhận biết, đọc đúng và dùng được ${words.length ? `<strong>${words.length} từ vựng</strong>` : 'các từ vựng'} theo ${vocabGroups.length || 1} nhóm chủ đề${vocabGroups.length ? ` (${escapeHtml(vocabGroups.map(g => g.label).slice(0, 6).join(', '))}${vocabGroups.length > 6 ? '…' : ''})` : ''}; nói và viết được ${guides.length ? `<strong>${guides.length} mẫu câu / ngữ pháp</strong>` : '2–3 mẫu câu ngắn'}${guideTitles ? `: ${escapeHtml(guideTitles)}${guides.length > 4 ? '…' : ''}` : ''}.</p>
       <p>Bé học theo 4 bước: <strong>nghe – nhắc lại – đọc to – viết 1 câu</strong> với mỗi mẫu câu, rồi chuyển sang mục <strong>Bài tập</strong> để luyện.</p>`,
      'lesson-goal'));

    if (words.length){
      const chipHtml = list => list.map(item =>
        `<span class="word-chip"><b>${escapeHtml(item.word)}</b><i>${escapeHtml(item.meaning)}</i><button type="button" class="chip-speak" data-speak="${escapeHtml(item.word)}" aria-label="Nghe đọc từ ${escapeHtml(item.word)}">🔊</button></span>`).join('');
      const first = words.slice(0, 12);
      const rest = words.slice(12);
      blocks.push(lessonBlock(`Từ khóa cần nhớ <span class="lesson-sub-count">${words.length} từ · ${vocabGroups.length} nhóm</span>`,
        `<div class="word-chips">${chipHtml(first)}</div>
         ${rest.length ? `<details class="word-more"><summary>Xem thêm ${rest.length} từ khóa khác</summary><div class="word-chips">${chipHtml(rest)}</div></details>` : ''}
         <p class="muted">Bí quyết nhớ từ: đọc to từ tiếng Anh, che nghĩa tiếng Việt và tự đoán lại; sau đó đặt một câu ngắn với từ vừa học.</p>`,
        'lesson-words'));
    }

    if (guides.length){
      blocks.push(lessonBlock('Quy tắc / mẫu câu cần nhớ',
        `<ul class="rule-list">${guides.slice(0, 6).map(guide =>
          `<li><strong>${escapeHtml(guide.title)}:</strong> <code>${escapeHtml(guide.formula)}</code></li>`
        ).join('')}${guides.length > 6 ? `<li>… và ${guides.length - 6} mẫu câu / ngữ pháp khác ở phần Mẫu câu bên dưới.</li>` : ''}</ul>`,
        'lesson-rules'));
    }

    if (guides.length){
      const mainEx = (guides[0].examples && guides[0].examples[0]) || null;
      blocks.push(lessonBlock(`Mẫu câu & cách đặt câu <span class="lesson-sub-count">${guides.length} mẫu câu</span>`,
        `<p class="muted">Bấm vào từng mẫu câu để xem chi tiết: vì sao ghép như vậy, các bước ghép câu, ví dụ kèm nghĩa, lỗi hay gặp và mẹo nhớ.</p>
         <div class="guide-lessons">${guides.map((g, i) => guideLessonHtml(g, i, i === 0)).join('')}</div>
         ${mainEx ? builderHtml(mainEx.en, mainEx.vi) : ''}`,
        'lesson-phrases'));
    }

    if (guides.length){
      const mistakes = [];
      const tips = [];
      guides.forEach(guide => {
        if (guide.mistake && !mistakes.includes(guide.mistake)) mistakes.push(guide.mistake);
        if (guide.tip && !tips.includes(guide.tip)) tips.push(guide.tip);
      });
      blocks.push(lessonBlock('Lỗi thường gặp',
        `<ul class="rule-list">${mistakes.slice(0, 4).map(m => `<li>${escapeHtml(m)}</li>`).join('')}
          <li>Phát âm thiếu âm cuối (<strong>books, cats</strong>) hoặc quên <strong>a/an</strong> trước danh từ số ít.</li></ul>`,
        'lesson-mistake'));
      blocks.push(lessonBlock('Mẹo nhớ lâu',
        `<ul class="rule-list">${tips.slice(0, 4).map(t => `<li>${escapeHtml(t)}</li>`).join('')}
          <li>Mỗi tối che nghĩa tiếng Việt và đoán lại 5 từ; từ nào quên thì đánh dấu để ôn tiếp hôm sau.</li></ul>`,
        'lesson-tip'));
    } else {
      blocks.push(lessonBlock('Lỗi thường gặp',
        '<p>Phát âm thiếu âm cuối (books, cats), quên <strong>a/an</strong> trước danh từ số ít, hoặc dịch từng từ theo tiếng Việt nên sai trật tự câu.</p>',
        'lesson-mistake'));
      blocks.push(lessonBlock('Mẹo nhớ lâu',
        '<p>Nghe – nhắc lại 3 lần – đặt 1 câu với từ mới. Mỗi tối che nghĩa tiếng Việt và đoán lại 5 từ, từ nào quên thì đánh dấu để ôn tiếp.</p>',
        'lesson-tip'));
    }
    const challengeEn = thinkingChallengeBlock('tieng-anh');
    if (challengeEn) blocks.push(challengeEn);
    blocks.push(programBlock('tieng-anh', state.grade));
    return blocks;
  }

  function renderLesson(){
    const lessonCard = $('lessonCard');
    const lessonContent = $('lessonContent');
    const lessonFocusText = $('lessonFocusText');
    const lessonFocusSub = $('lessonFocusSub');
    const lessonMeta = $('lessonMeta');
    if (!lessonCard || !lessonContent) return;

    const { grade, subject, mode, week } = state;
    const { focus, tags } = getFocusTags();
    const subName = SUBJECTS[subject] || subject;
    const modeLabel = mode === 'week' ? `Tuần ${week}` : mode === 'topic' ? `Chủ đề: ${state.topic}` : mode === 'exam-hk1' ? 'Ôn thi Học kỳ 1' : mode === 'exam-hk2' ? 'Ôn thi Học kỳ 2' : 'Ôn cuối năm';

    lessonMeta.textContent = `${GRADE_NAMES[grade]} • ${subName} • ${modeLabel} • GDPT 2026`;
    lessonFocusText.textContent = focus;
    lessonFocusSub.textContent = subject === 'tieng-anh'
      ? 'Học từ vựng và mẫu câu bên dưới, sau đó chuyển sang "Bài tập" để luyện.'
      : 'Đọc kỹ phần kiến thức và ví dụ mẫu, sau đó chuyển sang "Bài tập" để luyện.';

    const blocks = subject === 'tieng-anh'
      ? buildEnglishLesson(tags)
      : buildSubjectLesson(subject, tags, focus);
    blocks.push(studyBlock(subject));
    lessonContent.innerHTML = blocks.join('');

    renderSentenceGuide(tags, subName, modeLabel);
  }

  function getSentenceGuides(tags){
    const keys = [];
    (tags || []).forEach(tag => {
      (EN_GUIDES.map[tag] || []).forEach(key => {
        if (EN_GUIDES.guides[key] && !keys.includes(key)) keys.push(key);
      });
    });
    if (!keys.length) ['this-is', 'like', 'can'].forEach(key => { if (EN_GUIDES.guides[key]) keys.push(key); });
    return keys
      .map(key => Object.assign({ key: key }, EN_GUIDES.guides[key]))
      .filter(guide => guide && guide.title);
  }

  function sentencePatternHtml(guide, index){
    return `
      <article class="sentence-pattern">
        <div class="pattern-head">
          <span class="pattern-index">${index + 1}</span>
          <h3>${escapeHtml(guide.title)}</h3>
        </div>
        <div class="pattern-formula">${escapeHtml(guide.formula)}</div>
        <p class="pattern-why"><strong>Vì sao ghép như vậy?</strong> ${escapeHtml(guide.why)}</p>
        <div class="pattern-grid">
          <div class="pattern-box">
            <h4>Các bước ghép câu</h4>
            <ol>${guide.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
          </div>
          <div class="pattern-box">
            <h4>Ví dụ</h4>
            <ul class="example-list">${guide.examples.map(example =>
              `<li><span class="ex-en">${escapeHtml(example.en)} ${speakButtonHtml(example.en)}</span><span class="ex-vi">${escapeHtml(example.vi)}</span></li>`
            ).join('')}</ul>
          </div>
        </div>
        <p class="pattern-mistake"><strong>Lỗi hay gặp:</strong> ${escapeHtml(guide.mistake)}</p>
        <div class="sentence-tip"><strong>💡 Mẹo nhớ lâu:</strong> ${escapeHtml(guide.tip)}</div>
      </article>`;
  }

  function renderSentenceGuide(tags, subName, modeLabel){
    const card = $('sentenceCard');
    const content = $('sentenceContent');
    const meta = $('sentenceMeta');
    if (!card || !content) return;

    if (state.subject !== 'tieng-anh'){
      card.classList.add('hidden');
      return;
    }
    card.classList.remove('hidden');

    const guides = getSentenceGuides(tags);
    meta.textContent = `${GRADE_NAMES[state.grade]} • ${subName} • ${modeLabel} • ${guides.length} mẫu câu / ngữ pháp`;

    const main = guides.slice(0, 3);
    const extra = guides.slice(3);
    content.innerHTML = main.map((guide, index) => sentencePatternHtml(guide, index)).join('') +
      (extra.length ? `<details class="sentence-more">
        <summary>Mở rộng thêm ${extra.length} mẫu câu / ngữ pháp khác</summary>
        <div class="sentence-more-list">${extra.map((guide, i) => sentencePatternHtml(guide, main.length + i)).join('')}</div>
      </details>` : '');
  }

  function switchView(view){
    const tabs = {lesson: 'tabLesson', exercise: 'tabExercise', thinking: 'tabThinking', progress: 'tabProgress'};
    const panels = {lesson: 'lessonView', exercise: 'exerciseView', thinking: 'thinkingView', progress: 'progressView'};
    Object.keys(tabs).forEach(v => {
      const tab = $(tabs[v]);
      const panel = $(panels[v]);
      const on = v === view;
      if(tab){ tab.classList.toggle('active', on); tab.setAttribute('aria-selected', String(on)); }
      if(panel) panel.classList.toggle('hidden', !on);
    });
    currentView = view;
    if(view === 'progress') renderProgress();
    if(view === 'thinking') renderThinkingView();
  }

  // ---------- Tư duy: màn hình chọn nhóm & mẹo suy luận ----------
  const THINK_METHOD_STEPS = [
    'Đọc đề 2 lần, gạch dưới dữ kiện quan trọng và câu hỏi.',
    'Tóm tắt đề bằng sơ đồ, bảng hoặc hình vẽ ra nháp.',
    'Thử một hướng suy luận và nói to lý do vì sao chọn hướng đó.',
    'Kiểm tra lại kết quả với tất cả dữ kiện – nếu mâu thuẫn thì thử hướng khác.'
  ];
  const THINK_GROUP_TIPS = {
    'quy-luat': [
      'Thử hiệu của hai số liền nhau trước; nếu hiệu không đều, thử xem số sau gấp mấy lần số trước.',
      'Dãy dài có thể là hai dãy đan xen: tách các vị trí lẻ và các vị trí chẵn ra xem riêng.',
      'Quy luật tìm được phải đúng với TẤT CẢ các số trong dãy, không chỉ một vài cặp.',
      'Với bảng số: tìm quy luật theo hàng trước, rồi kiểm tra lại theo cột.'
    ],
    'suy-luan': [
      'Vẽ bảng hoặc sơ đồ: mỗi đối tượng một hàng, mỗi khả năng một cột, rồi loại dần.',
      'Câu hỏi "chắc chắn ít nhất": hãy tưởng tượng tình huống xui nhất rồi cộng thêm 1.',
      'Với "hễ A thì B": có A thì chắc chắn có B; không có B thì chắc chắn không có A; các trường hợp khác chưa kết luận được.',
      'Bài toán tuổi: hiệu số tuổi của hai người không thay đổi theo thời gian.'
    ],
    'toan-tu-duy': [
      'Bài toán cho kết quả cuối và hỏi số ban đầu: làm phép tính ngược theo đúng thứ tự ngược lại.',
      'Gặp hai loại con/đồ vật với tổng số và tổng chân (bánh): dùng giả thiết tạm – giả sử tất cả cùng một loại.',
      'Tổng – hiệu ẩn: bớt phần hơn để hai số bằng nhau rồi chia đôi.',
      'Luôn thử lại bằng cách thay đáp án vừa tìm vào đề bài.'
    ],
    'hinh-hoc': [
      'Đếm có hệ thống theo kích thước hoặc theo hướng để không bỏ sót và không đếm trùng.',
      'Vẽ hình ra nháp và đánh dấu từng phần được tính.',
      'Tưởng tượng thao tác gấp/cắt từng bước; chú ý số lớp giấy hoặc các cạnh bị mất đi.',
      'Khối lập phương được sơn: phân loại khối nhỏ theo vị trí – ở góc, dọc cạnh, giữa mặt hay ở lõi.'
    ],
    'ngon-ngu': [
      'Xác định quan hệ giữa các từ: cùng nhóm nghĩa, trái nghĩa, gần nghĩa, hay quan hệ đồ vật – hành động.',
      'Với câu đố: gạch từng chi tiết và loại phương án không khớp với chi tiết đó.',
      'Với tục ngữ, thành ngữ: đọc to để nghe vần và cặp từ đối nhau.',
      'Với cặp từ tương tự: phát biểu quan hệ thành một câu rồi áp dụng đúng quan hệ đó cho cặp còn lại.'
    ],
    'english': [
      'Đọc to câu hỏi tiếng Anh, gạch từ khóa rồi dịch nhanh ý chính sang tiếng Việt.',
      'Với câu hỏi nhóm từ: dịch cả bốn từ rồi tìm điểm chung của ba từ.',
      'Với câu đố: tìm từ khóa chỉ đặc điểm (tiếng kêu, màu sắc, thức ăn, nơi sống...).',
      'Với toán đố nhỏ: chú ý các từ như "more", "left", "altogether", "times as many as" để chọn phép tính.'
    ]
  };

  function thinkingGroupCardsHtml(){
    const th = state.thinking || {};
    const cards = [];
    cards.push(`<button type="button" class="tg-card tg-mix${th.group === 'mix' ? ' active' : ''}" data-tg="mix">
        <span class="tg-icon" aria-hidden="true">🎲</span>
        <span class="tg-body"><strong>Tổng hợp nhiều nhóm</strong><span>Trộn đều các nhóm kỹ năng phù hợp với lớp đã chọn – mỗi câu một kiểu suy luận.</span></span>
      </button>`);
    THINK_GROUPS.forEach(g => {
      const count = Object.keys(THINK_META).filter(t => THINK_META[t].group === g.id).length;
      cards.push(`<button type="button" class="tg-card${th.group === g.id ? ' active' : ''}" data-tg="${g.id}">
          <span class="tg-icon" aria-hidden="true">${g.icon}</span>
          <span class="tg-body"><strong>${escapeHtml(g.name)}</strong><span>${escapeHtml(g.desc)}</span><span class="tg-skills">${g.skills.map(s => `<em>${escapeHtml(s)}</em>`).join('')}</span><span class="tg-count">${count} dạng bài</span></span>
        </button>`);
    });
    return cards.join('');
  }
  function thinkingGuideHtml(){
    const th = state.thinking || {};
    const active = th.group && th.group !== 'mix' ? thinkingGroupById(th.group) : null;
    const method = `<div class="tg-method"><h3>🧭 Quy trình 4 bước giải mọi bài tư duy</h3><ol>${THINK_METHOD_STEPS.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ol></div>`;
    const guideFor = (g) => `<article class="tg-guide-item">
        <h3>${g.icon} ${escapeHtml(g.name)}</h3>
        <p class="tg-guide-desc">${escapeHtml(g.desc)}</p>
        <p class="tg-guide-skills"><strong>Kỹ năng rèn:</strong> ${g.skills.map(s => escapeHtml(s)).join(' • ')}</p>
        <ul>${(THINK_GROUP_TIPS[g.id] || []).map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
      </article>`;
    const list = active ? guideFor(active) : THINK_GROUPS.map(guideFor).join('');
    return method + `<div class="tg-guide-list">${list}</div>`;
  }
  function renderThinkingView(){
    if(!state.thinking) state.thinking = {grade: state.grade || 2, group: 'mix', level: 'mixed', count: 10};
    const th = state.thinking;
    // Lần đầu mở tab: lấy sẵn lớp bé đang chọn ở tab Bài tập để khỏi phải chọn lại.
    if(!th.touched && state.grade) th.grade = state.grade;
    th.grade = clamp(parseInt(th.grade, 10) || 2, 1, 5);
    const gSel = $('thinkingGrade'); if(gSel) gSel.value = String(th.grade);
    const grSel = $('thinkingGroup');
    if(grSel && !grSel.getAttribute('data-filled')){
      try {
        grSel.innerHTML = '';
        const all = document.createElement('option');
        all.value = 'mix'; all.textContent = '🎲 Tổng hợp nhiều nhóm';
        grSel.appendChild(all);
        THINK_GROUPS.forEach(g => {
          const opt = document.createElement('option');
          opt.value = g.id; opt.textContent = g.icon + ' ' + g.name;
          grSel.appendChild(opt);
        });
        grSel.setAttribute('data-filled', '1');
      } catch(e) {}
    }
    if(grSel) grSel.value = th.group || 'mix';
    const lSel = $('thinkingLevel'); if(lSel) lSel.value = th.level || 'mixed';
    const cSel = $('thinkingCount'); if(cSel) cSel.value = String(th.count || 10);
    const wrap = $('thinkingGroups');
    if(wrap) wrap.innerHTML = thinkingGroupCardsHtml();
    const guide = $('thinkingGuide');
    if(guide) guide.innerHTML = thinkingGuideHtml();
  }
  function syncThinkingStateFromControls(){
    if(!state.thinking) state.thinking = {grade: state.grade || 2, group: 'mix', level: 'mixed', count: 10};
    const th = state.thinking;
    const g = $('thinkingGrade'); if(g && g.value) th.grade = clamp(parseInt(g.value, 10) || th.grade, 1, 5);
    const gr = $('thinkingGroup'); if(gr && gr.value) th.group = gr.value;
    const lv = $('thinkingLevel'); if(lv && lv.value) th.level = lv.value;
    const ct = $('thinkingCount'); if(ct && ct.value) th.count = clamp(parseInt(ct.value, 10) || th.count, 1, 40);
    return th;
  }
  function startThinking(opts){
    const o = opts || {};
    if(!state.thinking) state.thinking = {grade: state.grade || 2, group: 'mix', level: 'mixed', count: 10};
    const th = state.thinking;
    th.touched = true;
    const setSel = (id, val) => { const el = $(id); if(el) el.value = String(val); };
    if(o.grade){ th.grade = clamp(parseInt(o.grade, 10) || th.grade, 1, 5); setSel('thinkingGrade', th.grade); }
    if(o.group){ th.group = o.group; setSel('thinkingGroup', th.group); }
    if(o.tag && THINK_META[o.tag]){ th.group = THINK_META[o.tag].group; setSel('thinkingGroup', th.group); }
    if(o.level){ th.level = o.level; setSel('thinkingLevel', th.level); }
    if(o.count){ th.count = clamp(parseInt(o.count, 10) || th.count, 1, 40); setSel('thinkingCount', th.count); }
    th.tag = o.tag && THINK_GENS[o.tag] ? o.tag : '';
    syncThinkingStateFromControls();
    state.paperKind = 'thinking';
    renderWorksheet();
    switchView('exercise');
    if(typeof window !== 'undefined' && window.innerWidth < 900){
      const t = $('worksheet-title');
      if(t && t.scrollIntoView) t.scrollIntoView({behavior:'smooth', block:'start'});
    }
  }
  function openThinkingGuide(group){
    if(!state.thinking) state.thinking = {grade: state.grade || 2, group: 'mix', level: 'mixed', count: 10};
    if(group && (group === 'mix' || thinkingGroupById(group))) state.thinking.group = group;
    switchView('thinking');
    const card = $('thinkingGuideCard');
    if(card && card.scrollIntoView) card.scrollIntoView({behavior:'smooth', block:'start'});
  }

  // ---------- Vocabulary & Pronunciation ----------
  function getEnglishTags(){
    const {tags} = getFocusTags();
    return tags.filter(t => VOCAB_EN[t]);
  }

  function renderVocabPanel(){
    const card = $('vocabCard');
    const grid = $('vocabGrid');
    const meta = $('vocabMeta');
    if(!card || !grid) return;

    if(state.subject !== 'tieng-anh'){
      card.classList.add('hidden');
      return;
    }
    card.classList.remove('hidden');

    const tags = getEnglishTags();
    const words = [];
    const seen = new Set();
    tags.forEach(tag => {
      (VOCAB_EN[tag] || []).forEach(pair => {
        const key = pair[0].toLowerCase();
        if(seen.has(key)) return;
        seen.add(key);
        words.push({word: pair[0], meaning: pair[1], tag});
      });
    });

    const {grade, mode, week} = state;
    const modeLabel = mode==='week' ? `Tuần ${week}` : mode==='topic' ? `Chủ đề: ${state.topic}` : mode==='exam-hk1' ? 'Ôn thi Học kỳ 1' : mode==='exam-hk2' ? 'Ôn thi Học kỳ 2' : 'Ôn cuối năm';
    meta.textContent = words.length
      ? `${GRADE_NAMES[grade]} • Tiếng Anh • ${modeLabel} • ${words.length} từ vựng`
      : `${GRADE_NAMES[grade]} • Tiếng Anh • ${modeLabel} • Chưa có danh sách từ riêng cho phần này.`;

    grid.innerHTML = '';
    if(!words.length){
      grid.innerHTML = '<p class="vocab-empty">Chưa có danh sách từ vựng riêng cho lựa chọn này. Hãy chọn tuần/chủ đề Tiếng Anh khác.</p>';
      return;
    }

    const showMeaning = $('showVocabMeaning') ? $('showVocabMeaning').checked : true;
    words.forEach((item, idx) => {
      const div = document.createElement('div');
      div.className = 'vocab-item';
      div.dataset.word = item.word;
      div.innerHTML = `
        <div class="vocab-word-row">
          <div class="vocab-word">${escapeHtml(item.word)}</div>
        </div>
        <div class="vocab-meaning ${showMeaning ? '' : 'hidden-meaning'}" id="vmean-${idx}">${showMeaning ? escapeHtml(item.meaning) : 'Bấm để hiện nghĩa'}</div>
        <div class="vocab-actions">
          <button type="button" class="speak-btn" data-speak="${escapeHtml(item.word)}">🔊 Nghe</button>
        </div>
      `;
      div.addEventListener('click', (e) => {
        if(e.target.closest('.speak-btn')) return;
        const m = div.querySelector('.vocab-meaning');
        if(!m) return;
        const hidden = m.classList.toggle('hidden-meaning');
        m.textContent = hidden ? 'Bấm để hiện nghĩa' : item.meaning;
      });
      grid.appendChild(div);
    });
  }

  function speakWord(word, btn){
    if(!word) return;
    const text = String(word);
    try {
      if('speechSynthesis' in window){
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = 0.7;
        // try to pick an English voice
        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const enVoice = voices.find(v => /en-US/i.test(v.lang)) || voices.find(v => /en/i.test(v.lang));
        if(enVoice) u.voice = enVoice;
        if(btn){ btn.classList.add('speaking'); u.onend = () => btn.classList.remove('speaking'); u.onerror = () => btn.classList.remove('speaking'); }
        window.speechSynthesis.speak(u);
        return;
      }
    } catch(e) {
      // fall through
    }
    // fallback: no speechSynthesis
    alert('Trình duyệt này không hỗ trợ phát âm tự động. Bạn có thể đọc theo từ: ' + text);
  }

  function speakAllWords(){
    const tags = getEnglishTags();
    const words = [];
    const seen = new Set();
    tags.forEach(tag => { (VOCAB_EN[tag]||[]).forEach(p => { const k=p[0].toLowerCase(); if(!seen.has(k)){ seen.add(k); words.push(p[0]); } }); });
    if(!words.length) return;
    if(!('speechSynthesis' in window)){ alert('Trình duyệt này không hỗ trợ phát âm tự động.'); return; }
    window.speechSynthesis.cancel();
    let i = 0;
    const next = () => {
      if(i >= words.length) return;
      const u = new SpeechSynthesisUtterance(words[i++]);
      u.lang = 'en-US';
      u.rate = 0.7;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const enVoice = voices.find(v => /en-US/i.test(v.lang)) || voices.find(v => /en/i.test(v.lang));
      if(enVoice) u.voice = enVoice;
      u.onend = () => setTimeout(next, 600);
      u.onerror = () => setTimeout(next, 600);
      window.speechSynthesis.speak(u);
    };
    next();
  }

  // ---------- Hồ sơ học tập & tiến độ ----------
  const PROFILE_KEY = 'btth_profiles_v1';
  const AVATARS = ['🦉','🐱','🐶','🐰','🦊','🐼','🐸','🦄','🐯','🐨','🐵','🐧'];
  const SUBJECT_ORDER = ['toan', 'tieng-viet', 'tieng-anh', 'tu-duy'];
  let PROFILE_DB = { version: 1, activeId: '', accounts: {} };
  let currentView = 'lesson';
  let authMode = 'login';
  let authAvatar = '🦉';

  function slugUsername(name){
    const base = normalize(name).replace(/\s+/g, '-').replace(/[^a-z0-9._-]/g, '').replace(/^[-._]+|[-._]+$/g, '');
    return (base || 'hoc-sinh').slice(0, 20);
  }
  function uniqueUsername(base){
    const root = base || 'hoc-sinh';
    const taken = new Set(Object.values(PROFILE_DB.accounts).map(a => String(a.username || '').toLowerCase()));
    let u = root;
    let n = 2;
    while(taken.has(u)){ u = (root + '-' + n).slice(0, 22); n++; }
    return u;
  }
  // Tài khoản tạo từ bản cũ (chỉ có tên + PIN) được chuyển sang tên đăng nhập + mật khẩu.
  function migrateProfiles(){
    let changed = false;
    Object.values(PROFILE_DB.accounts).forEach(acc => {
      if(!acc.username){ acc.username = uniqueUsername(slugUsername(acc.name)); changed = true; }
      if(!acc.pass && acc.pin){ acc.pass = acc.pin; delete acc.pin; changed = true; }
      if(!acc.pet){ acc.pet = {id:'cat', food:0, fed:0}; changed = true; }
    });
    if(changed) saveProfileDb();
  }

  function loadProfileDb(){
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if(raw){
        const db = JSON.parse(raw);
        if(db && db.accounts) PROFILE_DB = Object.assign({ version: 1, activeId: '', accounts: {} }, db);
      }
    } catch(e) { /* dữ liệu hỏng hoặc trình duyệt chặn localStorage */ }
    migrateProfiles();
  }
  function saveProfileDb(){
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(PROFILE_DB)); } catch(e) { /* bỏ qua */ }
  }
  function currentProfile(){
    const id = PROFILE_DB.activeId;
    return id && PROFILE_DB.accounts[id] ? PROFILE_DB.accounts[id] : null;
  }
  function passHash(pass){
    let h = 5381;
    const s = 'btth:' + String(pass);
    for(let i=0;i<s.length;i++) h = (((h << 5) + h) + s.charCodeAt(i)) >>> 0;
    return 'p' + h.toString(36);
  }
  function todayKey(d){
    const dt = d || new Date();
    return dt.getFullYear() + '-' + String(dt.getMonth()+1).padStart(2,'0') + '-' + String(dt.getDate()).padStart(2,'0');
  }

  function createProfile(name, username, pass, grade, avatar){
    name = String(name || '').trim().slice(0, 24);
    username = String(username || '').trim().toLowerCase();
    if(!name) return {ok:false, error:'Hãy nhập tên của bé.'};
    if(!/^[a-z0-9][a-z0-9._-]{2,19}$/.test(username)) return {ok:false, error:'Tên đăng nhập 3–20 ký tự: chữ thường không dấu, số, dấu chấm, gạch dưới hoặc gạch ngang.'};
    const dupUser = Object.values(PROFILE_DB.accounts).find(a => String(a.username || '').toLowerCase() === username);
    if(dupUser) return {ok:false, error:'Tên đăng nhập này đã có người dùng. Hãy chọn tên khác.'};
    if(String(pass || '').length < 4) return {ok:false, error:'Mật khẩu cần ít nhất 4 ký tự.'};
    const id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    PROFILE_DB.accounts[id] = {
      id, name, username, pass: passHash(pass), grade: Number(grade) || 1, avatar: avatar || '🦉',
      createdAt: Date.now(), lastActiveAt: Date.now(),
      days: {}, tags: {}, weeks: {}, sessions: [], lastSig: ''
    };
    PROFILE_DB.activeId = id;
    saveProfileDb();
    return {ok:true, id};
  }
  function loginProfile(username, pass){
    username = String(username || '').trim().toLowerCase();
    const acc = Object.values(PROFILE_DB.accounts).find(a => String(a.username || '').toLowerCase() === username);
    if(!acc || acc.pass !== passHash(pass)) return {ok:false, error:'Tên đăng nhập hoặc mật khẩu chưa đúng.'};
    PROFILE_DB.activeId = acc.id;
    acc.lastActiveAt = Date.now();
    saveProfileDb();
    return {ok:true};
  }
  function logoutProfile(){
    PROFILE_DB.activeId = '';
    saveProfileDb();
  }
  function deleteProfile(id){
    delete PROFILE_DB.accounts[id];
    if(PROFILE_DB.activeId === id) PROFILE_DB.activeId = '';
    saveProfileDb();
  }

  // ---------- Thú cưng học tập ----------
  const PETS = [
    {id:'cat', emoji:'🐱', name:'Mèo con', food:'🐟', sound:'Meo meo!'},
    {id:'dog', emoji:'🐶', name:'Cún con', food:'🦴', sound:'Gâu gâu!'},
    {id:'rabbit', emoji:'🐰', name:'Thỏ bông', food:'🥕', sound:'Thút thít…'},
    {id:'panda', emoji:'🐼', name:'Gấu trúc', food:'🎋', sound:'Hừ hừ…'},
    {id:'fox', emoji:'🦊', name:'Cáo nhỏ', food:'🍇', sound:'Hú hú!'},
    {id:'frog', emoji:'🐸', name:'Ếch xanh', food:'🍀', sound:'Ộp ộp!'},
    {id:'koala', emoji:'🐨', name:'Koala', food:'🍃', sound:'Ơ… ơ…'},
    {id:'unicorn', emoji:'🦄', name:'Kỳ lân', food:'🍎', sound:'Hí hí!'},
    {id:'tiger', emoji:'🐯', name:'Hổ con', food:'🍖', sound:'Gừ gừ!'},
    {id:'hamster', emoji:'🐹', name:'Hamster', food:'🌰', sound:'Chít chít!'},
    {id:'penguin', emoji:'🐧', name:'Cánh cụt', food:'🐠', sound:'Cạc cạc!'},
    {id:'turtle', emoji:'🐢', name:'Rùa con', food:'🥬', sound:'Bụp… bụp…'},
    {id:'dragon', emoji:'🐉', name:'Rồng lửa', food:'🥩', sound:'Grào grào!'}
  ];
  function petById(id){
    for(let i=0;i<PETS.length;i++){ if(PETS[i].id === id) return PETS[i]; }
    return PETS[0];
  }
  // Tiến hoá: mỗi lần cho ăn +10 điểm, cứ 50 điểm lên 1 cấp, tối đa 10 cấp.
  const PET_FEED_POINTS = 10;
  const PET_STAGE_POINTS = 50;
  const PET_MAX_LEVEL = 10;
  const PET_LEVEL_NAMES = ['Thú con', 'Thú nhỏ', 'Thú lanh lợi', 'Thú mạnh mẽ', 'Thú dũng cảm', 'Thú tinh anh', 'Thú huyền thoại', 'Thú cổ đại', 'Thú thượng cổ', 'Ác thú thức tỉnh', 'Hung thú thượng cổ'];
  function petLevel(pet){
    return Math.min(PET_MAX_LEVEL, Math.floor(((pet && pet.points) || 0) / PET_STAGE_POINTS));
  }
  function petLevelName(level){
    const i = Math.max(0, Math.min(PET_LEVEL_NAMES.length - 1, Number(level) || 0));
    return PET_LEVEL_NAMES[i];
  }
  // Mỗi cấp là một dạng thú khác nhau: tên riêng + bảng màu riêng.
  const PET_FORMS = {
    cat: ['Mèo con','Mèo mướp','Mèo tam thể','Mèo rừng','Linh miêu','Báo đốm','Hổ vàng','Hổ trắng','Hổ kiếm răng','Hổ lửa','Hổ thần hỏa'],
    dog: ['Cún con','Chó cỏ','Chó corgi','Chó sói con','Sói xám','Sói bạc','Sói tuyết','Sói bóng đêm','Sói lửa','Sói sấm sét','Sói thần ánh trăng'],
    rabbit: ['Thỏ bông','Thỏ nâu','Thỏ trắng','Thỏ xám','Thỏ rừng','Thỏ sừng bạc','Thỏ ngọc','Thỏ ánh trăng','Nguyệt thố','Ngọc thố thần','Thỏ thần hoàng kim'],
    panda: ['Gấu trúc','Gấu trúc tre','Gấu trúc vàng','Gấu trúc bạc','Gấu trúc tuyết','Gấu ngựa','Gấu trăng bạc','Gấu trúc tinh anh','Gấu trúc chiến binh','Gấu trúc thần','Gấu trúc hộ pháp'],
    fox: ['Cáo nhỏ','Cáo đỏ','Cáo tuyết','Cáo bạc','Cáo lửa','Cáo ba đuôi','Cáo ngũ vĩ','Cửu vĩ hồ','Thiên hồ','Hồ vương','Hồ ly thần thoại'],
    frog: ['Ếch xanh','Ếch lá','Ếch vàng','Ếch mắt đỏ','Cóc rừng','Cóc đá','Ếch ngọc','Ếch tiên','Ếch rồng','Ếch thủy thần','Ếch long vương'],
    koala: ['Koala','Koala bạc','Koala xám','Koala ngủ ngày','Koala mộng mơ','Koala trăng bạc','Koala tinh tú','Koala ngân hà','Koala thần rừng','Koala ánh trăng','Koala thượng cổ'],
    unicorn: ['Kỳ lân','Kỳ lân trắng','Kỳ lân hồng','Kỳ lân bạc','Kỳ lân vàng','Kỳ lân cầu vồng','Kỳ lân tinh tú','Kỳ lân trăng','Thiên mã','Kỳ lân thần','Kỳ lân vũ trụ'],
    tiger: ['Hổ con','Hổ vàng','Hổ trắng','Hổ đen','Hổ lửa','Hổ băng','Hổ sấm sét','Hổ cuồng phong','Bạch hổ thần','Kim giáp hổ','Thú vương hổ thần'],
    hamster: ['Hamster','Hamster vàng','Hamster bông','Hamster socola','Chuột đồng','Chuột nhảy sa mạc','Hamster tiên','Hamster trăng','Hamster ngân hà','Hamster thần tốc','Chuột thần ánh sáng'],
    penguin: ['Cánh cụt','Cánh cụt hoàng đế','Cánh cụt vua','Cánh cụt băng','Cánh cụt biển','Cánh cụt bão tuyết','Cánh cụt tinh anh','Đại bàng băng','Phượng hoàng băng','Phượng hoàng tuyết','Phượng hoàng thần'],
    turtle: ['Rùa con','Rùa xanh','Rùa vàng','Rùa hồ','Rùa biển','Rùa mai ngọc','Rùa tiên','Rùa rồng','Huyền vũ','Long quy','Thần quy'],
    dragon: ['Rồng lửa','Rồng vàng','Rồng hồng ngọc','Rồng ngọc bích','Rồng băng lam','Rồng tím','Rồng lửa cam','Rồng huyết','Rồng bạc','Rồng bóng tối','Long thần tối thượng']
  };
  // Cấp 0 giữ màu gốc từng con; cấp 1–10 đổi hẳn bảng màu để nhìn là biết cấp mới.
  const PET_STAGE_PALETTES = [
    null,
    {fur:'#f8c96e', fur2:'#e39a2e', belly:'#fff4da', inner:'#ffd9a0', accent:'#6b4a20', aura:'rgba(255, 205, 90, 0.55)'},
    {fur:'#f9a8c9', fur2:'#e579a8', belly:'#fff1f8', inner:'#ffc4de', accent:'#7a3557', aura:'rgba(255, 150, 200, 0.55)'},
    {fur:'#8fe3b6', fur2:'#48b982', belly:'#f0fff7', inner:'#b9f5d5', accent:'#1e6b49', aura:'rgba(110, 230, 170, 0.55)'},
    {fur:'#8fd0f7', fur2:'#4c9fe0', belly:'#eff8ff', inner:'#bfe2ff', accent:'#1f5380', aura:'rgba(110, 190, 255, 0.55)'},
    {fur:'#c0a4fb', fur2:'#8a63e8', belly:'#f5f0ff', inner:'#dccbff', accent:'#4a2a8a', aura:'rgba(170, 130, 255, 0.55)'},
    {fur:'#ffa85c', fur2:'#e86a22', belly:'#fff3e0', inner:'#ffd2a0', accent:'#6b2f10', aura:'rgba(255, 150, 70, 0.6)'},
    {fur:'#f27a7a', fur2:'#c94040', belly:'#fff0f0', inner:'#ffbcbc', accent:'#6b1a1a', aura:'rgba(255, 110, 110, 0.6)'},
    {fur:'#e3edf9', fur2:'#a9bfdb', belly:'#fbfdff', inner:'#d3e3f7', accent:'#3b587c', aura:'rgba(190, 220, 255, 0.65)'},
    {fur:'#9b86e8', fur2:'#5b3fb0', belly:'#e9e0ff', inner:'#c1a9ff', accent:'#2c1763', aura:'rgba(150, 110, 255, 0.65)'},
    {fur:'#ffd166', fur2:'#d9432f', belly:'#fff3c9', inner:'#ffab5e', accent:'#5a1410', aura:'rgba(255, 80, 60, 0.7)'}
  ];
  function petFormName(id, level){
    const line = PET_FORMS[id] || PET_FORMS.cat;
    const i = Math.max(0, Math.min(line.length - 1, Number(level) || 0));
    return line[i];
  }
  function petPaletteStyle(level){
    const lv = Math.max(0, Math.min(PET_STAGE_PALETTES.length - 1, Number(level) || 0));
    const pal = PET_STAGE_PALETTES[lv];
    if(!pal) return '';
    return ` style="--fur:${pal.fur};--fur2:${pal.fur2};--belly:${pal.belly};--inner:${pal.inner};--accent:${pal.accent};--aura:${pal.aura}"`;
  }
  // Đói quá 1 ngày (24 giờ) không được cho ăn thì thú cưng bị ốm.
  const PET_SICK_AFTER = 24 * 60 * 60 * 1000;
  function petIsSick(pet){
    if(!pet) return false;
    if((pet.food || 0) > 0) return false;
    const since = pet.hungryAt || 0;
    return !!since && (Date.now() - since) >= PET_SICK_AFTER;
  }
  let petEvolveFlash = '';
  // Vẽ thú cưng "3D" bằng CSS (khối cầu có chiều sâu, mắt, tai, đuôi chuyển động).
  // mood: 'fed' (vui), 'hungry' (đói, buồn), 'sick' (ốm), 'petted'/'eating'/'evolve' (đang phản ứng).
  function petAvatarHtml(id, mood, level){
    const def = petById(id);
    const sick = mood === 'sick';
    const hungry = mood === 'hungry' || sick;
    const happy = !hungry;
    const lv = Math.max(0, Math.min(PET_MAX_LEVEL, Number(level) || 0));
    const formName = petFormName(def.id, lv);
    const moodKey = sick ? 'sick' : hungry ? 'hungry' : (mood || 'fed');
    const bubbleText = sick
      ? '🤒 Ốm mất rồi…'
      : hungry
        ? (def.sound || '')
        : `${String(def.sound || '').replace(/[!….]+$/,'')}! Vui quá!`;
    const ariaMood = sick ? 'đang ốm đói' : hungry ? 'đang đói' : 'đang vui';
    const reactClass = mood === 'petted' ? ' react-love' : mood === 'eating' ? ' reacting-eat' : mood === 'evolve' ? ' reacting-evolve' : '';
    return `<div class="pet3d pet3d-${def.id} stage-${lv} ${hungry ? 'pet-hungry' : 'pet-fed'}${happy ? ' pet-happy' : ''}${sick ? ' pet-sick' : ''} mood-${escapeHtml(moodKey)}${reactClass}"${petPaletteStyle(lv)} role="img" aria-label="${escapeHtml(formName)} (${escapeHtml(def.name)}) ${ariaMood} – cấp ${lv}">
      <div class="pet3d-aura" aria-hidden="true"></div>
      <div class="pet3d-flames" aria-hidden="true"></div>
      <div class="pet3d-fx" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
      <div class="pet3d-bubble" aria-hidden="true">${escapeHtml(bubbleText)}</div>
      <div class="pet3d-shadow"></div>
      <div class="pet3d-body">
        <div class="pet3d-wings" aria-hidden="true"></div>
        <div class="pet3d-tail"></div>
        <div class="pet3d-torso"><span class="pet3d-belly"></span><span class="pet3d-shell"></span></div>
        <div class="pet3d-paw pet3d-paw-l"></div>
        <div class="pet3d-paw pet3d-paw-r"></div>
        <div class="pet3d-mane" aria-hidden="true"></div>
        <div class="pet3d-head">
          <div class="pet3d-ear pet3d-ear-l"></div>
          <div class="pet3d-ear pet3d-ear-r"></div>
          <div class="pet3d-horn"></div>
          <div class="pet3d-beak"></div>
          <div class="pet3d-crest" aria-hidden="true"><i></i><i></i></div>
          <div class="pet3d-crown" aria-hidden="true"></div>
          <div class="pet3d-star" aria-hidden="true"></div>
          <div class="pet3d-face">
            <div class="pet3d-eye pet3d-eye-l"><i></i></div>
            <div class="pet3d-eye pet3d-eye-r"><i></i></div>
            <div class="pet3d-brow pet3d-brow-l" aria-hidden="true"></div>
            <div class="pet3d-brow pet3d-brow-r" aria-hidden="true"></div>
            <span class="pet3d-fang pet3d-fang-l" aria-hidden="true"></span>
            <span class="pet3d-fang pet3d-fang-r" aria-hidden="true"></span>
            <div class="pet3d-cheek pet3d-cheek-l"></div>
            <div class="pet3d-cheek pet3d-cheek-r"></div>
            <div class="pet3d-nose"></div>
            <div class="pet3d-mouth"></div>
            <div class="pet3d-jaw" aria-hidden="true"><span></span><span></span><span></span></div>
          </div>
        </div>
        <div class="pet3d-drop pet3d-tear" aria-hidden="true"></div>
        <div class="pet3d-drop pet3d-sweat" aria-hidden="true"></div>
      </div>
    </div>`;
  }
  function ensurePet(p){
    if(!p) return null;
    if(!p.pet) p.pet = {id:'cat', food:0, fed:0, points:0, hungryAt:Date.now()};
    if(!PETS.some(x => x.id === p.pet.id)) p.pet.id = 'cat';
    // Thú cưng cũ: quy đổi điểm tiến hoá từ số lần đã cho ăn (mỗi lần 10 điểm).
    const fromFed = (p.pet.fed || 0) * PET_FEED_POINTS;
    if(typeof p.pet.points !== 'number' || p.pet.points < fromFed) p.pet.points = fromFed;
    if(typeof p.pet.hungryAt !== 'number') p.pet.hungryAt = (p.pet.food || 0) > 0 ? 0 : Date.now();
    return p.pet;
  }
  function updatePetWidget(){
    const widget = $('petWidget');
    if(!widget) return;
    const p = currentProfile();
    if(!p){ widget.classList.add('hidden'); return; }
    const pet = ensurePet(p);
    const def = petById(pet.id);
    widget.classList.remove('hidden');
    const face = $('petFace');
    if(face){
      const level = petLevel(pet);
      const formName = petFormName(def.id, level);
      face.setAttribute('aria-label', 'Thú cưng: ' + formName);
      face.title = formName + ' – bấm để chọn thú cưng khác';
      const mood = pet.food > 0 ? 'fed' : petIsSick(pet) ? 'sick' : 'hungry';
      if(face.dataset.pet !== def.id || face.dataset.mood !== mood || face.dataset.stage !== String(level)){
        face.dataset.pet = def.id;
        face.dataset.mood = mood;
        face.dataset.stage = String(level);
        face.innerHTML = petAvatarHtml(def.id, mood, level);
      }
    }
    const count = $('petFoodCount');
    if(count){ count.textContent = def.food + ' ' + pet.food; count.title = 'Thức ăn dành cho ' + def.name; }
  }
  function petCelebrate(){
    const widget = $('petWidget');
    if(!widget || widget.classList.contains('hidden')) return;
    widget.classList.remove('pet-pop');
    void widget.offsetWidth;
    widget.classList.add('pet-pop');
    widget.classList.add('pet-cheer');
    setTimeout(() => { widget.classList.remove('pet-pop'); widget.classList.remove('pet-cheer'); }, 900);
    const face = $('petFace');
    const avatar = (face && face.querySelector) ? face.querySelector('.pet3d') : null;
    if(avatar){
      avatar.classList.add('happy');
      setTimeout(() => avatar.classList.remove('happy'), 900);
    }
    const plus = document.createElement('span');
    plus.className = 'pet-plus';
    plus.textContent = '+1';
    widget.appendChild(plus);
    setTimeout(() => { if(plus.parentNode) plus.parentNode.removeChild(plus); }, 900);
  }
  function renderPetPanel(){
    const body = $('petBody');
    if(!body) return;
    const p = currentProfile();
    if(!p){ body.innerHTML = '<p class="muted">Hãy đăng nhập để chọn thú cưng cho bé.</p>'; return; }
    const pet = ensurePet(p);
    const def = petById(pet.id);
    const level = petLevel(pet);
    const formName = petFormName(pet.id, level);
    const sick = petIsSick(pet);
    const mood = pet.food > 0 ? 'fed' : sick ? 'sick' : 'hungry';
    const points = pet.points || 0;
    const inLevel = level >= PET_MAX_LEVEL ? PET_STAGE_POINTS : (points % PET_STAGE_POINTS);
    const pct = Math.round((inLevel / PET_STAGE_POINTS) * 100);
    const nextName = level < PET_MAX_LEVEL ? petFormName(pet.id, level + 1) : '';
    const flash = petEvolveFlash;
    petEvolveFlash = '';
    body.innerHTML = `
      ${flash ? `<p class="evolve-flash">${flash}</p>` : ''}
      <div class="pet-layout">
        <div class="pet-chooser">
          <p class="pet-chooser-title">Chọn bạn thú cưng <span class="pet-count">${PETS.length} bạn</span></p>
          <div class="pet-grid">${PETS.map(x => `<button type="button" class="pet-option${x.id === pet.id ? ' active' : ''}" data-pet="${x.id}" title="${escapeHtml(petFormName(x.id, 0))}">
              <span class="po-emoji" aria-hidden="true">${petAvatarHtml(x.id, 'fed', 0)}</span><span class="po-name">${escapeHtml(petFormName(x.id, 0))}</span>
            </button>`).join('')}</div>
        </div>
        <div class="pet-stage">
          <div class="pet-big" id="petBig" title="Chạm vào thú cưng để vuốt ve nhé!">${petAvatarHtml(pet.id, mood, level)}</div>
          <p class="pet-bubble">${escapeHtml(formName)} ${pet.food > 0 ? 'đang vui vẻ chờ được cho ăn!' : sick ? 'đang ốm vì đói – bé làm bài đúng để có thức ăn chăm bạn ấy nhé!' : `đang đói bụng kêu "${escapeHtml(def.sound || '')}" – bé làm bài đúng để nhận thức ăn nhé!`}</p>
          <p class="pet-tip">👆 Chạm vào thú cưng để vuốt ve – nghiêng nhẹ để ngắm bạn ấy ở góc 3D nhé!</p>
          ${sick ? '<p class="pet-sick-note">🤒 Thú cưng bị ốm đói rồi – cho ăn là khoẻ lại ngay!</p>' : ''}
          <div class="pet-stage-row"><span class="stage-badge">Cấp ${level}/${PET_MAX_LEVEL}</span><span class="stage-name">${escapeHtml(formName)}</span></div>
          <div class="pet-ladder" aria-hidden="true">${PET_LEVEL_NAMES.map((nm, i) => `<span class="ladder-step${i === level ? ' current' : ''}${i < level ? ' passed' : ''}" title="${escapeHtml(petFormName(pet.id, i))}">${i}</span>`).join('')}</div>
          <div class="bar-track stage-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          <p class="stage-note">${level >= PET_MAX_LEVEL ? `Đã đạt cấp tối đa – ${escapeHtml(formName)} (Hung thú thượng cổ) đã thức tỉnh!` : `${inLevel}/${PET_STAGE_POINTS} điểm tới cấp ${level + 1}: ${escapeHtml(nextName)}`}</p>
          <div class="pet-meter">
            <span>${def.food} Thức ăn: <strong>${pet.food}</strong></span>
            <span>🍽️ Đã cho ăn: <strong>${pet.fed}</strong></span>
            <span>⭐ Điểm tiến hoá: <strong>${points}</strong></span>
          </div>
          <button type="button" class="btn btn-primary btn-small" id="feedPetBtn"${pet.food > 0 ? '' : ' disabled'}>${pet.food > 0 ? `Cho ăn 1 ${def.food} (+${PET_FEED_POINTS} điểm)` : 'Chưa có thức ăn – hãy làm bài đúng nhé!'}</button>
        </div>
      </div>
      <p class="auth-note">Mỗi câu trả lời đúng bé nhận 1 thức ăn; mỗi lần cho ăn được ${PET_FEED_POINTS} điểm tiến hoá, đủ ${PET_STAGE_POINTS} điểm lên 1 cấp (tối đa ${PET_MAX_LEVEL} cấp). Mỗi cấp là một dạng thú mới – chọn một bạn thú cưng yêu thích ở danh sách bên trái (trên điện thoại: danh sách phía trên).</p>`;
  }
  function openPetPanel(){
    const modal = $('petModal');
    if(modal) modal.classList.remove('hidden');
    renderPetPanel();
  }
  function closePetPanel(){
    const modal = $('petModal');
    if(modal) modal.classList.add('hidden');
  }
  // Thú cưng "phản ứng" khi bé chạm vào: nhảy, lắc lư, nháy mắt, thả tim.
  let petReactTimer = null;
  function reactPet(kind){
    const big = $('petBig');
    if(!big) return;
    const avatar = (big.querySelector && big.querySelector('.pet3d')) || null;
    if(!avatar || !avatar.classList) return;
    const kinds = ['love','jump','dance','wink'];
    const sadMood = avatar.classList.contains('pet-sick') || avatar.classList.contains('pet-hungry');
    let k = kinds.indexOf(kind) >= 0 ? kind : kinds[Math.floor(Math.random() * kinds.length)];
    if(sadMood) k = 'sad';
    ['react-love','react-jump','react-dance','react-wink','react-sad'].forEach(c => avatar.classList.remove(c));
    void avatar.offsetWidth;
    avatar.classList.add('react-' + k);
    const bubble = avatar.querySelector ? avatar.querySelector('.pet3d-bubble') : null;
    const phrase = {
      love: 'Ôi thích quá! 💕',
      jump: 'Nhảy cao nào! 🎵',
      dance: 'Nhún nhảy vui ghê! 🎶',
      wink: 'Nháy mắt nè! 😉',
      sad: avatar.classList.contains('pet-sick') ? 'Khụ khụ… đói quá đi…' : 'Đói bụng quá… cho ăn với!'
    }[k] || 'Vui quá!';
    if(bubble){
      if(!bubble.dataset.base) bubble.dataset.base = bubble.textContent;
      bubble.textContent = phrase;
      bubble.classList.add('bubble-react');
    }
    if(petReactTimer) clearTimeout(petReactTimer);
    petReactTimer = setTimeout(() => {
      if(avatar.classList) ['react-love','react-jump','react-dance','react-wink','react-sad'].forEach(c => avatar.classList.remove(c));
      if(bubble){
        bubble.classList.remove('bubble-react');
        if(bubble.dataset && bubble.dataset.base) bubble.textContent = bubble.dataset.base;
      }
    }, 1400);
  }
  // Nghiêng thú cưng theo con trỏ/ngón tay để thấy chiều sâu 3D.
  function tiltPetTo(e){
    if(!e || typeof e.clientX !== 'number') return;
    const big = $('petBig');
    const avatar = big && big.querySelector ? big.querySelector('.pet3d') : null;
    if(!avatar || !avatar.getBoundingClientRect) return;
    const r = avatar.getBoundingClientRect();
    if(!r || !r.width || !r.height) return;
    const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
    const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
    avatar.classList.add('is-tilting');
    if(avatar.style && avatar.style.setProperty){
      avatar.style.setProperty('--ty', (dx * 20).toFixed(1) + 'deg');
      avatar.style.setProperty('--tx', (-dy * 14).toFixed(1) + 'deg');
      avatar.style.setProperty('--ex', (dx * 0.16).toFixed(2) + 'em');
      avatar.style.setProperty('--ey', (dy * 0.12).toFixed(2) + 'em');
    }
  }
  function resetPetTilt(){
    const big = $('petBig');
    const avatar = big && big.querySelector ? big.querySelector('.pet3d') : null;
    if(!avatar) return;
    if(avatar.classList) avatar.classList.remove('is-tilting');
    if(avatar.style && avatar.style.removeProperty){
      ['--ty','--tx','--ex','--ey'].forEach(p => avatar.style.removeProperty(p));
    }
  }
  function choosePet(id){
    const p = currentProfile();
    if(!p || !PETS.some(x => x.id === id)) return;
    const pet = ensurePet(p);
    pet.id = id;
    saveProfileDb();
    renderPetPanel();
    updatePetWidget();
    reactPet('jump');
  }
  function feedPet(){
    const p = currentProfile();
    if(!p) return;
    const pet = ensurePet(p);
    if(pet.food <= 0) return;
    const before = petLevel(pet);
    pet.food--;
    pet.fed++;
    pet.points = (pet.points || 0) + PET_FEED_POINTS;
    pet.hungryAt = pet.food > 0 ? 0 : Date.now();
    const after = petLevel(pet);
    if(after > before){
      const oldName = petFormName(pet.id, before);
      const newName = petFormName(pet.id, after);
      petEvolveFlash = after >= PET_MAX_LEVEL
        ? `🐉 Tiến hoá! ${escapeHtml(oldName)} → ${escapeHtml(newName)} (cấp ${after}): Hung thú thượng cổ đã thức tỉnh!`
        : `🎉 Tiến hoá! ${escapeHtml(oldName)} → ${escapeHtml(newName)} (cấp ${after})!`;
    }
    p.lastActiveAt = Date.now();
    saveProfileDb();
    renderPetPanel();
    updatePetWidget();
    const big = $('petBig');
    if(big){
      big.classList.add('eating');
      setTimeout(() => big.classList.remove('eating'), 750);
      if(after > before){
        big.classList.add('evolved');
        setTimeout(() => big.classList.remove('evolved'), 1700);
      }
    }
  }

  // ---------- Sao lưu / chuyển hồ sơ sang máy khác ----------
  function encodeProfileCode(acc){
    const json = JSON.stringify({type: 'btth-profile', version: 1, account: acc});
    return btoa(encodeURIComponent(json));
  }
  function decodeProfileCode(code){
    try {
      const raw = String(code || '').replace(/\s+/g, '');
      if(!raw) return null;
      const data = JSON.parse(decodeURIComponent(atob(raw)));
      if(data && data.type === 'btth-profile' && data.account && data.account.name) return data.account;
    } catch(e) { /* mã hỏng */ }
    return null;
  }
  function importProfile(acc){
    if(!acc || !acc.name || !acc.tags) return {ok:false, error:'Mã hồ sơ không hợp lệ.'};
    const id = acc.id || ('u' + Date.now().toString(36));
    if(PROFILE_DB.accounts[id] && !confirm('Hồ sơ "' + acc.name + '" đã có trên máy này. Ghi đè bằng bản khôi phục?')){
      return {ok:false, error:'Đã hủy khôi phục.'};
    }
    acc.id = id;
    if(!acc.username) acc.username = uniqueUsername(slugUsername(acc.name));
    if(!acc.pass && acc.pin){ acc.pass = acc.pin; delete acc.pin; }
    if(!acc.pet) acc.pet = {id:'cat', food:0, fed:0};
    PROFILE_DB.accounts[id] = acc;
    PROFILE_DB.activeId = id;
    saveProfileDb();
    return {ok:true};
  }
  function fallbackCopy(el, done){
    if(!el) return;
    try {
      el.removeAttribute('readonly');
      el.select();
      const ok = document.execCommand && document.execCommand('copy');
      el.setAttribute('readonly', 'readonly');
      if(ok && done) done();
    } catch(e) { /* bỏ qua */ }
  }

  // Ghi nhận kết quả 1 câu vào hồ sơ (cập nhật thay thế nếu bé làm lại câu đó).
  function recordAnswer(q, status){
    const p = currentProfile();
    if(!p || !q || !q._genKey) return;
    if(status !== 'correct' && status !== 'wrong' && status !== 'manual') return;
    if(status === 'manual' && !String(q._user || '').trim()) return;
    const recSubject = q._subject || state.subject;
    const recGrade = q._grade || state.grade;
    const key = recSubject + '|' + recGrade + '|' + q._genKey;
    const st = p.tags[key] || (p.tags[key] = {seen:0, correct:0, wrong:0, manual:0, label:'', lastAt:0});
    const prev = q._rec;
    if(!prev) st.seen++;
    else if(prev.status === 'correct') st.correct--;
    else if(prev.status === 'wrong') st.wrong--;
    else if(prev.status === 'manual') st.manual--;
    if(status === 'correct') st.correct++;
    else if(status === 'wrong') st.wrong++;
    else st.manual++;
    if(q.tag) st.label = q.tag;
    st.lastAt = Date.now();
    q._rec = {key: key, status: status};
    if(state.mode === 'week' && recSubject !== 'tu-duy' && !q._thinking){
      const wkey = recSubject + '|' + recGrade + '|' + state.week;
      const ws = p.weeks[wkey] || (p.weeks[wkey] = {seen:0, correct:0, wrong:0});
      const wprev = q._recWeek;
      if(!wprev) ws.seen++;
      else if(wprev.status === 'correct') ws.correct--;
      else if(wprev.status === 'wrong') ws.wrong--;
      if(status === 'correct') ws.correct++;
      else if(status === 'wrong') ws.wrong++;
      q._recWeek = {key: wkey, status: status};
    }
    if(status === 'correct' && !q._foodEarned){
      q._foodEarned = true;
      const pet = ensurePet(p);
      pet.food++;
      if(pet.food > 0) pet.hungryAt = 0;
      updatePetWidget();
      petCelebrate();
    }
    p.days[todayKey()] = true;
    p.lastActiveAt = Date.now();
    saveProfileDb();
    if(currentView === 'progress') renderProgress();
  }

  function recordSession(){
    const p = currentProfile();
    if(!p) return;
    const qs = state.lastQuestions || [];
    if(!qs.length) return;
    const tally = {total: qs.length, correct:0, wrong:0, manual:0};
    qs.forEach(q => {
      if(q._result === 'correct') tally.correct++;
      else if(q._result === 'wrong') tally.wrong++;
      else if(q._result === 'manual') tally.manual++;
    });
    if(!tally.correct && !tally.wrong && !tally.manual) return;
    const isThinking = qs.every(q => q._subject === 'tu-duy' || q._thinking);
    const effSubject = isThinking ? 'tu-duy' : (qs[0]._subject || state.subject);
    const effGrade = isThinking ? ((state.thinking && state.thinking.grade) || qs[0]._grade || state.grade) : (qs[0]._grade || state.grade);
    const effMode = isThinking ? 'thinking' : state.mode;
    const sig = effSubject + '|' + effMode + '|' + state.week + '|' + qs.map(q => q._result || '-').join('');
    if(p.lastSig === sig) return;
    p.lastSig = sig;
    p.sessions.unshift(Object.assign({ts: Date.now(), subject: effSubject, grade: effGrade, mode: effMode, week: state.week, topic: state.topic || ''}, tally));
    if(p.sessions.length > 60) p.sessions.length = 60;
    saveProfileDb();
  }

  function profileTotals(p){
    const totals = {seen:0, correct:0, wrong:0, manual:0, bySubject: {}};
    SUBJECT_ORDER.forEach(s => { totals.bySubject[s] = {seen:0, correct:0, wrong:0, manual:0}; });
    Object.keys(p.tags || {}).forEach(key => {
      const st = p.tags[key];
      const subj = key.split('|')[0];
      const acc = totals.bySubject[subj] || (totals.bySubject[subj] = {seen:0, correct:0, wrong:0, manual:0});
      ['seen','correct','wrong','manual'].forEach(f => {
        totals[f] += st[f] || 0;
        acc[f] += st[f] || 0;
      });
    });
    return totals;
  }
  function accuracyOf(st){
    const graded = (st.correct || 0) + (st.wrong || 0);
    return graded ? Math.round(((st.correct || 0) / graded) * 100) : 0;
  }
  function studyDays(p){ return Object.keys(p.days || {}).length; }
  function streakDays(p){
    const days = p.days || {};
    const cur = new Date();
    if(!days[todayKey(cur)]) cur.setDate(cur.getDate() - 1);
    let n = 0;
    while(days[todayKey(cur)]){ n++; cur.setDate(cur.getDate() - 1); }
    return n;
  }
  function tagParts(key){
    const parts = String(key).split('|');
    return {subject: parts[0], grade: Number(parts[1]) || state.grade, tag: parts.slice(2).join('|')};
  }
  function weakTags(p, limit){
    const rows = [];
    Object.keys(p.tags || {}).forEach(key => {
      const st = p.tags[key];
      const graded = (st.correct || 0) + (st.wrong || 0);
      if(graded < 3) return;
      const pct = accuracyOf(st);
      if(pct >= 65) return;
      const info = tagParts(key);
      rows.push(Object.assign({key, label: st.label || info.tag, correct: st.correct || 0, wrong: st.wrong || 0, graded, pct, lastAt: st.lastAt || 0}, info));
    });
    rows.sort((a, b) => a.pct - b.pct || b.graded - a.graded);
    return limit ? rows.slice(0, limit) : rows;
  }
  function lessonTitleFor(subject, tag){
    if(subject === 'tu-duy') return (THINK_META[tag] && THINK_META[tag].name) || 'Luyện tư duy';
    if(subject === 'tieng-anh'){
      const keys = (EN_GUIDES.map || {})[tag] || [];
      if(keys.length && EN_GUIDES.guides[keys[0]]) return EN_GUIDES.guides[keys[0]].title;
      return VOCAB_LABEL[tag] || '';
    }
    const lesson = lessonForTag(subject, tag);
    return lesson ? lesson.title : '';
  }
  function findTopicForTag(grade, subject, tag){
    const map = (typeof TOPIC_TAG_MAP !== 'undefined' && TOPIC_TAG_MAP[grade + '|' + subject]) || null;
    if(!map) return '';
    const topics = getTopics(grade, subject);
    for(let i=0;i<topics.length;i++){
      const entry = map[normalize(topics[i])];
      if(entry && entry.tags && entry.tags.includes(tag)) return topics[i];
    }
    return '';
  }
  function findWeekForTag(grade, subject, tag){
    const sd = getSubjectData(grade, subject);
    if(!sd) return 0;
    for(let w=1; w<=35; w++){
      const e = sd.weeks[String(w)];
      if(e && e.tags && e.tags.includes(tag)) return w;
    }
    return 0;
  }
  function weekDone(ws){
    if(!ws || ws.seen < 5) return false;
    const graded = ws.correct + ws.wrong;
    return graded > 0 && ws.correct / graded >= 0.8;
  }
  function currentWeekFor(p, subject, grade){
    let last = 0;
    for(let w=1; w<=35; w++){
      const ws = p.weeks[subject + '|' + grade + '|' + w];
      if(ws && ws.seen){
        last = w;
        if(!weekDone(ws)) return w;
      }
    }
    return last ? Math.min(35, last + 1) : 1;
  }
  function modeLabelOf(s){
    if(s.mode === 'thinking') return 'Tư duy';
    if(s.mode === 'week') return 'Tuần ' + s.week;
    if(s.mode === 'topic') return 'Chủ đề' + (s.topic ? ': ' + s.topic : '');
    if(s.mode === 'exam-hk1') return 'Ôn HK1';
    if(s.mode === 'exam-hk2') return 'Ôn HK2';
    return 'Ôn cuối năm';
  }
  function formatWhen(ts){
    const d = new Date(ts);
    return String(d.getDate()).padStart(2,'0') + '/' + String(d.getMonth()+1).padStart(2,'0') + ' ' +
      String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0');
  }

  function progressSection(title, count, inner){
    return `<div class="progress-section">
      <h3>${title}${count !== undefined && count !== '' ? ` <span class="section-count">${count}</span>` : ''}</h3>
      ${inner}
    </div>`;
  }

  function renderProgress(){
    const wrap = $('progressContent');
    if(!wrap) return;
    const meta = $('progressMeta');
    const p = currentProfile();
    if(!p){
      if(meta) meta.textContent = 'Đăng nhập để hệ thống theo dõi tiến độ và báo cáo lỗ hổng kiến thức cho bé.';
      wrap.innerHTML = `<div class="progress-empty">
        <div class="empty-icon" aria-hidden="true">🔐</div>
        <h3>Chưa đăng nhập</h3>
        <p>Tạo hồ sơ miễn phí để lưu tiến độ học, xem báo cáo và biết nên ôn gì tiếp theo.</p>
        <div class="auth-actions" style="justify-content:center;">
          <button type="button" class="mini-btn" data-pa="register">Tạo hồ sơ mới</button>
          <button type="button" class="mini-btn alt" data-pa="login">Đăng nhập</button>
        </div>
        <p class="auth-note" style="margin-top:10px;">Hồ sơ chỉ lưu trên máy này, không gửi lên mạng.</p>
      </div>`;
      return;
    }

    const totals = profileTotals(p);
    const graded = totals.correct + totals.wrong;
    const pctAll = graded ? Math.round(totals.correct / graded * 100) : 0;
    const days = studyDays(p);
    const streak = streakDays(p);
    if(meta) meta.textContent = `${p.name} • Lớp ${p.grade} • Báo cáo cập nhật tự động sau mỗi câu trả lời.`;

    const hero = `<div class="progress-hero">
      <span class="ph-avatar" aria-hidden="true">${escapeHtml(p.avatar || '🦉')}</span>
      <div>
        <h3>${escapeHtml(p.name)}</h3>
        <p>Lớp ${p.grade} • ${days} ngày học • Hồ sơ lưu trên máy này</p>
      </div>
      <span class="streak-pill">🔥 Chuỗi ${streak} ngày</span>
    </div>`;

    const stats = `<div class="stat-grid">
      <div class="stat-card"><b>${totals.seen}</b><span>Câu đã làm</span></div>
      <div class="stat-card good"><b>${totals.correct}</b><span>Đúng</span></div>
      <div class="stat-card bad"><b>${totals.wrong}</b><span>Sai</span></div>
      <div class="stat-card"><b>${pctAll}%</b><span>Chính xác</span></div>
      <div class="stat-card warn"><b>${days}</b><span>Ngày học</span></div>
      <div class="stat-card"><b>${p.sessions.length}</b><span>Lượt làm đề</span></div>
    </div>`;

    const subjectBars = `<div class="subject-bars">${SUBJECT_ORDER.map(s => {
      const st = totals.bySubject[s] || {seen:0, correct:0, wrong:0};
      const g = st.correct + st.wrong;
      const pc = g ? Math.round(st.correct / g * 100) : 0;
      const cls = !g ? 'low' : pc >= 80 ? '' : pc >= 50 ? 'mid' : 'low';
      return `<div class="subject-bar">
        <div class="subject-bar-head"><span>${escapeHtml(SUBJECTS[s] || s)}</span><em>${g ? pc + '% đúng' : 'chưa làm'}</em></div>
        <div class="bar-track"><div class="bar-fill ${cls}" style="width:${g ? pc : 0}%"></div></div>
        <p>${st.seen} câu • ${st.correct} đúng • ${st.wrong} sai</p>
      </div>`;
    }).join('')}</div>`;

    // Lộ trình học theo tuần cho môn đang chọn
    const subject = state.subject;
    const grade = state.grade;
    const curWeek = currentWeekFor(p, subject, grade);
    const chips = [];
    for(let w=1; w<=35; w++){
      const ws = p.weeks[subject + '|' + grade + '|' + w];
      const done = weekDone(ws);
      const learning = !done && ws && ws.seen;
      chips.push(`<button type="button" class="week-chip${done ? ' done' : ''}${learning ? ' learning' : ''}${w === curWeek ? ' current' : ''}"
        data-pa="week" data-week="${w}" data-subject="${subject}" data-grade="${grade}"
        title="Tuần ${w}${done ? ' – đã hoàn thành' : learning ? ' – đang học' : ' – chưa học'}">${w}<small>${done ? '✓' : learning ? '…' : '·'}</small></button>`);
    }
    const path = `<div class="path-head">
        <span class="muted" style="margin:0;">Đang xem: <strong>${escapeHtml(SUBJECTS[subject] || subject)} • Lớp ${grade}</strong></span>
        <span class="path-legend"><span><i style="background:#2bb3a3;"></i>Xong</span><span><i style="background:#f2b223;"></i>Đang học</span><span><i style="background:#e6e0d4;"></i>Chưa học</span></span>
      </div>
      <div class="path-grid">${chips.join('')}</div>
      <p class="season-note">Mốc: Học kỳ 1 = tuần 1–18 • Học kỳ 2 = tuần 19–35. Bấm vào tuần để luyện ngay tuần đó.</p>`;

    // Lỗ hổng tri thức
    const weak = weakTags(p, 8);
    const gapRows = weak.length ? `<div class="gap-list">${weak.map(w => `<div class="gap-row">
        <div class="gap-info"><strong>${escapeHtml(w.label)}</strong><span>${escapeHtml(SUBJECTS[w.subject] || w.subject)} • Lớp ${w.grade} • đúng ${w.correct}/${w.graded}</span></div>
        <div class="gap-bar"><i style="width:${w.pct}%"></i></div>
        <span class="gap-pct">${w.pct}%</span>
        <button type="button" class="mini-btn" data-pa="practice" data-subject="${w.subject}" data-grade="${w.grade}" data-tag="${escapeHtml(w.tag)}">Luyện ngay</button>
      </div>`).join('')}</div>`
      : `<p class="muted">${graded ? 'Chưa phát hiện lỗ hổng nào (cần ít nhất 3 câu/mảng kiến thức để đánh giá).' : 'Chưa có dữ liệu – hãy làm vài bài tập trước nhé.'}</p>`;

    // Gợi ý nên học gì
    let suggestions;
    if(weak.length){
      suggestions = weak.slice(0, 3).map(w => {
        const title = lessonTitleFor(w.subject, w.tag);
        const topic = findTopicForTag(w.grade, w.subject, w.tag);
        const week = findWeekForTag(w.grade, w.subject, w.tag);
        const where = topic ? `Chủ đề: ${topic}` : week ? `Tuần ${week}` : '';
        return `<div class="suggest-card">
          <h4>${escapeHtml(title || w.label)}</h4>
          <p class="suggest-reason">Chỉ đúng ${w.pct}% (${w.correct}/${w.graded} câu) – nên ôn lại.</p>
          <p>${escapeHtml(SUBJECTS[w.subject] || w.subject)} • Lớp ${w.grade}${where ? ' • ' + escapeHtml(where) : ''}</p>
          <div class="suggest-actions">
            <button type="button" class="mini-btn" data-pa="practice" data-subject="${w.subject}" data-grade="${w.grade}" data-tag="${escapeHtml(w.tag)}">Luyện ngay</button>
            <button type="button" class="mini-btn alt" data-pa="lesson" data-subject="${w.subject}" data-grade="${w.grade}" data-tag="${escapeHtml(w.tag)}">Xem bài học</button>
          </div>
        </div>`;
      }).join('');
    } else {
      const title = getWeekEntry(grade, subject, curWeek) || {};
      suggestions = `<div class="suggest-card">
        <h4>${graded ? 'Học tiếp tuần ' + curWeek : 'Bắt đầu tuần 1'}</h4>
        <p class="suggest-reason">${graded ? 'Chưa thấy lỗ hổng – đi tiếp lộ trình để học kiến thức mới.' : 'Chưa có dữ liệu – làm một đề ngắn để hệ thống bắt đầu theo dõi.'}</p>
        <p>${escapeHtml(SUBJECTS[subject] || subject)} • Lớp ${grade}${title.topic ? ' • ' + escapeHtml(title.topic) : ''}</p>
        <div class="suggest-actions">
          <button type="button" class="mini-btn" data-pa="week" data-week="${curWeek}" data-subject="${subject}" data-grade="${grade}">Luyện tuần ${curWeek}</button>
          <button type="button" class="mini-btn alt" data-pa="lesson" data-subject="${subject}" data-grade="${grade}" data-tag="">Xem bài học</button>
        </div>
      </div>`;
    }

    // Lịch sử gần đây
    const sessions = (p.sessions || []).slice(0, 8);
    const sessionList = sessions.length ? `<div class="session-list">${sessions.map(s => {
      const g = s.correct + s.wrong;
      const pc = g ? Math.round(s.correct / g * 100) : 0;
      return `<div class="session-row">
        <time>${formatWhen(s.ts)}</time>
        <span class="sr-subject">${escapeHtml(SUBJECTS[s.subject] || s.subject)} • Lớp ${s.grade}</span>
        <span>${escapeHtml(modeLabelOf(s))}</span>
        <span class="sr-score${g && pc < 50 ? ' bad' : ''}">${s.correct}/${g} đúng${g ? ' (' + pc + '%)' : ''}</span>
      </div>`;
    }).join('')}</div>` : '<p class="muted">Chưa có lượt làm đề nào. Hãy tạo bài tập và bấm "Chấm tất cả" để lưu lịch sử.</p>';

    const manage = `<div class="auth-actions">
      <button type="button" class="mini-btn alt" data-pa="backup">📦 Mã hồ sơ</button>
      <button type="button" class="mini-btn alt" data-pa="switch">Đổi hồ sơ</button>
      <button type="button" class="mini-btn" data-pa="logout">Đăng xuất</button>
    </div>`;

    wrap.innerHTML = hero + stats +
      progressSection('Điểm theo môn', '', subjectBars) +
      progressSection('Lộ trình học', '35 tuần', path) +
      progressSection('Lỗ hổng tri thức', weak.length ? weak.length + ' mảng cần ôn' : '', gapRows) +
      progressSection('Nên học gì tiếp', '', `<div class="suggest-list">${suggestions}</div>`) +
      progressSection('Lịch sử làm đề', sessions.length ? sessions.length + ' lượt gần nhất' : '', sessionList) +
      manage;
  }

  function updateAccountUI(){
    const btn = $('accountBtn');
    const p = currentProfile();
    if(btn){
      if(p){
        btn.innerHTML = `<span class="account-avatar" aria-hidden="true">${escapeHtml(p.avatar || '🦉')}</span><span class="account-name">${escapeHtml(p.name)}</span><span class="account-grade">Lớp ${p.grade}</span>`;
        btn.classList.add('signed-in');
        btn.setAttribute('aria-label', 'Hồ sơ của ' + p.name);
      } else {
        btn.textContent = '👤 Đăng nhập';
        btn.classList.remove('signed-in');
        btn.setAttribute('aria-label', 'Đăng nhập hồ sơ học tập');
      }
    }
    const nameInput = $('studentName');
    if(nameInput && p) nameInput.value = p.name;
    updatePetWidget();
  }

  function openAccountModal(mode){
    authMode = mode || (currentProfile() ? 'profile' : 'login');
    authAvatar = (currentProfile() && currentProfile().avatar) || '🦉';
    const modal = $('accountModal');
    if(modal) modal.classList.remove('hidden');
    renderAccountModal();
  }
  function closeAccountModal(){
    const modal = $('accountModal');
    if(modal) modal.classList.add('hidden');
  }

  function renderAccountModal(){
    const body = $('accountBody');
    if(!body) return;
    const p = currentProfile();
    if(authMode === 'profile' && p){
      body.innerHTML = `<div class="profile-chip">
          <span class="big-avatar" aria-hidden="true">${escapeHtml(p.avatar || '🦉')}</span>
          <div><h3>${escapeHtml(p.name)}</h3><p>Lớp ${p.grade} • ${studyDays(p)} ngày học • ${Object.keys(p.tags || {}).length} mảng kiến thức đã luyện</p></div>
        </div>
        <div class="auth-actions">
          <button type="button" class="mini-btn" data-auth="progress">Xem báo cáo tiến độ</button>
          <button type="button" class="mini-btn alt" data-auth="switch">Đổi hồ sơ</button>
          <button type="button" class="mini-btn alt" data-auth="backup">📦 Sao lưu / chuyển máy</button>
          <button type="button" class="mini-btn" data-auth="logout">Đăng xuất</button>
          <button type="button" class="mini-btn" data-auth="delete">Xóa hồ sơ</button>
        </div>
        <p class="auth-note" style="margin-top:12px;">Hồ sơ lưu trên máy này. Xóa dữ liệu trình duyệt sẽ mất tiến độ học.</p>`;
      return;
    }
    if(authMode === 'backup' && p){
      const code = encodeProfileCode(p);
      body.innerHTML = `<p class="auth-note">Mã hồ sơ chứa toàn bộ tiến độ của <strong>${escapeHtml(p.name)}</strong>. Dán mã này vào máy khác (qua Zalo, ghi chú…) rồi chọn "Đăng nhập bằng mã hồ sơ" để học tiếp.</p>
        <label class="auth-field">Mã hồ sơ của ${escapeHtml(p.name)}
          <textarea id="backupCode" rows="5" readonly>${escapeHtml(code)}</textarea>
        </label>
        <div class="auth-actions">
          <button type="button" class="mini-btn" id="copyCodeBtn" data-auth="copy-code">Sao chép mã</button>
          <button type="button" class="mini-btn alt" data-auth="restore">Đăng nhập bằng mã khác</button>
        </div>
        <p class="auth-note">Chỉ chia sẻ mã này với người thân – ai có mã đều xem được tiến độ học.</p>`;
      return;
    }
    if(authMode === 'restore'){
      body.innerHTML = `<div class="auth-form">
          <label class="auth-field">Dán mã hồ sơ
            <textarea id="restoreText" rows="5" placeholder="Dán mã hồ sơ đã sao chép từ máy khác…"></textarea>
          </label>
          <p class="auth-error hidden" id="authError"></p>
          <div class="auth-actions">
            <button type="button" class="btn btn-primary btn-small" data-auth="do-restore">Đăng nhập</button>
            <button type="button" class="mini-btn" data-auth="tab-login">Quay lại</button>
          </div>
          <p class="auth-note">Mã hồ sơ lấy từ nút "📦 Sao lưu / chuyển máy" trong trang hồ sơ trên máy đã có tài khoản.</p>
        </div>`;
      return;
    }
    if(authMode === 'reset'){
      const prefill = p ? escapeHtml(p.username || '') : '';
      body.innerHTML = `<div class="auth-tabs">
          <button type="button" class="auth-tab" data-auth="tab-login">Đăng nhập</button>
          <button type="button" class="auth-tab" data-auth="tab-register">Tạo tài khoản</button>
        </div>
        <div class="auth-form">
          <p class="auth-note">Nhập tên đăng nhập cần đặt lại mật khẩu. Vì dữ liệu chỉ lưu trên máy này nên bạn có thể tự đặt mật khẩu mới.</p>
          <label class="auth-field">Tên đăng nhập
            <input id="resetUser" type="text" maxlength="20" placeholder="Ví dụ: minh-an" value="${prefill}" autocapitalize="none" />
          </label>
          <div class="auth-row">
            <label class="auth-field">Mật khẩu mới
              <input id="resetPass" type="password" maxlength="30" placeholder="Ít nhất 4 ký tự" />
            </label>
            <label class="auth-field">Nhập lại
              <input id="resetPass2" type="password" maxlength="30" placeholder="••••" />
            </label>
          </div>
          <p class="auth-error hidden" id="authError"></p>
          <div class="auth-actions">
            <button type="button" class="btn btn-primary btn-small" data-auth="do-reset">Đặt lại mật khẩu</button>
            <button type="button" class="mini-btn" data-auth="tab-login">Quay lại</button>
          </div>
        </div>`;
      return;
    }
    if(authMode === 'register'){
      body.innerHTML = `<div class="auth-tabs">
          <button type="button" class="auth-tab" data-auth="tab-login">Đăng nhập</button>
          <button type="button" class="auth-tab active" data-auth="tab-register">Tạo tài khoản</button>
        </div>
        <div class="auth-form">
          <div class="auth-row">
            <label class="auth-field">Tên đăng nhập
              <input id="regUser" type="text" maxlength="20" placeholder="Ví dụ: minh-an" autocomplete="username" autocapitalize="none" />
            </label>
            <label class="auth-field">Lớp
              <select id="regGrade">${[1,2,3,4,5].map(g => `<option value="${g}"${g === state.grade ? ' selected' : ''}>Lớp ${g}</option>`).join('')}</select>
            </label>
          </div>
          <label class="auth-field">Tên của bé
            <input id="regName" type="text" maxlength="24" placeholder="Ví dụ: Minh An" autocomplete="off" />
          </label>
          <div class="auth-row">
            <label class="auth-field">Mật khẩu
              <input id="regPass" type="password" maxlength="30" placeholder="Ít nhất 4 ký tự" autocomplete="new-password" />
            </label>
            <label class="auth-field">Nhập lại mật khẩu
              <input id="regPass2" type="password" maxlength="30" placeholder="••••" autocomplete="new-password" />
            </label>
          </div>
          <div class="auth-field">Ảnh đại diện
            <div class="avatar-pick">${AVATARS.map(a => `<button type="button" class="avatar-option${a === authAvatar ? ' active' : ''}" data-avatar="${a}">${a}</button>`).join('')}</div>
          </div>
          <p class="auth-error hidden" id="authError"></p>
          <div class="auth-actions">
            <button type="button" class="btn btn-primary btn-small" data-auth="do-register">Tạo tài khoản</button>
          </div>
          <p class="auth-note">Tài khoản được lưu trên chính máy này (trình duyệt), không gửi lên mạng. Hãy ghi nhớ tên đăng nhập và mật khẩu của bé.</p>
        </div>`;
      return;
    }
    const accounts = Object.values(PROFILE_DB.accounts);
    body.innerHTML = `<div class="auth-tabs">
        <button type="button" class="auth-tab active" data-auth="tab-login">Đăng nhập</button>
        <button type="button" class="auth-tab" data-auth="tab-register">Tạo tài khoản</button>
      </div>
      <div class="auth-form">
        <label class="auth-field">Tên đăng nhập
          <input id="loginUser" type="text" maxlength="20" placeholder="Ví dụ: minh-an" autocomplete="username" autocapitalize="none" />
        </label>
        <label class="auth-field">Mật khẩu
          <input id="loginPass" type="password" maxlength="30" placeholder="••••" autocomplete="current-password" />
        </label>
        <p class="auth-error hidden" id="authError"></p>
        <div class="auth-actions"><button type="button" class="btn btn-primary btn-small" data-auth="do-login">Đăng nhập</button></div>
        ${accounts.length ? `<p class="auth-note">Tài khoản có trên máy này: ${accounts.map(a => `<button type="button" class="link-btn" data-auth="fill-user" data-user="${escapeHtml(a.username || '')}">${escapeHtml(a.username || '')}</button>`).join(', ')}</p>` : ''}
        <p class="auth-note"><button type="button" class="link-btn" data-auth="reset">Quên mật khẩu?</button></p>
        <div class="auth-actions"><button type="button" class="mini-btn" data-auth="restore">📥 Đăng nhập bằng mã hồ sơ</button></div>
      </div>`;
  }

  function showAuthError(msg){
    const el = $('authError');
    if(!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
  }

  function handleAuthAction(action, el){
    if(action === 'tab-login'){ authMode = 'login'; renderAccountModal(); }
    else if(action === 'tab-register'){ authMode = 'register'; renderAccountModal(); }
    else if(action === 'fill-user'){
      const u = $('loginUser');
      if(u) u.value = el.getAttribute('data-user') || '';
      const pw = $('loginPass');
      if(pw && pw.focus) pw.focus();
    }
    else if(action === 'do-login'){
      const userEl = $('loginUser'), passEl = $('loginPass');
      const res = loginProfile(userEl ? userEl.value : '', passEl ? passEl.value : '');
      if(!res.ok){ showAuthError(res.error); return; }
      closeAccountModal(); updateAccountUI(); renderProgress();
    }
    else if(action === 'do-register'){
      const nameEl = $('regName'), userEl = $('regUser'), gradeEl = $('regGrade'), passEl = $('regPass'), pass2El = $('regPass2');
      const pass = passEl ? passEl.value : '';
      if(pass2El && pass2El.value !== pass){ showAuthError('Hai lần nhập mật khẩu chưa giống nhau.'); return; }
      const res = createProfile(nameEl ? nameEl.value : '', userEl ? userEl.value : '', pass, gradeEl ? gradeEl.value : state.grade, authAvatar);
      if(!res.ok){ showAuthError(res.error); return; }
      closeAccountModal(); updateAccountUI(); renderProgress();
    }
    else if(action === 'logout'){
      logoutProfile(); closeAccountModal(); updateAccountUI(); renderProgress();
    }
    else if(action === 'delete'){
      const cur = currentProfile();
      if(cur && confirm('Xóa hồ sơ "' + cur.name + '" và toàn bộ tiến độ? Không hoàn tác được.')){
        deleteProfile(cur.id);
        closeAccountModal(); updateAccountUI(); renderProgress();
      }
    }
    else if(action === 'switch'){
      authMode = 'login';
      renderAccountModal();
    }
    else if(action === 'progress'){
      closeAccountModal();
      switchView('progress');
    }
    else if(action === 'backup'){ authMode = 'backup'; renderAccountModal(); }
    else if(action === 'restore'){ authMode = 'restore'; renderAccountModal(); }
    else if(action === 'reset'){ authMode = 'reset'; renderAccountModal(); }
    else if(action === 'do-reset'){
      const userEl = $('resetUser'), passEl = $('resetPass'), pass2El = $('resetPass2');
      const username = userEl ? String(userEl.value || '').trim().toLowerCase() : '';
      const pass = passEl ? passEl.value : '';
      const acc = Object.values(PROFILE_DB.accounts).find(a => String(a.username || '').toLowerCase() === username);
      if(!acc){ showAuthError('Không tìm thấy tài khoản có tên đăng nhập này trên máy.'); return; }
      if(pass.length < 4){ showAuthError('Mật khẩu mới cần ít nhất 4 ký tự.'); return; }
      if(pass2El && pass2El.value !== pass){ showAuthError('Hai lần nhập mật khẩu chưa giống nhau.'); return; }
      acc.pass = passHash(pass);
      PROFILE_DB.activeId = acc.id;
      acc.lastActiveAt = Date.now();
      saveProfileDb();
      closeAccountModal(); updateAccountUI(); renderProgress();
    }
    else if(action === 'copy-code'){
      const ta = $('backupCode');
      const done = () => { const btn = $('copyCodeBtn'); if(btn) btn.textContent = 'Đã sao chép ✓'; };
      if(ta && navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(ta.value).then(done, () => fallbackCopy(ta, done));
      } else fallbackCopy(ta, done);
    }
    else if(action === 'do-restore'){
      const ta = $('restoreText');
      const acc = decodeProfileCode(ta ? ta.value : '');
      if(!acc){ showAuthError('Mã hồ sơ không hợp lệ. Bé kiểm tra lại nhé.'); return; }
      const res = importProfile(acc);
      if(!res.ok){ if(res.error !== 'Đã hủy khôi phục.') showAuthError(res.error); return; }
      closeAccountModal(); updateAccountUI(); renderProgress();
    }
  }

  function gotoWeek(week, subject){
    if(subject) $('subjectSelect').value = subject;
    $('modeSelect').value = 'week';
    $('weekInput').value = String(week);
    $('weekRange').value = String(week);
    readControls();
    syncModeUI();
    syncWeekUI();
    regenerate();
  }
  function quickPractice(subject, grade, tag){
    if(subject === 'tu-duy'){
      state.grade = clamp(parseInt(grade, 10) || state.grade, 1, 5);
      startThinking({grade: state.grade, tag: tag || '', count: Math.max(state.thinking.count || 10, 10)});
      return;
    }
    state.paperKind = 'subject';
    $('gradeSelect').value = String(grade);
    $('subjectSelect').value = subject;
    const topic = tag ? findTopicForTag(grade, subject, tag) : '';
    if(topic){
      $('modeSelect').value = 'topic';
      readControls();
      refreshTopicOptions();
      $('topicSelect').value = topic;
      readControls();
      syncModeUI();
    } else {
      const wk = tag ? findWeekForTag(grade, subject, tag) : 0;
      $('modeSelect').value = 'week';
      $('weekInput').value = String(wk || state.week);
      $('weekRange').value = String(wk || state.week);
      readControls();
      syncModeUI();
      syncWeekUI();
    }
    regenerate();
  }
  function openLessonFor(subject, grade, tag){
    if(subject === 'tu-duy'){
      const meta = THINK_META[tag];
      openThinkingGuide(meta ? meta.group : 'mix');
      return;
    }
    $('gradeSelect').value = String(grade);
    $('subjectSelect').value = subject;
    const topic = tag ? findTopicForTag(grade, subject, tag) : '';
    if(topic){
      $('modeSelect').value = 'topic';
      readControls();
      refreshTopicOptions();
      $('topicSelect').value = topic;
    } else {
      const wk = tag ? findWeekForTag(grade, subject, tag) : 0;
      $('modeSelect').value = 'week';
      $('weekInput').value = String(wk || state.week);
      $('weekRange').value = String(wk || state.week);
    }
    readControls();
    syncModeUI();
    syncWeekUI();
    switchView('lesson');
    const card = $('lessonCard');
    if(card && card.scrollIntoView) card.scrollIntoView({behavior:'smooth', block:'start'});
  }
  function handleProgressAction(action, el){
    if(action === 'login') openAccountModal('login');
    else if(action === 'register') openAccountModal('register');
    else if(action === 'logout'){ logoutProfile(); updateAccountUI(); renderProgress(); }
    else if(action === 'switch') openAccountModal('login');
    else if(action === 'backup') openAccountModal('backup');
    else if(action === 'practice') quickPractice(el.getAttribute('data-subject') || state.subject, Number(el.getAttribute('data-grade')) || state.grade, el.getAttribute('data-tag') || '');
    else if(action === 'lesson') openLessonFor(el.getAttribute('data-subject') || state.subject, Number(el.getAttribute('data-grade')) || state.grade, el.getAttribute('data-tag') || '');
    else if(action === 'week') gotoWeek(Number(el.getAttribute('data-week')) || 1, el.getAttribute('data-subject') || state.subject);
  }

  function setTodayDate(){
    const el = $('todayDate');
    if(!el) return;
    const d = new Date();
    const dd = String(d.getDate()).padStart(2,'0');
    const mm = String(d.getMonth()+1).padStart(2,'0');
    const yyyy = d.getFullYear();
    el.textContent = `${dd}/${mm}/${yyyy}`;
  }

  function init(){
    bind();
    setTodayDate();
    readControls();
    refreshTopicOptions();
    syncModeUI();
    syncWeekUI();
    // generate an initial worksheet matching the default selection (grade 2, toan, week 27)
    renderWorksheet();
    renderVocabPanel();
    renderLesson();
    loadProfileDb();
    updateAccountUI();
    renderProgress();
    renderThinkingView();
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
