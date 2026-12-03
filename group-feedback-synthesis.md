# Group Feedback Synthesis
> Trạng thái: HOÀN THIỆN — tổng hợp từ hai Feedback Note độc lập.

## 1. Testing Overview

- Số tester: 2 (VuDinhDang và VuNhatMinh).
- Số option: 3 (A/B/C).
- Số phiên kiểm thử: 2.
- Tổng lượt trải nghiệm: 6 (mỗi tester trải đủ A/B/C).
- Thời lượng mỗi phiên: 20 phút.
- Số phiên đã hoàn thành: 2/2.

Nguồn: [Feedback 1 — VuDinhDang](prototype-feedback-2A202603552.md) · [Feedback 2 — VuNhatMinh](prototype-feedback-2A202603596.md).

## 2. Group Feedback Synthesis

| Nội dung đối chiếu | Feedback 1 (VuDinhDang) | Feedback 2 (VuNhatMinh) | Pattern / Contrast |
| --- | --- | --- | --- |
| First Action | A: thao tác ngay, không dừng | A: xem trang tổng quan trước; B: đọc báo cáo | A là bản dễ bắt nhịp nhất ở cả hai |
| Major Breakdown | A: OCR ảnh nhiều ngày tháng; B: nguồn rời rạc; C: phải hiểu toàn bộ nguồn | A: báo cáo thiếu ngày, nút "vì sao" thừa; B: rối, thiếu khung lịch; C: quá tải thông tin | **Lặp lại 2/2:** thiếu một khung tổng hợp rõ ràng theo thời gian |
| Evidence Checking | B khó check bản cũ; C phải hiểu toàn bộ nguồn | B phải mở lịch check trùng; A chỉ cần check đúng/sai | B/C thiếu khung kiểm tra gọn; A kiểm tra nhẹ nhất |
| Control Taken | A có Undo; B không lưu lịch sử | A có Undo; C phải kéo lên lại | A có phục hồi tốt nhất |
| Selected Option | Option A | Option A | **A được chọn ở cả hai người** |
| Key Trade-off | A mượt ↔ phụ thuộc OCR; B kiểm soát ↔ nặng đọc/validate | A dễ dùng ↔ thiếu ngày; B kiểm soát ↔ rối; C kiểm soát ↔ quá tải | Đánh đổi chung: ít thao tác ↔ rõ ràng/kiểm soát |
| Counter-evidence | Kỳ vọng "A tự động ổn" bị lỗi OCR bác lại | Kỳ vọng "báo cáo đủ thông tin" bị thiếu ngày bác lại | A tốt nhưng chưa đủ rõ để dùng ngay |

## 3. Group Findings

- **Repeated Patterns:**
  - Cả hai tester đều chọn **Option A** vì mượt, ít thao tác, có Undo.
  - Cả ba bản đều **thiếu một khung tổng hợp theo thời gian**: A thiếu ngày, B thiếu lịch/plan, C rối tin nhắn và lịch.
- **Contradictory Evidence:** Không có mâu thuẫn lớn; khác biệt chủ yếu ở trọng tâm quan sát (VuDinhDang nhấn lớp đọc dữ liệu/OCR, VuNhatMinh nhấn bố cục và hiển thị thời gian).
- **Counter-evidence:** A được chọn nhưng vẫn có lỗi OCR và thiếu ngày — tức "được chọn" không đồng nghĩa "đã hoàn chỉnh".
- **Giới hạn của dữ liệu kiểm thử:** 2 tester, mẫu nhỏ; chưa có bản ghi âm; First Action và thời gian hoàn thành của C chưa đầy đủ.

## 4. One Group Next Change

**Prototype cuối cùng: Option A — đã tái cấu trúc theo Next Change dưới đây.**

- **Quyết định thay đổi duy nhất:** Tái cấu trúc thông tin quanh **một khung lịch–plan tổng hợp duy nhất** — hiển thị rõ **ngày + giờ** cho từng việc, đưa **"Mấy ngày tới" lên trang đầu**, cho **thao tác/hoàn tác ngay trong khung lịch–plan của A**, và **lược nút "vì sao"**.
- **Bằng chứng hỗ trợ:** VuNhatMinh nói báo cáo A *"không ghi rõ ngày của việc, chỉ ghi giờ"*; B *"không tưởng tượng được nó thực sự ở đâu, phải mở lịch ra check lại, xong còn phải check trùng"*; C *"đưa nhiều thông tin quá khiến tin nhắn và lịch bị rối"*. VuDinhDang nói B *"nguồn rời rạc"*, C *"phải hiểu toàn bộ nguồn"*.
- **Lý do lựa chọn:** Đây là quy luật lặp lại ở cả hai tester và cả ba phương án; A đã được chọn ở cả hai nên tái cấu trúc thông tin là cách củng cố hướng đi thay vì thêm tính năng.

## 5. Still Unproven

- **Điều chưa được chứng minh:** Tái cấu trúc lịch–plan có thực sự làm A hết vấn đề ngày/giờ và làm B/C bớt rối không.
- **Điều cần kiểm chứng tiếp:** Liệu lược nút "vì sao" có làm người dùng mất niềm tin; người dùng có mở nguồn gốc kiểm tra hay tin ngay kết quả AI; hành vi với người thử ngoài hai người này.

## 6. Gate 5 — Learning, Not Praise

- [x] Có đủ 2 Feedback Notes độc lập (team 2 thành viên).
- [x] Mỗi tester trải nghiệm đủ A/B/C.
- [x] Có bằng chứng hành vi thực tế.
- [x] Có Pattern hoặc Contrast.
- [x] Có đúng một Next Change.
- [x] Có Still Unproven.
- [x] Không kết luận vượt quá phạm vi dữ liệu.
