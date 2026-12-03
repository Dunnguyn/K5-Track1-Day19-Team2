# Prototype Feedback Note — Tester 2
> Trạng thái: DRAFT — ghi lại từ phản hồi phiên dùng thử thực tế (ảnh ghi chép của người phỏng vấn).

## 1. Session Information

- Interviewer: (thành viên phỏng vấn Tester 2 — điền tên)
- Tester ID: Tester 2
- Tester Context: (điền bối cảnh — dùng thử ba phương án A/B/C cùng một nhiệm vụ)
- Ngày giờ kiểm thử: (điền)
- Thứ tự trải nghiệm: A → B → C
- Relevant Context Question: (điền)
- Outcome Task: "Hãy chuẩn bị cho mấy ngày tới: biết chắc mình phải làm gì, hạn và giờ nào là đúng, và nhắc việc của mình đã đúng chưa."

## 2. Behavioral Observation

| Tiêu chí | Option A | Option B | Option C |
| --- | --- | --- | --- |
| First Action | Chưa ghi nhận | Chưa ghi nhận | Chưa ghi nhận |
| Hesitation | Thấp — chỉ vướng chỗ thiếu ngày và nút "vì sao" | Cao — báo cáo rối, phải mở lịch đối chiếu | Cao — trợ lý chiếm màn hình, tin nhắn trôi |
| Evidence Checking | Muốn check đúng/sai thay vì đọc giải thích | Phải mở lịch ra check lại và check trùng | Chưa ghi nhận |
| Misunderstanding | Báo cáo chỉ ghi giờ, không rõ ngày của việc | Không tưởng tượng được việc đang ở đâu trong lịch | Tin nhắn và lịch bị rối vì quá nhiều thông tin |
| Help Needed | Cần nút "vì sao" gọn hơn (chỉ check đúng/sai) | Cần gộp việc duyệt vào khung lịch/plan | Cần giảm thông tin, tránh chiếm màn hình |
| Correction / Recovery | Chưa ghi nhận | Chưa ghi nhận | Phải kéo lên lại khi tin nhắn trôi xuống |
| Task Completion | Chưa ghi nhận | Chưa ghi nhận | Chưa ghi nhận |
| Completion Time | Chưa ghi nhận | Chưa ghi nhận | Chưa ghi nhận |

## 3. Comparison Feedback

- Selected Option: **A** (tín hiệu tốt nhất; "mấy ngày tới ổn, dễ dùng, cần thiết").
- Key Trade-offs:
  - A: mượt và dễ dùng, nhưng phải sửa cách hiển thị thời gian/ngày và lược bớt nút "vì sao".
  - B: kiểm soát được nhưng báo cáo rối, thiếu ngữ cảnh lịch nên phải mở lịch đối chiếu và check trùng.
  - C: kiểm soát hoàn toàn nhưng trải nghiệm chat chiếm màn hình, tin nhắn trôi và quá tải thông tin.
- Lý do lựa chọn: A cho cảm giác dễ dùng, cần thiết và ít ma sát nhất; các vấn đề còn lại thiên về trình bày.
- Counter-evidence: A tưởng ổn nhưng phần báo cáo lại **không ghi rõ ngày**, chỉ ghi giờ; nút "vì sao" **không có tác dụng lắm**.
- Trích dẫn nguyên văn:
  - A: *"trong phần báo cáo thì lại không ghi rõ ngày của việc, chỉ ghi giờ"*; *"nút vì sao … không có tác dụng lắm, người dùng chỉ cần check đúng hay sai là được"*; *"mấy ngày tới ổn, dễ dùng, cần thiết, nhưng nên đưa lên trang đầu"*.
  - B: *"cách hiện tại hơi rối … không tưởng tượng được nó thực sự ở đâu, phải mở lịch ra check lại, xong còn phải check trùng"*; *"nên để nó theo dạng lịch hoặc tích hợp vào plan của mấy ngày tới và duyệt ở trong đó luôn"*.
  - C: *"trợ lý lại chiếm màn hình, tin nhắn bị trôi xuống, phải kéo lên lại bất tiện"*; *"đưa nhiều thông tin quá khiến tin nhắn và lịch bị rối"*.

## 4. Four Cognitive Layers

- **OBSERVED:** Tester nêu A thiếu ngày trong báo cáo (chỉ có giờ), nút "vì sao" không hữu ích, nên đưa "mấy ngày tới" lên trang đầu; B báo cáo rối, không thấy việc ở đâu, phải mở lịch check trùng, nên tích hợp vào lịch/plan; C trợ lý chiếm màn hình, tin nhắn trôi, quá tải thông tin làm rối tin nhắn và lịch.
- **INTERPRETED:** Vấn đề không nằm ở mức tự chủ của AI mà ở **cách tổ chức và trình bày thông tin theo thời gian**. Cả A, B, C đều buộc người dùng tự dựng lại bức tranh "việc này ở đâu, khi nào" — A thiếu ngày, B thiếu khung lịch, C quá nhiều thông tin trong khung chat.
- **DECIDED — NEXT CHANGE (đề xuất cá nhân):** Tái cấu trúc quanh **một khung lịch–plan tổng hợp duy nhất**: hiển thị rõ ngày + giờ cho từng việc, đưa "Mấy ngày tới" lên trang đầu, và cho B duyệt ngay trong khung lịch/plan thay vì phải mở lịch riêng.
- **STILL UNPROVEN:** Chưa biết sau khi thêm ngày và dời plan lên đầu thì A có hết vấn đề không; chưa test B/C sau khi tái cấu trúc; chưa có dữ liệu thời gian hoàn thành và First Action.
