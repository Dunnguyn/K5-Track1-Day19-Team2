# Phân tích Insight và Định hướng giải pháp — Case 5
> Trạng thái: HOÀN THIỆN — bản phân tích chi tiết; nguồn chính là [Insight & Problem — bản chốt](day19-insight-problem-final.md).

**Trạng thái đồng bộ:** [Insight & Problem — bản chốt](day19-insight-problem-final.md) là nguồn chính cho insight, Hypothesis Problem và ẩn số ngày 19; nếu có chỗ lệch thì lấy bản chốt làm chuẩn. Bản chốt đang chờ hai thành viên xác nhận; Gate 1 chưa PASS. Các hướng giải pháp ở mục 7–9 là tư liệu thảo luận; bản nháp option nằm trong [Three-option Design Sheet](three-option-design-sheet.md#3-three-solution-options).

Nguồn evidence: transcript phỏng vấn P01 và P02 ngày 01/12/2026 trong [repository ngày 17](https://github.com/Dunnguyn/K5-Track1-Day17-NguyenThiThuyDung). Các mốc thời gian như (02:31) là mốc trong transcript tương ứng.

Quy ước trong tài liệu:

- **[Evidence]**: lời người tham gia kể hoặc hành động được thuật lại trong phỏng vấn, có mốc transcript; không phải quan sát độc lập việc thực hiện.
- **[Suy luận]**: diễn giải từ evidence, chưa được kiểm chứng.
- **[Ý tưởng nhóm]**: đề xuất giải pháp của nhóm, không phải yêu cầu của người dùng.

Mẫu chỉ có 2 người tham gia. Transcript Whisper cần đối chiếu với bản ghi âm. Không giả thuyết nào trong tài liệu này được coi là đã validated.

---

## 1. Ba insight chính

### Insight 1: Cách lưu nhanh có thể ảnh hưởng việc tìm lại trong một số tình huống

- [Evidence] P01 chụp yêu cầu báo cáo trên bảng rồi gửi vào Cloud Zalo, không đặt tiêu đề, không đặt nhắc (01:52, 02:12).
- [Evidence] Tìm bằng từ khóa "báo cáo" không ra *"vì mình chỉ gửi ảnh mà không ghi nội dung"* (02:31). Mất 5–7 phút mới tìm được ảnh (04:01).
- [Evidence] P01 lưu rải rác ở Zalo, ghi chú điện thoại và ảnh chụp, có lúc quên luôn đã lưu một việc (04:18).
- [Evidence] Lưu trong ngày thì tìm nhanh. Khó là khi lưu liên tục nhiều thứ trong vài ngày, hoặc *"nhớ nội dung đại khái nhưng không nhớ đã lưu ở đâu"* (04:47).
- [Phản chứng] P02 tìm ghi chú đã ghim *"chưa đến 10 giây"* và nói *"không gặp khó khăn trong việc tìm lại ghi chú"* (03:48, 04:37). Insight này chỉ có ở một người.

### Insight 2: Tìm được chưa có nghĩa là dùng được ngay. Người dùng không chắc thông tin còn đúng, nên phải kiểm tra lại và cập nhật bằng tay

- [Evidence] P01 tìm được ảnh nhưng không chắc yêu cầu có bị thay đổi không *"vì hôm đó bác sĩ có nhắc thêm một lần"*, nên phải nhắn hỏi bạn cùng nhóm và chờ khoảng 15 phút (03:17, 04:01).
- [Evidence] P02 tìm ghi chú dưới 10 giây, nhưng không nhớ đã cập nhật giờ bay mới chưa nên phải mở email đối chiếu (03:00).
- [Evidence] P02 đặt giờ bay và giờ thi vào báo thức, tách khỏi ghi chú (02:19).
- [Evidence] P02 mất 10–15 phút sửa các mục liên quan và nhắn lại cho bạn, nhưng vẫn quên xóa báo thức cũ nên dậy sớm khoảng 1 tiếng (03:23, 03:48).
- [Evidence] P02: *"khi một việc thay đổi thì mình phải tự nhớ xem còn những việc nào liên quan cần sửa theo"* (04:37).
- Cả hai đều kể đã kiểm tra thông tin qua người hoặc nguồn khác, với lý do khác nhau. Chưa có cơ sở kết luận cùng một nguyên nhân hoặc P01 gặp cùng vấn đề cập nhật với P02:
  - [Suy luận] P01: thay đổi đến **bằng lời** từ bác sĩ, không nằm trong nguồn nào đã lưu. AI chỉ đọc nguồn đã lưu thì không phát hiện được.
  - [Suy luận] P02: thay đổi **có nằm trong email**, nhưng ghi chú và báo thức không được sửa theo. AI đối chiếu nguồn có thể phát hiện trường hợp này.
  - Phần "sửa các mục liên quan và để sót nhắc việc cũ" chỉ dựa trên P02.

### Insight 3: Tính nhanh và đơn giản được hai người nhắc đến

- [Evidence] P01 chọn Zalo vì *"ngày nào cũng dùng, thao tác nhanh, không cần mở thêm ứng dụng khác"* (01:52).
- [Evidence] P02 dùng Notes vì *"đơn giản… không cần điền nhiều thông tin"* (04:37).
- [Evidence] P02 từng dùng Notion rồi quay về Notes *"vì thấy mất công thiết lập"*. P02 chỉ cần quản lý chi tiết vào những đợt lịch dày (05:01).
- [Suy luận] Giảm thao tác và thiết lập là hướng cần xem xét; chưa có bằng chứng xác định đây là điều kiện không thể đánh đổi.

## 2. Pain point

| # | Pain point | Người | Chi phí hoặc hệ quả | Nguồn |
|---|---|---|---|---|
| 1 | Ảnh được gửi không kèm nội dung chữ nên tìm bằng từ khóa không ra | P01 | 5–7 phút tìm ảnh | 02:31, 04:01 |
| 2 | Lưu rải rác nhiều nơi, quên đã lưu ở đâu hoặc đã lưu chưa | P01 | Chưa đo được | 04:18, 04:47 |
| 3 | Không chắc thông tin đã lưu còn đúng, phải kiểm tra lại với người hoặc nguồn khác | P01, P02 | Khoảng 15 phút chờ bạn trả lời (P01); mở email đối chiếu (P02) | 03:17, 03:00 |
| 4 | Khi có thay đổi phải tự nhớ các mục liên quan cần sửa; một số báo thức cũ bị bỏ sót | P02 | 10–15 phút cập nhật; báo thức cũ làm dậy sớm khoảng 1 tiếng | 03:23, 03:48, 04:37 |

Giới hạn: P01 vẫn nộp đúng hạn (04:01); transcript không xác nhận tình trạng trễ hạn của mọi việc ở P02. P02 cho rằng hậu quả báo thức cũ *"không có gì nghiêm trọng lắm"* (03:48).

## 3. Đối chiếu giả thuyết ngày 17

| Giả thuyết | Kết quả sơ bộ |
|---|---|
| H1a: Ghi việc ở nhiều nơi | Có dấu hiệu ủng hộ ở P01 (04:18). P02 dùng Notes cho trường hợp được kể, đồng thời đối chiếu với email. |
| H1b: Khó tìm lại hoặc khó theo dõi | Ủng hộ ở P01, khó ở khâu tìm lại. P02 tìm nhanh, cái khó nằm ở khâu theo dõi thay đổi. |
| H1c: Chi phí hoặc hệ quả đáng kể | P01 tìm ảnh 5–7 phút rồi chờ trả lời khoảng 15 phút; P02 tìm dưới 10 giây rồi mất 10–15 phút kiểm tra và cập nhật. P01 nộp đúng hạn; P02 nói hậu quả không nghiêm trọng. Không gộp các thời gian thành chi phí chung; mức độ đáng kể chưa rõ. |
| H1d: Có cách tự xử lý | Ủng hộ. P01 hỏi bạn cùng nhóm, P02 đối chiếu email và sửa tay. |
| H2: Cách làm hiện tại đã đủ tốt | Bằng chứng trái chiều. Khâu tìm lại của P02 ổn, nhưng khâu giữ thông tin cập nhật thì chưa. |
| H3: Vấn đề nằm ở ưu tiên hoặc bắt đầu làm | Chưa có evidence. |

## 4. Phân loại mong muốn, yêu cầu và UI

### Mong muốn: người dùng nói ra hoặc thể hiện qua hành vi

| Mong muốn | Nguồn |
|---|---|
| Ghi lại ngay, nhanh, không mở thêm ứng dụng | P01 01:52, 04:18 |
| Đơn giản, không phải điền nhiều, không phải thiết lập | P02 04:37, 05:01 |
| Biết cần làm gì và hạn là khi nào | P01 01:27 |
| Có một danh sách tổng hợp để dễ kiểm soát | P02 01:32 |

### Yêu cầu

**Không người dùng nào nêu yêu cầu tính năng.** Các gợi ý dưới đây là [Suy luận] từ pain point, chưa phải yêu cầu đã được xác nhận hoặc ràng buộc đã chốt:

- Không thêm bước nào lúc ghi.
- Tìm được việc nằm trong ảnh hoặc ghi chú mà không cần nhớ đã lưu ở đâu.
- Hiện rõ hạn chót và có nhắc.
- Cho xem nguồn gốc (ảnh, ghi chú) để người dùng tự kiểm tra.
- Khi một việc thay đổi thì cho biết các mục liên quan cần cập nhật.

### UI mong muốn

**Không người dùng nào mô tả UI mong muốn.** Chỉ có những thói quen hiện tại có thể tham khảo:

- P02 làm checklist chia theo ngày và ghim ghi chú lên đầu (01:53, 02:37).
- P02 xem lại vào mỗi tối trước khi ngủ (04:15). Điều này khớp với trigger "mỗi tối" của Case 5.

### Click-to-simulate

**Không người dùng nào nhắc đến.** Người dùng chỉ đồng ý được liên hệ để thử prototype: P01 đồng ý cho ngày 19 (05:16), P02 chưa chắc thời gian (05:35). Chọn click-to-simulate là quyết định của nhóm.

## 5. Điểm tựa cho prototype và ẩn số

Bản chốt của mục này nằm ở [Insight & Problem — bản chốt](day19-insight-problem-final.md#3-ba-insight-đã-chốt).

- **Insight làm điểm tựa:** Insight 2 — tìm lại được không đồng nghĩa việc kiểm tra và cập nhật thông tin liên quan khi có thay đổi là thuận tiện. Insight 1 là bối cảnh; Insight 3 là cân nhắc thiết kế.
- **Hypothesis Problem ngày 19 — FINAL, đã được hai thành viên xác nhận:** Khi thông tin của một việc đã ghi thay đổi hoặc người dùng không chắc nó còn đúng, người đang theo dõi nhiều việc học hoặc công việc có thể gặp khó khi kiểm tra và cập nhật thông tin đó cùng các mục liên quan (hạn, lịch, nhắc việc), bởi vì họ phải tự nhớ những mục cần sửa và tự đối chiếu với nguồn khác hoặc hỏi người khác, dẫn đến tốn thời gian cập nhật và có thể để lại thông tin hoặc nhắc việc cũ.
- **Ẩn số chính:** Khi được đặt trong tình huống thông tin thay đổi, tester có nhận biết, kiểm tra và quyết định cập nhật các mục liên quan với sự hỗ trợ của prototype như thế nào; họ có phát hiện và xử lý thông tin cũ không?
- **Cân nhắc thiết kế chưa chốt:** Tính nhanh và đơn giản từ Insight 3 đáng kiểm tra; chưa đủ bằng chứng để áp đặt prototype không được thêm bất kỳ thao tác nào.
- **Still Unproven:** Tần suất, mức ảnh hưởng, nguyên nhân ở các bối cảnh khác và hiệu quả giải pháp; hai phiên thử không chứng minh hiệu quả phổ quát. Các câu hỏi về độ tin cậy AI và tìm ảnh là câu hỏi phụ có thể xem xét, chưa thay thế ẩn số chính.

## 6. Giải pháp thay thế đã có: Notion / Notion AI

- [Evidence] P02 đã thử Notion và bỏ vì *"mất công thiết lập"* (05:01). Đây là evidence về một giải pháp thay thế đã thất bại.
- [Suy luận, chưa kiểm chứng] Khả năng và phạm vi truy cập của Notion AI cần được xác minh; chưa đủ evidence để kết luận người dùng không chấp nhận chuyển chỗ ghi.
- [Giả thuyết nhóm, chưa có trong transcript] Notion thiếu hướng dẫn cụ thể, công cụ chưa phân loại rõ, phải làm nhiều bước và khó điều chỉnh theo cá nhân. Gần với evidence nhất là ý "nhiều bước", vì khớp với "mất công thiết lập".
- [Suy luận] Việc tự thiết lập từ đầu có thể là một yếu tố; giả thuyết về mặc định và quyền sửa của người dùng cần được đánh giá thêm, chưa phải hướng đã chọn.
- Câu hỏi cần thêm: *"Lần bạn thử Notion, bạn đã làm những bước gì? Bạn dừng lại ở bước nào?"*

## 7. Định hướng giải pháp của nhóm

Các ý tưởng trong mục 7–9 được giữ làm tư liệu thảo luận. Đây không phải quyết định của nhóm, không xác lập yêu cầu, Solution Parking Lot hoặc Option A/B/C; chúng cần được xem xét lại theo insight và ẩn số ở mục 5 sau khi nhóm duyệt Gate 1.

### 7.1 Mô tả ý tưởng

[Ý tưởng nhóm] Một **web tổng hợp** kết nối các app người dùng trao đổi nhiều nhất (Zalo, Messenger, email...). Người dùng **vẫn ghi ở app quen thuộc**, còn web đọc lại rồi:

1. Khi mới vào, hỏi quyền kết nối và đồng bộ, giống cách Zalo hay Messenger hỏi quyền truy cập ảnh.
2. Gom ảnh và tin nhắn **từ các app đã kết nối** (không đọc thư viện ảnh của máy).
3. **Chuyển ảnh sang chữ** để AI hiểu được nội dung. **Phần chữ luôn gắn với ảnh gốc.**
4. Tạo **báo cáo hằng ngày**: các việc cần làm, hạn chót và lời nhắc.
5. Có chức năng ghi chú các mục cần lưu ý, ghim và hẹn lịch.
6. Có **chatbot tìm kiếm** theo từ khóa hoặc nội dung, trả về ảnh và tin nhắn gốc.
7. Có **rule cho AI agent**: khi không đủ dữ liệu thì hỏi lại người dùng, không tự đoán.

### 7.2 Vì sao hướng này hợp với evidence

| Điểm mạnh | Pain hoặc evidence liên quan |
|---|---|
| Không đổi thói quen ghi | Insight 3: P01 01:52, P02 04:37 |
| Gom nhiều nguồn rải rác về một chỗ | P01 04:18, 04:47 |
| Đặt nhiều nguồn cạnh nhau nên dễ đối chiếu | P02 phải tự mở email để so với ghi chú (03:00) |
| Ảnh có thêm chữ nên tìm được bằng từ khóa | P01 tìm "báo cáo" không ra (02:31) |
| Báo cáo hằng ngày | P02 xem lại mỗi tối (04:15); trigger "mỗi tối" của Case 5 |
| Lời nhắc gắn với từng việc | P01 không đặt nhắc vì đang bận (02:12) |
| Ghim | P02 tìm ghi chú nhanh nhờ ghim (02:37) |

### 7.3 Cons và điều chỉnh đề xuất

| Vấn đề | Vì sao đáng lo | Điều chỉnh đề xuất |
|---|---|---|
| Chia nội dung theo từng app | P01 không nhớ đã lưu ở app nào (04:47) | Mặc định xếp theo **việc và hạn chót**. App nguồn chỉ là nhãn hoặc bộ lọc. |
| Bước kết nối app chính là "thiết lập" | P02 bỏ Notion vì mất công thiết lập (05:01) | Bắt đầu với **1 app dùng nhiều nhất**, thêm dần sau |
| Vẫn phải mở thêm một trang web | P01 coi việc không mở thêm ứng dụng là thuận tiện; chưa rõ mức chấp nhận trang mới | Đẩy báo cáo buổi tối **ra thông báo hoặc tin nhắn**. Web chỉ dùng khi cần xem chi tiết. |
| Nhắc việc trên web kém tin cậy | Thông báo của web trên điện thoại yếu, nhất là iPhone. P02 dựa vào báo thức của máy. | Nhắc qua kênh người dùng đã quen |
| Note thủ công trùng với Notes | P02 đã hài lòng với Notes (04:37) | Không biến web thành thêm một app ghi chú. Chỉ cho sửa hoặc ghi thêm vào việc AI đã gom. |
| Chỉ gom ảnh | Thông tin của P02 nằm ở chữ (Notes, email), không phải ảnh (01:53, 03:00) | Gom **cả ảnh và chữ** |
| Quyền riêng tư | Đọc tin nhắn, email và ảnh cá nhân; ảnh chụp trong môi trường thực tập (P01 01:07) có thể chứa thông tin của người khác | Phạm vi quyền hẹp. Cho xóa ảnh cùng phần chữ một lúc. Nói rõ dữ liệu được lưu ở đâu. |

### 7.4 Chuyển ảnh sang chữ, gắn với ảnh gốc

Mỗi bản ghi gồm:

- Ảnh gốc
- Phần chữ AI đọc được
- Nguồn: app nào, đoạn chat nào
- Thời gian gửi
- Các việc đã rút ra từ ảnh

Khi người dùng sửa phần chữ, ảnh gốc vẫn giữ nguyên.

| Rủi ro | Cách giảm |
|---|---|
| AI đọc sai: chữ viết tay, ảnh mờ, sai dấu tiếng Việt, nhầm ngày (12/1 hay 1/12) | Hiện ảnh gốc cạnh phần chữ. Tô sáng chỗ AI không chắc, nhất là ngày giờ. |
| Không phải ảnh nào cũng là việc cần làm | AI chỉ lấy ảnh có dạng yêu cầu, lịch hay hạn chót. Người dùng bỏ được mục AI lấy nhầm. |
| Ảnh thiếu ngữ cảnh | Dùng thêm thời gian gửi, đoạn chat chứa ảnh và tin nhắn xung quanh |
| Thông tin thay đổi sau khi chụp, ví dụ bác sĩ dặn thêm bằng lời (P01 03:17) | Cho ghi chú bổ sung vào việc |
| Báo cáo quá dài | Việc sắp đến hạn đặt trước, các mục còn lại thu gọn |

### 7.5 Chatbot tìm kiếm

- Tìm theo **ý nghĩa**, không chỉ đúng từng chữ. Ví dụ gõ "báo cáo" vẫn ra ảnh ghi "ca lâm sàng". Hiểu được câu hỏi theo thời gian và nguồn, như "ảnh gửi ở Zalo tuần trước".
- **Mỗi câu trả lời phải kèm ảnh hoặc tin nhắn gốc**, không chỉ trả lời bằng chữ.
- Giữ thêm **ô tìm kiếm nhanh** cho lúc người dùng chỉ cần gõ một từ.

Ví dụ:

> *Người dùng:* "Cái yêu cầu báo cáo ca lâm sàng hôm trước"
> *Chatbot:* [ảnh thu nhỏ] "Ảnh chụp yêu cầu báo cáo, Zalo, gửi thứ Hai 9:15. Hạn nộp: thứ Sáu."

### 7.6 Chống hallucinate: hỏi lại người dùng khi thiếu dữ liệu

Chỉ đặt rule thì chưa đủ, vì AI có thể không biết là mình thiếu dữ liệu. Cần kết hợp:

- Mỗi việc và mỗi hạn chót **phải trỏ về được nguồn**. Không trỏ được thì không hiển thị như sự thật.
- Phân biệt trên giao diện thông tin **"đọc được từ ảnh"** và thông tin **"AI đoán"**.

| Tình huống "không đủ dữ liệu" | Ví dụ | AI nên làm |
|---|---|---|
| Có việc nhưng không có hạn | "Chuẩn bị báo cáo ca lâm sàng", không ghi ngày | Hỏi hạn nộp |
| Ngày mơ hồ | "Thứ 6", "12/1" | Đưa lựa chọn cho người dùng bấm |
| Ảnh mờ, đọc không chắc | Chữ viết tay trên bảng | Hiện ảnh, tô sáng chỗ không chắc, hỏi lại |
| Các nguồn mâu thuẫn | Giờ bay trong email khác giờ trong Notes (giống P02) | Hỏi giờ nào đúng |
| Tìm không thấy | Chatbot không có ảnh nào khớp | Nói thẳng là không tìm thấy, gợi ý cách tìm khác |

Để hỏi mà không làm phiền (Insight 3: P01 lúc ghi đang đi buồng bệnh, 01:27):

- Không hỏi lúc người dùng đang ghi. Gom câu hỏi vào báo cáo buổi tối, ví dụ "2 việc cần bạn xác nhận".
- Câu hỏi dạng bấm chọn, không bắt người dùng gõ.
- Chỉ hỏi những gì ảnh hưởng tới nhắc việc, như hạn chót và giờ giấc.
- Cho phép bỏ qua. Việc bỏ qua vẫn được lưu với nhãn "chưa rõ hạn".

### 7.7 Hẹn lịch gắn với việc

[Suy luận] Đây là chỗ khác biệt rõ nhất so với Notes hay Notion: **lời nhắc gắn với việc**, nên khi sửa giờ của việc thì lời nhắc tự đổi theo. Kết hợp với việc **cảnh báo khi các nguồn lệch nhau**, tính năng này giải quyết trực tiếp Insight 2, nơi P02 đặt báo thức tách khỏi ghi chú (02:19) rồi quên xóa báo thức cũ (03:23, 03:48).

Giới hạn: chỉ dựa trên evidence của P02. Tính năng này không giúp được trường hợp như P01, nơi thay đổi đến bằng lời (03:17).

## 8. Rủi ro khả thi kỹ thuật

Prototype ngày 19 dùng canned AI output nên **chỉ cần giả lập**. Tuy vậy, cần ghi nhận các rủi ro sau nếu làm thật. Đây là hiểu biết chung, chưa tra lại tài liệu mới nhất:

| Nguồn | Khả năng đọc tự động |
|---|---|
| Gmail, Google Drive | Có API |
| Zalo cá nhân, Cloud của tôi | API chủ yếu dành cho Official Account |
| Messenger cá nhân | API dành cho Page, không dành cho hộp thư cá nhân |
| Apple Notes | Không có API công khai |

Cách thay thế có thể dùng:

- Nút "Chia sẻ" từ app gốc sang web.
- Địa chỉ email riêng để chuyển tiếp ảnh và tin nhắn vào.
- Kết nối trực tiếp với các nguồn có API.

## 9. Gợi ý ba option A/B/C

[Suy luận, chưa chốt] Các gợi ý dưới đây đề xuất dùng chung bối cảnh, dữ liệu và giao diện cơ bản (70%) và thay đổi mức tự chủ của AI. Bảng dưới là gợi ý ban đầu. Bản nháp đã điều chỉnh theo ẩn số chính về cập nhật thông tin (AI tự cập nhật / AI đề xuất, người duyệt / người dùng tự hỏi; cùng dữ liệu D1–D6 và cùng nhiệm vụ) nằm trong [Three-option Design Sheet, mục 3–11](three-option-design-sheet.md#3-three-solution-options) và đang chờ nhóm duyệt.

| | Option A: AI tự làm | Option B: AI đề xuất, người duyệt | Option C: Người dùng tự hỏi |
|---|---|---|---|
| Trigger | Mỗi tối, tự động | Mỗi tối, tự động | Khi người dùng cần |
| AI action | Tự gom việc, tự đặt hạn chót và nhắc | Gom việc, đề xuất hạn chót và nhắc | Chatbot tìm và trả về ảnh hoặc tin nhắn gốc |
| User action | Xem báo cáo; sửa, xóa hoặc bỏ nhắc nếu sai | Xác nhận hoặc sửa từng việc trước khi nhắc được bật | Gõ câu hỏi, tự đặt nhắc |
| Trade-off chính | Ít thao tác nhất, nhưng sai thì người dùng có thể không biết | Đáng tin hơn, nhưng thêm bước | Người dùng kiểm soát hoàn toàn, nhưng phải nhớ mà hỏi |

**Dữ liệu chung gợi ý:** ảnh chụp bảng yêu cầu báo cáo có hạn nộp (giống trường hợp P01), một tin nhắn đổi lịch, một ghi chú lịch trình có giờ lệch với email (giống trường hợp P02). Thêm một ảnh **thiếu hạn chót** và một cặp nguồn **mâu thuẫn**.

**Thành phần chung của mỗi mục việc:** tên việc, hạn chót, ảnh thu nhỏ kèm nguồn và thời gian, phần chữ AI đọc được (sửa được), các nút ghim, đặt nhắc, thêm ghi chú, bỏ.

## 10. Cần quan sát ở buổi thử ngày 19

Nhiệm vụ dự kiến tập trung vào tình huống thông tin của một việc thay đổi và việc kiểm tra, cập nhật các mục liên quan. Câu nhiệm vụ nháp (giống nhau cho ba option): *"Hãy chuẩn bị cho mấy ngày tới: biết chắc mình phải làm gì, hạn và giờ nào là đúng, và nhắc việc của mình đã đúng chưa."* Các câu hỏi dưới đây là gợi ý khám phá bổ sung, chưa phải test script đã chốt.

- Tester có phát hiện hạn và giờ đã thay đổi không? Có xử lý nhắc việc cũ không?

- Người dùng có mở ảnh hoặc tin nhắn gốc để kiểm tra danh sách AI tạo ra không?
- Họ có sửa phần chữ hoặc hạn chót AI đọc được không?
- Khi tìm kiếm, họ gõ từ khóa gì? Chatbot có trả đúng ảnh không?
- Họ tìm việc theo ngày hay theo app nguồn?
- Họ có trả lời câu hỏi xác nhận của AI không, hay bỏ qua? Số câu hỏi là vừa hay phiền?
- Khi thấy cảnh báo hai nguồn lệch nhau, họ phản ứng thế nào?
- Ở bước xin quyền kết nối app, họ có ngần ngại hay dừng lại không?

## 11. Câu hỏi còn mở

- Tình huống khó tìm lại hoặc phải cập nhật lặp lại thường xuyên đến đâu? Cần phỏng vấn thêm.
- Người chỉ dùng một nơi để ghi việc có gặp vấn đề tương tự không?
- Người dùng chấp nhận cho web đọc dữ liệu từ app nào, và tới mức nào?
- Đề bài quy định 3 option phải cùng một hướng hay ba hướng khác nhau? Cần đối chiếu với đề gốc.
