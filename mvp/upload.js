/* Gom Việc — đọc ảnh người dùng tải lên và lập danh sách thay đổi cho Bản A.
   1. Đọc chữ trong ảnh:
      - ảnh mẫu: dùng phần chữ dựng sẵn (giống cách D1–D6 là dữ liệu canned);
      - ảnh thật: Tesseract.js chạy ngay trong trình duyệt (ảnh không gửi đi đâu; chỉ tải thư viện từ CDN lần đầu);
      - không đọc được (mất mạng, ảnh mờ): người dùng/facilitator gõ lại nội dung chính.
   2. extract(): tìm ngày, giờ và mục liên quan trong từng dòng chữ.
   3. plan(): so với danh sách việc hiện tại → các thay đổi cụ thể (dữ liệu thuần, lưu được vào localStorage).
      Luật bản A (design sheet mục 8): nguồn mới rõ ràng thì tự sửa và dời nhắc gắn với việc;
      thiếu ngày hoặc đọc không chắc thì hỏi, không đoán. */
(function (root) {
  "use strict";

  const pad = (n) => String(n).padStart(2, "0");
  const norm = (s) =>
    String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  const addDays = (iso, n) => {
    const d = new Date(iso + "T00:00:00");
    d.setDate(d.getDate() + n);
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  };
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const fromMin = (m) => { m = ((m % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ":" + pad(m % 60); };
  const gapText = (min) => {
    const a = Math.abs(min), h = Math.floor(a / 60), m = a % 60;
    return [h ? h + " tiếng" : "", m ? m + " phút" : ""].filter(Boolean).join(" ") || "0 phút";
  };
  const wordIn = (w, s) => new RegExp("(^|[^\\p{L}\\p{N}])" + w + "(?=$|[^\\p{L}\\p{N}])", "u").test(s);

  /* ---------------- Ảnh mẫu cho buổi test ---------------- */
  const SAMPLES = [
    { id: "S1", file: "assets/img/upload/doi-gio-thi.svg", label: "Thông báo đổi giờ thi",
      ocr: "THÔNG BÁO ĐỔI GIỜ THI\nCa thi Thứ Bảy 12/12 dời sang 09:30\nSinh viên có mặt trước 15 phút, mang CCCD và thẻ dự thi." },
    { id: "S2", file: "assets/img/upload/han-nop-phieu.svg", label: "Hạn nộp phiếu đăng ký thi",
      ocr: "PHÒNG ĐÀO TẠO\nHạn nộp phiếu đăng ký thi: Thứ Sáu 11/12, trước 16:00\nNộp tại P.105, mang theo thẻ sinh viên." },
    { id: "S3", file: "assets/img/upload/tin-nhan-minh.svg", label: "Tin nhắn Minh dời giờ hẹn",
      ocr: "21:02\nMinh\nÊ mai ra tới HN chưa 😄\nTrưa mai tới nha\nMai gặp lúc 15:30 nha, mình\nra muộn chút 🙏\n20:58\nNhập tin nhắn…" },
    { id: "S4", file: "assets/img/upload/lich-kham.svg", label: "Lịch khám sức khỏe",
      ocr: "LỊCH KHÁM SỨC KHỎE SINH VIÊN\nThứ Hai 14/12, 07:30 tại Phòng Y tế\nNhịn ăn sáng trước khi lấy máu.\nMang thẻ sinh viên và sổ khám sức khỏe." },
  ];

  /* ---------------- Mục có sẵn mà ảnh có thể nói tới ---------------- */
  const STRIP_WEEKDAY = /thứ\s*(hai|ba|tư|năm|sáu|bảy)|thu\s*(hai|ba|tu|nam|sau|bay)\b|chủ\s*nhật|chu\s*nhat/gi;
  const TARGETS = [
    { id: "form", taskId: "T5", name: "hạn nộp phiếu đăng ký thi", test: (n) => /phieu|dang k[yi] thi|phong dao tao/.test(n) },
    { id: "report", taskId: "T1", name: "báo cáo ca lâm sàng", test: (n) => /bao cao|lam sang|bien luan|benh an/.test(n) },
    { id: "exam", taskId: "T6", name: "giờ thi", test: (n, low) => /ca thi|lich thi|gio thi|phong thi|ky thi|buoi thi|di thi|doi gio thi|the du thi/.test(n) || wordIn("thi", low.replace(/đăng (ký|kí) thi/g, " ")) },
    { id: "flight", taskId: "T2", name: "giờ bay", test: (n, low) => /chuyen bay|may bay|khoi hanh|cat canh|san bay|\bsgn\b|doi ve/.test(n) || wordIn("bay", low) },
    { id: "hotel", taskId: "T3", name: "giờ nhận phòng", test: (n) => /khach san|nhan phong|check ?-?in/.test(n) },
    { id: "friend", taskId: "T4", name: "giờ hẹn Minh", test: (n, low, raw) => /gap minh|hen minh/.test(n) || /(^|[^\p{L}])Minh([^\p{L}]|$)/u.test(raw) },
  ];
  const CHANGE_WORDS = /\b(doi|sang|moi|lui|thanh|chuyen|con)\b/;

  /* ---------------- Tìm ngày, giờ trong một dòng ---------------- */
  function findDates(n, today) {
    const out = [];
    const re = /(?:^|[^\d])(\d{1,2})\s*[\/\-]\s*(\d{1,2})(?:\s*[\/\-]\s*(\d{2,4}))?(?!\d)/g;
    let m;
    while ((m = re.exec(n))) {
      const d = +m[1], mo = +m[2];
      if (d >= 1 && d <= 31 && mo >= 1 && mo <= 12) out.push("2026-" + pad(mo) + "-" + pad(d));
    }
    if (!out.length) {
      if (/\b(hom nay|toi nay|chieu nay|sang nay)\b/.test(n)) out.push(today);
      else if (/\b(ngay kia|ngay mot)\b/.test(n)) out.push(addDays(today, 2));
      else if (/\b(ngay mai|sang mai|toi mai|chieu mai|mai)\b/.test(n)) out.push(addDays(today, 1));
      else {
        const w = n.match(/\bthu (hai|ba|tu|nam|sau|bay)\b|\bchu nhat\b/);
        if (w) {
          const W = { hai: 1, ba: 2, tu: 3, nam: 4, sau: 5, bay: 6 };
          const want = w[1] ? W[w[1]] : 0, dow = new Date(today + "T00:00:00").getDay();
          out.push(addDays(today, (want - dow + 7) % 7));
        }
      }
    }
    return out;
  }
  function findTimes(n) {
    const out = [];
    const clean = n.replace(/(\d{1,2})\s*[\/\-]\s*(\d{1,2})(\s*[\/\-]\s*\d{2,4})?/g, " ");
    const re = /(?:^|[^\d.])([01]?\d|2[0-3])\s*(?::|h|g(?:io)?\b)\s*([0-5]\d)?(?![\d])/g;
    let m;
    while ((m = re.exec(clean))) out.push(pad(m[1]) + ":" + (m[2] || "00"));
    return out;
  }
  const pick = (arr, n) => (!arr.length ? null : CHANGE_WORDS.test(n) ? arr[arr.length - 1] : arr[0]);

  /* Câu ngắn gọn để làm tên việc mới: bỏ ngày giờ, chữ thừa, viết hoa chữ đầu. */
  function titleFrom(line) {
    let t = line.replace(/\s(tại|ở)\s.+$/i, " ").replace(STRIP_WEEKDAY, " ").replace(/\b\d{1,2}\s*[\/\-]\s*\d{1,2}(\s*[\/\-]\s*\d{2,4})?\b/g, " ")
      .replace(/\b\d{1,2}\s*(:|h|giờ)\s*\d{0,2}\b/gi, " ").replace(/\b(lúc|vào|ngày|hạn)\b/gi, " ")
      .replace(/^[\s,:;–—-]+|[\s,:;–—-]+$/g, "").replace(/\s+/g, " ").trim();
    if (!t) return "";
    if (t === t.toUpperCase()) t = t.toLowerCase();
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  /* ---------------- 2. Tách lịch từ chữ trong ảnh ---------------- */
  function extract(text, opts) {
    const today = (opts && opts.today) || "2026-12-09";
    const lines = String(text || "").split(/\n+/).map((l) => l.trim()).filter(Boolean);
    const byTarget = {};
    const fresh = [], undated = [];
    let ctx = null, ctxAge = 0, heading = null;
    let prev = "";
    lines.forEach((raw0) => {
      let raw = raw0;
      // Dòng chỉ có giờ: nếu dòng trước dừng ở "dời sang", "lúc"… thì là phần tiếp theo (OCR hay tách chữ to xuống dòng);
      // còn lại là giờ gửi tin nhắn hoặc thanh trạng thái điện thoại — không phải lịch.
      if (/^\s*\d{1,2}[:h]\d{2}\s*$/.test(raw)) {
        if (!/\b(sang|luc|la|thanh|vao|moi|tu|den|con)\s*[:,]?\s*$|[:→>-]\s*$/.test(norm(prev))) { ctxAge++; prev = raw; return; }
        raw = prev + " " + raw.trim();
      }
      prev = raw0;
      const low = raw.toLowerCase().replace(STRIP_WEEKDAY, " ");
      const n = norm(raw);
      const nNoWd = norm(low);
      const tgt = TARGETS.find((t) => t.test(nNoWd, low, raw));
      const dates = findDates(n, today), times = findTimes(n);
      const date = pick(dates, n), time = pick(times, n);
      const target = tgt || (ctx && ctxAge < 3 ? ctx : null);
      if (target && (date || time)) {
        const cur = byTarget[target.id] || (byTarget[target.id] = { target, date: null, time: null, lines: [] });
        if (date) cur.date = date;
        if (time) cur.time = time;
        cur.lines.push(raw);
      } else if (!target && (date || time)) {
        const own = titleFrom(raw);
        const title = own.length >= 6 && !/^(tại|ở)\b/i.test(own) ? own : heading ? titleFrom(heading) : own;
        const place = (raw.match(/\b(tại|ở)\s+(.+)$/i) || [])[2];
        const deadline = /\b(han|nop|truoc|deadline)\b/.test(n) && !time;
        const item = { title: title || "Việc mới từ ảnh", date, time, deadline, detail: place ? "Tại " + place.replace(/[.。]+$/, "") : null, line: raw };
        (date ? fresh : undated).push(item);
      } else if (!target && !date && !time) {
        // Dòng chữ không có ngày giờ: có thể là tiêu đề cho dòng sau, hoặc ghi chú cho việc mới ngay trước.
        const last = fresh[fresh.length - 1];
        if (last && last.line && !last.note && lines.indexOf(raw) === lines.indexOf(last.line) + 1) last.note = raw.replace(/[.。]+$/, "");
        else heading = raw;
      }
      if (tgt) { ctx = tgt; ctxAge = 0; } else ctxAge++;
    });
    return { lines, updates: Object.values(byTarget), fresh, undated };
  }

  /* ---------------- 3. So với danh sách việc → thay đổi cụ thể ---------------- */
  function plan(found, state, opts) {
    const up = opts.upId, sure = opts.sure !== false;
    const changes = [], same = [];
    let k = 0;
    const mk = (c) => { c.id = up + "-" + (++k); c.up = up; c.status = sure ? "applied" : "ask"; changes.push(c); return c; };
    found.updates.forEach((u) => {
      const t = state.tasks[u.target.taskId];
      if (!t) return;
      const before = changes.length;
      if (u.date && u.date !== t.date) {
        mk({ type: "task", target: t.id, field: "date", from: t.date, to: u.date, cert: "source",
          label: (t.kind === "deadline" ? "Hạn · " : "Ngày · ") + t.title, why: "Ảnh ghi “" + u.lines[0] + "”." });
      }
      if (u.time && t.kind === "event" && u.time !== t.time) {
        mk({ type: "task", target: t.id, field: "time", from: t.time, to: u.time, cert: "source",
          label: "Giờ · " + t.title, why: "Ảnh ghi “" + u.lines[u.lines.length - 1] + "”." });
        Object.values(state.reminders).filter((r) => r.active && r.taskId === t.id && t.time).forEach((r) => {
          const gap = toMin(t.time) - toMin(r.time);
          mk({ type: "rem", target: r.id, field: "time", from: r.time, to: fromMin(toMin(u.time) - gap), cert: "inferred",
            label: r.label, why: "Không ảnh nào ghi giờ báo thức mới. AI tự tính: vẫn trước " + u.target.name.replace(/^giờ /, "") + " " + gapText(gap) + " như cũ." });
        });
      }
      if (u.time && t.kind === "deadline") {
        const note = "Nộp trước " + u.time;
        if (!t.details.includes(note)) mk({ type: "task", target: t.id, field: "addDetail", from: null, to: note, cert: "source", label: "Ghi chú · " + t.title, why: "Ảnh ghi “" + u.lines[u.lines.length - 1] + "”." });
      }
      if (changes.length === before) same.push({ target: t.id, text: t.title + " — ảnh ghi giống danh sách hiện tại, không cần sửa." });
    });
    found.fresh.forEach((f, i) => {
      const id = "N" + up.replace(/\D/g, "") + "_" + (i + 1);
      const details = [f.detail, f.note].filter(Boolean);
      mk({ type: "create", target: id, field: "create", from: null, cert: "source", label: "Việc mới · " + f.title,
        to: { id, title: f.title, kind: f.time ? "event" : "deadline", date: f.date, time: f.time || null, details, sources: [], certainty: "source", fromUpload: up },
        why: "Ảnh ghi “" + f.line + "”; chưa có việc nào trùng trong danh sách." });
    });
    const asks = found.undated.map((f, i) => ({ id: up + "-q" + (i + 1), up, title: f.title, time: f.time, line: f.line, status: "open" }));
    return { changes, same, asks };
  }

  /* ---------------- 1. Đọc chữ trong ảnh thật (Tesseract.js, chạy trên máy) ---------------- */
  const TESS_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
  let tessLoading = null;
  function loadTesseract() {
    if (root.Tesseract) return Promise.resolve(root.Tesseract);
    if (tessLoading) return tessLoading;
    tessLoading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = TESS_URL; s.async = true;
      s.onload = () => (root.Tesseract ? resolve(root.Tesseract) : reject(new Error("Không tải được thư viện đọc chữ")));
      s.onerror = () => { tessLoading = null; reject(new Error("Không tải được thư viện đọc chữ (cần mạng lần đầu)")); };
      document.head.appendChild(s);
    });
    return tessLoading;
  }
  /* Thu nhỏ ảnh lớn cho nhanh; trả về canvas để OCR và dataURL nhỏ để xem lại (chỉ giữ trong bộ nhớ). */
  function prepareImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1800 / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        const v = document.createElement("canvas");
        const vs = Math.min(1, 900 / Math.max(img.width, img.height));
        v.width = Math.round(img.width * vs); v.height = Math.round(img.height * vs);
        v.getContext("2d").drawImage(img, 0, 0, v.width, v.height);
        URL.revokeObjectURL(url);
        resolve({ canvas: c, preview: v.toDataURL("image/jpeg", 0.82) });
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Không mở được ảnh này")); };
      img.src = url;
    });
  }
  async function ocr(canvas, onProgress) {
    const T = await Promise.race([
      loadTesseract(),
      new Promise((_, rej) => setTimeout(() => rej(new Error("Tải thư viện đọc chữ quá lâu")), 20000)),
    ]);
    const worker = await T.createWorker("vie+eng", 1, {
      logger: (m) => { if (onProgress && m && typeof m.progress === "number") onProgress(m.status, m.progress); },
    });
    try {
      const { data } = await worker.recognize(canvas);
      return { text: (data.text || "").replace(/\n{3,}/g, "\n\n").trim(), confidence: Math.round(data.confidence || 0) };
    } finally { await worker.terminate(); }
  }

  const API = { SAMPLES, extract, plan, ocr, prepareImage, norm };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else root.GomUpload = API;
})(typeof window !== "undefined" ? window : this);
