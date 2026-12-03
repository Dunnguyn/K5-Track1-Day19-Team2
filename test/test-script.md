# Kịch bản thử nghiệm prototype A/B/C — Gom Việc

## 1. Thiết lập kịch bản dẫn nhập và nhiệm vụ thử nghiệm

### Câu hỏi xác thực bối cảnh người dùng

Trong tối đa hai phút đầu, trước khi đưa prototype, đặt duy nhất một câu hỏi mở:

> Gần đây bạn có từng gặp khó khăn khi theo dõi lịch hoặc hạn nộp bị thay đổi vì thông tin nằm rải rác trong tin nhắn, email, ảnh và ghi chú không? Bạn có thể kể lại tình huống đó?

Nếu người tham gia chưa từng trải qua bối cảnh này, vẫn có thể nhờ họ trải nghiệm để tìm các điểm luồng tương tác bị gãy. Không dùng phản hồi của họ để khẳng định sản phẩm có giá trị thị trường lớn.

### Bối cảnh dẫn nhập

> Hãy tưởng tượng bạn là sinh viên đang chuẩn bị chuyến đi Hà Nội và hoàn thành báo cáo thực tập. Thông tin về các việc này được lưu trong ghi chú, tin nhắn, email và ảnh; một số thông tin có thể đã thay đổi.

### Nhiệm vụ hướng đích

> Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để xác định những việc cần làm và thông tin mới nhất về chuyến bay, báo cáo và phiếu đăng ký thi; sau đó xử lý các thay đổi theo cách bạn thấy phù hợp để chuẩn bị cho những ngày tới.

Để người tham gia tự quyết định cách thực hiện; không chỉ vào nút bấm hoặc hướng dẫn từng thao tác. Khuyến khích họ nói ra suy nghĩ, điều họ mong đợi và những điểm chưa rõ trong khi trải nghiệm.

## 2. Tiêu điểm quan sát hành vi then chốt

Trong mỗi lượt thử, ghi lại thời điểm, hành động và lời nói liên quan đến bảy hành vi sau. Phân biệt điều quan sát được với cách nhóm diễn giải; không suy đoán chắc chắn người dùng đang nhìn vào đâu nếu không thể quan sát rõ.

1. **Hành động đầu tiên (First Action):** Ghi nhận vị trí người dùng nhìn đầu tiên nếu quan sát được, cùng thành phần đầu tiên họ chọn. Họ có tự tìm được điểm bắt đầu không?
2. **Điểm do dự (Hesitation):** Ghi lại khi người dùng dừng con trỏ, chần chừ hoặc cau mày hơn 3 giây; lưu ý nội dung và bước đang hiển thị để tìm câu chữ, nhãn hoặc tương tác khó hiểu.
3. **Đọc hay bỏ qua minh chứng (Evidence Read / Ignored):** Quan sát họ có mở nguồn, đọc thông tin về độ chắc chắn hoặc cảnh báo liên quan khi được hiển thị, hay tiếp tục mà không kiểm tra. Hỏi lý do sau nhiệm vụ thay vì kết luận ngay về mức độ tin tưởng.
4. **Hiểu sai mô hình tâm lý (Misunderstanding):** Ghi lại điều người dùng mong đợi trước thao tác và kết quả thực tế; chẳng hạn họ nghĩ một đề xuất đã được áp dụng dù hệ thống vẫn đang chờ duyệt.
5. **Cần trợ giúp (Help Needed):** Đếm số lần người dùng hỏi người điều phối về cách thao tác hoặc trạng thái hệ thống; ghi nguyên câu hỏi và mọi hỗ trợ đã cung cấp.
6. **Sửa lỗi và lấy lại quyền kiểm soát (Correction / Recovery):** Khi kết quả không như ý, quan sát họ tìm cách sửa, hoàn tác, giữ nguyên hay tải lại trang; ghi lại họ có tự phục hồi được không.
7. **Phương án được chọn và sự đánh đổi (Selected Option & Trade-offs):** Sau khi thử cả ba, ghi phương án được chọn, lý do và điều người dùng chấp nhận đánh đổi. Ví dụ: chấp nhận thêm bước duyệt ở B để đổi lấy quyền kiểm soát, hoặc chọn A tự cập nhật để tiết kiệm thao tác.

## 3. Sáu quy tắc điều phối kiểm thử thực địa

1. **Chỉ người dùng chạm vào chuột và bàn phím:** Người điều phối không thao tác hộ và không chỉ tay vào màn hình.
2. **Dùng cùng một nhiệm vụ cho cả ba phương án:** Giữ nguyên đề bài hướng đích ở phần 1 khi thử A, B và C.
3. **Không thuyết minh hoặc giải thích biểu tượng:** Để người dùng tự diễn giải; ghi nhận biểu tượng hoặc nội dung gây khó hiểu như dữ liệu để cải thiện thiết kế.
4. **Không lấp khoảng trống im lặng:** Khi người dùng suy nghĩ hoặc dừng lại, kiên nhẫn quan sát và ghi nhận sự ngập ngừng.
5. **Không hỏi “Bạn có thích không?”:** Sau khi trải nghiệm, hỏi về hành vi, lựa chọn, lý do và sự đánh đổi thay vì tìm lời khen.
6. **Hỏi dội ngược:** Khi người dùng hỏi “Cái này hoạt động như thế nào hả bạn?”, đáp: “Theo bạn, tính năng này nên hoạt động như thế nào là hợp lý nhất?”

### Ba câu hỏi cứu hộ khi người dùng bế tắc

Chỉ dùng khi cần, không chỉ cách thao tác và ghi lại câu hỏi đã dùng:

- “Bạn cứ thoải mái nói to ra những suy nghĩ đang xuất hiện trong đầu mình nhé.”
- “Bạn dự định sẽ làm gì tiếp theo trên màn hình này?”
- “Theo cảm nhận của bạn, hệ thống này nên phản hồi như thế nào thì bạn sẽ thấy yên tâm nhất?”

### Câu hỏi sau khi thử cả ba phương án

> Bạn sẽ chọn phương án nào để sử dụng trong tình huống này? Vì sao? Bạn sẵn sàng đánh đổi điều gì để có được lợi ích đó?
