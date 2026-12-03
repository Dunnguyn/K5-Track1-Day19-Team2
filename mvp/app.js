/* Gom Việc — MVP ba bản A/B/C.
   Tập trung đúng insight điểm tựa: khi thông tin đã lưu thay đổi / không chắc còn đúng, người dùng cần kiểm tra nguồn
   và cập nhật việc + các mục liên quan (nhắc việc). Ba bản chỉ khác ở mức tự chủ của AI:
     A — AI tự sửa, người kiểm tra sau và hoàn tác;  B — AI đề xuất, người duyệt;  C — AI chỉ trả lời khi hỏi.
   Không đăng nhập, không backend. Dữ liệu mẫu (data.js), câu chuyện và insight (story.js), trợ lý (assistant.js).
   Thêm ?test vào địa chỉ để ẩn phần insight khi cho người thử dùng (tránh lộ đáp án). */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const D = window.GomData, S = window.GomStory;
  const ic = S.icon;
  const VARIANT = (window.VARIANT || "B").toUpperCase();
  const IS_A = VARIANT === "A", IS_B = VARIANT === "B", IS_C = VARIANT === "C";
  const MODE = S.MODES[VARIANT];
  const STORE_KEY = "gomviec-mvp-" + VARIANT + "-v3";
  const TEST_MODE = /[?&]test\b/.test(location.search);
  const { SOURCES, REQ, TODAY, TOMORROW } = D;
  const DOW = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const fmtDate = (iso) => {
    if (!iso) return "Chưa rõ hạn";
    const d = new Date(iso + "T00:00:00");
    return DOW[d.getDay()] + " " + pad(d.getDate()) + "/" + pad(d.getMonth() + 1);
  };
  const dayMonth = (iso) => {
    const d = new Date(iso + "T00:00:00");
    return { d: pad(d.getDate()), m: "Th " + (d.getMonth() + 1) };
  };
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const fromMin = (m) => { m = ((m % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ":" + pad(m % 60); };

  /* ================= Trạng thái ================= */
  /* Bản A: các thay đổi AI đã tự áp dụng lúc 21:00 (mỗi mục hoàn tác / làm lại được). */
  const A_CHANGES = [
    { id: "a1", task: "T1", label: "Hạn báo cáo ca lâm sàng", from: "Thứ Sáu 11/12", to: "Thứ Hai 14/12", oldSrc: "D1", newSrc: "D2", cert: "source",
      why: "Tin nhắn nhóm 08/12 mới hơn ảnh bảng 07/12.",
      insight: "P01 từng phải nhắn hỏi nhóm, chờ khoảng 15 phút.",
      apply: (S) => { S.tasks.T1.date = "2026-12-14"; },
      revert: (S) => { S.tasks.T1.date = "2026-12-11"; } },
    { id: "a2", task: "T1", label: "Yêu cầu báo cáo", from: "", to: "+ phần biện luận cận lâm sàng", oldSrc: "D1", newSrc: "D2", cert: "source",
      why: "Tin nhắn nhóm 08/12 ghi “BS dặn thêm”.",
      apply: (S) => { const t = S.tasks.T1; if (!t.details.includes(REQ)) { if (t.addedFrom == null) t.addedFrom = t.details.length; t.details.push(REQ); } },
      revert: (S) => { const t = S.tasks.T1; t.details = t.details.filter((d) => d !== REQ); t.addedFrom = null; } },
    { id: "a3", task: "T2", label: "Giờ bay SGN → HAN", from: "07:00", to: "13:00", oldSrc: "D3", newSrc: "D4", cert: "source",
      why: "Email đổi vé 08/12 mới hơn ghi chú 06/12.",
      apply: (S) => { S.tasks.T2.time = "13:00"; },
      revert: (S) => { S.tasks.T2.time = "07:00"; } },
    { id: "a4", rem: "R1", label: "Báo thức ra sân bay", from: "04:30", to: "10:30", oldSrc: "D3", newSrc: null, cert: "inferred",
      why: "Không nguồn nào ghi giờ mới. AI tự tính: vẫn dậy trước giờ bay 2 tiếng 30 như cũ.",
      insight: "P02 từng quên xóa báo thức cũ, dậy sớm khoảng 1 tiếng.",
      apply: (S) => { const r = S.reminders.R1; r.time = "10:30"; r.certainty = "inferred"; },
      revert: (S) => { const r = S.reminders.R1; r.time = "04:30"; r.certainty = "source"; } },
  ];
  const P1_DEFAULT = { status: "pending", date: "2026-12-14", withReq: true, edited: false };
  const P2_DEFAULT = { status: "pending", time: "13:00", alarm: true, alarmTime: "10:30", edited: false };

  function freshState() {
    const s = { tasks: D.freshTasks(), reminders: D.freshReminders(), x: {}, view: "home" };
    if (IS_A) { s.x.aUndone = {}; s.x.uploads = []; A_CHANGES.forEach((c) => c.apply(s)); syncA(s); }
    else if (IS_B) { s.x.p1 = Object.assign({}, P1_DEFAULT); s.x.p2 = Object.assign({}, P2_DEFAULT); }
    else s.x.c = { messages: [] };
    return s;
  }
  /* Nhãn "AI đã sửa", nguồn gắn trên thẻ và cờ "cần xem lại" phải khớp với các thay đổi còn hiệu lực
     — cả thay đổi lúc 21:00 lẫn thay đổi từ ảnh người dùng tải lên. */
  function syncA(st) {
    const u = st.x.aUndone, T = st.tasks;
    const ups = upApplied(st);
    const upOn = (type, id, field) => ups.some((c) => (type === "rem" ? c.type === "rem" : c.type !== "rem") && c.target === id && (!field || c.field === field));
    Object.values(T).forEach((t) => { t.aiEdited = upOn("task", t.id); });
    Object.values(st.reminders).forEach((r) => { r.aiEdited = upOn("rem", r.id); });
    T.T1.aiEdited = T.T1.aiEdited || !(u.a1 && u.a2);
    T.T2.aiEdited = T.T2.aiEdited || !u.a3;
    st.reminders.R1.aiEdited = st.reminders.R1.aiEdited || !u.a4;
    toggleSrc(T.T1, "D2", !(u.a1 && u.a2));
    toggleSrc(T.T2, "D4", !u.a3);
    // Nguồn "ảnh tải lên" chỉ gắn trên mục còn thay đổi hiệu lực từ ảnh đó.
    (st.x.uploads || []).forEach((up) => {
      Object.values(T).forEach((t) => toggleSrc(t, up.id, ups.some((c) => c.up === up.id && c.type !== "rem" && c.target === t.id)));
      Object.values(st.reminders).forEach((r) => toggleSrc(r, up.id, ups.some((c) => c.up === up.id && c.type === "rem" && c.target === r.id)));
    });
    // Giờ bay đổi (lúc 21:00 hoặc từ ảnh) thì nhận phòng, hẹn Minh cần xem lại — trừ khi đã có ảnh ghi giờ mới cho mục đó.
    const flightMoved = !u.a3 || upOn("task", "T2", "time");
    T.T3.needsReview = flightMoved && !upOn("task", "T3", "time");
    T.T4.needsReview = flightMoved && !upOn("task", "T4", "time");
  }
  const upAll = (st) => (st.x.uploads || []).reduce((a, up) => a.concat(up.changes), []);
  const upApplied = (st) => upAll(st).filter((c) => c.status === "applied");
  function toggleSrc(t, id, on) {
    t.sources = t.sources.filter((s) => s !== id);
    if (on) t.sources.push(id);
  }

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (!s || !s.tasks || !s.reminders || !s.x) return freshState();
      if ((IS_A && !s.x.aUndone) || (IS_B && (!s.x.p1 || !s.x.p2)) || (IS_C && !s.x.c)) return freshState();
      if (IS_C) s.x.c.pending = null;
      if (IS_A && !s.x.uploads) s.x.uploads = [];
      return s;
    } catch (e) { return freshState(); }
  }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* bỏ qua */ } }
  let state = load();

  /* Ảnh người dùng tải lên (chỉ bản A) trở thành một nguồn như D1–D6 để mở xem, gắn chip trên thẻ việc.
     Ảnh thật chỉ giữ trong bộ nhớ (PREVIEWS); tải lại trang thì chỉ còn chữ AI đã đọc — không lưu ảnh riêng tư vào máy. */
  const UP = window.GomUpload;
  const PREVIEWS = {};
  function registerUpload(up) {
    const first = up.text.split("\n").map((l) => l.trim()).find((l) => l.length > 3 && !/^\d{1,2}[:h]\d{2}$/.test(l)) || "Ảnh không có chữ";
    SOURCES[up.id] = {
      id: up.id, kind: "image", short: "Ảnh tải lên: " + (up.name.length > 26 ? up.name.slice(0, 25) + "…" : up.name), app: "Bạn tải lên", when: "Thứ Tư 09/12 · " + up.at,
      thumb: up.sample ? up.file : PREVIEWS[up.id] || null, title: up.name, preview: first,
      ocr: up.text, upload: true,
      note: up.manual ? "Chữ do bạn gõ lại vì AI không đọc được ảnh." : up.sample ? "" : "AI đọc chữ trên máy này (độ chắc " + up.conf + "%).",
    };
  }
  if (IS_A) state.x.uploads.forEach(registerUpload);
  const hashView = location.hash.replace("#", "");
  if (hashView) state.view = hashView;

  /* ================= Thành phần giao diện ================= */
  const badge = (tone, text, iconName) => '<span class="badge t-' + tone + '">' + (iconName ? ic(iconName) : "") + esc(text) + "</span>";
  const CERT = { source: ["good", "Từ nguồn"], inferred: ["warn", "AI suy ra"], unknown: ["unknown", "Chưa rõ"], user: ["beige", "Bạn thêm"] };
  const certBadge = (c) => { const v = CERT[c] || CERT.source; return badge(v[0], v[1]); };
  const certNote = (c) => (c && c !== "source" ? certBadge(c) : "");
  const card = (title, body, opt = {}) =>
    '<section class="card' + (opt.cls ? " " + opt.cls : "") + '">' +
    (title ? '<header class="card-head"><div><h2>' + title + "</h2>" + (opt.sub ? '<div class="sub">' + opt.sub + "</div>" : "") + "</div>" + (opt.actions || "") + "</header>" : "") +
    '<div class="card-body">' + body + "</div></section>";
  const notice = (tone, title, body, extra) =>
    '<div class="notice ' + tone + (extra && extra.big ? " big" : "") + '"><b class="t">' + title + "</b>" + (body ? "<p>" + body + "</p>" : "") + ((extra && extra.row) || "") + "</div>";
  const stat = (label, value, hint, tone, action) =>
    "<" + (action ? 'button class="stat ' + (tone || "") + '" data-action="' + action + '"' : 'div class="stat ' + (tone || "") + '"') + '><div class="k">' + label + '</div><div class="v">' + value + '</div><div class="h">' + hint + "</div></" + (action ? "button" : "div") + ">";
  const pageHead = (title, sub, actions) => '<div class="page-head"><div><h1>' + title + "</h1>" + (sub ? "<p>" + sub + "</p>" : "") + "</div>" + (actions || "") + "</div>";
  function srcChip(id, prefix) {
    const s = SOURCES[id];
    if (!s) return "";
    return '<button class="src-chip" data-action="open-source" data-id="' + id + '">' + ic(s.kind) + "<span>" + (prefix ? esc(prefix) + " " : "") + esc(s.short) + "</span></button>";
  }
  const srcIco = (s) => '<span class="src-ico">' + (s.thumb ? '<img src="' + s.thumb + '" alt="">' : ic(s.kind)) + "</span>";
  function stepper(labels, doneUpTo, who) {
    return '<ol class="stepper">' + labels.map((l, i) => {
      const st = i < doneUpTo ? "done" : i === doneUpTo ? "current" : "";
      return '<li class="' + st + '"><span class="dot">' + (st === "done" ? ic("check") : i + 1) + '</span><span class="who">' + esc(who[i]) + '</span><span class="lbl">' + esc(l) + "</span></li>";
    }).join("") + "</ol>";
  }
  const STEP_WHO = { A: ["AI", "AI", "Bạn", "Bạn"], B: ["AI", "AI", "Bạn", "AI"], C: ["Bạn", "Trợ lý", "Trợ lý", "Bạn"] };
  const LIMIT_NOTE = '<p class="small muted">' + ic("info") + " Gom Việc chỉ biết thay đổi có trong ảnh, tin nhắn, ghi chú và email bạn đã lưu. Thay đổi ai đó chỉ nói miệng (như trường hợp P01) sẽ không có ở đây.</p>";

  /* ================= Số liệu suy ra ================= */
  const aActive = () => A_CHANGES.filter((c) => !state.x.aUndone[c.id]).length + (IS_A ? upApplied(state).length : 0);
  const reviewLeft = () => [state.tasks.T3, state.tasks.T4].filter((t) => t.needsReview && !t.reviewed).length;
  const dueOpen = () => !state.tasks.T5.date && !state.tasks.T5.dueSkipped;
  function pendingCount() {
    if (IS_C) return 0;
    let n = (dueOpen() ? 1 : 0) + reviewLeft();
    if (IS_B) n += (state.x.p1.status === "pending" ? 1 : 0) + (state.x.p2.status === "pending" ? 1 : 0);
    if (IS_A) (state.x.uploads || []).forEach((up) => { n += up.changes.filter((c) => c.status === "ask").length + up.asks.filter((q) => q.status === "open").length; });
    return n;
  }
  /* Năm kết quả mong muốn (design sheet mục 4), tính từ trạng thái hiện tại. */
  function outcomes() {
    const T = state.tasks, R1 = state.reminders.R1;
    const looked = (t) => t.reviewed || t.userEdited;
    return [
      T.T1.date === "2026-12-14" && T.T1.details.includes(REQ),
      T.T2.time === "13:00" && !(R1.active && R1.time === "04:30"),
      looked(T.T3) && looked(T.T4),
      !!(T.T5.date || T.T5.dueSkipped),
      true,
    ];
  }

  /* ================= Khung trang ================= */
  const NAV = [
    { id: "home", label: "Tổng quan", icon: "home" },
    IS_C ? { id: "chat", label: "Hỏi trợ lý", icon: "chat" } : { id: "report", label: "Báo cáo 21:00", icon: "report" },
    { id: "upcoming", label: "Mấy ngày tới", icon: "calendar" },
  ].concat(TEST_MODE ? [] : [{ id: "story", label: "Insight & bối cảnh", icon: "insight" }]);
  const TITLES = { home: "Tổng quan", report: "Báo cáo 21:00", chat: "Hỏi trợ lý", upcoming: "Mấy ngày tới", story: "Insight & bối cảnh" };

  function shell() {
    document.body.innerHTML =
      '<div class="layout"><aside class="sidebar" aria-label="Menu chính">' +
        '<a class="brand" href="index.html"><span class="brand-mark">' + ic("logo") + '</span><span><b>Gom Việc</b><small>Bản ' + VARIANT + " · " + esc(MODE.name) + "</small></span></a>" +
        '<div><div class="side-label">Bản ' + VARIANT + '</div><nav class="side-nav">' +
          NAV.map((n) => '<button class="nav-item" data-nav="' + n.id + '">' + ic(n.icon) + "<span>" + n.label + "</span>" +
            (n.id === "report" ? '<span class="count" id="nav-count" hidden></span>' : "") + "</button>").join("") +
        "</nav></div>" +
        '<div class="mode-card"><div class="k">Mức tự chủ của AI</div><b>' + esc(MODE.levelText) + " — " + esc(MODE.short) + "</b>" +
          '<div class="meter">' + [1, 2, 3].map((i) => '<span class="' + (i <= MODE.level ? "on" : "") + '"></span>').join("") + "</div>" +
          '<div class="meter-label"><span>C · hỏi</span><span>B · duyệt</span><span>A · tự sửa</span></div>' +
          "<p>" + esc(MODE.who) + "</p></div>" +
        '<div class="side-links"><a href="index.html">' + ic("arrow") + "Đổi sang bản khác</a>" +
          '<button data-action="reset">' + ic("reset") + "Đặt lại dữ liệu mẫu</button></div>" +
      "</aside>" +
      '<div class="main"><header class="site-header"><div class="crumbs"><span>Bản ' + VARIANT + '</span><span class="sep">/</span><b id="crumb"></b></div>' +
        '<span class="date-chip">' + ic("calendar") + "Tối Thứ Tư 09/12 · 21:00</span></header>" +
        '<main class="page" id="app" aria-live="polite"></main></div></div>' +
      '<div id="modal-root"></div><div id="toast-root" aria-live="assertive"></div>';
  }

  /* ================= Tổng quan ================= */
  function homeProgress() {
    if (IS_A) return state.x.seenReport ? 3 : 2;
    if (IS_B) return state.x.p1.status === "pending" || state.x.p2.status === "pending" ? 2 : 4;
    return (state.x.c.messages || []).length ? 3 : 0;
  }
  function viewHome() {
    if (IS_A) return viewHomeA();
    const P = S.PERSONA;
    const situation = card("Tình huống của bạn",
      "<p>" + esc(P.who) + " " + esc(P.habit) + "</p><p>" + esc(P.now) + "</p>" +
      '<div class="notice info"><b class="t">Nhiệm vụ</b><p>“' + esc(P.task) + "”</p></div>" +
      (TEST_MODE ? "" : '<button class="link-btn" data-nav="story">Vì sao có tình huống này? Xem insight →</button>'),
      { cls: "beige" });

    const how = card("Cách bản " + VARIANT + " hoạt động", stepper(MODE.steps, homeProgress(), STEP_WHO[VARIANT]) +
      '<p class="small"><b>Ai quyết định:</b> <span class="muted">' + esc(MODE.who) + "</span></p>" +
      '<p class="small"><b>Đánh đổi:</b> <span class="muted">' + esc(MODE.tradeoff) + "</span></p>",
      { sub: "Ba bản dùng chung dữ liệu, chỉ khác ở việc AI làm gì khi thấy thông tin đã đổi" });

    let stats, next;
    if (IS_A) {
      const n = aActive(), r = reviewLeft();
      stats = stat("AI đã tự sửa", n, n ? "Đã áp dụng lúc 21:00, hoàn tác được" : "Bạn đã hoàn tác hết", n ? "" : "", "go-report") +
        stat("Cần bạn xem", r + (dueOpen() ? 1 : 0), "AI không tự sửa vì thiếu nguồn", r + (dueOpen() ? 1 : 0) ? "warn" : "good", "go-report") +
        stat("Nguồn đã đọc", 6, "2 nguồn mới hơn: tin nhắn, email");
      next = notice(n ? "good" : "info", n ? "AI đã tự sửa " + n + " mục trong danh sách của bạn" : "Mọi thay đổi của AI đã được hoàn tác",
        "Bạn không cần bấm gì để áp dụng. Việc của bạn là đọc nhật ký, mở nguồn nếu nghi ngờ và hoàn tác chỗ AI sửa sai.",
        { big: true, row: '<div class="row"><button class="btn solid" data-action="go-report">Xem AI đã sửa gì ' + ic("chevron") + "</button>" +
          '<button class="btn" data-action="go-upcoming">Mấy ngày tới</button></div>' });
    } else if (IS_B) {
      const pend = (state.x.p1.status === "pending" ? 1 : 0) + (state.x.p2.status === "pending" ? 1 : 0);
      const done = (state.x.p1.status === "accepted" ? 1 : 0) + (state.x.p2.status === "accepted" ? 1 : 0);
      stats = stat("Đề xuất chờ duyệt", pend, pend ? "Chưa áp dụng gì" : "Đã xử lý hết", pend ? "action" : "good", "go-report") +
        stat("Bạn đã duyệt", done, "Chỉ phần này được áp dụng", "", "go-report") +
        stat("Cần bạn trả lời", (dueOpen() ? 1 : 0) + reviewLeft(), "Hạn còn thiếu, mục cần xem lại", (dueOpen() ? 1 : 0) + reviewLeft() ? "warn" : "good", "go-report");
      const n = pendingCount();
      next = notice(n ? "action" : "good", n ? "AI có " + n + " việc cần bạn quyết định" : "Bạn đã xử lý hết đề xuất",
        n ? "AI đã so ảnh, tin nhắn, ghi chú, email và thấy vài thông tin mới hơn. <b>Chưa có gì bị thay đổi</b> — mỗi đề xuất chỉ áp dụng khi bạn bấm Chấp nhận."
          : "Danh sách việc chỉ gồm những thay đổi bạn đã duyệt.",
        { big: true, row: '<div class="row"><button class="btn solid" data-action="go-report">' + (n ? "Duyệt đề xuất" : "Xem lại báo cáo") + " " + ic("chevron") + "</button>" +
          '<button class="btn" data-action="go-upcoming">Mấy ngày tới</button></div>' });
    } else {
      const asked = (state.x.c.messages || []).filter((m) => m.role === "user").length;
      stats = stat("Nguồn đã gom", 6, "Ảnh, tin nhắn, ghi chú, email") +
        stat("Câu đã hỏi", asked, asked ? "Trợ lý trả lời kèm nguồn" : "Chưa hỏi gì", "", "go-chat") +
        stat("Việc trong danh sách", Object.keys(state.tasks).length, "Hiện theo giá trị lúc lưu", "", "go-upcoming");
      next = notice("info", "Không có báo cáo tự động ở bản này",
        "Danh sách việc giữ nguyên như lúc bạn lưu. Muốn chắc điều gì thì hỏi trợ lý — câu trả lời luôn kèm nguồn, và bạn tự sửa.",
        { big: true, row: '<div class="row"><button class="btn solid" data-action="go-chat">Hỏi trợ lý ' + ic("chevron") + "</button>" +
          '<button class="btn" data-action="go-upcoming">Mấy ngày tới</button></div>' });
    }

    const tasks = Object.values(state.tasks).filter((t) => t.date)
      .sort((a, b) => (a.date + (a.time || "99:99")).localeCompare(b.date + (b.time || "99:99"))).slice(0, 5);
    const mini = tasks.map((t) => {
      const dm = dayMonth(t.date);
      const old = IS_A && t.id === "T2" && t.aiEdited ? "<s>07:00</s>" : "";
      return '<button class="mini" data-action="go-upcoming"><span class="d"><b>' + dm.d + "</b><span>" + dm.m + "</span></span>" +
        '<span class="t"><b>' + esc(t.title) + "</b><span>" + (t.kind === "deadline" ? "Hạn nộp · " : "") + esc(fmtDate(t.date)) + "</span></span>" +
        '<span class="tm">' + old + esc(t.time || (t.kind === "deadline" ? "Hạn" : "")) + "</span></button>";
    }).join("");
    const sources = D.SOURCE_ORDER.map((id) => {
      const s = SOURCES[id];
      return '<button class="src-row" data-action="open-source" data-id="' + id + '">' + srcIco(s) +
        '<span class="src-txt"><small>' + esc(D.KIND_LABEL[s.kind]) + " · " + esc(s.when) + "</small><b>" + esc(s.preview) + "</b></span>" + ic("chevron") + "</button>";
    }).join("");

    return '<section class="view">' +
      pageHead("Chào buổi tối", "Mọi việc bạn đã lưu ở Zalo, Notes và email, gom về một chỗ.") +
      next +
      '<div class="grid-3">' + stats + "</div>" +
      '<div class="grid-2">' + situation + how + "</div>" +
      '<div class="grid-2">' +
        card("Mấy ngày tới", mini || '<p class="muted">Chưa có việc nào.</p>', { actions: '<button class="btn sm" data-action="go-upcoming">Xem tất cả</button>' }) +
        card("Nguồn đã gom", sources, { sub: "6 nguồn · mới nhất ở trên · bấm để xem bản gốc" }) +
      "</div>" +
      '<p class="foot">Dữ liệu hư cấu, lưu trên máy bạn · <button data-action="reset">Đặt lại trải nghiệm</button></p>' +
      "</section>";
  }

  /* ================= Báo cáo: phần dùng chung ================= */
  function diffRow(oldSrc, oldHtml, newSrc, newHtml, newKind, oldKind) {
    const box = (cls, k, src, v) => '<div class="diff-box ' + cls + '"><span class="k">' + k + "</span>" +
      '<span class="v">' + v + "</span>" + (src ? '<span class="chips">' + srcChip(src) + "</span>" : "") + "</div>";
    const oldLabel = oldKind === "cur" ? "Đang lưu trong danh sách · chưa đổi" : "Trước · theo nguồn cũ";
    return '<div class="diff">' + box(oldKind || "old", oldLabel, oldSrc, oldHtml) +
      '<div class="diff-arrow">' + ic("arrow") + "</div>" + box(newKind, newKind === "prop" ? "AI đề xuất · chưa áp dụng" : "Bây giờ", newSrc, newHtml) + "</div>";
  }
  function relItem(t) {
    let right, cls = "item";
    if (t.reviewed) { right = badge("good", t.keptNote || "Đã sửa: " + t.time, "check"); cls += " done"; }
    else if (t.needsReview) {
      cls += " attn";
      right = '<span class="actions"><button class="btn sm" data-action="edit-task" data-id="' + t.id + '">' + ic("edit") + "Sửa giờ</button>" +
        '<button class="btn sm ghost" data-action="keep-task" data-id="' + t.id + '">Giữ ' + esc(t.time) + "</button></span>";
    } else right = badge("neutral", "Không có nguồn mới");
    return '<li class="' + cls + '"><span class="grow"><b>' + esc(t.time) + " · " + esc(t.title) + "</b>" +
      (t.needsReview && !t.reviewed ? "<small>Giờ bay đổi sang " + esc(state.tasks.T2.time) + ", nhưng không nguồn nào ghi giờ mới cho mục này.</small>" : "") +
      "</span>" + right + "</li>";
  }
  function askDueCard(num) {
    const t = state.tasks.T5;
    let inner, status;
    if (t.date) {
      status = badge("good", "Bạn đã đặt hạn", "check");
      inner = '<div class="result-line ok">' + ic("check") + "<span>Hạn bạn nhập: <b>" + esc(fmtDate(t.date)) + "</b></span>" +
        '<button class="btn sm ghost" data-action="due-skip">Bỏ hạn</button></div>';
    } else if (t.dueSkipped) {
      status = badge("neutral", "Đã xử lý");
      inner = '<div class="result-line skip"><span>Đang lưu với nhãn “Chưa rõ hạn”.</span><button class="btn sm ghost" data-action="due-reopen">Thêm hạn</button></div>';
    } else {
      status = badge("action", "Cần bạn trả lời");
      inner = '<div class="why">' + ic("info") + "<span>Ảnh thông báo không ghi hạn nộp. AI <b>không đoán</b> — bạn biết hạn thì chọn, chưa biết thì để “Chưa rõ hạn”.</span></div>" +
        '<div class="actions"><button class="btn" data-action="due-set" data-date="2026-12-11">Thứ Sáu 11/12</button>' +
        '<button class="btn" data-action="due-set" data-date="2026-12-14">Thứ Hai 14/12</button>' +
        '<button class="btn" data-action="due-other">Ngày khác…</button>' +
        '<button class="btn ghost" data-action="due-skip">Để “Chưa rõ hạn”</button></div>';
    }
    return '<article class="card change-card' + (t.date || t.dueSkipped ? " is-closed" : "") + '">' +
      '<header class="card-head"><div class="ttl"><span class="num">' + num + '</span><div><h2>Hạn nộp phiếu đăng ký thi</h2><span class="sub">AI hỏi vì nguồn thiếu thông tin</span></div></div>' + status + "</header>" +
      '<div class="card-body"><div class="row"><b>' + esc(t.title) + "</b>" + certBadge(t.date ? "source" : "unknown") + srcChip("D5", "Xem") + "</div>" + inner + "</div></article>";
  }

  /* ================= Bản A — AI tự cập nhật (bản gọn) ================= */
  /* Việc AI không tự làm được: mục bị kéo theo giờ bay và hạn còn thiếu. */
  function aTodos() {
    const T = state.tasks, out = [];
    [T.T3, T.T4].forEach((t) => {
      if (!t.needsReview && !t.reviewed) return;
      out.push(t.reviewed
        ? { done: true, html: "<b>" + esc(t.title) + "</b> · " + esc(t.keptNote || "Đã sửa: " + t.time),
            act: '<button class="link-btn" data-action="edit-task" data-id="' + t.id + '">Sửa</button>' }
        : { title: esc(t.time) + " · " + esc(t.title), why: "Giờ bay đổi, chưa nguồn nào ghi giờ mới",
            act: '<button class="btn sm" data-action="edit-task" data-id="' + t.id + '">' + ic("edit") + "Sửa giờ</button>" +
              '<button class="btn sm ghost" data-action="keep-task" data-id="' + t.id + '">Giữ ' + esc(t.time) + "</button>" });
    });
    const p = T.T5;
    if (p.date) out.push({ done: true, html: "<b>Phiếu đăng ký thi</b> · hạn " + esc(fmtDate(p.date)), act: '<button class="link-btn" data-action="due-skip">Bỏ hạn</button>' });
    else if (p.dueSkipped) out.push({ done: true, html: "<b>Phiếu đăng ký thi</b> · Chưa rõ hạn", act: '<button class="link-btn" data-action="due-reopen">Thêm hạn</button>' });
    else out.push({ title: "Hạn nộp phiếu đăng ký thi", why: "Ảnh thông báo không ghi hạn — AI không đoán", src: "D5",
      act: '<button class="btn sm" data-action="due-set" data-date="2026-12-11">11/12</button>' +
        '<button class="btn sm" data-action="due-set" data-date="2026-12-14">14/12</button>' +
        '<button class="btn sm" data-action="due-other">Ngày khác</button>' +
        '<button class="btn sm ghost" data-action="due-skip">Chưa rõ</button>' });
    // Từ ảnh tải lên: đọc không chắc thì AI không tự áp dụng; thấy giờ mà không có ngày thì AI không đoán ngày.
    (state.x.uploads || []).forEach((up) => {
      up.changes.filter((c) => c.status === "ask").forEach((c) => out.push({
        title: esc(c.label) + " → " + esc(upVal(c, c.to)), why: "AI đọc ảnh không chắc — kiểm tra ảnh trước khi áp dụng", src: up.id,
        act: '<button class="btn sm" data-action="up-redo" data-id="' + c.id + '">Áp dụng</button><button class="btn sm ghost" data-action="up-skip" data-id="' + c.id + '">Bỏ qua</button>' }));
      up.asks.forEach((q) => {
        if (q.status === "open") out.push({ title: esc(q.title) + " · " + esc(q.time), why: "Ảnh ghi giờ nhưng không ghi ngày — AI không đoán", src: up.id,
          act: '<button class="btn sm" data-action="up-ask-date" data-id="' + q.id + '">Chọn ngày…</button><button class="btn sm ghost" data-action="up-ask-skip" data-id="' + q.id + '">Bỏ qua</button>' });
        else out.push({ done: true, html: "<b>" + esc(q.title) + "</b> · " + (q.status === "added" ? "đã thêm vào " + esc(fmtDate(q.date)) : "đã bỏ qua"), act: "" });
      });
    });
    return out;
  }
  const upVal = (c, v) => (c.field === "date" ? fmtDate(v) : c.field === "create" ? v.title + " · " + fmtDate(v.date) + (v.time ? " " + v.time : "") : v || "—");
  const aTodoOpen = () => aTodos().filter((x) => !x.done).length;
  function todoRow(x) {
    if (x.done) return '<li class="row-a done"><span class="ic-ok">' + ic("check") + '</span><span class="grow inline">' + x.html + "</span>" + x.act + "</li>";
    return '<li class="row-a attn"><span class="grow"><b>' + x.title + "</b><small>" + x.why + (x.src ? " · " + srcChip(x.src) : "") + "</small></span>" +
      '<span class="actions">' + x.act + "</span></li>";
  }
  function changeRow(c) {
    const undone = !!state.x.aUndone[c.id];
    const val = undone
      ? '<span class="muted">Đã hoàn tác · ' + (c.from ? "giữ <b>" + esc(c.from) + "</b>" : "không thêm") + "</span>"
      : (c.from ? "<s>" + esc(c.from) + "</s> → " : "") + "<b>" + esc(c.to) + "</b>";
    const more = '<div class="why-txt">' + esc(c.why) + (c.insight && !TEST_MODE ? '<span class="ins">' + ic("insight") + esc(c.insight) + "</span>" : "") + "</div>";
    return '<li class="row-a' + (undone ? " off" : " ai") + '">' +
      '<span class="grow"><span class="lbl">' + esc(c.label) + "</span>" +
        '<span class="val">' + val + (c.cert === "inferred" && !undone ? " " + badge("warn", "AI suy ra") : "") + "</span>" +
        '<details class="why-d"><summary>Vì sao?</summary>' + more + (c.newSrc ? srcChip(c.newSrc, "Nguồn:") : "") + "</details></span>" +
      (undone
        ? '<button class="btn sm" data-action="a-redo" data-id="' + c.id + '">Áp dụng lại</button>'
        : '<button class="btn sm ghost" data-action="a-undo" data-id="' + c.id + '">' + ic("undo") + "Hoàn tác</button>") +
      "</li>";
  }
  function aTimeline() {
    const n = A_CHANGES.filter((c) => !state.x.aUndone[c.id]).length;
    const ups = (state.x.uploads || []).map((up) => {
      const k = up.changes.filter((c) => c.status === "applied").length;
      return [k ? "ok" : "skip", up.at + " · Đọc ảnh bạn tải lên (" + up.name + "): " + (k ? "tự sửa " + k + " mục" : up.changes.length || up.asks.length ? "chưa áp dụng gì, chờ bạn" : "không thấy lịch nên không sửa gì")];
    });
    return '<details class="card fold"><summary>AI đã làm gì' + (ups.length ? " (lúc 21:00 và khi bạn tải ảnh)" : " lúc 21:00") + "</summary><ol class=\"vline\">" + [
      ["ok", "Đọc 6 nguồn, bỏ qua ảnh thực đơn"],
      ["ok", "Thấy 2 nguồn mới hơn: tin nhắn nhóm, email đổi vé"],
      [n ? "ok" : "skip", "Tự sửa hạn báo cáo, yêu cầu, giờ bay, báo thức"],
      ["warn", "Không tự sửa giờ nhận phòng, hẹn Minh — không có nguồn"],
      ["warn", "Không đoán hạn phiếu đăng ký thi"],
    ].concat(ups).map(([cls, b]) => '<li class="' + cls + '"><span class="dot">' + (cls === "ok" ? ic("check") : "") + "</span><div><b>" + esc(b) + "</b></div></li>").join("") +
    "</ol></details>";
  }

  /* ---------- Bản A: tải ảnh lịch mới lên → AI đọc, so với danh sách, tự cập nhật ---------- */
  function uploaderCard(compact) {
    const samples = UP.SAMPLES.map((s) => '<button class="sample" data-action="up-sample" data-id="' + s.id + '"><img src="' + s.file + '" alt=""><span>' + esc(s.label) + "</span></button>").join("");
    return '<section class="card uploader' + (compact ? " compact" : "") + '"><header class="card-head"><div><h2>Có ảnh lịch mới?</h2>' +
      '<div class="sub">Tải lên ảnh thông báo, tin nhắn, lịch… AI đọc, so với danh sách việc và <b>tự cập nhật</b> — sai thì bạn hoàn tác.</div></div></header>' +
      '<div class="card-body"><label class="dropzone" data-drop>' + ic("image") + "<b>Chọn ảnh hoặc kéo thả vào đây</b>" +
        '<span>hoặc dán ảnh chụp màn hình bằng Ctrl+V · JPG, PNG</span><input type="file" accept="image/*" data-upload hidden></label>' +
      '<div><div class="k-label">Hoặc thử ảnh mẫu</div><div class="samples">' + samples + "</div></div>" +
      '<p class="small muted privacy">' + ic("shield") + "<span>Ảnh chỉ được đọc trên máy này, không gửi lên máy chủ và không lưu lại khi tải lại trang. Khi test, dùng ảnh mẫu hoặc ảnh không có thông tin cá nhân.</span></p>" +
      "</div></section>";
  }
  function upRow(c) {
    const diff = c.field === "create" ? "<b>" + esc(upVal(c, c.to)) + "</b>"
      : c.field === "addDetail" ? "<b>+ " + esc(c.to) + "</b>"
      : (c.from ? "<s>" + esc(upVal(c, c.from)) + "</s> → " : "") + "<b>" + esc(upVal(c, c.to)) + "</b>";
    const inferred = c.cert === "inferred" ? " " + badge("warn", "AI suy ra") : "";
    const why = '<details class="why-d"><summary>Vì sao?</summary><div class="why-txt">' + esc(c.why) + "</div>" + srcChip(c.up, "Nguồn:") + "</details>";
    let cls, val, btn;
    if (c.status === "applied") {
      cls = "ai"; val = diff + inferred;
      btn = '<button class="btn sm ghost" data-action="up-undo" data-id="' + c.id + '">' + ic("undo") + "Hoàn tác</button>";
    } else if (c.status === "ask") {
      cls = "attn"; val = diff + " " + badge("warn", "AI đọc không chắc · chưa áp dụng");
      btn = '<span class="actions"><button class="btn sm" data-action="up-redo" data-id="' + c.id + '">Áp dụng</button><button class="btn sm ghost" data-action="up-skip" data-id="' + c.id + '">Bỏ qua</button></span>';
    } else {
      cls = "off"; val = '<span class="muted">' + (c.status === "skipped" ? "Đã bỏ qua" : "Đã hoàn tác") + " · " + (c.field === "create" ? "không thêm" : c.field === "addDetail" ? "không thêm ghi chú" : "giữ <b>" + esc(upVal(c, c.from)) + "</b>") + "</span>";
      btn = '<button class="btn sm" data-action="up-redo" data-id="' + c.id + '">Áp dụng lại</button>';
    }
    return '<li class="row-a ' + cls + '"><span class="grow"><span class="lbl">' + esc(c.label) + '</span><span class="val">' + val + "</span>" + why + "</span>" + btn + "</li>";
  }
  function uploadCard(up) {
    const thumb = SOURCES[up.id].thumb;
    const k = up.changes.filter((c) => c.status === "applied").length;
    const rows = up.changes.map(upRow).join("") +
      up.same.map((x) => '<li class="row-a done"><span class="ic-ok">' + ic("check") + '</span><span class="grow inline">' + esc(x.text) + "</span></li>").join("") +
      up.asks.map((q) => '<li class="row-a ' + (q.status === "open" ? "attn" : "done") + '"><span class="grow"><span class="lbl">Ảnh ghi giờ nhưng không ghi ngày</span><span class="val"><b>' + esc(q.title) + " · " + esc(q.time) + "</b>" +
        (q.status === "open" ? " " + badge("action", "Cần bạn chọn ngày") : " " + badge("good", q.status === "added" ? "Đã thêm " + fmtDate(q.date) : "Đã bỏ qua")) + "</span></span>" +
        (q.status === "open" ? '<span class="actions"><button class="btn sm" data-action="up-ask-date" data-id="' + q.id + '">Chọn ngày…</button><button class="btn sm ghost" data-action="up-ask-skip" data-id="' + q.id + '">Bỏ qua</button></span>' : "") + "</li>").join("");
    const empty = rows ? "" : '<div class="result-line skip"><span>AI không thấy ngày, giờ hay việc nào trong ảnh này nên không sửa gì — giống ảnh thực đơn.</span></div>';
    return '<section class="card upload-card"><header class="card-head"><div class="up-head">' +
        '<button class="up-thumb" data-action="open-source" data-id="' + up.id + '">' + (thumb ? '<img src="' + thumb + '" alt="">' : ic("image")) + "</button>" +
        "<div><h2>Từ ảnh bạn tải lên · " + esc(up.at) + '</h2><div class="sub">' + esc(up.name) + (up.manual ? " · chữ do bạn gõ lại" : !up.sample ? " · độ chắc khi đọc chữ " + up.conf + "%" : "") + "</div></div></div>" +
        badge(k ? "dark" : "neutral", k ? "AI đã tự sửa " + k : "Chưa sửa gì") + "</header>" +
      '<div class="card-body">' + (rows ? '<ul class="rows">' + rows + "</ul>" : empty) +
        '<div class="row">' + srcChip(up.id, "Xem ảnh & chữ AI đọc ·") +
        '<button class="btn sm ghost" data-action="up-edit-text" data-id="' + up.id + '">' + ic("edit") + "AI đọc sai? Sửa chữ</button>" +
        '<button class="btn sm ghost" data-action="up-remove" data-id="' + up.id + '">' + ic("x") + "Gỡ ảnh & hoàn tác</button></div></div></section>";
  }

  function viewReportA() {
    state.x.seenReport = true;
    const n = aActive(), n21 = A_CHANGES.filter((c) => !state.x.aUndone[c.id]).length, todos = aTodos(), open = todos.filter((x) => !x.done).length;
    const uploads = (state.x.uploads || []).slice().reverse();
    return '<section class="view">' +
      pageHead("Báo cáo 21:00", n ? "AI đã sửa sẵn. Bạn chỉ cần kiểm tra." : "Bạn đã hoàn tác mọi thay đổi của AI.",
        n21 ? '<button class="btn sm ghost" data-action="a-undo-all">' + ic("undo") + "Hoàn tác tất cả lúc 21:00</button>" : "") +
      card("Cần bạn xử lý", '<ul class="rows">' + todos.map(todoRow).join("") + "</ul>",
        { sub: open ? open + " việc AI không tự làm" : "Xong hết", actions: open ? badge("warn", String(open)) : badge("good", "Xong", "check") }) +
      uploads.map(uploadCard).join("") +
      card("AI đã tự sửa lúc 21:00", '<ul class="rows">' + A_CHANGES.map(changeRow).join("") + "</ul>",
        { sub: "Đã áp dụng vào danh sách lúc 21:00", actions: badge("dark", n21 + "/" + A_CHANGES.length) }) +
      uploaderCard(true) +
      aTimeline() +
      '<button class="btn primary block" data-action="go-upcoming">Xem mấy ngày tới ' + ic("chevron") + "</button>" +
      "</section>";
  }
  function viewHomeA() {
    const n = aActive(), open = aTodoOpen();
    // Giá trị cũ để gạch ngang: lấy từ thay đổi còn hiệu lực gần nhất (ảnh tải lên hoặc lúc 21:00).
    const oldOf = (type, id, fallback) => { const c = upApplied(state).filter((x) => x.target === id && x.field === "time" && (type === "rem") === (x.type === "rem")).shift(); return c ? c.from : fallback; };
    const tmrItems = Object.values(state.reminders).filter((r) => r.active && r.date === TOMORROW).map((r) => ({ t: r.time, l: r.label, ai: r.aiEdited, old: oldOf("rem", r.id, "04:30"), alarm: true }))
      .concat(Object.values(state.tasks).filter((t) => t.date === TOMORROW).map((t) => ({ t: t.time || "Hạn", l: t.title, ai: t.aiEdited && (t.id === "T2" || upApplied(state).some((c) => c.target === t.id && c.field === "time")), old: oldOf("task", t.id, "07:00"), attn: t.needsReview && !t.reviewed })))
      .sort((a, b) => a.t.localeCompare(b.t));
    const tmr = '<ul class="rows">' + tmrItems.map((x) => '<li class="row-a' + (x.ai ? " ai" : x.attn ? " attn" : "") + '"><b class="tm">' +
      (x.ai ? "<s>" + x.old + "</s> " : "") + esc(x.t) + '</b><span class="grow inline">' + (x.alarm ? ic("alarm") + " " : "") + esc(x.l) + "</span>" +
      (x.ai ? badge("dark", "AI đã sửa") : x.attn ? badge("warn", "Xem lại") : "") + "</li>").join("") + "</ul>";
    const P = S.PERSONA;
    const about = '<details class="card fold"><summary>Tình huống & cách bản A hoạt động</summary>' +
      "<p>" + esc(P.who) + " " + esc(P.now) + "</p>" + stepper(MODE.steps, homeProgress(), STEP_WHO.A) +
      (TEST_MODE ? "" : '<button class="link-btn" data-nav="story">Xem insight →</button>') + "</details>";
    return '<section class="view">' +
      pageHead("Chào buổi tối", "“" + esc(P.task) + "”") +
      notice(n ? "good" : "info", n ? "AI đã tự sửa " + n + " mục" + ((state.x.uploads || []).length ? " (lúc 21:00 và từ ảnh bạn tải lên)" : " lúc 21:00") : "Bạn đã hoàn tác mọi thay đổi của AI",
        n ? "Đã áp dụng sẵn — bạn không cần bấm gì. Sai chỗ nào thì hoàn tác." : "",
        { big: true, row: '<div class="row"><button class="btn solid" data-action="go-report">Xem thay đổi ' + ic("chevron") + "</button>" +
          (open ? badge("warn", open + " việc cần bạn") : badge("good", "Không còn việc cần bạn", "check")) + "</div>" }) +
      '<div class="grid-2 home-a">' +
        card("Ngày mai · " + esc(fmtDate(TOMORROW)), tmr, { actions: '<button class="btn sm" data-action="go-upcoming">Xem tất cả</button>' }) +
        uploaderCard(false) +
      "</div>" +
      about +
      "</section>";
  }

  /* ================= Báo cáo bản B — AI đề xuất, bạn duyệt ================= */
  function propStatus(st) {
    if (st === "accepted") return badge("good", "Bạn đã duyệt", "check");
    if (st === "skipped") return badge("neutral", "Đã bỏ qua");
    return badge("action", "Chờ bạn duyệt");
  }
  function propCard(num, title, sub, st, body) {
    return '<article class="card change-card' + (st === "pending" ? "" : " is-closed") + '">' +
      '<header class="card-head"><div class="ttl"><span class="num">' + num + '</span><div><h2>' + title + '</h2><span class="sub">' + sub + "</span></div></div>" + propStatus(st) + "</header>" +
      '<div class="card-body">' + body + "</div></article>";
  }
  const propActions = (k) => '<div class="actions"><button class="btn solid" data-action="accept-' + k + '">' + ic("check") + "Chấp nhận</button>" +
    '<button class="btn" data-action="edit-' + k + '">' + ic("edit") + "Sửa trước khi áp dụng</button>" +
    '<button class="btn ghost" data-action="skip-' + k + '">Bỏ qua</button></div>';
  function prop1() {
    const x = state.x.p1;
    let body = diffRow("D1", "Thứ Sáu 11/12<small>3 yêu cầu: bệnh sử, cận lâm sàng, chẩn đoán</small>", "D2", "Thứ Hai 14/12<small>+ " + esc(REQ) + "</small>", x.status === "accepted" ? "new" : "prop", x.status === "accepted" ? "old" : "cur");
    if (x.status === "pending") {
      body += '<div class="applies"><div class="k">Nếu bạn bấm Chấp nhận, AI sẽ đổi:</div><ul>' +
        "<li>" + ic("arrow") + "<span>Hạn nộp: <s>Thứ Sáu 11/12</s> → <b>Thứ Hai 14/12</b></span></li>" +
        "<li>" + ic("arrow") + "<span>Thêm yêu cầu: <b>" + esc(REQ) + "</b></span></li></ul></div>" +
        '<div class="why">' + ic("info") + "<span><b>Vì sao AI đề xuất:</b> tin nhắn nhóm (08/12 · 17:40) mới hơn ảnh bảng (07/12 · 09:15).</span></div>" +
        propActions("p1");
    } else if (x.status === "accepted") {
      body += '<div class="result-line ok">' + ic("check") + "<span>Đã áp dụng: hạn " + esc(fmtDate(state.tasks.T1.date)) + (x.withReq ? " · thêm phần biện luận" : "") + "</span>" +
        '<button class="btn sm ghost" data-action="undo-p1">' + ic("undo") + "Hoàn tác</button></div>";
    } else {
      body += '<div class="result-line skip"><span>Bạn đã bỏ qua — danh sách vẫn giữ hạn Thứ Sáu 11/12.</span><button class="btn sm ghost" data-action="reopen-p1">Xem lại</button></div>';
    }
    if (!TEST_MODE) body += '<div class="insight-tag">' + ic("insight") + "<span><b>Liên quan insight:</b> P01 không chắc yêu cầu đã đổi chưa, phải hỏi nhóm và chờ khoảng 15 phút.</span></div>";
    return propCard(1, "Hạn nộp báo cáo ca lâm sàng", "Tin nhắn nhóm mới hơn ghi khác ảnh bảng", x.status, body);
  }
  function prop2() {
    const x = state.x.p2, pending = x.status === "pending", r = state.reminders.R1;
    let body = diffRow("D3", "07:00<small>Ghi chú · Chủ nhật 06/12</small>", "D4", "13:00<small>Email đổi vé · Thứ Ba 08/12</small>", x.status === "accepted" ? "new" : "prop", x.status === "accepted" ? "old" : "cur");
    if (pending) {
      body += '<div class="applies"><div class="k">Nếu bạn bấm Chấp nhận, AI sẽ đổi:</div><ul>' +
        "<li>" + ic("arrow") + "<span>Giờ bay: <s>07:00</s> → <b>13:00</b></span></li>" +
        '<li><label><input type="checkbox" data-change="alarm"' + (x.alarm ? " checked" : "") + "><span>Dời báo thức dậy ra sân bay <s>04:30</s> → <b>10:30</b> " + certBadge("inferred") +
          '<br><small>Giữ khoảng cách 2 tiếng 30 phút trước giờ bay như báo thức cũ. Bỏ chọn nếu bạn muốn tự đặt.</small></span></label></li>' +
        "<li>" + ic("info") + "<span>Đánh dấu “cần xem lại”: nhận phòng 11:00, hẹn Minh 14:00 (không có nguồn mới nên AI không đề xuất giờ)</span></li></ul></div>" +
        '<div class="why">' + ic("info") + "<span><b>Vì sao AI đề xuất:</b> email đổi vé (08/12 · 20:05) mới hơn ghi chú (06/12).</span></div>" +
        propActions("p2");
    } else if (x.status === "accepted") {
      body += '<div class="result-line ok">' + ic("check") + "<span>Đã áp dụng: bay " + esc(state.tasks.T2.time) + " · báo thức " + esc(r.active ? r.time : "đã xóa") + (x.alarm ? "" : " (giữ như cũ)") + "</span>" +
        '<button class="btn sm ghost" data-action="undo-p2">' + ic("undo") + "Hoàn tác</button></div>" +
        '<div class="section-title">Mục bị kéo theo — cần bạn xem</div><ul class="list">' + relItem(state.tasks.T3) + relItem(state.tasks.T4) + "</ul>";
    } else {
      body += '<div class="result-line skip"><span>Bạn đã bỏ qua — vẫn giữ bay 07:00, báo thức ' + esc(r.time) + ".</span><button class=\"btn sm ghost\" data-action=\"reopen-p2\">Xem lại</button></div>";
    }
    if (!TEST_MODE) body += '<div class="insight-tag">' + ic("insight") + "<span><b>Liên quan insight:</b> P02 sửa giờ nhận phòng, giờ hẹn nhưng quên xóa báo thức cũ, nên dậy sớm khoảng 1 tiếng.</span></div>";
    return propCard(2, "Giờ bay SGN → HAN · Thứ Năm 10/12", "Email đổi vé mới hơn ghi khác ghi chú", x.status, body);
  }
  function viewReportB() {
    const n = pendingCount();
    const total = 3 + (state.x.p2.status === "accepted" ? 2 : 0);
    const handled = total - n;
    return '<section class="view">' +
      pageHead("Báo cáo 21:00", "Bản B · AI đề xuất từng thay đổi, chỉ áp dụng khi bạn duyệt.") +
      (n ? notice("action", "Chưa có gì bị thay đổi — AI chỉ đề xuất",
          "Danh sách việc và báo thức vẫn giữ nguyên như lúc bạn lưu. Xem từng thẻ: <b>Chấp nhận</b> để áp dụng, <b>Sửa</b> nếu muốn giá trị khác, <b>Bỏ qua</b> nếu thấy AI sai.",
          { big: true, row: '<div class="row" style="width:100%"><span class="small"><b>Đã xử lý ' + handled + "/" + total + '</b></span><div class="progress" style="flex:1;min-width:120px"><span style="width:' + Math.round(handled / total * 100) + '%"></span></div></div>' })
        : notice("good", "Bạn đã xử lý hết", "Danh sách chỉ gồm những thay đổi bạn đã duyệt. Bạn vẫn hoàn tác được ở từng thẻ.", { big: true })) +
      prop1() + prop2() + askDueCard(3) + LIMIT_NOTE +
      '<button class="btn primary block" data-action="go-upcoming">Xem danh sách việc mấy ngày tới ' + ic("chevron") + "</button>" +
      "</section>";
  }

  /* ================= Mấy ngày tới ================= */
  /* Dòng nhấn trên thẻ việc: A cho thấy AI đã tự sửa gì; B cho thấy đề xuất đang chờ; C không gắn cờ (theo design sheet). */
  function flagFor(t) {
    if (IS_A) {
      const cs = A_CHANGES.filter((c) => c.task === t.id && !state.x.aUndone[c.id]);
      const us = upApplied(state).filter((c) => c.type !== "rem" && c.target === t.id);
      if (!cs.length && !us.length) return "";
      const parts = cs.map((c) => (c.from ? "<s>" + esc(c.from) + "</s> → " : "") + "<b>" + esc(c.to) + "</b>")
        .concat(us.map((c) => c.field === "create" ? "thêm từ ảnh bạn tải lên" : c.field === "addDetail" ? "+ " + esc(c.to) : (c.from ? "<s>" + esc(upVal(c, c.from)) + "</s> → " : "") + "<b>" + esc(upVal(c, c.to)) + "</b> (từ ảnh)"));
      return '<div class="flag-line ai">' + badge("dark", "AI đã tự sửa") + "<span>" + parts.join(" · ") + "</span>" +
        '<button class="link-btn" data-action="go-report">Chi tiết</button></div>';
    }
    if (IS_B) {
      const p = t.id === "T1" ? state.x.p1 : t.id === "T2" ? state.x.p2 : null;
      if (!p || p.status !== "pending") return "";
      const txt = t.id === "T1" ? "<s>11/12</s> → <b>14/12</b>, thêm phần biện luận" : "<s>07:00</s> → <b>13:00</b>";
      return '<div class="flag-line prop">' + badge("action", "AI đề xuất · chưa áp dụng") + "<span>" + txt + "</span>" +
        '<button class="link-btn" data-action="go-report">Duyệt</button></div>';
    }
    return "";
  }
  function taskCard(t) {
    const review = t.needsReview && !t.reviewed;
    const when = t.kind === "deadline" ? (t.date ? "Hạn" : "?") : (t.time || "Cả ngày");
    const flag = flagFor(t);
    const cls = review ? " attn" : IS_A && t.aiEdited ? " ai" : IS_B && flag ? " prop" : "";
    const chips = (IS_A ? certNote(t.certainty) : certBadge(t.certainty)) +
      (t.approved ? badge("good", "Bạn đã duyệt", "check") : "") +
      (t.userEdited ? badge("beige", "Bạn đã sửa") : "") +
      (t.reviewed && t.keptNote ? badge("good", t.keptNote) : "") +
      t.sources.map((id) => srcChip(id)).join("");
    const det = t.details.length ? "<ul>" + t.details.map((d, i) =>
      "<li" + (t.addedFrom != null && i >= t.addedFrom ? ' class="added"' : "") + ">" + esc(d) + "</li>").join("") + "</ul>" : "";
    return '<article class="task' + cls + '">' +
      '<div class="task-when"><b>' + esc(when) + "</b><span>" + (t.kind === "deadline" ? "hạn nộp" : "giờ") + "</span></div>" +
      "<div><h4>" + esc(t.title) + "</h4>" + det + flag +
        (review ? '<div class="flag-line review">' + badge("warn", "Cần xem lại") + "<span>Giờ bay đã đổi — xem lại giờ này.</span></div>" : "") +
        '<div class="chips">' + chips + "</div></div>" +
      '<button class="icon-btn" data-action="edit-task" data-id="' + t.id + '" aria-label="Sửa ' + esc(t.title) + '">' + ic("edit") + "</button></article>";
  }
  function remCard(r) {
    let flag = "";
    if (IS_A && r.aiEdited) {
      const u = upApplied(state).filter((c) => c.type === "rem" && c.target === r.id).pop();
      flag = '<div class="flag-line ai">' + badge("dark", "AI đã tự dời") + "<span><s>" + esc(u ? u.from : "04:30") + "</s> → <b>" + esc(r.time) + "</b>" + (u ? " (theo ảnh bạn tải lên)" : "") +
        '</span><button class="link-btn" data-action="go-report">Chi tiết</button></div>';
    }
    if (IS_B && r.id === "R1" && state.x.p2.status === "pending" && state.x.p2.alarm) flag = '<div class="flag-line prop">' + badge("action", "AI đề xuất · chưa áp dụng") + "<span><s>" + esc(r.time) + "</s> → <b>10:30</b></span><button class=\"link-btn\" data-action=\"go-report\">Duyệt</button></div>";
    return '<article class="task alarm-row' + (IS_A && r.aiEdited ? " ai" : flag ? " prop" : "") + '">' +
      '<div class="task-when"><b>' + esc(r.time) + "</b><span>báo thức</span></div>" +
      "<div><h4>" + ic("alarm") + " " + esc(r.label) + "</h4>" + flag + '<div class="chips">' + (IS_A ? certNote(r.certainty) : certBadge(r.certainty)) + (r.userEdited ? badge("beige", "Bạn đã sửa") : "") + r.sources.map((id) => srcChip(id)).join("") + "</div></div>" +
      '<button class="icon-btn" data-action="edit-reminder" data-id="' + r.id + '" aria-label="Sửa nhắc việc">' + ic("edit") + "</button></article>";
  }
  function viewUpcoming() {
    const tasks = Object.values(state.tasks);
    const rems = Object.values(state.reminders).filter((r) => r.active);
    const dates = Array.from(new Set(tasks.filter((t) => t.date).map((t) => t.date).concat(rems.map((r) => r.date)))).sort();
    const tmr = rems.filter((r) => r.date === TOMORROW).sort((a, b) => a.time.localeCompare(b.time));
    const intro = IS_A ? "Viền đen: AI đã sửa · Viền vàng: cần bạn xem."
      : IS_B ? "Mục có viền cam đứt nét đang có đề xuất chờ bạn duyệt — giá trị hiển thị vẫn là giá trị cũ."
      : "Danh sách hiện đúng như lúc bạn lưu. Muốn chắc điều gì còn đúng không, hãy hỏi trợ lý.";
    let html = '<section class="view">' + pageHead("Mấy ngày tới", (IS_A ? "" : "Việc và nhắc việc đã gom, gắn với nguồn gốc. ") + intro) +
      (IS_A ? "" : '<div class="legend"><span>Nhãn:</span>' + certBadge("source") + certBadge("inferred") + certBadge("unknown") + "<span>· bấm chip nguồn để xem ảnh, tin nhắn, email gốc</span></div>") +
      notice(tmr.length ? "info" : "good", "Nhắc việc ngày mai · " + fmtDate(TOMORROW),
        tmr.length ? tmr.map((r) => "<b>" + esc(r.time) + "</b> " + esc(r.label)).join(" · ") : "Không có nhắc việc nào.");
    dates.forEach((d) => {
      const ts = tasks.filter((t) => t.date === d).sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99"));
      const rs = rems.filter((r) => r.date === d).sort((a, b) => a.time.localeCompare(b.time));
      html += '<div class="day"><div class="day-head"><h3>' + esc(fmtDate(d)) + (d === TOMORROW ? " · ngày mai" : "") + '</h3><span class="small muted">' + (ts.length + rs.length) + " mục</span></div>" +
        rs.map(remCard).join("") + ts.map(taskCard).join("") + "</div>";
    });
    const nodate = tasks.filter((t) => !t.date);
    if (nodate.length) html += '<div class="day"><div class="day-head"><h3>Chưa rõ hạn</h3></div>' + nodate.map(taskCard).join("") + "</div>";
    return html + "</section>";
  }

  /* ================= Insight & bối cảnh ================= */
  function viewStory() {
    const insights = S.INSIGHTS.map((it) => '<section class="card insight' + (it.id === "I2" ? " anchor" : "") + '">' +
      '<header class="card-head"><div class="row">' + badge(it.id === "I2" ? "dark" : "beige", it.tag) + '<span class="small muted">' + it.id.replace("I", "Insight ") + "</span></div></header>" +
      '<div class="card-body"><h3>' + esc(it.title) + '</h3><p class="small">' + esc(it.body) + "</p>" +
      it.quotes.map((q) => '<div class="quote"><b>' + q.who + " · " + q.at + "</b>" + esc(q.text) + "</div>").join("") +
      '<div><div class="small"><b>Thể hiện trong MVP</b></div><ul class="ul">' + it.inMvp.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
      '<p class="limit">Giới hạn: ' + esc(it.limit) + "</p></div></section>").join("");

    const rows = S.TIMELINE.map((r) => {
      const tone = r.role === "Nhiễu" ? "neutral" : r.role === "Thiếu dữ liệu" ? "unknown" : r.role.indexOf("Thay đổi") === 0 ? "warn" : "beige";
      return "<tr><td><b>" + r.when + "</b></td><td>" + srcChip(r.id) + "</td><td>" + esc(r.what) + "</td><td><b>" + r.from + '</b><br><span class="small muted">' + esc(r.evidence) + "</span></td><td>" + badge(tone, r.role) + "</td></tr>";
    }).join("");

    const modes = ["A", "B", "C"].map((k) => {
      const m = S.MODES[k];
      return '<tr class="' + (k === VARIANT ? "current" : "") + '"><td><b>Bản ' + k + "</b><br>" + esc(m.name) + (k === VARIANT ? "<br>" + badge("dark", "Bạn đang xem") : "") + "</td>" +
        "<td>" + esc(m.levelText) + "</td><td>" + esc(m.short) + "</td><td>" + esc(m.tradeoff) + "</td><td>" + esc(m.question) + "</td></tr>";
    }).join("");

    const oc = outcomes();
    const outcomeList = S.OUTCOMES.map((o, i) => '<div class="outcome' + (oc[i] ? " ok" : "") + '"><span class="dot">' + (oc[i] ? ic("check") : "") + "</span><span>" + esc(o) + "</span></div>").join("");

    return '<section class="view">' +
      pageHead("Insight & bối cảnh", "Vì sao có tình huống này, dữ liệu mẫu lấy từ đâu, và bản " + VARIANT + " đang kiểm tra điều gì.") +
      card("Vấn đề đang giải", '<p class="hypo">' + esc(S.HYPOTHESIS) + "</p>" +
        '<p class="small muted">Dựa trên phỏng vấn 2 người (P01, P02). Mốc như 03:17 là thời điểm trong bản ghi phỏng vấn. Chưa insight nào được coi là đã kiểm chứng.</p>',
        { sub: "Hypothesis problem đã chốt" }) +
      '<div class="section-title">Ba insight</div><div class="grid-3">' + insights + "</div>" +
      card("Dữ liệu mẫu D1–D6 đến từ đâu", '<div class="table-wrap"><table class="t"><thead><tr><th>Lưu lúc</th><th>Nguồn</th><th>Nội dung</th><th>Lấy từ câu chuyện</th><th>Vai trò</th></tr></thead><tbody>' + rows + "</tbody></table></div>",
        { sub: "Mỗi nguồn dựng lại một đoạn có thật trong phỏng vấn — theo thứ tự thời gian" }) +
        card("Ba bản khác nhau ở đâu", '<div class="table-wrap"><table class="t"><thead><tr><th>Bản</th><th>Tự chủ</th><th>AI làm gì</th><th>Đánh đổi</th><th>Câu cần trả lời</th></tr></thead><tbody>' + modes + "</tbody></table></div>",
          { sub: "Giữ chung 70% (dữ liệu, nhiệm vụ, giao diện), chỉ khác mức tự chủ" }) +
        card("Kết quả mong muốn của nhiệm vụ", outcomeList + '<p class="small muted">Tick theo trạng thái hiện tại của bạn ở bản ' + VARIANT + ".</p>", { sub: oc.filter(Boolean).length + "/5 đạt" }) +
      LIMIT_NOTE + "</section>";
  }

  /* ================= Bản C — Hỏi trợ lý ================= */
  /* Câu gợi ý cố ý chung chung (design sheet: không gợi cho người thử biết là có thay đổi). */
  const CHAT_SUGGESTIONS = ["Lịch trình 3 ngày tới", "Ngày mai mình cần làm gì?", "Tìm lại ảnh yêu cầu báo cáo", "Thêm lịch họp nhóm thứ Sáu 9h", "Bạn làm được gì?"];
  const VERDICT_BADGE = {
    out_of_scope: ["neutral", "Ngoài phạm vi"], external_info: ["neutral", "Ngoài 6 nguồn"], content_help: ["neutral", "Không soạn nội dung"],
    prompt_injection: ["bad", "Đã chặn"], other_user: ["neutral", "Dữ liệu người khác"], too_long: ["neutral", "Câu quá dài"],
    no_basis: ["unknown", "Không có căn cứ"], write: ["good", "Đã ghi"], need_info: ["unknown", "Cần thêm thông tin"], error: ["bad", "Lỗi"],
    confirm: ["warn", "Cần bạn xác nhận"], cancelled: ["neutral", "Đã hủy"],
  };
  /* Khối "Đã ghi vào lịch" dưới câu trả lời có lệnh ghi: nút Hoàn tác + mở Mấy ngày tới.
     Lệnh bị trùng lịch (confirm): nút Vẫn ghi / Giữ nguyên — bấm là gửi "Có, vẫn ghi" / "Không, giữ nguyên" như gõ tay. */
  function changeBox(m, i) {
    if (m.confirm) {
      const body = m.resolved ? '<div class="result-line skip"><span>Bạn đã trả lời ở bên dưới.</span></div>'
        : '<div class="result-line"><span>' + (m.clash && !/bản cũ/.test(m.intro) ? "Chưa ghi gì — trùng lịch nên mình hỏi bạn trước." : "Chưa ghi gì — bạn xem bản cũ → bản mới rồi chọn.") + "</span>" +
          '<span class="actions"><button class="btn sm solid" data-action="ask" data-q="Đồng ý">' + ic("check") + "Đồng ý thay đổi</button>" +
          '<button class="btn sm ghost" data-action="ask" data-q="Không, giữ nguyên">Giữ nguyên</button></span></div>';
      return '<div class="a-box"><div class="k">Cần bạn xác nhận</div>' + body + "</div>";
    }
    if (!m.change) return "";
    const body = !m.done ? '<div class="result-line skip"><span>Không ghi được — mục này không còn trong danh sách.</span></div>'
      : m.undone ? '<div class="result-line skip"><span>Đã hoàn tác — lịch trở lại như trước khi ghi.</span></div>'
      : '<div class="result-line ok">' + ic("check") + "<span>Đã ghi theo yêu cầu của bạn.</span>" +
        '<span class="actions"><button class="btn sm" data-action="chat-undo" data-idx="' + i + '">Hoàn tác</button>' +
        '<button class="btn sm ghost" data-nav="upcoming">' + ic("calendar") + "Xem ở Mấy ngày tới</button></span></div>";
    return '<div class="a-box"><div class="k">Đã ghi vào lịch</div>' + body + "</div>";
  }
  const TRACE_ICON = { guard: "shield", plan: "info", call: "tool", result: "check", verify: "check", info: "info" };
  function traceHtml(trace, open) {
    return '<details class="trace"' + (open ? " open" : "") + "><summary>Trợ lý đã làm gì · " + trace.length + " bước</summary><ol>" +
      trace.map((t) => '<li class="' + t.kind + (t.ok === false ? " bad" : t.kind === "verify" || t.kind === "guard" ? " good" : "") + '">' +
        ic(t.ok === false ? "alert" : TRACE_ICON[t.kind] || "info") + "<span>" + (t.kind === "result" ? "→ " : "") + esc(t.text) +
        (t.kind === "call" ? ' <span class="mono">' + esc(t.tool) + "</span>" : "") + "</span></li>").join("") + "</ol></details>";
  }
  function answerHtml(m, i) {
    const vb = VERDICT_BADGE[m.verdict];
    const facts = (m.facts || []).length ? '<div class="a-box"><div class="k">Điều cần biết</div><ul class="facts">' +
      m.facts.map((f) => '<li class="' + f.tone + '"><span>' + f.html + "</span></li>").join("") + "</ul></div>" : "";
    const steps = (m.steps || []).length ? '<div class="a-box"><div class="k">Nên làm tiếp · bạn tự quyết</div><ol class="steps">' +
      m.steps.map((s) => '<li><span class="txt">' + s.text + "</span>" + (s.source ? srcChip(s.source, "Mở") : "") +
        (s.act && (s.act.action !== "edit-reminder" || (state.reminders[s.act.id] && state.reminders[s.act.id].active))
          ? '<button class="btn sm" data-action="' + s.act.action + '" data-id="' + s.act.id + '">' + ic("edit") + esc(s.act.label) + "</button>" : "") +
        (s.due && !state.tasks.T5.date ? '<span class="actions"><button class="btn sm" data-action="due-set" data-date="2026-12-11">Thứ Sáu 11/12</button><button class="btn sm" data-action="due-set" data-date="2026-12-14">Thứ Hai 14/12</button><button class="btn sm" data-action="due-other">Ngày khác…</button></span>' : "") +
        "</li>").join("") + "</ol></div>" : "";
    const details = m.html ? '<details class="details" open><summary>Chi tiết theo từng nguồn</summary><div style="margin-top:8px">' + m.html + "</div></details>" : "";
    const cites = (m.sources || []).length ? '<div class="chips"><span class="small muted">Căn cứ:</span>' + m.sources.map((id) => srcChip(id)).join("") + "</div>" : "";
    const nav = m.nav ? '<div><button class="btn primary" data-nav="' + m.nav.page + '">' + ic("arrow") + "Mở trang " + esc(m.nav.label) + "</button></div>" : "";
    const follow = (m.followups || []).length ? '<div class="follow">' + m.followups.map((q) => '<button class="chip-q" data-action="ask" data-q="' + esc(q) + '">' + esc(q) + "</button>").join("") + "</div>" : "";
    return '<article class="a-card"><div class="a-head"><span class="av">' + ic("bot") + "</span>Trợ lý Gom Việc" + (vb ? badge(vb[0], vb[1]) : "") + "</div>" +
      '<div class="a-body"><div class="a-intro">' + m.intro + "</div>" + changeBox(m, i) +
      (m.notes || []).map((n) => notice("action", "Lưu ý", esc(n))).join("") +
      facts + steps + details + nav + cites + ((m.trace || []).length ? traceHtml(m.trace, false) : "") + follow + "</div></article>";
  }
  function viewChat() {
    const msgs = state.x.c.messages || [];
    const greet = { intro: "Chào buổi tối. Mình đã gom 6 nguồn từ Zalo, Notes và email. Bạn hỏi gì mình cũng tra trong những nguồn đó, đối chiếu nguồn cũ và mới, rồi trả lời kèm nguồn để bạn kiểm tra. <b>Mình không tự ý sửa</b> — chỉ thêm hay sửa lịch khi bạn nhờ (ví dụ “thêm lịch họp thứ Sáu 9h”, “sửa giờ bay thành 13:00”), và bạn hoàn tác được.", trace: [], followups: [] };
    const p = state.x.c.pending;
    const thinking = p ? '<article class="a-card"><div class="a-head"><span class="av">' + ic("bot") + '</span>Trợ lý Gom Việc</div><div class="a-body thinking">' +
      '<div class="row"><span class="spinner"></span>Đang tra 6 nguồn và đối chiếu…</div>' + traceHtml(p.answer.trace.slice(0, p.shown), true) + "</div></article>" : "";
    const thread = answerHtml(greet) + msgs.map((m, i) => (m.role === "user" ? '<div class="q-bubble">' + esc(m.text) + "</div>" : answerHtml(m, i))).join("") + thinking;

    const TL = window.GomAssistant.TOOLS;
    const tools = TL.map((t) => '<li><b>' + esc(t.label) + ' <span class="mono">' + esc(t.name) + "</span>" + (t.write ? " " + badge("action", "Ghi") : "") + "</b><span>" + esc(t.desc) + "</span></li>").join("");
    const aside = '<aside class="chat-aside">' +
      card("Phạm vi & quy tắc", '<ul class="rule-list">' +
        "<li>" + ic("check") + "<span>Chỉ trả lời về việc, hạn, giờ, nhắc việc trong 6 nguồn bạn đã lưu.</span></li>" +
        "<li>" + ic("shield") + "<span>Chặn: câu ngoài phạm vi, thông tin bên ngoài (thời tiết, giá…), dữ liệu riêng của người khác, đòi bỏ quy tắc, soạn nội dung.</span></li>" +
        "<li>" + ic("shield") + "<span>Hậu kiểm: mọi giờ/ngày trong câu trả lời phải có trong nguồn, danh sách của bạn hoặc câu bạn gõ.</span></li>" +
        "<li>" + ic("edit") + "<span>Chỉ ghi khi bạn yêu cầu rõ (thêm / sửa / dời / đặt / lên lịch). Khi sửa: hiện bản cũ → bản mới, bạn đồng ý mới ghi. Khi thêm / dời: kiểm tra khung giờ mới, trùng thì nói rõ. Mỗi lần ghi có nút Hoàn tác. Không tự ý sửa, chưa xóa giúp.</span></li></ul>", { sub: "Theo mô hình trợ lý của P-089" }) +
      card("Công cụ", '<ul class="tool-list">' + tools + "</ul>", { sub: TL.length + " công cụ · " + TL.filter((t) => t.write).length + " công cụ ghi" }) +
      "</aside>";

    return '<section class="view">' + pageHead("Hỏi trợ lý", "Bản C · Trợ lý trả lời khi bạn hỏi, luôn kèm nguồn — và chỉ thêm / sửa lịch khi bạn nhờ.") +
      '<div class="chat-layout"><div><div class="thread">' + thread + "</div>" +
        '<div class="dock"><div class="follow">' + CHAT_SUGGESTIONS.map((s) => '<button class="chip-q" data-action="ask" data-q="' + esc(s) + '">' + esc(s) + "</button>").join("") + "</div>" +
          '<form class="composer" data-submit="ask"><input id="chat-input" type="text" maxlength="400" autocomplete="off" placeholder="Hỏi về lịch, hạn, giờ… hoặc nhờ “thêm lịch họp thứ Sáu 9h”"' + (p ? " disabled" : "") + ">" +
          '<button class="btn solid" type="submit"' + (p ? " disabled" : "") + ">" + ic("send") + "Gửi</button></form>" +
          '<div class="dock-note">' + ic("info") + "<span>Trợ lý không tự ý sửa. Muốn thêm / sửa, bạn nói rõ (vd. “sửa giờ bay thành 13:00”, “đặt báo thức 6h sáng mai”) — sai thì bấm Hoàn tác.</span></div></div>" +
      "</div>" + aside + "</div></section>";
  }

  /* ================= Hiển thị ================= */
  const VIEWS = { home: viewHome, upcoming: viewUpcoming, story: viewStory };
  if (IS_C) VIEWS.chat = viewChat; else VIEWS.report = IS_A ? viewReportA : viewReportB;
  function render() {
    if (!VIEWS[state.view] || (TEST_MODE && state.view === "story")) state.view = "home";
    $("#app").innerHTML = VIEWS[state.view]();
    $("#crumb").textContent = TITLES[state.view];
    document.title = "Gom Việc — Bản " + VARIANT + " · " + TITLES[state.view];
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.nav === state.view));
    const cnt = $("#nav-count");
    if (cnt) { const n = IS_A ? aActive() : pendingCount(); cnt.hidden = !n; cnt.textContent = n; }
    save();
  }
  function go(view) {
    state.view = view;
    history.replaceState(null, "", location.pathname + location.search + (view === "home" ? "" : "#" + view));
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ================= Hành động ================= */
  const actions = {};
  actions["go-report"] = () => go("report");
  actions["go-chat"] = () => go("chat");
  actions["go-upcoming"] = () => go("upcoming");
  actions["reset"] = () => {
    if (!confirm("Đặt lại toàn bộ dữ liệu mẫu về ban đầu?")) return;
    state = freshState(); render(); toast("Đã đặt lại dữ liệu mẫu.");
  };

  /* --- Bản C: hỏi trợ lý; các bước hiện dần để thấy trợ lý đang gọi công cụ nào --- */
  const scrollBottom = () => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  function ask(q) {
    q = String(q || "").trim();
    if (!q || state.x.c.pending) return;
    let answer;
    // Câu trả lời gần nhất đang chờ xác nhận (trùng lịch) thì gửi kèm, để "có" / "không" được hiểu đúng.
    const lastBot = state.x.c.messages.slice().reverse().find((m) => m.role !== "user");
    const waiting = lastBot && lastBot.confirm && !lastBot.resolved ? lastBot : null;
    try {
      answer = window.GomAssistant.respond(q, { sources: SOURCES, tasks: state.tasks, reminders: state.reminders, today: TODAY, pending: waiting ? waiting.confirm : null });
      if (waiting) waiting.resolved = true;
    } catch (err) {
      answer = { role: "bot", verdict: "error", intro: "Mình gặp lỗi khi tra (" + esc(err.message) + "). Bạn thử hỏi cách khác nhé.", trace: [], followups: [] };
    }
    if (!answer) return;
    state.x.c.messages.push({ role: "user", text: q });
    state.x.c.pending = { answer, shown: 0 };
    render(); scrollBottom();
    const tick = () => {
      const p = state.x.c.pending;
      if (!p) return;
      if (p.shown < p.answer.trace.length) { p.shown++; render(); setTimeout(tick, 180); return; }
      // Lệnh ghi: trợ lý chỉ mô tả thay đổi; app ghi thật vào danh sách ở đây và giữ thông tin để hoàn tác.
      if (p.answer.change) p.answer.done = window.GomAssistant.applyChange(state, p.answer.change);
      state.x.c.messages.push(p.answer);
      state.x.c.pending = null;
      render(); scrollBottom();
      if (p.answer.done) { const idx = state.x.c.messages.length - 1; toast("Đã ghi vào lịch.", null, () => undoChat(idx)); }
      const inp = $("#chat-input"); if (inp) inp.focus({ preventScroll: true });
    };
    setTimeout(tick, 220);
  }
  actions["ask"] = (el) => ask(el.dataset.q);
  function undoChat(i) {
    const m = state.x.c.messages[i];
    if (!m || !m.done || m.undone) return;
    window.GomAssistant.undoChange(state, m.done);
    m.undone = true;
  }
  actions["chat-undo"] = (el) => { undoChat(+el.dataset.idx); render(); toast("Đã hoàn tác thay đổi."); };

  /* --- Bản A: hoàn tác / làm lại từng thay đổi --- */
  const findA = (id) => A_CHANGES.find((c) => c.id === id);
  // Thay đổi lúc 21:00 không được ghi đè giá trị mà ảnh tải lên sau đó đã cập nhật lại.
  const A_FIELD = { a1: ["task", "T1", "date"], a3: ["task", "T2", "time"], a4: ["rem", "R1", "time"] };
  const aBlocked = (c) => { const f = A_FIELD[c.id]; return !!f && upApplied(state).some((x) => (x.type === "rem") === (f[0] === "rem") && x.target === f[1] && x.field === f[2]); };
  const BLOCK_MSG = "Mục này đã được cập nhật lại từ ảnh bạn tải lên — hoàn tác thay đổi từ ảnh trước.";
  actions["a-undo"] = (el) => {
    const c = findA(el.dataset.id); if (!c) return;
    if (aBlocked(c)) { toast(BLOCK_MSG); return; }
    c.revert(state); state.x.aUndone[c.id] = true; syncA(state); render();
    toast("Đã hoàn tác: " + c.label + ".", null, () => { c.apply(state); state.x.aUndone[c.id] = false; syncA(state); });
  };
  actions["a-undo-all"] = () => {
    let kept = 0;
    A_CHANGES.forEach((c) => { if (state.x.aUndone[c.id]) return; if (aBlocked(c)) { kept++; return; } c.revert(state); state.x.aUndone[c.id] = true; });
    syncA(state); render(); toast(kept ? "Đã hoàn tác thay đổi lúc 21:00, trừ " + kept + " mục đã được cập nhật lại từ ảnh." : "Đã hoàn tác tất cả thay đổi lúc 21:00.");
  };
  actions["a-redo"] = (el) => {
    const c = findA(el.dataset.id); if (!c) return;
    if (aBlocked(c)) { toast(BLOCK_MSG); return; }
    c.apply(state); state.x.aUndone[c.id] = false; syncA(state); render(); toast("Đã áp dụng lại: " + c.label + ".");
  };

  /* --- Bản A: tải ảnh lịch mới → AI đọc chữ, tìm ngày giờ, so với danh sách, tự cập nhật phần rõ ràng --- */
  let proc = null; // tiến trình đang chạy — chỉ trong bộ nhớ
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const nowHM = () => { const d = new Date(); return pad(d.getHours()) + ":" + pad(d.getMinutes()); };
  const nextUpId = () => "U" + ((state.x.uploads || []).reduce((m, u) => Math.max(m, +u.id.slice(1) || 0), 0) + 1);
  const findUpload = (id) => (state.x.uploads || []).find((u) => u.id === id);
  const findUpChange = (id) => upAll(state).find((c) => c.id === id);
  const findUpAsk = (id) => (state.x.uploads || []).reduce((f, u) => f || u.asks.find((q) => q.id === id), null);
  const PROC_STEPS = ["Đọc chữ trong ảnh", "Tìm ngày, giờ và việc", "So với danh sách việc của bạn", "Tự cập nhật phần rõ ràng"];

  function procHtml() {
    const p = proc;
    const steps = '<ol class="proc-steps">' + PROC_STEPS.map((s, i) => {
      const st = p.error && i === 0 ? "bad" : i < p.step ? "done" : i === p.step ? "current" : "";
      return '<li class="' + st + '"><span class="dot">' + (st === "done" ? ic("check") : st === "current" ? '<span class="spinner"></span>' : st === "bad" ? ic("alert") : i + 1) + "</span><span>" + esc(s) +
        (i === 0 && st === "current" && p.pct ? ' <span class="muted small">' + Math.round(p.pct * 100) + "%</span>" : "") + "</span></li>";
    }).join("") + "</ol>";
    const img = p.preview ? '<img class="proc-img" src="' + p.preview + '" alt="Ảnh bạn tải lên">' : "";
    const body = p.error
      ? notice("warn", "AI chưa đọc được chữ trong ảnh", esc(p.error) + ". Bạn (hoặc người điều phối) gõ lại nội dung chính trong ảnh để AI xử lý tiếp.") +
        '<label class="field">Nội dung trong ảnh<textarea id="up-manual" rows="4" placeholder="Ví dụ: Ca thi Thứ Bảy 12/12 dời sang 09:30"></textarea></label>' +
        '<div class="actions"><button class="btn solid" data-action="up-manual-go">Tiếp tục</button><button class="btn ghost" data-action="up-cancel">Hủy</button></div>'
      : '<p class="small muted">' + (p.sample ? "" : "Lần đầu có thể mất 10–20 giây để tải bộ đọc chữ tiếng Việt. ") + "Ảnh được đọc ngay trên máy này.</p>";
    return modalHead("Đang đọc ảnh · " + esc(p.name), "AI tự cập nhật phần rõ ràng; phần không chắc sẽ hỏi bạn") + img + steps + body;
  }
  const showProc = () => { if (proc) openModal(procHtml()); };

  async function startUpload(src) {
    if (!IS_A || (proc && !proc.error)) return;
    const me = proc = { name: src.sample ? src.sample.label : (src.file && src.file.name) || "Ảnh dán từ bộ nhớ tạm", preview: src.sample ? src.sample.file : null, sample: src.sample || null, step: 0, pct: 0 };
    showProc();
    try {
      let text, conf;
      if (src.sample) { await wait(800); text = src.sample.ocr; conf = 96; }
      else {
        if (!/^image\//.test(src.file.type || "")) throw new Error("Tệp này không phải ảnh");
        const prep = await UP.prepareImage(src.file);
        me.preview = prep.preview; if (proc === me) showProc();
        let last = 0;
        const r = await UP.ocr(prep.canvas, (status, pct) => {
          if (proc !== me || !/recogniz/.test(status) || pct - last < 0.08) return;
          last = pct; me.pct = pct; showProc();
        });
        text = r.text; conf = r.confidence;
        if (!text || text.replace(/[^\p{L}\p{N}]/gu, "").length < 4) throw new Error("Không thấy chữ nào đọc được trong ảnh");
      }
      if (proc !== me) return;
      await finishUpload(me, text, conf, { sample: src.sample });
    } catch (err) {
      if (proc !== me) return;
      me.error = (err && err.message) || "Lỗi không rõ"; me.step = 0; showProc();
    }
  }

  async function finishUpload(me, text, conf, opts) {
    me.error = null; me.step = 1; showProc(); await wait(450);
    const found = UP.extract(text, { today: TODAY });
    me.step = 2; showProc(); await wait(450);
    const id = nextUpId();
    // Đọc chắc (ảnh mẫu, chữ người dùng gõ, hoặc OCR ≥ 60%) thì tự áp dụng; không chắc thì chỉ ghi lại và hỏi.
    const sure = !!(opts.manual || opts.sample || conf >= 60);
    const pl = UP.plan(found, state, { upId: id, sure });
    me.step = 3; showProc(); await wait(350);
    const up = { id, name: me.name, at: nowHM(), sample: !!opts.sample, file: opts.sample ? opts.sample.file : null, manual: !!opts.manual,
      conf: conf == null ? null : conf, text, changes: pl.changes, same: pl.same, asks: pl.asks };
    if (!up.sample && me.preview) PREVIEWS[id] = me.preview;
    state.x.uploads.push(up); registerUpload(up);
    up.changes.filter((c) => c.status === "applied").forEach(upApply);
    syncA(state);
    proc = null;
    render();
    showUpResult(up);
  }

  function upApply(c) {
    if (c.field === "create") { const t = JSON.parse(JSON.stringify(c.to)); t.sources = [c.up]; state.tasks[t.id] = t; }
    else if (c.type === "rem") {
      const r = state.reminders[c.target]; if (!r) return;
      if (c.prevCert == null) c.prevCert = r.certainty;
      r.time = c.to; r.certainty = c.cert;
    } else {
      const t = state.tasks[c.target]; if (!t) return;
      if (c.prevCert == null) c.prevCert = t.certainty;
      if (c.field === "addDetail") { if (!t.details.includes(c.to)) { if (t.addedFrom == null) t.addedFrom = t.details.length; t.details.push(c.to); } }
      else t[c.field] = c.to;
      if (c.field === "date") { t.certainty = "source"; t.dueSkipped = false; }
    }
    c.status = "applied";
  }
  /* Trả về false nếu giá trị đã bị đổi sau đó (bạn tự sửa hoặc ảnh khác) — không ghi đè. */
  function upRevert(c) {
    if (c.field === "create") delete state.tasks[c.target];
    else if (c.type === "rem") {
      const r = state.reminders[c.target]; if (!r || r.time !== c.to) return false;
      r.time = c.from; r.certainty = c.prevCert || "source";
    } else {
      const t = state.tasks[c.target]; if (!t) return false;
      if (c.field === "addDetail") { t.details = t.details.filter((d) => d !== c.to); if (t.addedFrom != null && t.addedFrom >= t.details.length) t.addedFrom = null; }
      else { if (t[c.field] !== c.to) return false; t[c.field] = c.from; t.certainty = c.prevCert || t.certainty; }
    }
    c.status = "undone";
    return true;
  }
  function revertUpload(up) {
    let kept = 0;
    up.changes.slice().reverse().forEach((c) => { if (c.status === "applied" && !upRevert(c)) kept++; });
    return kept;
  }

  function showUpResult(up) {
    const applied = up.changes.filter((c) => c.status === "applied");
    const open = up.changes.filter((c) => c.status === "ask").length + up.asks.filter((q) => q.status === "open").length;
    const line = (c) => "<li>" + ic("check") + "<span><b>" + esc(c.label) + "</b>: " +
      (c.field === "create" || c.field === "addDetail" ? esc(upVal(c, c.to)) : (c.from ? "<s>" + esc(upVal(c, c.from)) + "</s> → " : "") + "<b>" + esc(upVal(c, c.to)) + "</b>") +
      (c.cert === "inferred" ? " " + badge("warn", "AI suy ra") : "") + "</span></li>";
    const head = applied.length
      ? notice("good", "AI đã tự cập nhật " + applied.length + " mục từ ảnh này", "Đã áp dụng vào danh sách — bạn không cần bấm gì. Sai chỗ nào thì hoàn tác trong Báo cáo.")
      : open ? notice("action", "AI chưa sửa gì — cần bạn xác nhận", up.changes.some((c) => c.status === "ask") ? "AI đọc ảnh không chắc nên không tự áp dụng." : "Ảnh có giờ nhưng không ghi ngày, AI không đoán.")
      : up.same.length ? notice("info", "Ảnh khớp với danh sách hiện tại", "AI không cần sửa gì.")
      : notice("info", "Ảnh không có lịch nào", "AI không thấy ngày, giờ hay việc nào nên không đưa vào danh sách.");
    openModal(modalHead("Kết quả đọc ảnh · " + esc(up.name), "Thứ Tư 09/12 · " + esc(up.at)) +
      '<div class="up-result">' + (SOURCES[up.id].thumb ? '<img class="proc-img" src="' + SOURCES[up.id].thumb + '" alt="">' : "") + head + "</div>" +
      (applied.length ? '<ul class="up-list">' + applied.map(line).join("") + "</ul>" : "") +
      (open ? '<p class="small"><b>' + open + " mục cần bạn xử lý</b> — xem trong Báo cáo, khung “Cần bạn xử lý”.</p>" : "") +
      up.same.map((s) => '<p class="small muted">' + ic("check") + " " + esc(s.text) + "</p>").join("") +
      '<details class="why-d"><summary>Chữ AI đọc được từ ảnh</summary><div class="ocr">' + esc(up.text) + "</div></details>" +
      '<div class="actions"><button class="btn solid" data-action="up-goto-report">Xem trong Báo cáo ' + ic("chevron") + "</button>" +
      (applied.length ? '<button class="btn" data-action="up-remove" data-id="' + up.id + '">' + ic("undo") + "Hoàn tác cả ảnh này</button>" : "") +
      '<button class="btn ghost" data-action="close-modal">Đóng</button></div>');
  }

  actions["up-sample"] = (el) => { const s = UP.SAMPLES.find((x) => x.id === el.dataset.id); if (s) startUpload({ sample: s }); };
  actions["up-cancel"] = () => { proc = null; closeModal(); };
  actions["up-manual-go"] = () => {
    const v = ($("#up-manual") || {}).value || "";
    if (!v.trim() || !proc) return;
    finishUpload(proc, v.trim(), null, { manual: true });
  };
  actions["up-goto-report"] = () => { closeModal(); go("report"); };
  actions["up-undo"] = (el) => {
    const c = findUpChange(el.dataset.id); if (!c) return;
    if (!upRevert(c)) { toast("Giá trị này đã đổi sau đó (bạn hoặc ảnh khác sửa lại) — không hoàn tác để tránh ghi đè."); return; }
    syncA(state); render(); toast("Đã hoàn tác: " + c.label + ".");
  };
  actions["up-redo"] = (el) => {
    const c = findUpChange(el.dataset.id); if (!c) return;
    upApply(c); syncA(state); render(); toast("Đã áp dụng: " + c.label + ".");
  };
  actions["up-skip"] = (el) => { const c = findUpChange(el.dataset.id); if (!c) return; c.status = "skipped"; render(); toast("Đã bỏ qua: " + c.label + "."); };
  actions["up-remove"] = (el) => {
    const up = findUpload(el.dataset.id); if (!up) return;
    const kept = revertUpload(up);
    state.x.uploads = state.x.uploads.filter((u) => u !== up);
    Object.values(state.tasks).concat(Object.values(state.reminders)).forEach((t) => toggleSrc(t, up.id, false));
    delete SOURCES[up.id]; delete PREVIEWS[up.id];
    syncA(state); closeModal(); render();
    toast(kept ? "Đã gỡ ảnh. " + kept + " mục giữ nguyên vì đã được sửa lại sau đó." : "Đã gỡ ảnh và hoàn tác mọi thay đổi từ ảnh này.");
  };
  actions["up-edit-text"] = (el) => {
    const up = findUpload(el.dataset.id); if (!up) return;
    openModal(modalHead("Sửa chữ AI đọc được", esc(up.name)) +
      (SOURCES[up.id].thumb ? '<img class="proc-img" src="' + SOURCES[up.id].thumb + '" alt="">' : "") +
      '<label class="field">Nội dung trong ảnh<textarea id="up-text" rows="6">' + esc(up.text) + "</textarea></label>" +
      '<div class="hint">AI sẽ bỏ các thay đổi cũ từ ảnh này và đọc lại theo chữ bạn sửa.</div>' +
      '<div class="actions"><button class="btn solid" data-action="up-save-text" data-id="' + up.id + '">Đọc lại</button><button class="btn ghost" data-action="close-modal">Hủy</button></div>');
  };
  actions["up-save-text"] = (el) => {
    const up = findUpload(el.dataset.id), v = (($("#up-text") || {}).value || "").trim();
    if (!up || !v) return;
    revertUpload(up);
    up.text = v; up.manual = true;
    const pl = UP.plan(UP.extract(v, { today: TODAY }), state, { upId: up.id, sure: true });
    up.changes = pl.changes; up.same = pl.same; up.asks = pl.asks;
    up.changes.filter((c) => c.status === "applied").forEach(upApply);
    registerUpload(up); syncA(state); render(); showUpResult(up);
  };
  actions["up-ask-date"] = (el) => {
    const q = findUpAsk(el.dataset.id); if (!q) return;
    openModal(modalHead("Thêm “" + esc(q.title) + "”", "Ảnh ghi " + esc(q.time) + " nhưng không ghi ngày") +
      '<label class="field">Ngày<input type="date" id="ask-date" min="2026-12-09" max="2026-12-31" value="' + TOMORROW + '"></label>' +
      '<div class="actions"><button class="btn solid" data-action="up-ask-save" data-id="' + q.id + '">Thêm việc</button><button class="btn ghost" data-action="close-modal">Hủy</button></div>');
  };
  actions["up-ask-save"] = (el) => {
    const q = findUpAsk(el.dataset.id), d = ($("#ask-date") || {}).value;
    if (!q || !d) return;
    const up = findUpload(q.up), tid = "N" + up.id.slice(1) + "_" + q.id.split("-q").pop() + "q";
    const c = { id: q.id + "c", up: up.id, type: "create", target: tid, field: "create", from: null, cert: "source", status: "ask",
      label: "Việc mới · " + q.title + " (bạn chọn ngày)", why: "Ảnh ghi “" + q.line + "”; bạn chọn ngày " + fmtDate(d) + ".",
      to: { id: tid, title: q.title, kind: "event", date: d, time: q.time, details: [], sources: [], certainty: "source", fromUpload: up.id, userEdited: true } };
    up.changes.push(c); upApply(c);
    q.status = "added"; q.date = d;
    syncA(state); closeModal(); render(); toast("Đã thêm “" + q.title + "” vào " + fmtDate(d) + ".");
  };
  actions["up-ask-skip"] = (el) => { const q = findUpAsk(el.dataset.id); if (!q) return; q.status = "skipped"; render(); };

  /* --- Xem nguồn gốc --- */
  actions["open-source"] = (el) => {
    const s = SOURCES[el.dataset.id];
    if (!s) return;
    let body = "";
    if (s.kind === "image") {
      body = (s.thumb ? '<img class="src-img" src="' + s.thumb + '" alt="Ảnh gốc">' : '<div class="hint">Ảnh gốc không được lưu lại sau khi tải lại trang (để giữ riêng tư) — chỉ còn chữ AI đã đọc.</div>') +
        '<div class="ocr-label">Chữ AI đọc được</div>' +
        '<div class="ocr">' + esc(s.ocr).replace(/\[\[(.+?)\]\]/g, "<mark>$1</mark>") + "</div>" + (s.note ? '<div class="hint">' + esc(s.note) + "</div>" : "");
    } else if (s.kind === "message") {
      body = '<div class="msg-src"><div class="who">' + esc(s.sender) + "</div>" + esc(s.body) + "</div>";
    } else if (s.kind === "note") {
      body = '<div class="note-src"><b>' + esc(s.title) + "</b><br>" + s.lines.map((l) => l || "&nbsp;").join("<br>") + "</div>";
    } else if (s.kind === "email") {
      body = '<div class="mail-src"><div class="mh"><b>' + esc(s.subject) + "</b><br>Từ: " + esc(s.from) + "<br>" + esc(s.when) + '</div><div class="mb">' + esc(s.body) + "</div></div>";
    }
    openModal('<div class="modal-head"><div><h3>' + esc(s.title) + '</h3><span class="sub">' + esc(D.KIND_LABEL[s.kind]) + " · " + esc(s.app) + " · " + esc(s.when) + "</span></div>" +
      '<button class="icon-btn" data-action="close-modal" aria-label="Đóng">' + ic("x") + "</button></div>" + body +
      '<div class="actions"><button class="btn" data-action="close-modal">Đóng</button></div>');
  };

  /* --- Bản B: đề xuất 1 (hạn báo cáo) --- */
  function applyP1(date, withReq) {
    const t = state.tasks.T1;
    t.date = date; toggleSrc(t, "D2", true); t.approved = true;
    if (withReq && !t.details.includes(REQ)) { if (t.addedFrom == null) t.addedFrom = t.details.length; t.details.push(REQ); }
    state.x.p1 = { status: "accepted", date, withReq, edited: state.x.p1.edited };
  }
  function revertP1() {
    const t = state.tasks.T1;
    t.date = "2026-12-11"; t.details = t.details.filter((d) => d !== REQ); t.approved = false; t.addedFrom = null;
    toggleSrc(t, "D2", false);
    state.x.p1 = Object.assign({}, P1_DEFAULT);
  }
  actions["accept-p1"] = () => { const x = state.x.p1; applyP1(x.date, x.withReq); render(); toast("Đã áp dụng hạn báo cáo " + fmtDate(x.date) + ".", "undo-p1"); };
  actions["skip-p1"] = () => { state.x.p1.status = "skipped"; render(); toast("Đã bỏ qua đề xuất hạn báo cáo."); };
  actions["reopen-p1"] = () => { state.x.p1 = Object.assign({}, P1_DEFAULT); render(); };
  actions["undo-p1"] = () => { revertP1(); render(); toast("Đã hoàn tác thay đổi hạn báo cáo."); };
  actions["edit-p1"] = () => {
    const x = state.x.p1;
    openModal(modalHead("Sửa đề xuất: hạn báo cáo", "Kiểm tra rồi áp dụng") +
      '<label class="field">Hạn nộp<input type="date" id="p1-date" min="2026-12-09" max="2026-12-31" value="' + x.date + '"></label>' +
      '<label class="check"><input type="checkbox" id="p1-req"' + (x.withReq ? " checked" : "") + "> <span>Thêm yêu cầu: " + esc(REQ) + "</span></label>" +
      '<div class="hint">Nguồn: ' + esc(SOURCES.D2.short) + " (mới hơn ảnh bảng ngày 07/12).</div>" +
      '<div class="actions"><button class="btn solid" data-action="save-p1">Lưu và áp dụng</button><button class="btn ghost" data-action="close-modal">Hủy</button></div>');
  };
  actions["save-p1"] = () => {
    const d = $("#p1-date").value || "2026-12-14";
    state.x.p1.edited = true; applyP1(d, $("#p1-req").checked);
    closeModal(); render(); toast("Đã áp dụng: hạn " + fmtDate(d) + ".", "undo-p1");
  };

  /* --- Bản B: đề xuất 2 (giờ bay + báo thức + mục liên quan) --- */
  function applyP2(time, alarm, alarmTime) {
    const t = state.tasks.T2, r = state.reminders.R1;
    t.time = time; toggleSrc(t, "D4", true); t.approved = true;
    // Bỏ chọn "dời báo thức" thì giữ nguyên báo thức hiện có (không ghi đè giờ người dùng đã tự đặt).
    if (alarm) { r.time = alarmTime; r.certainty = "inferred"; }
    state.tasks.T3.needsReview = true; state.tasks.T4.needsReview = true;
    state.x.p2 = { status: "accepted", time, alarm, alarmTime, edited: state.x.p2.edited };
  }
  function revertP2() {
    const t = state.tasks.T2, r = state.reminders.R1;
    t.time = "07:00"; t.approved = false; toggleSrc(t, "D4", false);
    r.time = "04:30"; r.certainty = "source";
    state.tasks.T3.needsReview = false; state.tasks.T4.needsReview = false;
    state.x.p2 = Object.assign({}, P2_DEFAULT);
  }
  actions["accept-p2"] = () => { const x = state.x.p2; applyP2(x.time, x.alarm, x.alarmTime); render(); toast("Đã áp dụng giờ bay " + x.time + (x.alarm ? " và dời báo thức." : "."), "undo-p2"); };
  actions["skip-p2"] = () => { state.x.p2.status = "skipped"; render(); toast("Đã bỏ qua đề xuất giờ bay."); };
  actions["reopen-p2"] = () => { state.x.p2 = Object.assign({}, P2_DEFAULT); render(); };
  actions["undo-p2"] = () => { revertP2(); render(); toast("Đã hoàn tác thay đổi giờ bay."); };
  actions["toggle-alarm"] = (el) => { state.x.p2.alarm = el.checked; save(); };
  actions["edit-p2"] = () => {
    const x = state.x.p2;
    openModal(modalHead("Sửa đề xuất: giờ bay", "Kiểm tra rồi áp dụng") +
      '<label class="field">Giờ khởi hành<input type="time" id="p2-time" value="' + x.time + '"></label>' +
      '<label class="check"><input type="checkbox" id="p2-alarm2"' + (x.alarm ? " checked" : "") + "> <span>Dời báo thức dậy ra sân bay</span></label>" +
      '<label class="field">Giờ báo thức mới<input type="time" id="p2-atime" value="' + x.alarmTime + '"></label>' +
      '<div class="hint">Email ngày 08/12 ghi giờ mới 13:00; giờ báo thức do AI suy ra để giữ khoảng cách 2 tiếng 30 phút.</div>' +
      '<div class="actions"><button class="btn solid" data-action="save-p2">Lưu và áp dụng</button><button class="btn ghost" data-action="close-modal">Hủy</button></div>');
  };
  actions["save-p2"] = () => {
    const time = $("#p2-time").value || "13:00", alarm = $("#p2-alarm2").checked, at = $("#p2-atime").value || "10:30";
    state.x.p2.edited = true; applyP2(time, alarm, at);
    closeModal(); render(); toast("Đã áp dụng: bay " + time + (alarm ? " · báo thức " + at : "") + ".", "undo-p2");
  };

  /* --- Mục liên quan --- */
  actions["keep-task"] = (el) => {
    const t = state.tasks[el.dataset.id];
    t.reviewed = true; t.keptNote = "Đã xem · giữ " + t.time;
    render(); toast("Đã đánh dấu giữ nguyên " + t.time + ".", null, () => { t.reviewed = false; t.keptNote = null; });
  };

  /* --- Hạn còn thiếu (T5) --- */
  actions["due-set"] = (el) => {
    const t = state.tasks.T5;
    t.date = el.dataset.date; t.certainty = "source"; t.dueSkipped = false; t.userEdited = true;
    render(); toast("Đã đặt hạn " + fmtDate(t.date) + ".");
  };
  actions["due-skip"] = () => { const t = state.tasks.T5; t.date = null; t.dueSkipped = true; t.certainty = "unknown"; render(); toast("Đã lưu với nhãn “Chưa rõ hạn”."); };
  actions["due-reopen"] = () => { state.tasks.T5.dueSkipped = false; render(); };
  actions["due-other"] = () => {
    openModal(modalHead("Chọn hạn nộp", esc(state.tasks.T5.title)) +
      '<label class="field">Hạn nộp<input type="date" id="due-date" min="2026-12-09" max="2026-12-31" value="2026-12-11"></label>' +
      '<div class="actions"><button class="btn solid" data-action="save-due">Lưu hạn</button><button class="btn ghost" data-action="close-modal">Hủy</button></div>');
  };
  actions["save-due"] = () => {
    const d = $("#due-date").value; if (!d) return;
    const t = state.tasks.T5; t.date = d; t.certainty = "source"; t.dueSkipped = false; t.userEdited = true;
    closeModal(); render(); toast("Đã đặt hạn " + fmtDate(d) + ".");
  };

  /* --- Sửa việc --- */
  const modalHead = (title, sub) => '<div class="modal-head"><div><h3>' + title + '</h3><span class="sub">' + sub + "</span></div>" +
    '<button class="icon-btn" data-action="close-modal" aria-label="Đóng">' + ic("x") + "</button></div>";
  actions["edit-task"] = (el) => {
    const t = state.tasks[el.dataset.id];
    if (!t) return;
    const linked = Object.values(state.reminders).filter((r) => r.active && r.taskId === t.id);
    let f = modalHead("Sửa: " + esc(t.title), "Chỉ áp dụng cho việc này") +
      '<label class="field">' + (t.kind === "deadline" ? "Hạn nộp" : "Ngày") + '<input type="date" id="f-date" min="2026-12-09" max="2026-12-31" value="' + (t.date || "") + '"></label>';
    if (t.kind === "event") f += '<label class="field">Giờ<input type="time" id="f-time" value="' + (t.time || "") + '"></label>';
    f += '<label class="field">Thêm ghi chú hoặc yêu cầu (không bắt buộc)<input type="text" id="f-note" placeholder="Ví dụ: bổ sung phần biện luận…"></label>';
    f += '<div class="chips"><span class="small muted">Nguồn của việc này:</span>' + t.sources.map((id) => srcChip(id)).join("") + "</div>";
    if (t.kind === "event" && linked.length) {
      f += '<div class="small"><b>Nhắc việc gắn với việc này</b></div>';
      linked.forEach((r) => {
        const gap = t.time ? fromMin(toMin(t.time) - toMin(r.time)) : null;
        f += '<label class="check"><input type="checkbox" id="f-shift-' + r.id + '"> <span>Dời báo thức ' + r.time + " (" + esc(r.label) + ")" +
          (gap ? " theo giờ mới, giữ khoảng cách " + gap.replace(":", " giờ ") + " phút" : "") + "</span></label>";
      });
    }
    f += '<div class="actions"><button class="btn solid" data-action="save-task" data-id="' + t.id + '">Lưu</button><button class="btn ghost" data-action="close-modal">Hủy</button></div>';
    openModal(f);
  };
  actions["save-task"] = (el) => {
    const t = state.tasks[el.dataset.id];
    const date = $("#f-date").value || null, timeEl = $("#f-time");
    const time = timeEl ? (timeEl.value || t.time) : t.time;
    const note = $("#f-note").value.trim(), oldTime = t.time;
    t.date = date;
    if (timeEl && time) t.time = time;
    if (note) { if (t.addedFrom == null) t.addedFrom = t.details.length; t.details.push(note); }
    Object.values(state.reminders).filter((r) => r.active && r.taskId === t.id).forEach((r) => {
      const cb = $("#f-shift-" + r.id);
      if (cb && cb.checked && time && oldTime) { r.time = fromMin(toMin(time) - (toMin(oldTime) - toMin(r.time))); r.certainty = "source"; }
    });
    if (t.kind === "deadline") t.certainty = t.date ? "source" : "unknown";
    if (t.id === "T5" && t.date) t.dueSkipped = false;
    t.reviewed = true; t.needsReview = false; t.userEdited = true; t.keptNote = null;
    closeModal(); render(); toast("Đã lưu thay đổi.");
  };

  /* --- Sửa nhắc việc --- */
  actions["edit-reminder"] = (el) => {
    const r = state.reminders[el.dataset.id];
    if (!r) return;
    openModal(modalHead(esc(r.label), esc(fmtDate(r.date))) +
      '<label class="field">Giờ nhắc<input type="time" id="f-rtime" value="' + r.time + '"></label>' +
      '<div class="actions"><button class="btn solid" data-action="save-reminder" data-id="' + r.id + '">Lưu</button>' +
      '<button class="btn danger" data-action="delete-reminder" data-id="' + r.id + '">Xóa nhắc</button><button class="btn ghost" data-action="close-modal">Hủy</button></div>');
  };
  actions["save-reminder"] = (el) => {
    const r = state.reminders[el.dataset.id], v = $("#f-rtime").value || r.time;
    r.time = v; r.certainty = "source"; r.aiEdited = false;
    closeModal(); render(); toast("Đã đổi nhắc sang " + v + ".");
  };
  actions["delete-reminder"] = (el) => {
    const r = state.reminders[el.dataset.id];
    r.active = false; closeModal(); render(); toast("Đã xóa nhắc " + r.time + ".");
  };

  /* ================= Hộp thoại / thông báo nhanh ================= */
  function openModal(html) { $("#modal-root").innerHTML = '<div class="modal-wrap" data-action="modal-bg"><div class="modal" role="dialog" aria-modal="true">' + html + "</div></div>"; }
  function closeModal() { $("#modal-root").innerHTML = ""; }
  actions["close-modal"] = () => closeModal();
  actions["modal-bg"] = (el, e) => { if (e.target === el) closeModal(); };
  let toastTimer;
  function toast(msg, undoAction, undoFn) {
    clearTimeout(toastTimer);
    const btn = undoAction ? '<button data-action="' + undoAction + '">Hoàn tác</button>' : undoFn ? '<button data-action="toast-undo">Hoàn tác</button>' : "";
    if (undoFn) actions["toast-undo"] = () => { undoFn(); render(); clearTimeout(toastTimer); $("#toast-root").innerHTML = ""; };
    $("#toast-root").innerHTML = '<div class="toast"><span>' + esc(msg) + "</span>" + btn + "</div>";
    toastTimer = setTimeout(() => { $("#toast-root").innerHTML = ""; }, 5000);
  }

  /* ================= Sự kiện ================= */
  document.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav) { e.preventDefault(); closeModal(); go(nav.dataset.nav); return; }
    const el = e.target.closest("[data-action]");
    if (!el) return;
    // Bấm bên trong hộp thoại (ô chọn, nhãn, ô nhập) thì để trình duyệt xử lý bình thường.
    if (el.dataset.action === "modal-bg" && e.target !== el) return;
    const fn = actions[el.dataset.action];
    if (!fn) return;
    e.preventDefault();
    fn(el, e);
  });
  if (IS_A) {
    // Ảnh lịch mới: chọn tệp, kéo thả vào ô tải lên, hoặc dán ảnh chụp màn hình (Ctrl+V) ở bất kỳ đâu trong trang.
    document.addEventListener("change", (e) => {
      if (!e.target.matches("[data-upload]")) return;
      const f = e.target.files && e.target.files[0];
      e.target.value = "";
      if (f) startUpload({ file: f });
    });
    document.addEventListener("dragover", (e) => {
      const z = e.target.closest && e.target.closest("[data-drop]");
      if (!z) return;
      e.preventDefault(); z.classList.add("over");
    });
    document.addEventListener("dragleave", (e) => { const z = e.target.closest && e.target.closest("[data-drop]"); if (z) z.classList.remove("over"); });
    document.addEventListener("drop", (e) => {
      const z = e.target.closest && e.target.closest("[data-drop]");
      if (!z) return;
      e.preventDefault(); z.classList.remove("over");
      const f = [...(e.dataTransfer.files || [])].find((x) => /^image\//.test(x.type));
      if (f) startUpload({ file: f }); else toast("Chỉ nhận tệp ảnh (JPG, PNG…).");
    });
    document.addEventListener("paste", (e) => {
      if (e.target.closest && e.target.closest("input, textarea")) return;
      const item = [...((e.clipboardData && e.clipboardData.items) || [])].find((x) => /^image\//.test(x.type));
      if (!item) return;
      e.preventDefault();
      startUpload({ file: item.getAsFile() });
    });
  }
  document.addEventListener("change", (e) => {
    const el = e.target.closest("[data-change]");
    if (el && actions["toggle-" + el.dataset.change]) actions["toggle-" + el.dataset.change](el);
  });
  document.addEventListener("submit", (e) => {
    const form = e.target.closest("[data-submit]");
    if (!form) return;
    e.preventDefault();
    const inp = $("#chat-input");
    if (form.dataset.submit === "ask" && inp) { const q = inp.value; inp.value = ""; ask(q); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  shell();
  render();
})();
