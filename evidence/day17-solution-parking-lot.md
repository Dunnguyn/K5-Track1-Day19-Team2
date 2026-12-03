# Solution Parking Lot — ngày 17
> Trạng thái: HOÀN THIỆN (tái dựng) — tài liệu gốc trong repository ngày 17 **MISSING**, các ý dưới đây được tái dựng từ evidence họp ngày 17 và đối chiếu ở [Three-option Design Sheet](../three-option-design-sheet.md#2-solution-parking-lot).

## Vấn đề đang tìm hiểu

| ID | Ý tưởng | Cơ chế | Nguồn cụ thể |
| --- | --- | --- | --- |
| SP-1 | Nhắc việc gắn với việc | Sửa giờ của việc thì nhắc tự đổi theo | P02 02:19, 03:23 |
| SP-2 | Cảnh báo khi các nguồn lệch nhau | Đối chiếu ghi chú với email/tin nhắn mới hơn | P02 03:00 |
| SP-3 | Chuyển ảnh sang chữ, gắn với ảnh gốc | Đọc chữ trong ảnh, luôn hiện kèm ảnh | P01 02:31 |
| SP-4 | Báo cáo mỗi tối | Tổng hợp việc và thay đổi lúc 21:00 | P02 04:15; trigger Case 5 |
| SP-5 | AI hỏi lại khi thiếu dữ liệu | Hỏi dạng bấm chọn, gom vào báo cáo tối, cho bỏ qua | P01 01:27, 02:12 |
| SP-6 | Chatbot tìm theo ý nghĩa | Trả lời kèm ảnh/tin nhắn gốc | P01 02:31, 04:47 |

**Ghi chú:** Bản gốc Solution Parking Lot của ngày 17 không tìm thấy trong repository (xem [evidence/README.md](README.md)). Sáu ý trên được giữ làm tư liệu cho ngày 19; các ý mới của ngày 19 (kết nối app, ghi chú thủ công, ô tìm kiếm nhanh, đẩy báo cáo ra thông báo) được đánh dấu "Hoãn" trong design sheet.

## Bản tham chiếu bổ sung

Khi thông tin của một việc thay đổi hoặc không còn chắc là đúng, người dùng phải tự đối chiếu nguồn và tự nhớ cập nhật những mục liên quan. Việc này có thể tốn thời gian và khiến lịch hoặc nhắc việc cũ bị bỏ sót. Đây là giả thuyết cần tiếp tục kiểm chứng, không phải kết luận về quy mô thị trường.

### Các hướng giải pháp

| Phương án | Cách tiếp cận | Lợi ích giả định | Đánh đổi và câu hỏi cần kiểm chứng | Trạng thái |
|---|---|---|---|---|
| A — AI tự cập nhật | AI tự sửa khi phát hiện thông tin mới; hiển thị thay đổi, lý do và cho phép hoàn tác. | Giảm thao tác và nguy cơ quên cập nhật. | Người dùng có nhận ra AI đã sửa, tin tưởng căn cứ và tìm được cách hoàn tác không? | Đã dựng prototype; chờ thử nghiệm. |
| B — AI đề xuất, người dùng duyệt | AI trình bày thông tin đang lưu và đề xuất; chỉ áp dụng khi người dùng chấp nhận. | Người dùng có cơ hội kiểm tra trước khi thay đổi. | Bước duyệt có tạo cảm giác kiểm soát đủ giá trị so với công sức thêm không? | Đã dựng prototype; chờ thử nghiệm. |
| C — Hỏi trợ lý | Người dùng hỏi để kiểm tra thông tin và chủ động yêu cầu thêm hoặc sửa lịch; trợ lý yêu cầu xác nhận trước khi sửa. | Người dùng chủ động quyết định khi nào cần hỗ trợ và thay đổi. | Người dùng có biết cần hỏi gì, phát hiện thay đổi kịp thời và hiểu lúc nào lịch đã được sửa không? | Đã dựng prototype; chờ thử nghiệm. |

### Ý tưởng để xem xét sau

| Ý tưởng | Lý do đưa vào parking lot | Câu hỏi mở |
|---|---|---|
| Gợi ý kiểm tra các mục liên quan khi một việc đổi | Thay đổi giờ bay có thể ảnh hưởng báo thức, nhận phòng và cuộc hẹn. | Nên cảnh báo hay đề xuất cập nhật đến mức nào để tránh tạo thay đổi sai? |
| Hiển thị nguồn, thời gian và thông tin trước/sau | Giúp người dùng có cơ sở đối chiếu khi có thông tin khác nhau. | Người dùng có thực sự mở nguồn và hiểu thông tin nào mới hơn không? |
| Đánh dấu thông tin thiếu thay vì tự suy đoán | Ví dụ phiếu đăng ký thi không ghi hạn nộp. | Cách thể hiện nào giúp người dùng nhận ra cần kiểm tra thêm? |
| Lọc thông tin không phải việc cần làm | Dữ liệu có thể chứa ảnh không liên quan, như thực đơn. | Người dùng có phát hiện việc bị bỏ sót hoặc việc được tạo nhầm không? |

Các ý tưởng trên là hướng xem xét và không mặc định là tính năng đã hoàn thiện hoặc đã được người dùng xác nhận.

### Căn cứ hiện có và giới hạn

- Theo bối cảnh, P01 từng phải hỏi lại nhóm để xác nhận yêu cầu báo cáo; P02 từng đối chiếu email, tự sửa các mục liên quan và quên báo thức cũ.
- Việc tìm ảnh theo từ khóa khó được ghi nhận ở P01, trong khi P02 tìm ghi chú nhanh; không nên khái quát trải nghiệm này cho mọi người dùng.
- Các tình huống D1–D6 trong prototype là dữ liệu giả định lấy cảm hứng từ phỏng vấn, không phải bản ghi nguyên trạng. Mẫu hiện có chỉ gồm P01 và P02; chưa đủ để khẳng định giá trị thị trường.
