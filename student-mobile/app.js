import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm";

// ============================================================================
// 1. SUPABASE CONNECTION (Brand-New Clean Project: bahth-apple-platform)
// ============================================================================
const SUPABASE_URL = "https://vgxrafxnbvodklaujsbw.supabase.co";
const GOOGLE_RETURN_SCREEN_KEY = "bahthi_google_return_screen";
const GOOGLE_RETURN_SCREENS = new Set(["home", "wizard-1", "earn", "story"]);
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_mtWhVwDIRo478dy0RXdlUg_y0jgqx6S";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

// ============================================================================
// 2. CONSTANTS & DESIGN METADATA (Exact from bahth-moobile-apple.figcraft)
// ============================================================================
const DISCIPLINES = [
  "إدارة واقتصاد",
  "إنسانية وتربية",
  "هندسة وحاسوب",
  "طبية وصحية",
  "علوم صرفة",
  "قانون / زراعة / أخرى",
];

const SUPERVISOR_TITLES = ["أ.د.", "أ.م.د.", "م.د.", "م.م.", "أستاذ"];

const STATUS_META = {
  new: { label: "طلب جديد", cls: "badge-indigo" },
  in_progress: { label: "قيد الإعداد", cls: "badge-blue" },
  ready_preview: { label: "جاهز للمعاينة ✓", cls: "badge-emerald" },
  awaiting_payment: { label: "بانتظار تأكيد الوصل", cls: "badge-amber" },
  paid_unlocked: { label: "تم تأكيد الدفع", cls: "badge-emerald" },
  revision_requested: { label: "قيد التعديل المجاني", cls: "badge-red" },
  completed: { label: "مكتمل ومسلّم ✓", cls: "badge-emerald" },
};

const PARTNER_TIERS = [
  { id: "student", label: "تحدي 5 زملاء" },
  { id: "class_rep", label: "ممثل مرحلة" },
  { id: "college_page", label: "صفحة كلية" },
  { id: "alumni", label: "مجرّب" },
];

const PAYOUT_METHODS = [
  { id: "zaincash", label: "زين كاش" },
  { id: "kicard", label: "كي كارد" },
  { id: "mastercard", label: "ماستر كارد" },
  { id: "asia", label: "آسيا" },
];

const FAQS = [
  { q: "هل أحتاج إلى عنوان للبحث؟", a: "اختر التقديم السريع، وسيتواصل معك الباحث عبر واتساب لاقتراح ثلاثة عناوين." },
  { q: "متى أدفع؟", a: "بعد معاينة البحث. حوّل المبلغ وارفع الوصل، وبعد تأكيده تتاح ملفات Word وPDF للتنزيل." },
  { q: "هل التعديل مجاني؟", a: "يمكنك طلب تعديل مجاني وفق ملاحظات المشرف، قبل الاستلام وبعده حتى يكتمل البحث." },
  { q: "من يعدّ البحث؟", a: "فريق أكاديمي مختص يعتمد على مصادر موثّقة." },
  { q: "كيف تعمل الإحالات؟", a: "شارك رابطك مع زملائك. تحصل على 20% من قيمة كل طلب مدفوع عبره. خيارات السحب في حسابك." },
];

const SCREEN_GUIDES = {
  landing: { title: "كيف تعمل الخدمة؟", steps: ["قدّم طلبك واختر عدد الصفحات.", "تابع البحث عبر واتساب، وادفع بعد المعاينة."] },
  auth: { title: "حساب الطالب", steps: ["سجّل دخولك بالبريد أو Google.", "بيانات الحساب تساعدك في تعبئة الغلاف ومتابعة طلباتك."] },
  home: { title: "الرئيسية", steps: ["اضغط «اطلب بحثًا» لبدء طلب جديد.", "راجع حالة طلباتك من «بحوثي»."] },
  "wizard-1": { title: "بيانات الغلاف", steps: ["أدخل بيانات الجامعة والطالب والمشرف.", "اختر طريقة التقديم حسب توفر عنوان البحث."] },
  "wizard-2a": { title: "مواصفات البحث", steps: ["أدخل العنوان واختر نوع البحث وعدد الصفحات وموعد التسليم."] },
  "wizard-2b": { title: "التقديم السريع", steps: ["أدخل رقم واتساب ليقترح عليك الباحث ثلاثة عناوين."] },
  "wizard-3": { title: "المرفقات والمتابعة", steps: ["أدخل رقم واتساب للمتابعة. أضف دليل القسم أو خطة المشرف إن توفّرا."] },
  "wizard-4": { title: "مراجعة الطلب", steps: ["راجع البيانات والسعر. بعد الإرسال، احتفظ برقم الطلب للمتابعة."] },
  preview: { title: "متابعة البحث", steps: ["تظهر المعاينة بعد اكتمال البحث. يمكنك طلب تعديل مجاني قبل الدفع."] },
  payment: { title: "الدفع", steps: ["حوّل المبلغ وارفع الوصل. يتاح التنزيل بعد تأكيد الدفع."] },
  "order-unlocked": { title: "تنزيل البحث", steps: ["حمّل ملف Word أو PDF، أو أرسل ملاحظات المشرف لطلب تعديل مجاني."] },
  earn: { title: "اربح معنا", steps: ["شارك رابطك لتحصل على 20% من كل طلب مدفوع عبره.", "تظهر شروط السحب بجانب زر طلب السحب."] },
  story: { title: "قوالب التخرج", steps: ["اختر قالبًا وارفع صورتك، ثم احفظ الصورة أو شاركها."] },
};

// ============================================================================
// 3. APP STATE
// ============================================================================
const state = {
  screen: "landing",
  user: null,
  profile: null,
  packages: [
    { id: "pkg_20", pages: 20, price_iqd: 35000, label_ar: "20 صفحة", subtitle_ar: "بحث مختصر • Word+PDF", is_popular: false },
    { id: "pkg_30", pages: 30, price_iqd: 50000, label_ar: "30 صفحة", subtitle_ar: "بحث قياسي • Word+PDF", is_popular: false },
    { id: "pkg_35", pages: 35, price_iqd: 55000, label_ar: "35 صفحة — الباقة القياسية", subtitle_ar: "تُدفع بعد المعاينة فقط", is_popular: true },
    { id: "pkg_45", pages: 45, price_iqd: 70000, label_ar: "45 صفحة — بحث موسّع", subtitle_ar: "للبحوث الميدانية والتطبيقية الموسّعة", is_popular: false },
  ],
  paymentSettings: {
    account_name: "حساب منصة بحثي للبحوث العلمية",
    payment_methods_label: "زين كاش • ماستر كارد • كي كارد",
    wallet_number: "0770 123 4567",
    whatsapp_support: "9647701234567",
    qr_image_url: null,
    lock_download_before_payment: true,
    min_payout_iqd: 10000,
    free_research_referrals_target: 5,
  },
  orders: [],
  notifications: [],
  partner: null,
  selectedOrderId: null,
  lastSubmittedOrder: null,
  authTab: "signup",
  openFaq: -1,
  busy: false,
  realtimeChannel: null,
  wizard: defaultWizard(),
  story: {
    template: "cream",
    bgColor: "#EFECE3",
    showResearchTitle: true,
    displayName: "",
    researchTitle: "",
    universityLine: "",
    handleSlug: "",
    photoDataUrl: null,
    photoFile: null,
    viewMode: "edit", // edit | ready
  },
};

function defaultWizard() {
  const d = new Date(Date.now() + 4 * 86400000).toISOString().slice(0, 10);
  return {
    submission_mode: "full",
    quick_assist_type: "suggest_all",
    discipline: "إدارة واقتصاد",
    university: "",
    college: "",
    department: "",
    student_names: "",
    supervisor_title: "أ.م.د.",
    supervisor_name: "",
    stage: "المرحلة الرابعة",
    graduation_year: "1448 هـ / 2027 م",
    academic_year: "2026 - 2027",
    title: "",
    research_type: "applied",
    pages_count: 35,
    price_iqd: 55000,
    language: "العربية",
    due_date: d,
    chapters_structure: "4 مباحث (قياسي)",
    methodology: "المنهج الوصفي التحليلي",
    citation_style: "APA",
    application_place: "",
    include_quran: true,
    include_dedication: true,
    include_supervisor_ack: false,
    include_arabic_abstract: true,
    include_english_abstract: false,
    quran_verse: "",
    notes: "",
    whatsapp_phone: "",
    attachmentFile: null,
    attachmentName: "",
  };
}

// Capture referral code from URL (?ref=BHT-XXXXXX)
(function captureReferral() {
  const params = new URLSearchParams(window.location.search);
  const ref = params.get("ref");
  if (ref && ref.trim()) {
    localStorage.setItem("bahth_ref_code", ref.trim().toUpperCase());
  }
})();

// ============================================================================
// 4. HELPERS
// ============================================================================
function esc(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtIQD(n) {
  return `${Number(n || 0).toLocaleString("en-US")} د.ع`;
}

function toast(msg, type = "ok") {
  const root = document.getElementById("toast-root");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = msg;
  root.appendChild(el);
  window.bahthiMotion?.animateToast(el, type);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 3600);
}

function getWhatsAppUrl(text) {
  const phone = (state.paymentSettings.whatsapp_support || "9647701234567").replace(/[^0-9]/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

function getReferralLink() {
  const code = state.profile?.referral_code || "BHT-NEW";
  const base = window.location.origin + window.location.pathname;
  return `${base}?ref=${encodeURIComponent(code)}`;
}

function getSelectedOrder() {
  return state.orders.find((o) => o.id === state.selectedOrderId) || state.orders[0] || null;
}

function generateFallbackQrSvg(label) {
  // Crisp scannable-style decorative QR SVG when researcher hasn't uploaded custom QR image yet
  return `
    <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR">
      <rect width="180" height="180" fill="#ffffff"/>
      <rect x="14" y="14" width="44" height="44" rx="6" fill="#1D1D1F"/>
      <rect x="22" y="22" width="28" height="28" rx="3" fill="#ffffff"/>
      <rect x="28" y="28" width="16" height="16" rx="2" fill="#1D1D1F"/>
      <rect x="122" y="14" width="44" height="44" rx="6" fill="#1D1D1F"/>
      <rect x="130" y="22" width="28" height="28" rx="3" fill="#ffffff"/>
      <rect x="136" y="28" width="16" height="16" rx="2" fill="#1D1D1F"/>
      <rect x="14" y="122" width="44" height="44" rx="6" fill="#1D1D1F"/>
      <rect x="22" y="130" width="28" height="28" rx="3" fill="#ffffff"/>
      <rect x="28" y="136" width="16" height="16" rx="2" fill="#1D1D1F"/>
      <g fill="#1D1D1F">
        <rect x="70" y="16" width="10" height="10"/><rect x="86" y="16" width="10" height="10"/><rect x="102" y="24" width="10" height="10"/>
        <rect x="70" y="34" width="10" height="16"/><rect x="92" y="38" width="16" height="10"/><rect x="18" y="70" width="14" height="10"/>
        <rect x="38" y="70" width="12" height="12"/><rect x="58" y="70" width="12" height="12"/><rect x="108" y="70" width="12" height="12"/>
        <rect x="128" y="70" width="14" height="10"/><rect x="150" y="70" width="14" height="14"/><rect x="18" y="92" width="18" height="10"/>
        <rect x="44" y="92" width="12" height="18"/><rect x="118" y="94" width="14" height="12"/><rect x="142" y="96" width="18" height="10"/>
        <rect x="70" y="114" width="12" height="12"/><rect x="90" y="114" width="16" height="12"/><rect x="114" y="116" width="12" height="16"/>
        <rect x="136" y="118" width="24" height="12"/><rect x="70" y="138" width="14" height="24"/><rect x="94" y="136" width="14" height="12"/>
        <rect x="116" y="142" width="18" height="18"/><rect x="144" y="140" width="18" height="22"/><rect x="94" y="154" width="14" height="10"/>
      </g>
      <rect x="68" y="68" width="44" height="44" rx="10" fill="#0071E3"/>
      <text x="90" y="95" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="sans-serif">${esc(label || "بحثي")}</text>
    </svg>
  `;
}

// ============================================================================
// 5. DATA LOADING & REALTIME SYNC (SUPABASE)
// ============================================================================
async function loadPublicConfig() {
  const [{ data: pkgs }, { data: ps }] = await Promise.all([
    supabase.from("pricing_packages").select("*").order("sort_order", { ascending: true }),
    supabase.from("payment_settings").select("*").eq("id", 1).maybeSingle(),
  ]);
  if (pkgs && pkgs.length) state.packages = pkgs;
  if (ps) state.paymentSettings = { ...state.paymentSettings, ...ps };
}

async function loadUserData() {
  if (!state.user) return;
  const uid = state.user.id;
  const [{ data: prof }, { data: orders }, { data: notifs }, { data: partner }, { data: story }] =
    await Promise.all([
      supabase.from("profiles").select("*").eq("id", uid).maybeSingle(),
      supabase.from("research_orders").select("*").eq("student_id", uid).order("created_at", { ascending: false }),
      supabase.from("notifications").select("*").eq("user_id", uid).order("created_at", { ascending: false }).limit(25),
      supabase.rpc("get_partner_summary"),
      supabase.from("graduation_stories").select("*").eq("student_id", uid).maybeSingle(),
    ]);

  if (prof) {
    state.profile = prof;
    if (!state.wizard.student_names) state.wizard.student_names = prof.full_name || "";
    if (!state.wizard.university) state.wizard.university = prof.university || "";
    if (!state.wizard.whatsapp_phone) state.wizard.whatsapp_phone = prof.phone || "";
  }
  state.orders = orders || [];
  state.notifications = notifs || [];
  if (partner) state.partner = partner;

  // Hydrate graduation story state
  const latestOrder = state.orders[0];
  state.story.displayName = story?.display_name || prof?.full_name || "اسم الخريج";
  state.story.researchTitle = story?.research_title || latestOrder?.title || "أثر التحول الرقمي على جودة الخدمات المصرفية";
  state.story.universityLine =
    story?.university_line ||
    [prof?.university || latestOrder?.university || "جامعتك", latestOrder?.college].filter(Boolean).join(" • ");
  state.story.handleSlug = story?.handle_slug || prof?.grad_handle || "grad-2027";
  if (story?.template_id) state.story.template = story.template_id;
  if (story?.bg_color) state.story.bgColor = story.bg_color;
  if (typeof story?.show_research_title === "boolean") state.story.showResearchTitle = story.show_research_title;

  if (story?.photo_path && !state.story.photoDataUrl) {
    const { data: signed } = await supabase.storage.from("graduation-photos").createSignedUrl(story.photo_path, 3600);
    if (signed?.signedUrl) state.story.photoDataUrl = signed.signedUrl;
  }
}

function setupRealtime() {
  if (state.realtimeChannel) {
    supabase.removeChannel(state.realtimeChannel);
    state.realtimeChannel = null;
  }
  if (!state.user) return;
  const uid = state.user.id;

  state.realtimeChannel = supabase
    .channel(`student-live-${uid}`)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "research_orders", filter: `student_id=eq.${uid}` },
      async (payload) => {
        await loadUserData();
        const row = payload.new;
        if (row?.status === "ready_preview" && payload.old?.status !== "ready_preview") {
          toast(`🎉 اكتمل بحثك ${row.order_code} — جاهز للمعاينة المحمية الآن!`);
        } else if (row?.download_unlocked && !payload.old?.download_unlocked) {
          toast(`✓ تم تأكيد الدفع وفتح تنزيل Word و PDF لطلبك ${row.order_code}!`);
          state.selectedOrderId = row.id;
          if (state.screen === "payment" || state.screen === "preview") {
            state.screen = "order-unlocked";
          }
        }
        render();
      }
    )
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "notifications", filter: `user_id=eq.${uid}` },
      async (payload) => {
        await loadUserData();
        if (payload.new?.title) toast(payload.new.title, "info");
        render();
      }
    )
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "referral_commissions", filter: `referrer_id=eq.${uid}` },
      async () => {
        await loadUserData();
        render();
      }
    )
    .on(
      "postgres_changes",
      { event: "UPDATE", schema: "public", table: "payment_settings" },
      async () => {
        await loadPublicConfig();
        render();
      }
    )
    .subscribe();
}

// ============================================================================
// 6. NAVIGATION & MODALS
// ============================================================================
function navigate(screen, opts = {}) {
  const protectedScreens = [
    "home",
    "wizard-1",
    "wizard-2a",
    "wizard-2b",
    "wizard-3",
    "wizard-4",
    "thank-you",
    "my-orders",
    "preview",
    "payment",
    "order-unlocked",
    "earn",
    "story",
  ];
  if (protectedScreens.includes(screen) && !state.user) {
    state.pendingScreen = screen;
    state.screen = "auth";
    render();
    if (window.bahthiMotion) window.bahthiMotion.scrollTo(window);
    else window.scrollTo(0, 0);
    return;
  }
  if (opts.orderId) state.selectedOrderId = opts.orderId;
  state.screen = screen;
  render();
  if (window.bahthiMotion) window.bahthiMotion.scrollTo(window);
  else window.scrollTo(0, 0);
}

function openModal(html) {
  const backdrop = document.getElementById("modal-backdrop");
  const sheet = document.getElementById("modal-sheet");
  sheet.innerHTML = html;
  backdrop.classList.remove("hidden");
  window.bahthiMotion?.animateOverlay(sheet);
  backdrop.onclick = (e) => {
    if (e.target === backdrop) closeModal();
  };
}

function closeModal() {
  window.bahthiMotion?.clearOverlay();
  document.getElementById("modal-backdrop").classList.add("hidden");
}

function openInteractiveGuide(key) {
  const g = SCREEN_GUIDES[key] || SCREEN_GUIDES.home;
  openModal(`
    <div class="row-between" style="margin-bottom:12px;">
      <div class="row">
        <img src="./assets/mascot.png" alt="" style="width:28px;height:28px;border-radius:50%;"/>
        <div>
          <h3 class="h3" style="margin-top:3px;">${esc(g.title)}</h3>
        </div>
      </div>
      <button class="pill-btn" id="close-guide-btn">إغلاق</button>
    </div>
    <div class="stack-8" style="margin-bottom:14px;">
      ${g.steps
        .map(
          (s, i) => `
        <div class="card" style="margin-bottom:0;background:var(--surface-soft);">
          <div class="row" style="align-items:flex-start;">
            <span class="step-num-pill" style="flex-shrink:0;width:24px;height:24px;font-size:11px;background:var(--indigo);">${i + 1}</span>
            <p style="font-size:13px;color:var(--ink);">${esc(s)}</p>
          </div>
        </div>`
        )
        .join("")}
    </div>
    <button class="btn btn-indigo" id="close-guide-ok">متابعة</button>
  `);
  document.getElementById("close-guide-btn").onclick = closeModal;
  document.getElementById("close-guide-ok").onclick = closeModal;
}

function openNotificationsModal() {
  const unread = state.notifications.filter((n) => !n.is_read);
  if (unread.length && state.user) {
    supabase.from("notifications").update({ is_read: true }).eq("user_id", state.user.id).eq("is_read", false).then(() => {
      state.notifications.forEach((n) => (n.is_read = true));
      updateBottomNav();
    });
  }
  openModal(`
    <div class="row-between" style="margin-bottom:12px;">
      <h3 class="h3">الإشعارات</h3>
      <button class="pill-btn" id="close-notifs">إغلاق</button>
    </div>
    ${
      state.notifications.length === 0
        ? `<div class="card" style="text-align:center;color:var(--ink-2);">لا توجد إشعارات بعد.</div>`
        : `<div class="stack-8">${state.notifications
            .map(
              (n) => `
          <div class="card" style="margin-bottom:0;background:${n.is_read ? "#fff" : "var(--blue-tint)"};">
            <div style="font-weight:700;font-size:13px;">${esc(n.title)}</div>
            <div class="sub" style="margin-top:2px;">${esc(n.body)}</div>
            <div style="font-size:11px;color:var(--ink-3);margin-top:4px;">${new Date(n.created_at).toLocaleString("ar-IQ")}</div>
          </div>`
            )
            .join("")}</div>`
    }
  `);
  document.getElementById("close-notifs").onclick = closeModal;
}

function openAccountModal() {
  const p = state.profile;
  openModal(`
    <div class="row-between" style="margin-bottom:12px;">
      <h3 class="h3">حسابي</h3>
      <button class="pill-btn" id="close-acc">إغلاق</button>
    </div>
    <div class="card" style="background:var(--surface-soft);">
      <div style="font-weight:800;font-size:15px;">${esc(p?.full_name || "طالب")}</div>
      <div class="sub mono">${esc(p?.email || "")}</div>
      <div class="sub">${esc(p?.university || "لم تُحدد الجامعة")} • ${esc(p?.phone || "")}</div>
      <div class="row" style="margin-top:10px;flex-wrap:wrap;">
        <span class="badge badge-indigo mono">كود الإحالة: ${esc(p?.referral_code || "")}</span>
      </div>
    </div>
    <div class="stack-8">
      <button class="btn btn-outline" id="acc-go-landing">الصفحة العامة</button>
      <button class="btn btn-soft-red" id="acc-signout">تسجيل الخروج</button>
    </div>
  `);
  document.getElementById("close-acc").onclick = closeModal;
  document.getElementById("acc-go-landing").onclick = () => {
    closeModal();
    navigate("landing");
  };
  document.getElementById("acc-signout").onclick = async () => {
    await supabase.auth.signOut();
    closeModal();
    state.user = null;
    state.profile = null;
    state.orders = [];
    state.partner = null;
    toast("تم تسجيل الخروج بنجاح", "info");
    navigate("landing");
  };
}

function openFreeRevisionModal(order) {
  openModal(`
    <div class="row-between" style="margin-bottom:10px;">
      <div>
        <h3 class="h3">طلب تعديل مجاني</h3>
        <bdi class="sub mono">${esc(order.order_code)}</bdi>
      </div>
      <button class="pill-btn" id="close-rev">إغلاق</button>
    </div>
    <p class="sub" style="margin-bottom:12px;">أرسل ملاحظات المشرف إلى الباحث.</p>
    <div class="field">
      <label for="rev-title">عنوان التعديل *</label>
      <input id="rev-title" class="input" placeholder="مثال: تعديل ملاحظات المشرف في المبحث الثاني" />
    </div>
    <div class="field">
      <label for="rev-details">التفاصيل</label>
      <textarea id="rev-details" class="textarea" placeholder="اذكر الصفحات أو التوصيات المطلوب إضافتها أو تعديلها..."></textarea>
    </div>
    <button class="btn btn-blue" id="rev-submit">إرسال طلب التعديل</button>
  `);
  document.getElementById("close-rev").onclick = closeModal;
  document.getElementById("rev-submit").onclick = async () => {
    const title = document.getElementById("rev-title").value.trim();
    const details = document.getElementById("rev-details").value.trim();
    if (!title) return toast("يرجى كتابة عنوان التعديل", "error");
    const btn = document.getElementById("rev-submit");
    btn.disabled = true;
    btn.textContent = "جاري الإرسال...";
    const { error } = await supabase.from("followups_and_revisions").insert({
      order_id: order.id,
      student_id: state.user.id,
      category: "free_revision",
      title,
      details,
    });
    if (error) {
      toast("تعذّر إرسال طلب التعديل. حاول مرة أخرى.", "error");
      btn.disabled = false;
      btn.textContent = "إرسال طلب التعديل";
      return;
    }
    closeModal();
    await loadUserData();
    toast("تم إرسال طلب التعديل إلى الباحث.");
    render();
  };
}

// ============================================================================
// 7. PROTECTED PREVIEW SECURITY GUARDS (Screen 09)
// ============================================================================
function updatePreviewSecurity() {
  const isProtected = state.screen === "preview";
  document.body.classList.toggle("preview-protected", isProtected);
  if (!isProtected) {
    document.getElementById("privacy-shield").classList.add("hidden");
  }
}

window.addEventListener("blur", () => {
  if (state.screen === "preview") {
    document.getElementById("privacy-shield").classList.remove("hidden");
  }
});
window.addEventListener("focus", () => {
  document.getElementById("privacy-shield").classList.add("hidden");
});
document.addEventListener("contextmenu", (e) => {
  if (state.screen === "preview") e.preventDefault();
});
document.addEventListener("keydown", (e) => {
  if (state.screen !== "preview") return;
  if ((e.ctrlKey || e.metaKey) && ["p", "s", "c", "u"].includes(e.key.toLowerCase())) {
    e.preventDefault();
    toast("النسخ والطباعة مقفلة أثناء المعاينة المحمية قبل الدفع", "error");
  }
  if (e.key === "PrintScreen") {
    e.preventDefault();
    document.getElementById("privacy-shield").classList.remove("hidden");
  }
});

// ============================================================================
// 8. SCREEN RENDERERS (ALL 15+ SCREENS FROM bahth-moobile-apple.figcraft)
// ============================================================================
function updateBottomNav() {
  const nav = document.getElementById("bottom-nav");
  const showNav = Boolean(state.user) && ["home", "my-orders", "order-unlocked", "earn", "story"].includes(state.screen);
  nav.classList.toggle("hidden", !showNav);
  nav.querySelectorAll(".bnav-item").forEach((b) => {
    const key = b.dataset.nav;
    const active =
      key === state.screen ||
      (key === "my-orders" && ["my-orders", "preview", "payment", "order-unlocked"].includes(state.screen));
    b.classList.toggle("active", active);
    if (active) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  const badge = document.getElementById("bnav-orders-badge");
  if (state.orders.length > 0) {
    badge.textContent = String(state.orders.length);
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

function renderTopbar({ title, backScreen, backLabel, guideKey, dark = false, showHomeActions = false }) {
  const unreadCount = state.notifications.filter((n) => !n.is_read).length;
  if (showHomeActions) {
    return `
      <header class="topbar">
        <div class="brand-wrap" data-go="home">
          <img src="./assets/logo-mobile.png" alt="منصة بحثي" />
          <span class="brand-title">منصة بحثي</span>
        </div>
        <div class="topbar-actions">
          <button class="notif-btn" id="open-notifs-btn" title="الإشعارات">
            🔔${unreadCount ? `<span class="notif-dot">${unreadCount}</span>` : ""}
          </button>
          <button class="pill-btn" id="open-account-btn">حسابي</button>
          <button class="guide-pill" aria-label="مساعدة" title="مساعدة" data-guide="${esc(guideKey || "home")}">
            ؟
          </button>
        </div>
      </header>`;
  }
  return `
    <header class="topbar ${dark ? "topbar-dark" : ""}">
      <button class="back-btn" data-go="${esc(backScreen || "home")}">${esc(backLabel || "الرئيسية")} ›</button>
      <div class="topbar-center" style="${dark ? "color:#fff;" : ""}">${esc(title || "")}</div>
      <button class="guide-pill" aria-label="مساعدة" title="مساعدة" data-guide="${esc(guideKey || state.screen)}">
        ؟
      </button>
    </header>`;
}

// SCREEN 00: FULL LANDING PAGE (PagerIQ — Apple Style)
function renderLanding() {
  return `
    <header class="topbar topbar-dark landing-nav">
      <div class="brand-wrap">
        <img src="./assets/logo-mobile.png" alt="" />
        <span class="brand-title">منصة بحثي</span>
      </div>
      <div class="topbar-actions">
        <button class="guide-pill" data-guide="landing" aria-label="مساعدة" title="مساعدة">؟</button>
        ${state.user
          ? `<button class="pill-btn pill-btn-blue" data-go="home">حسابي</button>`
          : `<button class="pill-btn pill-btn-ghost-dark" id="land-login-btn">دخول</button>`}
      </div>
    </header>

    <section class="landing-hero" aria-labelledby="landing-title">
      <div class="landing-hero-tag">لطلبة البكالوريوس في العراق</div>
      <h1 id="landing-title">بحث تخرجك<span>من الفكرة إلى التسليم</span></h1>
      <svg class="hero-accent" viewBox="0 0 306 12" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="hero-accent-color"><stop stop-color="#7d7aff"/><stop offset="1" stop-color="#0071e3"/></linearGradient>
        </defs>
        <path class="hero-accent-line" d="M301 6H5" stroke="url(#hero-accent-color)" stroke-width="5" stroke-linecap="round"/>
        <circle class="hero-accent-spark" r="3.5" fill="#fff"/>
      </svg>
      <p>إعداد أكاديمي مختص. عاين بحثك قبل الدفع، واستلم ملفاتك مع تعديل مجاني.</p>
      <div class="landing-actions">
        <button class="btn btn-blue" id="hero-cta-order">اطلب بحثًا</button>
        <button class="btn landing-secondary" id="hero-scroll-how">كيف تعمل الخدمة؟</button>
      </div>
      <div class="hero-preview-card">
        <div class="row-between">
          <span class="hero-sample-label">مثال على طلب بحث</span>
          <span class="badge badge-emerald">جاهز للمعاينة</span>
        </div>
        <div class="mono hero-preview-code" dir="ltr">RES-2026-0042</div>
        <div class="hero-sample-title">أثر التحول الرقمي على جودة الخدمات المصرفية</div>
        <div class="hero-sample-meta"><span>35 صفحة</span><span class="hero-format" dir="ltr" aria-label="Word وPDF">Word+PDF</span></div>
      </div>
    </section>

    <section id="how-section" class="landing-section" aria-labelledby="how-title">
      <h2 class="h2" id="how-title">كيف تعمل الخدمة؟</h2>
      <ol class="landing-process">
        <li><div><strong>قدّم طلبك</strong><p>أرسل تفاصيل بحثك أو اطلب اقتراح ثلاثة عناوين.</p></div></li>
        <li><div><strong>تابع بحثك</strong><p>يتولى الباحث إعداده خلال 2–5 أيام، وتتابع عبر واتساب.</p></div></li>
        <li><div><strong>عاين ثم ادفع</strong><p>بعد تأكيد الدفع، حمّل Word وPDF واطلب التعديل عند الحاجة.</p></div></li>
      </ol>
    </section>

    <section class="landing-section white landing-prices" aria-labelledby="prices-title">
      <h2 class="h2" id="prices-title">الباقات والأسعار</h2>
      <p class="sub">تشمل الباقات Word وPDF والتعديل المجاني.</p>
      <div class="landing-price-grid">
        ${state.packages.map((p) => `
          <button type="button" class="price-card ${p.is_popular ? "featured" : ""}" data-pick-pkg="${p.pages}">
            <span class="package-pages">${p.pages} صفحة</span>
            <span class="landing-price">${fmtIQD(p.price_iqd)}</span>
            <span class="service-arrow" aria-hidden="true">‹</span>
          </button>`).join("")}
      </div>
    </section>

    <section class="landing-section" aria-labelledby="extras-title">
      <h2 class="h2" id="extras-title">الإحالات وقوالب التخرج</h2>
      <div class="service-list">
        <button class="card service-link" id="land-go-earn">
          <span><strong>اربح معنا</strong><small>عمولة 20% عن كل طلب مدفوع عبر رابطك.</small></span>
          <span class="service-arrow" aria-hidden="true">‹</span>
        </button>
        <button class="card service-link" id="land-go-story">
          <span><strong>قوالب التخرج</strong><small>خصّص قالبًا بصورتك واحفظه للمشاركة.</small></span>
          <span class="service-arrow" aria-hidden="true">‹</span>
        </button>
      </div>
    </section>

    <section class="landing-section white" aria-labelledby="faq-title">
      <h2 class="h2" id="faq-title">الأسئلة الشائعة</h2>
      <div class="faq-list">
      ${FAQS.map(
        (f, i) => `
        <div class="faq-item" data-flip-id="faq-${i}">
          <button class="faq-q" data-faq="${i}" aria-expanded="${state.openFaq === i}">
            <span>${esc(f.q)}</span>
            <svg class="faq-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
              <path d="${state.openFaq === i ? "M4 9H14 M9 9V9" : "M4 9H14 M9 4V14"}" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
          ${state.openFaq === i ? `<div class="faq-a">${esc(f.a)}</div>` : ""}
        </div>`
      ).join("")}
      </div>
      <a class="btn btn-outline landing-faq-support" target="_blank" rel="noopener" href="${getWhatsAppUrl("مرحباً فريق منصة بحثي، لدي استفسار بخصوص بحث التخرج")}">تواصل عبر واتساب</a>
    </section>

    <footer class="landing-footer">
      <div class="landing-footer-content">
        <span>© ${new Date().getFullYear()} منصة بحثي</span>
        <a class="privacy-link" href="./privacy.html">سياسة الخصوصية</a>
      </div>
    </footer>
  `;
}

// SCREEN 02: STUDENT AUTH (Signup / Login)
function renderAuth() {
  const savedRef = localStorage.getItem("bahth_ref_code") || "";
  const isSignup = state.authTab === "signup";
  return `
    ${renderTopbar({ title: "حساب الطالب", backScreen: "landing", backLabel: "الرئيسية", guideKey: "auth" })}
    <div class="page-pad">
      <h1 class="h1 page-heading">${isSignup ? "إنشاء حساب" : "تسجيل الدخول"}</h1>

      <div class="segmented">
        <button class="seg-btn ${isSignup ? "active" : ""}" data-auth-tab="signup">إنشاء حساب</button>
        <button class="seg-btn ${!isSignup ? "active" : ""}" data-auth-tab="login">تسجيل الدخول</button>
      </div>

      ${
        savedRef && isSignup
          ? `<div class="card" style="background:var(--emerald-tint);border-color:rgba(0,168,126,0.3);padding:10px 12px;">
              <div style="font-size:12px;font-weight:700;color:#007A5B;">✓ تم ربط كود الدعوة تلقائياً: <span class="mono">${esc(savedRef)}</span></div>
             </div>`
          : ""
      }

      <form id="auth-form" class="card">
        ${
          isSignup
            ? `
          <div class="field">
            <label for="a-name">الاسم الثلاثي للطالب *</label>
            <input id="a-name" class="input" required placeholder="أدخل اسمك الثلاثي..." />
          </div>
          <div class="field">
            <label for="a-email">البريد الإلكتروني *</label>
            <input id="a-email" type="email" class="input ltr" required placeholder="student@example.com" />
          </div>
          <div class="field">
            <label for="a-phone">رقم الهاتف *</label>
            <input id="a-phone" class="input ltr" required placeholder="07xxxxxxxxx" />
          </div>
          <div class="field">
            <label for="a-uni">الجامعة (اختياري)</label>
            <input id="a-uni" class="input" placeholder="مثال: جامعة بغداد / تكريت" />
          </div>
          <div class="field">
            <label for="a-ref">رمز الإحالة (اختياري)</label>
            <input id="a-ref" class="input mono" value="${esc(savedRef)}" placeholder="BHT-XXXXXX" />
          </div>
          <div class="field">
            <label for="a-pass">كلمة المرور *</label>
            <input id="a-pass" type="password" class="input" required minlength="6" placeholder="أدخل كلمة مرور (6 أحرف فأكثر)" />
          </div>`
            : `
          <div class="field">
            <label for="a-email">البريد الإلكتروني *</label>
            <input id="a-email" type="email" class="input ltr" required placeholder="student@example.com" />
          </div>
          <div class="field">
            <label for="a-pass">كلمة المرور *</label>
            <input id="a-pass" type="password" class="input" required placeholder="أدخل كلمة المرور..." />
          </div>`
        }
        <button type="submit" id="auth-submit-btn" class="btn btn-blue">
          ${isSignup ? "إنشاء الحساب" : "تسجيل الدخول"}
        </button>
      </form>
      <div class="auth-divider" aria-hidden="true">أو</div>
      <button type="button" id="auth-google-btn" class="btn btn-outline auth-google">
        المتابعة باستخدام <bdi lang="en">Google</bdi>
      </button>
      <div style="text-align:center;font-size:11.5px;color:var(--ink-3);margin-top:8px;">
        <a class="privacy-link" href="./privacy.html">سياسة الخصوصية</a>
      </div>
    </div>
  `;
}

// SCREEN 03: STUDENT HOME
function renderHome() {
  const firstName = state.profile?.full_name?.trim().split(/\s+/)[0];
  const readyOrder = state.orders.find((o) => o.status === "ready_preview" || o.status === "paid_unlocked");

  return `
    ${renderTopbar({ showHomeActions: true, guideKey: "home" })}
    <div class="page-pad">
      <div class="card-dark home-intro">
        <h1 class="h1">${firstName ? `أهلًا، ${esc(firstName)}` : "حساب الطالب"}</h1>
        <p class="sub">تابع بحوثك أو ابدأ طلبًا جديدًا.</p>
        <button class="btn btn-blue" data-go="wizard-1">اطلب بحثًا</button>
      </div>

      ${readyOrder ? `
        <button class="card service-link service-highlight" id="home-ready-banner">
          <span><strong>${readyOrder.download_unlocked ? "بحثك جاهز للتنزيل" : "بحثك جاهز للمعاينة"}</strong><small>${esc(readyOrder.title)} · <bdi class="mono">${esc(readyOrder.order_code)}</bdi></small></span>
          <span class="service-arrow" aria-hidden="true">‹</span>
        </button>` : ""}

      <div class="service-list" aria-label="خدمات حسابك">
        <button class="card service-link" data-go="my-orders">
          <span><strong>بحوثي</strong><small>${state.orders.length ? `عدد الطلبات: ${state.orders.length}` : "لا توجد طلبات بعد"}</small></span>
          <span class="service-arrow" aria-hidden="true">‹</span>
        </button>
        <button class="card service-link" data-go="earn">
          <span><strong>اربح معنا</strong><small>الرصيد المتاح: ${fmtIQD(state.partner?.available_iqd || 0)}</small></span>
          <span class="service-arrow" aria-hidden="true">‹</span>
        </button>
        <button class="card service-link" data-go="story">
          <span><strong>قوالب التخرج</strong><small>صمّم صورة لمشاركتها.</small></span>
          <span class="service-arrow" aria-hidden="true">‹</span>
        </button>
      </div>
    </div>
  `;
}

// SCREEN 04: WIZARD STEP 1 (Cover + Branching)
function renderWizard1() {
  const w = state.wizard;
  return `
    ${renderTopbar({ title: "الخطوة 1 من 4", backScreen: "home", backLabel: "الرئيسية", guideKey: "wizard-1" })}
    <div class="page-pad">
      <div class="step-bar"><div class="step-seg done"></div><div class="step-seg"></div><div class="step-seg"></div><div class="step-seg"></div></div>
      <h1 class="h1 page-heading">بيانات الغلاف</h1>

      <div class="field">
        <label>التخصص العام *</label>
        <div class="chip-grid">
          ${DISCIPLINES.map(
            (d) => `<button type="button" class="choice-chip ${w.discipline === d ? "active" : ""}" data-disc="${esc(d)}">${esc(d)}</button>`
          ).join("")}
        </div>
      </div>

      <div class="card">
        <div class="field"><label for="w-uni">اسم الجامعة *</label><input id="w-uni" class="input" value="${esc(w.university)}" placeholder="اكتب اسم جامعتك..." /></div>
        <div class="grid-2">
          <div class="field"><label for="w-col">الكلية *</label><input id="w-col" class="input" value="${esc(w.college)}" placeholder="اسم الكلية..." /></div>
          <div class="field"><label for="w-dept">القسم العلمي *</label><input id="w-dept" class="input" value="${esc(w.department)}" placeholder="اسم القسم..." /></div>
        </div>
        <div class="field"><label for="w-stu">أسماء الطلبة *</label><input id="w-stu" class="input" value="${esc(w.student_names)}" placeholder="الاسم الثلاثي (+ أسماء المشاركين إن وجدوا)" /></div>
        <div class="grid-2">
          <div class="field">
            <label>اللقب العلمي</label>
            <select id="w-sup-title" class="select">
              ${SUPERVISOR_TITLES.map((t) => `<option value="${esc(t)}" ${w.supervisor_title === t ? "selected" : ""}>${esc(t)}</option>`).join("")}
            </select>
          </div>
          <div class="field"><label>اسم الأستاذ المشرف</label><input id="w-sup-name" class="input" value="${esc(w.supervisor_name)}" placeholder="اسم المشرف (إن عُرف)" /></div>
        </div>
        <div class="grid-3">
          <div class="field"><label>المرحلة</label><input id="w-stage" class="input" value="${esc(w.stage)}" /></div>
          <div class="field"><label>سنة التخرج</label><input id="w-gyear" class="input" value="${esc(w.graduation_year)}" /></div>
          <div class="field"><label>العام الدراسي</label><input id="w-ayear" class="input" value="${esc(w.academic_year)}" /></div>
        </div>
        <div style="font-size:11.5px;color:var(--ink-2);">✓ تُدرج عبارة البكالوريوس وشعار الجامعة بالواجهة تلقائياً.</div>
      </div>

      <div class="stack-8">
        <button class="btn btn-blue" id="w1-next-full">لدي عنوان وتفاصيل ‹</button>
        <button class="btn btn-outline" id="w1-next-quick">تقديم سريع بلا عنوان</button>
      </div>
    </div>
  `;
}

// SCREEN 05A: WIZARD STEP 2 (Full Specs)
function renderWizard2A() {
  const w = state.wizard;
  return `
    ${renderTopbar({ title: "الخطوة 2 من 4", backScreen: "wizard-1", backLabel: "السابق", guideKey: "wizard-2a" })}
    <div class="page-pad">
      <div class="step-bar"><div class="step-seg done"></div><div class="step-seg done"></div><div class="step-seg"></div><div class="step-seg"></div></div>
      <h1 class="h1" style="font-size:23px;">مواصفات البحث</h1>

      <div class="segmented" style="margin-top:10px;">
        <button class="seg-btn active" data-mode="full">لدي عنوان وتفاصيل</button>
        <button class="seg-btn" data-mode="quick">ليس لدي عنوان (أساسي)</button>
      </div>

      <div class="card">
        <div class="field">
          <label>عنوان البحث *</label>
          <input id="w-title" class="input" value="${esc(w.title)}" placeholder="اكتب عنوان بحثك أو الفكرة المقترحة..." />
        </div>

        <div class="field">
          <label>اختر نوع البحث *</label>
          <div class="grid-3">
            ${[
              ["applied", "عملي", "ميداني / تطبيقي"],
              ["theoretical", "نظري", "مكتبي / مراجع"],
              ["auto", "حسب الأنسب", "يحدده الباحث"],
            ]
              .map(
                ([k, t, s]) => `
              <button type="button" class="pkg-tile ${w.research_type === k ? "active" : ""}" data-rtype="${k}">
                <div class="pkg-p">${t}</div><div class="pkg-c">${s}</div>
              </button>`
              )
              .join("")}
          </div>
        </div>

        <div class="field">
          <label>عدد الصفحات والسعر *</label>
          <div class="grid-4">
            ${state.packages
              .map(
                (p) => `
              <button type="button" class="pkg-tile ${Number(w.pages_count) === Number(p.pages) ? "active" : ""}" data-pages="${p.pages}" data-price="${p.price_iqd}">
                <div class="pkg-p">${p.pages} ص</div>
                <div class="pkg-c">${Math.round(p.price_iqd / 1000)} ألف</div>
              </button>`
              )
              .join("")}
          </div>
        </div>

        <div class="grid-2">
          <div class="field">
            <label>لغة البحث</label>
            <select id="w-lang" class="select">
              ${["العربية", "الإنجليزية", "ثنائي اللغة"].map((l) => `<option ${w.language === l ? "selected" : ""}>${l}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>موعد التسليم المطلوب *</label>
            <input id="w-due" type="date" class="input ltr" value="${esc(w.due_date)}" />
          </div>
        </div>

        <div class="grid-2">
          <div class="field">
            <label>هيكلية المباحث</label>
            <select id="w-struct" class="select">
              ${["4 مباحث (قياسي)", "3 مباحث (مختصر)", "فصلان ومباحث"].map((s) => `<option ${w.chapters_structure === s ? "selected" : ""}>${s}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>المنهج العلمي</label>
            <select id="w-meth" class="select">
              ${["حسب البحث", "المنهج الوصفي التحليلي", "المنهج الاستقرائي", "المنهج التجريبي", "دراسة حالة"].map((m) => `<option ${w.methodology === m ? "selected" : ""}>${m}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label>نظام التوثيق والمصادر (في المبحث الثاني فقط)</label>
          <select id="w-cite" class="select">
            ${["APA", "داخل المتن (النجفي، 1988، ص222)", "تهميش أسفل كل صفحة", "IEEE المرقم [1]"].map((c) => `<option ${w.citation_style === c ? "selected" : ""}>${c}</option>`).join("")}
          </select>
        </div>

        <div class="row-between" style="background:var(--emerald-tint);padding:10px 12px;border-radius:12px;">
          <span style="font-size:12.5px;font-weight:700;color:#052e22;">السعر المحدد (${w.pages_count} صفحة):</span>
          <span style="font-size:16px;font-weight:800;color:#007A5B;">${fmtIQD(w.price_iqd)}</span>
        </div>
      </div>

      <button class="btn btn-blue" id="w2a-next">متابعة إلى المرفقات</button>
    </div>
  `;
}

// SCREEN 05B: QUICK SUBMISSION (No Title)
function renderWizard2B() {
  const w = state.wizard;
  return `
    ${renderTopbar({ title: "تقديم سريع • 2 من 3", backScreen: "wizard-1", backLabel: "السابق", guideKey: "wizard-2b" })}
    <div class="page-pad">
      <div class="step-bar three"><div class="step-seg done"></div><div class="step-seg done"></div><div class="step-seg"></div></div>
      <h1 class="h1" style="font-size:23px;">التقديم السريع</h1>

      <div class="segmented" style="margin-top:10px;">
        <button class="seg-btn" data-mode="full">لدي عنوان وتفاصيل</button>
        <button class="seg-btn active" data-mode="quick">ليس لدي عنوان (أساسي)</button>
      </div>

      <div class="card">
        <div class="field">
          <label for="wq-idea">فكرة البحث (اختياري)</label>
          <input id="wq-idea" class="input" value="${esc(w.title)}" placeholder="مثال: التسويق أو الإدارة، أو اتركه فارغاً لنقترح لك..." />
        </div>

        <div class="field">
          <label>المساعدة المطلوبة *</label>
          <div class="grid-2">
            <button type="button" class="pkg-tile ${w.quick_assist_type === "suggest_all" ? "active" : ""}" data-qassist="suggest_all">
              <div class="pkg-p">اقترحوا لي كل شيء</div>
              <div class="pkg-c">3 عناوين + كافة التفاصيل</div>
            </button>
            <button type="button" class="pkg-tile ${w.quick_assist_type === "general_idea" ? "active" : ""}" data-qassist="general_idea">
              <div class="pkg-p">لدي فكرة عامة فقط</div>
              <div class="pkg-c">نصوغ العنوان والمنهج لك</div>
            </button>
          </div>
        </div>

        <div class="grid-2">
          <div class="field">
            <label>لغة البحث</label>
            <select id="wq-lang" class="select">
              ${["العربية", "الإنجليزية"].map((l) => `<option ${w.language === l ? "selected" : ""}>${l}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>الصفحات والسعر</label>
            <select id="wq-pkg" class="select">
              ${state.packages
                .map(
                  (p) => `<option value="${p.pages}" ${Number(w.pages_count) === Number(p.pages) ? "selected" : ""}>${p.pages} ص • ${Math.round(p.price_iqd / 1000)} ألف</option>`
                )
                .join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="wq-phone">رقم واتساب *</label>
          <input id="wq-phone" class="input ltr" value="${esc(w.whatsapp_phone)}" placeholder="07xxxxxxxxx" />
        </div>

        <div class="field">
          <label for="wq-notes">ملاحظات (اختياري)</label>
          <textarea id="wq-notes" class="textarea" placeholder="موعد التسليم أو أي توجيه من مشرفك...">${esc(w.notes)}</textarea>
        </div>

      </div>

      <button class="btn btn-blue" id="w2b-next">مراجعة الطلب</button>
    </div>
  `;
}

// SCREEN 06: WIZARD STEP 3 (Tools & Attachments)
function renderWizard3() {
  const w = state.wizard;
  return `
    ${renderTopbar({ title: "الخطوة 3 من 4", backScreen: "wizard-2a", backLabel: "السابق", guideKey: "wizard-3" })}
    <div class="page-pad">
      <div class="step-bar"><div class="step-seg done"></div><div class="step-seg done"></div><div class="step-seg done"></div><div class="step-seg"></div></div>
      <h1 class="h1 page-heading">المرفقات والمتابعة</h1>

      <div class="card">
        <div class="field">
          <label>مكان التطبيق / المؤسسة (اختياري)</label>
          <input id="w-place" class="input" value="${esc(w.application_place)}" placeholder="اسم المؤسسة أو الدائرة إن كان البحث عملياً..." />
        </div>

        <div class="field">
          <label>الصفحات الاختيارية والمستخلص (حسب القسم)</label>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">
            <button type="button" class="toggle-pill ${w.include_quran ? "active" : ""}" data-tog="include_quran">${w.include_quran ? "●" : "○"} الآية القرآنية</button>
            <button type="button" class="toggle-pill ${w.include_dedication ? "active" : ""}" data-tog="include_dedication">${w.include_dedication ? "●" : "○"} الإهداء</button>
            <button type="button" class="toggle-pill ${w.include_supervisor_ack ? "active" : ""}" data-tog="include_supervisor_ack">${w.include_supervisor_ack ? "●" : "○"} إقرار المشرف</button>
            <button type="button" class="toggle-pill ${w.include_arabic_abstract ? "active" : ""}" data-tog="include_arabic_abstract">${w.include_arabic_abstract ? "●" : "○"} المستخلص العربي</button>
            <button type="button" class="toggle-pill ${w.include_english_abstract ? "active" : ""}" data-tog="include_english_abstract">${w.include_english_abstract ? "●" : "○"} Abstract وغلاف إنجليزي</button>
          </div>
        </div>

        <div class="field">
          <label>مرفق للباحث (اختياري)</label>
          <label class="dropzone" for="w-file-input" style="display:block;">
            <div class="dropzone-ico">↑</div>
            <div style="font-weight:700;font-size:13px;">
              ${w.attachmentName ? `✓ تم اختيار: ${esc(w.attachmentName)}` : "ارفع دليل القسم، خطة البحث أو استبيان (PDF / Word)"}
            </div>
          </label>
          <input id="w-file-input" type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" class="hidden" />
        </div>

        <div class="field">
          <label>الآية القرآنية الخاصة بك (إن وجدت)</label>
          <input id="w-quran" class="input" value="${esc(w.quran_verse)}" placeholder="اكتب الآية أو السورة ورقمها (أو اتركه لنختار لك)..." />
        </div>

        <div class="field">
          <label for="w-phone3">رقم واتساب للمتابعة *</label>
          <input id="w-phone3" class="input ltr" value="${esc(w.whatsapp_phone)}" placeholder="07xxxxxxxxx" />
        </div>

        <div class="field">
          <label>ملاحظات إضافية للباحث (اختياري)</label>
          <textarea id="w-notes3" class="textarea" placeholder="توجيهات مشرفك إن وجدت (حجم العينة، صياغة الفرضيات، نص الإهداء)...">${esc(w.notes)}</textarea>
        </div>
      </div>

      <button class="btn btn-blue" id="w3-next">مراجعة الطلب</button>
    </div>
  `;
}

// SCREEN 07: WIZARD STEP 4 (Review & Submit)
function renderWizard4() {
  const w = state.wizard;
  const backTarget = w.submission_mode === "quick" ? "wizard-2b" : "wizard-3";
  const rtypeLabel = w.research_type === "applied" ? "ميداني / تطبيقي" : w.research_type === "theoretical" ? "نظري / مكتبي" : "يحدده الباحث الأنسب";
  return `
    ${renderTopbar({ title: w.submission_mode === "quick" ? "الخطوة 3 من 3" : "الخطوة 4 من 4", backScreen: backTarget, backLabel: "السابق", guideKey: "wizard-4" })}
    <div class="page-pad">
      <div class="step-bar ${w.submission_mode === "quick" ? "three" : ""}"><div class="step-seg done"></div><div class="step-seg done"></div><div class="step-seg done"></div>${w.submission_mode === "quick" ? "" : '<div class="step-seg done"></div>'}</div>
      <h1 class="h1" style="font-size:23px;margin-bottom:12px;">مراجعة الطلب</h1>

      <div class="card">
        <div class="row-between" style="margin-bottom:6px;">
          <span style="font-weight:800;font-size:13.5px;">بيانات الغلاف</span>
          <button class="back-btn" data-go="wizard-1">تعديل</button>
        </div>
        <div style="font-size:12.5px;color:var(--ink-2);line-height:1.7;">
          <div>${esc(w.university)} • ${esc(w.college || "—")} • ${esc(w.department || w.discipline)}</div>
          <div>الطالب: <strong style="color:var(--ink);">${esc(w.student_names)}</strong> (${esc(w.stage)})</div>
          <div>المشرف: ${esc(w.supervisor_title)} ${esc(w.supervisor_name || "سيُضاف لاحقاً")} | ${esc(w.graduation_year)}</div>
        </div>
      </div>

      <div class="card">
        <div class="row-between" style="margin-bottom:6px;">
          <span style="font-weight:800;font-size:13.5px;">مواصفات البحث</span>
          <button class="back-btn" data-go="${w.submission_mode === "quick" ? "wizard-2b" : "wizard-2a"}">تعديل</button>
        </div>
        <div style="font-size:12.5px;color:var(--ink-2);line-height:1.7;">
          <div>العنوان: <strong style="color:var(--ink);">${esc(w.title || "تقديم سريع: اقتراح 3 عناوين مميزة")}</strong></div>
          <div>النوع: ${rtypeLabel} • <strong>${w.pages_count} صفحة</strong> • السعر: <strong style="color:#007A5B;">${fmtIQD(w.price_iqd)}</strong></div>
          <div>اللغة: ${esc(w.language)} • موعد التسليم: ${esc(w.due_date || "خلال 2–5 أيام")}</div>
          <div>التوثيق: ${esc(w.citation_style)} (في المبحث الثاني فقط)</div>
          ${w.attachmentName ? `<div>المرفق: 📎 ${esc(w.attachmentName)}</div>` : ""}
        </div>
      </div>

      <details class="card disclosure">
        <summary>هيكل البحث</summary>
        <ul class="sub">
          <li>الغلاف والصفحات التمهيدية</li>
          <li>المنهجية</li>
          <li>الإطار النظري والتوثيق</li>
          <li>الإطار التطبيقي والنتائج</li>
          <li>التوصيات والمصادر والملاحق</li>
        </ul>
      </details>

      <button class="btn btn-blue" id="w4-submit-btn">إرسال الطلب</button>
    </div>
  `;
}

// SCREEN 08: THANK YOU
function renderThankYou() {
  const o = state.lastSubmittedOrder || state.orders[0];
  const code = o?.order_code || "RES-2026-NEW";
  const waMsg = `مرحباً فريق منصة بحثي، لقد قدّمت طلب بحث جديد برقم ${code} — الطالب: ${o?.student_names || state.profile?.full_name || ""}`;
  return `
    ${renderTopbar({ title: "تم استلام الطلب", backScreen: "home", backLabel: "الرئيسية", guideKey: "home" })}
    <div class="page-pad">
      <div class="card" style="text-align:center;padding:24px 16px;">
        <div class="confirmation-motion" aria-hidden="true">
          <strong>✓</strong><i class="confirmation-spark"></i><i class="confirmation-spark"></i><i class="confirmation-spark"></i>
        </div>
        <span class="badge badge-indigo mono" style="font-size:12.5px;">${esc(code)}</span>
        <h1 class="h1" style="font-size:24px;margin-top:10px;">تم استلام طلبك</h1>
        <p class="sub" style="margin-top:6px;">تابع حالة الطلب من «بحوثي» أو تواصل معنا عبر واتساب.</p>
      </div>

      <div class="stack-8">
        <button class="btn btn-blue" data-go="my-orders">عرض بحوثي</button>
        <a class="btn btn-soft-emerald" style="text-decoration:none;" target="_blank" rel="noopener" href="${getWhatsAppUrl(waMsg)}">تواصل عبر واتساب</a>
      </div>
    </div>
  `;
}

// MY ORDERS LIST + ROUTER TO PREVIEW / UNLOCKED
function renderMyOrders() {
  return `
    ${renderTopbar({ showHomeActions: true, guideKey: "preview" })}
    <div class="page-pad">
      <div class="row-between" style="margin-bottom:12px;">
        <div>
          <h1 class="h1" style="font-size:23px;">بحوثي</h1>
        </div>
        <button class="pill-btn pill-btn-blue" data-go="wizard-1">+ طلب جديد</button>
      </div>

      ${
        state.orders.length === 0
          ? `<div class="card" style="text-align:center;padding:28px 16px;">
              <div style="font-size:34px;margin-bottom:8px;">📄</div>
              <h3 class="h3">لا توجد طلبات بعد</h3>
              <p class="sub" style="margin:6px 0 14px;">ستظهر طلباتك هنا بعد تقديمها.</p>
              <button class="btn btn-blue" data-go="wizard-1">اطلب بحثًا</button>
             </div>`
          : state.orders
              .map((o) => {
                const sm = STATUS_META[o.status] || { label: o.status, cls: "badge-blue" };
                const canPreview = o.word_file_path && o.pdf_file_path && !o.download_unlocked;
                const canDownload = o.download_unlocked && o.payment_status === "confirmed";
                return `
                  <div class="card">
                    <div class="row-between" style="margin-bottom:6px;">
                      <span class="badge badge-indigo mono">${esc(o.order_code)}</span>
                      <span class="badge ${sm.cls}">${esc(sm.label)}</span>
                    </div>
                    <h3 class="h3">${esc(o.title)}</h3>
                    <div class="sub">${esc(o.university)} • ${o.pages_count} صفحة • ${fmtIQD(o.price_iqd)}</div>
                    ${
                      o.payment_status === "rejected"
                        ? `<div class="badge badge-red" style="margin-top:8px;">أعد رفع وصل الدفع</div>`
                        : ""
                    }
                    <div class="row" style="margin-top:12px;">
                      ${
                        canDownload
                          ? `<button class="btn btn-emerald btn-sm" data-open-unlocked="${o.id}">عرض الملفات</button>`
                          : canPreview
                          ? `<button class="btn btn-blue btn-sm" data-open-preview="${o.id}">معاينة البحث</button>`
                          : `<button class="btn btn-outline btn-sm" data-open-preview="${o.id}">عرض حالة الطلب</button>`
                      }
                    </div>
                  </div>`;
              })
              .join("")
      }
    </div>
  `;
}

// SCREEN 09: PROTECTED PREVIEW
function renderPreview() {
  const o = getSelectedOrder();
  if (!o) return renderMyOrders();
  const isReady = Boolean(o.word_file_path && o.pdf_file_path);
  const wm = `معاينة محمية • غير مدفوع • ${o.order_code} • ${state.profile?.email || ""}`;
  const summary = [
    ["المنهجية", o.preview_summary?.ch1],
    ["الإطار النظري", o.preview_summary?.ch2],
    ["الإطار التطبيقي", o.preview_summary?.ch3],
  ].filter(([, body]) => body);

  return `
    ${renderTopbar({ title: "معاينة محمية", backScreen: "my-orders", backLabel: "بحوثي", guideKey: "preview" })}
    <div class="page-pad">
      <h1 class="h1 page-heading">${isReady ? "معاينة البحث" : "حالة الطلب"}</h1>
      <div class="card order-status">
        <div class="row-between">
          <span class="badge ${isReady ? "badge-emerald" : "badge-blue"}">${isReady ? "جاهز للمعاينة" : "قيد الإعداد"}</span>
          <bdi class="mono sub">${esc(o.order_code)}</bdi>
        </div>
        <h2 class="h3">${esc(o.title)}</h2>
        <p class="sub">${isReady ? "التنزيل متاح بعد تأكيد الدفع." : "تظهر معاينة البحث هنا بعد اكتماله."}</p>
      </div>

      ${o.payment_status === "receipt_uploaded"
        ? '<div class="card order-message badge-amber">وصل الدفع قيد المراجعة.</div>'
        : o.payment_status === "rejected"
          ? '<div class="card order-message badge-red">أعد رفع صورة واضحة لوصل الدفع.</div>'
          : ""}

      ${isReady || o.preview_pdf_path || summary.length ? `<div class="protected-doc-wrap">
        <div class="watermark-layer" aria-hidden="true">
          <div class="watermark-line">${esc(wm)}</div>
          <div class="watermark-line">معاينة محمية • غير مدفوع • ${esc(o.order_code)} • يمنع النسخ والتصوير</div>
          <div class="watermark-line">معاينة محمية • منصة بحثي • ${esc(o.order_code)}</div>
          <div class="watermark-line">${esc(wm)}</div>
        </div>

        <div style="position:relative;z-index:2;">
          <div style="text-align:center;border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:12px;">
            <div style="font-size:11.5px;color:var(--ink-2);">${esc(o.university)} • ${esc(o.college || "")} • ${esc(o.department || o.discipline)}</div>
            <h2 class="h2" style="font-size:17px;margin:6px 0;">${esc(o.title)}</h2>
            <div style="font-size:12px;color:var(--ink-2);">إعداد: ${esc(o.student_names)} | إشراف: ${esc(o.supervisor_title || "")} ${esc(o.supervisor_name || "—")}</div>
          </div>

          <div id="pdf-preview-container" class="pdf-canvas-list"></div>

          ${summary.length ? `
            <details class="disclosure preview-summary">
              <summary>ملخص البحث</summary>
              ${summary.map(([heading, body]) => `<h3 class="h3">${heading}</h3><p class="sub">${esc(body)}</p>`).join("")}
            </details>` : ""}
        </div>
      </div>` : ""}

      <div class="card-dark">
        <div class="row-between" style="margin-bottom:10px;">
          <span style="font-size:12.5px;color:#A1A1A6;">المبلغ المطلوب</span>
          <span style="font-size:18px;font-weight:800;color:#34D399;">${fmtIQD(o.price_iqd)}</span>
        </div>
        <button class="btn btn-blue" id="preview-go-pay" ${!isReady ? "disabled" : ""}>
          ${isReady ? "الانتقال إلى الدفع" : "الدفع بعد اكتمال البحث"}
        </button>
        <button class="btn btn-sm" style="margin-top:8px;background:rgba(255,255,255,0.10);color:#fff;" id="preview-free-rev">
          طلب تعديل مجاني
        </button>
      </div>
    </div>
  `;
}

// SCREEN 10: QR PAYMENT & RECEIPT UPLOAD
function renderPayment() {
  const o = getSelectedOrder();
  if (!o) return renderMyOrders();
  const ps = state.paymentSettings;

  return `
    ${renderTopbar({ title: "الدفع الآمن", backScreen: "preview", backLabel: "المعاينة", guideKey: "payment" })}
    <div class="page-pad">
      <h1 class="h1" style="font-size:23px;">الدفع</h1>
      <p class="sub" style="margin-bottom:14px;">حوّل المبلغ ثم ارفع صورة الوصل.</p>

      <div class="qr-card">
        <div style="font-size:26px;font-weight:800;color:#34D399;">${fmtIQD(o.price_iqd)}</div>
        <div style="font-size:12px;color:#A1A1A6;margin-top:2px;">المبلغ المطلوب (<span class="mono">${esc(o.order_code)}</span>)</div>
        <div class="qr-frame">
          ${ps.qr_image_url ? `<img src="${esc(ps.qr_image_url)}" alt="باركود الدفع" />` : generateFallbackQrSvg("بحثي")}
        </div>
        <div style="font-size:12px;color:#58A6FF;font-weight:700;">${esc(ps.payment_methods_label)}</div>
        <div style="font-size:13px;font-weight:700;margin-top:3px;">${esc(ps.account_name)}</div>
        <div class="row" style="justify-content:center;margin-top:8px;">
          <span class="badge badge-dark mono" style="font-size:13px;padding:6px 12px;">${esc(ps.wallet_number)}</span>
          <button class="pill-btn pill-btn-ghost-dark" id="copy-wallet-btn">نسخ الرقم</button>
        </div>
      </div>

      <form id="receipt-form" class="card">
        <div class="field">
          <label for="pay-method">طريقة التحويل</label>
          <select id="pay-method" class="select">
            <option value="zaincash">زين كاش (ZainCash)</option>
            <option value="kicard">كي كارد (QiCard)</option>
            <option value="mastercard">ماستر كارد (MasterCard)</option>
            <option value="asia">آسيا حوالة</option>
          </select>
        </div>
        <div class="field">
          <label>رفع صورة وصل الدفع *</label>
          <label class="dropzone" for="receipt-file" style="display:block;">
            <div class="dropzone-ico">↑</div>
            <div id="receipt-file-label" style="font-weight:700;font-size:13px;">اختر صورة الوصل</div>
            <div style="font-size:11.5px;color:var(--ink-3);margin-top:2px;">أظهر المبلغ وتاريخ التحويل.</div>
            <img id="receipt-preview-img" class="hidden" style="max-height:150px;margin:10px auto 0;border-radius:10px;display:block;" alt="معاينة الوصل" />
          </label>
          <input id="receipt-file" type="file" accept="image/*" required class="hidden" />
        </div>
        <div class="field">
          <label for="pay-ref">رقم العملية أو اسم المحوّل (اختياري)</label>
          <input id="pay-ref" class="input" placeholder="مثال: حوالة #88412 أو اسم الحساب المحوّل منه" />
        </div>
        <button type="submit" id="receipt-submit-btn" class="btn btn-blue">إرسال الوصل</button>
      </form>
    </div>
  `;
}

// SCREEN 11: UNLOCKED DOWNLOAD + FREE REVISION
function renderOrderUnlocked() {
  const o = getSelectedOrder();
  if (!o) return renderMyOrders();

  return `
    ${renderTopbar({ showHomeActions: true, guideKey: "order-unlocked" })}
    <div class="page-pad">
      <h1 class="h1 page-heading">تنزيل البحث</h1>
      <div class="card">
        <div class="row-between" style="margin-bottom:8px;">
          <span class="badge badge-indigo mono">${esc(o.order_code)}</span>
          <span class="badge badge-emerald">تم تأكيد الدفع</span>
        </div>
        <h2 class="h2" style="font-size:18px;">${esc(o.title)}</h2>
        <p class="sub" style="margin-bottom:12px;">${o.pages_count} صفحة</p>

        <div class="stack-8">
          <button class="btn btn-blue" id="dl-word-btn">تنزيل Word</button>
          <button class="btn btn-dark" id="dl-pdf-btn">تنزيل PDF</button>
          <button class="btn btn-soft-blue" id="unlocked-rev-btn">طلب تعديل مجاني</button>
        </div>
      </div>
      <div class="service-list" aria-label="خدمات أخرى">
        <button class="card service-link" data-go="earn"><strong>اربح معنا</strong><span class="service-arrow" aria-hidden="true">‹</span></button>
        <button class="card service-link" data-go="story"><strong>قوالب التخرج</strong><span class="service-arrow" aria-hidden="true">‹</span></button>
      </div>
    </div>
  `;
}

// SCREEN 12: EARN 20% IQD PARTNERS
function renderEarn() {
  const pt = state.partner || {
    referral_code: state.profile?.referral_code || "BHT-NEW",
    partner_tier: state.profile?.partner_tier || "student",
    payout_method: state.profile?.payout_method || "zaincash",
    payout_account: state.profile?.payout_account || "",
    available_iqd: 0,
    pending_payout_iqd: 0,
    paid_out_iqd: 0,
    paid_referrals_count: 0,
    total_referrals_count: 0,
    commissions: [],
    payouts: [],
  };
  const target = state.paymentSettings.free_research_referrals_target || 5;
  const minPayout = state.paymentSettings.min_payout_iqd || 10000;
  const pct = Math.min(100, Math.round((pt.paid_referrals_count / target) * 100));
  const refUrl = getReferralLink();
  const shareText = `استخدم كودي (${pt.referral_code}) في منصة بحثي لإعداد بحث تخرجك بفريق أكاديمي مختص ومعاينة كاملة قبل الدفع: ${refUrl}`;

  return `
    ${renderTopbar({ title: "اربح معنا 20%", backScreen: "home", backLabel: "الرئيسية", guideKey: "earn" })}
    <div class="page-pad">
      <div class="card-dark">
        <span class="badge badge-emerald">عمولة الإحالة 20%</span>
        <div style="font-size:12px;color:#A1A1A6;margin-top:10px;">الرصيد المتاح للسحب</div>
        <div style="font-size:32px;font-weight:800;color:#fff;margin-top:2px;">${fmtIQD(pt.available_iqd)}</div>
        ${pt.pending_payout_iqd > 0 ? `<div style="font-size:11.5px;color:#FBBF24;">قيد التحويل: ${fmtIQD(pt.pending_payout_iqd)}</div>` : ""}
        <div class="progress-track" style="margin:12px 0 6px;"><div class="progress-fill" style="width:${pct}%;"></div></div>
        <div style="font-size:11.5px;color:#D1D1D6;margin-bottom:14px;">
          الإحالات المدفوعة: ${pt.paid_referrals_count} من ${target}
        </div>

        <div class="row-between" style="background:rgba(255,255,255,0.08);border-radius:12px;padding:10px 12px;margin-bottom:10px;">
          <div>
            <div style="font-size:11px;color:#A1A1A6;">رمز الدعوة</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:#34D399;">${esc(pt.referral_code)}</div>
          </div>
          <button class="pill-btn pill-btn-emerald" id="copy-ref-btn">نسخ الرابط</button>
        </div>

        <div class="grid-2">
          <a class="btn btn-sm" style="background:#25D366;color:#052e22;text-decoration:none;" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(shareText)}">مشاركة في واتساب</a>
          <a class="btn btn-sm" style="background:#2AABEE;color:#fff;text-decoration:none;" target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(refUrl)}&text=${encodeURIComponent(shareText)}">مشاركة في تيليجرام</a>
        </div>
      </div>

      <div class="card">
        <div style="font-weight:800;font-size:13px;margin-bottom:8px;">فئة حساب الشراكة</div>
        <div class="grid-4">
          ${PARTNER_TIERS.map(
            (t) => `<button type="button" class="choice-chip ${pt.partner_tier === t.id ? "active" : ""}" style="padding:8px 4px;font-size:11px;" data-tier="${t.id}">${t.label}</button>`
          ).join("")}
        </div>
      </div>

      <div class="card">
        <h3 class="h3" style="margin-bottom:8px;">سجل الأرباح</h3>
        ${
          pt.commissions.length === 0
            ? `<div style="text-align:center;padding:12px 6px;color:var(--ink-2);font-size:12.5px;">
                <div style="font-weight:700;color:var(--ink);margin-bottom:4px;">لا توجد أرباح مسجلة بعد</div>
                تظهر العمولة هنا عند تأكيد دفع الطلب المحال.
               </div>`
            : `<div class="stack-8">${pt.commissions
                .map(
                  (c) => `
                <div class="row-between" style="padding:8px 0;border-bottom:1px solid var(--border);">
                  <div>
                    <div style="font-weight:700;font-size:13px;">${esc(c.student_name)}</div>
                    <div class="sub mono" style="font-size:11px;">${esc(c.order_code)} • ${esc(c.university)}</div>
                  </div>
                  <div style="text-align:left;">
                    <div style="font-weight:800;color:#007A5B;">+${fmtIQD(c.commission_iqd)}</div>
                    <span class="badge ${c.status === "earned" ? "badge-emerald" : c.status === "paid_out" ? "badge-blue" : "badge-amber"}">
                      ${c.status === "earned" ? "متاح للسحب ✓" : c.status === "paid_out" ? "تم التحويل ✓" : "بانتظار الدفع"}
                    </span>
                  </div>
                </div>`
                )
                .join("")}</div>`
        }
      </div>

      <form id="payout-form" class="card">
        <h3 class="h3" style="margin-bottom:10px;">سحب الأرباح</h3>
        <div class="grid-4" style="margin-bottom:12px;">
          ${PAYOUT_METHODS.map(
            (m) => `<button type="button" class="choice-chip ${pt.payout_method === m.id ? "active" : ""}" style="padding:8px 4px;font-size:11.5px;" data-pmethod="${m.id}">${m.label}</button>`
          ).join("")}
        </div>
        <div class="field">
          <label>رقم محفظة زين كاش / البطاقة</label>
          <input id="payout-acc" class="input ltr" value="${esc(pt.payout_account || state.profile?.phone || "")}" placeholder="07xxxxxxxxx" />
        </div>
        <button type="submit" id="payout-submit-btn" class="btn ${pt.available_iqd >= minPayout ? "btn-emerald" : "btn-outline"}" ${pt.available_iqd < minPayout ? "disabled" : ""}>
          ${
            pt.available_iqd >= minPayout
              ? `طلب سحب ${fmtIQD(pt.available_iqd)} الآن ✓`
              : `يُفتح السحب عند وصول رصيدك إلى ${fmtIQD(minPayout)}`
          }
        </button>
      </form>
    </div>
  `;
}

// SCREENS 13A, 13B, 14: GRADUATION STORY STUDIO
function renderStory() {
  const s = state.story;
  const isNavy = s.template === "navy";
  const stageStyle = `background:${esc(s.bgColor)};`;

  return `
    ${renderTopbar({ title: "قوالب التخرج", backScreen: "home", backLabel: "الرئيسية", guideKey: "story" })}
    <div class="page-pad">
      <div class="grid-3" style="margin-bottom:12px;">
        <button class="choice-chip ${!isNavy && s.viewMode === "edit" ? "active" : ""}" data-stpl="cream">كريمي رسمي ${!isNavy ? "✓" : ""}</button>
        <button class="choice-chip ${isNavy && s.viewMode === "edit" ? "active" : ""}" data-stpl="navy">كحلي ملكي ${isNavy ? "✓" : ""}</button>
        <button class="choice-chip ${s.viewMode === "ready" ? "active" : ""}" id="story-mode-ready">معاينة</button>
      </div>

      <div class="story-stage ${isNavy ? "navy" : "cream"}" style="${stageStyle}">
        <img src="./assets/grad-cap.png" class="story-cap-decor" alt="" />
        <img src="./assets/grad-emblem.webp" class="story-emblem-decor" alt="" />
        <img src="./assets/grad-diploma.png" class="story-diploma-decor" alt="" />
        <div class="story-year-col"><span>2</span><span>0</span><span>2</span><span>7</span></div>

        <div style="position:relative;z-index:2;text-align:center;margin-top:8px;">
          <div style="font-size:10.5px;font-weight:800;letter-spacing:0.12em;opacity:0.75;">
            ${isNavy ? "CLASS OF 2027 ✦ ROYAL EDITION" : "GRADUATION EDITION ✦"}
          </div>
          <div style="font-size:18px;font-weight:800;margin-top:3px;">
            مبارك التخرّج — دفعة 2027
          </div>
        </div>

        <label class="story-photo-box" for="story-photo-input">
          ${
            s.photoDataUrl
              ? `<img src="${esc(s.photoDataUrl)}" alt="صورة الخريج" />`
              : `<div class="dropzone-ico">↑</div>
                 <div style="font-weight:800;font-size:13px;">ارفع صورتك</div>
`
          }
        </label>
        <input id="story-photo-input" type="file" accept="image/*" class="hidden" />

        <div style="position:relative;z-index:2;text-align:center;width:100%;padding:0 10px;">
          <div style="font-size:18px;font-weight:800;">${esc(s.displayName)}</div>
          ${
            s.showResearchTitle && s.researchTitle
              ? `<div style="font-size:12px;opacity:0.86;margin-top:3px;">«${esc(s.researchTitle)}»</div>`
              : ""
          }
          <div style="font-size:11px;opacity:0.75;margin-top:5px;">${esc(s.universityLine)}</div>
          <div class="mono" style="font-size:10.5px;opacity:0.7;margin-top:2px;">bahth.iq/@${esc(s.handleSlug)}</div>
        </div>
      </div>

      ${
        s.viewMode === "ready"
          ? `<div class="stack-8">
              <button class="btn btn-blue" id="story-share-btn">مشاركة الصورة</button>
              <button class="btn btn-dark" id="story-download-hd">حفظ الصورة بجودة عالية</button>
              <button class="btn btn-outline" id="story-copy-handle">نسخ رابط الخريج</button>
              <button class="btn btn-soft-blue btn-sm" id="story-back-edit">تعديل القالب</button>
             </div>`
          : `<div class="card">
              <div class="row-between" style="margin-bottom:10px;">
                <label for="story-color-picker" style="font-size:12.5px;font-weight:700;">لون الخلفية</label>
                <div class="row">
                  <input type="color" id="story-color-picker" value="${esc(s.bgColor)}" style="width:36px;height:30px;border:none;border-radius:8px;cursor:pointer;" />
                  <span class="mono" style="font-size:11.5px;color:var(--ink-2);">${esc(s.bgColor.toUpperCase())}</span>
                </div>
              </div>
              <div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap;">
                ${["#EFECE3", "#122347", "#1D1D1F", "#0F2E26", "#3B1732", "#F7E7CE"]
                  .map(
                    (c) => `<button type="button" data-swatch="${c}" style="width:26px;height:26px;border-radius:50%;background:${c};border:2px solid ${s.bgColor.toLowerCase() === c.toLowerCase() ? "var(--blue)" : "#D2D2D7"};cursor:pointer;"></button>`
                  )
                  .join("")}
              </div>
              <div class="field"><label for="story-name">اسم الخريج</label><input id="story-name" class="input" value="${esc(s.displayName)}" /></div>
              <div class="field"><label for="story-rtitle">عنوان البحث</label><input id="story-rtitle" class="input" value="${esc(s.researchTitle)}" /></div>
              <div class="field"><label for="story-uni">الجامعة والكلية</label><input id="story-uni" class="input" value="${esc(s.universityLine)}" /></div>
              <div class="row-between" style="margin-bottom:12px;">
                <label for="story-show-title" style="font-size:12.5px;font-weight:600;">إظهار عنوان البحث</label>
                <input type="checkbox" id="story-show-title" ${s.showResearchTitle ? "checked" : ""} style="width:18px;height:18px;" />
              </div>
              <div class="stack-8">
                <button class="btn btn-blue" id="story-save-ready">معاينة الصورة</button>
                <button class="btn btn-outline btn-sm" id="story-download-hd">حفظ الصورة بجودة عالية</button>
              </div>
             </div>`
      }
    </div>
  `;
}

// ============================================================================
// 9. RENDER & EVENT WIRING
// ============================================================================
function render() {
  const root = document.getElementById("screen-root");
  const views = {
    landing: renderLanding,
    auth: renderAuth,
    home: renderHome,
    "wizard-1": renderWizard1,
    "wizard-2a": renderWizard2A,
    "wizard-2b": renderWizard2B,
    "wizard-3": renderWizard3,
    "wizard-4": renderWizard4,
    "thank-you": renderThankYou,
    "my-orders": renderMyOrders,
    preview: renderPreview,
    payment: renderPayment,
    "order-unlocked": renderOrderUnlocked,
    earn: renderEarn,
    story: renderStory,
  };
  window.bahthiMotion?.clearScreen();
  root.innerHTML = (views[state.screen] || renderLanding)();
  updateBottomNav();
  updatePreviewSecurity();
  bindEvents();
  window.bahthiMotion?.animateScreen(root, state.screen);
  if (state.screen === "preview") {
    hydrateProtectedPdfPreview();
  }
}

async function hydrateProtectedPdfPreview() {
  const o = getSelectedOrder();
  const container = document.getElementById("pdf-preview-container");
  if (!o || !o.preview_pdf_path || !container || !window.pdfjsLib) return;
  try {
    const { data: signed } = await supabase.storage.from("previews").createSignedUrl(o.preview_pdf_path, 300);
    if (!signed?.signedUrl) return;
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const pdf = await window.pdfjsLib.getDocument(signed.signedUrl).promise;
    container.innerHTML = `<div class="badge badge-blue" style="margin-bottom:8px;">معاينة PDF</div>`;
    const pagesToRender = Math.min(pdf.numPages, 12);
    for (let i = 1; i <= pagesToRender; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 1.25 });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext("2d");
      await page.render({ canvasContext: ctx, viewport }).promise;
      // Burn dynamic watermark onto canvas pixels
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(-Math.PI / 6);
      ctx.font = `700 22px ${getComputedStyle(container).fontFamily}`;
      ctx.fillStyle = "rgba(255, 74, 90, 0.24)";
      ctx.textAlign = "center";
      ctx.fillText(`معاينة محمية • غير مدفوع • ${o.order_code}`, 0, 0);
      ctx.restore();
      container.appendChild(canvas);
    }
  } catch (e) {
    console.warn("PDF preview fallback active:", e);
  }
}

async function exportStoryCanvasHD() {
  const s = state.story;
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const isNavy = s.template === "navy";

  ctx.fillStyle = s.bgColor;
  ctx.fillRect(0, 0, W, H);

  // Subtle top/bottom vignette
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "rgba(255,255,255,0.06)");
  grad.addColorStop(1, "rgba(0,0,0,0.14)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  const ink = isNavy ? "#FFFFFF" : "#1D1D1F";
  const inkSoft = isNavy ? "rgba(255,255,255,0.78)" : "rgba(29,29,31,0.72)";
  const rootStyles = getComputedStyle(document.documentElement);
  const uiFont = rootStyles.getPropertyValue("--font-ui").trim();
  const codeFont = rootStyles.getPropertyValue("--font-mono").trim();

  const loadImg = (src) =>
    new Promise((res) => {
      if (!src) return res(null);
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => res(img);
      img.onerror = () => res(null);
      img.src = src;
    });

  const [capImg, emblemImg, dipImg, userImg] = await Promise.all([
    loadImg("./assets/grad-cap.png"),
    loadImg("./assets/grad-emblem.webp"),
    loadImg("./assets/grad-diploma.png"),
    loadImg(s.photoDataUrl),
    Promise.allSettled([
      document.fonts.load(`700 56px ${uiFont}`, "مبارك التخرج Graduation"),
      document.fonts.load(`600 32px ${uiFont}`, "عنوان البحث"),
      document.fonts.load(`500 30px ${uiFont}`, "منصة بحثي"),
      document.fonts.load(`700 28px ${codeFont}`, "bahth.iq/@grad"),
    ]),
  ]);

  if (capImg) ctx.drawImage(capImg, 54, 54, 190, 160);
  if (emblemImg) ctx.drawImage(emblemImg, W - 180, 62, 125, 145);
  if (dipImg) ctx.drawImage(dipImg, 40, H - 290, 310, 195);

  // Header text
  ctx.fillStyle = inkSoft;
  ctx.textAlign = "center";
  ctx.font = `700 28px ${uiFont}`;
  ctx.fillText(isNavy ? "CLASS OF 2027 ✦ ROYAL EDITION" : "GRADUATION EDITION ✦", W / 2, 230);

  ctx.fillStyle = ink;
  ctx.font = `700 56px ${uiFont}`;
  ctx.fillText("مبارك التخرّج — دفعة 2027", W / 2, 310);

  // Photo frame
  ctx.save();
  ctx.translate(W / 2, 870);
  if (isNavy) ctx.rotate(-0.06);
  const fw = 720;
  const fh = 880;
  ctx.fillStyle = "#FFFFFF";
  ctx.shadowColor = "rgba(0,0,0,0.28)";
  ctx.shadowBlur = 45;
  ctx.fillRect(-fw / 2 - 20, -fh / 2 - 20, fw + 40, fh + 40);
  ctx.shadowBlur = 0;

  if (userImg) {
    const scale = Math.max(fw / userImg.width, fh / userImg.height);
    const dw = userImg.width * scale;
    const dh = userImg.height * scale;
    ctx.beginPath();
    ctx.rect(-fw / 2, -fh / 2, fw, fh);
    ctx.clip();
    ctx.drawImage(userImg, -dw / 2, -dh / 2, dw, dh);
  } else {
    ctx.fillStyle = "#F5F5F7";
    ctx.fillRect(-fw / 2, -fh / 2, fw, fh);
    ctx.fillStyle = "#6E6E73";
    ctx.font = `700 36px ${uiFont}`;
    ctx.fillText("🎓 دفعة 2027", 0, 10);
  }
  ctx.restore();

  // Footer details
  ctx.fillStyle = ink;
  ctx.font = `700 54px ${uiFont}`;
  ctx.fillText(s.displayName || "الخريج", W / 2, 1495);

  if (s.showResearchTitle && s.researchTitle) {
    ctx.fillStyle = inkSoft;
    ctx.font = `600 32px ${uiFont}`;
    ctx.fillText(`«${s.researchTitle.slice(0, 62)}»`, W / 2, 1565);
  }

  ctx.fillStyle = inkSoft;
  ctx.font = `500 30px ${uiFont}`;
  ctx.fillText(s.universityLine || "منصة بحثي — العراق", W / 2, 1650);

  ctx.font = `700 28px ${codeFont}`;
  ctx.fillText(`bahth.iq/@${s.handleSlug || "grad"}`, W / 2, 1715);

  return canvas;
}

function bindEvents() {
  // Generic data-go & data-guide
  document.querySelectorAll("[data-go]").forEach((el) => {
    el.onclick = () => navigate(el.dataset.go);
  });
  document.querySelectorAll("[data-guide]").forEach((el) => {
    el.onclick = () => openInteractiveGuide(el.dataset.guide);
  });
  document.querySelectorAll(".bnav-item").forEach((el) => {
    el.onclick = () => navigate(el.dataset.nav);
  });

  const notifsBtn = document.getElementById("open-notifs-btn");
  if (notifsBtn) notifsBtn.onclick = openNotificationsModal;
  const accBtn = document.getElementById("open-account-btn");
  if (accBtn) accBtn.onclick = openAccountModal;

  // LANDING
  const landLogin = document.getElementById("land-login-btn");
  if (landLogin) landLogin.onclick = () => { state.authTab = "login"; navigate("auth"); };
  const heroOrder = document.getElementById("hero-cta-order");
  if (heroOrder) heroOrder.onclick = () => navigate("wizard-1");
  const heroHow = document.getElementById("hero-scroll-how");
  if (heroHow) heroHow.onclick = () => {
    const section = document.getElementById("how-section");
    if (window.bahthiMotion) window.bahthiMotion.scrollTo(section);
    else section?.scrollIntoView();
  };
  const landEarn = document.getElementById("land-go-earn");
  if (landEarn) landEarn.onclick = () => navigate("earn");
  const landStory = document.getElementById("land-go-story");
  if (landStory) landStory.onclick = () => navigate("story");

  document.querySelectorAll("[data-pick-pkg]").forEach((card) => {
    card.onclick = () => {
      const pages = Number(card.dataset.pickPkg);
      const pkg = state.packages.find((p) => Number(p.pages) === pages);
      if (pkg) {
        state.wizard.pages_count = pkg.pages;
        state.wizard.price_iqd = pkg.price_iqd;
      }
      navigate("wizard-1");
    };
  });
  document.querySelectorAll("[data-faq]").forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.faq);
      const root = document.getElementById("screen-root");
      const previous = window.bahthiMotion?.faqBefore(root);
      state.openFaq = state.openFaq === idx ? -1 : idx;
      render();
      root.querySelector(`[data-faq="${idx}"]`)?.focus({ preventScroll: true });
      window.bahthiMotion?.faqAfter(root, previous, idx, state.openFaq === idx);
    };
  });

  // AUTH
  document.querySelectorAll("[data-auth-tab]").forEach((b) => {
    b.onclick = () => { state.authTab = b.dataset.authTab; render(); };
  });

  const googleButton = document.getElementById("auth-google-btn");
  if (googleButton) {
    googleButton.onclick = async () => {
      googleButton.disabled = true;
      const intendedScreen = GOOGLE_RETURN_SCREENS.has(state.pendingScreen) ? state.pendingScreen : "home";
      try {
        sessionStorage.setItem(GOOGLE_RETURN_SCREEN_KEY, intendedScreen);
      } catch {
        // Authentication still works when session storage is unavailable.
      }
      try {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: "google",
          options: { redirectTo: new URL("/", window.location.origin).href },
        });
        if (error) throw error;
      } catch {
        takeGoogleReturnScreen();
        googleButton.disabled = false;
        toast("تعذّر فتح تسجيل Google. حاول مرة أخرى أو استخدم بريدك الإلكتروني.", "error");
      }
    };
  }

  const authForm = document.getElementById("auth-form");
  if (authForm) {
    authForm.onsubmit = async (e) => {
      e.preventDefault();
      const btn = document.getElementById("auth-submit-btn");
      btn.disabled = true;
      const email = document.getElementById("a-email").value.trim();
      const password = document.getElementById("a-pass").value;

      if (state.authTab === "signup") {
        const full_name = document.getElementById("a-name").value.trim();
        const phone = document.getElementById("a-phone").value.trim();
        const university = document.getElementById("a-uni").value.trim();
        const refCode = document.getElementById("a-ref").value.trim().toUpperCase();
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name, phone, university, referred_by_code: refCode || null },
          },
        });
        if (error) {
          toast("تعذّر إنشاء الحساب. راجع بياناتك أو جرّب تسجيل الدخول إذا كان لديك حساب.", "error");
          btn.disabled = false;
          return;
        }
        if (data.session) {
          state.user = data.session.user;
          await loadUserData();
          setupRealtime();
          toast("🎉 تم إنشاء حسابك بنجاح! أهلاً بك في منصة بحثي");
          navigate(state.pendingScreen || "home");
          state.pendingScreen = null;
        } else {
          toast("تم إنشاء الحساب! يرجى تأكيد بريدك الإلكتروني عبر الرابط المرسل ثم تسجيل الدخول.", "info");
          state.authTab = "login";
          render();
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          toast("تأكد من البريد الإلكتروني وكلمة المرور", "error");
          btn.disabled = false;
          return;
        }
        state.user = data.user;
        await loadUserData();
        setupRealtime();
        toast("أهلاً بعودتك إلى منصة بحثي ✓");
        navigate(state.pendingScreen || "home");
        state.pendingScreen = null;
      }
    };
  }

  // HOME ready banner
  const readyBanner = document.getElementById("home-ready-banner");
  if (readyBanner) {
    readyBanner.onclick = () => {
      const o = state.orders.find((x) => x.status === "ready_preview" || x.status === "paid_unlocked");
      if (!o) return;
      navigate(o.download_unlocked ? "order-unlocked" : "preview", { orderId: o.id });
    };
  }

  // WIZARD 1
  document.querySelectorAll("[data-disc]").forEach((b) => {
    b.onclick = () => { state.wizard.discipline = b.dataset.disc; render(); };
  });
  const saveW1 = () => {
    state.wizard.university = document.getElementById("w-uni").value.trim();
    state.wizard.college = document.getElementById("w-col").value.trim();
    state.wizard.department = document.getElementById("w-dept").value.trim();
    state.wizard.student_names = document.getElementById("w-stu").value.trim();
    state.wizard.supervisor_title = document.getElementById("w-sup-title").value;
    state.wizard.supervisor_name = document.getElementById("w-sup-name").value.trim();
    state.wizard.stage = document.getElementById("w-stage").value.trim();
    state.wizard.graduation_year = document.getElementById("w-gyear").value.trim();
    state.wizard.academic_year = document.getElementById("w-ayear").value.trim();
    if (!state.wizard.university || !state.wizard.student_names) {
      toast("يرجى إدخال اسم الجامعة واسم الطالب", "error");
      return false;
    }
    return true;
  };
  const w1Full = document.getElementById("w1-next-full");
  if (w1Full) w1Full.onclick = () => { if (saveW1()) { state.wizard.submission_mode = "full"; navigate("wizard-2a"); } };
  const w1Quick = document.getElementById("w1-next-quick");
  if (w1Quick) w1Quick.onclick = () => { if (saveW1()) { state.wizard.submission_mode = "quick"; navigate("wizard-2b"); } };

  // WIZARD MODE SWITCHER (2A <-> 2B)
  document.querySelectorAll("[data-mode]").forEach((b) => {
    b.onclick = () => {
      state.wizard.submission_mode = b.dataset.mode;
      navigate(b.dataset.mode === "quick" ? "wizard-2b" : "wizard-2a");
    };
  });

  // WIZARD 2A
  document.querySelectorAll("[data-rtype]").forEach((b) => {
    b.onclick = () => { state.wizard.research_type = b.dataset.rtype; render(); };
  });
  document.querySelectorAll("[data-pages]").forEach((b) => {
    b.onclick = () => {
      state.wizard.pages_count = Number(b.dataset.pages);
      state.wizard.price_iqd = Number(b.dataset.price);
      render();
    };
  });
  const w2aNext = document.getElementById("w2a-next");
  if (w2aNext) {
    w2aNext.onclick = () => {
      state.wizard.title = document.getElementById("w-title").value.trim();
      state.wizard.language = document.getElementById("w-lang").value;
      state.wizard.due_date = document.getElementById("w-due").value;
      state.wizard.chapters_structure = document.getElementById("w-struct").value;
      state.wizard.methodology = document.getElementById("w-meth").value;
      state.wizard.citation_style = document.getElementById("w-cite").value;
      if (!state.wizard.title) return toast("يرجى كتابة عنوان البحث المعتمد", "error");
      navigate("wizard-3");
    };
  }

  // WIZARD 2B
  document.querySelectorAll("[data-qassist]").forEach((b) => {
    b.onclick = () => { state.wizard.quick_assist_type = b.dataset.qassist; render(); };
  });
  const w2bNext = document.getElementById("w2b-next");
  if (w2bNext) {
    w2bNext.onclick = () => {
      const idea = document.getElementById("wq-idea").value.trim();
      const pages = Number(document.getElementById("wq-pkg").value);
      const pkg = state.packages.find((p) => Number(p.pages) === pages);
      state.wizard.title = idea ? `تقديم سريع: ${idea}` : `تقديم سريع: مجال ${state.wizard.discipline} (اقتراح 3 عناوين)`;
      state.wizard.language = document.getElementById("wq-lang").value;
      state.wizard.pages_count = pages;
      state.wizard.price_iqd = pkg ? pkg.price_iqd : 55000;
      state.wizard.whatsapp_phone = document.getElementById("wq-phone").value.trim();
      state.wizard.notes = document.getElementById("wq-notes").value.trim();
      state.wizard.research_type = "auto";
      if (!state.wizard.whatsapp_phone) return toast("يرجى إدخال رقم الواتساب للتواصل واقتراح العناوين", "error");
      navigate("wizard-4");
    };
  }

  // WIZARD 3
  document.querySelectorAll("[data-tog]").forEach((b) => {
    b.onclick = () => {
      const k = b.dataset.tog;
      state.wizard[k] = !state.wizard[k];
      render();
    };
  });
  const wFile = document.getElementById("w-file-input");
  if (wFile) {
    wFile.onchange = () => {
      const f = wFile.files?.[0];
      if (f) {
        state.wizard.attachmentFile = f;
        state.wizard.attachmentName = f.name;
        render();
      }
    };
  }
  const w3Next = document.getElementById("w3-next");
  if (w3Next) {
    w3Next.onclick = () => {
      state.wizard.application_place = document.getElementById("w-place").value.trim();
      state.wizard.quran_verse = document.getElementById("w-quran").value.trim();
      state.wizard.whatsapp_phone = document.getElementById("w-phone3").value.trim();
      state.wizard.notes = document.getElementById("w-notes3").value.trim();
      if (!state.wizard.whatsapp_phone) return toast("يرجى إدخال رقم الواتساب للمتابعة", "error");
      navigate("wizard-4");
    };
  }

  // WIZARD 4 SUBMIT -> REAL SUPABASE INSERT + STORAGE UPLOAD
  const w4Submit = document.getElementById("w4-submit-btn");
  if (w4Submit) {
    w4Submit.onclick = async () => {
      w4Submit.disabled = true;
      w4Submit.textContent = "جارٍ إرسال الطلب…";
      try {
        const w = state.wizard;
        let attachment_path = null;
        if (w.attachmentFile) {
          const safeName = `${Date.now()}-${w.attachmentFile.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
          const path = `${state.user.id}/${safeName}`;
          const { error: upErr } = await supabase.storage
            .from("student-attachments")
            .upload(path, w.attachmentFile, { upsert: true });
          if (upErr) throw upErr;
          attachment_path = path;
        }

        const savedRef = localStorage.getItem("bahth_ref_code") || null;
        const { data: order, error } = await supabase
          .from("research_orders")
          .insert({
            student_id: state.user.id,
            submission_mode: w.submission_mode,
            quick_assist_type: w.submission_mode === "quick" ? w.quick_assist_type : null,
            discipline: w.discipline,
            university: w.university,
            college: w.college || null,
            department: w.department || null,
            student_names: w.student_names,
            supervisor_title: w.supervisor_title || null,
            supervisor_name: w.supervisor_name || null,
            stage: w.stage || "المرحلة الرابعة",
            graduation_year: w.graduation_year || "1448 هـ / 2027 م",
            academic_year: w.academic_year || "2026 - 2027",
            title: w.title,
            research_type: w.research_type,
            pages_count: Number(w.pages_count),
            price_iqd: Number(w.price_iqd),
            language: w.language,
            due_date: w.due_date || null,
            chapters_structure: w.chapters_structure,
            methodology: w.methodology,
            citation_style: w.citation_style,
            application_place: w.application_place || null,
            include_quran: w.include_quran,
            include_dedication: w.include_dedication,
            include_supervisor_ack: w.include_supervisor_ack,
            include_arabic_abstract: w.include_arabic_abstract,
            include_english_abstract: w.include_english_abstract,
            quran_verse: w.quran_verse || null,
            notes: w.notes || null,
            whatsapp_phone: w.whatsapp_phone || state.profile?.phone || null,
            attachment_path,
            attachment_name: w.attachmentName || null,
            referral_code_used: savedRef,
          })
          .select()
          .single();

        if (error) throw error;
        state.lastSubmittedOrder = order;
        state.selectedOrderId = order.id;
        state.wizard = defaultWizard();
        await loadUserData();
        toast(`✓ تم استلام طلبك ${order.order_code} وإرساله للباحث!`);
        navigate("thank-you");
      } catch {
        toast("تعذّر إرسال الطلب. حاول مرة أخرى.", "error");
        w4Submit.disabled = false;
        w4Submit.textContent = "إرسال الطلب";
      }
    };
  }

  // MY ORDERS
  document.querySelectorAll("[data-open-preview]").forEach((b) => {
    b.onclick = () => navigate("preview", { orderId: b.dataset.openPreview });
  });
  document.querySelectorAll("[data-open-unlocked]").forEach((b) => {
    b.onclick = () => navigate("order-unlocked", { orderId: b.dataset.openUnlocked });
  });

  // PREVIEW
  const goPay = document.getElementById("preview-go-pay");
  if (goPay) goPay.onclick = () => navigate("payment");
  const prevRev = document.getElementById("preview-free-rev");
  if (prevRev) prevRev.onclick = () => { const o = getSelectedOrder(); if (o) openFreeRevisionModal(o); };

  // PAYMENT
  const copyWallet = document.getElementById("copy-wallet-btn");
  if (copyWallet) {
    copyWallet.onclick = () => {
      navigator.clipboard?.writeText(state.paymentSettings.wallet_number);
      toast("تم نسخ رقم الحساب ✓");
    };
  }
  const recFile = document.getElementById("receipt-file");
  if (recFile) {
    recFile.onchange = () => {
      const f = recFile.files?.[0];
      if (!f) return;
      document.getElementById("receipt-file-label").textContent = `✓ تم اختيار الوصل: ${f.name}`;
      const img = document.getElementById("receipt-preview-img");
      img.src = URL.createObjectURL(f);
      img.classList.remove("hidden");
    };
  }
  const recForm = document.getElementById("receipt-form");
  if (recForm) {
    recForm.onsubmit = async (e) => {
      e.preventDefault();
      const o = getSelectedOrder();
      const f = document.getElementById("receipt-file").files?.[0];
      if (!o || !f) return toast("يرجى اختيار صورة وصل الدفع أولاً", "error");
      const btn = document.getElementById("receipt-submit-btn");
      btn.disabled = true;
      btn.textContent = "جارٍ رفع الوصل…";
      try {
        const safeName = `${Date.now()}-${f.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
        const path = `${state.user.id}/${o.id}/${safeName}`;
        const { error: upErr } = await supabase.storage.from("payment-receipts").upload(path, f, { upsert: true });
        if (upErr) throw upErr;

        const { error: insErr } = await supabase.from("payment_receipts").insert({
          order_id: o.id,
          student_id: state.user.id,
          amount_iqd: o.price_iqd,
          receipt_path: path,
          receipt_file_name: f.name,
          transfer_reference: document.getElementById("pay-ref").value.trim() || null,
          payment_method: document.getElementById("pay-method").value,
        });
        if (insErr) throw insErr;

        await loadUserData();
        toast("✓ تم إرسال صورة الوصل! سيُفتح التنزيل تلقائياً فور تأكيد الباحث.");
        navigate("preview", { orderId: o.id });
      } catch {
        toast("تعذّر إرسال وصل الدفع. تأكد من الصورة وحاول مرة أخرى.", "error");
        btn.disabled = false;
        btn.textContent = "إرسال الوصل";
      }
    };
  }

  // UNLOCKED DOWNLOADS (Signed URLs enforced by Supabase Storage RLS!)
  const downloadDeliverable = async (path, fallbackName) => {
    if (!path) return toast("الملف غير مرفوع بعد", "error");
    const { data, error } = await supabase.storage.from("deliverables").createSignedUrl(path, 120, { download: fallbackName || true });
    if (error || !data?.signedUrl) {
      return toast("يتاح التنزيل بعد تأكيد الدفع.", "error");
    }
    const a = document.createElement("a");
    a.href = data.signedUrl;
    a.download = fallbackName || "bahth-file";
    a.target = "_blank";
    a.click();
    toast(`⬇ جاري تحميل ${fallbackName}`);
  };
  const dlWord = document.getElementById("dl-word-btn");
  if (dlWord) dlWord.onclick = () => { const o = getSelectedOrder(); downloadDeliverable(o?.word_file_path, o?.word_file_name || `${o?.order_code}.docx`); };
  const dlPdf = document.getElementById("dl-pdf-btn");
  if (dlPdf) dlPdf.onclick = () => { const o = getSelectedOrder(); downloadDeliverable(o?.pdf_file_path, o?.pdf_file_name || `${o?.order_code}.pdf`); };
  const unlockedRev = document.getElementById("unlocked-rev-btn");
  if (unlockedRev) unlockedRev.onclick = () => { const o = getSelectedOrder(); if (o) openFreeRevisionModal(o); };

  // EARN 20%
  const copyRef = document.getElementById("copy-ref-btn");
  if (copyRef) {
    copyRef.onclick = () => {
      navigator.clipboard?.writeText(getReferralLink());
      toast("تم نسخ رابط دعوتك الشخصي ✓");
    };
  }
  document.querySelectorAll("[data-tier]").forEach((b) => {
    b.onclick = async () => {
      const tier = b.dataset.tier;
      await supabase.from("profiles").update({ partner_tier: tier }).eq("id", state.user.id);
      await loadUserData();
      toast("تم تحديث فئة حساب الشراكة ✓");
      render();
    };
  });
  document.querySelectorAll("[data-pmethod]").forEach((b) => {
    b.onclick = async () => {
      const m = b.dataset.pmethod;
      if (state.partner) state.partner.payout_method = m;
      await supabase.from("profiles").update({ payout_method: m }).eq("id", state.user.id);
      render();
    };
  });
  const payoutForm = document.getElementById("payout-form");
  if (payoutForm) {
    payoutForm.onsubmit = async (e) => {
      e.preventDefault();
      const acc = document.getElementById("payout-acc").value.trim();
      const method = state.partner?.payout_method || "zaincash";
      const btn = document.getElementById("payout-submit-btn");
      btn.disabled = true;
      const { data, error } = await supabase.rpc("request_partner_payout", { p_method: method, p_account: acc });
      if (error) {
        toast("تعذّر إرسال طلب السحب. راجع بيانات السحب والرصيد المتاح ثم حاول مرة أخرى.", "error");
        btn.disabled = false;
        return;
      }
      await loadUserData();
      toast(`✓ تم إرسال طلب سحب ${fmtIQD(data?.amount_iqd)} للباحث!`);
      render();
    };
  }

  // GRADUATION STORY STUDIO
  document.querySelectorAll("[data-stpl]").forEach((b) => {
    b.onclick = () => {
      state.story.template = b.dataset.stpl;
      state.story.bgColor = b.dataset.stpl === "navy" ? "#122347" : "#EFECE3";
      state.story.viewMode = "edit";
      render();
    };
  });
  const storyReadyBtn = document.getElementById("story-mode-ready");
  if (storyReadyBtn) storyReadyBtn.onclick = () => { state.story.viewMode = "ready"; render(); };
  const storyBackEdit = document.getElementById("story-back-edit");
  if (storyBackEdit) storyBackEdit.onclick = () => { state.story.viewMode = "edit"; render(); };

  const storyPhotoInput = document.getElementById("story-photo-input");
  if (storyPhotoInput) {
    storyPhotoInput.onchange = async () => {
      const f = storyPhotoInput.files?.[0];
      if (!f) return;
      state.story.photoFile = f;
      const reader = new FileReader();
      reader.onload = () => {
        state.story.photoDataUrl = reader.result;
        state.story.viewMode = "ready";
        render();
      };
      reader.readAsDataURL(f);
    };
  }
  const colorPicker = document.getElementById("story-color-picker");
  if (colorPicker) {
    colorPicker.oninput = () => {
      state.story.bgColor = colorPicker.value;
      const stage = document.querySelector(".story-stage");
      if (stage) stage.style.background = colorPicker.value;
    };
  }
  document.querySelectorAll("[data-swatch]").forEach((b) => {
    b.onclick = () => { state.story.bgColor = b.dataset.swatch; render(); };
  });
  const sName = document.getElementById("story-name");
  if (sName) sName.oninput = () => { state.story.displayName = sName.value; };
  const sRtitle = document.getElementById("story-rtitle");
  if (sRtitle) sRtitle.oninput = () => { state.story.researchTitle = sRtitle.value; };
  const sUni = document.getElementById("story-uni");
  if (sUni) sUni.oninput = () => { state.story.universityLine = sUni.value; };
  const sShow = document.getElementById("story-show-title");
  if (sShow) sShow.onchange = () => { state.story.showResearchTitle = sShow.checked; render(); };

  const storySaveReady = document.getElementById("story-save-ready");
  if (storySaveReady) {
    storySaveReady.onclick = async () => {
      state.story.viewMode = "ready";
      if (state.user) {
        let photo_path = null;
        if (state.story.photoFile) {
          const path = `${state.user.id}/grad-${Date.now()}.jpg`;
          const { error: uErr } = await supabase.storage.from("graduation-photos").upload(path, state.story.photoFile, { upsert: true });
          if (!uErr) photo_path = path;
        }
        await supabase.from("graduation_stories").upsert({
          student_id: state.user.id,
          template_id: state.story.template,
          bg_color: state.story.bgColor,
          show_research_title: state.story.showResearchTitle,
          display_name: state.story.displayName || "خريج 2027",
          research_title: state.story.researchTitle || null,
          university_line: state.story.universityLine || null,
          handle_slug: state.story.handleSlug || "grad-2027",
          ...(photo_path ? { photo_path } : {}),
        }, { onConflict: "student_id" });
      }
      toast("تم حفظ إعدادات ستوري التخرج ✓");
      render();
    };
  }

  const dlHd = document.getElementById("story-download-hd");
  if (dlHd) {
    dlHd.onclick = async () => {
      const canvas = await exportStoryCanvasHD();
      const a = document.createElement("a");
      a.download = `bahth-graduation-story-${Date.now()}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
      toast("✓ تم حفظ صورة ستوري التخرج بدقة HD (1080×1920)");
    };
  }
  const shareBtn = document.getElementById("story-share-btn");
  if (shareBtn) {
    shareBtn.onclick = async () => {
      const canvas = await exportStoryCanvasHD();
      canvas.toBlob(async (blob) => {
        const file = new File([blob], "bahth-graduation-2027.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({ title: "ستوري التخرج الرسمي — منصة بحثي", files: [file] });
            return;
          } catch (_) {}
        }
        const a = document.createElement("a");
        a.download = "bahth-graduation-2027.png";
        a.href = URL.createObjectURL(blob);
        a.click();
        toast("تم تجهيز الصورة للنشر على إنستغرام وواتساب وسناب ✓");
      }, "image/png");
    };
  }
  const copyHandle = document.getElementById("story-copy-handle");
  if (copyHandle) {
    copyHandle.onclick = () => {
      navigator.clipboard?.writeText(`https://bahth.iq/@${state.story.handleSlug}`);
      toast("تم نسخ رابط حساب الخريج ✓");
    };
  }
}

// ============================================================================
// 10. BOOTSTRAP
// ============================================================================
function takeGoogleReturnScreen() {
  try {
    const screen = sessionStorage.getItem(GOOGLE_RETURN_SCREEN_KEY);
    sessionStorage.removeItem(GOOGLE_RETURN_SCREEN_KEY);
    return GOOGLE_RETURN_SCREENS.has(screen) ? screen : null;
  } catch {
    return null;
  }
}

async function init() {
  const returnScreen = takeGoogleReturnScreen();
  const callbackUrl = new URL(window.location.href);
  const oauthError = callbackUrl.searchParams.has("error") ||
    new URLSearchParams(callbackUrl.hash.slice(1)).has("error");
  await loadPublicConfig();
  const { data: { session } } = await supabase.auth.getSession();
  if (session?.user) {
    state.user = session.user;
    await loadUserData();
    setupRealtime();
    state.screen = returnScreen || "home";
  } else {
    state.screen = returnScreen || oauthError ? "auth" : "landing";
    state.pendingScreen = returnScreen;
  }
  render();
  if (oauthError && !session?.user) {
    window.history.replaceState(window.history.state, "", callbackUrl.pathname);
    toast("لم تكتمل المتابعة باستخدام Google. حاول مرة أخرى أو استخدم بريدك الإلكتروني.", "error");
  }

  supabase.auth.onAuthStateChange(async (event, sess) => {
    if (event === "SIGNED_IN" && sess?.user && !state.user) {
      state.user = sess.user;
      await loadUserData();
      setupRealtime();
      if (state.screen === "auth") state.screen = "home";
      render();
    } else if (event === "SIGNED_OUT") {
      state.user = null;
      state.profile = null;
      if (state.realtimeChannel) supabase.removeChannel(state.realtimeChannel);
      render();
    }
  });
}

init();

window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  const googleButton = document.getElementById("auth-google-btn");
  if (googleButton) googleButton.disabled = false;
});
