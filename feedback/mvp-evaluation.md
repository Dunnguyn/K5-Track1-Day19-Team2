# Đánh giá ba MVP A/B/C dựa trên phản hồi người dùng
> Trạng thái: HOÀN THIỆN — đánh giá theo khung Gate 5 (Learning, Not Praise) từ phản hồi hành vi của hai người dùng.

Tài liệu này đánh giá ba phương án MVP (A · AI tự cập nhật, B · AI đề xuất người duyệt, C · Hỏi trợ lý) bằng cách bóc tách phản hồi người dùng thành hành vi quan sát được, diễn giải, quyết định và ẩn số. Mục tiêu là **học**, không phải tìm lời khen hay tuyên bố sản phẩm đã sẵn sàng.

---

## 0. Nguồn dữ liệu và giới hạn

| Nguồn | Nội dung |
| --- | --- |
| 3 ảnh trong `feedback/` | Ghi chép đánh giá theo từng phương án A/B/C |
| VuDinhDang (báo lại sau phiên) | Hành vi thực tế trên A/B/C |
| [VuNhatMinh Feedback Note](tester-2-feedback-note.md) (ảnh ghi chép) | Hành vi thực tế trên A/B/C |

**Nguồn tham chiếu:** [Group Feedback Synthesis](../group-feedback-synthesis.md), [Three-option Design Sheet](../three-option-design-sheet.md), [MVP README](../mvp/README.md).

**Giới hạn dữ liệu (phải đọc trước khi kết luận):**

- Có **2 người thử** với hành vi quan sát thật, tương ứng 2 thành viên đã được duyệt — đủ **2 Feedback Note độc lập** theo mẫu.
- Chưa có đủ First Action / thời gian hoàn thành cho mọi phương án; không có bản ghi âm, không có số phiếu.
- Mẫu nhỏ. **Không** dùng tài liệu này để kết luận kiểu "100% người dùng hài lòng" hay "sẵn sàng thương mại hóa".

---

## 1. Phản hồi theo từng MVP (Fact-first)

### 1.1. Option A — AI tự cập nhật

**VuDinhDang:**

- Không có thời gian dừng hay chần chừ — luồng mượt; ít button, UI chia hợp lí, dễ dùng.
- Chỉ hỏi đúng 1 lần, về button "các bước tiếp theo".
- AI sai hiện tại đã có Undo.
- Điểm tắc: **OCR chưa tốt** — ảnh phức tạp chứa nhiều ngày tháng cùng lúc thì không scan được.

**VuNhatMinh:**

- Không nói rõ thời gian: trang tổng quan phần lịch ghi "ngày mai", nhưng **phần báo cáo không ghi rõ ngày của việc, chỉ ghi giờ**.
- Nút **"vì sao"** (giải thích) **không có tác dụng lắm**; người dùng chỉ cần **check đúng/sai** là được.
- Phần **"Mấy ngày tới" ổn, dễ dùng, cần thiết**, nhưng nên **đưa lên trang đầu** để dễ xem nhất.

| Tiêu chí khung | Ghi nhận |
| --- | --- |
| First Action | VuDinhDang thao tác ngay; VuNhatMinh xem trang tổng quan trước |
| Hesitation | Thấp — chỉ vướng chỗ thiếu ngày và nút "vì sao" |
| Evidence Checking | Muốn check đúng/sai hơn là đọc giải thích |
| Control & Recovery | Có Undo khi AI sai |
| Major Breakdown | OCR ảnh nhiều ngày tháng (T1); báo cáo thiếu ngày, nút "vì sao" thừa (T2) |
| Key Trade-off | Mượt, ít thao tác ↔ phụ thuộc chất lượng đọc/hiển thị thời gian |

### 1.2. Option B — AI đề xuất, bạn duyệt

**VuDinhDang:**

- Phải chủ động đọc hiểu và validate vì AI chỉ recommend; **khó kiểm tra bản cũ** khi AI gợi ý.
- **Nguồn rời rạc**; **bỏ qua không lưu lịch sử**, lần sau vẫn đề xuất y như cũ.

**VuNhatMinh:**

- Báo cáo **hơi rối**, nên xếp kỹ và đổi cách trình bày.
- Chỉ xem được việc cần duyệt mà **không tưởng tượng được nó thực sự ở đâu**; phải **mở lịch check lại**, rồi **check trùng**.
- Nên hiển thị **dạng lịch** hoặc **tích hợp vào plan "mấy ngày tới"** và duyệt ngay trong đó.

| Tiêu chí khung | Ghi nhận |
| --- | --- |
| First Action | Chưa ghi nhận |
| Hesitation | Cao — phải đọc/validate, báo cáo rối, phải mở lịch đối chiếu |
| Evidence Checking | Nguồn rời rạc, khó check bản cũ; phải check trùng với lịch |
| Control & Recovery | Có Bỏ qua/Sửa nhưng không lưu lịch sử, lần sau lặp lại |
| Major Breakdown | Thiếu ngữ cảnh tổng hợp (lịch/plan) + báo cáo rối |
| Key Trade-off | Kiểm soát tốt ↔ gánh nặng đọc/validate và phải mở lịch riêng |

### 1.3. Option C — Hỏi trợ lý

**VuDinhDang:**

- Phụ thuộc người dùng nhiều nhất: phải **hiểu toàn bộ nguồn và resource** mới chỉnh sửa đúng.

**VuNhatMinh:**

- Mỗi khi hỏi, **trợ lý chiếm màn hình**, tin nhắn bị trôi xuống, phải **kéo lên lại bất tiện**.
- Tin nhắn **trình bày hơi lộn xộn**, **đưa nhiều thông tin quá** khiến tin nhắn và lịch bị rối.

| Tiêu chí khung | Ghi nhận |
| --- | --- |
| First Action | Chưa ghi nhận |
| Hesitation | Cao — trợ lý chiếm màn hình, tin nhắn trôi |
| Evidence Checking | Phải tự hiểu toàn bộ nguồn/resource |
| Control & Recovery | Chưa ghi nhận (phải kéo lên lại khi tin nhắn trôi) |
| Major Breakdown | Quá tải thông tin + trải nghiệm chat/layout kém |
| Key Trade-off | Kiểm soát hoàn toàn ↔ quá tải thông tin và thao tác cuộn |

---

## 2. Ma trận đánh giá định tính ba MVP

Thang điểm định tính: **Mạnh / Khá / Yếu / Chưa có dữ liệu**. Đây là đánh giá của nhóm làm sản phẩm từ phản hồi, **không phải thống kê người dùng**.

| Tiêu chí | Option A | Option B | Option C |
| --- | --- | --- | --- |
| Độ mượt thao tác | Mạnh — không chần chừ (T1) | Yếu — rối, phải đọc/validate (T1, T2) | Yếu — chiếm màn hình (T2) |
| Gánh nặng người dùng | Thấp — ít nút, UI hợp lí (T1) | Cao — đọc hiểu + mở lịch check trùng (T1, T2) | Cao nhất — hiểu toàn bộ nguồn + quá tải (T1, T2) |
| Kiểm soát & phục hồi | Khá — có Undo (T1) | Khá — Bỏ qua/Sửa, nhưng không lưu lịch sử (T1) | Chưa có dữ liệu |
| Rõ ràng thời gian/ngày | Yếu — báo cáo chỉ ghi giờ (T2); OCR ảnh nhiều ngày (T1) | Yếu — thiếu ngữ cảnh lịch (T2) | Yếu — tin nhắn/lịch rối (T2) |
| Tổ chức/trình bày thông tin | Khá — "Mấy ngày tới" tốt nhưng nên đưa lên đầu (T2) | Yếu — báo cáo rối, rời rạc (T1, T2) | Yếu — quá tải thông tin (T1, T2) |
| Đúng vấn đề gốc (người dùng không biết có thay đổi) | Khá | Khá | Yếu |

**Nhận định tổng hợp:**

- **A** vẫn là tín hiệu tốt nhất ở cả 2 người thử: mượt, ít nút, có Undo, "Mấy ngày tới" hữu ích. Vấn đề của A thiên về **hiển thị thời gian/ngày và bố cục**, cộng lỗi **OCR** (T1).
- **B** bị cả 2 người thử chỉ ra cùng một điểm: **thiếu ngữ cảnh tổng hợp** — nguồn rời rạc (T1), phải mở lịch check trùng (T2), báo cáo rối.
- **C** bị cả 2 người thử chỉ ra: **quá tải thông tin** — phải hiểu toàn bộ nguồn (T1), chiếm màn hình và rối (T2).
- **Điểm chung 2/2:** cả ba bản chưa tổ chức thông tin thành **một khung tổng hợp rõ ràng theo thời gian** (A thiếu ngày, B thiếu lịch/plan, C rối tin nhắn+lịch).

---

## 3. Bóc tách 4 tầng tư duy sư phạm

### 3.1. OBSERVED (quan sát khách quan thuần túy)

- **A:** T1 không chần chừ, ít nút, có Undo, OCR không đọc được ảnh nhiều ngày tháng. T2 nói báo cáo chỉ ghi giờ không ghi ngày; nút "vì sao" không hữu ích, chỉ cần check đúng/sai; "Mấy ngày tới" ổn nhưng nên đưa lên trang đầu.
- **B:** T1 phải đọc/validate nhiều, khó check bản cũ, nguồn rời rạc, bỏ qua không lưu lịch sử. T2 nói báo cáo rối, không thấy việc ở đâu, phải mở lịch check trùng, nên tích hợp vào lịch/plan.
- **C:** T1 phải hiểu toàn bộ nguồn/resource. T2 nói trợ lý chiếm màn hình, tin nhắn trôi phải kéo lên, nhiều thông tin quá làm rối.
- **Chưa ghi nhận:** First Action và thời gian hoàn thành của B/C; việc mở nguồn gốc ở cả ba.

### 3.2. INTERPRETED (diễn giải của nhóm làm sản phẩm)

- **Vấn đề chính không phải mức tự chủ của AI mà là kiến trúc thông tin.** Cả ba bản đều buộc người dùng tự dựng lại bức tranh "việc này ở đâu, khi nào". A thiếu ngày, B thiếu khung lịch, C quá nhiều thông tin trong khung chat.
- **Nút "vì sao" của A không khớp nhu cầu:** người dùng muốn kiểm tra đúng/sai nhanh hơn là đọc giải thích. Đây là tín hiệu bỏ bớt chi tiết, không phải thêm.
- **B thất bại ở ngữ cảnh, không ở cơ chế duyệt:** người dùng sẵn sàng duyệt, nhưng cần thấy việc nằm ở đâu trong lịch và tránh trùng.
- **C quá tải vì dồn mọi thứ vào khung chat:** chiếm màn hình và làm rối cả tin nhắn lẫn lịch.

### 3.3. DECIDED — NEXT CHANGE (quyết định cho vòng sau)

- **Prototype cuối cùng: Option A — đã tái cấu trúc theo Next Change dưới đây.**
- **Chốt một Next Change duy nhất:** **tái cấu trúc thông tin quanh một khung lịch–plan tổng hợp duy nhất cho bản A** — hiển thị rõ **ngày + giờ** cho từng việc, đưa **"Mấy ngày tới" lên trang đầu**, và cho **thao tác/hoàn tác ngay trong khung lịch–plan của A** thay vì mở lịch riêng. (Chi tiết ở mục 5.)
- **Việc phụ (không phải Next Change):** lược nút "vì sao", chỉ giữ check đúng/sai; cải thiện OCR ảnh nhiều ngày tháng; lưu lịch sử khi Bỏ qua/Sửa.

### 3.4. STILL UNPROVEN (điều chưa thể chứng minh)

- Chưa test lại A sau khi thêm ngày và dời "Mấy ngày tới" lên đầu — chưa biết có hết vấn đề không.
- Chưa test B sau khi tích hợp vào lịch/plan — chưa biết có giảm rối và check trùng không.
- Chưa test C sau khi giảm thông tin — chưa biết có hết chiếm màn hình/rối không.
- Chưa có First Action và thời gian hoàn thành đầy đủ cho mọi phương án.

---

## 4. Bảng tổng hợp phản hồi toàn đội

| Nội dung đối chiếu | VuDinhDang | VuNhatMinh | Quy luật lặp lại / Điểm đối lập |
| --- | --- | --- | --- |
| First Action | A: thao tác ngay | A: xem trang tổng quan trước; B/C chưa ghi nhận | A dễ bắt nhịp nhất |
| Hesitation | A gần như không; B/C cao | A thấp; B rối; C chiếm màn hình | **Lặp lại:** A mượt nhất, B/C nặng |
| Evidence Checking | B khó check bản cũ; C phải hiểu toàn bộ nguồn | B phải mở lịch check trùng; A chỉ cần check đúng/sai | **Lặp lại:** B/C thiếu khung kiểm tra gọn |
| Control Taken | A có Undo; B không lưu lịch sử | A cần bớt nút "vì sao" | A phục hồi tốt nhất |
| Selected Option | A | A | **A được chọn ở cả 2 người thử** |
| Key Trade-off | A mượt ↔ phụ thuộc OCR; B kiểm soát ↔ nặng | A dễ dùng ↔ thiếu ngày; B kiểm soát ↔ rối; C kiểm soát ↔ quá tải | Tự chủ cao vs kiểm soát cao |
| Major Breakdown | A: OCR; B: nguồn rời rạc; C: hiểu toàn bộ nguồn | A: thiếu ngày; B: rối/thiếu lịch; C: quá tải thông tin | **Lặp lại 2/2:** thiếu khung tổng hợp theo thời gian |

---

## 5. Một Next Change duy nhất của nhóm

**Quyết định:** **Prototype cuối cùng là Option A, được tái cấu trúc thông tin quanh một khung lịch–plan tổng hợp duy nhất:**
1. Mỗi việc hiển thị rõ **ngày + giờ** (không chỉ giờ).
2. Đưa **"Mấy ngày tới" lên trang đầu** — màn hình dễ xem nhất.
3. Cho **thao tác/hoàn tác ngay trong khung lịch–plan của A**, thay vì phải mở lịch riêng và check trùng.
4. Lược nút **"vì sao"**, chỉ giữ check đúng/sai.

- **Bằng chứng dẫn dắt:**
  - T2-A: *"phần báo cáo thì lại không ghi rõ ngày của việc, chỉ ghi giờ"*; *"nên đưa lên trang đầu"*.
  - T2-B: *"không tưởng tượng được nó thực sự ở đâu, phải mở lịch ra check lại, xong còn phải check trùng"*; muốn *"tích hợp vào plan của mấy ngày tới và duyệt ở trong đó"*.
  - T2-C: *"đưa nhiều thông tin quá khiến tin nhắn và lịch bị rối"*.
  - T1-B: *"nguồn rời rạc"*, *"khó kiểm tra bản cũ"*; T1-C: *"phải hiểu toàn bộ nguồn và resource"*.
- **Vì sao chọn đúng một điều này:** đây là **quy luật lặp lại ở cả 2 người thử và cả 3 phương án** (thiếu khung tổng hợp theo thời gian). A là phương án được chọn ở cả 2 người, nên tái cấu trúc thông tin là cách củng cố hướng đi thay vì mở thêm tính năng.
- **Vì sao không chọn OCR làm Next Change vòng này:** lỗi OCR mới được nêu ở T1, chưa lặp lại ở T2; đưa vào việc phụ, sẽ kiểm chứng lại ở vòng sau.

---

## 6. Still Unproven sau hai người thử

- **Chưa chứng minh** tái cấu trúc lịch–plan có làm A hết vấn đề ngày/giờ và làm B/C bớt rối không.
- **Chưa chứng minh** việc lược nút "vì sao" có làm người dùng mất niềm tin hay không.
- **Chưa chứng minh** người dùng có mở nguồn gốc kiểm tra hay tin ngay kết quả AI.
- **Chưa có** First Action và thời gian hoàn thành đầy đủ cho mọi phương án.

---

## 7. Gate 5 — Learning, Not Praise

| Điều kiện | Trạng thái | Ghi chú |
| --- | --- | --- |
| Có đủ Feedback Note độc lập (2 thành viên → 2 tester) | **ĐẠT (2/2)** | Đã có VuDinhDang và [VuNhatMinh](tester-2-feedback-note.md) |
| Chỉ ra quy luật lặp lại / mâu thuẫn | ĐẠT | Lặp 2/2: thiếu khung tổng hợp theo thời gian; A được chọn ở cả hai |
| Chốt được đúng một Next Change | ĐẠT | Tái cấu trúc quanh khung lịch–plan (mục 5) |
| Nêu rõ Still Unproven | ĐẠT | Mục 6 |
| Không kết luận vượt quá phạm vi dữ liệu | ĐẠT | Không dùng số liệu thống kê, không tuyên bố sẵn sàng thị trường |

**Kết luận Gate 5:** **PASS** — có 2 Feedback Note độc lập (đúng quy mô team 2 thành viên), chỉ ra được quy luật lặp lại, chốt được một Next Change và nêu rõ Still Unproven.

---

## 8. Việc nên làm tiếp (không chặn Gate 5)

1. Bổ sung First Action và thời gian hoàn thành cho mọi phương án để dữ liệu chắc hơn.
2. Test lại sau khi áp dụng Next Change (thêm ngày, dời "Mấy ngày tới" lên đầu, duyệt trong lịch/plan).
3. Kiểm chứng lại lỗi OCR với ảnh nhiều ngày tháng.
4. Giữ Next Change ở mục 5 nếu dữ liệu mới không bác lại; nếu bác lại, ghi rõ dữ kiện nào khiến đổi quyết định.
