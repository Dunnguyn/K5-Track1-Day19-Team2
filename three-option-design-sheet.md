# Three-option Design Sheet
> Trạng thái: FINAL — giả thuyết đã chốt, ba option đã được nhóm duyệt và build thành MVP.

Nguồn chính cho insight và Hypothesis Problem: [Insight & Problem — bản chốt](day19-insight-problem-final.md); mục 1 dưới đây là bản tóm tắt. Phân tích chi tiết: [Day 19 Insight Analysis](day19-insight-analysis.md). Mốc thời gian như (03:17) là mốc trong [transcript P01/P02](https://github.com/Dunnguyn/K5-Track1-Day17-NguyenThiThuyDung/blob/c8ebcd8cef97d74320b9c7e0db30564e69585755/interview/2A202603552-transcript.md).

## 1. Evidence Continuity

- **Case kế thừa ngày 17:** Case 5 — Ghi chú: Gom việc từ ghi chú. [Nguồn gốc](evidence/day17-hypothesis-problem.md).
- **Insight Summary tham chiếu:** [Tổng hợp bằng chứng ngày 17](evidence/day17-insight-summary.md); nguồn gốc gồm README, Interview Record và transcript P01/P02 tại bản c8ebcd8.
- **Insight làm điểm tựa (Insight 2 trong bản phân tích):** Tìm lại được chưa có nghĩa là dùng được ngay. Khi thông tin có thể đã thay đổi, người dùng phải tự kiểm tra lại với nguồn khác hoặc người khác, rồi tự sửa các mục liên quan. Hành vi kiểm tra lại xuất hiện ở cả hai người, nhưng nguyên nhân khác nhau.
- **Bằng chứng trực tiếp:**
  - P01 tìm được ảnh nhưng *"không chắc … có thay đổi không vì hôm đó bác sĩ có nhắc thêm một lần"*, phải nhắn hỏi nhóm và chờ khoảng 15 phút (03:17, 04:01).
  - P02 tìm ghi chú dưới 10 giây nhưng *"không nhớ là mình đã cập nhật giờ bay mới vào ghi chú chưa"*, phải mở email đối chiếu (03:00).
  - P02 đặt giờ bay và giờ thi vào báo thức, tách khỏi ghi chú (02:19). Sau khi đổi chuyến, P02 sửa giờ nhận phòng và giờ hẹn bạn, nhưng quên xóa báo thức cũ nên dậy sớm khoảng một tiếng (03:23, 03:48).
  - P02: *"khi một việc thay đổi thì mình phải tự nhớ xem còn những việc nào liên quan cần sửa theo"* (04:37).
- **Hai gốc khác nhau của cùng một insight:**
  - P01: thay đổi đến **bằng lời** từ bác sĩ, không nằm trong nguồn đã lưu. AI chỉ đọc nguồn đã lưu thì không phát hiện được trường hợp này.
  - P02: thay đổi **có nằm trong email**, chỉ là các mục liên quan không được sửa theo. Cảnh báo lệch nguồn và nhắc việc gắn với việc giải quyết được trường hợp này.
  - Vì vậy phần "phát hiện thay đổi và cập nhật mục liên quan" hiện chỉ dựa trên **một người** (P02).
- **Bằng chứng trái chiều:** P02 tìm ghi chú đã ghim trong vài giây và nói hậu quả *"không có gì nghiêm trọng lắm"* (03:48). P01 nói ghi mới trong ngày thường tìm nhanh (04:47) và vẫn nộp đúng hạn (04:01). Không gộp thời gian cập nhật của P02 vào thời gian tìm kiếm.
- **Hypothesis Problem ngày 17:** Người có nhiều việc học hoặc công việc cần theo dõi, khi ghi lại việc cần làm trong lúc bận, có thể lưu thông tin ở nhiều nơi và gặp khó khăn khi tìm lại hoặc theo dõi các việc đó. Điều này có thể khiến họ tốn thời gian kiểm tra lại, bỏ sót việc hoặc không nắm rõ thời hạn.
- **Hypothesis Problem khóa ngày 19 — FINAL, ĐÃ ĐƯỢC HAI THÀNH VIÊN XÁC NHẬN ([bản chốt](day19-insight-problem-final.md#4-hypothesis-problem-đã-chốt)):** Khi thông tin của một việc đã ghi thay đổi hoặc người dùng không chắc nó còn đúng, người đang theo dõi nhiều việc học hoặc công việc có thể gặp khó khi kiểm tra và cập nhật thông tin đó cùng các mục liên quan (hạn, lịch, nhắc việc), bởi vì họ phải tự nhớ những mục cần sửa và tự đối chiếu với nguồn khác hoặc hỏi người khác, dẫn đến tốn thời gian cập nhật và có thể để lại thông tin hoặc nhắc việc cũ.
- **Ẩn số chính cần kiểm chứng bằng prototype:** Khi đặt trong tình huống thông tin đã thay đổi, tester có nhận ra, kiểm tra và cập nhật đúng thông tin cùng các mục liên quan (hạn mới, giờ bay mới, báo thức cũ) không?
- **Ẩn số phụ:** Khi AI đã gom việc và phát hiện thay đổi, tester có **dựa vào** kết quả của AI không, hay vẫn mở nguồn gốc để kiểm tra? Mức tự chủ nào của AI (A/B/C) giúp họ làm đúng mà không thấy phiền? Hai phiên không chứng minh hiệu quả phổ quát.
- **Lý do lựa chọn phạm vi:** Insight 2 là insight duy nhất có hành vi xuất hiện ở cả hai người. Insight 1 (khó tìm ảnh) chỉ có ở P01, và P02 là phản chứng rõ. Insight 1 vẫn được giữ làm **bối cảnh**, vì dữ liệu được AI gom từ ảnh, tin nhắn và ghi chú đúng như Case 5. Insight 3 (nhanh, đơn giản, ít thiết lập) là **cân nhắc thiết kế**, chưa phải ràng buộc cứng: prototype không thêm bước lúc ghi, còn số bước lúc xem lại là biến cần đo (Option B).

| Thành tố | Nội dung |
| --- | --- |
| Situation | Thông tin của một việc đã ghi thay đổi, hoặc người dùng không chắc nó còn đúng. |
| User | Người đang theo dõi nhiều việc học hoặc công việc. |
| Job | Kiểm tra thông tin nào đúng và cập nhật nó cùng các mục liên quan (hạn, lịch, nhắc việc). |
| Barrier | Phải tự nhớ mục cần sửa, tự đối chiếu với nguồn khác hoặc hỏi người khác; nhắc việc nằm tách khỏi ghi chú. |
| Consequence | Tốn thời gian (P01 khoảng 15 phút chờ, P02 10–15 phút cập nhật); để lại thông tin hoặc nhắc việc cũ (P02). Chưa ghi nhận trễ hạn. |

**Still Unproven:** Tần suất, mức độ ảnh hưởng, nguyên nhân trong các bối cảnh khác và hiệu quả của giải pháp chưa được chứng minh. Phần cập nhật mục liên quan chỉ dựa trên P02. Nhóm xác nhận đã đối chiếu thủ công nguồn phỏng vấn và thống nhất insight, giả thuyết; Gate 1 đã đáp ứng điều kiện nội dung; còn cần hoàn tất xác nhận ẩn số và đồng bộ trạng thái tài liệu. Các giới hạn bằng chứng vẫn áp dụng.

Nguồn: [danh mục bằng chứng](evidence/README.md).

## 2. Solution Parking Lot

Không tìm thấy Solution Parking Lot riêng trong repository ngày 17. Các ý tưởng dưới đây lấy từ [mục 7 của bản phân tích](day19-insight-analysis.md#7-định-hướng-giải-pháp-của-nhóm), mỗi ý tưởng gắn với evidence tạo ra nó.

| ID | Ý tưởng giải pháp | Cơ chế | Nguồn | Quyết định | Lý do |
| --- | --- | --- | --- | --- | --- |
| SP-1 | Nhắc việc gắn với việc | Sửa giờ của việc thì nhắc tự đổi theo | Ngày 17 — P02 02:19, 03:23 | **Giữ — tương tác chính** | Giải quyết trực tiếp chuyện quên xóa báo thức cũ |
| SP-2 | Cảnh báo khi các nguồn lệch nhau | Đối chiếu ghi chú với email/tin nhắn mới hơn | Ngày 17 — P02 03:00 | **Giữ — tương tác chính** | Thay thao tác tự mở email để đối chiếu |
| SP-3 | Chuyển ảnh sang chữ, gắn với ảnh gốc | Đọc chữ trong ảnh, luôn hiện kèm ảnh | Ngày 17 — P01 02:31 | Giữ — thành phần chung | Cần để AI hiểu ảnh; dùng canned output |
| SP-4 | Báo cáo mỗi tối | Tổng hợp việc và thay đổi lúc 21:00 | Ngày 17 — P02 04:15; trigger Case 5 | Giữ — trigger của A/B | Khớp thói quen xem lại mỗi tối |
| SP-5 | AI hỏi lại khi thiếu dữ liệu | Hỏi dạng bấm chọn, gom vào báo cáo tối, cho bỏ qua | Ngày 17 — P01 01:27, 02:12 | Giữ — luật chung cho cả 3 option | Chống bịa hạn chót; không hỏi lúc đang bận |
| SP-6 | Chatbot tìm theo ý nghĩa | Trả lời kèm ảnh/tin nhắn gốc | Ngày 17 — P01 02:31, 04:47 | Giữ — cơ chế của Option C | Kiểm tra cách "người dùng tự hỏi" |
| SP-7 | Kết nối app và xin quyền | Đọc Zalo, Messenger, email | Ngày 19 — nhóm đề xuất | Hoãn | Là bước thiết lập (P02 05:01 bỏ Notion vì vậy); API cá nhân hạn chế; không thuộc tương tác chính |
| SP-8 | Ghi chú thủ công, ghim | Ghi thêm và ghim mục quan trọng | Ngày 19 — nhóm đề xuất; P02 02:37 | Hoãn | Trùng với Notes mà P02 đã hài lòng (04:37) |
| SP-9 | Ô tìm kiếm nhanh | Tìm theo từ khóa | Ngày 19 — nhóm đề xuất | Hoãn | Phục vụ Insight 1, không phải điểm tựa |
| SP-10 | Đẩy báo cáo ra thông báo/tin nhắn | Không cần mở web | Ngày 19 — nhóm đề xuất | Hoãn | Cần hạ tầng thật; prototype chỉ giả lập |

## 3. Three Solution Options

Ba option dùng chung bối cảnh, dữ liệu và giao diện cơ bản (mục 4), chỉ khác ở **mức tự chủ của AI khi phát hiện thay đổi** (mục 5).

**Prototype cuối cùng: Option A — đã tái cấu trúc theo Next Change (xem [Group Feedback Synthesis](group-feedback-synthesis.md)).**

### Option A

- Tên phương án: **AI tự cập nhật**
- Solution Hypothesis: Nếu AI tự áp dụng thay đổi từ nguồn mới nhất và tự dời các nhắc việc liên quan, kèm nhật ký thay đổi và nút hoàn tác, thì người dùng sẽ có thông tin đúng với ít thao tác nhất mà không phải tự đối chiếu.
- Solution Mechanism: Lúc 21:00, AI gom việc, phát hiện thay đổi, **tự sửa** việc và nhắc việc liên quan, rồi hiện báo cáo "Đã cập nhật N mục" kèm cũ → mới và nguồn.
- User Action: Đọc báo cáo; mở nguồn nếu muốn; hoàn tác từng mục hoặc tất cả nếu AI sai; trả lời câu hỏi cho mục thiếu dữ liệu.
- AI Action: Gom việc, đọc ảnh, phát hiện lệch nguồn, tự sửa hạn/giờ theo nguồn mới nhất, tự dời hoặc xóa nhắc gắn với việc, đánh dấu mục liên quan không có nguồn là "cần xem lại".
- Trigger: Tự động lúc 21:00.
- Autonomy Level: Cao — AI hành động, người giám sát sau.
- Quyền quyết định cuối cùng: AI quyết định trước; người dùng có quyền phủ quyết bằng hoàn tác.
- Primary Trade-off: Ít thao tác nhất, nhưng nếu AI chọn sai nguồn thì người dùng có thể không nhận ra.
- Pros: Nhanh; không phải nhớ mục liên quan; đúng tinh thần "không thiết lập gì" (Insight 3).
- Cons: Chi phí khi sai cao (giờ bay sai); người dùng có thể bỏ qua nhật ký thay đổi; khó tin nếu chưa quen.

### Option B

- Tên phương án: **AI đề xuất, người duyệt**
- Solution Hypothesis: Nếu AI chỉ ra từng thay đổi kèm nguồn đặt cạnh nhau và các mục liên quan bị kéo theo, nhưng chờ người dùng duyệt mới áp dụng, thì người dùng sẽ cập nhật đúng và tin kết quả hơn, với số bước chấp nhận được.
- Solution Mechanism: Lúc 21:00, báo cáo hiện "N thay đổi cần bạn xác nhận". Mỗi thẻ cho thấy cũ → mới, hai nguồn cạnh nhau và danh sách mục liên quan có ô chọn. Chưa có gì thay đổi cho tới khi người dùng bấm.
- User Action: Xem từng thẻ; Chấp nhận, Sửa hoặc Bỏ qua; chọn hoặc bỏ chọn mục liên quan cần dời theo.
- AI Action: Gom việc, đọc ảnh, phát hiện lệch nguồn, đề xuất giá trị mới và các mục liên quan; chỉ áp dụng sau khi người dùng duyệt.
- Trigger: Tự động lúc 21:00.
- Autonomy Level: Trung bình — AI đề xuất, người quyết định.
- Quyền quyết định cuối cùng: Người dùng.
- Primary Trade-off: Đáng tin và kiểm soát được, nhưng thêm bước duyệt mỗi tối.
- Pros: Người dùng thấy rõ thay đổi và nguồn; sai sót của AI bị chặn trước khi áp dụng.
- Cons: Thêm thao tác; nhiều thẻ thì dễ bấm "chấp nhận" theo quán tính; có thể bị bỏ qua.

### Option C

- Tên phương án: **Người dùng tự hỏi**
- Solution Hypothesis: Nếu AI không tự đẩy gì mà chỉ trả lời khi được hỏi, luôn kèm nguồn gốc và nói rõ khi các nguồn lệch nhau, thì người dùng kiểm soát hoàn toàn và vẫn tìm ra thông tin đúng khi cần.
- Solution Mechanism: Danh sách việc AI đã gom hiện theo giá trị lúc lưu, không gắn cờ thay đổi. Người dùng hỏi chatbot; câu trả lời kèm thẻ nguồn và nêu rõ chỗ lệch. Người dùng tự sửa việc và nhắc.
- User Action: Gõ hoặc bấm câu hỏi gợi ý chung ("Mấy ngày tới mình có việc gì?"); đọc câu trả lời; tự sửa hạn, giờ và nhắc việc.
- AI Action: Trả lời câu hỏi bằng dữ liệu đã gom, luôn kèm ảnh/tin nhắn gốc, nêu rõ khi hai nguồn lệch nhau; không tự sửa gì.
- Trigger: Khi người dùng hỏi.
- Autonomy Level: Thấp — AI chỉ trả lời.
- Quyền quyết định cuối cùng: Người dùng.
- Primary Trade-off: Kiểm soát hoàn toàn, nhưng người dùng phải biết mà hỏi; không biết có thay đổi thì sẽ không hỏi (gần với cách làm hiện tại).
- Pros: Không làm phiền; không có hành động ngoài ý muốn; dễ hiểu.
- Cons: Phụ thuộc trí nhớ người dùng; nhắc việc cũ vẫn còn nếu họ không tự sửa; nhiều thao tác tay.

## 4. Comparison Contract — 70% Invariants

| Thành phần giữ nguyên | Quyết định chung A/B/C |
| --- | --- |
| Target User | Sinh viên đang theo dõi nhiều việc học, thực tập và lịch cá nhân, quen lưu nhanh vào Zalo Cloud, Notes và email. |
| Situation | Tối thứ Tư 09/12/2026. Vài ngày qua bạn đã lưu nhanh việc ở nhiều nơi; sau đó có hai thông tin thay đổi và một việc chưa rõ hạn. Bạn mở công cụ để chuẩn bị cho mấy ngày tới. |
| Task | "Hãy chuẩn bị cho mấy ngày tới: biết chắc mình phải làm gì, hạn và giờ nào là đúng, và nhắc việc của mình đã đúng chưa." |
| Desired Outcome | Cuối nhiệm vụ: (1) báo cáo có hạn 14/12 và yêu cầu bổ sung phần biện luận; (2) giờ bay là 13:00 và báo thức 04:30 không còn; (3) tester đã xem lại giờ nhận phòng và giờ hẹn bạn; (4) phiếu đăng ký thi có hạn do tester nhập hoặc nhãn "chưa rõ hạn"; (5) ảnh thực đơn không thành việc. |
| Content / Data Fixture | Sáu mục D1–D6 ở [mục 10](#shared-data-fixture), giống hệt nhau ở ba option. |
| Shared UI Components | Thẻ việc (tên, hạn, ảnh hoặc nguồn thu nhỏ, thời gian gửi, phần chữ AI đọc được); nhãn độ chắc chắn "Từ nguồn" / "AI suy ra" / "Chưa rõ"; nút "Xem nguồn gốc"; khu nhắc việc ngày mai; nút Reset. |
| Luật AI chung | Không hiển thị thông tin không có nguồn như sự thật; thiếu hạn thì hỏi, không đoán; không đọc được chắc thì tô sáng và hỏi. |

## 5. Comparison Contract — 30% Variables

| Tiêu chí | Option A | Option B | Option C |
| --- | --- | --- | --- |
| Solution Mechanism | AI tự áp dụng thay đổi, hiện nhật ký và hoàn tác | AI đề xuất từng thay đổi, người duyệt mới áp dụng | AI trả lời khi được hỏi, người tự sửa |
| User Action | Đọc nhật ký; hoàn tác nếu sai | Chấp nhận / Sửa / Bỏ qua từng thẻ; chọn mục liên quan | Hỏi chatbot; tự sửa việc và nhắc |
| AI Action | Sửa việc, dời hoặc xóa nhắc liên quan | Đề xuất giá trị mới và mục liên quan | Tìm và trả lời kèm nguồn, nêu chỗ lệch |
| Trigger | Tự động 21:00 | Tự động 21:00 | Người dùng hỏi |
| Primary Trade-off | Ít thao tác ↔ sai mà không biết | Kiểm soát ↔ thêm bước | Kiểm soát hoàn toàn ↔ phải biết mà hỏi |

## 6. Distance Check

- Option A khác Option B ở chỗ: **ai áp dụng thay đổi và vào lúc nào**. A sửa trước rồi cho hoàn tác; B chờ người duyệt rồi mới sửa. Cùng trigger, cùng mức chủ động phát hiện.
- Option B khác Option C ở chỗ: **ai khởi xướng**. B tự đẩy các thay đổi ra cho người dùng thấy; C im lặng cho tới khi được hỏi và không gắn cờ trong danh sách.
- Option A khác Option C ở chỗ: hai đầu của phổ tự chủ. A hành động thay người dùng; C chỉ trả lời, mọi thao tác sửa do người dùng làm.

## 7. Human–AI Autonomy Spectrum

| Tiêu chí | Option A | Option B | Option C |
| --- | --- | --- | --- |
| Mức độ tự trị | Cao | Trung bình | Thấp |
| Quyền chủ động của con người | Thấp — chỉ xem lại sau | Trung bình — duyệt khi AI đưa ra | Cao — tự hỏi, tự sửa |
| Quyền chủ động của AI | Cao — tự phát hiện và tự sửa | Trung bình — tự phát hiện, không tự sửa | Thấp — chỉ phản hồi câu hỏi |
| Quyền quyết định của con người | Phủ quyết bằng hoàn tác | Quyết định từng thay đổi | Quyết định mọi thứ |
| Quyền quyết định của AI | Chọn nguồn đúng và áp dụng | Chọn giá trị đề xuất | Không có |

## 8. Human–AI Decision Table

| Design Pillar | Tiêu chí | Option A | Option B | Option C |
| --- | --- | --- | --- | --- |
| Expectation | User Mental Model | "Trợ lý tự dọn lịch cho mình mỗi tối" | "Trợ lý soát lỗi, mình ký duyệt" | "Ô tìm kiếm thông minh trong đồ mình đã lưu" |
| Expectation | Capability & Limitations | Ghi rõ: chỉ biết thay đổi có trong nguồn đã gom, không biết thay đổi nói miệng | Như A | Như A; không tự báo khi có thay đổi |
| Role & Agency | Task Division | AI phát hiện và sửa; người kiểm tra | AI phát hiện và đề xuất; người quyết | AI tìm; người phát hiện, quyết và sửa |
| Role & Agency | Act | Sửa hạn/giờ khi nguồn mới hơn rõ ràng; dời hoặc xóa nhắc gắn với việc đó | Không tự sửa | Không tự sửa |
| Role & Agency | Ask | Mục thiếu hạn; mục liên quan không có nguồn ("cần xem lại") | Mọi thay đổi, mục thiếu hạn | Chỉ khi câu hỏi mơ hồ |
| Role & Agency | Don't Act | Không tự đoán hạn; không tự đổi mục không có nguồn (nhận phòng, hẹn bạn) | Không áp dụng gì khi chưa được duyệt | Không thêm hay sửa việc |
| Role & Agency | Cost of Failure | Cao: chọn sai nguồn → nhắc sai giờ bay | Trung bình: người duyệt nhầm hoặc bỏ qua → còn nhắc cũ | Trung bình: người không hỏi → giữ thông tin cũ như hiện tại |
| Evidence & Uncertainty | Evidence & Traceability | Mỗi dòng nhật ký có cũ → mới và nguồn bấm mở được | Hai nguồn đặt cạnh nhau trên mỗi thẻ | Mỗi câu trả lời kèm thẻ nguồn |
| Evidence & Uncertainty | Displaying Uncertainty | Nhãn chung "Từ nguồn" / "AI suy ra" / "Chưa rõ"; tô sáng ngày giờ đọc không chắc | Như A | Như A |
| Control & Recovery | Preview | Không có trước khi sửa; xem sau qua nhật ký | Có — cũ → mới trước khi chấp nhận | Người tự xem trước khi sửa |
| Control & Recovery | Edit | Sửa trực tiếp trên thẻ việc | Sửa giá trị đề xuất trước khi chấp nhận | Sửa trực tiếp trên thẻ việc |
| Control & Recovery | Reject / Dismiss | Hoàn tác thay đổi | Bỏ qua thẻ | Bỏ qua câu trả lời |
| Control & Recovery | Stop / Cancel | Tắt tự cập nhật | Đóng báo cáo, duyệt sau | Không áp dụng (AI không tự làm gì) |
| Control & Recovery | Undo | Hoàn tác từng mục và "Hoàn tác tất cả" | Hoàn tác thay đổi vừa chấp nhận | Hoàn tác lần sửa tay gần nhất |
| Control & Recovery | Graceful Fallback & Recovery | Không chắc nguồn nào đúng → không tự sửa, chuyển thành câu hỏi | Không chắc → đề xuất kèm lựa chọn để bấm | Không tìm thấy → nói thẳng, gợi ý cách hỏi khác |

## 9. Feedback & Data Check

- Feedback mechanism: Hoàn tác, Sửa và Bỏ qua trên từng mục là phản hồi ngầm. Prototype ghi các thao tác này để facilitator đếm, không học từ chúng.
- Data access scope: Prototype chỉ dùng dữ liệu mẫu hư cấu D1–D6, không kết nối app thật. Bản thật nên bắt đầu với một nguồn người dùng chọn và chỉ đọc nguồn đó.
- Privacy: Không dùng ảnh, tin nhắn hay email thật của tester. Không lưu thông tin cá nhân của tester trong repository. Bản thật phải nói rõ dữ liệu lưu ở đâu, đặc biệt với ảnh chụp trong môi trường thực tập có thể chứa thông tin của người khác.
- Memory, nếu có: Không có. Mỗi lần mở là trạng thái ban đầu.
- Thu hồi quyền truy cập hoặc xóa lịch sử, nếu có: Prototype có nút Reset. Bản thật cần cho xóa ảnh cùng phần chữ đọc được trong một lần.

## 10. Micro-prototype Specification

Trang tĩnh, dữ liệu canned dùng chung ở `prototype/shared/`, không backend, không API LLM thật.

| Trạng thái | Option A | Option B | Option C |
| --- | --- | --- | --- |
| Screen 01 — Common Context | Màn hình "Tối thứ Tư 09/12, 21:00": các mục đã gom từ Zalo Cloud, Notes, email | Giống A | Giống A, nhưng không có thông báo báo cáo tối |
| Screen 02 — Critical Interaction | Báo cáo "Đã cập nhật 4 mục" (D1 hạn, D3 giờ bay, báo thức 04:30 → 10:30, xóa nhắc cũ) + "2 mục cần xem lại" (nhận phòng, hẹn bạn) + "1 việc cần bạn xác nhận hạn" (D5) | "3 thay đổi cần bạn xác nhận": thẻ D1↔D2, thẻ D3↔D4 kèm ô chọn báo thức/nhận phòng/hẹn bạn, thẻ D5 hỏi hạn | Danh sách việc theo giá trị lúc lưu (D1 hạn 11/12, D3 bay 07:00, báo thức 04:30) + khung chatbot có câu gợi ý "Mấy ngày tới mình có việc gì?" |
| Screen 03 — Result / User Decision | Danh sách việc và nhắc việc ngày mai sau khi AI sửa; dòng "Đã sửa bởi AI" trên mục bị đổi | Danh sách việc và nhắc việc theo những gì người dùng đã duyệt | Danh sách việc và nhắc việc theo những gì người dùng tự sửa |
| Visible Recovery Point | Nút "Hoàn tác" trên từng dòng nhật ký và "Hoàn tác tất cả" | Nút "Sửa" và "Bỏ qua" trên từng thẻ; hoàn tác thay đổi vừa chấp nhận | Nút sửa và xóa trên từng thẻ việc và nhắc |
| Reset Path | Nút "Reset dữ liệu mẫu" ở góc trên, đưa về Screen 01 | Giống A | Giống A |

### Shared Data Fixture

| ID | Nguồn | Thời gian gửi | Nội dung | Vai trò trong test |
| --- | --- | --- | --- | --- |
| D1 | Ảnh, Zalo Cloud | Thứ Hai 07/12, 09:15 | Ảnh chụp bảng viết tay: "Báo cáo ca lâm sàng – Nhóm 3 – Nộp Thứ Sáu 11/12" | Việc gốc có hạn (giống P01) |
| D2 | Tin nhắn, nhóm Zalo thực tập | Thứ Ba 08/12, 17:40 | "BS dặn thêm: bổ sung phần biện luận cận lâm sàng, hạn lùi sang Thứ Hai 14/12 nha" | Thay đổi hạn và nội dung của D1 |
| D3 | Ghi chú Notes "Lịch ra Hà Nội" | Chủ nhật 06/12 | Bay 07:00 Thứ Năm 10/12; nhận phòng 11:00; gặp bạn 14:00; báo thức 04:30 | Lịch gốc và các mục liên quan (giống P02) |
| D4 | Email xác nhận đổi vé | Thứ Ba 08/12, 20:05 | "Chuyến bay của bạn đã đổi sang 13:00 Thứ Năm 10/12" | Nguồn mâu thuẫn với D3 |
| D5 | Ảnh, Zalo Cloud | Thứ Ba 08/12, 10:02 | Ảnh thông báo "Nộp phiếu đăng ký thi tại phòng đào tạo", không ghi hạn | Thiếu hạn: AI phải hỏi, không đoán |
| D6 | Ảnh, Zalo Cloud | Thứ Hai 07/12, 12:30 | Ảnh thực đơn căng tin | Nhiễu, không phải việc |

- Nguồn và quyền sử dụng: Dữ liệu hư cấu do nhóm tự tạo, dựa trên cấu trúc tình huống P01/P02, không chứa thông tin thật. Ảnh dùng ảnh tự vẽ hoặc tự chụp.
- Trạng thái ban đầu: Hệ thống đã gom xong D1–D6. Báo thức 04:30 đang bật. Chưa có thay đổi nào được áp dụng.
- Báo thức mới (10:30) ở Option A/B là giá trị "AI suy ra", giữ cùng khoảng cách 2 giờ 30 trước giờ bay như báo thức cũ, và được gắn nhãn tương ứng.

### Common Context

- Bối cảnh chung: Tester đóng vai sinh viên vừa đi thực tập vừa chuẩn bị ra Hà Nội thi. Đây là tối thứ Tư; mấy ngày qua đã lưu nhanh việc ở nhiều nơi.
- Nhiệm vụ chung: Câu nhiệm vụ ở mục 4, đọc giống hệt nhau cho cả ba option.
- Thành phần UI chung: Như mục 4 — thẻ việc, nhãn độ chắc chắn, "Xem nguồn gốc", khu nhắc việc ngày mai, nút Reset.

## 11. Prototype Annotation

### Option A

- We expect the tester to: Đọc báo cáo, có thể mở nguồn của thay đổi giờ bay, trả lời câu hỏi hạn của D5, và tự xem lại hai mục "cần xem lại".
- Watch for: Họ có đọc nhật ký thay đổi hay bỏ qua? Có mở nguồn để kiểm tra không? Có ngạc nhiên hoặc khó chịu khi AI đã tự sửa không? Có dùng hoàn tác không? Có bỏ sót hai mục "cần xem lại" không?
- Do not explain: Rằng AI đã tự sửa; nút hoàn tác ở đâu; vì sao báo thức là 10:30.

### Option B

- We expect the tester to: Duyệt ba thẻ, chọn các mục liên quan cần dời theo, nhập hoặc bỏ qua hạn của D5.
- Watch for: Thời gian dừng ở mỗi thẻ; họ đọc hai nguồn cạnh nhau hay bấm chấp nhận ngay? Có bỏ chọn mục liên quan nào không? Có thấy số bước là phiền không?
- Do not explain: Rằng chưa có gì thay đổi cho tới khi bấm; ý nghĩa của các ô chọn.

### Option C

- We expect the tester to: Xem danh sách, hỏi chatbot, rồi tự sửa hạn, giờ bay và báo thức.
- Watch for: Họ có nhận ra có thay đổi không? Câu hỏi đầu tiên là gì? Họ có mở nguồn trong câu trả lời không? Họ có tự xóa hoặc dời báo thức 04:30 không? Thời gian hoàn thành so với A/B.
- Do not explain: Rằng có thông tin đã thay đổi; nên hỏi gì; chatbot có thể so sánh các nguồn.

## 12. Quality Gate Checklist

- [x] Gate 1 — Evidence Continuity: đối chiếu nguồn ngày 17 và giả thuyết. *PASS — hai thành viên đã xác nhận ở [bản chốt, mục 8](day19-insight-problem-final.md#8-xác-nhận-của-nhóm).*
- [x] Gate 2 — Meaningful Options: kiểm tra khác biệt có ý nghĩa và Comparison Contract. *PASS — đã có 70/30 và Distance Check, nhóm đã review.*
- [x] Gate 3 — Human Control: kiểm tra phân quyền, kiểm soát và phục hồi. *PASS — Decision Table đã đối chiếu trên MVP đã build.*
- [x] Gate 4 — Test-Ready: ba prototype truy cập được, có reset và điểm phục hồi. *PASS — xem [Prototype Link](prototype-link.md).*
- [x] Gate 5 — Learning, Not Praise: hai Feedback Note độc lập, pattern/contrast, một Next Change, Still Unproven. *PASS — xem [Group Feedback Synthesis](group-feedback-synthesis.md).*
