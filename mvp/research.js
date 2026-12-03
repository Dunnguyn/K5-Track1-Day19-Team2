/* Gom Việc — kho dữ kiện và bộ "tìm và đối chiếu" cho Bản C.
   Chạy hoàn toàn trên máy, không gọi API. Tệp này cung cấp:
     - parse(): hiểu câu hỏi (khoảng ngày "3 ngày tới", "thứ Năm", "10/12"…, mục được hỏi, ý hỏi);
     - dữ kiện AI đọc được từ D1–D6 (ENT, ALARMS, SENT) và các khối trả lời (entityBlock, scheduleBlock, alarmBlock…).
   assistant.js dùng các hàm này làm công cụ chỉ-đọc, thêm bước chặn câu ngoài phạm vi và hậu kiểm.
   Dữ kiện bên dưới là phần "AI đọc được" từ D1–D6, phải khớp với SOURCES trong app.js. */
(function (root) {
  "use strict";

  const DOW = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) =>
    String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  const addDays = (iso, n) => {
    const d = new Date(iso + "T00:00:00");
    d.setDate(d.getDate() + n);
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  };
  const fmtDate = (iso) => {
    if (!iso) return "Chưa rõ hạn";
    const d = new Date(iso + "T00:00:00");
    return DOW[d.getDay()] + " " + pad(d.getDate()) + "/" + pad(d.getMonth() + 1);
  };
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const fromMin = (m) => { m = ((m % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ":" + pad(m % 60); };
  const gapText = (min) => {
    const a = Math.abs(min), h = Math.floor(a / 60), m = a % 60;
    return [h ? h + " tiếng" : "", m ? m + " phút" : ""].filter(Boolean).join(" ") || "0 phút";
  };
  /* Biểu tượng nhỏ: lấy từ story.js nếu có (trình duyệt), không thì để trống (chạy thử bằng Node). */
  const ico = (name) => (root && root.GomStory ? root.GomStory.icon(name) : "");
  const ALARM = () => '<span class="alarm-mark">' + ico("alarm") + "</span>";
  const wordRe = (w) => new RegExp("(^|[^\\p{L}\\p{N}])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?=$|[^\\p{L}\\p{N}])", "u");

  /* Thời điểm gửi của từng nguồn — để biết nguồn nào mới hơn. */
  const SENT = {
    D1: "2026-12-07T09:15", D2: "2026-12-08T17:40", D3: "2026-12-06T00:00",
    D4: "2026-12-08T20:05", D5: "2026-12-08T10:02", D6: "2026-12-07T12:30",
  };

  /* Dữ kiện AI đọc được từ các nguồn, gom theo mục.
     keys: cụm từ đã bỏ dấu (an toàn); words: từ có dấu, khớp nguyên từ (tránh "về"/"vé", "thì"/"thi");
     plain: từ dùng khi người dùng gõ không dấu. */
  const ENT = {
    report: {
      taskId: "T1", kind: "deadline", label: "Nộp báo cáo ca lâm sàng (Nhóm 3)", topic: "hạn nộp báo cáo",
      keys: [/bao cao/, /lam sang/, /benh an/, /bien luan/, /ca benh/, /nhom 3/],
      date: [{ v: "2026-12-11", src: "D1" }, { v: "2026-12-14", src: "D2" }],
      notes: [
        { v: "Gồm: bệnh sử, khám lâm sàng · cận lâm sàng · chẩn đoán, hướng điều trị", src: "D1" },
        { v: "Bổ sung phần biện luận cận lâm sàng (BS dặn thêm)", src: "D2", isNew: true, reqKey: "bien luan" },
      ],
    },
    flight: {
      taskId: "T2", kind: "event", label: "Bay SGN → HAN", topic: "giờ bay",
      keys: [/chuyen bay/, /may bay/, /san bay/, /khoi hanh/, /\bsgn\b/, /doi ve/, /\bflight\b/],
      words: ["bay", "vé"], plain: [/\bbay\b/],
      weak: [/ha noi/, /hanoi/],
      date: [{ v: "2026-12-10", src: "D3" }, { v: "2026-12-10", src: "D4" }],
      time: [{ v: "07:00", src: "D3" }, { v: "13:00", src: "D4" }],
      notes: [{ v: "Có mặt ở sân bay trước giờ khởi hành ít nhất 90 phút", src: "D4" }],
      related: ["hotel", "friend"], alarms: ["R1"],
    },
    hotel: {
      taskId: "T3", kind: "event", label: "Nhận phòng khách sạn", topic: "giờ nhận phòng",
      keys: [/khach san/, /nhan phong/, /check ?in/, /\bks\b/, /\bphong\b(?! dao tao)(?! thi)/],
      date: [{ v: "2026-12-10", src: "D3" }], time: [{ v: "11:00", src: "D3" }], dependsOn: "flight",
    },
    friend: {
      taskId: "T4", kind: "event", label: "Gặp Minh ở Hà Nội", topic: "giờ hẹn Minh",
      keys: [/gap minh/, /hen minh/, /cuoc hen/, /gap ban/, /\bhen\b/],
      words: ["minh"], caseWords: ["Minh"],
      date: [{ v: "2026-12-10", src: "D3" }], time: [{ v: "14:00", src: "D3" }], dependsOn: "flight",
    },
    exam: {
      taskId: "T6", kind: "event", label: "Thi", topic: "giờ thi",
      keys: [/di thi/, /lich thi/, /gio thi/, /ngay thi/, /ky thi/, /buoi thi/, /\bcccd\b/, /the du thi/, /phong thi/],
      words: ["thi"], plain: [/\bthi\b/],
      date: [{ v: "2026-12-12", src: "D3" }], time: [{ v: "08:00", src: "D3" }],
      notes: [{ v: "Mang CCCD, thẻ dự thi", src: "D3" }], alarms: ["R2"],
    },
    form: {
      taskId: "T5", kind: "deadline", label: "Nộp phiếu đăng ký thi (phòng đào tạo)", topic: "hạn nộp phiếu đăng ký thi",
      keys: [/phieu/, /dang ky/, /dang ki/, /phong dao tao/, /p\.? ?105/],
      noDeadline: true, srcs: ["D5"],
      notes: [
        { v: "Nộp tại phòng đào tạo P.105", src: "D5", unsure: "số phòng đọc từ ảnh, chưa chắc" },
        { v: "Mang theo thẻ sinh viên", src: "D5" },
      ],
    },
    alarm: {
      special: "alarm", label: "Nhắc việc / báo thức",
      keys: [/bao thuc/, /nhac viec/, /\bnhac\b/, /thuc day/, /\balarm\b/, /\breminder\b/, /dong ho/],
    },
    menu: {
      special: "menu", label: "Ảnh thực đơn căn tin",
      keys: [/thuc don/, /can tin/, /cang tin/, /an gi/, /\bcom ga\b/, /bun bo/, /tra da/],
    },
  };
  const TASK_ENTS = ["report", "flight", "hotel", "friend", "exam", "form"];
  const ENT_TASK_IDS = new Set(TASK_ENTS.map((id) => ENT[id].taskId));

  /* Báo thức gắn với việc: giờ gốc và khoảng cách gốc lấy từ ghi chú D3. */
  const ALARMS = {
    R1: { entity: "flight", orig: "04:30", src: "D3", what: "giờ bay" },
    R2: { entity: "exam", orig: "06:00", src: "D3", what: "giờ thi" },
  };

  /* ---------------- Hiểu câu hỏi ---------------- */
  const NUM = { mot: 1, hai: 2, ba: 3, bon: 4, tu: 4, nam: 5, sau: 6, bay: 7 };
  const WD = { hai: 1, ba: 2, tu: 3, nam: 4, sau: 5, bay: 6, "2": 1, "3": 2, "4": 3, "5": 4, "6": 5, "7": 6 };

  function parse(q, today) {
    const raw = String(q || "").trim();
    const low = raw.toLowerCase();
    let n = norm(raw).replace(/[?!,;:“”"]/g, " ").replace(/\s+/g, " ");
    const hasMarks = norm(low) !== low;
    let range = null;
    const strip = (re) => { n = n.replace(re, " "); };
    const setRange = (from, to, label) => { if (!range) range = { from, to, label }; };

    let m;
    if ((m = n.match(/\b(?:trong )?(\d+|mot|hai|ba|bon|nam|sau|bay) (?:ngay|hom)\b(?: (?:toi|sap toi|nua|ke tiep|tiep theo|sau|toi day))?/))) {
      const k = /^\d+$/.test(m[1]) ? Number(m[1]) : NUM[m[1]];
      if (k >= 1 && k <= 14) setRange(addDays(today, 1), addDays(today, k), k + " ngày tới");
      strip(m[0]);
    }
    if ((m = n.match(/\b(may ngay toi|vai ngay toi|nhung ngay toi|cac ngay toi|ngay toi|sap toi|thoi gian toi|sap den)\b/))) {
      setRange(addDays(today, 1), addDays(today, 5), "mấy ngày tới"); strip(m[0]);
    }
    if ((m = n.match(/\b(cuoi tuan)\b/))) {
      const dow = new Date(today + "T00:00:00").getDay();
      setRange(addDays(today, (6 - dow + 7) % 7), addDays(today, (7 - dow) % 7 || 7), "cuối tuần"); strip(m[0]);
    }
    if ((m = n.match(/\b(tuan nay)\b/))) {
      const dow = new Date(today + "T00:00:00").getDay();
      setRange(today, addDays(today, (7 - dow) % 7), "tuần này"); strip(m[0]);
    }
    if ((m = n.match(/\b(tuan toi|tuan sau)\b/))) {
      const dow = new Date(today + "T00:00:00").getDay();
      const mon = addDays(today, ((8 - dow) % 7) || 7);
      setRange(mon, addDays(mon, 6), "tuần tới"); strip(m[0]);
    }
    if ((m = n.match(/\b(hom nay|toi nay|chieu nay|sang nay|bay gio|luc nay)\b/))) { setRange(today, today, "hôm nay"); strip(m[0]); }
    if ((m = n.match(/\b(ngay kia|ngay mot)\b/))) { setRange(addDays(today, 2), addDays(today, 2), fmtDate(addDays(today, 2))); strip(m[0]); }
    if ((m = n.match(/\b(ngay mai|sang mai|toi mai|chieu mai|mai)\b/))) { setRange(addDays(today, 1), addDays(today, 1), "ngày mai"); strip(m[0]); }
    if ((m = n.match(/\b(?:thu|t) ?(hai|ba|tu|nam|sau|bay|[2-7])\b|\b(chu nhat|cn)\b/))) {
      const w = m[2] ? 0 : WD[m[1]];
      const dow = new Date(today + "T00:00:00").getDay();
      const d = addDays(today, (w - dow + 7) % 7);
      setRange(d, d, fmtDate(d)); strip(m[0]);
    }
    if ((m = n.match(/\b(\d{1,2}) ?[\/\-.] ?(\d{1,2})\b/))) {
      const d = "2026-" + pad(m[2]) + "-" + pad(m[1]);
      if (!isNaN(new Date(d + "T00:00:00"))) setRange(d, d, fmtDate(d));
      strip(m[0]);
    } else if ((m = n.match(/\bngay (\d{1,2})\b/))) {
      const d = "2026-12-" + pad(m[1]);
      setRange(d, d, fmtDate(d)); strip(m[0]);
    }

    // Bỏ cụm "đăng ký thi" trước khi dò "thi" (kỳ thi).
    const lowNoForm = low.replace(/đăng (ký|kí) thi/g, " ");
    const rawNoForm = raw.replace(/đăng (ký|kí) thi/gi, " ");
    const nNoForm = n.replace(/dang k[yi] thi/g, " ");
    const matchEnt = (e) => {
      if ((e.keys || []).some((re) => re.test(e === ENT.form ? n : nNoForm))) return "strong";
      if (hasMarks && (e.words || []).some((w) => wordRe(w).test(lowNoForm))) return "strong";
      if ((e.caseWords || []).some((w) => wordRe(w).test(rawNoForm))) return "strong";
      if (!hasMarks && (e.plain || []).some((re) => re.test(nNoForm))) return "strong";
      if ((e.weak || []).some((re) => re.test(n))) return "weak";
      return null;
    };
    const strong = [], weak = [];
    Object.keys(ENT).forEach((id) => {
      const r = matchEnt(ENT[id]);
      if (r === "strong") strong.push(id); else if (r === "weak") weak.push(id);
    });
    // "lịch thi"/"đi thi" thì không phải lịch trình chung.
    const ents = strong.length ? strong : weak;

    const intents = {
      schedule: /lich trinh|\blich\b|ke hoach|viec gi|lam gi|co gi|can lam|phai lam|nhung viec|cac viec|danh sach|tong quan|chuan bi|sap xep|agenda|todo|to do|deadline|viec nao|co viec|nhung gi/.test(n),
      changes: /thay doi|\bdoi\b|moi nhat|cap nhat|\blech\b|khac nhau|\bkhac\b|con dung|dung khong|dung chua|dung ko|chinh xac|chac chua|chac khong|kiem tra|doi chieu|\bsai\b|co gi moi/.test(n),
      unknown: /chua ro|khong ro|chua co han|thieu han|khong co han|chua biet han|ko ro/.test(n),
      source: /\banh\b|\bhinh\b|tim lai|\bnguon\b|tin nhan|\bemail\b|\bmail\b|ghi chu|\bnotes?\b|\bchup\b|bang chung/.test(n),
    };
    const STOP = new Set("toi minh co khong ko gi la cua va nao may khi nhu the thi cho voi o da chua can phai lam hay giup xem nhe a ah oi ban duoc ve trong nhung cac mot nay kia roi sao bao nhieu gio ngay hom den di len ra vao tu sau truoc luc vay day do con lai nua thu tim hoi biet the nao ai".split(" "));
    const tokens = Array.from(new Set(n.split(/[^a-z0-9.]+/).filter((w) => w.length >= 2 && !STOP.has(w))));
    return { raw, n, range, ents, intents, tokens };
  }

  /* ---------------- Tiện ích đối chiếu ---------------- */
  function info(list) {
    if (!list || !list.length) return null;
    const all = list.slice().sort((a, b) => SENT[b.src].localeCompare(SENT[a.src]));
    const newest = all[0];
    const older = all.filter((f) => f.v !== newest.v);
    return { newest, older, conflict: older.length > 0, all };
  }
  const L = {
    line: (h) => '<div class="ans-line">' + h + "</div>",
    warn: (h) => '<div class="ans-line warn">' + h + "</div>",
    ok: (h) => '<div class="ans-line ok">✓ ' + h + "</div>",
    muted: (h) => '<div class="ans-line muted">' + h + "</div>",
    infer: (h) => '<div class="ans-line infer"><span class="chip inferred">AI suy ra</span> ' + h + "</div>",
    unknown: (h) => '<div class="ans-line"><span class="chip unknown">Chưa rõ</span> ' + h + "</div>",
  };
  const block = (title, lines) =>
    '<div class="ans-block"><div class="ans-title">' + title + "</div>" + lines.join("") + "</div>";

  function makeAcc(ctx) {
    return { ctx, srcs: new Set(), tasks: new Set(), rems: new Set(), due: false,
      conflicts: new Set(), resolved: new Set(), stale: new Set(), mismatches: new Set(), related: new Set(), found: [],
      allowed: new Set() };
  }
  const sname = (acc, id) => esc((acc.ctx.sources[id] || {}).short || id);
  function conflictText(acc, inf, fmt) {
    return inf.older.map((f) => sname(acc, f.src) + " ghi " + fmt(f.v)).join(", ") +
      "; " + sname(acc, inf.newest.src) + " <i>(mới hơn)</i> ghi <b>" + fmt(inf.newest.v) + "</b>";
  }
  const addSrcs = (acc, e) => {
    (e.date || []).concat(e.time || [], e.notes || []).forEach((f) => acc.srcs.add(f.src));
    (e.srcs || []).forEach((s) => acc.srcs.add(s));
  };

  /* Danh sách việc đã theo nguồn mới nhất chưa (hạn, giờ, yêu cầu mới). */
  function matchesNewest(e, t) {
    if (!t) return false;
    const dI = info(e.date), tI = info(e.time);
    if (dI && t.date !== dI.newest.v) return false;
    if (tI && t.time !== tI.newest.v) return false;
    return !(e.notes || []).some((x) => x.reqKey && !t.details.some((d) => norm(d).includes(x.reqKey)));
  }
  /* Dòng nêu chỗ lệch: cảnh báo nếu danh sách chưa theo nguồn mới, chỉ ghi chú nếu đã theo. */
  function conflictLine(acc, id, resolved, html) {
    if (resolved) { acc.resolved.add(id); return L.muted(html + " — danh sách của bạn đã theo nguồn mới hơn."); }
    acc.conflicts.add(id);
    return L.warn(html);
  }

  /* So danh sách việc hiện tại với nguồn mới nhất. */
  function listLines(acc, id, e) {
    const t = acc.ctx.tasks[e.taskId];
    if (!t) return [];
    if (e.noDeadline) {
      if (t.date) return [L.ok("Danh sách của bạn: hạn " + esc(fmtDate(t.date)) + " (bạn tự đặt).")];
      acc.due = true;
      return [L.muted("Danh sách của bạn đang để “Chưa rõ hạn”.")];
    }
    const dI = info(e.date), tI = info(e.time);
    const diffs = [];
    if (dI && t.date !== dI.newest.v) diffs.push((e.kind === "deadline" ? "hạn " : "ngày ") + esc(t.date ? fmtDate(t.date) : "chưa có"));
    if (tI && t.time !== tI.newest.v) diffs.push("giờ " + esc(t.time || "chưa có"));
    (e.notes || []).filter((x) => x.reqKey).forEach((x) => {
      if (!t.details.some((d) => norm(d).includes(x.reqKey))) diffs.push("chưa có yêu cầu “" + esc(x.v.replace(/ \(.*\)$/, "")) + "”");
    });
    if (!diffs.length) return [L.ok("Danh sách việc của bạn đã khớp với nguồn mới nhất" + (t.userEdited ? " (bạn đã sửa)" : "") + ".")];
    if (t.userEdited && !dI.conflict && !(tI && tI.conflict)) {
      return [L.muted("Danh sách của bạn: " + diffs.join(", ") + " — bạn đã tự sửa, khác với nguồn.")];
    }
    acc.mismatches.add(id);
    return [L.warn("Danh sách việc của bạn đang ghi: " + diffs.join(", ") + " — <b>chưa khớp</b> nguồn mới nhất.")];
  }

  /* Báo thức có còn hợp với giờ của việc theo nguồn mới nhất không. */
  function alarmCheck(acc, rid) {
    const r = acc.ctx.reminders[rid], a = ALARMS[rid];
    if (!r || !a) return null;
    const e = ENT[a.entity], tI = info(e.time);
    const origEvent = e.time.find((f) => f.src === a.src).v;
    const origGap = toMin(origEvent) - toMin(a.orig);
    const ev = tI.newest.v;
    acc.rems.add(rid); acc.srcs.add(a.src);
    if (!r.active) return { stale: false, html: L.muted(ALARM() + esc(r.label) + ": bạn đã xóa nhắc này.") };
    const gap = toMin(ev) - toMin(r.time);
    const fine = gap > 0 && gap <= origGap + 60;
    if (fine) {
      return { stale: false, html: L.ok(ALARM() + "<b>" + esc(r.time) + "</b> " + esc(r.label) + " — trước " + a.what + " " + ev + " " + gapText(gap) + ".") };
    }
    acc.stale.add(rid);
    const basedOnOld = r.time === a.orig && origEvent !== ev;
    const why = basedOnOld
      ? "đặt theo " + a.what + " cũ " + origEvent + " (" + sname(acc, a.src) + "). Theo nguồn mới nhất, " + a.what + " là <b>" + ev + "</b>"
      : "theo nguồn mới nhất, " + a.what + " là <b>" + ev + "</b>";
    const rel = gap <= 0 ? "báo thức này <b>sau</b> " + a.what : "báo thức này sớm hơn " + gapText(gap);
    const suggested = fromMin(toMin(ev) - origGap);
    acc.allowed.add(suggested);
    const sugg = L.infer("Nếu giữ khoảng cách " + gapText(origGap) + " như cũ thì báo thức là <b>" + suggested + "</b>.");
    return {
      stale: true,
      html: L.warn(ALARM() + "<b>" + esc(r.time) + "</b> " + esc(r.label) + " — " + why + ", nên " + rel + ".") + sugg,
      short: L.warn(why.charAt(0).toUpperCase() + why.slice(1) + ", nên " + rel + ".") + sugg,
    };
  }

  /* ---------------- Khối trả lời theo mục ---------------- */
  function entityBlock(acc, id, opts) {
    opts = opts || {};
    const e = ENT[id];
    if (e.special === "alarm") return alarmBlock(acc);
    if (e.special === "menu") {
      acc.srcs.add("D6"); acc.found.push("ảnh thực đơn");
      return block("Ảnh thực đơn căn tin", [L.line("Ảnh chụp ngày 07/12 chỉ có thực đơn (cơm gà, bún bò, cơm chay…). Đây không phải việc cần làm, nên mình không đưa vào danh sách.")]);
    }
    addSrcs(acc, e);
    acc.found.push(e.topic);
    if (e.taskId) acc.tasks.add(e.taskId);
    const lines = [];
    const dI = info(e.date), tI = info(e.time);
    const resolved = matchesNewest(e, acc.ctx.tasks[e.taskId]);
    if (e.noDeadline) {
      lines.push(L.unknown("Không nguồn nào ghi hạn nộp — " + sname(acc, "D5") + " chỉ nói nộp ở phòng đào tạo. Mình không đoán hạn."));
    } else if (dI) {
      const lbl = e.kind === "deadline" ? "Hạn nộp: " : "Ngày: ";
      if (dI.conflict) lines.push(conflictLine(acc, id, resolved, "Các nguồn lệch nhau về " + (e.kind === "deadline" ? "hạn" : "ngày") + ": " + conflictText(acc, dI, fmtDate)));
      else lines.push(L.line(lbl + "<b>" + esc(fmtDate(dI.newest.v)) + "</b> · theo " + sname(acc, dI.newest.src)));
    }
    if (tI) {
      if (tI.conflict) lines.push(conflictLine(acc, id, resolved, "Các nguồn lệch nhau về giờ: " + conflictText(acc, tI, (v) => v)));
      else lines.push(L.line("Giờ: <b>" + esc(tI.newest.v) + "</b> · theo " + sname(acc, tI.newest.src)));
    }
    (e.notes || []).forEach((x) => {
      const txt = esc(x.v) + " · " + sname(acc, x.src);
      if (x.isNew) lines.push(resolved ? L.line("Mới: " + txt) : L.warn("Mới: " + txt));
      else if (x.unsure) lines.push(L.line(txt + ' <span class="chip unknown">' + esc(x.unsure) + "</span>"));
      else lines.push(L.line(txt));
    });
    if (e.dependsOn) {
      const p = info(ENT[e.dependsOn].time);
      if (p && p.conflict) lines.push(L.infer("Giờ bay đã đổi (" + p.older[0].v + " → " + p.newest.v + "), nhưng không nguồn nào ghi giờ mới cho mục này — bạn nên tự xem lại."));
      else lines.push(L.muted("Không thấy nguồn nào mới hơn về mục này."));
    } else if (!e.noDeadline && !(dI && dI.conflict) && !(tI && tI.conflict)) {
      lines.push(L.muted("Không thấy nguồn nào mới hơn về mục này."));
    }
    lines.push.apply(lines, listLines(acc, id, e));
    if (opts.related !== false) {
      const rel = relatedLines(acc, id);
      if (rel.length) lines.push('<div class="ans-sub">Mục liên quan</div>' + rel.join(""));
    }
    return block(esc(e.label), lines);
  }

  /* Mục bị kéo theo khi một việc đổi: báo thức gắn với việc và các việc phụ thuộc (nhận phòng, hẹn Minh phụ thuộc giờ bay). */
  function relatedLines(acc, id) {
    const e = ENT[id], rel = [];
    (e.alarms || []).forEach((rid) => { const c = alarmCheck(acc, rid); if (c) rel.push(c.html); });
    (e.related || []).forEach((rid) => {
      const r = ENT[rid], t = acc.ctx.tasks[r.taskId];
      addSrcs(acc, r); acc.tasks.add(r.taskId);
      const shown = t ? t.time : r.time[0].v;
      const moved = info(e.time);
      const flag = moved && moved.conflict && !(t && (t.userEdited || t.reviewed));
      if (flag) acc.related.add(rid);
      rel.push((flag ? L.infer : L.line)("<b>" + esc(shown) + "</b> " + esc(r.label) + " — " +
        (t && t.userEdited ? "bạn đã sửa" : t && t.reviewed ? "bạn đã xem và giữ nguyên"
          : "theo " + sname(acc, r.time[0].src) + ", không có nguồn mới" + (flag ? "; giờ bay đã đổi nên giờ này có thể không còn hợp" : ""))));
    });
    return rel;
  }

  function alarmBlock(acc) {
    acc.found.push("nhắc việc");
    const lines = Object.keys(ALARMS).map((rid) => { const c = alarmCheck(acc, rid); return c ? c.html : ""; });
    Object.values(acc.ctx.reminders).filter((r) => !ALARMS[r.id] && r.active).forEach((r) => {
      acc.rems.add(r.id);
      lines.push(L.line(ALARM() + "<b>" + esc(r.time) + "</b> " + esc(r.label) + " · " + esc(fmtDate(r.date))));
    });
    return block("Nhắc việc của bạn", lines);
  }

  /* ---------------- Lịch trình theo khoảng ngày ---------------- */
  function scheduleBlock(acc, range) {
    const ctx = acc.ctx, out = [];
    let count = 0;
    const days = [];
    for (let d = range.from; d <= range.to; d = addDays(d, 1)) days.push(d);
    days.forEach((day) => {
      const items = [];
      TASK_ENTS.forEach((id) => {
        const e = ENT[id], t = ctx.tasks[e.taskId];
        if (e.noDeadline) return;
        const dI = info(e.date), tI = info(e.time);
        const inSrc = (e.date || []).some((f) => f.v === day);
        const inList = t && t.date === day;
        if (!inSrc && !inList) return;
        addSrcs(acc, e);
        const sub = [];
        let struck = false;
        const resolved = matchesNewest(e, t);
        if (dI && dI.conflict) {
          if (!resolved) acc.tasks.add(e.taskId);
          if (dI.newest.v === day) sub.push(conflictLine(acc, id, resolved, "Hạn mới theo " + sname(acc, dI.newest.src) + "; " + dI.older.map((f) => sname(acc, f.src) + " ghi " + esc(fmtDate(f.v))).join(", ")));
          else if (inSrc && !inList) { struck = true; sub.push(conflictLine(acc, id, resolved, dI.older.filter((f) => f.v === day).map((f) => sname(acc, f.src)).join(", ") + " ghi hạn hôm nay, nhưng " + sname(acc, dI.newest.src) + " <i>(mới hơn)</i> nói lùi sang <b>" + esc(fmtDate(dI.newest.v)) + "</b>")); }
          else if (inSrc) sub.push(conflictLine(acc, id, resolved, dI.older.filter((f) => f.v === day).map((f) => sname(acc, f.src)).join(", ") + " ghi hạn hôm nay, nhưng " + sname(acc, dI.newest.src) + " <i>(mới hơn)</i> nói lùi sang <b>" + esc(fmtDate(dI.newest.v)) + "</b>"));
        }
        if (tI && tI.conflict) { if (!resolved) acc.tasks.add(e.taskId); sub.push(conflictLine(acc, id, resolved, conflictText(acc, tI, (v) => v))); }
        if (!struck && !resolved) (e.notes || []).filter((x) => x.isNew).forEach((x) => sub.push(L.warn("Mới: " + esc(x.v) + " · " + sname(acc, x.src))));
        if (e.dependsOn && !(t && t.userEdited)) {
          const p = info(ENT[e.dependsOn].time);
          if (p && p.conflict) { acc.tasks.add(e.taskId); sub.push(L.infer("Giờ bay đổi, không có nguồn mới cho giờ này — nên xem lại.")); }
        }
        if (t && !struck) {
          const want = { date: dI ? dI.newest.v : null, time: tI ? tI.newest.v : null };
          const diffs = [];
          if (want.date && t.date !== want.date) diffs.push(e.kind === "deadline" ? "hạn " + esc(fmtDate(t.date)) : "ngày " + esc(fmtDate(t.date)));
          if (want.time && t.time !== want.time) diffs.push("giờ " + esc(t.time));
          (e.notes || []).filter((x) => x.reqKey).forEach((x) => { if (!t.details.some((dd) => norm(dd).includes(x.reqKey))) diffs.push("chưa có phần biện luận"); });
          if (diffs.length && !(t.userEdited && !(dI && dI.conflict) && !(tI && tI.conflict))) { acc.mismatches.add(id); sub.push(L.muted("Danh sách của bạn đang ghi: " + diffs.join(", ") + ".")); }
          else if (t.userEdited) sub.push(L.muted("Bạn đã sửa mục này."));
          if (!inSrc && inList) sub.push(L.muted("Bạn đã đặt mục này vào ngày này."));
        }
        (e.notes || []).filter((x) => !x.isNew && !x.reqKey && id !== "report").forEach((x) => sub.push(L.muted(esc(x.v))));
        const time = e.kind === "deadline" ? "Hạn" : (tI ? tI.newest.v : (t && t.time) || "");
        const shownTime = (t && t.userEdited && t.time && !(tI && tI.conflict)) ? t.time : time;
        items.push({ key: e.kind === "deadline" ? "99:98" : shownTime, html:
          '<div class="ans-item' + (struck ? " struck" : "") + '"><span class="ans-time">' + esc(shownTime) + "</span><div><b>" + esc(e.label) + "</b>" + sub.join("") + "</div></div>" });
        if (!struck) count++;
      });
      // Việc bạn tự thêm (qua trợ lý hoặc app): không có nguồn để đối chiếu, chỉ liệt kê.
      Object.values(ctx.tasks).filter((t) => !ENT_TASK_IDS.has(t.id) && t.date === day).forEach((t) => {
        const shown = t.kind === "deadline" ? "Hạn" : t.time || "Cả ngày";
        items.push({ key: t.kind === "deadline" ? "99:98" : t.time || "99:97", html:
          '<div class="ans-item"><span class="ans-time">' + esc(shown) + "</span><div><b>" + esc(t.title) + "</b>" + L.muted("Bạn tự thêm — không có trong nguồn.") + "</div></div>" });
        count++;
      });
      Object.values(ctx.reminders).filter((r) => r.date === day).forEach((r) => {
        const c = ALARMS[r.id] ? alarmCheck(acc, r.id) : null;
        if (!r.active) { if (c) items.push({ key: r.time, html: '<div class="ans-item struck"><span class="ans-time">' + esc(r.time) + "</span><div>" + ALARM() + esc(r.label) + " — bạn đã xóa</div></div>" }); return; }
        acc.rems.add(r.id);
        const sub = c && c.stale ? c.short : r.userAdded ? L.muted("Bạn tự đặt.") : "";
        items.push({ key: r.time, html: '<div class="ans-item' + (c && c.stale ? " stale" : "") + '"><span class="ans-time">' + esc(r.time) + "</span><div>" + ALARM() + "<b>" + esc(r.label) + "</b>" + sub + "</div></div>" });
        count++;
      });
      items.sort((a, b) => a.key.localeCompare(b.key));
      out.push('<div class="ans-day"><div class="ans-day-h">' + esc(fmtDate(day)) + (day === acc.ctx.today ? " · hôm nay" : "") + "</div>" +
        (items.length ? items.map((i) => i.html).join("") : '<div class="ans-line muted">Không có việc hay nhắc nào.</div>') + "</div>");
    });
    const t5 = ctx.tasks.T5;
    let tail = "";
    if (t5 && !t5.date && days.length > 1) {
      acc.srcs.add("D5"); acc.tasks.add("T5"); acc.due = true;
      tail = '<div class="ans-day"><div class="ans-day-h">Chưa rõ hạn</div><div class="ans-item"><span class="ans-time">?</span><div><b>' + esc(t5.title) + "</b>" +
        L.unknown("Ảnh thông báo không ghi hạn — mình không đoán.") + "</div></div></div>";
    }
    acc.found.push(count + " mục trong " + range.label);
    return { html: out.join("") + tail, count };
  }

  /* ---------------- Tìm toàn văn trong nguồn ---------------- */
  function corpus(s) {
    return [s.title, s.subject, s.from, s.sender, s.body, s.ocr, (s.lines || []).join("\n"), s.preview]
      .filter(Boolean).join("\n").replace(/<[^>]+>/g, "").replace(/\[\[|\]\]/g, "");
  }
  function fullText(acc, tokens) {
    const hits = [];
    Object.keys(acc.ctx.sources).forEach((id) => {
      const s = acc.ctx.sources[id], text = corpus(s), nt = norm(text);
      const matched = tokens.filter((tk) => (tk.length >= 3 || /\d/.test(tk)) && nt.includes(tk));
      if (!matched.length) return;
      const lines = s.kind === "message"
        ? [s.sender + ": " + s.body]
        : text.split("\n").filter((ln) => matched.some((tk) => norm(ln).includes(tk))).slice(0, 3);
      hits.push({ id, score: matched.length, lines, matched });
    });
    hits.sort((a, b) => b.score - a.score);
    return hits.filter((h) => h.score === hits[0].score);
  }

  function sourceCards(acc, ids) {
    return '<div class="ans-srcs">' + ids.map((id) => {
      const s = acc.ctx.sources[id];
      if (!s) return "";
      acc.srcs.add(id);
      return '<button class="ans-src" data-action="open-source" data-id="' + id + '">' +
        (s.thumb ? '<img src="' + esc(s.thumb) + '" alt="">' : '<span class="ic">' + ico(s.kind) + "</span>") +
        "<span><small>" + esc(s.app) + " · " + esc(s.when) + "</small><b>" + esc(s.preview) + "</b></span></button>";
    }).join("") + "</div>";
  }

  /* Các hàm bên dưới được assistant.js dùng lại làm "công cụ" chỉ-đọc (xem assistant.js). */
  const API = {
    parse, norm, esc, fmtDate, addDays, toMin, fromMin, gapText,
    SENT, ENT, TASK_ENTS, ALARMS, L, block, info, makeAcc, sname, addSrcs, relatedLines, listLines,
    matchesNewest, entityBlock, alarmBlock, alarmCheck, scheduleBlock, fullText, sourceCards, corpus,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else root.GomResearch = API;
})(typeof window !== "undefined" ? window : this);
