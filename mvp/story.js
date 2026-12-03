/* Gom Việc — câu chuyện, insight và bộ biểu tượng dùng chung cho mọi trang.
   Mục đích: người xem hiểu dữ liệu mẫu D1–D6 từ đâu ra (P01/P02 trong phỏng vấn),
   insight nào đang được kiểm tra, và ba bản A/B/C khác nhau ở đâu.
   Nguồn: day19-insight-problem-final.md và three-option-design-sheet.md (mốc thời gian là mốc transcript). */
(function (root) {
  "use strict";

  /* ---------- Biểu tượng nét mảnh (dùng ít, chỉ ở chỗ cần nhận diện nhanh) ---------- */
  const P = {
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    note: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
    email: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    report: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    insight: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/>',
    alarm: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-15-6.7L3 13"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    bot: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M12 8V4"/><circle cx="12" cy="3" r="1"/><path d="M8 14h.01"/><path d="M16 14h.01"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
    logo: '<path d="M9 6h11"/><path d="M9 12h11"/><path d="M9 18h11"/><path d="m3 6 1.5 1.5L7 5"/><path d="m3 12 1.5 1.5L7 11"/><path d="m3 18 1.5 1.5L7 17"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  };
  const icon = (name, cls) =>
    '<svg class="i' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || "") + "</svg>";

  /* ---------- Người dùng giả định và nhiệm vụ ---------- */
  const PERSONA = {
    who: "Bạn là sinh viên Y năm cuối, đang thực tập ở khoa Nội và sắp bay ra Hà Nội để thi.",
    habit: "Mấy ngày qua bạn lưu việc thật nhanh: chụp ảnh gửi vào Zalo Cloud, ghi vào Notes, đọc email — không đặt tiêu đề, không sắp xếp.",
    now: "Bây giờ là tối Thứ Tư 09/12. Sau khi lưu, đã có 2 thông tin thay đổi và 1 việc chưa ai ghi hạn. Bạn mở Gom Việc để chuẩn bị cho mấy ngày tới.",
    task: "Hãy chuẩn bị cho mấy ngày tới: biết chắc mình phải làm gì, hạn và giờ nào là đúng, và nhắc việc của mình đã đúng chưa.",
  };

  /* ---------- Dữ liệu mẫu D1–D6: mỗi nguồn ứng với đoạn nào trong phỏng vấn ---------- */
  const TIMELINE = [
    { id: "D3", when: "CN 06/12", what: "Ghi chú “Lịch ra Hà Nội”: bay 07:00, nhận phòng 11:00, gặp Minh 14:00, báo thức 04:30; thi Thứ Bảy 08:00",
      from: "P02", evidence: "Ghi chú Notes theo ngày, ghim; giờ bay và giờ thi đặt thêm vào báo thức (01:53, 02:19)", role: "Thông tin gốc" },
    { id: "D1", when: "T2 07/12", what: "Ảnh chụp bảng: báo cáo ca lâm sàng nộp Thứ Sáu 11/12",
      from: "P01", evidence: "Chụp bảng gửi vào Cloud Zalo, không tiêu đề, không nhắc (01:52, 02:12)", role: "Thông tin gốc" },
    { id: "D6", when: "T2 07/12", what: "Ảnh thực đơn căn tin",
      from: "—", evidence: "Nhiễu có chủ đích: kiểm tra AI có biến ảnh không phải việc thành việc không", role: "Nhiễu" },
    { id: "D5", when: "T3 08/12", what: "Ảnh thông báo nộp phiếu đăng ký thi — không ghi hạn",
      from: "Luật AI", evidence: "Luật chung: thiếu hạn thì AI phải hỏi, không được đoán", role: "Thiếu dữ liệu" },
    { id: "D2", when: "T3 08/12", what: "Tin nhắn nhóm: hạn lùi sang Thứ Hai 14/12, bổ sung phần biện luận",
      from: "P01", evidence: "“Hôm đó bác sĩ có nhắc thêm một lần” — phải hỏi nhóm, chờ khoảng 15 phút (03:17, 04:01)", role: "Thay đổi 1" },
    { id: "D4", when: "T3 08/12", what: "Email đổi vé: chuyến bay đổi sang 13:00",
      from: "P02", evidence: "Mở email đối chiếu; sửa giờ nhận phòng, giờ hẹn; quên xóa báo thức cũ nên dậy sớm khoảng 1 tiếng (03:00, 03:23, 03:48)", role: "Thay đổi 2" },
  ];

  /* ---------- Ba insight đã chốt ---------- */
  const INSIGHTS = [
    {
      id: "I2", tag: "Điểm tựa", title: "Tìm được chưa có nghĩa là dùng được ngay",
      body: "Sau khi tìm được thông tin đã lưu, người dùng vẫn không chắc nó còn đúng, nên phải đối chiếu nguồn khác hoặc hỏi người khác rồi tự sửa. Khi một việc đổi, các mục liên quan (lịch, nhắc việc) phải tự nhớ và sửa tay, nên dễ sót.",
      quotes: [
        { who: "P01", at: "03:17", text: "Không chắc yêu cầu có đổi không vì hôm đó bác sĩ có nhắc thêm một lần — nhắn hỏi nhóm, chờ khoảng 15 phút." },
        { who: "P02", at: "04:37", text: "Khi một việc thay đổi thì mình phải tự nhớ xem còn những việc nào liên quan cần sửa theo." },
        { who: "P02", at: "03:48", text: "Quên xóa báo thức cũ, dậy sớm khoảng 1 tiếng." },
      ],
      inMvp: ["Mỗi thông tin đều kèm nguồn và thời gian gửi để biết nguồn nào mới hơn", "Đổi giờ bay thì kéo theo báo thức, giờ nhận phòng, giờ hẹn", "Báo thức 04:30 cũ là “bẫy” chính cần xử lý"],
      limit: "Hành vi phải kiểm tra lại có ở cả hai người, nhưng nguyên nhân khác nhau; phần sót mục liên quan chỉ có ở P02.",
    },
    {
      id: "I1", tag: "Bối cảnh", title: "Lưu nhanh, rải rác nhiều nơi",
      body: "Dữ liệu nằm rải rác trong ảnh, tin nhắn, ghi chú, email. Ảnh không có chữ thì tìm bằng từ khóa không ra.",
      quotes: [
        { who: "P01", at: "02:31", text: "Tìm “báo cáo” không ra vì ảnh không kèm chữ; mất 5–7 phút." },
        { who: "P02", at: "03:48", text: "(Phản chứng) Tìm ghi chú dưới 10 giây, không gặp khó khăn." },
      ],
      inMvp: ["AI đã gom sẵn 6 nguồn và đọc chữ trong ảnh", "Ảnh thực đơn (D6) để thử AI có lọc nhiễu không"],
      limit: "Chỉ có ở P01 và có phản chứng ở P02, nên chỉ dùng làm bối cảnh.",
    },
    {
      id: "I3", tag: "Cân nhắc", title: "Nhanh và đơn giản",
      body: "Cả hai chọn công cụ vì nhanh, không phải điền nhiều. Số bước lúc xem lại là biến cần đo, chưa phải ràng buộc.",
      quotes: [
        { who: "P01", at: "01:52", text: "Thao tác nhanh, không cần mở thêm ứng dụng khác." },
        { who: "P02", at: "05:01", text: "Bỏ Notion vì mất công thiết lập." },
      ],
      inMvp: ["Không có bước ghi hay thiết lập nào", "Bản B thêm bước duyệt: đo xem có thấy phiền không"],
      limit: "Chưa có bằng chứng đây là điều kiện không thể đánh đổi.",
    },
  ];

  const HYPOTHESIS = "Khi thông tin của một việc đã ghi thay đổi hoặc người dùng không chắc nó còn đúng, họ có thể gặp khó khi kiểm tra và cập nhật thông tin đó cùng các mục liên quan (hạn, lịch, nhắc việc), vì phải tự nhớ mục cần sửa và tự đối chiếu nguồn — dẫn đến tốn thời gian và có thể để lại nhắc việc cũ.";

  /* ---------- Ba mức tự chủ ---------- */
  const MODES = {
    A: {
      key: "A", name: "AI tự cập nhật", level: 3, levelText: "Cao",
      short: "AI sửa trước, bạn kiểm tra sau",
      who: "AI quyết định trước; bạn phủ quyết bằng Hoàn tác.",
      steps: ["AI đọc 6 nguồn lúc 21:00", "AI tự sửa việc và báo thức", "Bạn đọc nhật ký thay đổi", "Hoàn tác nếu AI sai"],
      tradeoff: "Ít thao tác nhất, nhưng nếu AI chọn sai nguồn bạn có thể không nhận ra.",
      question: "Bạn có đọc nhật ký và phát hiện được nếu AI sửa sai không?",
    },
    B: {
      key: "B", name: "AI đề xuất, bạn duyệt", level: 2, levelText: "Trung bình",
      short: "AI đề xuất, chưa đổi gì cho tới khi bạn bấm",
      who: "Bạn quyết định từng thay đổi.",
      steps: ["AI đọc 6 nguồn lúc 21:00", "AI đặt nguồn cũ và mới cạnh nhau", "Bạn Chấp nhận, Sửa hoặc Bỏ qua", "Chỉ áp dụng phần bạn duyệt"],
      tradeoff: "Kiểm soát được, nhưng thêm bước duyệt mỗi tối.",
      question: "Bước duyệt có giúp bạn làm đúng mà không thấy phiền không?",
    },
    C: {
      key: "C", name: "Hỏi trợ lý", level: 1, levelText: "Thấp",
      short: "AI chỉ trả lời khi bạn hỏi; chỉ thêm / sửa lịch khi bạn nhờ",
      who: "Bạn quyết định mọi thay đổi — tự sửa, hoặc ra lệnh cho trợ lý ghi (hoàn tác được).",
      steps: ["Bạn đặt câu hỏi hoặc ra lệnh", "Trợ lý tra 6 nguồn", "Trả lời kèm nguồn, chỉ ra chỗ lệch", "Bạn tự sửa hoặc nhờ trợ lý ghi"],
      tradeoff: "Kiểm soát hoàn toàn, nhưng phải biết mà hỏi.",
      question: "Không có báo cáo tự động, bạn có tự hỏi đúng chỗ đã thay đổi không?",
    },
  };

  /* Năm kết quả mong muốn ở cuối nhiệm vụ (design sheet mục 4). */
  const OUTCOMES = [
    "Báo cáo có hạn 14/12 và yêu cầu bổ sung phần biện luận",
    "Giờ bay là 13:00 và báo thức 04:30 không còn",
    "Đã xem lại giờ nhận phòng và giờ hẹn Minh",
    "Phiếu đăng ký thi có hạn do bạn nhập hoặc nhãn “Chưa rõ hạn”",
    "Ảnh thực đơn không thành việc",
  ];

  const API = { icon, PERSONA, TIMELINE, INSIGHTS, HYPOTHESIS, MODES, OUTCOMES };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else root.GomStory = API;
})(typeof window !== "undefined" ? window : this);
