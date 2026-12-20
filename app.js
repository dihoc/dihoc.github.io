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

  // ---------- Generate worksheet ----------
  function generateQuestions(){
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
    return {questions, focus};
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
    let correct=0, wrong=0, manual=0;
    const wrongTags = {};
    questions.forEach(q => {
      if(q._result === 'correct') correct++;
      else if(q._result === 'wrong') { wrong++; const tag=q.tag||q.skill||'Kiến thức chung'; wrongTags[tag]=(wrongTags[tag]||0)+1; }
      else manual++;
    });
    renderResultPanel(correct, wrong, manual, questions.length, wrongTags, quiet);
  }

  function renderResultPanel(correct, wrong, manual, total, wrongTags, quiet){
    const panel = $('resultPanel');
    panel.classList.add('show');
    const graded = correct + wrong;
    const percent = graded > 0 ? Math.round((correct / total) * 100) : 0;

    $('scorePercent').textContent = percent + '%';
    $('scoreInline').textContent = String(correct);
    $('statCorrect').textContent = String(correct);
    $('statWrong').textContent = String(wrong);
    $('statManual').textContent = String(manual);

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
      title = 'Đã chấm phần tự động ⏳';
      line = `Bé làm đúng ${correct}/${graded} câu chấm tự động, chưa sai câu nào. Còn ${manual} câu tự luận cần phụ huynh bấm "Đúng/Chưa đúng" để có kết quả đầy đủ.`;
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
    if(manual > 0 && graded > 0 && !(wrong === 0 && manual > 0)) line += ` Có ${manual} câu cần phụ huynh xác nhận thêm.`;
    $('resultTitle').textContent = title;
    $('resultLine').textContent = line;

    // advice
    const adviceList = $('adviceList');
    adviceList.innerHTML = '';
    const entries = Object.entries(wrongTags).sort((a,b)=>b[1]-a[1]);
    if(entries.length === 0 && wrong === 0){
      $('adviceText').textContent = manual > 0
        ? 'Chưa có câu sai nào được ghi nhận. Phụ huynh xác nhận các câu tự luận để có nhận xét chính xác hơn.'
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
    lines.push(`Đúng: ${correct} | Sai: ${wrong} | Cần phụ huynh chấm: ${manual}`);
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
    const week = findWeekForTag(grade, subject, tag);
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
        <button type="button" class="mini-btn" data-action="open-lesson" data-index="${q._idx || 0}">📖 Mở bài học</button>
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

    const modeLabel = mode==='week' ? `Tuần ${week}` : mode==='topic' ? `Chủ đề: ${state.topic}` : mode==='exam-hk1' ? 'Ôn thi Học kỳ 1' : mode==='exam-hk2' ? 'Ôn thi Học kỳ 2' : 'Ôn cuối năm';
    const subName = SUBJECTS[subject] || subject;
    $('paperSub').textContent = `${GRADE_NAMES[grade]} • ${subName} • ${modeLabel}`;
    $('focusText').textContent = focus;
    $('worksheetMeta').textContent = `${GRADE_NAMES[grade]} • ${subName} • ${modeLabel} • ${questions.length} câu`;
    $('totalScore').textContent = String(questions.length);
    $('scoreInline').textContent = '____';

    const list = $('questionList');
    list.innerHTML = '';
    questions.forEach((q, i) => {
      const li = document.createElement('li');
      li.className = 'question-item';
      li.dataset.index = String(i);
      const manual = isManualQuestion(q);
      q._idx = i;
      li.innerHTML = `
        <p class="q-text">${escapeHtml(q.text)}</p>
        <span class="q-tag">${escapeHtml(q.tag || '')}</span>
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
        <div class="q-answer"><span class="ans-label">Đáp án / gợi ý:</span> ${escapeHtml(q.answer || '—')}</div>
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
    const startPracticeBtn = $('startPracticeBtn');
    if(startPracticeBtn) startPracticeBtn.addEventListener('click', regenerate);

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
        openLessonFor(q && q._subject ? q._subject : state.subject, q && q._grade ? q._grade : state.grade, q ? q._genKey : '');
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
        programBlock(subject, state.grade)
      ];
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
    const tabs = {lesson: 'tabLesson', exercise: 'tabExercise', progress: 'tabProgress'};
    const panels = {lesson: 'lessonView', exercise: 'exerciseView', progress: 'progressView'};
    Object.keys(tabs).forEach(v => {
      const tab = $(tabs[v]);
      const panel = $(panels[v]);
      const on = v === view;
      if(tab){ tab.classList.toggle('active', on); tab.setAttribute('aria-selected', String(on)); }
      if(panel) panel.classList.toggle('hidden', !on);
    });
    currentView = view;
    if(view === 'progress') renderProgress();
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
  const SUBJECT_ORDER = ['toan', 'tieng-viet', 'tieng-anh'];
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
    const key = state.subject + '|' + state.grade + '|' + q._genKey;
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
    if(state.mode === 'week'){
      const wkey = state.subject + '|' + state.grade + '|' + state.week;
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
    const sig = state.subject + '|' + state.mode + '|' + state.week + '|' + qs.map(q => q._result || '-').join('');
    if(p.lastSig === sig) return;
    p.lastSig = sig;
    p.sessions.unshift(Object.assign({ts: Date.now(), subject: state.subject, grade: state.grade, mode: state.mode, week: state.week, topic: state.topic || ''}, tally));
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
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
