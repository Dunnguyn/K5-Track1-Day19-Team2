# Three-option Design Sheet
> Trạng thái: DRAFT — nhóm đã xác nhận giả thuyết, đang thiết kế prototype; baseline option chờ xác nhận.

Nguồn chính cho insight và Hypothesis Problem: [Insight & Problem — bản đề xuất](day19-insight-problem-final.md); mục 1 dưới đây là bản tóm tắt. Phân tích chi tiết: [Day 19 Insight Analysis](day19-insight-analysis.md). Mốc thời gian như (03:17) là mốc trong [transcript P01/P02](https://github.com/Dunnguyn/K5-Track1-Day17-NguyenThiThuyDung/blob/c8ebcd8cef97d74320b9c7e0db30564e69585755/interview/2A202603552-transcript.md).

## 1. Evidence Continuity

- **Case kế thừa ngày 17:** Case 5 — Ghi chú: Gom việc từ ghi chú. [Nguồn gốc](evidence/day17-hypothesis-problem.md).
- **Insight Summary tham chiếu:** [Tổng hợp bằng chứng ngày 17](evidence/day17-insight-summary.md); nguồn gốc gồm README, Interview Record và transcript P01/P02 tại bản c8ebcd8.
- **Insight đề xuất làm điểm tựa (Insight 2 trong bản phân tích):** Cả P01 và P02 kể việc kiểm tra lại thông tin với người hoặc nguồn khác vì lý do khác nhau. P02 còn kể phải tự nhớ và cập nhật các mục liên quan khi thông tin thay đổi; chưa xác nhận điều này phổ biến.
- **Bằng chứng trực tiếp:**
  - P01 tìm được ảnh nhưng *"không chắc … có thay đổi không vì hôm đó bác sĩ có nhắc thêm một lần"*, phải nhắn hỏi nhóm và chờ khoảng 15 phút (03:17, 04:01).
  - P02 tìm ghi chú dưới 10 giây nhưng *"không nhớ là mình đã cập nhật giờ bay mới vào ghi chú chưa"*, phải mở email đối chiếu (03:00).
  - P02 đặt giờ bay và giờ thi vào báo thức, tách khỏi ghi chú (02:19). Sau khi đổi chuyến, P02 sửa giờ nhận phòng và giờ hẹn bạn, nhưng quên xóa báo thức cũ nên dậy sớm khoảng một tiếng (03:23, 03:48).
  - P02: *"khi một việc thay đổi thì mình phải tự nhớ xem còn những việc nào liên quan cần sửa theo"* (04:37).
- **Hai gốc khác nhau của cùng một insight:**
  - P01: không chắc yêu cầu có thay đổi sau lời nhắc bằng lời của bác sĩ; transcript chưa xác nhận nội dung thực sự thay đổi hay không có trong nguồn đã lưu.
  - P02: sau khi đổi chuyến, P02 đối chiếu email và còn báo thức cũ. Cảnh báo lệch nguồn và nhắc việc gắn với việc là ý tưởng chưa được kiểm chứng.
  - Vì vậy phần "phát hiện thay đổi và cập nhật mục liên quan" hiện chỉ dựa trên **một người** (P02).
- **Bằng chứng trái chiều:** P02 tìm ghi chú đã ghim trong vài giây và nói hậu quả *"không có gì nghiêm trọng lắm"* (03:48). P01 nói ghi mới trong ngày thường tìm nhanh (04:47) và vẫn nộp đúng hạn (04:01). Không gộp thời gian cập nhật của P02 vào thời gian tìm kiếm.
- **Hypothesis Problem ngày 17:** Người có nhiều việc học hoặc công việc cần theo dõi, khi ghi lại việc cần làm trong lúc bận, có thể lưu thông tin ở nhiều nơi và gặp khó khăn khi tìm lại hoặc theo dõi các việc đó. Điều này có thể khiến họ tốn thời gian kiểm tra lại, bỏ sót việc hoặc không nắm rõ thời hạn.
- **Hypothesis Problem ngày 19 — TEAM CONFIRMED ([bản nhóm xác nhận](day19-insight-problem-final.md)):** Khi thông tin của một việc đã ghi thay đổi hoặc người dùng không chắc nó còn đúng, người đang theo dõi nhiều việc học hoặc công việc có thể gặp khó khi kiểm tra và cập nhật thông tin đó cùng các mục liên quan (hạn, lịch, nhắc việc), bởi vì họ phải tự nhớ những mục cần sửa và tự đối chiếu với nguồn khác hoặc hỏi người khác, dẫn đến tốn thời gian cập nhật và có thể để lại thông tin hoặc nhắc việc cũ.
- **Ẩn số chính cần kiểm chứng bằng prototype:** Khi đặt trong tình huống thông tin đã thay đổi, tester có nhận ra, kiểm tra và cập nhật đúng thông tin cùng các mục liên quan (hạn mới, giờ bay mới, báo thức cũ) không?
- **Ẩn số phụ:** Khi AI đã gom việc và phát hiện thay đổi, tester có **dựa vào** kết quả của AI không, hay vẫn mở nguồn gốc để kiểm tra? Mức tự chủ nào của AI (A/B/C) giúp họ làm đúng mà không thấy phiền? Hai phiên không chứng minh hiệu quả phổ quát.
- **Lý do lựa chọn phạm vi:** Insight 2 là insight duy nhất có hành vi xuất hiện ở cả hai người. Insight 1 (khó tìm ảnh) chỉ có ở P01, và P02 là phản chứng rõ. Insight 1 vẫn được giữ làm **bối cảnh**, vì dữ liệu được AI gom từ ảnh, tin nhắn và ghi chú đúng như Case 5. Insight 3 (nhanh, đơn giản, ít thiết lập) là **cân nhắc thiết kế**, chưa phải ràng buộc cứng: prototype không thêm bước lúc ghi, còn số bước lúc xem lại là biến cần đo (Option B).

| Thành tố | Nội dung |
| --- | --- |
| Situation | Thông tin của một việc đã ghi thay đổi, hoặc người dùng không chắc nó còn đúng. |
| User | Người đang theo dõi nhiều việc học hoặc công việc. |
| Job | Kiểm tra thông tin nào đúng và cập nhật nó cùng các mục liên quan (hạn, lịch, nhắc việc). |
| Barrier | Phải tự nhớ mục cần sửa, tự đối chiếu với nguồn khác hoặc hỏi người khác; nhắc việc nằm tách khỏi ghi chú. |
| Consequence | Có thể tốn thời gian (P01 khoảng 15 phút chờ, P02 10–15 phút cập nhật) hoặc để lại thông tin hay nhắc việc cũ (P02). P01 vẫn nộp đúng hạn. |

**Still Unproven:** Tần suất, mức độ ảnh hưởng, nguyên nhân trong các bối cảnh khác và hiệu quả của giải pháp chưa được chứng minh. Phần cập nhật mục liên quan chỉ dựa trên P02. Nhóm báo đã đối chiếu thủ công; Gate 1 PASS theo xác nhận của người dùng.

Nguồn: [danh mục bằng chứng](evidence/README.md).

## 2. Solution Parking Lot

Parking Lot này được giữ nguyên để nhóm hiệu chỉnh sau theo context của ba option tại mục 3–7. Các nhãn “Giữ” là nội dung bản nháp trước đó, chưa thể hiện phê duyệt hoặc xác nhận hiệu quả.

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

Ba phương án kiểm chứng cùng Hypothesis Problem và ẩn số tại [Insight & Problem](day19-insight-problem-final.md). Dữ liệu từ ảnh, tin nhắn, ghi chú và email được tổng hợp sẵn; khác biệt tập trung vào quyền tự trị, quyền chủ động và thời điểm con người kiểm soát. Nhóm đang thiết kế prototype; baseline chờ nhóm xác nhận.

### Option A — Autonomous Agent (AI tự cập nhật)

- **Solution ID:** S01.
- **Solution Hypothesis:** Nếu AI chủ động phát hiện và áp dụng các thay đổi có đủ căn cứ, đồng thời cung cấp nguồn, nhật ký và khả năng hoàn tác, người dùng có thể cập nhật công việc với ít thao tác hơn mà vẫn kiểm soát được kết quả.
- **Solution Mechanism:** Lúc 21:00 AI rà soát, đối chiếu nguồn, cập nhật công việc và nhắc việc trong phạm vi quyền; sau đó hiển thị báo cáo thay đổi.
- **User Action:** Xem báo cáo, kiểm tra cũ và mới, mở nguồn khi cần, xử lý ngoại lệ, chỉnh sửa hoặc hoàn tác và tạm dừng tự cập nhật.
- **AI Action:** Tổng hợp, đối chiếu và phát hiện thay đổi; tự áp dụng thay đổi có nguồn xác nhận rõ trong phạm vi được phép; cập nhật nhắc theo quy tắc đã cấp quyền; đánh dấu mục liên quan chưa đủ căn cứ là “Cần xem lại”; yêu cầu xác nhận khi thiếu dữ liệu hoặc chưa rõ nguồn đúng.
- **Trigger:** Tự động lúc 21:00.
- **Autonomy Level:** HIGH — AI-initiated and AI-executed.
- **Human Control:** Kiểm tra sau khi AI thực hiện; chỉnh sửa, hoàn tác và thu hồi quyền tự cập nhật.
- **Quyền quyết định cuối cùng:** Người dùng; AI được ủy quyền thực hiện thay đổi đủ điều kiện.
- **Primary Trade-off:** Giảm thao tác thủ công nhưng có nguy cơ người dùng không nhận ra sai sót đã áp dụng.
- **Pros:** Ít thao tác chủ động; AI phát hiện thay đổi; có thể giảm bỏ sót nhắc cũ; phù hợp khi người dùng bận hoặc có nhiều việc.
- **Cons:** Sai sót có thể được áp dụng trước khi phát hiện; người dùng có thể bỏ qua nhật ký; phụ thuộc nguồn và phạm vi quyền; cần phục hồi rõ ràng.

### Option B — AI Review Workspace (AI đề xuất, người duyệt)

- **Solution ID:** S02.
- **Solution Hypothesis:** Nếu AI chủ động phát hiện thay đổi và trình bày đề xuất kèm nguồn đối chiếu, người dùng có thể giảm công sức tổng hợp nhưng vẫn kiểm soát dữ liệu trước khi cập nhật.
- **Solution Mechanism:** Lúc 21:00 AI rà soát và tạo danh sách đề xuất, hiển thị cũ, mới, nguồn và các mục liên quan; chỉ áp dụng khi người dùng xác nhận.
- **User Action:** Mở danh sách, kiểm tra cũ và mới, đối chiếu nguồn, chọn hoặc bỏ chọn cập nhật đủ căn cứ, chỉnh sửa, chấp nhận hoặc bỏ qua và xác nhận áp dụng.
- **AI Action:** Tổng hợp, đối chiếu, phát hiện thay đổi, chuẩn bị đề xuất công việc và nhắc việc, hiển thị bằng chứng và thông tin chưa chắc chắn, áp dụng sau xác nhận.
- **Trigger:** Tự động lúc 21:00.
- **Autonomy Level:** MEDIUM — Human–AI Co-creation.
- **Human Control:** Kiểm tra và phê duyệt trước khi AI áp dụng.
- **Quyền quyết định cuối cùng:** Người dùng.
- **Primary Trade-off:** Tăng kiểm soát trước cập nhật nhưng thêm công sức rà soát, phê duyệt.
- **Pros:** Biết thông tin sẽ đổi; có thể ngăn sai sót trước khi áp dụng; dễ đối chiếu; cân bằng hỗ trợ và quyền quyết định.
- **Cons:** Thêm thao tác; nhiều đề xuất có thể gây mất kiên nhẫn; có thể duyệt theo quán tính; bỏ qua báo cáo thì chưa cập nhật.

### Option C — On-demand Copilot (Người dùng tự hỏi)

- **Solution ID:** S03.
- **Solution Hypothesis:** Nếu AI chỉ hỗ trợ tìm kiếm và đối chiếu thông tin khi được yêu cầu, người dùng có thể giữ quyền chủ động đối với công việc, thời hạn và nhắc việc.
- **Solution Mechanism:** Hiển thị danh sách theo dữ liệu ban đầu; người dùng hỏi chatbot hoặc chọn nguồn; AI trả lời kèm bằng chứng, chỉ ra thay đổi hoặc mâu thuẫn; người dùng trực tiếp cập nhật.
- **User Action:** Xem việc, hỏi hoặc chọn nguồn, xem câu trả lời và nguồn, đối chiếu, trực tiếp sửa công việc, hạn, nhắc việc rồi lưu hoặc hủy.
- **AI Action:** Theo yêu cầu tìm kiếm, trích xuất và đối chiếu nguồn được cấp quyền, chỉ ra mâu thuẫn trong phạm vi câu hỏi, đề xuất giá trị có căn cứ; không tự thay đổi công việc hoặc nhắc việc.
- **Trigger:** Người dùng đặt câu hỏi hoặc yêu cầu kiểm tra.
- **Autonomy Level:** LOW — User-led.
- **Human Control:** Người dùng chủ động khởi tạo, kiểm tra và thực hiện từng thay đổi.
- **Quyền quyết định cuối cùng:** Người dùng.
- **Primary Trade-off:** Kiểm soát trực tiếp nhưng phụ thuộc khả năng nhận ra vấn đề và chủ động yêu cầu hỗ trợ.
- **Pros:** Không có hành động ngoài yêu cầu; người dùng kiểm soát dữ liệu; phạm vi AI dễ hiểu; không có báo cáo hoặc thông báo tự động.
- **Cons:** Phải chủ động phát hiện; có thể bỏ sót nếu không hỏi phù hợp; thêm thao tác thủ công; nhắc cũ có thể tồn tại.

## 4. Comparison Contract — 70% Invariants

| Thành phần giữ nguyên | Quyết định chung A/B/C |
| --- | --- |
| Hypothesis Problem | Kiểm tra thông tin đã lưu khi thay đổi hoặc chưa chắc đúng, cập nhật việc và nhắc liên quan. |
| Target User | Sinh viên theo dõi việc học, thực tập và lịch cá nhân, quen lưu nhanh vào ứng dụng quen thuộc. |
| Situation | Tối thứ Tư 09/12/2026; một số thông tin đã thay đổi và một việc chưa có hạn rõ ràng. |
| Task | “Hãy chuẩn bị cho mấy ngày tới: biết chắc mình phải làm gì, hạn và giờ nào là đúng, và nhắc việc của mình đã đúng chưa.” |
| Desired Outcome | Kiểm tra hoặc cập nhật công việc, hạn, lịch và nhắc phù hợp nguồn; nhận biết và xử lý mục thiếu dữ liệu mà không tự suy diễn. |
| Content / Data Fixture | Cùng bộ D1–D6 tại [mục 10](#shared-data-fixture). |
| Initial State | Cùng công việc, lịch và nhắc trước khi kích hoạt cơ chế tương tác. |
| Source Access | Cùng ảnh, tin nhắn, ghi chú và email giả lập. |
| Evidence | Có thể xem nguồn gốc, thời gian và nội dung liên quan. |
| Uncertainty | Phân biệt “Từ nguồn”, “AI suy ra” và “Chưa rõ”. |
| Shared UI Components | Sidebar, danh sách và thẻ việc, nguồn, nhắc việc, trạng thái, chỉnh sửa và Reset. |
| Visual Design | Cùng màu sắc, typography, icon, layout cơ bản và mức độ hoàn thiện. |
| Final Result | Cùng cấu trúc hiển thị danh sách công việc và nhắc việc sau xử lý. |
| Evaluation | Cùng tiêu chí đánh giá, thời lượng và phương pháp quan sát. |

### 4.1. Shared Expected Outcome

Chỉ dành cho facilitator và nhóm phát triển, không hiển thị trên giao diện tester.

| ID | Tiêu chí | Kết quả mong đợi |
| --- | --- | --- |
| EO-01 | Báo cáo ca lâm sàng | Hạn 14/12/2026; bổ sung biện luận cận lâm sàng. |
| EO-02 | Giờ bay và báo thức | Bay 13:00 ngày 10/12/2026; báo thức cũ 04:30 không còn hiệu lực. Nếu giữ quy tắc nhắc trước 2 giờ 30 phút, giờ mới là 10:30; người dùng có thể chọn giờ khác hoặc không bật nhắc. |
| EO-03 | Mục liên quan | Nhận biết giờ nhận phòng và hẹn bạn cần xem lại; không tự tạo giờ mới khi thiếu căn cứ. |
| EO-04 | Việc thiếu hạn | Phiếu đăng ký thi có hạn do người dùng cung cấp hoặc trạng thái “Chưa rõ hạn”. |
| EO-05 | Nội dung không liên quan | Ảnh thực đơn không chuyển thành công việc. |

### 4.2. Shared AI Rules

- Thông tin quan trọng có thể truy nguồn; không mặc định nguồn mới nhất là đúng khi chưa đủ căn cứ.
- Không tự suy diễn ngày giờ thiếu, không cập nhật mục liên quan chưa được xác nhận, không xóa nguồn gốc.
- Không truy cập ngoài phạm vi quyền; không giả định AI biết thông tin chỉ trao đổi bằng lời.
- Có thể chỉnh sửa và phục hồi; không gửi thông báo hoặc thay đổi lịch thật bên ngoài prototype.

### 4.3. Prototype Scope

Trong Lab: dữ liệu đã tổng hợp sẵn; OCR và AI dùng canned output/response; công việc và nhắc việc giả lập; cùng fixture; mỗi option có 2–3 màn hình hoặc trạng thái.

Ngoài phạm vi: kết nối hoặc xin quyền dữ liệu thật; OCR engine hoặc LLM API thật; backend, database, authentication; gửi thông báo thật; quản lý ghi chú đầy đủ; mô phỏng khâu ghi ban đầu.

## 5. Comparison Contract — 30% Variables

| Tiêu chí | Option A — Autonomous Agent | Option B — AI Review Workspace | Option C — On-demand Copilot |
| --- | --- | --- | --- |
| Solution Mechanism | Tự phát hiện và áp dụng thay đổi đủ điều kiện | Phát hiện, đề xuất, chờ duyệt | Đối chiếu theo yêu cầu; người dùng cập nhật |
| Trigger | Tự động lúc 21:00 | Tự động lúc 21:00 | Người dùng hỏi hoặc chọn nguồn |
| Initiative | AI chủ động | AI phát hiện, người dùng duyệt | Người dùng chủ động |
| User Action | Rà soát, xác nhận ngoại lệ, sửa hoặc hoàn tác | Kiểm tra, sửa, chấp nhận hoặc bỏ qua | Hỏi, kiểm chứng và trực tiếp sửa |
| AI Action | Tổng hợp, đối chiếu, áp dụng trong quyền hạn | Tổng hợp, đối chiếu, chuẩn bị đề xuất | Tìm, trích xuất, trả lời theo yêu cầu |
| Decision Timing | Sau áp dụng với mục đủ điều kiện | Trước áp dụng | Khi người dùng trực tiếp cập nhật |
| Data Mutation | AI thay đổi mục đủ điều kiện | AI thay đổi sau khi duyệt | Người dùng trực tiếp thay đổi |
| Evidence Presentation | Nhật ký, cũ/mới, nguồn | Thẻ đề xuất, nguồn đối chiếu, cũ/mới | Câu trả lời và thẻ nguồn |
| Uncertainty Handling | Ngoại lệ chờ xác nhận hoặc xem lại | Cảnh báo, yêu cầu xác nhận | Nêu giới hạn hoặc mâu thuẫn trong câu trả lời |
| Human Control | Giám sát sau, sửa, hoàn tác, tạm dừng | Kiểm soát trước, sửa, từ chối, duyệt | Kiểm soát trực tiếp từng thao tác |
| Recovery | Hoàn tác từng thay đổi hoặc cả lượt; sửa tay | Bỏ qua, sửa hoặc hoàn tác sau áp dụng | Hủy chỉnh sửa hoặc hoàn tác thủ công |
| Primary Trade-off | Ít thao tác nhưng có thể bỏ qua sai sót | Kiểm soát trước nhưng tốn công duyệt | Trực tiếp kiểm soát nhưng dễ sót nếu không biết hỏi |

## 6. Distance Check

- **A vs. B — quyền thực thi và thời điểm:** A áp dụng trước, rà soát sau; B đề xuất và chờ duyệt. Cùng trigger và chủ động phát hiện. Kiểm chứng liệu người dùng kiểm soát được A hay cần duyệt trước như B.
- **B vs. C — quyền khởi tạo:** B chủ động đưa đề xuất; C không chủ động báo, người dùng yêu cầu. Cả hai cần quyết định của người dùng trước khi dữ liệu thay đổi. Kiểm chứng sở thích chủ động của AI.
- **A vs. C — tự trị và trách nhiệm:** A phát hiện và thực hiện trong quyền; C do người dùng khởi tạo và trực tiếp cập nhật. Kiểm chứng mức sẵn sàng giao việc cho AI.

| Cặp | Cơ chế khác biệt | Tự trị khác biệt | Kiểm soát khác biệt | Rà soát thiết kế |
| --- | --- | --- | --- | --- |
| A vs. B | Có | Có | Sau so với trước | Đáp ứng |
| B vs. C | Có | Có | AI chủ động so với người chủ động | Đáp ứng |
| A vs. C | Có | Có | AI thực hiện so với người thực hiện | Đáp ứng |

Đây là đánh giá đặc tả, không phải kết quả kiểm thử; không xác định trước phương án tốt nhất.

## 7. Human–AI Autonomy Spectrum

| Tiêu chí | Option A | Option B | Option C |
| --- | --- | --- | --- |
| Autonomy Level | HIGH | MEDIUM | LOW |
| Interaction Model | AI-initiated and AI-executed | Human–AI Co-creation | User-led |
| Ai khởi tạo? | AI | AI | Người dùng |
| Ai phát hiện thay đổi? | AI | AI | Người dùng với AI hỗ trợ |
| Ai đối chiếu nguồn? | AI, người dùng có thể kiểm tra | AI và người dùng | Người dùng với AI hỗ trợ |
| Ai đề xuất cập nhật? | AI | AI | AI theo yêu cầu hoặc người dùng |
| Ai thực hiện cập nhật? | AI trong quyền | AI sau khi người dùng duyệt | Người dùng |
| Ai xử lý thông tin chưa rõ? | Người dùng xác nhận ngoại lệ | Người dùng xác nhận | Người dùng với AI hỗ trợ |
| Thời điểm kiểm soát | Sau áp dụng; trước với ngoại lệ | Trước áp dụng | Trong từng thao tác |
| Quyền phủ quyết của con người | Có | Có | Có |
| Quyền thực thi của AI | Có giới hạn | Sau xác nhận | Không |
| Quyền quyết định cuối cùng | Người dùng | Người dùng | Người dùng |

### Baseline Decision

Ba option A/B/C được xác định là phạm vi thiết kế cho Lab. Trạng thái: **READY FOR TEAM CONFIRMATION**. Không thay đổi cơ chế, Outcome Task hoặc Shared Data Fixture trong quá trình triển khai nếu chưa được nhóm thống nhất. Mọi điều chỉnh sau khi khóa baseline cần cập nhật đồng bộ Design Sheet, Human–AI Decision Table, Shared Data Fixture, Prototype Specification, Test Script và Expected Outcome.

## 8. Human–AI Decision Table

| Design Pillar | Tiêu chí | Option A | Option B | Option C |
| --- | --- | --- | --- | --- |
| Expectation | User Mental Model | "Trợ lý tự dọn lịch cho mình mỗi tối" | "Trợ lý soát lỗi, mình ký duyệt" | "Ô tìm kiếm thông minh trong đồ mình đã lưu" |
| Expectation | Capability & Limitations | Ghi rõ: chỉ biết thay đổi có trong nguồn đã gom, không biết thay đổi nói miệng | Như A | Như A; không tự báo khi có thay đổi |
| Role & Agency | Task Division | AI phát hiện và sửa; người kiểm tra | AI phát hiện và đề xuất; người quyết | AI tìm; người phát hiện, quyết và sửa |
| Role & Agency | Act | Sửa hạn/giờ khi nguồn có đủ căn cứ rõ ràng; dời hoặc xóa nhắc gắn với việc đó | Không tự sửa | Không tự sửa |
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
| Screen 02 — Critical Interaction | Báo cáo "Đã cập nhật 4 mục" (D1 hạn, D3 giờ bay và các cập nhật nhắc việc đủ căn cứ, trong phạm vi quyền) + "2 mục cần xem lại" (nhận phòng, hẹn bạn) + "1 việc cần bạn xác nhận hạn" (D5) | "3 thay đổi cần bạn xác nhận": thẻ D1↔D2, thẻ D3↔D4 kèm ô chọn báo thức/nhận phòng/hẹn bạn, thẻ D5 hỏi hạn | Danh sách việc theo giá trị lúc lưu (D1 hạn 11/12, D3 bay 07:00, báo thức 04:30) + khung chatbot có câu gợi ý "Mấy ngày tới mình có việc gì?" |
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

- Nguồn và quyền sử dụng: Dữ liệu hư cấu được đề xuất dựa trên cấu trúc tình huống P01/P02, không dùng ảnh hoặc tin nhắn thật. Ảnh dự kiến tự vẽ hoặc tự chụp. Các ngày sau hạn nộp 03/12/2026 chỉ là thời gian mô phỏng do nhóm cung cấp.
- Trạng thái ban đầu: Hệ thống đã gom xong D1–D6. Báo thức 04:30 đang bật. Chưa có thay đổi nào được áp dụng.
- Báo thức mới 10:30 là giá trị AI suy ra nếu được phép giữ quy tắc nhắc trước 2 giờ 30 phút; người dùng có thể chọn giờ khác hoặc không bật nhắc. Không tự áp dụng nếu chưa đủ căn cứ hoặc quyền.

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

- [x] Gate 1 — Evidence Continuity: nhóm xác nhận insight, giả thuyết và đã đối chiếu thủ công theo thông tin người dùng; xem [xác nhận](day19-insight-problem-final.md#8-xác-nhận-của-nhóm).
- [ ] Gate 2 — Meaningful Options: kiểm tra khác biệt có ý nghĩa và Comparison Contract. *Hiện trạng: đã có 70/30 và Distance Check; cần nhóm review.*
- [ ] Gate 3 — Human Control: kiểm tra phân quyền, kiểm soát và phục hồi. *Hiện trạng: đã có Decision Table; cần kiểm tra lại trên prototype đã build.*
