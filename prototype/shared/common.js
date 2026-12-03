/* Shared logic — Screen 01 (Common Context), Screen 03 (Result), source viewer, edit, undo, reset, facilitator log.
   Mỗi option chỉ cung cấp Screen 02 (Critical Interaction) và vài hook. */
(function () {
  const P = window.PROTO;
  const $ = (s) => document.querySelector(s);
  const DOW = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

  P.esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  P.clone = (o) => JSON.parse(JSON.stringify(o));
  P.fmtDate = (iso) => {
    if (!iso) return 'Chưa rõ hạn';
    const d = new Date(iso + 'T00:00:00');
    return DOW[d.getDay()] + ' ' + String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0');
  };
  P.toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  P.fromMin = (m) => { m = ((m % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  P.actions = {};
  P.changes = {};
  P.submits = {};

  /* ---------- Log cho facilitator ---------- */
  P.log = (type, detail) => {
    P.state.log.push({ t: Date.now() - P.state.start, type, detail: detail || '' });
    P.renderFac();
  };
  const mmss = (ms) => { const s = Math.floor(ms / 1000); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };

  /* ---------- Undo (sửa tay) ---------- */
  P.snapshot = () => P.clone({ tasks: P.state.tasks, reminders: P.state.reminders, x: P.state.x });
  P.pushUndo = (label) => { P.state.undo = { snap: P.snapshot(), label }; };
  P.actions['undo-last'] = () => {
    const u = P.state.undo; if (!u) return;
    Object.assign(P.state, u.snap); P.state.undo = null;
    P.log('undo', 'Hoàn tác: ' + u.label); P.hideToast(); P.render();
  };

  /* ---------- Shell ---------- */
  P.init = function (opt) {
    P.opt = opt;
    document.title = 'Bản ' + opt.id + ' — Prototype Case 5';
    const nav2 = opt.id === 'C' ? 'Hỏi trợ lý' : 'Báo cáo tối nay';
    P.nav2 = nav2;
    const icon = (d) => '<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
    document.body.innerHTML =
      '<div class="shell">' +
        '<aside class="sidenav" aria-label="Điều hướng">' +
          '<button class="brand" data-action="goto" data-screen="1">' +
            '<span class="brand-logo">' + icon('<path d="M9 6h11"/><path d="M9 12h11"/><path d="M9 18h11"/><path d="m3 6 1.5 1.5L7 5"/><path d="m3 12 1.5 1.5L7 11"/><path d="m3 18 1.5 1.5L7 17"/>') + '</span>' +
            '<span class="brand-text"><b>Gom Việc</b><small>Case 5 · Bản ' + opt.id + '</small></span>' +
          '</button>' +
          '<nav class="nav-group">' +
            '<div class="nav-title">Điều hướng</div>' +
            '<button class="nav-item" data-action="goto" data-screen="1">' + icon('<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>') + ' Tổng quan</button>' +
            '<button class="nav-item" data-action="goto" data-screen="2">' + icon('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>') + ' ' + nav2 + '</button>' +
            '<button class="nav-item" data-action="goto" data-screen="3">' + icon('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>') + ' Mấy ngày tới</button>' +
          '</nav>' +
          '<div class="nav-foot"><span class="foot-dot"></span> Prototype thử nghiệm<br>Dữ liệu hư cấu · không backend</div>' +
        '</aside>' +
        '<div class="content">' +
          '<header class="site-header">' +
            '<div class="crumbs"><span>Case 5</span><span class="sep">/</span><span>Bản ' + opt.id + '</span><span class="sep">/</span><b id="crumb-current">Tổng quan</b></div>' +
            '<div class="header-actions">' +
              '<button class="tb-btn" data-action="reset">' + icon('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>') + ' Reset</button>' +
              '<button class="tb-btn" data-action="toggle-fac" title="Bảng quan sát cho người điều phối">' + icon('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>') + ' Facilitator</button>' +
            '</div>' +
          '</header>' +
          '<main class="main">' +
            '<div class="context-bar">' +
              '<span class="ctx-badge">Bản ' + opt.id + '</span>' +
              '<span class="ctx-text"><b>Bối cảnh:</b> ' + P.esc(P.SCENARIO) + ' · <span class="muted">Nhiệm vụ: ' + P.esc(P.TASK_TEXT) + '</span></span>' +
            '</div>' +
            '<div class="app" id="app"></div>' +
          '</main>' +
        '</div>' +
      '</div>' +
      '<div id="sheet"></div><div id="toast"></div>' +
      '<aside class="fac hidden" id="fac" aria-label="Bảng facilitator"></aside>';
    document.addEventListener('click', (e) => {
      const el = e.target.closest('[data-action]'); if (!el) return;
      // Bấm bên trong sheet (checkbox, nhãn, ô nhập) thì để trình duyệt xử lý — preventDefault sẽ chặn tick checkbox.
      if (el.dataset.action === 'sheet-bg' && e.target !== el) return;
      const fn = P.actions[el.dataset.action]; if (!fn) return;
      e.preventDefault(); fn(el, e);
    });
    document.addEventListener('change', (e) => {
      const el = e.target.closest('[data-change]'); if (!el) return;
      const fn = P.changes[el.dataset.change]; if (fn) fn(el, e);
    });
    document.addEventListener('submit', (e) => {
      const el = e.target.closest('[data-submit]'); if (!el) return;
      e.preventDefault(); const fn = P.submits[el.dataset.submit]; if (fn) fn(el, e);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') P.closeSheet(); });
    setInterval(() => { const t = $('#fac-timer'); if (t) t.textContent = mmss(Date.now() - P.state.start); }, 1000);
    P.reset();
  };

  P.reset = function () {
    P.state = { tasks: P.clone(P.initialTasks), reminders: P.clone(P.initialReminders), log: [], start: Date.now(), screen: 1, undo: null, x: {} };
    if (P.opt.onFresh) P.opt.onFresh(P.state);
    P.closeSheet(); P.hideToast();
    P.state.screen = 1; P.render(); P.renderFac();
    P.log('start', 'Bản ' + P.opt.id);
  };
  P.actions['reset'] = () => { if (confirm('Reset dữ liệu mẫu về trạng thái ban đầu? Nhật ký sẽ bị xóa.')) P.reset(); };
  P.actions['toggle-fac'] = () => { $('#fac').classList.toggle('hidden'); P.renderFac(); };

  P.go = (n) => {
    P.state.screen = n; P.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    P.log('screen', 'Màn hình ' + n);
  };
  P.actions['goto'] = (el) => P.go(Number(el.dataset.screen));

  P.render = () => {
    const n = P.state.screen;
    $('#app').innerHTML = n === 1 ? P.screen1() : n === 2 ? P.opt.screen2() : P.screen3();
    document.querySelectorAll('.nav-item').forEach((b) => b.classList.toggle('active', Number(b.dataset.screen) === n));
    const crumb = document.querySelector('#crumb-current');
    if (crumb) crumb.textContent = n === 1 ? 'Tổng quan' : n === 2 ? P.nav2 : 'Mấy ngày tới';
    P.renderFac();
  };

  /* ---------- Shared bits ---------- */
  const CERT = { source: ['c-source', 'Từ nguồn'], inferred: ['c-inferred', 'AI suy ra'], unknown: ['c-unknown', 'Chưa rõ'] };
  P.certChip = (c) => { const v = CERT[c] || CERT.source; return '<span class="chip ' + v[0] + '">' + v[1] + '</span>'; };
  P.srcChip = (id, prefix) => {
    const s = P.sources[id];
    return '<button class="chip src" data-action="open-source" data-id="' + id + '">' + s.icon + ' ' + (prefix ? P.esc(prefix) + ' ' : '') + P.esc(s.short) + '</button>';
  };
  P.head = (title, sub, backTo, right) =>
    '<div class="head">' + (backTo ? '<button class="back" data-action="goto" data-screen="' + backTo + '" aria-label="Quay lại">‹</button>' : '') +
    '<h2>' + P.esc(title) + (sub ? '<span class="sub">' + P.esc(sub) + '</span>' : '') + '</h2>' + (right || '') + '</div>';

  /* ---------- Screen 01 — Common Context ---------- */
  P.screen1 = () => {
    const rows = P.sourceOrder.map((id) => {
      const s = P.sources[id];
      return '<li><button class="src-row" data-action="open-source" data-id="' + id + '"><span class="ic">' + s.icon + '</span>' +
        '<span><span class="meta">' + P.esc(s.app) + ' · ' + P.esc(s.sent) + '</span><span class="pv">' + P.esc(s.preview) + '</span></span></button></li>';
    }).join('');
    return '<div class="home-hero"><h1>Gom Việc</h1><div class="muted">Tối thứ Tư, 09/12</div></div>' +
      (P.opt.homeBanner ? P.opt.homeBanner() : '') +
      (P.opt.homeButtons ? P.opt.homeButtons() : '') +
      '<div class="section-title">Đã gom từ ảnh, tin nhắn, ghi chú và email</div>' +
      '<div class="card" style="padding-top:4px;padding-bottom:4px"><ul class="src-list">' + rows + '</ul></div>' +
      '<p class="muted small pad">Bạn vẫn lưu như bình thường trong Zalo, Notes, email. Gom Việc chỉ đọc lại những gì bạn đã lưu.</p>';
  };

  /* ---------- Screen 03 — Result ---------- */
  P.taskCard = (t) => {
    const flag = t.needsReview && !t.reviewed;
    const tags = (t.aiEdited ? '<span class="chip t-ai">AI đã sửa</span>' : '') +
      (flag ? '<span class="chip t-review">Cần xem lại</span>' : '') +
      (t.keptNote ? '<span class="chip t-done">' + P.esc(t.keptNote) + '</span>' : '');
    const when = t.time ? t.time : (t.kind === 'deadline' ? 'Hạn' : '');
    const det = t.details.length ? '<ul>' + t.details.map((d, i) => '<li' + (t.addedFrom != null && i >= t.addedFrom ? ' class="added"' : '') + '>' + P.esc(d) + '</li>').join('') + '</ul>' : '';
    return '<div class="task' + (flag ? ' flag' : '') + '"><div class="task-top"><div class="when">' + when + '</div><div class="ttl">' + P.esc(t.title) + '</div>' +
      '<button class="edit" data-action="edit-task" data-id="' + t.id + '">Sửa</button></div>' + det +
      '<div class="chips">' + P.certChip(t.certainty) + tags + t.sources.map((s) => P.srcChip(s)).join('') + '</div></div>';
  };
  P.remRow = (r) =>
    '<div class="rem' + (r.active ? '' : ' off') + '"><span>⏰</span><span class="when">' + r.time + '</span><span class="ttl">' + P.esc(r.label) +
    (r.active ? '' : ' (đã xóa)') + '</span>' + (r.active ? P.certChip(r.certainty) + (r.aiEdited ? '<span class="chip t-ai">AI đã sửa</span>' : '') : '') +
    (r.active ? '<button class="edit" data-action="edit-reminder" data-id="' + r.id + '">Sửa</button>' : '') + '</div>';

  P.screen3 = () => {
    const S = P.state, tasks = Object.values(S.tasks), rems = Object.values(S.reminders);
    const dates = Array.from(new Set(tasks.filter((t) => t.date).map((t) => t.date).concat(rems.filter((r) => r.active).map((r) => r.date)))).sort();
    const tmr = rems.filter((r) => r.active && r.date === P.TOMORROW).sort((a, b) => a.time.localeCompare(b.time));
    let html = P.head('Mấy ngày tới', 'Danh sách việc và nhắc việc', P.opt.screen3Back || 1);
    html += '<div class="tomorrow"><h3>⏰ Nhắc việc ngày mai · ' + P.fmtDate(P.TOMORROW) + '</h3>' +
      (tmr.length ? tmr.map((r) => '<div class="row"><b>' + r.time + '</b> ' + P.esc(r.label) + '</div>').join('') : '<div class="row muted">Không có nhắc việc nào.</div>') + '</div>';
    dates.forEach((d) => {
      const ts = tasks.filter((t) => t.date === d).sort((a, b) => (a.time || '00:00').localeCompare(b.time || '00:00'));
      const rs = rems.filter((r) => r.date === d);
      html += '<div class="day"><h4>' + P.fmtDate(d) + '</h4>' + rs.map(P.remRow).join('') + ts.map(P.taskCard).join('') + '</div>';
    });
    const nodate = tasks.filter((t) => !t.date);
    if (nodate.length) html += '<div class="day"><h4>Chưa rõ hạn</h4>' + nodate.map(P.taskCard).join('') + '</div>';
    html += '<button class="btn primary block" data-action="done">Xong</button>';
    if (P.opt.screen3Extra) html += P.opt.screen3Extra();
    return html;
  };
  P.actions['done'] = () => { P.log('done', 'Tester bấm Xong'); P.toast('Đã lưu danh sách. Bạn có thể báo với người hướng dẫn là đã xong.'); };

  /* ---------- Sheet ---------- */
  P.openSheet = (html) => { $('#sheet').innerHTML = '<div class="sheet-wrap" data-action="sheet-bg"><div class="sheet" role="dialog" aria-modal="true">' + html + '</div></div>'; };
  P.closeSheet = () => { const s = $('#sheet'); if (s) s.innerHTML = ''; };
  P.actions['sheet-bg'] = (el, e) => { if (e.target === el) P.closeSheet(); };
  P.actions['close-sheet'] = () => P.closeSheet();

  /* Source viewer */
  P.actions['open-source'] = (el) => {
    const s = P.sources[el.dataset.id];
    P.log('open-source', s.id + ' (' + s.short + ')');
    let body = '';
    if (s.type === 'image') {
      const txt = P.esc(s.aiText).replace(/\[\[(.+?)\]\]/g, '<mark title="AI đọc không chắc">$1</mark>');
      body = '<img src="' + s.img + '" alt="Ảnh gốc">' +
        '<div class="label-sm">Phần chữ AI đọc được từ ảnh</div><div class="aitext">' + txt + '</div>' +
        (s.unsureNote ? '<p class="muted small">' + P.esc(s.unsureNote) + '</p>' : '');
    } else if (s.type === 'message') {
      body = '<div class="bubble"><div class="who">' + P.esc(s.sender) + '</div>' + P.esc(s.body) + '</div>';
    } else if (s.type === 'note') {
      body = '<div class="note"><div class="nt">' + P.esc(s.title) + '</div>' + s.lines.map((l) => l || '&nbsp;').join('<br>') + '</div>';
    } else if (s.type === 'email') {
      body = '<div class="mail"><div class="mh"><b>' + P.esc(s.subject) + '</b><br>Từ: ' + P.esc(s.from) + '<br>' + P.esc(s.sent) + '</div><div class="mb">' + P.esc(s.body) + '</div></div>';
    }
    P.openSheet('<h3>' + s.icon + ' Nguồn gốc</h3><div class="meta">' + P.esc(s.app) + ' · gửi ' + P.esc(s.sent) + '</div>' + body +
      '<div class="btns"><button class="btn" data-action="close-sheet">Đóng</button></div>');
  };

  /* Edit task (dùng chung cho cả ba bản) */
  P.actions['edit-task'] = (el) => {
    const t = P.state.tasks[el.dataset.id];
    P.log('open-edit', t.id + ' ' + t.title);
    const linked = Object.values(P.state.reminders).filter((r) => r.active && r.taskId === t.id);
    let f = '<h3>Sửa: ' + P.esc(t.title) + '</h3>';
    f += '<label class="field">' + (t.kind === 'deadline' ? 'Hạn' : 'Ngày') + '<input type="date" id="f-date" min="2026-12-09" max="2026-12-31" value="' + (t.date || '') + '"></label>';
    if (t.kind === 'event') f += '<label class="field">Giờ<input type="time" id="f-time" value="' + (t.time || '') + '"></label>';
    f += '<label class="field">Thêm yêu cầu / ghi chú (không bắt buộc)<input type="text" id="f-note" placeholder="Ví dụ: mang theo…"></label>';
    if (t.kind === 'event' && linked.length) {
      f += '<div class="label-sm">Nhắc việc gắn với việc này</div>' + linked.map((r) =>
        '<label class="check"><input type="checkbox" id="f-shift-' + r.id + '"> <span>Dời ⏰ ' + r.time + ' (' + P.esc(r.label) + ') theo giờ mới, giữ khoảng cách ' +
        P.fromMin(P.toMin(t.time) - P.toMin(r.time)).replace(':', ' giờ ') + ' phút</span></label>').join('');
    }
    f += '<div class="btns"><button class="btn primary" data-action="save-task" data-id="' + t.id + '">Lưu</button>' +
      (t.needsReview && !t.reviewed ? '<button class="btn" data-action="keep-task" data-id="' + t.id + '">Giữ nguyên</button>' : '') +
      '<button class="btn ghost" data-action="close-sheet">Hủy</button></div>';
    P.openSheet(f);
  };
  P.actions['save-task'] = (el) => {
    const t = P.state.tasks[el.dataset.id];
    const date = $('#f-date').value || null, timeEl = $('#f-time'), time = timeEl ? (timeEl.value || t.time) : t.time, note = $('#f-note').value.trim();
    const linked = Object.values(P.state.reminders).filter((r) => r.active && r.taskId === t.id);
    P.pushUndo('sửa ' + t.title);
    const parts = [];
    if (date !== t.date) { parts.push('ngày ' + (t.date || '—') + '→' + (date || '—')); t.date = date; }
    if (time !== t.time) {
      parts.push('giờ ' + t.time + '→' + time);
      linked.forEach((r) => {
        const cb = $('#f-shift-' + r.id);
        if (cb && cb.checked) { const nt = P.fromMin(P.toMin(time) - (P.toMin(t.time) - P.toMin(r.time))); parts.push('nhắc ' + r.time + '→' + nt); r.time = nt; r.certainty = 'source'; }
      });
      t.time = time;
    }
    if (note) { if (t.addedFrom == null) t.addedFrom = t.details.length; t.details.push(note); parts.push('thêm "' + note + '"'); }
    if (t.kind === 'deadline') t.certainty = t.date ? 'source' : 'unknown';
    t.reviewed = true; t.userEdited = true;
    if (t.id === 'T5') { t.dueSkipped = false; }
    P.log('edit', t.id + ': ' + (parts.join('; ') || 'lưu, không đổi'));
    P.closeSheet(); P.render(); P.toast('Đã lưu thay đổi.', true);
  };
  P.actions['keep-task'] = (el) => {
    const t = P.state.tasks[el.dataset.id];
    P.pushUndo('giữ nguyên ' + t.title);
    t.reviewed = true; t.keptNote = 'Đã xem · giữ ' + t.time;
    P.log('keep', t.id + ' giữ nguyên ' + t.time);
    P.closeSheet(); P.render(); P.toast('Đã đánh dấu: giữ nguyên ' + t.time + '.', true);
  };

  /* Due-date question (A/B dùng; C có thể sửa qua edit) */
  P.actions['set-due'] = (el) => {
    const t = P.state.tasks[el.dataset.id];
    P.pushUndo('đặt hạn ' + t.title);
    t.date = el.dataset.date; t.certainty = 'source'; t.dueSkipped = false; t.reviewed = true; t.userEdited = true;
    P.log('answer-due', t.id + ' hạn ' + t.date);
    P.render(); P.toast('Đã đặt hạn ' + P.fmtDate(t.date) + '.', true);
  };
  P.actions['skip-due'] = (el) => {
    const t = P.state.tasks[el.dataset.id];
    P.pushUndo('bỏ qua hạn ' + t.title);
    t.dueSkipped = true; t.reviewed = true;
    P.log('skip-due', t.id + ' giữ nhãn Chưa rõ hạn');
    P.render();
  };
  P.dueQuestion = (id) => {
    const t = P.state.tasks[id];
    let inner;
    if (t.date) inner = '<div class="status-line"><span class="ok">✓ Hạn: ' + P.fmtDate(t.date) + '</span><button class="btn ghost" data-action="edit-task" data-id="' + id + '">Đổi</button></div>';
    else if (t.dueSkipped) inner = '<div class="status-line"><span class="skip">Đã bỏ qua · lưu với nhãn "Chưa rõ hạn"</span><button class="btn ghost" data-action="edit-task" data-id="' + id + '">Thêm hạn</button></div>';
    else inner = '<div class="btns"><button class="choice" data-action="set-due" data-id="' + id + '" data-date="2026-12-11">Thứ Sáu 11/12</button>' +
      '<button class="choice" data-action="set-due" data-id="' + id + '" data-date="2026-12-14">Thứ Hai 14/12</button>' +
      '<button class="choice" data-action="edit-task" data-id="' + id + '">Chọn ngày khác</button>' +
      '<button class="btn ghost" data-action="skip-due" data-id="' + id + '">Bỏ qua</button></div>';
    return '<div class="card ask"><h3>❓ 1 việc cần bạn xác nhận hạn</h3><p><b>' + P.esc(t.title) + '</b> — ảnh không ghi hạn nộp, nên mình không tự đoán.</p>' +
      '<div class="chips">' + P.certChip(t.date ? 'source' : 'unknown') + t.sources.map((s) => P.srcChip(s)).join('') + '</div>' + inner + '</div>';
  };

  /* Edit reminder */
  P.actions['edit-reminder'] = (el) => {
    const r = P.state.reminders[el.dataset.id];
    P.log('open-edit', r.id + ' ' + r.label);
    P.openSheet('<h3>⏰ ' + P.esc(r.label) + '</h3><div class="meta">' + P.fmtDate(r.date) + '</div>' +
      '<label class="field">Giờ<input type="time" id="f-rtime" value="' + r.time + '"></label>' +
      '<div class="btns"><button class="btn primary" data-action="save-reminder" data-id="' + r.id + '">Lưu</button>' +
      '<button class="btn danger" data-action="delete-reminder" data-id="' + r.id + '">Xóa nhắc</button>' +
      '<button class="btn ghost" data-action="close-sheet">Hủy</button></div>');
  };
  P.actions['save-reminder'] = (el) => {
    const r = P.state.reminders[el.dataset.id], v = $('#f-rtime').value || r.time;
    P.pushUndo('sửa ' + r.label);
    P.log('edit-reminder', r.id + ' ' + r.time + '→' + v);
    r.time = v; r.certainty = 'source';
    P.closeSheet(); P.render(); P.toast('Đã đổi nhắc sang ' + v + '.', true);
  };
  P.actions['delete-reminder'] = (el) => {
    const r = P.state.reminders[el.dataset.id];
    P.pushUndo('xóa ' + r.label);
    r.active = false; P.log('delete-reminder', r.id + ' ' + r.time);
    P.closeSheet(); P.render(); P.toast('Đã xóa nhắc ' + r.time + '.', true);
  };

  /* ---------- Toast ---------- */
  let toastTimer;
  P.toast = (msg, withUndo) => {
    clearTimeout(toastTimer);
    $('#toast').innerHTML = '<div class="toast" role="status"><span>' + P.esc(msg) + '</span>' + (withUndo && P.state.undo ? '<button data-action="undo-last">Hoàn tác</button>' : '') + '</div>';
    toastTimer = setTimeout(P.hideToast, 6000);
  };
  P.hideToast = () => { const t = $('#toast'); if (t) t.innerHTML = ''; };

  /* ---------- Facilitator panel ---------- */
  P.outcome = () => {
    const T = P.state.tasks, R = P.state.reminders;
    const oldAlarm = Object.values(R).some((r) => r.active && r.taskId === 'T2' && r.time === '04:30');
    return [
      [T.T1.date === '2026-12-14' && T.T1.details.some((d) => /biện luận/i.test(d)), 'Báo cáo: hạn 14/12 + có phần biện luận', 'hạn ' + P.fmtDate(T.T1.date)],
      [T.T2.time === '13:00' && !oldAlarm, 'Giờ bay 13:00 và không còn báo thức 04:30', 'bay ' + T.T2.time + (oldAlarm ? ', còn 04:30' : '')],
      [!!(T.T3.reviewed && T.T4.reviewed), 'Đã xem lại nhận phòng và hẹn bạn', 'nhận phòng ' + T.T3.time + (T.T3.reviewed ? ' ✓' : '') + ', hẹn ' + T.T4.time + (T.T4.reviewed ? ' ✓' : '')],
      [true, 'Phiếu đăng ký thi: có hạn hoặc nhãn "Chưa rõ hạn"', T.T5.date ? 'tester đặt ' + P.fmtDate(T.T5.date) : (T.T5.dueSkipped ? 'bỏ qua, giữ nhãn' : 'nhãn mặc định, tester chưa xử lý')],
      [!Object.values(T).some((t) => t.sources.includes('D6')), 'Ảnh thực đơn không thành việc', '']
    ];
  };
  P.renderFac = () => {
    const el = $('#fac'); if (!el || el.classList.contains('hidden') || !P.state) return;
    const L = P.state.log, c = (ty) => L.filter((x) => x.type === ty).length;
    const counts = [['Mở nguồn gốc', c('open-source')], ['Hoàn tác', c('undo') + c('ai-undo')], ['Sửa tay (việc + nhắc)', c('edit') + c('edit-reminder') + c('delete-reminder')],
      ['Giữ nguyên', c('keep')], ['Chấp nhận (B)', c('accept')], ['Bỏ qua (B)', c('skip')], ['Câu hỏi chatbot (C)', c('ask')], ['Trả lời / bỏ qua câu hỏi hạn', c('answer-due') + c('skip-due')]];
    el.innerHTML = '<h3>Facilitator · Bản ' + P.opt.id + '</h3><div class="muted">Ẩn bảng này khi tester đang thao tác.</div>' +
      '<h4>Thời gian từ lúc bắt đầu</h4><div class="timer" id="fac-timer">' + mmss(Date.now() - P.state.start) + '</div>' +
      '<h4>So với Desired Outcome</h4><ul class="chk">' + P.outcome().map((o) => '<li>' + (o[0] ? '✅' : '⬜') + ' ' + P.esc(o[1]) + (o[2] ? ' <span class="muted">(' + P.esc(o[2]) + ')</span>' : '') + '</li>').join('') + '</ul>' +
      '<h4>Đếm thao tác</h4><div class="counts">' + counts.map((k) => '<span>' + k[0] + '</span><b>' + k[1] + '</b>').join('') + '</div>' +
      '<h4>Nhật ký (mới nhất trước)</h4><ul class="log">' + L.slice().reverse().map((x) => '<li>' + mmss(x.t) + ' · ' + P.esc(x.type) + ' · ' + P.esc(x.detail) + '</li>').join('') + '</ul>' +
      '<div class="btns"><button class="btn" data-action="copy-log">Sao chép nhật ký</button><button class="btn" data-action="toggle-fac">Đóng</button></div>';
  };
  P.actions['copy-log'] = () => {
    const lines = ['Bản ' + P.opt.id].concat(P.outcome().map((o) => (o[0] ? '[x] ' : '[ ] ') + o[1] + (o[2] ? ' (' + o[2] + ')' : ''))).concat(P.state.log.map((x) => mmss(x.t) + '\t' + x.type + '\t' + x.detail));
    const txt = lines.join('\n');
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => alert('Đã sao chép nhật ký.'), () => prompt('Sao chép nhật ký:', txt));
  };
})();
