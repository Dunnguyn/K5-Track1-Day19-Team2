# Gom Việc — MVP ba bản A/B/C

Mở `index.html` bằng trình duyệt (không cần cài gì). Ba bản dùng chung dữ liệu D1–D6 và nhiệm vụ, chỉ khác **mức tự chủ của AI** khi thấy thông tin đã đổi:

| Bản | AI làm gì | Người dùng thấy rõ ở đâu |
| --- | --- | --- |
| A · AI tự cập nhật | Tự sửa lúc 21:00, ghi nhật ký, hoàn tác được | Banner “AI đã tự sửa N mục — bạn không cần bấm gì”, dòng thời gian “AI đã làm gì”, thẻ Trước → Bây giờ kèm lý do; ở Mấy ngày tới, mục AI sửa có viền đen và nhãn “AI đã tự sửa” |
| B · AI đề xuất, bạn duyệt | Đề xuất, chưa đổi gì cho tới khi bấm Chấp nhận | Banner “Chưa có gì bị thay đổi”, thanh tiến độ, thẻ “Đang lưu · chưa đổi” ↔ “AI đề xuất · chưa áp dụng”, khung “Nếu bạn bấm Chấp nhận, AI sẽ đổi”; ở Mấy ngày tới, mục có đề xuất có viền cam đứt nét |
| C · Hỏi trợ lý | Chỉ trả lời khi hỏi; chỉ thêm / sửa lịch khi bạn ra lệnh rõ (hoàn tác được), không tự ý sửa | Trợ lý trả lời theo thứ tự: kết luận → điều cần biết → việc nên làm (nút Sửa) → chi tiết theo nguồn → căn cứ → các bước đã gọi công cụ |

Mỗi bản có trang **Insight & bối cảnh**: hypothesis problem, ba insight kèm trích dẫn P01/P02, bảng “dữ liệu mẫu D1–D6 lấy từ đoạn nào trong phỏng vấn”, so sánh A/B/C và 5 kết quả mong muốn (tick theo trạng thái hiện tại).
Khi cho người thử dùng, thêm `?test` vào địa chỉ (`a.html?test`) để ẩn trang này và các dòng “Liên quan insight”, tránh lộ đáp án.

## Tệp

| Tệp | Nội dung |
| --- | --- |
| `data.js` | Dữ liệu mẫu D1–D6, việc và nhắc việc ban đầu |
| `story.js` | Người dùng giả định, nhiệm vụ, insight, nguồn gốc dữ liệu mẫu, ba mức tự chủ, biểu tượng |
| `research.js` | Kho dữ kiện AI đọc được từ D1–D6, hiểu câu hỏi (ngày, mục, ý hỏi), các khối trả lời |
| `assistant.js` | Trợ lý bản C (xem dưới) |
| `app.js`, `styles.css` | Giao diện ba bản |
| `tests/assistant.test.js` | `node --test tests/assistant.test.js` |

## Trợ lý bản C — lấy lại từ P-089

Theo khung Trợ lý chính sách của P-089 (`agent/src/vin15_agent/policy_assistant`), chạy hoàn toàn trên máy, không gọi LLM (đúng ranh giới prototype: không backend, không API LLM thật):

1. **Kiểm phạm vi** (theo `prompts/safeguards.md`, `prompts/refusals.md`): chặn câu đòi bỏ quy tắc / lộ cấu hình, hỏi thông tin riêng của người khác (“lịch của Minh”), thông tin bên ngoài (thời tiết, giá…), soạn nội dung / giải thích chuyên môn, chủ đề không liên quan. Bị chặn thì trả **câu mẫu cố định**, không gọi công cụ. Nhờ xóa / hoàn tác thì vẫn tra nhưng nói rõ chưa làm được việc đó.
2. **Lập kế hoạch** theo ý hỏi (giống phần `workflow` trong `persona.student.md`).
3. **Công cụ**: 10 công cụ chỉ-đọc `lookup_item`, `check_related`, `get_schedule`, `check_reminders`, `find_changes`, `list_missing_due`, `search_sources`, `list_sources`, `navigate_to`, `explain_capabilities`, và 2 công cụ **ghi** chỉ chạy khi bạn ra lệnh rõ:
   - `add_item` (Thêm lịch): “thêm lịch họp thứ Sáu 9h”, “lên lịch đi khám 15/12 8h30”, “thêm hạn nộp bài tập thứ Hai”, “đặt báo thức 6h sáng mai”, “nhắc mình gọi mẹ 8h tối mai”.
   - `update_item` (Cập nhật lịch): “sửa giờ bay thành 13:00”, “đổi hạn nộp báo cáo sang 14/12”, “dời báo thức dậy ra sân bay sang 10:30”, “đặt hạn phiếu thi thứ Sáu”.
   - `find_items` (Tìm mục theo ngày / giờ): khi câu không gọi tên mục, lấy ngày / giờ CŨ ở phần trước “sang / thành” để tìm mục — “dời lịch 14h ngày 10/12 sang 16h”, “thay đổi lịch thứ Bảy sang chủ nhật”. Một mục thì sửa luôn; nhiều mục thì hỏi bạn chọn (mỗi mục một nút).
   - **Mọi lệnh sửa đều hỏi lại trước**: trợ lý hiện *Bản cũ → Bản mới* và hỏi “bạn có muốn thay đổi không?” kèm nút “Đồng ý thay đổi” / “Giữ nguyên” (gõ “đồng ý / có / ok” hoặc “không” cũng được). Đồng ý mới ghi. Sửa được ngày, giờ **và nội dung**: “đổi lịch từ ngủ thành tập thể dục lúc 6:00 ngày 12/12”, “đổi tên lịch thi thành thi cuối kỳ”.
   - `check_slot` (Kiểm tra khung giờ): trước mỗi lần thêm / dời, xem ngày giờ MỚI đã có lịch chưa (việc có giờ cách nhau dưới 60 phút, hoặc báo thức đúng giờ). Trống thì ghi; trùng thì **chưa ghi**, hỏi lại kèm nút “Vẫn ghi” / “Giữ nguyên” (gõ “có” / “không” cũng được) và gợi ý giờ trống gần nhất.
   Thiếu tên / ngày / giờ hoặc chưa rõ mục nào thì trợ lý hỏi lại, chưa ghi gì. Ghi xong hiện Trước → Sau, lịch của ngày đó, mục bị kéo theo (báo thức cũ, nhận phòng, hẹn Minh), cảnh báo trùng giờ hoặc lệch nguồn mới nhất, và nút **Hoàn tác**. Câu hỏi (“giờ bay có đổi không”) không bao giờ bị hiểu thành lệnh ghi. Chưa hỗ trợ xóa.
4. **Hậu kiểm bằng code** (theo `verify.py`): mọi giờ/ngày trong câu trả lời phải có trong nguồn hoặc danh sách việc; câu kiểu “mình đã sửa” trong câu trả lời chỉ-đọc bị thay bằng câu không cam kết; nguồn trích dẫn chỉ gồm nguồn công cụ đã đọc. Không tìm thấy thì trả “không có căn cứ”, không bịa.
5. **Đi sâu vào insight điểm tựa**: mỗi câu trả lời nêu giá trị đúng theo nguồn mới nhất, báo thức cũ, mục bị kéo theo (nhận phòng, hẹn Minh), hạn chưa rõ, rồi liệt kê việc nên làm kèm nút Sửa — đúng chỗ P01/P02 phải tự nhớ và tự đối chiếu.

Tông màu và kiểu thẻ (trắng – đen – be, viền 2px, nhãn trạng thái, thẻ thông báo vạch màu trái, ô số liệu, các bước) lấy theo giao diện P-089.
