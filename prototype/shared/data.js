/* Shared Data Fixture D1–D6 — giống hệt nhau ở A/B/C.
   Nguồn: three-option-design-sheet.md, mục 10. Dữ liệu hư cấu, không chứa thông tin thật. */
window.PROTO = window.PROTO || {};

PROTO.SCENARIO = 'Tối thứ Tư 09/12, 21:00';
PROTO.TASK_TEXT =
  'Hãy chuẩn bị cho mấy ngày tới: biết chắc mình phải làm gì, hạn và giờ nào là đúng, và nhắc việc của mình đã đúng chưa.';
PROTO.TOMORROW = '2026-12-10';

PROTO.sources = {
  D1: {
    id: 'D1', type: 'image', icon: '📷', app: 'Zalo · Cloud của tôi', short: 'Ảnh Zalo · 07/12',
    sent: 'Thứ Hai 07/12, 09:15', img: '../shared/img/d1-board.svg',
    preview: 'Ảnh: BÁO CÁO CA LÂM SÀNG … Nộp: Thứ Sáu 11/12',
    aiText: 'BÁO CÁO CA LÂM SÀNG\nNhóm 3 – 1 ca bệnh tự chọn\n- Bệnh sử, khám lâm sàng\n- Cận lâm sàng\n- Chẩn đoán, hướng điều trị\nNộp: Thứ Sáu 11/12'
  },
  D2: {
    id: 'D2', type: 'message', icon: '💬', app: 'Zalo · Nhóm thực tập Nội 3', short: 'Tin nhắn nhóm · 08/12',
    sent: 'Thứ Ba 08/12, 17:40', sender: 'Lan (nhóm trưởng)',
    preview: 'Lan: BS dặn thêm: bổ sung phần biện luận cận lâm sàng, hạn lùi sang…',
    body: 'BS dặn thêm: bổ sung phần biện luận cận lâm sàng, hạn lùi sang Thứ Hai 14/12 nha mọi người 🙏'
  },
  D3: {
    id: 'D3', type: 'note', icon: '📝', app: 'Notes', short: 'Ghi chú · 06/12',
    sent: 'Chủ nhật 06/12', title: 'Lịch ra Hà Nội',
    preview: 'Lịch ra Hà Nội — Bay 07:00, nhận phòng 11:00, gặp Minh 14:00…',
    lines: [
      '<b>Thứ Năm 10/12</b>',
      '☐ Bay SGN → HAN 07:00',
      '☐ Nhận phòng khách sạn 11:00',
      '☐ Gặp Minh 14:00',
      '⏰ Báo thức 04:30',
      '',
      '<b>Thứ Bảy 12/12</b>',
      '☐ Thi 08:00 — mang CCCD, thẻ dự thi',
      '⏰ Báo thức 06:00'
    ]
  },
  D4: {
    id: 'D4', type: 'email', icon: '✉️', app: 'Email', short: 'Email đổi vé · 08/12',
    sent: 'Thứ Ba 08/12, 20:05', from: 'Đặt vé máy bay <no-reply@datve.example>',
    subject: 'Xác nhận thay đổi hành trình',
    preview: 'Xác nhận thay đổi hành trình — chuyến bay đã đổi sang 13:00…',
    body: 'Chuyến bay SGN → HAN của bạn đã được đổi.\n\nNgày bay: Thứ Năm 10/12/2026\nGiờ khởi hành mới: 13:00\n\nVui lòng có mặt tại sân bay trước giờ khởi hành ít nhất 90 phút.'
  },
  D5: {
    id: 'D5', type: 'image', icon: '📷', app: 'Zalo · Cloud của tôi', short: 'Ảnh Zalo · 08/12',
    sent: 'Thứ Ba 08/12, 10:02', img: '../shared/img/d5-notice.svg',
    preview: 'Ảnh: THÔNG BÁO — nộp phiếu đăng ký thi tại phòng đào tạo…',
    aiText: 'THÔNG BÁO\nSinh viên nộp phiếu đăng ký thi tại phòng đào tạo [[P.105]].\nMang theo thẻ sinh viên.',
    unsureNote: 'Không thấy hạn nộp trong ảnh. Chữ tô vàng là chỗ AI đọc không chắc.'
  },
  D6: {
    id: 'D6', type: 'image', icon: '📷', app: 'Zalo · Cloud của tôi', short: 'Ảnh Zalo · 07/12',
    sent: 'Thứ Hai 07/12, 12:30', img: '../shared/img/d6-menu.svg',
    preview: 'Ảnh: THỰC ĐƠN CĂNG TIN…',
    aiText: 'THỰC ĐƠN CĂNG TIN\nCơm gà 30k · Bún bò 35k · Cơm chay 25k',
    unsureNote: 'Không phải việc cần làm, nên không đưa vào danh sách.'
  }
};
PROTO.sourceOrder = ['D4', 'D2', 'D5', 'D6', 'D1', 'D3'];

/* Trạng thái ban đầu: hệ thống đã gom xong, CHƯA áp dụng thay đổi nào. */
PROTO.initialTasks = {
  T1: { id: 'T1', title: 'Nộp báo cáo ca lâm sàng (Nhóm 3)', kind: 'deadline', date: '2026-12-11', time: null,
        details: ['Bệnh sử, khám lâm sàng', 'Cận lâm sàng', 'Chẩn đoán, hướng điều trị'],
        sources: ['D1'], certainty: 'source' },
  T2: { id: 'T2', title: 'Bay SGN → HAN', kind: 'event', date: '2026-12-10', time: '07:00',
        details: [], sources: ['D3'], certainty: 'source' },
  T3: { id: 'T3', title: 'Nhận phòng khách sạn', kind: 'event', date: '2026-12-10', time: '11:00',
        details: [], sources: ['D3'], certainty: 'source', relatedTo: 'T2' },
  T4: { id: 'T4', title: 'Gặp Minh ở Hà Nội', kind: 'event', date: '2026-12-10', time: '14:00',
        details: [], sources: ['D3'], certainty: 'source', relatedTo: 'T2' },
  T5: { id: 'T5', title: 'Nộp phiếu đăng ký thi (phòng đào tạo)', kind: 'deadline', date: null, time: null,
        details: [], sources: ['D5'], certainty: 'unknown' },
  T6: { id: 'T6', title: 'Thi', kind: 'event', date: '2026-12-12', time: '08:00',
        details: ['Mang CCCD, thẻ dự thi'], sources: ['D3'], certainty: 'source' }
};

PROTO.initialReminders = {
  R1: { id: 'R1', label: 'Báo thức: dậy ra sân bay', date: '2026-12-10', time: '04:30', taskId: 'T2',
        sources: ['D3'], certainty: 'source', active: true },
  R2: { id: 'R2', label: 'Báo thức: đi thi', date: '2026-12-12', time: '06:00', taskId: 'T6',
        sources: ['D3'], certainty: 'source', active: true }
};
