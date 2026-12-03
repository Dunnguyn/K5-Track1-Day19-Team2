# Day 17 — Solution Parking Lot

## Vấn đề đang tìm hiểu

Khi thông tin của một việc thay đổi hoặc không còn chắc là đúng, người dùng phải tự đối chiếu nguồn và tự nhớ cập nhật những mục liên quan. Việc này có thể tốn thời gian và khiến lịch hoặc nhắc việc cũ bị bỏ sót. Đây là giả thuyết cần tiếp tục kiểm chứng, không phải kết luận về quy mô thị trường.

## Các hướng giải pháp

| Phương án | Cách tiếp cận | Lợi ích giả định | Đánh đổi và câu hỏi cần kiểm chứng | Trạng thái |
|---|---|---|---|---|
| A — AI tự cập nhật | AI tự sửa khi phát hiện thông tin mới; hiển thị thay đổi, lý do và cho phép hoàn tác. | Giảm thao tác và nguy cơ quên cập nhật. | Người dùng có nhận ra AI đã sửa, tin tưởng căn cứ và tìm được cách hoàn tác không? | Đã dựng prototype; chờ thử nghiệm. |
| B — AI đề xuất, người dùng duyệt | AI trình bày thông tin đang lưu và đề xuất; chỉ áp dụng khi người dùng chấp nhận. | Người dùng có cơ hội kiểm tra trước khi thay đổi. | Bước duyệt có tạo cảm giác kiểm soát đủ giá trị so với công sức thêm không? | Đã dựng prototype; chờ thử nghiệm. |
| C — Hỏi trợ lý | Người dùng hỏi để kiểm tra thông tin và chủ động yêu cầu thêm hoặc sửa lịch; trợ lý yêu cầu xác nhận trước khi sửa. | Người dùng chủ động quyết định khi nào cần hỗ trợ và thay đổi. | Người dùng có biết cần hỏi gì, phát hiện thay đổi kịp thời và hiểu lúc nào lịch đã được sửa không? | Đã dựng prototype; chờ thử nghiệm. |

## Ý tưởng để xem xét sau

| Ý tưởng | Lý do đưa vào parking lot | Câu hỏi mở |
|---|---|---|
| Gợi ý kiểm tra các mục liên quan khi một việc đổi | Thay đổi giờ bay có thể ảnh hưởng báo thức, nhận phòng và cuộc hẹn. | Nên cảnh báo hay đề xuất cập nhật đến mức nào để tránh tạo thay đổi sai? |
| Hiển thị nguồn, thời gian và thông tin trước/sau | Giúp người dùng có cơ sở đối chiếu khi có thông tin khác nhau. | Người dùng có thực sự mở nguồn và hiểu thông tin nào mới hơn không? |
| Đánh dấu thông tin thiếu thay vì tự suy đoán | Ví dụ phiếu đăng ký thi không ghi hạn nộp. | Cách thể hiện nào giúp người dùng nhận ra cần kiểm tra thêm? |
| Lọc thông tin không phải việc cần làm | Dữ liệu có thể chứa ảnh không liên quan, như thực đơn. | Người dùng có phát hiện việc bị bỏ sót hoặc việc được tạo nhầm không? |

Các ý tưởng trên là hướng xem xét và không mặc định là tính năng đã hoàn thiện hoặc đã được người dùng xác nhận.

## Căn cứ hiện có và giới hạn

- Theo phần bối cảnh trong [story.js](../story.js), P01 từng phải hỏi lại nhóm để xác nhận yêu cầu báo cáo; P02 từng đối chiếu email, tự sửa các mục liên quan và quên báo thức cũ.
- Việc tìm ảnh theo từ khóa khó được ghi nhận ở P01, trong khi P02 tìm ghi chú nhanh; không nên khái quát trải nghiệm này cho mọi người dùng.
- Các tình huống D1–D6 trong prototype là dữ liệu giả định lấy cảm hứng từ phỏng vấn, không phải bản ghi nguyên trạng. Mẫu hiện có chỉ gồm P01 và P02; chưa đủ để khẳng định giá trị thị trường.
- Dùng [kịch bản thử nghiệm](../test-script.md) để kiểm tra ba phương án bằng cùng nhiệm vụ. Ghi nhận kết quả thực tế trước khi chọn hướng phát triển; hiện chưa có kết quả thử nghiệm được ghi nhận tại đây.
