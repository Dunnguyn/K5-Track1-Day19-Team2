/* Gom Việc — dữ liệu mẫu D1–D6 (giống hệt nhau ở ba bản A/B/C) và danh sách việc, nhắc việc ban đầu.
   Phần "AI đọc được" của từng nguồn phải khớp với ENT trong research.js. Dữ liệu hư cấu. */
(function (root) {
  "use strict";

  const REQ = "Bổ sung phần biện luận cận lâm sàng";
  const TODAY = "2026-12-09";
  const TOMORROW = "2026-12-10";

  const SOURCES = {
    D1: {
      id: "D1", kind: "image", short: "Ảnh bảng 07/12",
      app: "Zalo · Cloud của tôi", when: "Thứ Hai 07/12 · 09:15",
      thumb: "assets/img/board-report.svg",
      title: "Ảnh bảng báo cáo ca lâm sàng",
      preview: "Báo cáo ca lâm sàng — nộp Thứ Sáu 11/12",
      ocr: "BÁO CÁO CA LÂM SÀNG\nNhóm 3 – 1 ca bệnh tự chọn\n- Bệnh sử, khám lâm sàng\n- Cận lâm sàng\n- Chẩn đoán, hướng điều trị\nNộp: [[Thứ Sáu 11/12]]",
    },
    D2: {
      id: "D2", kind: "message", short: "Tin nhắn nhóm 08/12",
      app: "Zalo · Nhóm thực tập Nội 3", when: "Thứ Ba 08/12 · 17:40",
      sender: "Lan (nhóm trưởng)", title: "Tin nhắn nhóm",
      preview: "“BS dặn thêm: bổ sung phần biện luận… hạn lùi sang Thứ Hai 14/12…”",
      body: "BS dặn thêm: bổ sung phần biện luận cận lâm sàng, hạn lùi sang Thứ Hai 14/12 nha mọi người 🙏",
    },
    D3: {
      id: "D3", kind: "note", short: "Ghi chú 06/12",
      app: "Notes", when: "Chủ nhật 06/12", title: "Ghi chú “Lịch ra Hà Nội”",
      preview: "Bay 07:00 · nhận phòng 11:00 · gặp Minh 14:00 · thi 08:00",
      lines: [
        "<b>Thứ Năm 10/12</b>",
        "☐ Bay SGN → HAN 07:00",
        "☐ Nhận phòng khách sạn 11:00",
        "☐ Gặp Minh 14:00",
        "Báo thức 04:30",
        "",
        "<b>Thứ Bảy 12/12</b>",
        "☐ Thi 08:00 — mang CCCD, thẻ dự thi",
        "Báo thức 06:00",
      ],
    },
    D4: {
      id: "D4", kind: "email", short: "Email đổi vé 08/12",
      app: "Email", when: "Thứ Ba 08/12 · 20:05",
      from: "Đặt vé máy bay <no-reply@datve.example>",
      subject: "Xác nhận thay đổi hành trình",
      title: "Email đổi vé máy bay",
      preview: "Chuyến bay SGN → HAN đổi sang 13:00 · Thứ Năm 10/12",
      body: "Chuyến bay SGN → HAN của bạn đã được đổi.\n\nNgày bay: Thứ Năm 10/12/2026\nGiờ khởi hành mới: 13:00\n\nVui lòng có mặt tại sân bay trước giờ khởi hành ít nhất 90 phút.",
    },
    D5: {
      id: "D5", kind: "image", short: "Ảnh thông báo 08/12",
      app: "Zalo · Cloud của tôi", when: "Thứ Ba 08/12 · 10:02",
      thumb: "assets/img/notice-form.svg",
      title: "Ảnh thông báo nộp phiếu đăng ký thi",
      preview: "Nộp phiếu đăng ký thi tại phòng đào tạo — không ghi hạn",
      ocr: "THÔNG BÁO\nSinh viên nộp phiếu đăng ký thi tại phòng đào tạo [[P.105]].\nMang theo thẻ sinh viên.",
      note: "Ảnh không ghi hạn nộp — nên AI không tự đoán. Số phòng đọc từ ảnh, chưa chắc.",
    },
    D6: {
      id: "D6", kind: "image", short: "Ảnh thực đơn 07/12",
      app: "Zalo · Cloud của tôi", when: "Thứ Hai 07/12 · 12:30",
      thumb: "assets/img/menu.svg",
      title: "Ảnh thực đơn căn tin",
      preview: "Thực đơn căn tin — không phải việc cần làm",
      ocr: "THỰC ĐƠN CĂNG TIN\nCơm gà 30k · Bún bò 35k · Cơm chay 25k · Trà đá 3k",
      note: "Không phải việc cần làm — AI đã bỏ qua, không đưa vào danh sách.",
    },
  };
  /* Thứ tự hiển thị: mới nhất trước. */
  const SOURCE_ORDER = ["D4", "D2", "D5", "D6", "D1", "D3"];
  const KIND_LABEL = { image: "Ảnh", message: "Tin nhắn", note: "Ghi chú", email: "Email" };

  function freshTasks() {
    return {
      T1: { id: "T1", title: "Nộp báo cáo ca lâm sàng (Nhóm 3)", kind: "deadline", date: "2026-12-11", time: null,
        details: ["Bệnh sử, khám lâm sàng", "Cận lâm sàng", "Chẩn đoán, hướng điều trị"],
        sources: ["D1"], certainty: "source" },
      T2: { id: "T2", title: "Bay SGN → HAN", kind: "event", date: "2026-12-10", time: "07:00",
        details: [], sources: ["D3"], certainty: "source" },
      T3: { id: "T3", title: "Nhận phòng khách sạn", kind: "event", date: "2026-12-10", time: "11:00",
        details: [], sources: ["D3"], certainty: "source" },
      T4: { id: "T4", title: "Gặp Minh ở Hà Nội", kind: "event", date: "2026-12-10", time: "14:00",
        details: [], sources: ["D3"], certainty: "source" },
      T5: { id: "T5", title: "Nộp phiếu đăng ký thi (phòng đào tạo)", kind: "deadline", date: null, time: null,
        details: [], sources: ["D5"], certainty: "unknown" },
      T6: { id: "T6", title: "Thi", kind: "event", date: "2026-12-12", time: "08:00",
        details: ["Mang CCCD, thẻ dự thi"], sources: ["D3"], certainty: "source" },
    };
  }
  function freshReminders() {
    return {
      R1: { id: "R1", label: "Báo thức dậy ra sân bay", date: "2026-12-10", time: "04:30", taskId: "T2", sources: ["D3"], certainty: "source", active: true },
      R2: { id: "R2", label: "Báo thức đi thi", date: "2026-12-12", time: "06:00", taskId: "T6", sources: ["D3"], certainty: "source", active: true },
    };
  }

  const API = { REQ, TODAY, TOMORROW, SOURCES, SOURCE_ORDER, KIND_LABEL, freshTasks, freshReminders };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else root.GomData = API;
})(typeof window !== "undefined" ? window : this);
