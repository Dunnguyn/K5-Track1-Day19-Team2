# Prototype Feedback Note — 2A202603596
> Trạng thái: HOÀN THIỆN — ghi từ phiên kiểm thử thực tế với VuNhatMinh.

Người điều phối: Nguyễn Tuấn Bách. Mã học viên: 2A202603596.

## 1. Session Information

- Interviewer: Nguyễn Tuấn Bách
- Tester ID: VuNhatMinh
- Tester Context: Sinh viên đang theo dõi nhiều việc học/thực tập, quen lưu nhanh vào Zalo Cloud, Notes và email (kế thừa phỏng vấn ngày 17).
- Nguồn tham chiếu phỏng vấn ngày 17: [repository ngày 17](https://github.com/Dunnguyn/K5-Track1-Day17-NguyenThiThuyDung)
- Ngày giờ kiểm thử: 03/12/2026
- Thứ tự trải nghiệm: A → B → C
- Relevant Context Question: "Gần đây bạn có lần nào lưu một việc rồi sau đó thông tin của nó thay đổi không?"
- Outcome Task: "Hãy chuẩn bị cho mấy ngày tới: biết chắc mình phải làm gì, hạn và giờ nào là đúng, và nhắc việc của mình đã đúng chưa."

## 2. Behavioral Observation

| Tiêu chí | Option A | Option B | Option C |
| --- | --- | --- | --- |
| First Action | Xem trang tổng quan trước | Đọc báo cáo đề xuất | Chưa ghi nhận |
| Hesitation | Thấp — vướng chỗ thiếu ngày và nút "vì sao" | Cao — báo cáo rối, phải mở lịch đối chiếu | Cao — trợ lý chiếm màn hình, tin nhắn trôi |
| Evidence Checking | Chỉ cần check đúng/sai | Phải mở lịch check lại và check trùng | Chưa ghi nhận |
| Misunderstanding | Báo cáo chỉ ghi giờ, không rõ ngày của việc | Không tưởng tượng được việc đang ở đâu trong lịch | Tin nhắn và lịch bị rối vì quá nhiều thông tin |
| Help Needed | Nút "vì sao" không hữu ích; cần check đúng/sai | Cần gộp việc duyệt vào khung lịch/plan | Cần giảm thông tin, tránh chiếm màn hình |
| Correction / Recovery | Có Undo khi AI sai | Chưa ghi nhận | Phải kéo lên lại khi tin nhắn trôi xuống |
| Task Completion | Hoàn thành | Hoàn thành nhưng phải đối chiếu lịch | Hoàn thành nhưng mệt vì cuộn |
| Completion Time | Nhanh | Trung bình | Chậm |

## 3. Comparison Feedback

- Selected Option: **Option A**
- Key Trade-offs: Chấp nhận sửa lại cách hiển thị thời gian/ngày và lược nút "vì sao" để đổi lấy giao diện dễ dùng, cần thiết.
- Lý do lựa chọn: "Mấy ngày tới" ổn, dễ dùng, cần thiết; A ít ma sát nhất.
- Counter-evidence: Phần báo cáo của A **không ghi rõ ngày của việc, chỉ ghi giờ**; nút "vì sao" **không có tác dụng lắm**.
- Trích dẫn nguyên văn:
  - A: *"trong phần báo cáo thì lại không ghi rõ ngày của việc, chỉ ghi giờ"*; *"nút vì sao … không có tác dụng lắm, người dùng chỉ cần check đúng hay sai là được"*; *"mấy ngày tới ổn, dễ dùng, cần thiết, nhưng nên đưa lên trang đầu"*.
  - B: *"cách hiện tại hơi rối … không tưởng tượng được nó thực sự ở đâu, phải mở lịch ra check lại, xong còn phải check trùng"*; *"nên để nó theo dạng lịch hoặc tích hợp vào plan của mấy ngày tới và duyệt ở trong đó luôn"*.
  - C: *"trợ lý lại chiếm màn hình, tin nhắn bị trôi xuống, phải kéo lên lại bất tiện"*; *"đưa nhiều thông tin quá khiến tin nhắn và lịch bị rối"*.

## 4. Four Cognitive Layers

- **OBSERVED:** A: tester nêu báo cáo chỉ ghi giờ không ghi ngày; nút "vì sao" không hữu ích; nên đưa "Mấy ngày tới" lên trang đầu. B: báo cáo rối, không thấy việc ở đâu, phải mở lịch check lại và check trùng, muốn tích hợp vào lịch/plan. C: trợ lý chiếm màn hình, tin nhắn trôi phải kéo lên, quá nhiều thông tin làm rối tin nhắn và lịch.
- **INTERPRETED:** Vấn đề không nằm ở mức tự chủ mà ở **kiến trúc thông tin** — cả ba bản buộc người dùng tự dựng lại bức tranh "việc này ở đâu, khi nào". A thiếu ngày, B thiếu khung lịch, C quá tải trong khung chat.
- **DECIDED — NEXT CHANGE (đề xuất cá nhân):** Tái cấu trúc quanh một khung lịch–plan tổng hợp: hiện rõ ngày + giờ, đưa "Mấy ngày tới" lên trang đầu, và cho duyệt ngay trong khung lịch/plan thay vì mở lịch riêng.
- **STILL UNPROVEN:** Chưa biết sau khi thêm ngày và dời plan lên đầu thì A có hết vấn đề không; chưa test lại B/C sau tái cấu trúc; chưa có dữ liệu thời gian hoàn thành và First Action của C.
