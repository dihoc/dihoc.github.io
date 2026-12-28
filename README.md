# Bài Tập Tiểu Học

Ứng dụng web tĩnh hỗ trợ học tập cho học sinh tiểu học (lớp 1–5), bám sát Chương trình GDPT 2026 (Chương trình GDPT 2018 được sửa đổi, bổ sung theo Thông tư 101/2026/TT-BGDĐT).

## Tính năng

- **3 môn học:** Toán, Tiếng Việt, Tiếng Anh – đủ 35 tuần học cho cả 5 khối lớp.
- **Bài học** và **Bài tập** tách riêng thành hai thẻ: bài học có mục tiêu, quy tắc, ví dụ mẫu, lỗi thường gặp, mẹo nhớ; bài tập sinh đề ngẫu nhiên theo tuần, chủ đề hoặc kỳ thi (giữa kì, cuối kì, cuối năm).
- **Tư duy – thử thách trí óc (thẻ "Tư duy"):** đề thử thách riêng gồm 6 nhóm kỹ năng (quy luật & dãy số, suy luận logic, toán tư duy, hình học & không gian, tư duy ngôn ngữ, tư duy tiếng Anh) với 45 dạng bài cho lớp 1–5, 3 mức Khám phá – Suy luận – Thử thách; mỗi câu có gợi ý và **cách giải từng bước (không lộ đáp án)**, khi xem đáp án có **lời giải thích vì sao**.
- **Tăng tư duy trong mọi đề & bài học:** mỗi đề Toán / Tiếng Việt / Tiếng Anh tự ghép thêm 2–3 câu thử thách vận dụng ở cuối đề (chấm tự động, ghi vào môn Tư duy); mỗi bài học có khối **"Thử thách tư duy – Vận dụng & lập luận"** với câu hỏi mở và nút mở nhanh đề tư duy cùng nhóm.
- **Hồ sơ học tập:** đăng ký / đăng nhập bằng **tên đăng nhập + mật khẩu** (nhiều tài khoản trên cùng máy, kèm tên bé, lớp, ảnh đại diện), dữ liệu lưu trong trình duyệt; có thể **chuyển hồ sơ sang máy khác bằng mã hồ sơ** (sao lưu rồi dán mã để đăng nhập trên điện thoại/máy tính khác).
- **Thú cưng học tập:** mỗi câu trả lời đúng nhận 1 thức ăn; bé chọn 1 trong 13 thú cưng 3D hoạt hình (mèo, cún, thỏ, gấu trúc, rồng lửa…), vuốt ve để thú cưng nghiêng 3D, nhảy, thả tim, nhún nhảy, nháy mắt; thú cưng có cảm xúc vui – đói – ốm rõ rệt và tiến hoá qua 10 cấp, mỗi cấp là một dạng khác hẳn về tên gọi, màu lông và đặc điểm (sừng, cánh, bờm, lửa…).
- **Báo cáo tiến độ (thẻ "Tiến độ"):** điểm theo từng môn (kể cả Tư duy), lộ trình 35 tuần (tuần đã xong / đang học / chưa học), danh sách **lỗ hổng tri thức** (mảng kiến thức đúng dưới 65%), **gợi ý nên học gì tiếp** và lịch sử các lượt làm đề; lỗ hổng tư duy có nút luyện tập trung đúng dạng bài.
- **Tự chấm điểm:** nộp từng câu hoặc chấm tất cả, hiển thị điểm % và gợi ý phần cần ôn lại; câu tự luận có nút chấm thủ công cho phụ huynh.
- **Học tiếng Anh:** từ vựng theo chủ đề, mẫu câu trọng tâm, giải thích cách ghép câu, phát âm bằng Web Speech API.
- **Tiện ích:** in / lưu PDF, chia sẻ qua Zalo hoặc Web Share.
- **Hoạt động offline** – không cần cài đặt, không cần máy chủ.

## Cách dùng

Mở trực tiếp `index.html` bằng trình duyệt (Chrome, Edge, Firefox, Safari). Không cần build hay cài đặt phụ thuộc.

> **Lưu ý dữ liệu:** hồ sơ và tiến độ học được lưu trong `localStorage` của trình duyệt trên chính máy đang dùng — không có máy chủ, không gửi lên mạng. Mở bằng `file://` một số trình duyệt có thể không lưu lâu dài; nên dùng địa chỉ HTTPS (ví dụ GitHub Pages) hoặc chạy qua web server cục bộ. Xóa dữ liệu trình duyệt sẽ xóa tiến độ.

## Cấu trúc

```
ung-dung-bai-tap-tieu-hoc/
├── index.html            # Giao diện chính
├── styles.css            # CSS (giao diện, in ấn, responsive)
├── app.js                # Logic: điều hướng, sinh đề, chấm điểm, chia sẻ
└── data/
    ├── curriculum.js     # Chương trình học, chủ đề, tuần, kỳ thi
    ├── topic-map.js      # Ánh xạ chủ đề → thẻ kiến thức
    ├── lessons-math.js   # Kho bài học Toán
    ├── lessons-vi.js     # Kho bài học Tiếng Việt
    └── lessons-en.js     # Hướng dẫn ghép câu tiếng Anh
```

## Chương trình GDPT 2026

- Tiếng Anh là Ngoại ngữ 1 bắt buộc từ lớp 1 đến lớp 5 (70 tiết/năm lớp 1–2; 140 tiết/năm lớp 3–5); các ngoại ngữ khác được học từ lớp 3.
- Dạy học 2 buổi/ngày, tối đa 7 tiết/ngày, mỗi tiết 35 phút.
- Số tiết/năm: Tiếng Việt 420/350/245/245/245; Toán 105/175/175/175/175 (lớp 1–5).
- Ứng dụng tạo đề ngẫu nhiên để luyện tập, không thay thế sách giáo khoa.
