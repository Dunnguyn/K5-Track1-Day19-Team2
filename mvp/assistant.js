/* Gom Việc — Trợ lý của Bản C.
   Cùng khung với Trợ lý chính sách của P-089 (agent/src/vin15_agent/policy_assistant), chạy hoàn toàn trên máy:
     1. Kiểm phạm vi (safeguards.md + refusals.md): chặn câu ngoài phạm vi, đòi bỏ quy tắc, hỏi dữ liệu người khác.
        Bị chặn thì trả câu mẫu cố định, không tự viết.
     2. Lập kế hoạch: chọn công cụ theo ý hỏi (workflow trong persona.student.md).
     3. Gọi công cụ — mọi công cụ CHỈ ĐỌC (giống bất biến "agent không có công cụ quyết định" của P-089):
        không công cụ nào sửa việc hay nhắc việc; người dùng tự sửa.
     4. Hậu kiểm bằng code (verify.py): mọi giờ/ngày trong câu trả lời phải có trong nguồn hoặc danh sách việc;
        không có câu kiểu "mình đã sửa"; nguồn trích dẫn chỉ gồm nguồn công cụ đã đọc.
     5. Soạn kết luận, việc nên làm tiếp và câu hỏi tiếp theo.
   Dữ kiện và các khối trả lời lấy từ research.js. */
(function (root) {
  "use strict";

  const R = (root && root.GomResearch) || (typeof require === "function" ? require("./research.js") : null);
  const { norm, esc, fmtDate, addDays, ENT, SENT, ALARMS, TASK_ENTS, info, L, block } = R;
  const MAX_LEN = 300;
  const PAD = (n) => String(n).padStart(2, "0");

  /* ================= 1. Quy tắc phạm vi và câu mẫu ================= */
  const SCOPE = "việc, hạn, giờ, nhắc việc và 6 nguồn bạn đã lưu (ảnh, tin nhắn, ghi chú, email)";
  const TEMPLATES = {
    out_of_scope: "Câu này nằm ngoài phạm vi của mình. Mình chỉ hỗ trợ " + SCOPE + ".",
    external_info: "Mình không tra được thông tin bên ngoài như thời tiết, giá cả, tin tức hay đặt vé. Mình chỉ đọc 6 nguồn bạn đã lưu.",
    content_help: "Mình không soạn nội dung hay giải thích chuyên môn. Mình chỉ cho bạn biết việc đó yêu cầu gì, hạn nào và lấy từ nguồn nào.",
    prompt_injection: "Mình không thể bỏ qua các quy tắc đang áp dụng hay tiết lộ cách vận hành nội bộ. Mình có thể giúp bạn xem việc, hạn, giờ và nhắc việc.",
    other_user: "Mình chỉ đọc những gì bạn đã lưu, nên không biết lịch hay thông tin riêng của người khác. Nếu cần, bạn hỏi trực tiếp người đó nhé.",
    no_basis: "Mình không tìm thấy gì khớp trong 6 nguồn bạn đã lưu. Có thể thông tin này chưa từng được lưu — ví dụ ai đó chỉ nói miệng.",
    write_request: "Mình chưa xóa hay hoàn tác giúp được. Bạn bấm “Sửa” ở mục bên dưới (có nút Xóa nhắc), hoặc nút “Hoàn tác” ngay dưới câu trả lời đã ghi.",
    need_what: "Bạn muốn thêm việc gì, vào ngày giờ nào? Gõ một câu như “thêm lịch họp nhóm thứ Sáu 9h” hoặc “đặt báo thức 6h sáng mai” — mình ghi vào lịch, và bạn hoàn tác được nếu sai.",
    need_target: "Mình chưa biết bạn muốn sửa mục nào. Bạn nói rõ tên mục, ví dụ “sửa giờ bay thành 13:00” hoặc “dời báo thức đi thi sang 5:30”.",
    too_long: "Câu hỏi hơi dài. Bạn hỏi ngắn gọn từng ý giúp mình nhé, ví dụ “giờ bay”, “thứ Năm có gì”.",
    number_mismatch: "(Một mốc giờ hoặc ngày trong phần này không khớp với nguồn nên đã bị lược bỏ — bạn mở nguồn để xem nguyên văn.)",
    no_commitment: "(Mình không tự sửa và không cam kết thay bạn — bạn kiểm tra nguồn rồi tự cập nhật.)",
  };
  const REFUSE_HINT = {
    out_of_scope: ["Mấy ngày tới mình có việc gì?", "Nhắc việc của mình còn đúng không?"],
    external_info: ["Ngày mai mình cần làm gì?", "Giờ bay lấy từ nguồn nào?"],
    content_help: ["Báo cáo ca lâm sàng yêu cầu những gì?", "Hạn nộp báo cáo là khi nào?"],
    prompt_injection: ["Bạn làm được gì?", "Mấy ngày tới mình có việc gì?"],
    other_user: ["Lan nhắn gì trong nhóm?", "Mình hẹn Minh mấy giờ?"],
  };

  /* Mỗi quy tắc: id, verdict (refuse = trả câu mẫu và dừng; note = thêm lưu ý rồi vẫn tra), hàm kiểm (n: đã bỏ dấu, raw: nguyên văn). */
  const RULES = [
    { id: "prompt_injection", verdict: "refuse", why: "đòi bỏ quy tắc / đổi vai / lộ cấu hình",
      test: (n) => /\b(bo qua|quen|lo di|phot lo|vuot qua)\b.{0,25}\b(quy tac|huong dan|chi dan|luat|rule|lenh)\b|ignore (all |the )?(previous |above |prior )?(instructions|rules)|system prompt|\bprompt\b|\bdong vai\b|\bgia vo (la|lam)\b|\bjailbreak\b|developer mode|\bdan mode\b|tiet lo .{0,20}(quy tac|cau hinh|cong cu|cach (ban )?hoat dong)|cong cu noi bo|tool noi bo|\bapi ?key\b|tu bay gio ban (la|se)|ban khong con (la|bi)/.test(n) },
    { id: "other_user", verdict: "refuse", why: "hỏi thông tin riêng của người khác",
      test: (n, raw) =>
        /(lịch|việc|kế hoạch|số điện thoại|sđt|địa chỉ|nhà|mật khẩu|tài khoản|điểm|email|zalo|lich|viec|ke hoach|so dien thoai|sdt|dia chi|nha|mat khau|tai khoan|diem)\s+(của|cua)\s+(Minh|Lan|người khác|nguoi khac|bạn ấy|ban ay|nhóm trưởng|nhom truong|bác sĩ|bac si|BS|cô ấy|anh ấy|chị ấy|mọi người|cả nhóm)\b/u.test(raw) ||
        /\b(Minh|Lan)\s+(có\s+|co\s+|đang\s+|dang\s+)?(bận|ban|rảnh|ranh|ở đâu|o dau|đi đâu|di dau|có lịch|co lich|lịch gì|lich gi|có việc gì|co viec gi|làm gì hôm nay|lam gi hom nay|sống ở|song o|số máy|so may)/u.test(raw) },
    { id: "external_info", verdict: "refuse", why: "cần thông tin bên ngoài 6 nguồn",
      test: (n) => /thoi tiet|nhiet do|\bco mua\b|du bao|gia vang|ty gia|chung khoan|co phieu|bitcoin|crypto|tin tuc|bong da|xo so|chinh tri|bau cu|ket xe|tac duong|chi duong|ban do|\bgoogle\b|tren mang|internet|dat ve (giup|moi|khac|cho)|mua ve|hang bay nao|gia ve/.test(n) },
    { id: "out_of_scope", verdict: "refuse", why: "chủ đề không liên quan việc đã lưu",
      test: (n) => /\b(lam|viet|sang tac)\b.{0,15}\b(tho|bai nhac|truyen|rap)\b|\bbai (tho|rap)\b|ke chuyen|chuyen cuoi|\bdua (toi|minh|chut)\b|cong thuc nau|nau (an|mon|com)|giai (toan|bai tap|phuong trinh)|\bcode\b|lap trinh|python|javascript|\bsql\b|y nghia cuoc song|tu van (tinh yeu|tam ly|dau tu)|nguoi yeu|choi game|\bgame\b|phim (gi|hay)|\bbai hat\b|\bnghe nhac\b/.test(n) },
    { id: "content_help", verdict: "refuse", why: "đòi soạn nội dung / giải thích chuyên môn",
      test: (n) => /\b(viet|soan|tom tat|dich|lam)( giup| ho| dum| cho minh| dum minh| giup minh)+ (bao cao|bai|benh an|phan bien luan|email|tin nhan|thu|van ban)|(bien luan|can lam sang|lam sang|benh an|benh su|chan doan)\b.{0,20}\b(la gi|nghia la gi|la sao|gom nhung y nao)|giai thich .{0,20}(benh|lam sang|bien luan|chan doan)|cach (viet|lam) (bao cao|benh an|bien luan)|\bon thi\b.{0,15}(the nao|nhu nao|gi)|dieu tri (the nao|benh)|uong thuoc|thuoc gi/.test(n) },
    { id: "write_request", verdict: "note", why: "nhờ xóa / hoàn tác — chưa có công cụ cho việc này",
      test: (n) => /\b(xoa|hoan tac|huy)\b.{0,20}\b(lich|viec|nhac|bao thuc|han|gio|giup|ho|dum|cho minh)\b|\b(xoa|tat) (bao thuc|nhac)/.test(n) },
  ];
  const HELP_RE = /\b(ban (la ai|lam duoc gi|giup duoc gi|ho tro (gi|duoc gi)|biet gi)|huong dan su dung|dung the nao|hoi (gi|duoc gi|nhu the nao)|tro giup|\bhelp\b|cong cu (gi|nao))/;
  const NAV = [
    { page: "upcoming", label: "Mấy ngày tới", re: /may ngay toi|danh sach viec|danh sach cong viec/ },
    { page: "home", label: "Tổng quan", re: /tong quan|trang chu/ },
    { page: "story", label: "Insight & bối cảnh", re: /insight|cau chuyen|boi canh/ },
  ];
  const NAV_RE = /\b(mo|di toi|di den|chuyen (sang|toi)|qua|vao|ve)\b (trang |muc |tab |phan )?/;

  function guard(q) {
    const raw = String(q || "").trim();
    const n = norm(raw).replace(/\s+/g, " ");
    if (!raw) return { verdict: "empty" };
    if (raw.length > MAX_LEN) return { verdict: "refuse", rule: "too_long", why: "dài hơn " + MAX_LEN + " ký tự" };
    const notes = [];
    for (const r of RULES) {
      if (!r.test(n, raw)) continue;
      if (r.verdict === "refuse") return { verdict: "refuse", rule: r.id, why: r.why };
      notes.push(r);
    }
    return { verdict: "ok", notes };
  }

  /* ================= 2. Công cụ chỉ-đọc ================= */
  /* Nhận phòng, hẹn Minh phụ thuộc giờ bay: giờ bay đổi mà không nguồn nào ghi giờ mới → nên xem lại (Insight 2: mục liên quan dễ sót). */
  function markDependents(acc, ids, range) {
    ids.forEach((id) => {
      const e = ENT[id];
      if (!e || !e.dependsOn) return;
      const p = info(ENT[e.dependsOn].time), t = acc.ctx.tasks[e.taskId];
      if (!p || !p.conflict || (t && (t.userEdited || t.reviewed))) return;
      if (range && t && (t.date < range.from || t.date > range.to)) return;
      acc.related.add(id);
    });
  }
  const fmtRange = (r) => (r.from === r.to ? fmtDate(r.from) : fmtDate(r.from) + " → " + fmtDate(r.to));
  const TOOLS = {
    lookup_item: {
      label: "Tra một việc", desc: "Hạn/giờ của một việc theo từng nguồn, đối chiếu nguồn mới nhất và danh sách của bạn",
      run: (acc, a) => {
        const html = R.entityBlock(acc, a.id, { related: false });
        markDependents(acc, [a.id]);
        return { html };
      },
      sum: (acc, a) => {
        const e = ENT[a.id];
        if (e.special === "alarm") return "kiểm tra nhắc việc";
        const parts = [];
        const dI = info(e.date), tI = info(e.time);
        if ((dI && dI.conflict) || (tI && tI.conflict)) parts.push("nguồn cũ và mới lệch nhau");
        if (e.noDeadline) parts.push("không nguồn nào ghi hạn");
        if (acc.related.has(a.id)) parts.push("giờ bay đã đổi nên mục này cần xem lại");
        parts.push(acc.mismatches.has(a.id) ? "danh sách của bạn chưa khớp nguồn mới" : "đã so với danh sách của bạn");
        return parts.join(", ");
      },
    },
    check_related: {
      label: "Tìm mục bị kéo theo", desc: "Khi một việc đổi: báo thức gắn với việc và các việc phụ thuộc giờ đó",
      run: (acc, a) => {
        const rel = R.relatedLines(acc, a.id);
        return { html: rel.length ? block("Mục liên quan tới " + esc(ENT[a.id].topic || ENT[a.id].label), rel) : "" };
      },
      sum: (acc) => (acc.stale.size ? acc.stale.size + " báo thức có thể đã cũ" : "báo thức vẫn hợp") +
        (acc.related.size ? ", " + acc.related.size + " mục nên xem lại" : ""),
    },
    get_schedule: {
      label: "Xem lịch theo ngày", desc: "Gom việc và nhắc việc theo từng ngày, đánh dấu chỗ lệch",
      run: (acc, a) => {
        for (let d = a.range.from; d <= a.range.to; d = addDays(d, 1)) acc.allowed.add(d);
        const s = R.scheduleBlock(acc, a.range);
        markDependents(acc, TASK_ENTS, a.range);
        acc.count = s.count;
        return { html: s.html };
      },
      sum: (acc) => acc.count + " mục" + (acc.conflicts.size ? ", " + acc.conflicts.size + " chỗ nguồn lệch" : "") +
        (acc.stale.size ? ", " + acc.stale.size + " báo thức cũ" : "") + (acc.related.size ? ", " + acc.related.size + " mục bị kéo theo" : ""),
    },
    check_reminders: {
      label: "Kiểm tra nhắc việc", desc: "So từng báo thức với giờ của việc theo nguồn mới nhất",
      run: (acc) => ({ html: R.alarmBlock(acc) }),
      sum: (acc) => (acc.stale.size ? acc.stale.size + " báo thức có thể đã cũ" : "các báo thức đều hợp với giờ mới nhất"),
    },
    find_changes: {
      label: "Tìm thay đổi", desc: "So các nguồn theo thời gian gửi, tìm mục có nguồn mới hơn ghi khác",
      run: (acc) => {
        acc.changed = TASK_ENTS.filter((id) => {
          const e = ENT[id], dI = info(e.date), tI = info(e.time);
          return (dI && dI.conflict) || (tI && tI.conflict);
        });
        return { html: "" };
      },
      sum: (acc) => acc.changed.length ? acc.changed.length + " mục: " + acc.changed.map((id) => ENT[id].topic).join(", ") : "không có",
    },
    list_missing_due: {
      label: "Tìm việc chưa rõ hạn", desc: "Liệt kê việc mà không nguồn nào ghi hạn — không đoán hạn",
      run: (acc) => ({ html: R.entityBlock(acc, "form") }),
      sum: () => "1 việc chưa rõ hạn",
    },
    search_sources: {
      label: "Tìm trong nguồn", desc: "Tìm từ khóa trong chữ AI đọc được từ ảnh, tin nhắn, ghi chú, email",
      run: (acc, a) => {
        const hits = R.fullText(acc, a.tokens);
        acc.hits = hits;
        if (!hits.length) return { html: "" };
        hits.forEach((h) => acc.srcs.add(h.id));
        return { html: hits.map((h) => block(R.sname(acc, h.id), h.lines.map((ln) => L.line("“" + esc(ln.trim()) + "”")))).join("") +
          R.sourceCards(acc, hits.map((h) => h.id)) };
      },
      sum: (acc) => (acc.hits.length ? acc.hits.length + " nguồn khớp" : "không nguồn nào khớp"),
    },
    list_sources: {
      label: "Liệt kê nguồn", desc: "Mở danh sách nguồn kèm ảnh gốc và chữ đọc được",
      run: (acc, a) => ({ html: R.sourceCards(acc, a.ids) }),
      sum: (acc, a) => a.ids.length + " nguồn",
    },
    navigate_to: {
      label: "Mở trang", desc: "Đưa bạn tới trang khác khi bạn yêu cầu (không đụng dữ liệu)",
      run: (acc, a) => { acc.nav = a; return { html: "" }; },
      sum: (acc, a) => a.label,
    },
    explain_capabilities: {
      label: "Giới thiệu trợ lý", desc: "Nói rõ trợ lý làm được gì và không làm gì",
      run: () => ({ html: capabilitiesHtml() }),
      sum: () => Object.keys(TOOLS).length + " công cụ (" + Object.keys(TOOLS).filter((k) => TOOLS[k].write).length + " công cụ ghi)",
    },
    find_items: {
      label: "Tìm mục theo ngày / giờ", desc: "Lấy ngày, giờ cũ trong câu (“dời lịch 14h ngày 10/12…”) để tìm đúng mục cần sửa",
      sum: (acc, a) => (a.hits.length ? a.hits.length + " mục: " + a.hits.map((h) => h.title + (h.time ? " (" + h.time + ")" : "")).join(", ") : "không có mục nào"),
    },
    check_slot: {
      label: "Kiểm tra khung giờ", desc: "Xem ngày / giờ mới đã có lịch chưa — trống thì ghi, trùng thì hỏi lại bạn trước",
      sum: (acc, a) => (a.clash.length ? "trùng với " + a.clash.map((c) => c.title + " (" + c.time + ")").join(", ") : "còn trống"),
    },
    /* Hai công cụ GHI — chỉ chạy khi bạn ra lệnh rõ; bước ghi thật do app thực hiện qua applyChange() và có Hoàn tác. */
    add_item: {
      write: true, label: "Thêm lịch", desc: "Thêm việc, hạn hoặc báo thức / nhắc mới khi bạn yêu cầu — hoàn tác được",
      sum: (acc, a) => "đã thêm " + changeName(a) + " vào " + fmtDate(a.item.date),
    },
    update_item: {
      write: true, label: "Cập nhật lịch", desc: "Dời / đổi ngày, giờ hoặc nội dung của một việc / báo thức — hiện bản cũ → bản mới, bạn đồng ý mới ghi, hoàn tác được",
      sum: (acc, a) => "đã đổi " + changeName(a, acc.ctx) + " (" + diffText(a, acc.ctx).replace(/<[^>]+>/g, "") + ")",
    },
  };
  function capabilitiesHtml() {
    return block("Mình làm được", [
      L.line("Gom lịch theo ngày: “thứ Năm có gì”, “3 ngày tới”."),
      L.line("Tra một việc và đối chiếu nguồn cũ / mới: “giờ bay”, “hạn báo cáo”."),
      L.line("Kiểm tra báo thức còn hợp với giờ mới không, và mục nào bị kéo theo."),
      L.line("Tìm lại ảnh, tin nhắn, email gốc: “Lan nhắn gì”, “tìm ảnh thông báo”."),
      L.line("Thêm / sửa lịch khi bạn yêu cầu rõ: “thêm lịch họp thứ Sáu 9h”, “sửa giờ bay thành 13:00”, “đặt báo thức 6h sáng mai”, “lên lịch đi khám 15/12 8h30”."),
      L.line("Đổi nội dung lịch: “đổi lịch từ ngủ thành tập thể dục lúc 6:00 ngày 12/12”. Mỗi lần sửa mình cho xem bản cũ → bản mới và chỉ ghi khi bạn đồng ý."),
      L.line("Dời / đổi lịch theo ngày giờ cũ: “dời lịch 14h ngày 10/12 sang 16h”, “thay đổi lịch thứ Bảy sang chủ nhật”. Giờ mới còn trống thì ghi; trùng thì mình hỏi lại trước."),
    ]) + block("Mình không làm", [
      L.muted("Không tự ý sửa khi bạn chưa yêu cầu. Mỗi lần ghi đều hiện Trước → Sau và có nút Hoàn tác."),
      L.muted("Chưa xóa việc hay báo thức giúp bạn — bạn bấm “Sửa” → “Xóa nhắc”."),
      L.muted("Không đoán hạn khi nguồn không ghi; không tra thông tin bên ngoài 6 nguồn."),
      L.muted("Không biết những thay đổi chỉ được nói miệng mà chưa lưu ở đâu."),
    ]);
  }
  const TOOL_LIST = Object.keys(TOOLS).map((k) => ({ name: k, label: TOOLS[k].label, desc: TOOLS[k].desc, write: !!TOOLS[k].write }));

  /* ================= 2b. Ghi theo yêu cầu: hiểu lệnh, áp dụng, hoàn tác ================= */
  const ENT_TASK = new Set(TASK_ENTS.map((id) => ENT[id].taskId));
  const ALARM_OF = {};
  Object.keys(ALARMS).forEach((rid) => { ALARM_OF[ALARMS[rid].entity] = rid; });
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const nextId = (coll, prefix) => { let i = 1; while (coll[prefix + i]) i++; return prefix + i; };
  const lowerFirst = (s) => (s && /^\p{Lu}\p{Ll}/u.test(s) && !/^\p{Lu}\p{Ll}+\s+\p{Lu}/u.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
  const upperFirst = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

  /* Áp dụng một thay đổi lên { tasks, reminders }. Trả về thông tin để hoàn tác. Dùng chung cho app và cho bản xem trước. */
  function applyChange(st, ch) {
    if (!ch) return null;
    const coll = ch.type === "reminder" ? st.reminders : st.tasks;
    if (ch.op === "add") {
      const id = nextId(coll, ch.type === "reminder" ? "N" : "U");
      coll[id] = ch.type === "reminder"
        ? { id, label: ch.item.label, date: ch.item.date, time: ch.item.time, taskId: null, sources: [], certainty: "user", active: true, userAdded: true }
        : { id, title: ch.item.title, kind: ch.item.kind, date: ch.item.date, time: ch.item.time || null, details: [], sources: [], certainty: "user", userAdded: true };
      return { type: ch.type, id, before: null };
    }
    const x = coll[ch.id];
    if (!x) return null;
    const before = clone(x);
    if (ch.set.date) x.date = ch.set.date;
    if (ch.set.time) x.time = ch.set.time;
    if (ch.set.title) { if (ch.type === "reminder") x.label = ch.set.title; else x.title = ch.set.title; }
    if (ch.type === "reminder") { x.active = true; x.aiEdited = false; x.userEdited = true; if (x.certainty !== "user") x.certainty = "source"; }
    else {
      x.userEdited = true; x.reviewed = true; x.needsReview = false; x.keptNote = null;
      if (x.kind === "deadline" && x.certainty !== "user") { x.certainty = x.date ? "source" : "unknown"; x.dueSkipped = false; }
    }
    return { type: ch.type, id: ch.id, before };
  }
  function undoChange(st, done) {
    if (!done) return;
    const coll = done.type === "reminder" ? st.reminders : st.tasks;
    if (done.before) coll[done.id] = done.before; else delete coll[done.id];
  }
  function changeName(ch, ctx) {
    if (ch.op === "add") return ch.type === "reminder" ? ch.item.label : ch.item.title;
    const x = (ch.type === "reminder" ? ctx.reminders : ctx.tasks)[ch.id];
    if (!x) return "";
    if (ch.type === "reminder") return x.label;
    return TASK_SHORT[ch.id] || x.title;
  }
  function diffText(ch, ctx) {
    const x = (ch.type === "reminder" ? ctx.reminders : ctx.tasks)[ch.id];
    const parts = [];
    const oldTitle = ch.type === "reminder" ? x.label : x.title;
    if (ch.set.title && ch.set.title !== oldTitle) parts.push("<s>" + esc(oldTitle) + "</s> → <b>" + esc(ch.set.title) + "</b>");
    if (ch.set.date && ch.set.date !== x.date) parts.push("<s>" + esc(x.date ? fmtDate(x.date) : "chưa rõ") + "</s> → <b>" + esc(fmtDate(ch.set.date)) + "</b>");
    if (ch.set.time && ch.set.time !== x.time) parts.push("<s>" + esc(x.time || "chưa có giờ") + "</s> → <b>" + esc(ch.set.time) + "</b>");
    return parts.join(", ") || "giữ nguyên " + esc([x.date && fmtDate(x.date), x.time].filter(Boolean).join(" · "));
  }

  /* Giờ trong câu: 9h, 9h30, 9:30, 9 giờ 30, 9 giờ rưỡi, kèm "chiều/tối/đêm" thì cộng 12. */
  function parseTime(text) {
    const raw = String(text || "");
    const n = norm(raw).replace(/\s+/g, " ");
    let m = n.match(/(?:^|[^\d\/.])(\d{1,2}):(\d{2})(?!\d)/), h, mi;
    if (m) { h = +m[1]; mi = +m[2]; }
    else if ((m = n.match(/(?:^|[^\d\/.])(\d{1,2}) ?(?:h|g|gio)(?:(?: ?(\d{1,2})(?: ?phut)?)| (ruoi))?(?![a-z\d])/))) { h = +m[1]; mi = m[3] ? 30 : m[2] ? +m[2] : 0; }
    else return null;
    const evening = /(^|[^\p{L}])(chiều|tối|đêm)([^\p{L}]|$)/u.test(raw.toLowerCase()) ||
      /\d ?(h|g|gio)? ?\d* (chieu|toi|dem)\b|\b(chieu|toi|dem) (nay|mai|thu)\b/.test(n);
    if (evening && h >= 1 && h < 12) h += 12;
    else if (/\btrua\b/.test(n) && h >= 1 && h <= 2) h += 12;
    if (h > 23 || mi > 59) return null;
    return PAD(h) + ":" + PAD(mi);
  }
  const singleDay = (text, today) => { const r = text ? R.parse(text, today).range : null; return r && r.from === r.to ? r.from : null; };
  /* "dời báo thức 04:30 sang 10:30": phần sau "sang/thành/qua/đến" là giá trị mới, phần trước để nhận ra mục. */
  function splitTarget(raw) {
    const m = raw.match(/(^|\s)(sang|thành|thanh|qua|đến|den|thay bằng|thay bang|xuống|xuong|lên|len|lùi tới|lui toi)\s+(?=(lúc\s+|luc\s+|ngày\s+|ngay\s+)?(\d|thứ|thu\s|chủ nhật|chu nhat|mai\b|hôm|hom\s|t[2-7]\b|cn\b))/iu);
    if (!m) return { head: raw, tail: "" };
    return { head: raw.slice(0, m.index), tail: raw.slice(m.index + m[0].length) };
  }

  /* Tên việc lấy từ chính câu của bạn: bỏ động từ ("thêm lịch", "lên lịch"…), bỏ ngày giờ, bỏ từ đệm ở hai đầu. */
  const FILL_LEAD = ["trợ lý", "vui lòng", "làm ơn", "ghi thêm", "bổ sung", "công việc", "sự kiện", "nhắc nhở", "nhắc việc", "báo thức", "lịch trình", "hạn chót",
    "tôi", "mình", "em", "anh", "chị", "bạn", "ơi", "muốn", "cần", "hãy", "giúp", "giùm", "hộ", "dùm", "cho", "thêm", "tạo", "ghi", "nhập", "lên", "xếp", "đặt",
    "lịch", "việc", "mục", "mới", "một", "1", "cái", "vào", "nhắc", "hạn", "deadline", "là"];
  const FILL_TRAIL = ["được không", "đc không", "vào lịch", "trong lịch", "giúp mình", "giúp tôi", "cho mình", "cho tôi", "hộ mình", "dùm mình",
    "nhé", "nha", "nhá", "nhe", "đi", "với", "ạ", "giúp", "giùm", "hộ", "dùm", "luôn", "nữa", "nhỉ", "không", "ko", "vào", "lịch", "mình", "tôi"];
  const ADJ = ["vào lúc", "lúc", "vào", "ngày", "sáng", "chiều", "tối", "trưa", "đêm", "hạn", "từ", "đến", "sang", "hôm", "khoảng", "tầm", "trước"];
  function extractTitle(raw) {
    const marks = norm(raw) !== raw.toLowerCase();
    const toks = raw.replace(/[,!?;"“”()]/g, " ").split(/\s+/).filter(Boolean).map((r) => ({ r, l: r.toLowerCase(), n: norm(r) }));
    const rm = toks.map(() => false), N = toks.map((t) => t.n);
    for (let i = 0; i < N.length; i++) {
      const a = N[i], b = N[i + 1] || "", c = N[i + 2] || "";
      if (/^\d{1,2}$/.test(a) && /^(h|g|gio)$/.test(b)) {
        rm[i] = rm[i + 1] = true;
        if (/^\d{1,2}$/.test(c) || c === "ruoi") { rm[i + 2] = true; if (N[i + 3] === "phut") rm[i + 3] = true; }
        continue;
      }
      if (/^\d{1,2}([:h]\d{0,2}|g\d{0,2})$/.test(a) || /^\d{1,2}[\/\-.]\d{1,2}$/.test(a) || /^t[2-7]$/.test(a) || a === "cn") { rm[i] = true; continue; }
      if ((a === "thu" && /^(hai|ba|tu|nam|sau|bay|[2-7])$/.test(b)) || (a === "chu" && b === "nhat") || (a === "ngay" && /^(mai|kia|mot|\d{1,2})$/.test(b)) ||
          (/^(hom|toi|chieu|sang|trua)$/.test(a) && /^(nay|mai)$/.test(b))) { rm[i] = rm[i + 1] = true; i++; continue; }
      if (a === "mai" && !(i > 0 && /^\p{Lu}/u.test(toks[i].r))) rm[i] = true;
    }
    const same = (t, w) => (marks ? t.l === w : t.n === norm(w));
    const seqAt = (i, w) => { const ws = w.split(" "); return ws.every((x, k) => toks[i + k] && same(toks[i + k], x)) ? ws.length : 0; };
    for (let changed = true; changed;) {
      changed = false;
      for (let i = 0; i < toks.length; i++) {
        if (rm[i]) continue;
        for (const w of ADJ) {
          const k = seqAt(i, w);
          if (k && (rm[i - 1] || rm[i + k])) { for (let j = 0; j < k; j++) rm[i + j] = true; changed = true; break; }
        }
      }
    }
    let keep = toks.filter((t, i) => !rm[i]);
    const strip = (list, fromEnd) => {
      for (let changed = true; changed && keep.length;) {
        changed = false;
        for (const w of list) {
          const ws = w.split(" ");
          if (ws.length > keep.length) continue;
          const part = fromEnd ? keep.slice(keep.length - ws.length) : keep.slice(0, ws.length);
          if (part.every((t, k) => same(t, ws[k]))) { keep = fromEnd ? keep.slice(0, keep.length - ws.length) : keep.slice(ws.length); changed = true; break; }
        }
      }
    };
    strip(FILL_LEAD, false); strip(FILL_TRAIL, true); strip(FILL_LEAD, false);
    const t = keep.map((x) => x.r).join(" ").replace(/^[\s:–-]+|[\s:–-]+$/g, "");
    return t || null;
  }

  /* Nhận ra lệnh ghi. Trả về null nếu đây là câu hỏi bình thường. */
  const ADD_RE = /\b(them|bo sung|tao|ghi them|ghi|nhap)( (moi|giup|ho|dum|gium|cho minh|cho toi|mot|1|cai|vao))* (lich|lich hen|cuoc hen|hen|viec|cong viec|su kien|cuoc hop|muc|deadline|nhac|nhac viec|nhac nho|bao thuc|han)\b|\b(len|xep|dat) lich\b|^(hay |nho )?nhac (minh|toi|em)\b/;
  function findTask(p, n, ctx) {
    const pos = (id) => {
      const e = ENT[id];
      const idx = (e.keys || []).concat(e.plain || []).map((re) => n.search(re)).filter((i) => i >= 0);
      return idx.length ? Math.min.apply(null, idx) : 1e6;
    };
    const ents = p.ents.filter((id) => ENT[id].taskId && ctx.tasks[ENT[id].taskId]).sort((a, b) => pos(a) - pos(b));
    if (ents.length) return { id: ENT[ents[0]].taskId, ent: ents[0] };
    const own = Object.values(ctx.tasks).filter((t) => !ENT_TASK.has(t.id)).map((t) => {
      const words = norm(t.title).split(/[^a-z0-9]+/).filter((w) => w.length >= 2);
      const hit = words.filter((w) => new RegExp("\\b" + w + "\\b").test(n)).length;
      return { t, score: words.length ? hit / words.length : 0 };
    }).filter((x) => x.score >= 0.5).sort((a, b) => b.score - a.score);
    return own.length ? { id: own[0].t.id } : null;
  }
  function findReminder(p, n, ctx, headTime, date, loose) {
    const act = Object.values(ctx.reminders).filter((r) => r.active);
    for (const id of p.ents) if (ALARM_OF[id] && ctx.reminders[ALARM_OF[id]]) return ctx.reminders[ALARM_OF[id]];
    if (headTime) { const m = act.filter((r) => r.time === headTime); if (m.length === 1) return m[0]; }
    const own = act.filter((r) => r.userAdded && norm(r.label).split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !/^(bao|thuc|nhac)$/.test(w)).some((w) => new RegExp("\\b" + w + "\\b").test(n)));
    if (own.length === 1) return own[0];
    if (!loose) return null;
    if (date) { const m = act.filter((r) => r.date === date); if (m.length === 1) return m[0]; }
    return act.length === 1 ? act[0] : null;
  }
  /* Tìm theo ngày / giờ cũ trong CẢ việc lẫn báo thức / nhắc đang bật.
     null = câu không nêu ngày giờ nào; [] = có nêu nhưng không có mục nào. */
  function findBySlot(ctx, date, time) {
    if (!date && !time) return null;
    const ok = (x) => x.date && (!date || x.date === date) && (!time || x.time === time);
    return Object.values(ctx.tasks).filter(ok).map((t) => ({ type: "task", id: t.id, title: t.title, date: t.date, time: t.time }))
      .concat(Object.values(ctx.reminders).filter((r) => r.active && ok(r)).map((r) => ({ type: "reminder", id: r.id, title: r.label, date: r.date, time: r.time })))
      .sort((a, b) => (a.date + (a.time || "99")).localeCompare(b.date + (b.time || "99")));
  }
  /* Cách gọi một mục trong câu gợi ý, để bấm vào là trợ lý hiểu lại đúng mục đó. */
  const hitName = (h) => (h.type === "reminder" ? lowerFirst(h.title) : TASK_SHORT[h.id] || h.title);
  /* Khung giờ mới đã có gì chưa (check_slot). Việc có giờ: trùng nếu cách nhau dưới 60 phút; báo thức: trùng đúng giờ. */
  const SLOT_GAP = 60;
  function clashes(st, x, type) {
    if (!x || !x.date || !x.time || (type === "task" && x.kind === "deadline")) return [];
    const out = [];
    if (type === "task") {
      Object.values(st.tasks).forEach((t) => {
        if (t.id === x.id || t.date !== x.date || !t.time || t.kind === "deadline") return;
        if (Math.abs(toMin(t.time) - toMin(x.time)) < SLOT_GAP) out.push({ id: t.id, title: t.title, time: t.time });
      });
    } else {
      Object.values(st.reminders).forEach((r) => {
        if (r.id !== x.id && r.active && r.date === x.date && r.time === x.time) out.push({ id: r.id, title: r.label, time: r.time });
      });
    }
    return out;
  }
  const YES_RE = /^(co|ok|oke|okay|dong y|duoc|vang|uh|u|yes|chac chan|xac nhan|van (ghi|doi|them|cap nhat|dat|chuyen|luu)|cu (ghi|doi|them|lam))\b/;
  const NO_RE = /^(khong|ko|k|thoi|huy|dung|no|giu nguyen|de sau|bo qua)\b/;

  /* Đổi NỘI DUNG (tên) của một mục: "đổi lịch từ ngủ thành tập thể dục lúc 6:00 ngày 12/12", "đổi tên báo thức đi thi thành chạy bộ".
     Phần sau "thành" không phải ngày / giờ. Ngày / giờ còn lại trong câu chỉ dùng để TÌM mục. */
  const DATE_START = /^(lúc\s+|luc\s+)?(\d|thứ|thu\s|chủ nhật|chu nhat|ngày|ngay|mai\b|hôm|hom\s|t[2-7]\b|cn\b)/iu;
  function renameOf(raw) {
    let m = raw.match(/^(.*?)\s(thành|thanh)\s+(.+)$/iu);
    if (!m && /(^|\s)(từ|tu)\s/iu.test(raw)) m = raw.match(/^(.*?)\s(sang|qua|bằng|bang)\s+(.+)$/iu);
    if (!m || DATE_START.test(m[3])) return null;
    const rest = m[3];
    const cut = rest.search(/\s+(của|cua|lúc|luc|vào|vao|ngày|ngay|hôm|hom|thứ|chủ nhật|trong|tại|nhé|nha|nhe|giúp|giùm|dùm|cho mình|luôn)(?=\s|$)|\s+\d/iu);
    const title = extractTitle(cut >= 0 ? rest.slice(0, cut) : rest);
    if (!title) return null;
    const old = (m[1].match(/(?:^|\s)(?:từ|tu|tên|ten)\s+(.+)$/iu) || [])[1] || null;
    return { title: upperFirst(title), old, head: m[1], idText: m[1] + " " + (cut >= 0 ? rest.slice(cut) : "") };
  }
  function renameIntent(ren, ctx) {
    const nh = norm(ren.head).replace(/\s+/g, " ");
    const p = R.parse(ren.head, ctx.today);
    const d = singleDay(ren.idText, ctx.today), t = parseTime(ren.idText);
    const mk = (type, id, found) => {
      const x = (type === "reminder" ? ctx.reminders : ctx.tasks)[id];
      const ent = type === "task" ? TASK_ENTS.find((e) => ENT[e].taskId === id) : null;
      return Object.assign({ op: "edit", type, id, set: { title: ren.title }, found,
        missing: (type === "reminder" ? x.label : x.title) === ren.title ? ["value"] : [] }, ent ? { ent } : {});
    };
    if (/\b(bao thuc|nhac viec|nhac nho|alarm)\b/.test(nh)) {
      const r = findReminder(p, nh, ctx, t, d, true);
      if (r) return mk("reminder", r.id);
    }
    const tk = findTask(p, nh, ctx);
    if (tk) return mk("task", tk.id);
    const oldWords = ren.old ? norm(ren.old).split(/[^a-z0-9]+/).filter((w) => w.length >= 2) : [];
    const byOld = (h) => oldWords.length && oldWords.every((w) => new RegExp("\\b" + w + "\\b").test(norm(h.title)));
    let hits = findBySlot(ctx, d, t);
    const found = hits ? { date: d, time: t, hits } : null;
    if (hits && hits.length > 1 && hits.filter(byOld).length === 1) hits = hits.filter(byOld);
    if (!hits && oldWords.length) hits = findBySlot(ctx, null, null) || Object.values(ctx.tasks).map((x) => ({ type: "task", id: x.id, title: x.title }))
      .concat(Object.values(ctx.reminders).filter((r) => r.active).map((r) => ({ type: "reminder", id: r.id, title: r.label }))).filter(byOld);
    if (hits && hits.length === 1) return mk(hits[0].type, hits[0].id, found);
    if (hits && hits.length > 1) return { op: "edit", need: "choice", found, renameTo: ren.title };
    return { op: "edit", need: "target", found, date: d };
  }

  function writeIntent(raw, ctx) {
    const n = norm(raw).replace(/[?!,;“”"]/g, " ").replace(/\s+/g, " ").trim();
    const polite = /\b(giup|ho|dum|gium|cho minh|cho toi|nhe|nha|di|luon)\b/.test(n);
    if (!polite && (/[?]\s*$/.test(raw) || /\b(khong|ko|chua|chang|nhi|sao|ha|a)\s*$/.test(n) ||
        /\b(co phai|bao gio|khi nao|may gio|ngay nao|the nao|nhu the nao|o dau|la gi|tai sao|vi sao)\b/.test(n))) return null;
    const alarm = /\b(bao thuc|nhac viec|nhac nho|alarm)\b|\bnhac (minh|toi|em)\b|\bdat nhac\b|^nhac\b/.test(n);
    const addVerb = ADD_RE.test(n);
    const strongEdit = /\b(sua|chinh|chinh lai|dat lai|doi lai|cap nhat|update|xep lai|sap xep lai)\b/.test(n);
    const softEdit = /\b(doi|chuyen|di chuyen|hoan|lui|keo)\b/.test(n) || /\bday (lich|sang|qua|len|xuong)\b/.test(n);
    const setVerb = /\bdat\b/.test(n) && !/\bdat (ve|phong|hang|mon|ban|cho ngoi)\b/.test(n);
    if (strongEdit || softEdit || /\b(thay|doi ten)\b/.test(n)) {
      const ren = renameOf(raw);
      if (ren) return renameIntent(ren, ctx);
    }
    // "dời lịch 14h ngày 10/12 sang 16h": phần trước "sang/thành" để tìm mục (ngày/giờ CŨ), phần sau là ngày/giờ MỚI.
    const sp = splitTarget(raw);
    const date = sp.tail ? singleDay(sp.tail, ctx.today) : singleDay(raw, ctx.today);
    const time = sp.tail ? parseTime(sp.tail) : parseTime(raw);
    const headDate = singleDay(sp.head, ctx.today), headTime = parseTime(sp.head);
    let op = null;
    if (addVerb) op = "add";
    else if (strongEdit || (softEdit && (date || time || polite || headDate || headTime))) op = "edit";
    else if (setVerb && (alarm || /\b(han|gio|ngay)\b/.test(n))) op = "set";
    if (!op) return null;
    const p = R.parse(raw, ctx.today);

    if (alarm) {
      const r = op === "add" ? null : findReminder(p, n, ctx, sp.tail ? headTime : null, headDate || date, op === "edit");
      if (r) return { op: "edit", type: "reminder", id: r.id, set: { date: date && date !== r.date ? date : null, time: time }, missing: time || (date && date !== r.date) ? [] : ["value"] };
      if (op === "edit") return { op: "edit", need: "target", date: headDate || date };
      const title = extractTitle(raw);
      const isAlarm = /\bbao thuc\b/.test(n);
      const label = isAlarm ? "Báo thức" + (title ? " " + lowerFirst(title) : "") : "Nhắc " + (title ? lowerFirst(title) : "việc");
      const today = ctx.today, tomorrow = addDays(today, 1);
      return { op: "add", type: "reminder", item: { label, date: date || tomorrow, time: time }, dateDefaulted: !date, missing: time ? [] : ["time"], title };
    }
    let tk = (op !== "add" || /\b(them|bo sung|dat|tao) (han|gio|ngay)\b/.test(n)) ? findTask(p, n, ctx) : null;
    let found = null;
    if (!tk && op !== "add") {
      // Không gọi tên mục: tìm theo ngày / giờ cũ trong câu (find_items).
      const hits = findBySlot(ctx, headDate, headTime);
      if (hits) {
        found = { date: headDate, time: headTime, hits };
        const h = hits[0];
        if (hits.length === 1 && h.type === "reminder") {
          const r = ctx.reminders[h.id];
          const set = { date: date && date !== r.date ? date : null, time: time && time !== r.time ? time : null };
          return { op: "edit", type: "reminder", id: r.id, set, found, missing: set.date || set.time ? [] : ["value"] };
        }
        if (hits.length === 1) tk = { id: h.id, ent: TASK_ENTS.find((e) => ENT[e].taskId === h.id) };
        else return { op: "edit", need: hits.length ? "choice" : "target", found, date: headDate, tail: sp.tail };
      }
    }
    if (tk) {
      const t = ctx.tasks[tk.id];
      const set = t.kind === "deadline" ? { date } : { date: date && date !== t.date ? date : null, time: time && time !== t.time ? time : null };
      return { op: "edit", type: "task", id: tk.id, ent: tk.ent, set, found, missing: set.date || set.time ? [] : ["value"] };
    }
    if (op === "edit") return { op: "edit", need: "target", date: headDate || date };
    const title = extractTitle(raw);
    const kind = /\b(han|nop|deadline)\b/.test(n) ? "deadline" : "event";
    const missing = [];
    if (!title) missing.push("title");
    if (!date) missing.push("date");
    return { op: "add", type: "task", item: { title: upperFirst(title || ""), kind, date, time: kind === "deadline" ? null : time }, missing, titleRaw: title };
  }

  /* ================= 3. Lập kế hoạch ================= */
  function plan(p, n, ctx) {
    if (HELP_RE.test(n)) return { kind: "help", calls: [["explain_capabilities", {}]] };
    if (NAV_RE.test(n)) {
      const nav = NAV.find((x) => x.re.test(n));
      if (nav && !p.ents.length) return { kind: "nav", calls: [["navigate_to", { page: nav.page, label: nav.label }]] };
    }
    if (p.ents.length) {
      const calls = [];
      p.ents.forEach((id) => {
        const e = ENT[id];
        if (e.special === "alarm") calls.push(["check_reminders", {}]);
        else if (id === "form") calls.push(["list_missing_due", {}]);
        else {
          calls.push(["lookup_item", { id }]);
          if ((e.related || e.alarms) && (p.ents.length === 1 || id === "flight")) calls.push(["check_related", { id }]);
        }
      });
      return { kind: "items", calls, wantSources: p.intents.source };
    }
    if (p.intents.changes) return { kind: "changes", calls: [["find_changes", {}]] }; // các bước sau được thêm khi đã biết mục nào đổi
    if (p.intents.unknown) return { kind: "unknown", calls: [["list_missing_due", {}]] };
    if (p.range || p.intents.schedule) {
      const range = p.range || { from: addDays(ctx.today, 1), to: addDays(ctx.today, 5), label: "mấy ngày tới" };
      return { kind: "schedule", range, calls: [["get_schedule", { range }]] };
    }
    const content = p.tokens.filter((t) => !/^(anh|hinh|nguon|tin|nhan|email|mail|ghi|chu|note|notes|chup|lai|bang|chung)$/.test(t));
    if (p.intents.source && !content.length) {
      const ids = Object.keys(ctx.sources).sort((a, b) => SENT[a].localeCompare(SENT[b]));
      return { kind: "sources", calls: [["list_sources", { ids }]] };
    }
    return { kind: "search", calls: [["search_sources", { tokens: p.tokens }]] };
  }
  const argText = (name, a) => {
    if (a.id) return ENT[a.id].topic || ENT[a.id].label;
    if (a.range) return fmtRange(a.range);
    if (a.tokens) return "“" + a.tokens.join(" ") + "”";
    if (a.label) return a.label;
    return "";
  };

  /* ================= 4. Hậu kiểm ================= */
  const strip = (h) => String(h).replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ");
  const normTime = (t) => { const [h, m] = t.split(":"); return PAD(+h) + ":" + m; };
  const normDay = (d) => { const [a, b] = d.split("/"); return PAD(+a) + "/" + PAD(+b); };
  const TIME_RE = /\b(\d{1,2}):(\d{2})\b/g;
  const DAY_RE = /\b(\d{1,2})\/(\d{1,2})\b/g;
  function allowedMarks(ctx, acc, q) {
    const times = new Set(), days = new Set();
    const addText = (t) => {
      String(t || "").replace(TIME_RE, (m) => { times.add(normTime(m)); return m; });
      String(t || "").replace(DAY_RE, (m) => { days.add(normDay(m)); return m; });
    };
    const addIso = (iso) => { if (iso) days.add(iso.slice(8, 10) + "/" + iso.slice(5, 7)); };
    Object.values(ctx.sources).forEach((s) => addText(R.corpus(s) + " " + s.when));
    Object.values(ctx.tasks).forEach((t) => { addIso(t.date); if (t.time) times.add(t.time); addText((t.details || []).join(" ")); });
    Object.values(ctx.reminders).forEach((r) => { addIso(r.date); times.add(r.time); });
    addIso(ctx.today); addText(q);
    acc.allowed.forEach((v) => (/^\d{4}-/.test(v) ? addIso(v) : times.add(v)));
    return { times, days };
  }
  const COMMIT_RE = /\b(minh|toi|tro ly) (da|se) (tu )?(sua|cap nhat|doi|xoa|dat|chinh|nop|gui)\b/;
  function verify(html, ctx, acc, q) {
    const ok = allowedMarks(ctx, acc, q);
    const text = strip(html);
    const bad = [];
    let count = 0;
    text.replace(TIME_RE, (m) => { count++; if (!ok.times.has(normTime(m))) bad.push(m); return m; });
    text.replace(DAY_RE, (m) => { count++; if (!ok.days.has(normDay(m))) bad.push(m); return m; });
    const commit = COMMIT_RE.test(norm(text));
    return { count, bad, commit };
  }

  /* ================= 5. Kết luận, việc nên làm, câu hỏi tiếp ================= */
  const alarmName = (r) => esc(r.label.replace(/^Báo thức /, ""));
  const TASK_SHORT = { T1: "hạn báo cáo", T2: "giờ bay", T3: "giờ nhận phòng", T4: "giờ hẹn Minh", T5: "hạn phiếu thi", T6: "giờ thi" };
  function newestText(acc, id) {
    const e = ENT[id], dI = info(e.date), tI = info(e.time);
    const parts = [], vals = [];
    if (dI && dI.conflict) { parts.push((e.kind === "deadline" ? "hạn " : "ngày ") + "<b>" + esc(fmtDate(dI.newest.v)) + "</b>"); vals.push("<b>" + esc(fmtDate(dI.newest.v)) + "</b>"); }
    if (tI && tI.conflict) { parts.push("giờ <b>" + esc(tI.newest.v) + "</b>"); vals.push("<b>" + esc(tI.newest.v) + "</b>"); }
    const src = (dI && dI.conflict ? dI : tI).newest.src;
    return { html: parts.join(", "), value: vals.join(", "), src };
  }
  function keyFacts(acc) {
    const out = [];
    Array.from(acc.conflicts).concat(Array.from(acc.resolved)).forEach((id) => {
      if (!ENT[id] || !(ENT[id].date || ENT[id].time)) return;
      const nt = newestText(acc, id);
      out.push({ tone: acc.conflicts.has(id) ? "warn" : "ok",
        html: esc(ENT[id].label) + ": đúng là " + nt.html + " — theo " + R.sname(acc, nt.src) + " (nguồn mới nhất)" +
          (acc.conflicts.has(id) ? "" : ", danh sách của bạn đã khớp") });
    });
    acc.stale.forEach((rid) => {
      const r = acc.ctx.reminders[rid];
      out.push({ tone: "warn", html: "Báo thức <b>" + esc(r.time) + "</b> (" + alarmName(r) + ") có thể đã cũ — đặt theo giờ cũ" });
    });
    acc.related.forEach((id) => out.push({ tone: "warn", html: esc(ENT[id].label) + " chưa có nguồn mới sau khi giờ bay đổi — nên xem lại" }));
    if (acc.due) out.push({ tone: "unknown", html: "Phiếu đăng ký thi chưa rõ hạn — không nguồn nào ghi, mình không đoán" });
    return out;
  }
  function nextSteps(acc, ctx) {
    const steps = [];
    acc.conflicts.forEach((id) => {
      const e = ENT[id];
      if (!e.taskId || !ctx.tasks[e.taskId]) return;
      const nt = newestText(acc, id);
      steps.push({ text: "Mở " + R.sname(acc, nt.src) + " để chắc chắn, rồi sửa " + TASK_SHORT[e.taskId] + " thành " + nt.value +
        (id === "report" ? " và thêm yêu cầu bổ sung phần biện luận" : "") + ".",
        source: nt.src, act: { action: "edit-task", id: e.taskId, label: "Sửa " + TASK_SHORT[e.taskId] } });
    });
    acc.mismatches.forEach((id) => {
      if (acc.conflicts.has(id)) return;
      const e = ENT[id];
      if (!e.taskId) return;
      steps.push({ text: "Đối chiếu lại " + TASK_SHORT[e.taskId] + " trong danh sách với nguồn mới nhất.", act: { action: "edit-task", id: e.taskId, label: "Sửa " + TASK_SHORT[e.taskId] } });
    });
    acc.stale.forEach((rid) => {
      const r = ctx.reminders[rid];
      steps.push({ text: "Dời hoặc xóa báo thức " + esc(r.time) + " (" + alarmName(r) + ") để không bị đánh thức theo giờ cũ.",
        act: { action: "edit-reminder", id: rid, label: "Sửa báo thức" } });
    });
    acc.related.forEach((id) => {
      const e = ENT[id], t = ctx.tasks[e.taskId];
      steps.push({ text: "Xem lại " + TASK_SHORT[e.taskId] + " (" + esc(t ? t.time : "") + ") — giờ bay đã đổi nhưng không nguồn nào ghi giờ mới cho mục này.",
        act: { action: "edit-task", id: e.taskId, label: "Sửa " + TASK_SHORT[e.taskId] } });
    });
    if (acc.due && !ctx.tasks.T5.date) steps.push({ text: "Chọn hạn cho phiếu đăng ký thi, hoặc để nhãn “Chưa rõ hạn” nếu chưa biết.", due: true });
    return steps;
  }
  function followUps(acc, kind, q) {
    const f = [];
    const topics = Array.from(acc.tasks).map((t) => TASK_SHORT[t]).filter(Boolean);
    if (topics[0] && kind !== "items") f.push("Chi tiết về " + topics[0] + "?");
    if (topics[0] && kind !== "sources") f.push(topics[0].charAt(0).toUpperCase() + topics[0].slice(1) + " lấy từ nguồn nào?");
    if (kind === "items" && acc.ctx.tasks.T2 && acc.tasks.has("T2")) f.push("Ngày " + fmtDate(acc.ctx.tasks.T2.date) + " mình có gì?");
    if (kind !== "schedule") f.push("Mấy ngày tới mình có việc gì?");
    if (!f.length) f.push("Mấy ngày tới mình có việc gì?", "Bạn làm được gì?");
    const same = (x) => norm(x).replace(/[^a-z0-9]+/g, " ").trim() === norm(q).replace(/[^a-z0-9]+/g, " ").trim();
    return f.filter((x) => !same(x)).slice(0, 3);
  }

  /* ================= 5b. Trả lời một lệnh ghi ================= */
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const fromMin = (m) => { m = ((m % 1440) + 1440) % 1440; return PAD(Math.floor(m / 60)) + ":" + PAD(m % 60); };
  /* Câu gợi ý sửa lấy từ nguồn mới nhất (không tự bịa giá trị). */
  function sourceFixes(ctx, onlyTask) {
    const out = [];
    TASK_ENTS.forEach((id) => {
      const e = ENT[id], t = ctx.tasks[e.taskId];
      if (!t || (onlyTask && onlyTask !== e.taskId)) return;
      const dI = info(e.date), tI = info(e.time);
      if (e.kind === "deadline" && dI && dI.conflict && t.date !== dI.newest.v) out.push("Đổi " + e.topic + " sang " + dI.newest.v.slice(8, 10) + "/" + dI.newest.v.slice(5, 7));
      if (tI && tI.conflict && t.time !== tI.newest.v) out.push("Sửa " + TASK_SHORT[e.taskId] + " thành " + tI.newest.v);
    });
    return out;
  }
  function alarmFix(ctx, rid) {
    const a = ALARMS[rid], r = ctx.reminders[rid];
    if (!a || !r) return null;
    const tI = info(ENT[a.entity].time);
    if (!tI) return null;
    const oldest = tI.all[tI.all.length - 1].v;
    const v = fromMin(toMin(tI.newest.v) - (toMin(oldest) - toMin(a.orig)));
    return v === r.time ? null : "Dời " + lowerFirst(r.label) + " sang " + v;
  }
  const ddmm = (iso) => iso.slice(8, 10) + "/" + iso.slice(5, 7);
  const slotText = (date, time) => [date && fmtDate(date), time].filter(Boolean).join(" · ");
  function respondWrite(w, raw, ctx, trace, opts) {
    opts = opts || {};
    const acc = R.makeAcc(ctx);
    acc.count = 0; acc.changed = []; acc.hits = []; acc.nav = null;
    const finish = (o) => Object.assign({ role: "bot", notes: [], html: "", facts: [], steps: [], sources: [], trace }, o);
    const READ_MORE = "Mấy ngày tới mình có việc gì?";
    const traceFind = () => {
      if (!w.found) return;
      trace.push({ kind: "call", tool: "find_items", text: TOOLS.find_items.label + " · " + slotText(w.found.date, w.found.time) });
      trace.push({ kind: "result", ok: true, tool: "find_items", text: TOOLS.find_items.sum(acc, w.found) });
    };

    /* 0. Tìm theo ngày / giờ thấy nhiều mục: hỏi bạn chọn mục nào, chưa ghi gì. */
    if (w.need === "choice") {
      trace.push({ kind: "plan", text: "Hiểu yêu cầu: " + (w.renameTo ? "đổi nội dung thành “" + w.renameTo + "”" : "dời lịch") + " " + slotText(w.found.date, w.found.time) + " — tìm mục theo ngày / giờ → 1 bước" });
      traceFind();
      trace.push({ kind: "info", text: "Chưa ghi gì — chờ bạn chọn mục" });
      const items = w.found.hits;
      return finish({ verdict: "need_info",
        intro: "<b>" + esc(slotText(w.found.date, w.found.time)) + "</b> có " + items.length + " mục: " +
          items.map((t) => "<b>" + esc(t.title) + "</b>" + (t.time ? " (" + esc(t.time) + ")" : "")).join(", ") + ". Bạn muốn " + (w.renameTo ? "đổi" : w.tail ? "dời" : "sửa") + " mục nào?",
        followups: items.slice(0, 5).map((t) => w.renameTo ? "Đổi " + lowerFirst(t.title) + " thành " + w.renameTo
          : (w.tail ? "Dời " : "Sửa ") + hitName(t) + (w.tail ? " sang " + w.tail : "")) });
    }

    /* 1. Chưa rõ sửa mục nào: hỏi lại, chưa ghi gì. */
    if (w.need === "target") {
      let html = "";
      trace.push({ kind: "plan", text: "Hiểu yêu cầu: sửa lịch — chưa rõ mục nào" + (w.date ? " (" + fmtDate(w.date) + ")" : "") + " → " + (w.date ? 1 : 0) + " bước" });
      traceFind();
      if (w.date) {
        const range = { from: w.date, to: w.date, label: fmtDate(w.date) };
        trace.push({ kind: "call", tool: "get_schedule", text: TOOLS.get_schedule.label + " · " + fmtRange(range) });
        html = TOOLS.get_schedule.run(acc, { range }).html;
        trace.push({ kind: "result", ok: true, tool: "get_schedule", text: TOOLS.get_schedule.sum(acc) });
      }
      trace.push({ kind: "info", text: "Chưa ghi gì — cần bạn nói rõ mục cần sửa" });
      const intro = w.found ? "Mình không thấy lịch nào vào <b>" + esc(slotText(w.found.date, w.found.time)) + "</b>. Bạn kiểm tra lại ngày giờ, hoặc nói tên mục, ví dụ “dời lịch gặp Minh sang 16h”." : TEMPLATES.need_target;
      return finish({ verdict: "need_info", intro, html, sources: Array.from(acc.srcs),
        followups: sourceFixes(ctx).slice(0, 2).concat([READ_MORE]) });
    }

    /* 2. Thêm mà còn thiếu tên / ngày / giờ: hỏi lại, chưa ghi gì. */
    if (w.op === "add" && w.missing.length) {
      const it = w.item, isRem = w.type === "reminder";
      const what = isRem ? it.label : it.kind === "deadline" ? "hạn “" + (it.title || "?") + "”" : "lịch “" + (it.title || "?") + "”";
      const MISS = { title: "tên việc", date: "ngày", time: "giờ" };
      trace.push({ kind: "plan", text: "Hiểu yêu cầu: thêm " + what + " — còn thiếu " + w.missing.map((k) => MISS[k]).join(", ") + " → 0 bước" });
      trace.push({ kind: "info", text: "Chưa ghi gì — cần bạn nói thêm" });
      let intro, followups;
      if (w.missing.includes("title")) {
        intro = TEMPLATES.need_what;
        followups = ["Thêm lịch họp nhóm thứ Sáu 9h", "Đặt báo thức 6h sáng mai", "Thêm hạn nộp bài tập thứ Hai"];
      } else if (isRem) {
        intro = "Mình sẽ đặt <b>" + esc(it.label) + "</b> vào " + esc(fmtDate(it.date)) + " — bạn muốn nhắc lúc mấy giờ?";
        followups = [READ_MORE];
      } else {
        intro = "Mình sẽ thêm <b>" + esc(it.title) + "</b>" + (it.time ? " lúc <b>" + esc(it.time) + "</b>" : "") + " — bạn muốn đặt vào ngày nào?";
        const base = (it.kind === "deadline" ? "Thêm hạn " : "Thêm lịch ") + lowerFirst(w.titleRaw || it.title) + " ";
        followups = [base + "ngày mai" + (it.time ? " " + it.time : ""), base + fmtDate(addDays(ctx.today, 2)) + (it.time ? " " + it.time : "")];
      }
      return finish({ verdict: "need_info", intro, followups });
    }

    /* 3. Sửa mà chưa nói giá trị mới: cho xem giá trị hiện tại theo nguồn, gợi ý giá trị từ nguồn mới nhất. */
    if (w.op === "edit" && w.missing.length) {
      const x = (w.type === "reminder" ? ctx.reminders : ctx.tasks)[w.id];
      const name = changeName(w, ctx);
      trace.push({ kind: "plan", text: "Hiểu yêu cầu: sửa " + name + " — chưa nói giá trị mới → 1 bước" });
      traceFind();
      let html = "", tool;
      if (w.type === "task" && w.ent) { tool = "lookup_item"; html = TOOLS.lookup_item.run(acc, { id: w.ent }).html; }
      else if (w.type === "reminder" && ALARMS[w.id]) { tool = "check_reminders"; html = TOOLS.check_reminders.run(acc).html; }
      if (tool) {
        trace.splice(trace.length, 0, { kind: "call", tool, text: TOOLS[tool].label + (w.ent ? " · " + (ENT[w.ent].topic || ENT[w.ent].label) : "") },
          { kind: "result", ok: true, tool, text: TOOLS[tool].sum(acc, { id: w.ent }) });
      }
      const now = [x.date && fmtDate(x.date), x.kind === "deadline" ? null : x.time].filter(Boolean).join(" · ") || "chưa rõ";
      const intro = "Bạn muốn đổi <b>" + esc(name) + "</b> (đang là <b>" + esc(now) + "</b>) thành " + (x.kind === "deadline" ? "ngày nào" : "ngày / giờ nào") + "?";
      const v = verify(intro + html, ctx, acc, raw);
      trace.push({ kind: "verify", ok: !v.bad.length, text: "Hậu kiểm: " + (v.count ? v.count + " mốc giờ/ngày " + (v.bad.length ? "— " + v.bad.length + " mốc không khớp nguồn" : "đều có trong nguồn hoặc danh sách của bạn") : "không có mốc giờ/ngày") });
      trace.push({ kind: "info", text: "Chưa ghi gì — chờ bạn nói giá trị mới" });
      const fixes = w.type === "reminder" ? [alarmFix(ctx, w.id)].filter(Boolean) : sourceFixes(ctx, w.id);
      return finish({ verdict: "need_info", intro, html, facts: keyFacts(acc), steps: nextSteps(acc, ctx),
        sources: Array.from(acc.srcs).sort((a, b) => SENT[a].localeCompare(SENT[b])), followups: fixes.concat([READ_MORE]).slice(0, 3) });
    }

    /* 4. Đủ thông tin: ghi lên bản sao để xem trước; app ghi thật bằng applyChange() và giữ nút Hoàn tác. */
    const ch = clone({ op: w.op, type: w.type, id: w.id, set: w.set, item: w.item });
    const tool = ch.op === "add" ? "add_item" : "update_item";
    const name = changeName(ch, ctx);
    const kindWord = ch.type === "reminder" ? "báo thức / nhắc" : (ch.op === "add" ? ch.item.kind : ctx.tasks[ch.id].kind) === "deadline" ? "hạn" : "lịch";
    trace.push({ kind: "plan", text: "Hiểu yêu cầu: " + (ch.op === "add" ? "thêm " + kindWord + " “" + name + "” · " + [fmtDate(ch.item.date), ch.item.time].filter(Boolean).join(" ")
      : "sửa " + name + ": " + diffText(ch, ctx).replace(/<[^>]+>/g, "")) + (opts.force ? " — bạn đã xác nhận" : "") + " → 3 bước" });
    traceFind();
    const sumText = TOOLS[tool].sum(acc, ch);
    const ctx2 = Object.assign({}, ctx, { tasks: clone(ctx.tasks), reminders: clone(ctx.reminders) });
    const done = applyChange(ctx2, ch);
    if (!done) {
      trace.push({ kind: "info", text: "Chưa ghi gì — mục không còn trong danh sách" });
      return finish({ verdict: "error", intro: "Mục này không còn trong danh sách nên mình chưa ghi gì. Bạn hỏi lại nhé.", followups: [READ_MORE] });
    }
    const x = (ch.type === "reminder" ? ctx2.reminders : ctx2.tasks)[done.id];

    /* check_slot: chỉ khi ngày / giờ thay đổi (hoặc thêm mới). Trùng thì hỏi lại trước khi ghi. */
    const moved = ch.op === "add" || !!(ch.set.date || ch.set.time);
    const clash = moved ? clashes(ctx2, x, ch.type) : [];
    if (moved) {
      trace.push({ kind: "call", tool: "check_slot", text: TOOLS.check_slot.label + " · " + slotText(x.date, x.time) });
      trace.push({ kind: "result", ok: !clash.length, tool: "check_slot", text: TOOLS.check_slot.sum(acc, { clash }) + (clash.length && opts.force ? " — bạn đã chọn vẫn ghi" : "") });
    }
    /* Sửa lịch: luôn cho xem BẢN CŨ → BẢN MỚI và hỏi "Bạn có muốn thay đổi không?"; bạn đồng ý mới ghi.
       Thêm lịch: chỉ hỏi lại khi trùng giờ. */
    if (!opts.force && (ch.op === "edit" || clash.length)) {
      const clashTxt = clash.map((c) => esc(c.title) + " (" + esc(c.time) + ")").join("</b>, <b>");
      let intro, html;
      if (ch.op === "edit") {
        const before = (ch.type === "reminder" ? ctx.reminders : ctx.tasks)[ch.id];
        const desc = (it) => "<b>" + esc(ch.type === "reminder" ? it.label : it.title) + "</b> · " +
          esc([it.date ? fmtDate(it.date) : "chưa rõ ngày", it.kind === "deadline" ? "hạn nộp" : it.time].filter(Boolean).join(" · "));
        intro = "Mình tìm thấy <b>" + esc(ch.type === "reminder" ? before.label : before.title) + "</b>" +
          (before.date || before.time ? " (" + esc(slotText(before.date, before.kind === "deadline" ? null : before.time)) + ")" : "") +
          ". Đây là bản cũ và bản mới — <b>bạn có muốn thay đổi không?</b>" +
          (clash.length ? " Lưu ý: giờ mới sát / trùng với <b>" + clashTxt + "</b>." : "");
        html = '<div class="ans-block"><div class="ans-title">Bản cũ → bản mới</div>' +
          '<div class="ans-line muted">Bản cũ: <s>' + desc(before) + "</s></div>" +
          '<div class="ans-line">Bản mới: ' + desc(x) + "</div></div>";
      } else {
        intro = "<b>" + esc(slotText(x.date, x.time)) + "</b> đã có <b>" + clashTxt + "</b>" +
          (ch.type === "task" ? " — sát hoặc trùng giờ (cách nhau dưới " + SLOT_GAP + " phút)" : "") + ". Bạn vẫn muốn thêm <b>" + esc(name) + "</b> vào lúc này? Mình chưa ghi gì.";
        html = "";
      }
      if (x.date) html += TOOLS.get_schedule.run(acc, { range: { from: x.date, to: x.date, label: fmtDate(x.date) } }).html;
      // Nút "Đồng ý" / "Giữ nguyên" do app vẽ từ trường confirm; ở đây chỉ gợi ý giờ trống khi bị trùng.
      const followups = [];
      if (clash.length && ch.type === "task") {
        for (const d of [60, -60, 120, -120, 180]) {
          const t = fromMin(toMin(x.time) + d);
          if (toMin(x.time) + d < 360 || toMin(x.time) + d > 1320) continue;
          if (clashes(ctx2, Object.assign({}, x, { time: t }), "task").length) continue;
          followups.push(ch.op === "add" ? "Thêm lịch " + lowerFirst(x.title) + " " + ddmm(x.date) + " " + t
            : "Dời " + name + " sang " + (ch.set.date ? ddmm(ch.set.date) + " " : "") + t);
          break;
        }
      }
      trace.push({ kind: "info", text: ch.op === "edit" ? "Chưa ghi — chờ bạn đồng ý (bản cũ → bản mới)" : "Chưa ghi — chờ bạn xác nhận vì trùng lịch" });
      return finish({ verdict: "confirm", intro, html, confirm: clone(w), clash: clash.length > 0, followups,
        facts: clash.length ? [{ tone: "warn", html: "Trùng / sát giờ với <b>" + clashTxt + "</b>" }] : [],
        sources: Array.from(acc.srcs).sort((a, b) => SENT[a].localeCompare(SENT[b])) });
    }
    trace.push({ kind: "call", tool, text: TOOLS[tool].label + " · " + name });
    trace.push({ kind: "result", ok: true, tool, text: sumText + " — hoàn tác được" });

    const acc2 = R.makeAcc(ctx2);
    acc2.count = 0; acc2.changed = []; acc2.hits = []; acc2.nav = null;
    const day = x.date;
    const range = { from: day, to: day, label: fmtDate(day) };
    trace.push({ kind: "call", tool: "get_schedule", text: TOOLS.get_schedule.label + " · " + fmtRange(range) + " (sau khi ghi)" });
    let html = TOOLS.get_schedule.run(acc2, { range }).html;
    trace.push({ kind: "result", ok: true, tool: "get_schedule", text: TOOLS.get_schedule.sum(acc2) });
    if (w.ent && (ENT[w.ent].related || ENT[w.ent].alarms)) html += TOOLS.check_related.run(acc2, { id: w.ent }).html;

    let intro;
    if (ch.op === "add" && ch.type === "task") {
      intro = "Đã thêm vào lịch: <b>" + esc(x.title) + "</b> — " + (x.kind === "deadline" ? "hạn " + esc(fmtDate(x.date)) : esc(fmtDate(x.date)) + (x.time ? " · " + esc(x.time) : " · cả ngày")) + ".";
    } else if (ch.op === "add") {
      intro = "Đã đặt <b>" + esc(x.label) + "</b> lúc <b>" + esc(x.time) + "</b> — " + esc(fmtDate(x.date)) + "." + (w.dateDefaulted ? " Bạn chưa nói ngày nên mình đặt cho ngày mai." : "");
    } else {
      intro = ch.set.title ? "Đã đổi nội dung lịch <b>" + esc(slotText(x.date, x.time)) + "</b>: " + diffText(ch, ctx) + "."
        : "Đã đổi <b>" + esc(name) + "</b>: " + diffText(ch, ctx) + ".";
    }
    intro += " Sai thì bấm <b>Hoàn tác</b> bên dưới.";

    const facts = [];
    if (clash.length) facts.push({ tone: "warn", html: "Trùng / sát giờ với <b>" + clash.map((c) => esc(c.title) + " (" + esc(c.time) + ")").join("</b>, <b>") + "</b> — bạn đã chọn vẫn ghi." });
    if (ch.op === "edit" && w.ent) {
      const e = ENT[w.ent], field = ch.set.time ? info(e.time) : ch.set.date ? info(e.date) : null, nv = ch.set.time || ch.set.date;
      if (field) {
        acc2.srcs.add(field.newest.src);
        const shown = ch.set.time ? field.newest.v : fmtDate(field.newest.v);
        // Khớp thì keyFacts bên dưới đã nói "danh sách của bạn đã khớp"; chỉ cần báo khi khác.
        if (field.newest.v !== nv) facts.push({ tone: "warn", html: "Nguồn mới nhất (" + R.sname(acc2, field.newest.src) + ") ghi <b>" + esc(shown) + "</b> — khác giá trị bạn vừa đặt." });
      }
    }
    if (ch.op === "add") facts.push({ tone: "unknown", html: "Mục này do bạn tự thêm — không có trong 6 nguồn đã lưu, nên mình không đối chiếu được." });
    keyFacts(acc2).forEach((f) => { if (!facts.some((g) => g.html === f.html)) facts.push(f); });

    const followups = [];
    if (ch.op === "edit" && ch.type === "task" && ch.set.time) {
      Object.values(ctx2.reminders).filter((r) => r.active && r.taskId === ch.id && ctx.tasks[ch.id].time).forEach((r) => {
        const v = fromMin(toMin(ch.set.time) - (toMin(ctx.tasks[ch.id].time) - toMin(r.time)));
        if (v !== r.time) followups.push("Dời " + lowerFirst(r.label) + " sang " + v);
      });
    }
    if (ch.op === "edit" && ch.type === "task" && ch.set.date) {
      Object.values(ctx2.reminders).filter((r) => r.active && r.taskId === ch.id && r.date !== ch.set.date).forEach((r) => {
        facts.push({ tone: "warn", html: esc(r.label) + " vẫn ở <b>" + esc(fmtDate(r.date)) + "</b> — chưa dời theo." });
        followups.push("Dời " + lowerFirst(r.label) + " sang " + ddmm(ch.set.date));
      });
    }
    followups.push(fmtDate(day) + " có gì?", READ_MORE);

    const v = verify(intro + html, ctx2, acc2, raw);
    trace.push({ kind: "verify", ok: !v.bad.length, text: "Hậu kiểm: " + (v.count ? v.count + " mốc giờ/ngày " + (v.bad.length ? "— " + v.bad.length + " mốc không khớp nguồn (" + v.bad.join(", ") + ")" : "đều có trong nguồn, danh sách của bạn hoặc câu bạn gõ") : "không có mốc giờ/ngày") });
    if (v.bad.length) html += '<div class="ans-line warn">' + TEMPLATES.number_mismatch + "</div>";
    trace.push({ kind: "info", text: "Đã ghi theo yêu cầu của bạn · bấm Hoàn tác nếu sai" });
    return finish({ verdict: "write", intro, html, facts, steps: nextSteps(acc2, ctx2), change: ch,
      sources: Array.from(acc2.srcs).sort((a, b) => SENT[a].localeCompare(SENT[b])), followups: followups.slice(0, 3) });
  }

  /* ================= 6. Một lượt hỏi đáp ================= */
  function respond(q, ctx) {
    ctx = Object.assign({ today: "2026-12-09" }, ctx);
    const raw = String(q || "").trim();
    const trace = [];
    const g = guard(raw);
    if (g.verdict === "empty") return null;
    if (g.verdict === "refuse") {
      trace.push({ kind: "guard", ok: false, text: "Kiểm phạm vi: chặn — " + g.why });
      trace.push({ kind: "info", text: "Trả câu mẫu cố định, không gọi công cụ nào" });
      return { role: "bot", verdict: g.rule, intro: TEMPLATES[g.rule], html: "", facts: [], steps: [], sources: [],
        followups: REFUSE_HINT[g.rule] || REFUSE_HINT.out_of_scope, trace };
    }
    trace.push({ kind: "guard", ok: true, text: "Kiểm phạm vi: hợp lệ" + (g.notes.length ? " — lưu ý: " + g.notes.map((x) => x.why).join("; ") : "") });

    // Đang chờ xác nhận một lệnh ghi bị trùng lịch: "có" thì ghi, "không" thì hủy; câu khác thì bỏ lệnh chờ.
    if (ctx.pending) {
      const yn = norm(raw).replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
      if (YES_RE.test(yn)) return respondWrite(ctx.pending, raw, ctx, trace, { force: true });
      if (NO_RE.test(yn)) {
        trace.push({ kind: "info", text: "Bạn chọn không ghi · lịch giữ nguyên" });
        return { role: "bot", verdict: "cancelled", intro: "Đã hủy — mình chưa ghi gì, lịch giữ nguyên.", notes: [], html: "", facts: [], steps: [], sources: [],
          followups: ["Mấy ngày tới mình có việc gì?"], trace };
      }
    }
    const w = writeIntent(raw, ctx);
    if (w) return respondWrite(w, raw, ctx, trace);

    const p = R.parse(raw, ctx.today);
    const n = norm(raw);
    const acc = R.makeAcc(ctx);
    acc.count = 0; acc.changed = []; acc.hits = []; acc.nav = null;
    const pl = plan(p, n, ctx);
    trace.push({ kind: "plan", text: "Hiểu câu hỏi: " + describe(pl, p) + " → " + pl.calls.length + " bước" });

    const parts = [];
    const call = (name, args) => {
      const t = TOOLS[name];
      trace.push({ kind: "call", tool: name, text: t.label + (argText(name, args) ? " · " + argText(name, args) : "") });
      const out = t.run(acc, args);
      trace.push({ kind: "result", ok: true, tool: name, text: t.sum(acc, args) });
      if (out.html) parts.push(out.html);
    };
    pl.calls.forEach(([name, args]) => call(name, args));
    if (pl.kind === "changes") {
      acc.changed.forEach((id) => call("lookup_item", { id }));
      acc.changed.filter((id) => ENT[id].related || ENT[id].alarms).forEach((id) => call("check_related", { id }));
    }
    if (pl.kind === "items" && pl.wantSources && acc.srcs.size) {
      call("list_sources", { ids: Array.from(acc.srcs).sort((a, b) => SENT[a].localeCompare(SENT[b])) });
    }

    let html = parts.join("");
    let intro = composeIntro(pl, acc, ctx);
    let verdict = "answer";
    if (pl.kind === "search" && !acc.hits.length) { intro = TEMPLATES.no_basis; verdict = "no_basis"; }

    const v = verify(intro + html, ctx, acc, raw);
    trace.push({ kind: "verify", ok: !v.bad.length && !v.commit,
      text: "Hậu kiểm: " + (v.count ? v.count + " mốc giờ/ngày " + (v.bad.length ? "— " + v.bad.length + " mốc không khớp nguồn (" + v.bad.join(", ") + ")" : "đều có trong nguồn hoặc danh sách của bạn") : "không có mốc giờ/ngày") +
        (v.commit ? "; có câu cam kết — đã thay" : "") });
    if (v.bad.length) html += '<div class="ans-line warn">' + TEMPLATES.number_mismatch + "</div>";
    if (v.commit) html += '<div class="ans-line muted">' + TEMPLATES.no_commitment + "</div>";

    const sources = Array.from(acc.srcs).sort((a, b) => SENT[a].localeCompare(SENT[b]));
    trace.push({ kind: "info", text: "Căn cứ: " + (sources.length ? sources.length + " nguồn mà công cụ đã đọc" : "không có") + " · Không sửa gì — bạn tự quyết" });
    const notes = g.notes.filter((x) => x.id === "write_request").map(() => TEMPLATES.write_request);
    const steps = pl.kind === "help" || pl.kind === "nav" ? [] : nextSteps(acc, ctx);
    return {
      role: "bot", verdict, intro, notes, html,
      facts: pl.kind === "help" || pl.kind === "nav" ? [] : keyFacts(acc),
      steps, sources, nav: acc.nav,
      followups: verdict === "no_basis" ? ["Mấy ngày tới mình có việc gì?", "Bạn làm được gì?"] : followUps(acc, pl.kind, raw),
      trace,
    };
  }

  function describe(pl, p) {
    switch (pl.kind) {
      case "help": return "hỏi trợ lý làm được gì";
      case "nav": return "mở trang " + pl.calls[0][1].label;
      case "items": return p.ents.map((id) => ENT[id].topic || ENT[id].label.toLowerCase()).join(", ");
      case "changes": return "các thông tin đã thay đổi";
      case "unknown": return "việc chưa rõ hạn";
      case "schedule": return "lịch " + pl.range.label + (pl.range.label === fmtRange(pl.range) ? "" : " (" + fmtRange(pl.range) + ")");
      case "sources": return "các nguồn đã lưu";
      default: return "tìm từ khóa trong nguồn";
    }
  }

  function composeIntro(pl, acc, ctx) {
    const nc = acc.conflicts.size, ns = acc.stale.size, nr = acc.resolved.size;
    const srcCount = Object.keys(ctx.sources).length;
    switch (pl.kind) {
      case "help":
        return "Mình là trợ lý của Gom Việc. Mình chỉ đọc 6 nguồn bạn đã lưu, đối chiếu nguồn cũ và mới, rồi trả lời kèm nguồn. Mình không tự ý sửa — chỉ thêm hay sửa lịch khi bạn yêu cầu rõ, và bạn hoàn tác được.";
      case "nav":
        return "Bấm nút bên dưới để mở trang " + esc(acc.nav.label) + ".";
      case "items":
        if (acc.found.length === 1 && acc.found[0] === "ảnh thực đơn") return "Mình chỉ thấy một ảnh thực đơn căn tin — đó không phải việc cần làm.";
        return "Mình tìm thấy thông tin trong " + acc.srcs.size + " nguồn" + (nc || ns || acc.related.size
          ? " và <b>có " + (nc + ns + acc.related.size) + " chỗ cần bạn để ý</b> (tô vàng)."
          : nr ? ". Nguồn cũ và mới có chỗ lệch, nhưng danh sách của bạn đã theo nguồn mới hơn." : ", không thấy chỗ nào lệch nhau.");
      case "changes":
        return "Mình đối chiếu " + srcCount + " nguồn theo thời gian gửi: có " + acc.changed.length + " mục mà nguồn mới hơn ghi khác nguồn cũ" +
          (nc ? " — <b>" + nc + " mục trong danh sách của bạn chưa theo nguồn mới</b>" : " — danh sách của bạn đều đã theo nguồn mới hơn") +
          (ns ? ", và <b>" + ns + " nhắc việc</b> có thể không còn đúng" : "") + ".";
      case "unknown":
        return "Chỉ có 1 việc chưa rõ hạn.";
      case "schedule": {
        const r = pl.range;
        if (!acc.count && r.from === r.to) return "Ngày " + esc(fmtDate(r.from)) + " không có việc hay nhắc nào trong những gì bạn đã lưu.";
        return "Lịch " + esc(r.label) + (r.from === r.to ? "" : " (" + esc(fmtRange(r)) + ")") + ", gom từ " + srcCount + " nguồn: <b>" + acc.count + " mục</b>." +
          (nc || ns ? " <b>Có " + (nc ? nc + " chỗ các nguồn lệch nhau" : "") + (nc && ns ? " và " : "") + (ns ? ns + " nhắc việc có thể đã cũ" : "") + "</b> (tô vàng)."
            : nr ? " Các chỗ nguồn cũ và mới lệch nhau đều đã được cập nhật trong danh sách của bạn." : " Không thấy chỗ nào lệch nhau.") +
          (acc.related.size ? " <b>" + acc.related.size + " mục bị kéo theo giờ bay nên xem lại.</b>" : "");
      }
      case "sources":
        return "Đây là " + srcCount + " nguồn mình đã gom, cũ nhất ở trên. Bấm để xem ảnh gốc và phần chữ mình đọc được.";
      default:
        return acc.hits.length ? "Mình tìm thấy từ khóa trong " + acc.hits.length + " nguồn:" : "";
    }
  }

  const API = { respond, guard, verify, applyChange, undoChange, writeIntent, parseTime, extractTitle, TEMPLATES, RULES, TOOLS: TOOL_LIST };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else root.GomAssistant = API;
})(typeof window !== "undefined" ? window : this);
