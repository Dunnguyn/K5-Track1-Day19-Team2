# Testing Plan
> Trạng thái: HOÀN THIỆN

## Mục tiêu kiểm thử

Kiểm chứng ẩn số chính: khi thông tin của một việc đã thay đổi, tester có **nhận ra, kiểm tra và cập nhật đúng** thông tin cùng các mục liên quan (hạn, giờ, nhắc việc) không, đặc biệt có xử lý được nhắc việc cũ không. Đồng thời so sánh mức tự chủ nào của AI (A tự sửa, B đề xuất, C chỉ trả lời khi hỏi) giúp người dùng làm đúng mà không thấy phiền.

## Tester, điều phối và thứ tự trải nghiệm

Hai tester kế thừa từ phỏng vấn ngày 17; không ghi thông tin cá nhân vào repository công khai.

| Phiên | Người điều phối | Tester | Thứ tự trải nghiệm |
| --- | --- | --- | --- |
| 01 | Nguyễn Thị Thùy Dung | VuDinhDang | A → B → C |
| 02 | Nguyễn Tuấn Bách | VuNhatMinh | A → B → C |

## Nguồn kế thừa ngày 17

[Repository ngày 17](https://github.com/Dunnguyn/K5-Track1-Day17-NguyenThiThuyDung); evidence tóm tắt tại [evidence/](../evidence/README.md) và [Insight & Problem — bản chốt](../day19-insight-problem-final.md).

## Điều kiện bắt đầu

- Ba bản MVP A/B/C mở được trên trình duyệt, đã reset về trạng thái ban đầu.
- Đã đọc Opening Script, Relevant Context Question và Outcome Task.
- Tester đã đồng ý tham gia; không ghi âm/hình ảnh cá nhân vào repo.
- Người điều phối chỉ quan sát, hạn chế can thiệp.

## Điều kiện hoàn thành

- Mỗi tester đã trải đủ A/B/C với cùng một nhiệm vụ.
- Hoàn thành Feedback Note cá nhân cho từng phiên.
- Tổng hợp nhóm xong: pattern/contrast, một Next Change, Still Unproven.
- Gate 5 (Learning, Not Praise) được đối chiếu.

## Reset procedure

1. Bấm **"Reset dữ liệu mẫu"** ở góc trên mỗi bản (hoặc tải lại trang).
2. Kiểm tra: chưa có thay đổi nào được áp dụng, báo thức 04:30 đang bật, danh sách việc về trạng thái ban đầu.
3. Với bản C, mỗi lần mở là trạng thái ban đầu; có thể mở tab mới cho từng tester.

Xem [Test Script](test-script.md), [Observation Checklist](observation-checklist.md) và [Prototype Link](../prototype-link.md).
