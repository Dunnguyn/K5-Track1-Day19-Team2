# Phiếu Ghi Nhận Phản Hồi Cá Nhân (Prototype Feedback Note)

**Họ tên người phỏng vấn:** Nguyễn Thị Thùy Dung.

**Tester / Bối cảnh:** P01 – Sinh viên đang thực tập tại khoa Nội, có lịch học và lịch thực tập dày. Thường lưu thông tin bằng Zalo Cloud, ảnh chụp và ghi chú điện thoại. Gặp khó khăn khi tìm lại thông tin, xác minh nội dung mới nhất và ghi nhớ những công việc đã lưu.

**Hình thức:** Online

| Tiêu điểm quan sát hành vi | Ghi chép chi tiết hành vi mô phỏng |
|---|---|
| **First Action (Hành động đầu tiên)** | **A:** Chọn "Xem thay đổi" để kiểm tra những nội dung AI đã tự cập nhật. **B:** Chọn "Duyệt đề xuất" để xem thông tin cũ và mới. **C:** Mở trợ lý AI và nhập câu hỏi "Ngày mai mình cần làm gì?". Không có dữ liệu quan sát ánh mắt thực tế. |
| **Hesitation (Điểm do dự, dừng lại hoặc hiểu sai)** | **A:** Băn khoăn khi AI tự dời báo thức từ 04:30 sang 10:30 mà chưa biết thời gian di chuyển đến sân bay. **B:** Phân vân giữa việc chấp nhận giờ báo thức được đề xuất và tự chỉnh sửa. **C:** Chưa phân biệt được AI chỉ đang cung cấp thông tin hay đã cập nhật danh sách công việc; phải suy nghĩ về câu hỏi tiếp theo khi xử lý nhiều thay đổi. |
| **Evidence Checking (Minh chứng được đọc hay bỏ qua)** | **A:** Kiểm tra tin nhắn nhóm trưởng và email đổi vé sau khi AI cập nhật. **B:** Đối chiếu thông tin cũ, mới và nguồn trước khi chấp nhận đề xuất. **C:** Quan tâm nguồn trích dẫn trong câu trả lời nhưng không quan tâm nhiều đến tên công cụ và quy trình xử lý kỹ thuật. Với cả ba phương án, chọn giữ trạng thái chưa rõ hạn nộp phiếu đăng ký thi thay vì tự suy đoán. |
| **Control & Recovery (Cách sửa sai hoặc lấy lại quyền kiểm soát)** | **A:** Sử dụng nút "Hoàn tác" đối với báo thức, giữ nguyên giờ bay mới. **B:** Chỉnh sửa đề xuất trước khi áp dụng hoặc bỏ chọn thay đổi báo thức. **C:** Nhập yêu cầu cập nhật, xác nhận trước khi AI thực hiện và sử dụng chức năng hoàn tác nếu kết quả không phù hợp. |
| **Selected Option (Phương án được tester lựa chọn)** | **Option B – AI chủ động phát hiện, đề xuất thay đổi và người dùng xác nhận.** |
| **Trade-offs (Lý do chọn và sự đánh đổi chấp nhận)** | Chấp nhận mất thêm thời gian kiểm tra và duyệt đề xuất để giữ quyền kiểm soát những thay đổi quan trọng. Không cần tự tìm lại thông tin từ nhiều nguồn hoặc chủ động nhớ từng công việc để hỏi AI. Tuy nhiên, quy trình duyệt cần đơn giản, tránh quá nhiều thao tác khiến người dùng quay lại thói quen sử dụng Zalo và ghi chú điện thoại. |
| **Counter-evidence (Dữ kiện đi ngược lại kỳ vọng ban đầu của nhóm)** | Tự động hóa nhiều nhất chưa chắc mang lại trải nghiệm tốt nhất. Option A giảm thao tác nhưng có thể khiến người dùng lo ngại khi AI tự thay đổi lịch và báo thức. Option C hỗ trợ tra cứu linh hoạt nhưng chưa giải quyết được tình trạng người dùng quên những công việc đã lưu. Đây là những giả thuyết phản chứng cần xác thực với người dùng thật. |

## Bóc tách 4 Tầng Tư Duy Sư Phạm (The 4 Cognitive Layers)

### 1. OBSERVED (Quan sát khách quan thuần túy)

**Bằng chứng thực tế từ phỏng vấn P01:**

- "Mình chọn Zalo vì ngày nào cũng dùng, thao tác nhanh, không cần mở thêm ứng dụng khác."
- "Mình cũng không đặt nhắc nhở hay ghi tiêu đề cho ảnh. Lúc đó nghĩ tối về sẽ nhớ."
- "Riêng việc tìm ảnh mất khoảng 5–7 phút. Sau đó mình chờ bạn trả lời thêm khoảng 15 phút."
- "Vấn đề hay xảy ra khi mình lưu nhiều thứ liên tục trong vài ngày."
- "Ngoài ra, có những việc mình nhớ nội dung đại khái nhưng không nhớ đã lưu ở đâu."

**Hành vi và lời thoại trong phiên thử nghiệm mô phỏng:**

- Option A: Chọn "Xem thay đổi", kiểm tra nguồn và hoàn tác thay đổi báo thức.
- Option A: "Ủa, nó tự đổi cả báo thức của mình luôn à?"
- Option B: Kiểm tra nguồn tin nhắn nhóm trưởng trước khi chấp nhận hạn nộp báo cáo mới.
- Option B: "Thực ra việc bấm chấp nhận thêm một hai lần không mất nhiều thời gian."
- Option B: "Nếu có rất nhiều đề xuất thì việc phải duyệt từng mục có thể hơi mất công."
- Option C: Nhập câu hỏi về hạn nộp báo cáo, giờ bay và phiếu đăng ký thi.
- Option C: "Mình chưa biết giờ bay trong danh sách đã được sửa chưa hay nó chỉ đang báo cho mình biết thôi."
- Sau khi trải nghiệm ba phương án, lựa chọn Option B trong kịch bản mô phỏng.

Các hành vi và lời thoại mô phỏng chưa được ghi nhận trong một phiên kiểm thử thực địa với P01 thật.

### 2. INTERPRETED (Diễn giải nhận định của người làm sản phẩm)

- Người dùng ưu tiên tốc độ lưu thông tin và không muốn thực hiện nhiều thao tác thủ công.
- Vấn đề không chỉ nằm ở việc tìm kiếm mà còn ở việc xác minh thông tin mới nhất và ghi nhớ những công việc đã lưu.
- Người dùng có thể cần AI chủ động phát hiện thay đổi thay vì phải tự nhớ và đặt câu hỏi.
- Người dùng có thể chưa sẵn sàng giao toàn bộ quyền cập nhật cho AI, đặc biệt đối với lịch trình và thời hạn quan trọng.
- Việc hiển thị thông tin trước – sau và nguồn minh chứng có thể giúp người dùng yên tâm hơn khi xác nhận thay đổi.
- Quy trình duyệt giúp tăng quyền kiểm soát nhưng có nguy cơ trở thành gánh nặng nếu số lượng đề xuất quá nhiều.
- Option B có khả năng cân bằng giữa mức độ chủ động của AI, công sức thao tác và quyền quyết định của người dùng.

### 3. DECIDED — NEXT CHANGE (Quyết định hành động cụ thể cho vòng sau)

- Đề xuất chọn Option B làm phương án chính để tiếp tục phát triển và kiểm thử.
- Giữ cơ chế AI chủ động phát hiện thay đổi, đối chiếu nguồn và đề xuất cập nhật công việc.
- Yêu cầu người dùng xác nhận trước khi thay đổi những thông tin quan trọng như hạn nộp, giờ bay và báo thức.
- Hiển thị thông tin cũ, thông tin mới, nguồn minh chứng và thời điểm cập nhật ngay trên thẻ đề xuất.
- Bổ sung chức năng duyệt theo nhóm đối với các công việc có liên quan để giảm số lượng thao tác.
- Ưu tiên hiển thị những đề xuất quan trọng hoặc công việc sắp đến hạn.
- Bổ sung trạng thái "Xử lý sau" và cơ chế nhắc lại những đề xuất chưa được duyệt.
- Phân biệt rõ ba trạng thái: "AI tìm thấy thông tin", "Chờ xác nhận" và "Đã cập nhật".
- Giữ chức năng hoàn tác riêng từng thay đổi của Option A.
- Kế thừa chức năng hỏi đáp và tra cứu thông tin của Option C khi người dùng có nhu cầu.
- Không tự suy đoán thời hạn hoặc lịch trình khi nguồn thông tin chưa đầy đủ.
- Chưa loại bỏ hoàn toàn Option A và Option C cho đến khi có thêm kết quả kiểm thử thực địa.

### 4. STILL UNPROVEN (Điều vẫn chưa thể chứng minh)

- Người dùng có sẵn sàng duyệt nhiều đề xuất mỗi ngày mà không cảm thấy phiền hay không.
- Sản phẩm có thực sự giúp giảm thời gian tìm kiếm, xác minh và cập nhật công việc so với cách làm hiện tại hay không.
- Người dùng có chủ động kiểm tra nguồn minh chứng trước khi chấp nhận đề xuất hay không.
- Người dùng có thể tự phát hiện và khắc phục khi AI đưa ra đề xuất sai hay không.
- Người dùng có sẵn sàng cấp quyền truy cập ghi chú, email, hình ảnh và tin nhắn cá nhân cho AI hay không.
- Cơ chế chủ động phát hiện và nhắc việc có thực sự giúp giảm tình trạng bỏ sót công việc trong dài hạn hay không.
- Người dùng có tiếp tục sử dụng Gom Việc hay sẽ quay lại thói quen dùng Zalo và ghi chú điện thoại.
- Lựa chọn và nhu cầu của P01 có đại diện cho những người dùng khác thuộc nhóm mục tiêu hay không.