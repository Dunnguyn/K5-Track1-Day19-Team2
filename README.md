# Báo cáo nhóm — Team2
> Trạng thái: HOÀN THIỆN

## 1. Case của nhóm

Case 5 — Ghi chú: Gom việc từ ghi chú (AI Notes). Xem [thành viên và phân công](TEAM.md). Hạn nộp: 23:59 ngày 03/12/2026.

## 2. Hypothesis Problem

| Thành tố | Nội dung |
| --- | --- |
| Situation | Thông tin của một việc đã ghi thay đổi, hoặc người dùng không chắc nó còn đúng |
| User | Người đang theo dõi nhiều việc học hoặc công việc |
| Job | Kiểm tra thông tin nào đúng và cập nhật nó cùng các mục liên quan (hạn, lịch, nhắc việc) |
| Barrier | Phải tự nhớ mục cần sửa, tự đối chiếu nguồn khác hoặc hỏi người khác; nhắc việc nằm tách khỏi ghi chú |
| Consequence | Tốn thời gian cập nhật (P01 khoảng 15 phút chờ; P02 10–15 phút) và có thể để lại nhắc việc cũ |

Chi tiết và nguồn: [Three-option Design Sheet](three-option-design-sheet.md), [Insight & Problem — bản chốt](day19-insight-problem-final.md).

## 3. Three Solution Options

| Option | Mô tả | Prototype |
| --- | --- | --- |
| A | AI tự cập nhật — AI tự sửa lúc 21:00, ghi nhật ký, có Undo | [Option A](mvp/a.html) |
| B | AI đề xuất, bạn duyệt — chưa đổi gì tới khi người dùng Chấp nhận | [Option B](mvp/b.html) |
| C | Hỏi trợ lý — chỉ trả lời khi được hỏi, kèm nguồn gốc | [Option C](mvp/c.html) |

**Prototype cuối cùng của nhóm: Option A — bản A đã tái cấu trúc theo Next Change.** A/B/C là ba phương án dùng để so sánh; bản nộp cuối là **A** sau khi áp dụng thay đổi ở mục 5.

Option B (AI đề xuất, người duyệt) vẫn được giữ trong repo để so sánh nhưng **không nằm trong bản nộp cuối**; bản nộp cuối là **A**.

Liên kết và trạng thái: [Prototype Link](prototype-link.md). Bản MVP dùng chung dữ liệu D1–D6 và nhiệm vụ, chỉ khác mức tự chủ của AI.

## 4. Đóng góp của từng thành viên

### Nguyễn Thị Thùy Dung

- Evidence Continuity và tổng hợp bằng chứng ngày 17.
- Phân tích insight, Hypothesis Problem và Comparison Contract.
- Điều phối kiểm thử VuDinhDang; hoàn thiện Feedback Note 1.

### Nguyễn Tuấn Bách

- Thiết kế ba option và Human–AI Decision Table.
- Xây dựng MVP A/B/C, đặc biệt Bản C (trợ lý có thêm/sửa lịch).
- Điều phối kiểm thử VuNhatMinh; hoàn thiện Feedback Note 2.

## 5. Dữ liệu kiểm thử & Bài học

- **Pattern:** Cả hai tester chọn **Option A** (mượt, ít thao tác, có Undo); cả ba bản đều thiếu một khung tổng hợp rõ ràng theo thời gian.
- **Counter-evidence:** A được chọn nhưng vẫn lỗi OCR (ảnh nhiều ngày tháng) và thiếu ngày trong báo cáo — "được chọn" không đồng nghĩa "đã hoàn chỉnh".
- **Next Change:** Tái cấu trúc quanh **một khung lịch–plan tổng hợp** — hiển thị rõ ngày + giờ, đưa "Mấy ngày tới" lên trang đầu, cho thao tác/hoàn tác ngay trong khung lịch–plan của **A**, lược nút "vì sao".
- **Still Unproven:** Tái cấu trúc có thực sự hết rối không; lược nút "vì sao" có làm mất niềm tin không; hành vi ngoài hai tester.

Chi tiết: [tổng hợp nhóm](group-feedback-synthesis.md), [Feedback Dung/VuDinhDang](prototype-feedback-2A202603552.md), [Feedback Bách/VuNhatMinh](prototype-feedback-2A202603596.md).

## 6. AI Support Log

Xem [AI Support Log](ai-support-log.md).

## Phụ lục: Điều hướng repository

| Nội dung | Tài liệu |
| --- | --- |
| Nhóm | [TEAM](TEAM.md) |
| Thiết kế | [Three-option Design Sheet](three-option-design-sheet.md) |
| Prototype | [Prototype Link](prototype-link.md) · [Skeleton](prototype/README.md) |
| MVP trải nghiệm | [mvp/](mvp/index.html) · 3 bản A/B/C (bản nộp cuối là A), tập trung insight cập nhật khi thông tin thay đổi |
| Kiểm thử | [Kế hoạch](testing/testing-plan.md) · [Kịch bản](testing/test-script.md) · [Quan sát](testing/observation-checklist.md) |
| Bằng chứng ngày 17 | [Danh mục](evidence/README.md) |
| Tổng hợp | [Group Feedback Synthesis](group-feedback-synthesis.md) |
| AI | [AI Support Log](ai-support-log.md) |

### Pre-flight Checklist

- [x] Kiểm tra Evidence Continuity và Hypothesis Problem.
- [x] Hoàn thiện Comparison Contract và Human–AI Decision Table.
- [x] Kiểm tra ba prototype và quyền truy cập.
- [x] Thực hiện hai phiên độc lập, mỗi tester trải nghiệm A/B/C.
- [x] Hoàn thiện hai Feedback Notes và tổng hợp nhóm.
- [x] Đối chiếu đủ năm Quality Gates và các liên kết.
