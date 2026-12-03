# Prototype Feedback Note — 2A202603552
> Trạng thái: HOÀN THIỆN — ghi từ phiên kiểm thử thực tế với VuDinhDang.

Người điều phối: Nguyễn Thị Thùy Dung. Mã học viên: 2A202603552.

## 1. Session Information

- Interviewer: Nguyễn Thị Thùy Dung
- Tester ID: VuDinhDang
- Tester Context: Sinh viên đang theo dõi nhiều việc học/thực tập, quen lưu nhanh vào Zalo Cloud, Notes và email (kế thừa phỏng vấn ngày 17).
- Nguồn tham chiếu phỏng vấn ngày 17: [repository ngày 17](https://github.com/Dunnguyn/K5-Track1-Day17-NguyenThiThuyDung)
- Ngày giờ kiểm thử: 03/12/2026
- Thứ tự trải nghiệm: A → B → C
- Relevant Context Question: "Gần đây bạn có lần nào lưu một việc rồi sau đó thông tin của nó thay đổi không?"
- Outcome Task: "Hãy chuẩn bị cho mấy ngày tới: biết chắc mình phải làm gì, hạn và giờ nào là đúng, và nhắc việc của mình đã đúng chưa."

## 2. Behavioral Observation

| Tiêu chí | Option A | Option B | Option C |
| --- | --- | --- | --- |
| First Action | Thao tác ngay, không dừng | Đọc từng thẻ đề xuất | Chưa ghi nhận |
| Hesitation | Gần như không | Có — phải đọc hiểu và validate | Có — phải hiểu toàn bộ nguồn |
| Evidence Checking | Kiểm tra đúng/sai, không mở giải thích | Khó kiểm tra bản cũ; nguồn rời rạc | Phải hiểu toàn bộ nguồn/resource |
| Misunderstanding | Không | Khó hình dung đề xuất dựa trên nguồn nào | Rời rạc theo từng nguồn D1–D6 |
| Help Needed | Hỏi 1 lần về nút "các bước tiếp theo" | Cần hỗ trợ đối chiếu bản cũ | Cần hiểu toàn bộ nguồn |
| Correction / Recovery | Dùng Undo khi AI sửa sai | Bỏ qua/Sửa, nhưng không lưu lịch sử | Sửa trong phiên chat, không nhớ lần sau |
| Task Completion | Hoàn thành | Hoàn thành nhưng nặng | Hoàn thành nhưng phụ thuộc người dùng |
| Completion Time | Nhanh nhất trong ba bản | Trung bình | Chậm nhất |

## 3. Comparison Feedback

- Selected Option: **Option A**
- Key Trade-offs: Chấp nhận phụ thuộc chất lượng OCR/lớp đọc dữ liệu để đổi lấy ít thao tác, giao diện gọn, có Undo.
- Lý do lựa chọn: Mượt, không chần chừ, ít button, UI chia hợp lí, có Undo khi AI sai.
- Counter-evidence: OCR không scan được ảnh phức tạp chứa nhiều ngày tháng cùng lúc.
- Trích dẫn nguyên văn:
  - A: *"không có thời gian dừng hay chần chừ"*; *"ít button, UI chia hợp lí"*; *"ảnh phức tạp gồm nhiều ngày tháng cùng lúc thì không scan được"*.
  - B: *"nguồn rời rạc"*; *"bỏ qua cũng không có lịch sử lưu lại, lần sau vẫn đề xuất như cũ"*.
  - C: *"phải hiểu toàn bộ nguồn và resource để chỉnh sửa"*.

## 4. Four Cognitive Layers

- **OBSERVED:** Ở A, tester thao tác ngay, không chần chừ, chỉ hỏi 1 lần về nút "các bước tiếp theo", dùng Undo khi AI sai; nêu lỗi OCR với ảnh nhiều ngày tháng. Ở B, tester phải chủ động đọc hiểu và validate, khó kiểm tra bản cũ, thấy nguồn rời rạc. Ở C, tester phải hiểu toàn bộ nguồn/resource mới chỉnh sửa được.
- **INTERPRETED:** A thắng nhờ giảm tải thao tác và có phục hồi; điểm yếu nằm ở lớp đọc dữ liệu chứ không ở tương tác. B thất bại ở ngữ cảnh (nguồn rời rạc, khó đối chiếu bản cũ) và không lưu phản hồi. C dồn quá nhiều hiểu biết về nguồn lên người dùng.
- **DECIDED — NEXT CHANGE (đề xuất cá nhân):** Nâng cấp lớp đọc và hợp nhất nguồn — OCR đọc được ảnh nhiều ngày tháng và gộp D1–D6 thành một bức tranh việc duy nhất thay vì liệt kê rời rạc.
- **STILL UNPROVEN:** Chưa biết sau khi sửa OCR thì A có hết điểm tắc không; chưa có dữ liệu First Action của C; chưa chứng minh người dùng có thực sự mở nguồn gốc để kiểm tra.
