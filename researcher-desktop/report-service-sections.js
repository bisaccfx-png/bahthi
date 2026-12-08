// ============================================================================
// DEDICATED RESEARCHER SECTIONS FOR THE STUDENT REPORT SERVICE ONLY
// 1. تقارير الطلاب (reports-list)
// 2. قوالب الجامعات والغلاف (reports-templates)
// 3. برومبت Gemini و ChatGPT (reports-prompts)
// ============================================================================

const DEFAULT_PROMPT_TEMPLATE = `اكتب لي تقريراً جامعياً منظماً باللغة العربية الفصحى{department} حول:
«{topic}»

شروط التنسيق:
1. ابدأ مباشرة بعنوان التقرير بصيغة (# العنوان) بدون أي مقدمات ترحيبية أو خاتمة محادثة.
2. قسّم التقرير إلى: المقدمة، المحاور الأساسية، الخاتمة، والمصادر.
3. استخدم فقرات واضحة ونقاطاً منظمة بدون رموز تعبيرية.
4. أضف 3 إلى 5 مصادر علمية في النهاية.`;

const REPORT_STATUS_META = {
  new: { label: "جديد", cls: "badge-purple" },
  reviewed: { label: "تمت المراجعة", cls: "badge-emerald" },
  archived: { label: "مؤرشف", cls: "badge-blue" },
};

const FORMAT_LABELS = {
  pdf: { label: "PDF", cls: "badge-blue" },
  docx: { label: "Word", cls: "badge-emerald" },
  draft: { label: "مسودة", cls: "badge-amber" },
};

function esc(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtDate(iso) {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("ar-IQ", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return String(iso).slice(0, 16);
  }
}

export function getReportServiceCounts(reports = [], settings = null) {
  const total = reports.length;
  const newCount = reports.filter((r) => r.status === "new").length;
  const reviewedCount = reports.filter((r) => r.status === "reviewed").length;
  const archivedCount = reports.filter((r) => r.status === "archived").length;
  const pdfCount = reports.filter((r) => r.export_format === "pdf").length;
  const docxCount = reports.filter((r) => r.export_format === "docx").length;
  const presetsCount = Array.isArray(settings?.university_presets) ? settings.university_presets.length : 0;
  return { total, newCount, reviewedCount, archivedCount, pdfCount, docxCount, presetsCount };
}

// ============================================================================
// SECTION 1: تقارير الطلاب (reports-list)
// ============================================================================
export function renderReportsListScreen({ state, icon, renderShell }) {
  const reports = state.studentReports || [];
  const c = getReportServiceCounts(reports, state.reportStudioSettings);
  const filter = state.reportStatusFilter || "all";
  const q = (state.reportSearchQuery || "").trim().toLowerCase();

  const filtered = reports.filter((r) => {
    if (filter !== "all" && r.status !== filter) return false;
    if (!q) return true;
    const hay = [
      r.report_code,
      r.title_ar,
      r.title_en,
      r.student_name,
      r.university_college,
      r.department,
      r.supervisor_name,
      r.student?.full_name,
    ].filter(Boolean).join(" ").toLowerCase();
    return hay.includes(q);
  });

  const html = `
    <div class="page-head">
      <div>
        <h1 class="h1">تقارير الطلاب</h1>
        <p class="sub">كل التقارير اللي يجهّزوها الطلاب من خدمة «سوّي تقريرك» تصل هنانا بشكل فوري.</p>
      </div>
      <div class="row" style="gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-outline" data-screen="reports-templates">قوالب الجامعات والغلاف</button>
        <button type="button" class="btn btn-outline" data-screen="reports-prompts">برومبت الذكاء الاصطناعي</button>
      </div>
    </div>

    <div class="rs-kpi-grid">
      <div class="card rs-kpi-card">
        <div class="sub">إجمالي التقارير</div>
        <div class="rs-kpi-val tabular">${c.total}</div>
      </div>
      <div class="card rs-kpi-card">
        <div class="sub">تقارير جديدة</div>
        <div class="rs-kpi-val tabular" style="color:var(--purple);">${c.newCount}</div>
      </div>
      <div class="card rs-kpi-card">
        <div class="sub">حفظ PDF</div>
        <div class="rs-kpi-val tabular" style="color:var(--blue);">${c.pdfCount}</div>
      </div>
      <div class="card rs-kpi-card">
        <div class="sub">تنزيل Word</div>
        <div class="rs-kpi-val tabular" style="color:var(--emerald-ink, #007A5B);">${c.docxCount}</div>
      </div>
    </div>

    <div class="card">
      <div class="page-head" style="margin-bottom:12px;gap:10px;flex-wrap:wrap;">
        <div class="filter-pills" role="group" aria-label="تصفية حسب الحالة">
          ${[
            ["all", `الكل (${c.total})`],
            ["new", `جديد (${c.newCount})`],
            ["reviewed", `تمت المراجعة (${c.reviewedCount})`],
            ["archived", `مؤرشف (${c.archivedCount})`],
          ].map(([key, label]) => `
            <button type="button" class="fpill ${filter === key ? "active" : ""}" data-report-filter="${key}" aria-pressed="${filter === key}">${label}</button>
          `).join("")}
        </div>
        <input id="rs-admin-search" class="input" style="max-width:290px;" type="search"
          value="${esc(state.reportSearchQuery || "")}"
          placeholder="ابحث بالعنوان، الطالب، الجامعة، أو الرمز…" />
      </div>

      ${filtered.length === 0
        ? `<div class="rs-empty-box">
            <strong>ماكو تقارير بهالقائمة حالياً</strong>
            <p class="sub">أول ما طالب يحفظ PDF أو ينزّل Word من خدمة «سوّي تقريرك»، يطلع تقريره هنانا فوراً.</p>
          </div>`
        : `<div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>عنوان التقرير</th>
                  <th>الطالب والجامعة</th>
                  <th>الحجم والصيغة</th>
                  <th>الحالة</th>
                  <th>الإجراء</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map((r) => {
                  const sm = REPORT_STATUS_META[r.status] || REPORT_STATUS_META.new;
                  const fm = FORMAT_LABELS[r.export_format] || FORMAT_LABELS.pdf;
                  return `
                    <tr>
                      <td>
                        <div style="font-weight:800;font-size:13.5px;color:var(--ink);">${esc(r.title_ar)}</div>
                        <div class="sub">
                          <span class="mono">${esc(r.report_code)}</span>
                          ${r.title_en ? ` • <bdi dir="ltr">${esc(r.title_en)}</bdi>` : ""}
                          • ${esc(fmtDate(r.created_at))}
                        </div>
                      </td>
                      <td>
                        <div style="font-weight:700;">${esc(r.student_name || r.student?.full_name || "طالب زائر")}</div>
                        <div class="sub">${esc(r.university_college || "—")}${r.department ? ` • ${esc(r.department)}` : ""}</div>
                      </td>
                      <td>
                        <span class="badge ${fm.cls}">${fm.label}</span>
                        <div class="sub tabular" style="margin-top:3px;">${Number(r.pages_count || 1)} ص • ${Number(r.word_count || 0)} كلمة</div>
                      </td>
                      <td><span class="badge ${sm.cls}">${sm.label}</span></td>
                      <td>
                        <button type="button" class="btn btn-blue" data-open-report="${esc(r.id)}">
                          معاينة التقرير ${icon("chevron-next")}
                        </button>
                      </td>
                    </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>`}
    </div>
  `;

  return renderShell(
    html,
    `<span>خدمة التقارير</span> ${icon("chevron-next")} <span class="current">تقارير الطلاب</span>`,
    `إجمالي ${c.total} تقرير`
  );
}

// ============================================================================
// SECTION 2: قوالب الجامعات والغلاف (reports-templates)
// ============================================================================
export function renderReportsTemplatesScreen({ state, icon, renderShell }) {
  const s = state.reportStudioSettings || {
    is_enabled: true,
    default_ministry: "وزارة التعليم العالي والبحث العلمي",
    default_university_college: "جامعة تكريت كلية ادارة واقتصاد",
    default_department: "قسم ادارة اعمال",
    fixed_academic_year: "2026-2027",
    university_presets: [],
  };
  const presets = Array.isArray(s.university_presets) ? s.university_presets : [];

  const html = `
    <div class="page-head">
      <div>
        <h1 class="h1">قوالب الجامعات والغلاف</h1>
        <p class="sub">تحكّم بالبيانات الافتراضية لغلاف التقرير والعام الدراسي الثابت وقوالب الجامعات السريعة عند الطالب.</p>
      </div>
      <span class="badge ${s.is_enabled ? "badge-emerald" : "badge-red"}">${s.is_enabled ? "الخدمة شغّالة للطالب" : "الخدمة متوقفة"}</span>
    </div>

    <div class="rs-admin-grid">
      <form class="card" id="rs-cover-defaults-form">
        <h2 class="h2" style="margin-bottom:12px;">إعدادات الغلاف الافتراضي</h2>

        <div class="field">
          <label class="check-row" for="rs-cfg-enabled">
            <input type="checkbox" id="rs-cfg-enabled" name="is_enabled" ${s.is_enabled ? "checked" : ""} />
            <span>إظهار خدمة «سوّي تقريرك» بواجهة الطالب</span>
          </label>
        </div>

        <div class="field">
          <label for="rs-cfg-year">العام الدراسي الثابت بالغلاف</label>
          <input id="rs-cfg-year" name="fixed_academic_year" class="input ltr" required value="${esc(s.fixed_academic_year)}" placeholder="2026-2027" />
        </div>

        <div class="field">
          <label for="rs-cfg-ministry">الوزارة الافتراضية</label>
          <input id="rs-cfg-ministry" name="default_ministry" class="input" required value="${esc(s.default_ministry)}" />
        </div>

        <div class="field">
          <label for="rs-cfg-unicol">الجامعة والكلية الافتراضية</label>
          <input id="rs-cfg-unicol" name="default_university_college" class="input" required value="${esc(s.default_university_college)}" />
        </div>

        <div class="field">
          <label for="rs-cfg-dept">القسم الافتراضي</label>
          <input id="rs-cfg-dept" name="default_department" class="input" required value="${esc(s.default_department)}" />
        </div>

        <button type="submit" class="btn btn-blue">حفظ إعدادات الغلاف ${icon("check")}</button>
      </form>

      <div class="card">
        <div class="page-head" style="margin-bottom:12px;">
          <div>
            <h2 class="h2">أزرار الجامعات السريعة (${presets.length})</h2>
            <p class="sub">تظهر كأزرار اختيار سريع داخل تبويب «بيانات الغلاف» عند الطالب.</p>
          </div>
        </div>

        <div class="rs-presets-list">
          ${presets.length === 0
            ? `<p class="sub">ماكو قوالب مضافة بعد.</p>`
            : presets.map((p, idx) => `
              <div class="rs-preset-row">
                <div>
                  <div style="font-weight:800;font-size:13.5px;">${esc(p.label)}</div>
                  <div class="sub">${esc(p.uniCol)} • ${esc(p.dept)}</div>
                </div>
                <button type="button" class="btn btn-soft-red" data-delete-preset="${idx}">حذف</button>
              </div>
            `).join("")}
        </div>

        <form id="rs-add-preset-form" class="rs-preset-add">
          <h3 class="h3" style="margin-bottom:8px;">إضافة جامعة جديدة</h3>
          <div class="form-grid-2">
            <div class="field">
              <label for="rs-new-label">اسم مختصر للزر</label>
              <input id="rs-new-label" name="label" class="input" required placeholder="مثال: الأنبار" />
            </div>
            <div class="field">
              <label for="rs-new-dept">القسم</label>
              <input id="rs-new-dept" name="dept" class="input" required placeholder="مثال: قسم إدارة الأعمال" />
            </div>
          </div>
          <div class="field">
            <label for="rs-new-unicol">الجامعة والكلية</label>
            <input id="rs-new-unicol" name="uniCol" class="input" required placeholder="مثال: جامعة الأنبار — كلية الإدارة والاقتصاد" />
          </div>
          <button type="submit" class="btn btn-outline">${icon("plus")} إضافة القالب للقائمة</button>
        </form>
      </div>
    </div>
  `;

  return renderShell(
    html,
    `<span>خدمة التقارير</span> ${icon("chevron-next")} <span class="current">قوالب الجامعات والغلاف</span>`,
    "مزامنة فورية مع الطالب"
  );
}

// ============================================================================
// SECTION 3: برومبت Gemini و ChatGPT (reports-prompts)
// ============================================================================
export function renderReportsPromptsScreen({ state, icon, renderShell }) {
  const tpl = state.reportStudioSettings?.prompt_template || DEFAULT_PROMPT_TEMPLATE;
  const preview = tpl
    .replaceAll("{topic}", "بحث عن التسويق الفيروسي (Viral Marketing)")
    .replaceAll("{department}", " لقسم إدارة الأعمال");

  const html = `
    <div class="page-head">
      <div>
        <h1 class="h1">برومبت Gemini و ChatGPT</h1>
        <p class="sub">هذا النص ينفتح تلقائياً بـ ChatGPT وينتسخ تلقائياً عند فتح Gemini حتى يطلع التقرير مرتّب للطالب.</p>
      </div>
    </div>

    <div class="rs-admin-grid">
      <form class="card" id="rs-prompt-form">
        <div class="row-between" style="margin-bottom:10px;flex-wrap:wrap;gap:8px;">
          <h2 class="h2">قالب البرومبت</h2>
          <div class="row" style="gap:6px;">
            <span class="badge badge-blue mono" dir="ltr">{topic}</span>
            <span class="badge badge-emerald mono" dir="ltr">{department}</span>
          </div>
        </div>
        <div class="field">
          <label for="rs-prompt-tpl">نص البرومبت (استخدم {topic} للعنوان و {department} للقسم)</label>
          <textarea id="rs-prompt-tpl" name="prompt_template" class="textarea" style="min-height:220px;line-height:1.75;" required>${esc(tpl)}</textarea>
        </div>
        <div class="row" style="gap:8px;flex-wrap:wrap;">
          <button type="submit" class="btn btn-blue">حفظ البرومبت ${icon("check")}</button>
          <button type="button" class="btn btn-outline" id="rs-prompt-reset">رجّع القالب الافتراضي</button>
        </div>
      </form>

      <div class="card">
        <h2 class="h2" style="margin-bottom:10px;">معاينة البرومبت مثل ما يظهر للطالب</h2>
        <pre class="rs-prompt-preview" id="rs-prompt-preview">${esc(preview)}</pre>
      </div>
    </div>
  `;

  return renderShell(
    html,
    `<span>خدمة التقارير</span> ${icon("chevron-next")} <span class="current">برومبت Gemini و ChatGPT</span>`,
    "مزامنة فورية مع الطالب"
  );
}

// ============================================================================
// REPORT DETAIL MODAL & EVENT BINDINGS
// ============================================================================
function openReportModal(report, { supabase, openModal, closeModal, feedback, loadWorkspaceData, render, icon, waUrl }) {
  const phone = report.student?.phone || "";
  const waMsg = `هلا ${report.student_name || "بيك"}، وياك فريق منصة بحثي بخصوص تقريرك «${report.title_ar}» (${report.report_code}).`;

  openModal(`
    <div class="row-between" style="margin-bottom:14px;gap:10px;flex-wrap:wrap;">
      <div>
        <div class="row" style="gap:8px;margin-bottom:4px;">
          <span class="badge badge-blue mono">${esc(report.report_code)}</span>
          <span class="badge ${(FORMAT_LABELS[report.export_format] || FORMAT_LABELS.pdf).cls}">${(FORMAT_LABELS[report.export_format] || FORMAT_LABELS.pdf).label}</span>
          <span class="sub">${esc(fmtDate(report.created_at))}</span>
        </div>
        <h2 class="h2">${esc(report.title_ar)}</h2>
        ${report.title_en ? `<div class="sub" dir="ltr" style="text-align:right;">${esc(report.title_en)}</div>` : ""}
      </div>
      <button type="button" class="btn btn-outline" id="rs-modal-close">أغلق ${icon("close")}</button>
    </div>

    <div class="rs-detail-meta">
      <div><strong>الطالب:</strong> ${esc(report.student_name || report.student?.full_name || "زائر")}</div>
      <div><strong>المشرف:</strong> ${esc(report.supervisor_name || "—")}</div>
      <div><strong>الجامعة والكلية:</strong> ${esc(report.university_college || "—")}</div>
      <div><strong>القسم:</strong> ${esc(report.department || "—")}</div>
      <div><strong>العام الدراسي:</strong> <bdi>${esc(report.academic_year || "2026-2027")}</bdi></div>
      <div><strong>الحجم:</strong> ${Number(report.pages_count || 1)} صفحات · ${Number(report.word_count || 0)} كلمة</div>
    </div>

    <div class="field" style="margin-top:12px;">
      <label>نص التقرير</label>
      <div class="rs-report-body-box">${esc(report.report_markdown || "لا يوجد نص.")}</div>
    </div>

    <form id="rs-report-review-form" style="margin-top:14px;">
      <div class="form-grid-2">
        <div class="field">
          <label for="rs-rev-status">حالة التقرير</label>
          <select id="rs-rev-status" name="status" class="select">
            <option value="new" ${report.status === "new" ? "selected" : ""}>جديد</option>
            <option value="reviewed" ${report.status === "reviewed" ? "selected" : ""}>تمت المراجعة</option>
            <option value="archived" ${report.status === "archived" ? "selected" : ""}>مؤرشف</option>
          </select>
        </div>
        <div class="field">
          <label for="rs-rev-notes">ملاحظة الباحث (داخلية)</label>
          <input id="rs-rev-notes" name="researcher_notes" class="input" value="${esc(report.researcher_notes || "")}" placeholder="اكتب ملاحظة للباحث…" />
        </div>
      </div>

      <div class="row-between" style="margin-top:12px;gap:8px;flex-wrap:wrap;">
        <div class="row" style="gap:8px;flex-wrap:wrap;">
          <button type="submit" class="btn btn-blue">حفظ الحالة ${icon("check")}</button>
          <button type="button" class="btn btn-outline" id="rs-copy-body">${icon("copy")} نسخ النص</button>
          ${phone ? `<a class="btn btn-emerald" target="_blank" rel="noopener" href="${waUrl(phone, waMsg)}">واتساب الطالب</a>` : ""}
        </div>
        <button type="button" class="btn btn-soft-red" id="rs-delete-report">حذف التقرير</button>
      </div>
    </form>
  `);

  document.getElementById("rs-modal-close").onclick = closeModal;

  document.getElementById("rs-copy-body").onclick = (e) => {
    feedback.copy(e.currentTarget, report.report_markdown || report.title_ar);
  };

  document.getElementById("rs-report-review-form").onsubmit = async (e) => {
    e.preventDefault();
    const btn = e.currentTarget.querySelector("button[type=submit]");
    btn.disabled = true;
    const status = document.getElementById("rs-rev-status").value;
    const researcher_notes = document.getElementById("rs-rev-notes").value.trim();
    const { error } = await supabase
      .from("student_reports")
      .update({ status, researcher_notes })
      .eq("id", report.id);
    if (error) {
      btn.disabled = false;
      feedback.error(btn, "ما كدرنا نحفظ التعديل. جرّب مرة ثانية.");
      return;
    }
    closeModal();
    await loadWorkspaceData();
    render();
    feedback.success(document.querySelector("#app-root .topbar"), `تحدّثت حالة التقرير ${report.report_code}.`);
  };

  document.getElementById("rs-delete-report").onclick = async (e) => {
    if (!confirm(`متأكد تريد تحذف التقرير ${report.report_code} نهائياً؟`)) return;
    const btn = e.currentTarget;
    btn.disabled = true;
    const { error } = await supabase.from("student_reports").delete().eq("id", report.id);
    if (error) {
      btn.disabled = false;
      feedback.error(btn, "ما كدرنا نحذف التقرير.");
      return;
    }
    closeModal();
    await loadWorkspaceData();
    render();
    feedback.success(document.querySelector("#app-root .topbar"), "انحذف التقرير.");
  };
}

export function bindReportServiceEvents({ state, supabase, feedback, loadWorkspaceData, render, openModal, closeModal, icon, waUrl }) {
  // Section 1: Filter, search, & open report modal
  document.querySelectorAll("[data-report-filter]").forEach((btn) => {
    btn.onclick = () => {
      state.reportStatusFilter = btn.dataset.reportFilter;
      render();
    };
  });

  const searchInput = document.getElementById("rs-admin-search");
  if (searchInput) {
    searchInput.oninput = () => {
      state.reportSearchQuery = searchInput.value;
      render();
      const restored = document.getElementById("rs-admin-search");
      if (restored) {
        restored.focus();
        restored.setSelectionRange(restored.value.length, restored.value.length);
      }
    };
  }

  document.querySelectorAll("[data-open-report]").forEach((btn) => {
    btn.onclick = () => {
      const report = (state.studentReports || []).find((r) => r.id === btn.dataset.openReport);
      if (!report) return;
      openReportModal(report, { supabase, openModal, closeModal, feedback, loadWorkspaceData, render, icon, waUrl });
    };
  });

  // Section 2: Cover defaults & University presets
  const defaultsForm = document.getElementById("rs-cover-defaults-form");
  if (defaultsForm) {
    defaultsForm.onsubmit = async (e) => {
      e.preventDefault();
      const btn = defaultsForm.querySelector("button[type=submit]");
      btn.disabled = true;
      const fd = new FormData(defaultsForm);
      const is_enabled = defaultsForm.querySelector('input[name="is_enabled"]').checked;
      const payload = {
        is_enabled,
        fixed_academic_year: String(fd.get("fixed_academic_year") || "2026-2027").trim(),
        default_ministry: String(fd.get("default_ministry") || "").trim(),
        default_university_college: String(fd.get("default_university_college") || "").trim(),
        default_department: String(fd.get("default_department") || "").trim(),
      };
      const [cfgRes, svcRes] = await Promise.all([
        supabase.from("report_studio_settings").update(payload).eq("id", 1),
        supabase.from("service_offerings").update({ is_active: is_enabled }).eq("id", "report_studio"),
      ]);
      if (cfgRes.error || svcRes.error) {
        btn.disabled = false;
        feedback.error(btn, "ما كدرنا نحفظ إعدادات الغلاف. جرّب مرة ثانية.");
        return;
      }
      await loadWorkspaceData();
      render();
      feedback.success(document.querySelector("#rs-cover-defaults-form button[type=submit]"), "انحفظت إعدادات الغلاف وتحدّثت عند الطالب.");
    };
  }

  const addPresetForm = document.getElementById("rs-add-preset-form");
  if (addPresetForm) {
    addPresetForm.onsubmit = async (e) => {
      e.preventDefault();
      const btn = addPresetForm.querySelector("button[type=submit]");
      btn.disabled = true;
      const fd = new FormData(addPresetForm);
      const next = {
        label: String(fd.get("label") || "").trim(),
        uniCol: String(fd.get("uniCol") || "").trim(),
        dept: String(fd.get("dept") || "").trim(),
      };
      const current = Array.isArray(state.reportStudioSettings?.university_presets)
        ? [...state.reportStudioSettings.university_presets]
        : [];
      current.push(next);
      const { error } = await supabase
        .from("report_studio_settings")
        .update({ university_presets: current })
        .eq("id", 1);
      if (error) {
        btn.disabled = false;
        feedback.error(btn, "ما كدرنا نضيف القالب.");
        return;
      }
      await loadWorkspaceData();
      render();
      feedback.success(document.querySelector("#rs-add-preset-form button[type=submit]"), `انضاف قالب ${next.label} للطلاب.`);
    };
  }

  document.querySelectorAll("[data-delete-preset]").forEach((btn) => {
    btn.onclick = async () => {
      const idx = Number(btn.dataset.deletePreset);
      const current = Array.isArray(state.reportStudioSettings?.university_presets)
        ? [...state.reportStudioSettings.university_presets]
        : [];
      if (idx < 0 || idx >= current.length) return;
      current.splice(idx, 1);
      btn.disabled = true;
      const { error } = await supabase
        .from("report_studio_settings")
        .update({ university_presets: current })
        .eq("id", 1);
      if (error) {
        btn.disabled = false;
        feedback.error(btn, "ما كدرنا نحذف القالب.");
        return;
      }
      await loadWorkspaceData();
      render();
      feedback.success(document.querySelector("#app-root .topbar"), "انحذف القالب.");
    };
  });

  // Section 3: Prompt template editor + live preview
  const promptTa = document.getElementById("rs-prompt-tpl");
  const promptPreview = document.getElementById("rs-prompt-preview");
  if (promptTa && promptPreview) {
    promptTa.oninput = () => {
      promptPreview.textContent = promptTa.value
        .replaceAll("{topic}", "بحث عن التسويق الفيروسي (Viral Marketing)")
        .replaceAll("{department}", " لقسم إدارة الأعمال");
    };
  }

  const promptReset = document.getElementById("rs-prompt-reset");
  if (promptReset && promptTa) {
    promptReset.onclick = () => {
      promptTa.value = DEFAULT_PROMPT_TEMPLATE;
      promptTa.dispatchEvent(new Event("input"));
    };
  }

  const promptForm = document.getElementById("rs-prompt-form");
  if (promptForm) {
    promptForm.onsubmit = async (e) => {
      e.preventDefault();
      const btn = promptForm.querySelector("button[type=submit]");
      btn.disabled = true;
      const prompt_template = String(document.getElementById("rs-prompt-tpl")?.value || "").trim();
      const { error } = await supabase
        .from("report_studio_settings")
        .update({ prompt_template })
        .eq("id", 1);
      if (error) {
        btn.disabled = false;
        feedback.error(btn, "ما كدرنا نحفظ البرومبت.");
        return;
      }
      await loadWorkspaceData();
      render();
      feedback.success(document.querySelector("#rs-prompt-form button[type=submit]"), "انحفظ البرومبت وتحدّث عند الطالب.");
    };
  }
}
