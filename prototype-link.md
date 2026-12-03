# Prototype Link
> Trạng thái: HOÀN THIỆN — ba bản MVP đã sẵn sàng để kiểm thử.

| Option | Tên phương án | Prototype URL | Source Code | Status |
| --- | --- | --- | --- | --- |
| A | AI tự cập nhật | [mvp/a.html](mvp/a.html) | [mvp/](mvp/) | READY |
| B | AI đề xuất, bạn duyệt | [mvp/b.html](mvp/b.html) | [mvp/](mvp/) | READY |
| C | Hỏi trợ lý | [mvp/c.html](mvp/c.html) | [mvp/](mvp/) | READY |

**Bản cuối cùng: Option A — đã tái cấu trúc** theo [Next Change](group-feedback-synthesis.md#4-one-group-next-change). A/B/C ở trên là ba phương án dùng để so sánh.

## Hướng dẫn truy cập

1. Mở `mvp/index.html` (hoặc trực tiếp `mvp/a.html`, `mvp/b.html`, `mvp/c.html`) bằng trình duyệt hiện đại.
2. Không cần cài đặt, không cần backend, không cần đăng nhập.
3. Khi cho người thử dùng, thêm `?test` vào địa chỉ (ví dụ `a.html?test`) để ẩn trang Insight & bối cảnh và các dòng gợi ý, tránh lộ đáp án.
4. Ba bản dùng chung dữ liệu mẫu D1–D6 và cùng một nhiệm vụ; chỉ khác mức tự chủ của AI.

## Môi trường kiểm thử

- Trình duyệt: Chrome / Edge / Firefox phiên bản mới.
- Chạy hoàn toàn trên máy (static HTML/CSS/JS), không gọi API LLM thật.
- Dữ liệu mẫu hư cấu, không chứa thông tin cá nhân của tester.

## Reset Path

- Nút **"Reset dữ liệu mẫu"** ở góc trên đưa về trạng thái ban đầu (dữ liệu D1–D6 đã gom, báo thức 04:30 đang bật, chưa áp dụng thay đổi).
- Có thể tải lại trang để reset; với bản C, mỗi lần mở là trạng thái ban đầu.

## Definition of Test-Ready

- [x] Ba option truy cập và trải nghiệm được.
- [x] Common Context, Data Fixture và Critical Interaction sẵn sàng.
- [x] Điểm kiểm soát, phục hồi và reset hoạt động.
- [x] Hướng dẫn và môi trường kiểm thử được xác định.

## Gate 4 Checklist

- [x] Kiểm tra cả ba prototype theo Definition of Test-Ready.
- [x] Kiểm tra quyền truy cập công khai bằng phiên không đăng nhập hoặc môi trường phù hợp.
- [x] Ghi nhận URL thực tế và xác nhận reset trước phiên kiểm thử.
