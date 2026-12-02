import { feedback } from "./feedback.js";
import { drawIcon, icon, mountStaticIcons } from "./icons.js";
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm";

// ============================================================================
// 1. SUPABASE CONNECTION (Brand-New Clean Project: bahth-apple-platform)
// ============================================================================
const SUPABASE_URL = "https://vgxrafxnbvodklaujsbw.supabase.co";
const GOOGLE_RETURN_SCREEN_KEY = "bahthi_google_return_screen";
const GOOGLE_RETURN_SCREENS = new Set(["home", "wizard-1", "earn", "story"]);
const WELCOME_BURST_KEY = "bahthi_welcome_burst";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_mtWhVwDIRo478dy0RXdlUg_y0jgqx6S";

const authCallbackUrl = new URL(window.location.href);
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
  ready_preview: { label: "جاهز للمعاينة", cls: "badge-emerald", icon: "check" },
  awaiting_payment: { label: "بانتظار تأكيد الوصل", cls: "badge-amber" },
  paid_unlocked: { label: "مدفوع • التنزيل مفتوح", cls: "badge-emerald", icon: "check" },
  revision_requested: { label: "قيد التعديل المجاني", cls: "badge-red" },
  completed: { label: "مكتمل ومسلّم", cls: "badge-emerald", icon: "check" },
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
  {
    q: "هل يُكتب البحث بالذكاء الاصطناعي؟",
    a: "لا نهائياً. كل بحث يُعدّ بواسطة فريق أكاديمي بشري مختص بتخصصك مع مصادر ومراجع علمية حقيقية وتوثيق دقيق بعيداً عن أدوات الذكاء الاصطناعي.",
  },
  {
    q: "هل أدفع أي مبلغ قبل أن أرى بحثي؟",
    a: "أبداً! تعاين كامل صفحات بحثك (100%) بوضع المعاينة المحمية داخل حسابك قبل أن تدفع ديناراً واحداً، وبعد التأكد من الجودة تدفع بالباركود ليُفتح التنزيل فوراً.",
  },
  {
    q: "ما عندي عنوان حالياً، هل أقدر أطلب؟",
    a: "نعم بالتأكيد! اختر «تقديم سريع (بدون عنوان)» وأرسل تخصصك ورقم الواتساب فقط، وسيتواصل معك فريقنا لاقتراح 3 عناوين مميزة وتجهيز الخطة والمنهج بالكامل.",
  },
  {
    q: "كيف أستفيد من برنامج اربح معنا 20%؟",
    a: "فور إنشاء حسابك تحصل على كود ورابط دعوة فريد (BHT-XXXXXX). كل زميل يدفع عبر رابطك ينزل لك 20% أوتوماتيكياً بالدينار العراقي، و5 زملاء يغطون 100% من قيمة بحثك مع سحب كاش عبر زين كاش أو كي كارد أو ماستر كارد أو آسيا.",
  },
  {
    q: "هل التعديل بعد ملاحظات المشرف مجاني؟",
    a: "نعم، التعديل مجاني تماماً قبل الاستلام وبعده ولحين إكمال بحثك واعتماده بالكامل من الأستاذ المشرف.",
  },
];

const SCREEN_GUIDES = {
  landing: {
    title: "شرح صفحة الهبوط ومنصة بحثي",
    steps: [
      "تبدأ بطلب بحثك مجاناً بدون دفع مسبق، وتختار الباقة حسب عدد الصفحات (من 35,000 د.ع).",
      "يعمل فريق أكاديمي بشري على البحث خلال 2–5 أيام مع متابعة مباشرة عبر الواتساب.",
      "بعد الاكتمال تعاين البحث كاملاً داخل «بحوثي»، ثم تدفع بالباركود ليُفتح تنزيل Word و PDF فوراً.",
    ],
  },
  auth: {
    title: "شرح حساب الطالب (دخول / تسجيل)",
    steps: [
      "أدخل اسمك الثلاثي وجامعتك مرة واحدة ليُملأ غلاف بحثك تلقائياً في كل طلب.",
      "إذا وصلك رابط من زميلك سيُحفظ كود الإحالة تلقائياً دون أي خطوة إضافية.",
      "تقدر ترجع لطلباتك وملفاتك من حسابك.",
    ],
  },
  home: {
    title: "شرح الصفحة الرئيسية لحسابك",
    steps: [
      "من زر «اطلب بحثك الآن» تبدأ نموذجاً مبسّطاً من 4 خطوات أو التقديم السريع بدون عنوان.",
      "بطاقة «بحوثي» تتابع حالة كل بحث لحظة بلحظة وتفتح لك المعاينة المحمية ثم التنزيل.",
      "بطاقة «اربح معنا 20%» تمنحك كودك الشخصي لتسترد قيمة بحثك مع 5 زملاء.",
    ],
  },
  "wizard-1": {
    title: "شرح الخطوة 1: بيانات الغلاف",
    steps: [
      "اختر التخصص العام واكتب الجامعة والكلية والقسم واسم المشرف لتوليد واجهة البكالوريوس (نموذج 1).",
      "إذا كان لديك عنوان معتمد اضغط «لدي عنوان وتفاصيل»، وإذا لم تختر عنواناً بعد اضغط «ليس لدي عنوان (سريع)».",
    ],
  },
  "wizard-2a": {
    title: "شرح الخطوة 2: مواصفات البحث",
    steps: [
      "اكتب العنوان وحدد هل البحث عملي/ميداني أم نظري/مكتبي أم يحدده الباحث.",
      "اختر عدد الصفحات (20، 30، 35، أو 45 صفحة) وسيظهر السعر النهائي بالدينار العراقي بوضوح.",
    ],
  },
  "wizard-2b": {
    title: "شرح التقديم السريع بدون عنوان",
    steps: [
      "لا تحتاج لأي تفاصيل معقدة! يكفي اختيار المجال أو تركه لنا مع رقم الواتساب.",
      "يتواصل معك الباحث بعد استلام طلبك ويقترح عليك 3 عناوين أكاديمية.",
    ],
  },
  "wizard-3": {
    title: "شرح الخطوة 3: الأدوات والمرفقات",
    steps: [
      "جميع الحقول هنا اختيارية — اترك ما لا تعرفه فارغاً وسيتولاه الباحث المختص.",
      "يمكنك رفع دليل القسم أو خطة المشرف (PDF/Word) لتصل مباشرة مع طلبك للباحث.",
    ],
  },
  "wizard-4": {
    title: "شرح الخطوة 4: المراجعة والإرسال",
    steps: [
      "راجع بيانات الغلاف وخطة المباحث (المبحث الأول للمنهجية بدون مصادر، والمبحث الثاني للإطار النظري مع المصادر).",
      "بعد الضغط على «تأكيد وإرسال الطلب الآن»، يظهر لك رقم الطلب لمتابعته.",
    ],
  },
  preview: {
    title: "شرح المعاينة المحمية قبل الدفع",
    steps: [
      "تستعرض كامل صفحات بحثك مع علامة مائية باسمك ورقم طلبك للتأكد من الجودة 100%.",
      "يمكنك تنزيل ملفي Word وPDF بعد رفع وصل الدفع وتأكيده.",
    ],
  },
  payment: {
    title: "شرح الدفع بالباركود ورفع الوصل",
    steps: [
      "امسح الباركود النشط (زين كاش / كي كارد / ماستر كارد) وحوّل مبلغ الباقة الموضح.",
      "ارفع صورة الوصل واضغط إرسال؛ وفور تأكيد الباحث يُفتح تنزيل Word و PDF تلقائياً في حسابك.",
    ],
  },
  "order-unlocked": {
    title: "شرح التنزيل والتعديل المجاني",
    steps: [
      "اضغط لتحميل نسخة Word القابلة للتعديل ونسخة PDF الجاهزة للطباعة مباشرة.",
      "إذا طلب المشرف أي تعديل لاحقاً، اضغط «طلب تعديل مجاني» وسيصل مباشرة لفريق الباحثين.",
    ],
  },
  earn: {
    title: "شرح برنامج اربح معنا 20% (د.ع)",
    steps: [
      "انسخ رابط دعوتك أو شاركه في كروب مرحلتك على واتساب وتيليجرام.",
      "كل زميل يدفع بحثه تنزل لك 20% فوراً بالدينار العراقي، وعند وصول رصيدك إلى 10,000 د.ع يمكنك سحبه مباشرة.",
    ],
  },
  story: {
    title: "شرح قوالب ستوري التخرج الرسمي",
    steps: [
      "اختر بين القالب الكريمي الرسمي أو القالب الكحلي الملكي بإطار مائل، وخصّص اللون من طيف الألوان.",
      "ارفع صورتك بزي التخرج واضغط «حفظ صورة الستوري HD» لتحصل على صورة جاهزة للنشر بدقة عالية.",
    ],
  },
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
  openFaq: 0,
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
          feedback.softNotice(`اكتمل بحثك ${row.order_code} — جاهز للمعاينة المحمية الآن!`);
        } else if (row?.download_unlocked && !payload.old?.download_unlocked) {
          feedback.softNotice(`تم تأكيد الدفع وفتح تنزيل Word و PDF لطلبك ${row.order_code}!`);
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
        if (payload.new?.title) feedback.softNotice(payload.new.title);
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

function openModal(html, trigger) {
  const backdrop = document.getElementById("modal-backdrop");
  const sheet = document.getElementById("modal-sheet");
  sheet.innerHTML = html;
  backdrop.classList.remove("hidden");
  window.bahthiMotion?.animateOverlay(sheet, trigger);
  backdrop.onclick = (e) => {
    if (e.target === backdrop) closeModal();
  };
}

function closeModal() {
  const backdrop = document.getElementById("modal-backdrop");
  const sheet = document.getElementById("modal-sheet");
  if (window.bahthiMotion?.closeOverlay && !backdrop.classList.contains("hidden")) {
    window.bahthiMotion.closeOverlay(backdrop, sheet, () => {
      backdrop.classList.add("hidden");
    });
    return;
  }
  window.bahthiMotion?.clearOverlay();
  backdrop.classList.add("hidden");
}

function openInteractiveGuide(key, trigger) {
  const g = SCREEN_GUIDES[key] || SCREEN_GUIDES.home;
  openModal(`
    <div class="row-between" style="margin-bottom:12px;">
      <div class="row">
        <img src="./assets/mascot.png" alt="شرح" style="width:28px;height:28px;border-radius:50%;"/>
        <div>
          <div class="badge badge-indigo">شرح تفاعلي • بيانات تجريبية</div>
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
    <button class="btn btn-indigo" id="close-guide-ok">فهمت، متابعة ${icon("check")}</button>
  `, trigger);
  document.getElementById("close-guide-btn").onclick = closeModal;
  document.getElementById("close-guide-ok").onclick = closeModal;
}

function openNotificationsModal(trigger) {
  const unread = state.notifications.filter((n) => !n.is_read);
  if (unread.length && state.user) {
    supabase.from("notifications").update({ is_read: true }).eq("user_id", state.user.id).eq("is_read", false).then(() => {
      state.notifications.forEach((n) => (n.is_read = true));
      updateBottomNav();
    });
  }
  openModal(`
    <div class="row-between" style="margin-bottom:12px;">
      <h3 class="h3">الإشعارات اللحظية</h3>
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
  `, trigger);
  document.getElementById("close-notifs").onclick = closeModal;
}

function openAccountModal(trigger) {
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
      <button class="btn btn-outline" id="acc-go-landing">عرض صفحة الهبوط الرئيسية</button>
      <button class="btn btn-soft-red" id="acc-signout">تسجيل الخروج</button>
    </div>
  `, trigger);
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
    navigate("landing");
    feedback.success(document.getElementById("land-login-btn"), "تم تسجيل الخروج بنجاح");
  };
}

function openFreeRevisionModal(order, trigger) {
  openModal(`
    <div class="row-between" style="margin-bottom:10px;">
      <div>
        <span class="badge badge-emerald">تعديل مجاني 100%</span>
        <h3 class="h3" style="margin-top:4px;">طلب تعديل على ${esc(order.order_code)}</h3>
      </div>
      <button class="pill-btn" id="close-rev">إغلاق</button>
    </div>
    <p class="sub" style="margin-bottom:12px;">أرسل ملاحظات المشرف إلى الباحث لتعديل ملفي Word وPDF مجاناً.</p>
    <div class="field">
      <label>عنوان التعديل *</label>
      <input id="rev-title" class="input" placeholder="مثال: تعديل ملاحظات المشرف في المبحث الثاني" />
    </div>
    <div class="field">
      <label>التفاصيل الكاملة للتعديل *</label>
      <textarea id="rev-details" class="textarea" placeholder="اذكر الصفحات أو التوصيات المطلوب إضافتها أو تعديلها..."></textarea>
    </div>
    <button class="btn btn-blue" id="rev-submit">إرسال طلب التعديل المجاني للباحث ${icon("edit")}</button>
  `, trigger);
  document.getElementById("close-rev").onclick = closeModal;
  document.getElementById("rev-submit").onclick = async () => {
    const title = document.getElementById("rev-title").value.trim();
    const details = document.getElementById("rev-details").value.trim();
    if (!title) return feedback.fields([[document.getElementById("rev-title"), "يرجى كتابة عنوان التعديل"]]);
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
      feedback.error(btn, "تعذّر إرسال طلب التعديل. حاول مرة أخرى.", () => btn.click());
      btn.disabled = false;
      btn.innerHTML = `إرسال طلب التعديل المجاني للباحث ${icon("edit")}`;
      return;
    }
    closeModal();
    await loadUserData();
    render();
    feedback.success(document.querySelector("#preview-free-rev, #unlocked-rev-btn"), "تم إرسال طلب التعديل إلى الباحث.");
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
    const shield = document.getElementById("privacy-shield");
    shield.classList.remove("hidden");
    window.bahthiMotion?.animatePrivacyShield(shield);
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
    feedback.warning(document.querySelector(".protected-doc-wrap"), "النسخ والطباعة مقفلة أثناء المعاينة المحمية قبل الدفع");
  }
  if (e.key === "PrintScreen") {
    e.preventDefault();
    const shield = document.getElementById("privacy-shield");
    shield.classList.remove("hidden");
    window.bahthiMotion?.animatePrivacyShield(shield);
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
  });
  const badge = document.getElementById("bnav-orders-badge");
  if (state.orders.length > 0) {
    badge.textContent = String(state.orders.length);
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
  window.bahthiMotion?.animateBottomNav(nav, showNav, state.screen);
}

function renderTopbar({ title, titleIcon, backScreen, backLabel, guideKey, dark = false, showHomeActions = false }) {
  const unreadCount = state.notifications.filter((n) => !n.is_read).length;
  if (showHomeActions) {
    return `
      <header class="topbar">
        <div class="brand-wrap" data-go="home">
          <img src="./assets/logo-mobile.png" alt="منصة بحثي" />
          <span class="brand-title">منصة بحثي</span>
        </div>
        <div class="topbar-actions">
          <button class="notif-btn" id="open-notifs-btn" title="الإشعارات" aria-label="الإشعارات">
            ${icon("bell")}${unreadCount ? `<span class="notif-dot">${unreadCount}</span>` : ""}
          </button>
          <button class="pill-btn" id="open-account-btn">حسابي</button>
          <button class="guide-pill" data-guide="${esc(guideKey || "home")}">
            <img src="./assets/mascot.png" alt="" />شرح
          </button>
        </div>
      </header>`;
  }
  return `
    <header class="topbar ${dark ? "topbar-dark" : ""}">
      <button class="back-btn" data-go="${esc(backScreen || "home")}">${esc(backLabel || "الرئيسية")} ${icon("chevron-back")}</button>
      <div class="topbar-center" style="${dark ? "color:#fff;" : ""}">${esc(title || "")}${titleIcon ? ` ${icon(titleIcon)}` : ""}</div>
      <button class="guide-pill" data-guide="${esc(guideKey || state.screen)}">
        <img src="./assets/mascot.png" alt="" />شرح
      </button>
    </header>`;
}

// SCREEN 00: FULL LANDING PAGE (PagerIQ — Apple Style)
function renderLanding() {
  const pkgs = state.packages;
  const featured = pkgs.find((p) => p.is_popular) || pkgs[2] || pkgs[0];
  return `
    <header class="topbar topbar-dark landing-nav">
      <div class="brand-wrap" data-go="landing">
        <img src="./assets/logo-mobile.png" alt="منصة بحثي" />
        <span class="brand-title" style="color:#fff;">منصة بحثي</span>
      </div>
      <div class="topbar-actions">
        <button class="guide-pill" data-guide="landing"><img src="./assets/mascot.png" alt="" />شرح</button>
        ${
          state.user
            ? `<button class="pill-btn pill-btn-blue" data-go="home">حسابي</button>`
            : `<button class="pill-btn pill-btn-ghost-dark" id="land-login-btn">دخول</button>
               <button class="pill-btn pill-btn-blue" id="land-start-btn">اطلب الآن</button>`
        }
      </div>
    </header>

    <section class="landing-hero">
      <div class="landing-hero-tag">${icon("sparkle")} إعداد بحوث التخرج للبكالوريوس في العراق</div>
      <h1>بحث تخرجك يمّنا.<span>بشغل مرتّب وجودة عالية.</span></h1>
      <svg class="hero-accent" viewBox="0 0 306 12" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="hero-accent-color"><stop stop-color="#7d7aff"/><stop offset="1" stop-color="#0071e3"/></linearGradient>
        </defs>
        <path class="hero-accent-line" d="M301 6H5" stroke="url(#hero-accent-color)" stroke-width="5" stroke-linecap="round"/>
        <circle class="hero-accent-spark" r="3.5" fill="#fff"/>
      </svg>
      <p>فريق أكاديمي مختص يكتب بحثك من الصفر — بعيداً عن الذكاء الاصطناعي. تعاين كامل البحث قبل الدفع، وتستلم Word و PDF مع تعديل مجاني حتى الإكمال.</p>
      <div class="landing-actions">
        <button class="btn btn-blue" id="hero-cta-order">ابدأ طلب بحثك الآن</button>
        <button class="btn landing-secondary" id="hero-scroll-how">شوف كيف نشتغل ${icon("arrow-down")}</button>
      </div>
      <div class="landing-trust">
        ${icon("check")} معاينة كاملة مجانية قبل الدفع • الأسعار من 35,000 د.ع
      </div>

      <div class="hero-preview-card">
        <div class="row-between" style="margin-bottom:8px;">
          <div class="row">
            <img src="./assets/logo-mobile.png" alt="" style="width:22px;height:22px;border-radius:6px;"/>
            <span style="font-size:11.5px;color:#A1A1A6;">نموذج بحث جاهز • البكالوريوس</span>
          </div>
          <span class="badge badge-emerald">جاهز للمعاينة ${icon("check")}</span>
        </div>
        <div class="mono hero-preview-code" aria-hidden="true">RES-2026-0042</div>
        <div style="font-weight:800;font-size:15px;color:#fff;">أثر التحول الرقمي على جودة الخدمات المصرفية</div>
        <div style="font-size:11.5px;color:#8E8E93;margin-top:3px;">جامعة تكريت • كلية الإدارة والاقتصاد • 35 صفحة</div>
        <div class="grid-2" style="margin-top:10px;">
          <div style="background:rgba(255,255,255,0.06);border-radius:10px;padding:8px;">
            <div style="font-size:11px;font-weight:700;color:#fff;">المبحث الأول</div>
            <div style="font-size:10.5px;color:#A1A1A6;">المنهجية — بدون مصادر</div>
          </div>
          <div style="background:rgba(255,255,255,0.06);border-radius:10px;padding:8px;">
            <div style="font-size:11px;font-weight:700;color:#fff;">المبحث الثاني والثالث</div>
            <div style="font-size:10.5px;color:#A1A1A6;">الإطار النظري والتطبيقي</div>
          </div>
        </div>
        <div class="grid-3" style="margin-top:10px;text-align:center;">
          <div style="background:rgba(0,200,150,0.12);border-radius:10px;padding:6px;">
            <div style="font-size:11.5px;font-weight:800;color:#34D399;">100% بشري</div>
            <div style="font-size:10px;color:#A1A1A6;">بدون AI</div>
          </div>
          <div style="background:rgba(0,113,227,0.16);border-radius:10px;padding:6px;">
            <div style="font-size:11.5px;font-weight:800;color:#58A6FF;">2–5 أيام</div>
            <div style="font-size:10px;color:#A1A1A6;">التسليم السريع</div>
          </div>
          <div style="background:rgba(255,255,255,0.08);border-radius:10px;padding:6px;">
            <div class="hero-format" style="font-size:11.5px;font-weight:800;color:#fff;" aria-label="Word وPDF">Word+PDF</div>
            <div style="font-size:10px;color:#A1A1A6;">جاهز للطباعة</div>
          </div>
        </div>
        <div class="hero-preview-note">
          تعاين 35 من 35 صفحة قبل الدفع • تعديل مجاني مستمر
        </div>
      </div>
    </section>

    <div class="stat-strip">
      <div class="stat-tile">
        <div class="stat-tile-num">100%</div>
        <div class="stat-tile-title">فريق بشري مختص</div>
        <div class="stat-tile-sub">بعيداً عن الذكاء الاصطناعي وبمصادر موثّقة</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-num" style="color:var(--emerald-dark);">35/35</div>
        <div class="stat-tile-title">معاينة قبل الدفع</div>
        <div class="stat-tile-sub">تقرأ كامل صفحات بحثك قبل أن تدفع ديناراً</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-num" style="color:var(--indigo);">${icon("check-double")}</div>
        <div class="stat-tile-title">تعديل مجاني مستمر</div>
        <div class="stat-tile-sub">حتى بعد الاستلام ولحين إكمال بحثك بالكامل</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-num" style="color:#D97706;">20%</div>
        <div class="stat-tile-title">اربح معنا (د.ع)</div>
        <div class="stat-tile-sub">5 زملاء = بحثك مجاناً 100% + كاش زين كاش</div>
      </div>
    </div>

    <ol class="landing-process" aria-label="مراحل تقديم البحث">
      <li>قدّم تفاصيل بحثك أو اطلب المساعدة في اختيار العنوان</li>
      <li>تابع إعداد بحثك خلال 2–5 أيام عبر واتساب</li>
      <li>عاين البحث قبل الدفع ثم حمّل Word و PDF</li>
    </ol>

    <section id="how-section" class="landing-section">
      <div class="section-kicker">• كيف نشتغل •</div>
      <h2 class="h2">ثلاث خطوات، وبدون أي تعقيد.</h2>
      <p class="sub" style="margin-bottom:14px;">من تقديم الطلب وحتى استلام بحثك جاهزاً للمناقشة والطباعة</p>

      <div class="step-card">
        <div class="row-between" style="margin-bottom:8px;">
          <span class="badge badge-blue">لدي عنوان أو تقديم سريع بلا عنوان ${icon("check")}</span>
          <span class="step-num-pill">01</span>
        </div>
        <h3 class="h3">قدّم طلبك بالطريقة اللي تناسبك</h3>
        <p class="sub">سجّل بيانات الغلاف ومواصفات البحث في 4 خطوات سهلة، أو اختر التقديم السريع إن لم يكن لديك عنوان بعد لنقترح عليك 3 عناوين مميزة.</p>
      </div>

      <div class="step-card">
        <div class="row-between" style="margin-bottom:8px;">
          <span class="badge badge-emerald">2–5 أيام • متابعة واتساب</span>
          <span class="step-num-pill">02</span>
        </div>
        <h3 class="h3">إعداد بشري 100% ومتابعة واتساب</h3>
        <p class="sub">باحث أكاديمي مختص بقسمك يكتب البحث بمصادر موثّقة وتنضيد تلقائي للغلاف والهوامش على Word، مع إشعارات مستمرة عبر الواتساب.</p>
      </div>

      <div class="step-card">
        <div class="row-between" style="margin-bottom:8px;">
          <span class="badge badge-indigo">QR زين كاش / كي • Word + PDF</span>
          <span class="step-num-pill">03</span>
        </div>
        <h3 class="h3">عاين البحث كاملاً ثم ادفع وحمّل</h3>
        <p class="sub">تقرأ جميع صفحات بحثك قبل الدفع. بعد التأكد تمسح الباركود وترفع الوصل ليُفتح لك تنزيل Word و PDF فوراً.</p>
      </div>
    </section>

    <section class="landing-section white landing-services">
      <div class="section-kicker">• خدمات منصة بحثي</div>
      <h2 class="h2" style="margin-bottom:12px;">كل ما تحتاجه من الفكرة حتى التخرج.</h2>
      <div class="grid-2">
        <div class="card" style="margin-bottom:0;"><span class="badge badge-blue">عملي ونظري</span><div class="stat-tile-title" style="margin-top:6px;">إعداد بحوث التخرج</div><div class="stat-tile-sub">ميداني وتطبيقي، أو نظري ومكتبي، أو يحدده الباحث.</div></div>
        <div class="card" style="margin-bottom:0;"><span class="badge badge-indigo">3 عناوين</span><div class="stat-tile-title" style="margin-top:6px;">تقديم سريع بلا عنوان</div><div class="stat-tile-sub">أرسل تخصصك فقط ونقترح عليك 3 عناوين مميزة.</div></div>
        <div class="card" style="margin-bottom:0;"><span class="badge badge-emerald">قبل الدفع</span><div class="stat-tile-title" style="margin-top:6px;">معاينة محمية 100%</div><div class="stat-tile-sub">استعرض جميع المباحث والنتائج والمصادر كاملة.</div></div>
        <div class="card" style="margin-bottom:0;"><span class="badge badge-blue">Word+PDF</span><div class="stat-tile-title" style="margin-top:6px;">تنضيد جاهز للطباعة</div><div class="stat-tile-sub">ضبط تلقائي للغلاف الجامعي والخطوط والهوامش.</div></div>
        <div class="card" style="margin-bottom:0;"><span class="badge badge-emerald">مجاني ${icon("check")}</span><div class="stat-tile-title" style="margin-top:6px;">تعديل حتى الإكمال</div><div class="stat-tile-sub">تعديلات مجانية مستمرة وفق ملاحظات مشرفك.</div></div>
        <div class="card" style="margin-bottom:0;"><span class="badge badge-indigo">شرح حي</span><div class="stat-tile-title" style="margin-top:6px;">شرح تفاعلي مدمج</div><div class="stat-tile-sub">دليل تفاعلي يوضح لك كل شاشة بضغطة زر.</div></div>
      </div>
    </section>

    <section class="landing-section landing-referral">
      <div class="section-kicker">• اربح معنا 20% (د.ع)</div>
      <h2 class="h2">زميل ورا زميل… وبحثك يصير مجاناً.</h2>
      <p class="sub" style="margin:6px 0 12px;">شارك كودك في كروب مرحلتك. كل زميل يدفع عبر رابطك ينزل لك 20% أوتوماتيكياً بالدينار العراقي، و5 زملاء يغطون بحثك بالكامل.</p>
      <ul class="landing-referral-benefits">
        <li>${icon("check")} 5 زملاء × 20% = 100% (استرداد كامل لقيمة بحثك)</li>
        <li>${icon("check")} سحب كاش عبر زين كاش، كي كارد، ماستر كارد، آسيا</li>
      </ul>

      <div class="card-dark landing-referral-card">
        <div style="font-size:11px;color:#34D399;font-weight:700;">تحدي الـ 5 زملاء • تحويل أوتوماتيكي للدينار العراقي</div>
        <div style="font-size:26px;font-weight:800;margin-top:4px;">22,000 د.ع <span style="font-size:12px;color:#A1A1A6;font-weight:500;">(مثال: زميلان)</span></div>
        <div class="progress-track" style="margin:10px 0 8px;"><div class="progress-fill" style="width:40%;"></div></div>
        <div class="referral-slots" aria-hidden="true"><span>${icon("check")}</span><span>${icon("check")}</span><span>٣</span><span>٤</span><span>٥</span></div>
        <div style="font-size:11.5px;color:#A1A1A6;margin-bottom:12px;">2 من 5 زملاء (40%) • باقي 3 زملاء ويصير بحثك مجاناً!</div>
        <button class="btn btn-emerald" id="land-go-earn">افتح كودك في اربح معنا 20%</button>
      </div>
    </section>

    <section class="landing-section white">
      <div class="section-kicker">• قوالب ستوري التخرج الرسمي</div>
      <h2 class="h2">ستوري تخرجك الرسمي… بلمسة واحدة.</h2>
      <p class="sub" style="margin-bottom:14px;">ارفع صورتك بزي التخرج واختر بين القالب الكريمي الرسمي أو الكحلي الملكي، خصّص ألوان الخلفية وأضف اسم بحثك ورابط حساب الخريج.</p>
      <div class="grid-2" style="margin-bottom:12px;">
        <div style="background:#EFECE3;border-radius:16px;padding:14px;text-align:center;border:1px solid #E5E5EA;">
          <div style="font-size:10px;font-weight:800;color:#78716C;">GRADUATION EDITION ${icon("sparkle")}</div>
          <img src="./assets/grad-cap.png" alt="" style="width:46px;margin:6px auto;display:block;"/>
          <div style="font-weight:800;font-size:12.5px;">كريمي رسمي ${icon("check")}</div>
          <div style="font-size:11px;color:#6E6E73;">دفعة 2027</div>
        </div>
        <div style="background:#122347;color:#fff;border-radius:16px;padding:14px;text-align:center;">
          <div style="font-size:10px;font-weight:800;color:#34D399;">ROYAL NAVY • 2027</div>
          <img src="./assets/grad-diploma.png" alt="" style="width:54px;margin:6px auto;display:block;"/>
          <div style="font-weight:800;font-size:12.5px;">كحلي ملكي مائل</div>
          <div style="font-size:11px;color:#A1A1A6;">حفظ HD • مشاركة فورية</div>
        </div>
      </div>
      <button class="btn btn-dark" id="land-go-story">جرّب قوالب التخرج الآن ${icon("sparkle")}</button>
    </section>

    <section class="landing-section">
      <div class="section-kicker">• المقارنة •</div>
      <h2 class="h2" style="margin-bottom:12px;">منصة بحثي مقابل الطرق التقليدية</h2>
      <div class="compare-card">
      ${[
        ["أسلوب الكتابة والمصادر", "فريق بشري مختص ومصادر أكاديمية موثّقة", "نصوص ذكاء اصطناعي مكررة ومكشوفة للمشرف"],
        ["الدفع والضمان", "تعاين كامل البحث (35/35 صفحة) قبل أن تدفع", "دفع عربون مسبق قبل رؤية أي صفحة من البحث"],
        ["ملاحظات المشرف والتعديل", "تعديل مجاني مستمر حتى بعد الاستلام والإكمال", "رسوم إضافية أو تجاهل بعد تسليم الملف"],
        ["اختيار العنوان والخطة", "تقديم سريع بدون عنوان + اقتراح 3 عناوين مجاناً", "تضطر لتجهيز العنوان والخطة والمصادر بنفسك"],
        ["المكافآت والعائد المالي للطالب", "اربح 20% كاش (5 زملاء = بحثك مجاناً 100%)", "لا يوجد أي مكافآت أو نظام استرداد للطلبة"],
      ]
        .map(
          ([t, g, b]) => `
        <div class="compare-row">
          <div class="compare-row-title">${t}</div>
          <div class="compare-good">${icon("check")} ${g}</div>
          <div class="compare-bad">${icon("close")} ${b}</div>
        </div>`
        )
        .join("")}
      </div>
    </section>

    <section class="landing-section white landing-prices">
      <div class="section-kicker">• الأسعار الواضحة •</div>
      <h2 class="h2">ادفع فقط بعد المعاينة الكاملة.</h2>
      <p class="sub" style="margin-bottom:14px;">كل باقة تشمل Word و PDF والتنضيد التلقائي والتعديل المجاني</p>
      <div class="landing-price-grid">
      ${pkgs
        .map(
          (p) => `
        <div class="price-card ${p.is_popular ? "featured" : ""}" data-pick-pkg="${p.pages}">
          <div class="row-between">
            <div>
              ${p.is_popular ? `<span class="badge badge-blue" style="margin-bottom:6px;">الأكثر طلباً ${icon("star")}</span>` : ""}
              <div style="font-weight:800;font-size:15px;">${esc(p.label_ar)}</div>
              <div class="sub">${esc(p.subtitle_ar)}</div>
            </div>
            <div style="text-align:left;">
              <div class="landing-price">${fmtIQD(p.price_iqd)}</div>
            </div>
          </div>
          ${
            p.is_popular
              ? `<div class="price-inclusions">
                  <div>${icon("check")} إعداد أكاديمي بشري 100% (عملي أو نظري)</div>
                  <div>${icon("check")} 4 مباحث قياسية + غلاف جامعي رسمي ومصادر موثّقة</div>
                  <div>${icon("check")} معاينة كاملة قبل الدفع + Word و PDF + تعديل مجاني</div>
                 </div>
                 <button class="btn btn-blue" style="margin-top:12px;">ابدأ طلبك الآن — بدون دفع مسبق</button>`
              : ""
          }
        </div>`
        )
        .join("")}
      </div>
    </section>

    <section class="landing-section">
      <div class="section-kicker">• الأسئلة الشائعة</div>
      <h2 class="h2" style="margin-bottom:12px;">أسئلة تتكرر علينا.</h2>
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
      <a class="btn btn-dark landing-faq-support" target="_blank" rel="noopener" href="${getWhatsAppUrl("مرحباً فريق منصة بحثي، لدي استفسار بخصوص بحث التخرج")}">
        عندك سؤال آخر؟ راسلنا عبر واتساب الآن
      </a>
    </section>

    <footer class="landing-footer">
      <div style="text-align:center;margin-bottom:18px;">
        <img src="./assets/logo-mobile.png" alt="منصة بحثي" style="width:40px;height:40px;border-radius:10px;margin-bottom:8px;" />
        <h2 class="h2" style="color:#fff;">بحث تخرجك يمّنا. ابدأ اليوم وارتاح.</h2>
        <p class="sub" style="color:#A1A1A6;">سجّل طلبك خلال دقيقتين — بدون دفع مسبق، ومعاينة كاملة قبل التحميل.</p>
        <div class="grid-2" style="margin-top:14px;">
          <button class="btn btn-blue" id="foot-order-btn">ابدأ طلب بحثك الآن</button>
          <button class="btn" style="background:rgba(255,255,255,0.12);color:#fff;" id="foot-login-btn">حساب الطالب</button>
        </div>
      </div>
      <div style="border-top:1px solid rgba(255,255,255,0.1);padding-top:14px;text-align:center;font-size:11.5px;">
        <div style="color:#fff;font-weight:700;margin-bottom:4px;">الدفع والسحب: زين كاش • ماستر كارد • كي كارد • آسيا</div>
        <div>© 2026 منصة بحثي • الدراسات الأولية (البكالوريوس). جميع الحقوق محفوظة.</div>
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
    ${renderTopbar({ title: "حساب الطالب", backScreen: "landing", backLabel: "صفحة الهبوط", guideKey: "auth" })}
    <div class="page-pad">
      <div class="eyebrow">هوية طالب موحّدة وآمنة</div>
      <h1 class="h1">${isSignup ? "أنشئ حسابك." : "أهلاً بعودتك."}</h1>
      <p class="sub" style="margin-bottom:14px;">تُحفظ بياناتك لملء صفحة العنوان واستلام ملف Word النهائي بأمان.</p>

      <div class="segmented">
        <button class="seg-btn ${isSignup ? "active" : ""}" data-auth-tab="signup">إنشاء حساب جديد</button>
        <button class="seg-btn ${!isSignup ? "active" : ""}" data-auth-tab="login">تسجيل الدخول</button>
      </div>

      ${
        savedRef && isSignup
          ? `<div class="card" style="background:var(--emerald-tint);border-color:rgba(0,168,126,0.3);padding:10px 12px;">
              <div style="font-size:12px;font-weight:700;color:#007A5B;">${icon("check")} تم ربط كود الدعوة تلقائياً: <span class="mono">${esc(savedRef)}</span></div>
             </div>`
          : ""
      }

      <form id="auth-form" class="card">
        ${
          isSignup
            ? `
          <div class="field">
            <label>الاسم الثلاثي للطالب *</label>
            <input id="a-name" class="input" required placeholder="أدخل اسمك الثلاثي..." />
          </div>
          <div class="field">
            <label>البريد الإلكتروني *</label>
            <input id="a-email" type="email" class="input ltr" required placeholder="student@example.com" />
          </div>
          <div class="field">
            <label>رقم الواتساب / الهاتف *</label>
            <input id="a-phone" class="input ltr" required placeholder="07xxxxxxxxx" />
          </div>
          <div class="field">
            <label>الجامعة (للغلاف تلقائياً)</label>
            <input id="a-uni" class="input" placeholder="مثال: جامعة بغداد / تكريت" />
          </div>
          <div class="field">
            <label>كود الإحالة (اختياري)</label>
            <input id="a-ref" class="input mono" value="${esc(savedRef)}" placeholder="BHT-XXXXXX" />
          </div>
          <div class="field">
            <label>كلمة المرور *</label>
            <input id="a-pass" type="password" class="input" required minlength="6" placeholder="أدخل كلمة مرور (6 أحرف فأكثر)" />
          </div>`
            : `
          <div class="field">
            <label>البريد الإلكتروني *</label>
            <input id="a-email" type="email" class="input ltr" required placeholder="student@example.com" />
          </div>
          <div class="field">
            <label>كلمة المرور *</label>
            <input id="a-pass" type="password" class="input" required placeholder="أدخل كلمة المرور..." />
          </div>`
        }
        <button type="submit" id="auth-submit-btn" class="btn btn-blue">
          ${isSignup ? "إنشاء الحساب والدخول للرئيسية" : "تسجيل الدخول"}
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
  const firstName = (state.profile?.full_name || "طالبنا العزيز").split(" ")[0];
  const ordersCount = state.orders.length;
  const availIQD = state.partner?.available_iqd || 0;
  const readyOrder = state.orders.find((o) => o.status === "ready_preview" || o.status === "paid_unlocked");

  return `
    ${renderTopbar({ showHomeActions: true, guideKey: "home" })}
    <div class="page-pad">
      <div class="eyebrow">الصفحة الرئيسية لحسابك • أهلاً بك ${esc(firstName)}</div>
      <div class="card-dark">
        <h1 class="h1" style="color:#fff;font-size:24px;">ابدأ بحث تخرجك الآن.</h1>
        <p class="sub" style="margin:6px 0 14px;">قدّم تفاصيل بحثك (أو الأشياء الرئيسية فقط)، ويتولّى فريقنا إعداده خلال 2–5 أيام مع إشعارات عبر الواتساب.</p>
        <div class="stack-8">
          <button class="btn btn-blue" data-go="wizard-1">${icon("plus")} اطلب بحثك الآن (2–5 أيام)</button>
          <button class="btn" style="background:rgba(255,255,255,0.10);color:#fff;" data-go="story">زي التخرج وستوري 2027 ${icon("graduation-cap")}</button>
        </div>
      </div>

      ${
        readyOrder
          ? `<div class="card" style="background:var(--emerald-tint);border-color:rgba(0,168,126,0.35);cursor:pointer;" id="home-ready-banner">
              <div class="row-between">
                <div>
                  <span class="badge badge-emerald">${readyOrder.download_unlocked ? "التنزيل مفتوح" : "جاهز للمعاينة المحمية"}${icon("check")}</span>
                  <div style="font-weight:800;font-size:14px;margin-top:4px;color:#052e22;">${esc(readyOrder.title)}</div>
                  <div style="font-size:12px;color:#007A5B;">${esc(readyOrder.order_code)} • اضغط للفتح الآن</div>
                </div>
                <span style="font-size:20px;color:#007A5B;">${icon("chevron-next")}</span>
              </div>
             </div>`
          : ""
      }

      <div class="grid-2" style="margin-bottom:12px;">
        <div class="card" style="margin-bottom:0;cursor:pointer;" data-go="my-orders">
          <div style="font-size:12px;color:var(--ink-2);font-weight:700;">بحوثي</div>
          <div style="font-size:22px;font-weight:800;margin:4px 0;">${ordersCount} بحث</div>
          <div style="font-size:11.5px;color:var(--ink-3);margin-bottom:8px;">
            ${ordersCount ? esc(state.orders[0].order_code) : "لا توجد بحوث مسجلة بعد"}
          </div>
          <div style="font-size:12px;font-weight:700;color:var(--blue);">${icon("chevron-next")} فتح بحوثي</div>
        </div>
        <div class="card" style="margin-bottom:0;cursor:pointer;" data-go="earn">
          <div style="font-size:12px;color:var(--ink-2);font-weight:700;">اربح معنا 20% (د.ع)</div>
          <div style="font-size:20px;font-weight:800;color:var(--emerald-dark);margin:4px 0;">${fmtIQD(availIQD)}</div>
          <div style="font-size:11.5px;color:var(--ink-3);margin-bottom:8px;">5 زملاء = بحثك مجاناً!</div>
          <div style="font-size:12px;font-weight:700;color:var(--blue);">${icon("chevron-next")} احصل على كودك</div>
        </div>
      </div>

      <div class="card">
        <h3 class="h3" style="margin-bottom:10px;">كيف تبدأ أول بحث في حسابك؟</h3>
        <div class="stack-8" style="font-size:12.5px;color:var(--ink-2);margin-bottom:12px;">
          <div><strong style="color:var(--ink);">1.</strong> أدخل تفاصيل بحثك والغلاف في 4 خطوات سهلة</div>
          <div><strong style="color:var(--ink);">2.</strong> يكتمل بحثك خلال 2–5 أيام مع متابعة واتساب وتعديل مجاني</div>
          <div><strong style="color:var(--ink);">3.</strong> تعاين البحث كاملاً ثم تدفع بالباركود لفتح التنزيل</div>
        </div>
        <button class="btn btn-soft-blue btn-sm" data-go="wizard-1">ابدأ تقديم طلبك الآن</button>
      </div>

      <div class="card" style="background:var(--indigo-tint);border-color:rgba(94,92,230,0.2);">
        <div style="font-weight:800;font-size:13px;color:var(--indigo-dark);">إعداد علمي مختص • تعديل مجاني حتى بعد الاستلام</div>
        <div style="font-size:12px;color:var(--ink-2);margin-top:3px;">يمكنك طلب التعديل مجاناً حتى إكمال بحثك بالكامل • بعيداً عن الذكاء الاصطناعي</div>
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
      <h1 class="h1" style="font-size:23px;">بيانات الغلاف والمشرف.</h1>
      <p class="sub" style="margin-bottom:14px;">واجهة البحث (صفحة العنوان) لطلبة البكالوريوس.</p>

      <div class="field">
        <label>اختر التخصص العام (جميع التخصصات) *</label>
        <div class="chip-grid">
          ${DISCIPLINES.map(
            (d) => `<button type="button" class="choice-chip ${w.discipline === d ? "active" : ""}" data-disc="${esc(d)}">${esc(d)}</button>`
          ).join("")}
        </div>
      </div>

      <div class="card">
        <div class="field"><label>اسم الجامعة *</label><input id="w-uni" class="input" value="${esc(w.university)}" placeholder="اكتب اسم جامعتك..." /></div>
        <div class="grid-2">
          <div class="field"><label>الكلية *</label><input id="w-col" class="input" value="${esc(w.college)}" placeholder="اسم الكلية..." /></div>
          <div class="field"><label>القسم العلمي *</label><input id="w-dept" class="input" value="${esc(w.department)}" placeholder="اسم القسم..." /></div>
        </div>
        <div class="field"><label>اسم الطالب (أو الطلبة المشاركين) *</label><input id="w-stu" class="input" value="${esc(w.student_names)}" placeholder="الاسم الثلاثي (+ أسماء المشاركين إن وجدوا)" /></div>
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
        <div style="font-size:11.5px;color:var(--ink-2);">${icon("check")} تُدرج عبارة البكالوريوس وشعار الجامعة بالواجهة تلقائياً.</div>
      </div>

      <div class="stack-8">
        <button class="btn btn-blue" id="w1-next-full">لدي عنوان وتفاصيل ${icon("chevron-next")}</button>
        <button class="btn btn-outline" id="w1-next-quick">ليس لدي عنوان (تقديم سريع)</button>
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
      <h1 class="h1" style="font-size:23px;">مواصفات بحثك.</h1>

      <div class="segmented" style="margin-top:10px;">
        <button class="seg-btn active" data-mode="full">لدي عنوان وتفاصيل</button>
        <button class="seg-btn" data-mode="quick">ليس لدي عنوان (أساسي)</button>
      </div>

      <div class="card">
        <div class="field">
          <label>عنوان البحث المعتمد *</label>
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
          <label>عدد الصفحات والسعر (10–50 ص) *</label>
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
        <div style="font-size:11.5px;color:var(--ink-2);margin-top:8px;">${icon("check")} التنضيد والخطوط والهوامش والترقيم نضبطها تلقائياً على Word.</div>
      </div>

      <button class="btn btn-blue" id="w2a-next">متابعة: المرفقات والتفاصيل الإضافية</button>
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
      <h1 class="h1" style="font-size:23px;">تقديم سريع ومبسّط.</h1>

      <div class="segmented" style="margin-top:10px;">
        <button class="seg-btn" data-mode="full">لدي عنوان وتفاصيل</button>
        <button class="seg-btn active" data-mode="quick">ليس لدي عنوان (أساسي)</button>
      </div>

      <div class="card" style="background:var(--indigo-tint);border-color:rgba(94,92,230,0.25);">
        <div style="font-weight:800;color:var(--indigo-dark);font-size:13.5px;">الأشياء الرئيسية فقط تكفي للبدء!</div>
        <div style="font-size:12px;color:var(--ink-2);margin-top:4px;">لا تحتاج لمعرفة العنوان أو المنهج أو المصادر — سيتواصل فريقنا معك عبر الواتساب لاقتراح 3 عناوين مميزة وتجهيز كافة تفاصيل البحث عنك.</div>
      </div>

      <div class="card">
        <div class="field">
          <label>المجال العام أو الفكرة البسيطة (اختياري)</label>
          <input id="wq-idea" class="input" value="${esc(w.title)}" placeholder="مثال: التسويق أو الإدارة، أو اتركه فارغاً لنقترح لك..." />
        </div>

        <div class="field">
          <label>كيف نساعدك في العنوان والتفاصيل؟ *</label>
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
          <label>رقم الواتساب للتواصل واقتراح العناوين *</label>
          <input id="wq-phone" class="input ltr" value="${esc(w.whatsapp_phone)}" placeholder="07xxxxxxxxx" />
        </div>

        <div class="field">
          <label>ملاحظة سريعة إن وجدت (اختياري)</label>
          <textarea id="wq-notes" class="textarea" placeholder="موعد التسليم أو أي توجيه من مشرفك...">${esc(w.notes)}</textarea>
        </div>

        <div style="font-size:12px;color:#007A5B;font-weight:600;display:flex;flex-direction:column;gap:3px;">
          <div>${icon("check")} التسليم خلال 2–5 أيام • إشعارات متابعة عبر الواتساب</div>
          <div>${icon("check")} تعديل مجاني للبحث حتى بعد الاستلام ولحين إكماله بالكامل</div>
        </div>
      </div>

      <button class="btn btn-blue" id="w2b-next">متابعة للمراجعة والإرسال (الأساسيات فقط)</button>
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
      <h1 class="h1" style="font-size:23px;">الأدوات والمرفقات.</h1>
      <p class="sub" style="margin-bottom:14px;">اختياري — اترك ما لا تعرفه فارغاً وسيتولى الباحث صياغته.</p>

      <div class="card">
        <div class="field">
          <label>مكان التطبيق / المؤسسة (اختياري)</label>
          <input id="w-place" class="input" value="${esc(w.application_place)}" placeholder="اسم المؤسسة أو الدائرة إن كان البحث عملياً..." />
        </div>

        <div class="field">
          <label>الصفحات الاختيارية والمستخلص (حسب القسم)</label>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">
            <button type="button" class="toggle-pill ${w.include_quran ? "active" : ""}" data-tog="include_quran" aria-pressed="${w.include_quran}">${icon(w.include_quran ? "check-circle" : "circle")} الآية القرآنية</button>
            <button type="button" class="toggle-pill ${w.include_dedication ? "active" : ""}" data-tog="include_dedication" aria-pressed="${w.include_dedication}">${icon(w.include_dedication ? "check-circle" : "circle")} الإهداء</button>
            <button type="button" class="toggle-pill ${w.include_supervisor_ack ? "active" : ""}" data-tog="include_supervisor_ack" aria-pressed="${w.include_supervisor_ack}">${icon(w.include_supervisor_ack ? "check-circle" : "circle")} إقرار المشرف</button>
            <button type="button" class="toggle-pill ${w.include_arabic_abstract ? "active" : ""}" data-tog="include_arabic_abstract" aria-pressed="${w.include_arabic_abstract}">${icon(w.include_arabic_abstract ? "check-circle" : "circle")} المستخلص العربي</button>
            <button type="button" class="toggle-pill ${w.include_english_abstract ? "active" : ""}" data-tog="include_english_abstract" aria-pressed="${w.include_english_abstract}">${icon(w.include_english_abstract ? "check-circle" : "circle")} Abstract وغلاف إنجليزي</button>
          </div>
        </div>

        <div class="field">
          <label>دليل الكلية، خطة المشرف أو مرفقاتك (اختياري)</label>
          <label class="dropzone" for="w-file-input" style="display:block;">
            <div class="dropzone-ico">${icon("upload")}</div>
            <div style="font-weight:700;font-size:13px;">
              ${w.attachmentName ? `${icon("check")} تم اختيار: ${esc(w.attachmentName)}` : "ارفع دليل القسم، خطة البحث أو استبيان (PDF / Word)"}
            </div>
            <div style="font-size:11.5px;color:var(--ink-3);margin-top:2px;">يستلم الباحث المرفق مع طلبك.</div>
          </label>
          <input id="w-file-input" type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" class="hidden" />
        </div>

        <div class="field">
          <label>الآية القرآنية الخاصة بك (إن وجدت)</label>
          <input id="w-quran" class="input" value="${esc(w.quran_verse)}" placeholder="اكتب الآية أو السورة ورقمها (أو اتركه لنختار لك)..." />
        </div>

        <div class="field">
          <label>رقم الواتساب للمتابعة *</label>
          <input id="w-phone3" class="input ltr" value="${esc(w.whatsapp_phone)}" placeholder="07xxxxxxxxx" />
        </div>

        <div class="field">
          <label>ملاحظات إضافية للباحث (اختياري)</label>
          <textarea id="w-notes3" class="textarea" placeholder="توجيهات مشرفك إن وجدت (حجم العينة، صياغة الفرضيات، نص الإهداء)...">${esc(w.notes)}</textarea>
        </div>
      </div>

      <button class="btn btn-blue" id="w3-next">متابعة: مراجعة طلبك والإرسال</button>
    </div>
  `;
}

// SCREEN 07: WIZARD STEP 4 (Review & Submit)
function renderWizard4() {
  const w = state.wizard;
  const backTarget = w.submission_mode === "quick" ? "wizard-2b" : "wizard-3";
  const rtypeLabel = w.research_type === "applied" ? "ميداني / تطبيقي" : w.research_type === "theoretical" ? "نظري / مكتبي" : "يحدده الباحث الأنسب";
  return `
    ${renderTopbar({ title: "الخطوة 4 من 4", backScreen: backTarget, backLabel: "السابق", guideKey: "wizard-4" })}
    <div class="page-pad">
      <div class="step-bar"><div class="step-seg done"></div><div class="step-seg done"></div><div class="step-seg done"></div><div class="step-seg done"></div></div>
      <h1 class="h1" style="font-size:23px;margin-bottom:12px;">مراجعة طلبك.</h1>

      <div class="card">
        <div class="row-between" style="margin-bottom:6px;">
          <span style="font-weight:800;font-size:13.5px;">بيانات الغلاف (نموذج 1)</span>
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
          <span style="font-weight:800;font-size:13.5px;">مواصفات البحث والتوثيق</span>
          <button class="back-btn" data-go="${w.submission_mode === "quick" ? "wizard-2b" : "wizard-2a"}">تعديل</button>
        </div>
        <div style="font-size:12.5px;color:var(--ink-2);line-height:1.7;">
          <div>العنوان: <strong style="color:var(--ink);">${esc(w.title || "تقديم سريع: اقتراح 3 عناوين مميزة")}</strong></div>
          <div>النوع: ${rtypeLabel} • <strong>${w.pages_count} صفحة</strong> • السعر: <strong style="color:#007A5B;">${fmtIQD(w.price_iqd)}</strong></div>
          <div>اللغة: ${esc(w.language)} • موعد التسليم: ${esc(w.due_date || "خلال 2–5 أيام")}</div>
          <div>التوثيق: ${esc(w.citation_style)} (في المبحث الثاني فقط)</div>
          ${w.attachmentName ? `<div>المرفق: ${icon("paperclip")} ${esc(w.attachmentName)}</div>` : ""}
        </div>
      </div>

      <div class="card" style="background:var(--surface-soft);">
        <div style="font-weight:800;font-size:13px;margin-bottom:6px;">خطة Word التي ستصل للباحث</div>
        <div style="font-size:12px;color:var(--ink-2);line-height:1.75;">
          <div>• الصفحات التمهيدية (الغلاف، الإهداء، الشكر، الفهرس)</div>
          <div>• <strong style="color:var(--ink);">المبحث الأول: منهجية البحث (بدون مصادر نهائياً)</strong></div>
          <div>• <strong style="color:var(--blue);">المبحث الثاني: الإطار النظري (المصادر هنا فقط)</strong></div>
          <div>• المبحث الثالث: الإطار التطبيقي والنتائج</div>
          <div>• الاستنتاجات والتوصيات + قائمة المصادر والملاحق</div>
        </div>
      </div>

      <div class="card-dark">
        <h3 class="h3" style="color:#fff;">جاهز للبدء على Word.</h3>
        <p class="sub" style="margin:4px 0 14px;">سيصل طلبك لفريقنا المختص الآن، وستُشعَر بتفاصيل العمل عبر الواتساب خلال 2–5 أيام مع تعديل مجاني حتى إكمال البحث.</p>
        <button class="btn btn-emerald" id="w4-submit-btn">تأكيد وإرسال الطلب الآن</button>
        <div style="text-align:center;font-size:11px;color:#A1A1A6;margin-top:8px;">
          إشعارات متابعة تفاصيل البحث مفعّلة تلقائياً عبر الواتساب
        </div>
      </div>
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
          <strong>${icon("check")}</strong><i class="confirmation-spark"></i><i class="confirmation-spark"></i><i class="confirmation-spark"></i>
        </div>
        <span class="badge badge-indigo mono" style="font-size:12.5px;">${esc(code)}</span>
        <h1 class="h1" style="font-size:24px;margin-top:10px;">شكراً لتقديم تفاصيل بحثك.</h1>
        <p class="sub" style="margin-top:6px;">أُحيل طلبك فوراً إلى لوحة فريقنا الأكاديمي المختص لإعداده بدقة علمية عالية بعيداً تماماً عن الذكاء الاصطناعي.</p>
        <div style="margin-top:14px;background:var(--emerald-tint);border-radius:14px;padding:12px;color:#052e22;">
          <div style="font-weight:800;font-size:13.5px;">سيتم إكمال بحثك خلال 2–5 أيام</div>
          <div style="font-size:12px;margin-top:3px;">سيتم إشعارك بكافة تفاصيل البحث أثناء العمل به طوال هذه الفترة عبر الواتساب، مع تعديل مجاني حتى إكمال بحثك.</div>
        </div>
      </div>

      <div class="card">
        <h3 class="h3" style="margin-bottom:10px;">ماذا سيحدث الآن؟</h3>
        <div class="stack-8" style="font-size:12.5px;">
          <div><strong>1. إعداد البحث ومتابعتك بالواتساب (2–5 أيام)</strong><div class="sub" style="margin-top:1px;">نصلك بتفاصيل ومراحل العمل عبر الواتساب أولاً بأول</div></div>
          <div><strong>2. المعاينة المحمية والتعديل المجاني الشامل</strong><div class="sub" style="margin-top:1px;">تعاين بحثك وتطلب أي تعديل مجاناً قبل وبعد الاستلام</div></div>
          <div><strong>3. الدفع بالباركود وفتح التنزيل (Word و PDF)</strong><div class="sub" style="margin-top:1px;">تعديلك يبقى مجانياً حتى بعد استلام البحث ولحين إكماله بالكامل</div></div>
        </div>
      </div>

      <div class="stack-8">
        <button class="btn btn-blue" data-go="my-orders">الانتقال إلى بحوثي (معاينة عند الاكتمال)</button>
        <a class="btn btn-soft-emerald" style="text-decoration:none;" target="_blank" rel="noopener" href="${getWhatsAppUrl(waMsg)}">متابعة حالة الطلب عبر الواتساب</a>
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
          <div class="sub">تابع حالة طلباتك وملفاتك.</div>
        </div>
        <button class="pill-btn pill-btn-blue" data-go="wizard-1">${icon("plus")} طلب جديد</button>
      </div>

      ${
        state.orders.length === 0
          ? `<div class="card" style="text-align:center;padding:28px 16px;">
              <div class="orders-empty-icon">${icon("document")}</div>
              <h3 class="h3">لا توجد بحوث مسجلة في حسابك بعد</h3>
              <p class="sub" style="margin:6px 0 14px;">قدّم أول طلب بحث الآن بدون دفع مسبق، وستتمكن من متابعته ومعاينته هنا فور اكتماله.</p>
              <button class="btn btn-blue" data-go="wizard-1">${icon("plus")} اطلب بحثك الأول الآن</button>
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
                      <span class="badge ${sm.cls}">${esc(sm.label)}${sm.icon ? icon(sm.icon) : ""}</span>
                    </div>
                    <h3 class="h3">${esc(o.title)}</h3>
                    <div class="sub">${esc(o.university)} • ${o.pages_count} صفحة • ${fmtIQD(o.price_iqd)}</div>
                    ${
                      o.payment_status === "rejected"
                        ? `<div class="badge badge-red" style="margin-top:8px;">${icon("warning")} وصل الدفع غير واضح — يرجى إعادة رفع الوصل</div>`
                        : ""
                    }
                    <div class="row" style="margin-top:12px;">
                      ${
                        canDownload
                          ? `<button class="btn btn-emerald btn-sm" data-open-unlocked="${o.id}">فتح التنزيل (Word & PDF) + تعديل مجاني</button>`
                          : canPreview
                          ? `<button class="btn btn-blue btn-sm" data-open-preview="${o.id}">معاينة البحث المحمية والدفع</button>`
                          : `<button class="btn btn-outline btn-sm" data-open-preview="${o.id}">متابعة حالة الطلب</button>`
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
  const ps = o.preview_summary || {};

  return `
    ${renderTopbar({ title: "معاينة محمية", backScreen: "my-orders", backLabel: "بحوثي", guideKey: "preview" })}
    <div class="page-pad">
      ${
        isReady
          ? `<div class="card" style="background:var(--emerald-tint);border-color:rgba(0,168,126,0.3);">
              <div style="font-weight:800;color:#052e22;font-size:14px;">اكتمل بحثك ${esc(o.order_code)} — جاهز للمعاينة!</div>
              <div style="font-size:12px;color:#007A5B;margin-top:2px;">تستطيع رؤية كامل البحث أدناه • التنزيل والنسخ ولقطة الشاشة مقفلة حتى الدفع</div>
             </div>`
          : `<div class="card" style="background:var(--blue-tint);border-color:rgba(0,113,227,0.25);">
              <div style="font-weight:800;color:var(--blue);font-size:14px;">طلبك ${esc(o.order_code)} قيد الإعداد لدى الباحث</div>
              <div style="font-size:12px;color:var(--ink-2);margin-top:3px;">فور رفع الباحث صيغتي Word و PDF وإعلامك بالاكتمال ستظهر لك هنا كامل صفحات المعاينة المحمية تلقائياً.</div>
             </div>`
      }

      ${
        o.payment_status === "receipt_uploaded"
          ? `<div class="card" style="background:var(--amber-tint);border-color:rgba(217,119,6,0.3);">
              <div style="font-weight:800;color:#92400E;">${icon("clock")} تم رفع وصل الدفع بنجاح</div>
              <div style="font-size:12px;color:#92400E;margin-top:2px;">بانتظار تأكيد الباحث ليُفتح تنزيل Word و PDF تلقائياً في هذه الصفحة.</div>
             </div>`
          : o.payment_status === "rejected"
          ? `<div class="card" style="background:var(--red-tint);border-color:rgba(255,74,90,0.3);">
              <div style="font-weight:800;color:#C91D32;">${icon("warning")} يرجى إعادة رفع صورة وصل الدفع</div>
              <div style="font-size:12px;color:#C91D32;margin-top:2px;">أوضح الباحث أن صورة الوصل السابقة غير واضحة.</div>
             </div>`
          : ""
      }

      <div class="badge badge-red" style="width:100%;justify-content:center;padding:7px;margin-bottom:10px;">
        ${icon("lock")} معاينة محمية فقط • يمنع النسخ أو التنزيل أو التصوير قبل الدفع
      </div>

      <div class="protected-doc-wrap">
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

          <div class="stack-12" style="font-size:12.5px;line-height:1.75;color:#2C2C2E;">
            <div>
              <div style="font-weight:800;color:var(--ink);margin-bottom:3px;">المبحث الأول: منهجية البحث (بدون مصادر)</div>
              <p>${esc(ps.ch1 || `تتمثل مشكلة البحث في دراسة «${o.title}» من خلال تحديد أهداف البحث وأهميته العلمية والعملية واختبار الفرضيات المعتمدة وفق ${o.methodology || "المنهج العلمي المعتمد"} لطلبة الدراسات الأولية.`)}</p>
            </div>
            <div>
              <div style="font-weight:800;color:var(--ink);margin-bottom:3px;">المبحث الثاني: الإطار النظري (مع التوثيق)</div>
              <p>${esc(ps.ch2 || `يتناول هذا المبحث التأصيل المفاهيمي والنظري لمتغيرات الدراسة بالاعتماد على أحدث الكتب والرسائل الجامعية والدوريات المحكّمة الموثّقة بنظام ${o.citation_style || "APA"} والمحصورة في هذا المبحث وفق أصول البحث العلمي.`)}</p>
            </div>
            <div>
              <div style="font-weight:800;color:var(--ink);margin-bottom:3px;">المبحث الثالث: الإطار التطبيقي والنتائج والتوصيات</div>
              <p>${esc(ps.ch3 || `يعرض التحليل الميداني والنتائج والاستنتاجات والتوصيات العلمية وقائمة المصادر المرتبة حسب الأصول الأكاديمية (${o.pages_count} صفحة منضّدة بالكامل على Word و PDF).`)}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="card" style="margin-top:12px;background:var(--surface-soft);">
        <div style="font-weight:700;font-size:12.5px;">تعرض الآن معاينة البحث (${o.pages_count} صفحة)</div>
        <div class="sub">ملف Word و PDF ${isReady ? "جاهزان ومقفلان حتى تأكيد الدفع" : "سيُرفعان فور انتهاء الباحث"} • تعديل مجاني متاح قبل وبعد الاستلام</div>
      </div>

      <div class="card-dark">
        <div class="row-between" style="margin-bottom:10px;">
          <span style="font-size:12.5px;color:#A1A1A6;">رسوم البحث (يشمل التعديل المجاني):</span>
          <span style="font-size:18px;font-weight:800;color:#34D399;">${fmtIQD(o.price_iqd)}</span>
        </div>
        <button class="btn btn-blue" id="preview-go-pay" ${!isReady ? "disabled" : ""}>
          ${isReady ? "الدفع وإظهار الباركود لفتح التنزيل" : "سيُفعّل الدفع فور إكمال البحث ورفع الصيغتين"}
        </button>
        <button class="btn btn-sm" style="margin-top:8px;background:rgba(255,255,255,0.10);color:#fff;" id="preview-free-rev">
          طلب تعديل مجاني قبل الدفع ${icon("edit")}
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
      <h1 class="h1" style="font-size:23px;">الدفع وتفعيل التنزيل.</h1>
      <p class="sub" style="margin-bottom:14px;">امسح الباركود لإتمام التحويل، ثم ارفع صورة وصل الدفع.</p>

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
          <label>طريقة التحويل</label>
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
            <div class="dropzone-ico">${icon("upload")}</div>
            <div id="receipt-file-label" style="font-weight:700;font-size:13px;">اضغط لاختيار صورة وصل الدفع من هاتفك</div>
            <div style="font-size:11.5px;color:var(--ink-3);margin-top:2px;">PNG أو JPG — تأكد من وضوح المبلغ وتاريخ التحويل</div>
            <img id="receipt-preview-img" class="hidden" style="max-height:150px;margin:10px auto 0;border-radius:10px;display:block;" alt="معاينة الوصل" />
          </label>
          <input id="receipt-file" type="file" accept="image/*" required class="hidden"
            data-feedback-required="يرجى اختيار صورة وصل الدفع أولاً" />
        </div>
        <div class="field">
          <label>رقم العملية أو اسم المحوّل (اختياري)</label>
          <input id="pay-ref" class="input" placeholder="مثال: حوالة #88412 أو اسم الحساب المحوّل منه" />
        </div>
        <button type="submit" id="receipt-submit-btn" class="btn btn-blue">إرسال صورة وصل الدفع لتفعيل التنزيل</button>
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
      <div class="card" style="background:var(--emerald-tint);border-color:rgba(0,168,126,0.35);">
        <div class="row-between">
          <div>
            <div style="font-weight:800;color:#052e22;font-size:15px;">تم تأكيد الدفع وفتح تنزيل بحثك!</div>
            <div style="font-size:12px;color:#007A5B;margin-top:2px;">يمكنك الآن تحميل ملف Word و PDF الكامل لطلبك ${esc(o.order_code)}</div>
          </div>
          <button class="pill-btn pill-btn-dark" data-go="story">زي تخرجك ${icon("graduation-cap")}</button>
        </div>
      </div>

      <div class="card">
        <div class="row-between" style="margin-bottom:8px;">
          <span class="badge badge-indigo mono">${esc(o.order_code)}</span>
          <span class="badge badge-emerald">مدفوع • التنزيل مفتوح ${icon("check")}</span>
        </div>
        <h2 class="h2" style="font-size:18px;">${esc(o.title)}</h2>
        <div class="sub" style="margin-bottom:12px;">إعداد فريق أكاديمي مختص • ${o.pages_count} صفحة • جودة عالية 10/10</div>

        <div class="stack-8" style="font-size:12px;color:#007A5B;font-weight:600;margin-bottom:14px;">
          <div>${icon("check")} 1. تقديم تفاصيل البحث (مكتمل)</div>
          <div>${icon("check")} 2. إكمال البحث والمراجعة (خلال 2–5 أيام عبر واتساب)</div>
          <div>${icon("check")} 3. التحقق من وصل الدفع (مؤكّد ${icon("check")})</div>
          <div>${icon("check")} 4. تنزيل Word و PDF مفتوح لحسابك الآن</div>
        </div>

        <div class="stack-8">
          <button class="btn btn-blue" id="dl-word-btn">${icon("download")} تحميل ملف Word النهائي (.docx)</button>
          <button class="btn btn-dark" id="dl-pdf-btn">${icon("download")} تحميل نسخة PDF الجاهزة للطباعة (.pdf)</button>
          <button class="btn btn-soft-blue" id="unlocked-rev-btn">طلب تعديل مجاني على البحث ${icon("edit")}</button>
        </div>
        <div style="text-align:center;font-size:11.5px;color:var(--ink-2);margin-top:8px;">
          مجاني حتى بعد الاستلام ولحين إكمال بحثك بالكامل
        </div>
      </div>

      <div class="card-dark">
        <span class="badge badge-emerald">اربح معنا 20% (د.ع)</span>
        <h3 class="h3" style="color:#fff;margin-top:8px;">مبارك استلام بحثك! استرد 100% من قيمته مجاناً</h3>
        <p class="sub" style="margin:4px 0 12px;">شارك كودك مع 5 من زملائك (5 × 20% = 100%)، وكل زميل بعدهم ربح كاش بالدينار العراقي عبر زين كاش.</p>
        <button class="btn btn-emerald" data-go="earn">افتح كودك في «اربح معنا 20%»</button>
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
        <span class="badge badge-emerald">اربح معنا 20% • تحويل أوتوماتيكي للدينار العراقي</span>
        <div style="font-size:12px;color:#A1A1A6;margin-top:10px;">الرصيد المتاح للسحب (د.ع)</div>
        <div style="font-size:32px;font-weight:800;color:#fff;margin-top:2px;">${fmtIQD(pt.available_iqd)}</div>
        ${pt.pending_payout_iqd > 0 ? `<div style="font-size:11.5px;color:#FBBF24;">قيد التحويل: ${fmtIQD(pt.pending_payout_iqd)}</div>` : ""}
        <div class="progress-track" style="margin:12px 0 6px;"><div class="progress-fill" style="width:${pct}%;"></div></div>
        <div style="font-size:11.5px;color:#D1D1D6;margin-bottom:14px;">
          تحدي الـ ${target} زملاء: ${pt.paid_referrals_count} / ${target} (${pct}%) • 5 زملاء = بحثك مجاناً!
        </div>

        <div class="row-between" style="background:rgba(255,255,255,0.08);border-radius:12px;padding:10px 12px;margin-bottom:10px;">
          <div>
            <div style="font-size:11px;color:#A1A1A6;">كود الدعوة الخاص بك</div>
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
        <h3 class="h3" style="margin-bottom:8px;">سجل أرباحك بالدينار العراقي</h3>
        ${
          pt.commissions.length === 0
            ? `<div style="text-align:center;padding:12px 6px;color:var(--ink-2);font-size:12.5px;">
                <div style="font-weight:700;color:var(--ink);margin-bottom:4px;">لا توجد أرباح مسجلة بعد</div>
                شارك رابطك مع زملائك أو في كروب مرحلتك، وفور دفع أول طالب تنزل لك عمولة 20% أوتوماتيكياً بالدينار العراقي هنا.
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
                      ${c.status === "earned" ? "متاح للسحب" : c.status === "paid_out" ? "تم التحويل" : "بانتظار الدفع"}${c.status === "earned" || c.status === "paid_out" ? icon("check") : ""}
                    </span>
                  </div>
                </div>`
                )
                .join("")}</div>`
        }
      </div>

      <form id="payout-form" class="card">
        <h3 class="h3" style="margin-bottom:10px;">سحب أرباحك بالدينار العراقي</h3>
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
              ? `طلب سحب ${fmtIQD(pt.available_iqd)} الآن ${icon("check")}`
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
    ${renderTopbar({ title: "قوالب التخرج", titleIcon: "graduation-cap", backScreen: "home", backLabel: "الرئيسية", guideKey: "story" })}
    <div class="page-pad">
      <div class="grid-3" style="margin-bottom:12px;">
        <button class="choice-chip ${!isNavy && s.viewMode === "edit" ? "active" : ""}" data-stpl="cream">كريمي رسمي ${!isNavy ? icon("check") : ""}</button>
        <button class="choice-chip ${isNavy && s.viewMode === "edit" ? "active" : ""}" data-stpl="navy">كحلي ملكي ${isNavy ? icon("check") : ""}</button>
        <button class="choice-chip ${s.viewMode === "ready" ? "active" : ""}" id="story-mode-ready">معاينة بالصورة ${s.viewMode === "ready" ? icon("check") : ""}</button>
      </div>

      <div class="story-stage ${isNavy ? "navy" : "cream"}" style="${stageStyle}">
        <img src="./assets/grad-cap.png" class="story-cap-decor" alt="" />
        <img src="./assets/grad-emblem.webp" class="story-emblem-decor" alt="" />
        <img src="./assets/grad-diploma.png" class="story-diploma-decor" alt="" />
        <div class="story-year-col"><span>2</span><span>0</span><span>2</span><span>7</span></div>

        <div style="position:relative;z-index:2;text-align:center;margin-top:8px;">
          <div dir="ltr" style="font-size:10.5px;font-weight:800;letter-spacing:0.12em;opacity:0.75;">
            ${isNavy ? `CLASS OF 2027 ${icon("sparkle")} ROYAL EDITION` : `GRADUATION EDITION ${icon("sparkle")}`}
          </div>
          <div style="font-size:18px;font-weight:800;margin-top:3px;">
            مبارك التخرّج — دفعة 2027
          </div>
        </div>

        <label class="story-photo-box" for="story-photo-input">
          ${
            s.photoDataUrl
              ? `<img src="${esc(s.photoDataUrl)}" alt="صورة الخريج" />`
              : `<div class="dropzone-ico">${icon("upload")}</div>
                 <div style="font-weight:800;font-size:13px;">اضغط هنا لرفع الصورة</div>
                 <div style="font-size:11px;color:#6E6E73;margin-top:3px;">تُضبط صورتك تلقائياً داخل الإطار</div>`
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
              <button class="btn btn-blue" id="story-share-btn">نشر الستوري (إنستغرام • واتساب • سناب) ${icon("share")}</button>
              <button class="btn btn-dark" id="story-download-hd">حفظ صورة الستوري HD ${icon("download")}</button>
              <button class="btn btn-outline" id="story-copy-handle">نسخ رابط حساب الخريج ${icon("link")}</button>
              <button class="btn btn-soft-blue btn-sm" id="story-back-edit">${icon("camera")} تغيير الصورة أو تخصيص الألوان ${icon("chevron-next")}</button>
             </div>`
          : `<div class="card">
              <div class="row-between" style="margin-bottom:10px;">
                <label style="font-size:12.5px;font-weight:700;">لون خلفية القالب (جميع درجات الطيف):</label>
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
              <div class="field"><label>اسم الخريج</label><input id="story-name" class="input" value="${esc(s.displayName)}" /></div>
              <div class="field"><label>عنوان البحث</label><input id="story-rtitle" class="input" value="${esc(s.researchTitle)}" /></div>
              <div class="field"><label>الجامعة والكلية</label><input id="story-uni" class="input" value="${esc(s.universityLine)}" /></div>
              <div class="row-between" style="margin-bottom:12px;">
                <span style="font-size:12.5px;font-weight:600;">إظهار اسم البحث أسفل صورتك (اختياري)</span>
                <input type="checkbox" id="story-show-title" ${s.showResearchTitle ? "checked" : ""} style="width:18px;height:18px;" />
              </div>
              <div class="stack-8">
                <button class="btn btn-blue" id="story-save-ready">معاينة ومشاركة ستوري التخرج الرسمي ${icon("share")}</button>
                <button class="btn btn-outline btn-sm" id="story-download-hd">حفظ صورة الستوري HD ${icon("download")}</button>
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
  const welcomeBurst = state.screen === "home" && !!state.user && takeWelcomeBurst();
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
  window.bahthiMotion?.animateScreen(root, state.screen, welcomeBurst);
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
    container.innerHTML = `<div class="badge badge-blue" style="margin-bottom:8px;">عرض حي لملف البحث (${pdf.numPages} صفحة محمية)</div>`;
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
  const editionStart = isNavy ? "CLASS OF 2027" : "GRADUATION EDITION";
  const editionEnd = isNavy ? "ROYAL EDITION" : "";
  const iconSize = 22;
  const gap = 10;
  const startWidth = ctx.measureText(editionStart).width;
  const endWidth = ctx.measureText(editionEnd).width;
  const editionWidth = startWidth + gap + iconSize + (editionEnd ? gap + endWidth : 0);
  const editionX = (W - editionWidth) / 2;
  ctx.fillText(editionStart, editionX + startWidth / 2, 230);
  drawIcon(ctx, "sparkle", editionX + startWidth + gap, 212, iconSize);
  if (editionEnd) ctx.fillText(editionEnd, editionX + editionWidth - endWidth / 2, 230);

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
    ctx.fillText("دفعة 2027", 0, 10);
    drawIcon(ctx, "graduation-cap", -21, -67, 42);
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
    el.onclick = () => openInteractiveGuide(el.dataset.guide, el);
  });
  document.querySelectorAll(".bnav-item").forEach((el) => {
    el.onclick = () => navigate(el.dataset.nav);
  });

  const notifsBtn = document.getElementById("open-notifs-btn");
  if (notifsBtn) notifsBtn.onclick = () => openNotificationsModal(notifsBtn);
  const accBtn = document.getElementById("open-account-btn");
  if (accBtn) accBtn.onclick = () => openAccountModal(accBtn);

  // LANDING
  const landLogin = document.getElementById("land-login-btn");
  if (landLogin) landLogin.onclick = () => { state.authTab = "login"; navigate("auth"); };
  const landStart = document.getElementById("land-start-btn");
  if (landStart) landStart.onclick = () => navigate("wizard-1");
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
  const footOrder = document.getElementById("foot-order-btn");
  if (footOrder) footOrder.onclick = () => navigate("wizard-1");
  const footLogin = document.getElementById("foot-login-btn");
  if (footLogin) footLogin.onclick = () => { state.authTab = "login"; navigate(state.user ? "home" : "auth"); };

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
        feedback.error(googleButton, "تعذّر فتح تسجيل Google. حاول مرة أخرى أو استخدم بريدك الإلكتروني.", () => googleButton.click());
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
          feedback.error(btn, "تعذّر إنشاء الحساب. راجع بياناتك أو جرّب تسجيل الدخول إذا كان لديك حساب.", () => authForm.requestSubmit(btn));
          btn.disabled = false;
          return;
        }
        if (data.session) {
          state.user = data.session.user;
          await loadUserData();
          setupRealtime();
          navigateAfterAuth();
          feedback.success(document.querySelector("#screen-root .topbar"), "تم إنشاء حسابك بنجاح! أهلاً بك في منصة بحثي");
        } else {
          state.authTab = "login";
          render();
          feedback.info(document.getElementById("auth-submit-btn"), "تم إنشاء الحساب! يرجى تأكيد بريدك الإلكتروني عبر الرابط المرسل ثم تسجيل الدخول.");
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          if (feedback.isServiceError(error)) {
            feedback.error(btn, "تعذّر الاتصال. حاول تسجيل الدخول مرة أخرى.", () => authForm.requestSubmit(btn));
          } else {
            feedback.fields([[document.getElementById("a-email"), "تأكد من البريد الإلكتروني"],
              [document.getElementById("a-pass"), "تأكد من كلمة المرور"]]);
          }
          btn.disabled = false;
          return;
        }
        state.user = data.user;
        await loadUserData();
        setupRealtime();
        navigateAfterAuth();
        feedback.success(document.querySelector("#screen-root .topbar"), "أهلاً بعودتك إلى منصة بحثي");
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
      feedback.fields([
        [!state.wizard.university && document.getElementById("w-uni"), "يرجى إدخال اسم الجامعة"],
        [!state.wizard.student_names && document.getElementById("w-stu"), "يرجى إدخال اسم الطالب"],
      ]);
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
      if (!state.wizard.title) return feedback.fields([[document.getElementById("w-title"), "يرجى كتابة عنوان البحث المعتمد"]]);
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
      if (!state.wizard.whatsapp_phone) return feedback.fields([[document.getElementById("wq-phone"), "يرجى إدخال رقم الواتساب للتواصل واقتراح العناوين"]]);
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
        feedback.pulse(document.querySelector('[for="w-file-input"] .dropzone-ico'));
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
      if (!state.wizard.whatsapp_phone) return feedback.fields([[document.getElementById("w-phone3"), "يرجى إدخال رقم الواتساب للمتابعة"]]);
      navigate("wizard-4");
    };
  }

  // WIZARD 4 SUBMIT -> REAL SUPABASE INSERT + STORAGE UPLOAD
  const w4Submit = document.getElementById("w4-submit-btn");
  if (w4Submit) {
    w4Submit.onclick = async () => {
      w4Submit.disabled = true;
      w4Submit.textContent = "جاري إرسال طلبك للباحث...";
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
        navigate("thank-you");
        feedback.success(document.querySelector(".confirmation-motion"), `تم استلام طلبك ${order.order_code} وإرساله للباحث!`);
      } catch {
        feedback.error(w4Submit, "تعذّر إرسال الطلب. حاول مرة أخرى.", () => w4Submit.click());
        w4Submit.disabled = false;
        w4Submit.textContent = "تأكيد وإرسال الطلب الآن";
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
  if (prevRev) prevRev.onclick = () => { const o = getSelectedOrder(); if (o) openFreeRevisionModal(o, prevRev); };

  // PAYMENT
  const copyWallet = document.getElementById("copy-wallet-btn");
  if (copyWallet) {
    copyWallet.onclick = () => feedback.copy(copyWallet, state.paymentSettings.wallet_number);
  }
  const recFile = document.getElementById("receipt-file");
  if (recFile) {
    recFile.onchange = () => {
      const f = recFile.files?.[0];
      if (!f) return;
      const receiptLabel = document.getElementById("receipt-file-label");
      receiptLabel.innerHTML = icon("check");
      receiptLabel.append(document.createTextNode(` تم اختيار الوصل: ${f.name}`));
      feedback.pulse(receiptLabel.querySelector("svg"));
      const img = document.getElementById("receipt-preview-img");
      img.src = URL.createObjectURL(f);
      img.classList.remove("hidden");
      window.bahthiMotion?.animateReceiptPreview(img);
    };
  }
  const recForm = document.getElementById("receipt-form");
  if (recForm) {
    recForm.onsubmit = async (e) => {
      e.preventDefault();
      const o = getSelectedOrder();
      const f = document.getElementById("receipt-file").files?.[0];
      if (!o || !f) return feedback.fields([[document.getElementById("receipt-file"), "يرجى اختيار صورة وصل الدفع أولاً"]]);
      const btn = document.getElementById("receipt-submit-btn");
      btn.disabled = true;
      btn.textContent = "جاري رفع الوصل وإشعار الباحث...";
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
        navigate("preview", { orderId: o.id });
        feedback.success(document.getElementById("preview-go-pay"), "تم إرسال صورة الوصل! سيُفتح التنزيل تلقائياً فور تأكيد الباحث.");
      } catch {
        feedback.error(btn, "تعذّر إرسال وصل الدفع. تأكد من الصورة وحاول مرة أخرى.", () => recForm.requestSubmit(btn));
        btn.disabled = false;
        btn.textContent = "إرسال صورة وصل الدفع لتفعيل التنزيل";
      }
    };
  }

  // UNLOCKED DOWNLOADS (Signed URLs enforced by Supabase Storage RLS!)
  const downloadDeliverable = async (btn, path, fallbackName) => {
    if (!path) return feedback.warning(btn, "الملف غير مرفوع بعد");
    if (!feedback.busy(btn, "جاري التنزيل", true)) return;
    try {
      const { data, error } = await supabase.storage.from("deliverables").createSignedUrl(path, 120, { download: fallbackName || true });
      if (error || !data?.signedUrl) {
        const message = feedback.isServiceError(error) ? "تعذّر الاتصال أثناء التنزيل." : "يتاح التنزيل بعد تأكيد الدفع.";
        return feedback.error(btn, message, () => btn.click());
      }
      const response = await fetch(data.signedUrl);
      if (!response.ok) throw new Error("Download failed");
      const url = URL.createObjectURL(await response.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = fallbackName || "bahth-file";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      feedback.downloaded(btn);
    } catch {
      feedback.error(btn, "تعذّر تنزيل الملف.", () => btn.click());
    }
  };
  const dlWord = document.getElementById("dl-word-btn");
  if (dlWord) dlWord.onclick = () => { const o = getSelectedOrder(); downloadDeliverable(dlWord, o?.word_file_path, o?.word_file_name || `${o?.order_code}.docx`); };
  const dlPdf = document.getElementById("dl-pdf-btn");
  if (dlPdf) dlPdf.onclick = () => { const o = getSelectedOrder(); downloadDeliverable(dlPdf, o?.pdf_file_path, o?.pdf_file_name || `${o?.order_code}.pdf`); };
  const unlockedRev = document.getElementById("unlocked-rev-btn");
  if (unlockedRev) unlockedRev.onclick = () => { const o = getSelectedOrder(); if (o) openFreeRevisionModal(o, unlockedRev); };

  // EARN 20%
  const copyRef = document.getElementById("copy-ref-btn");
  if (copyRef) {
    copyRef.onclick = () => feedback.copy(copyRef, getReferralLink());
  }
  document.querySelectorAll("[data-tier]").forEach((b) => {
    b.onclick = async () => {
      const tier = b.dataset.tier;
      const { error } = await supabase.from("profiles").update({ partner_tier: tier }).eq("id", state.user.id);
      await loadUserData();
      render();
      const choice = document.querySelector(`[data-tier="${CSS.escape(tier)}"]`);
      if (error) feedback.error(choice, "تعذّر تحديث فئة حساب الشراكة.", () => choice?.click());
      else feedback.success(choice, "تم تحديث فئة حساب الشراكة");
    };
  });
  document.querySelectorAll("[data-pmethod]").forEach((b) => {
    b.onclick = async () => {
      const m = b.dataset.pmethod;
      if (state.partner) state.partner.payout_method = m;
      const { error } = await supabase.from("profiles").update({ payout_method: m }).eq("id", state.user.id);
      render();
      const choice = document.querySelector(`[data-pmethod="${CSS.escape(m)}"]`);
      if (error) feedback.error(choice, "تعذّر حفظ طريقة السحب.", () => choice?.click());
      else feedback.success(choice, "تم حفظ طريقة السحب");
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
        feedback.error(btn, "تعذّر إرسال طلب السحب. راجع بيانات السحب والرصيد المتاح ثم حاول مرة أخرى.", () => payoutForm.requestSubmit(btn));
        btn.disabled = false;
        return;
      }
      await loadUserData();
      render();
      feedback.success(document.getElementById("payout-submit-btn") || document.querySelector("#screen-root .topbar"), `تم إرسال طلب سحب ${fmtIQD(data?.amount_iqd)} للباحث!`);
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
        feedback.success(document.querySelector(".story-photo-box"), "تم اختيار الصورة");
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
    const saveStory = async () => {
      let photoError;
      let saveError;
      state.story.viewMode = "ready";
      if (state.user) {
        let photo_path = null;
        if (state.story.photoFile) {
          const path = `${state.user.id}/grad-${Date.now()}.jpg`;
          const { error: uErr } = await supabase.storage.from("graduation-photos").upload(path, state.story.photoFile, { upsert: true });
          if (!uErr) photo_path = path;
          else photoError = uErr;
        }
        const { error } = await supabase.from("graduation_stories").upsert({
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
        saveError = error;
      }
      render();
      const result = document.getElementById("story-save-ready") || document.getElementById("story-mode-ready");
      if (saveError) feedback.error(result, "تعذّر حفظ إعدادات ستوري التخرج.", saveStory);
      else if (photoError) feedback.error(result, "تم حفظ الإعدادات وتعذّر رفع الصورة.", saveStory);
      else feedback.success(result, "تم حفظ إعدادات ستوري التخرج");
    };
    storySaveReady.onclick = saveStory;
  }

  const dlHd = document.getElementById("story-download-hd");
  if (dlHd) {
    dlHd.onclick = async () => {
      if (!feedback.busy(dlHd, "جاري التنزيل", true)) return;
      try {
        const canvas = await exportStoryCanvasHD();
        const a = document.createElement("a");
        a.download = `bahth-graduation-story-${Date.now()}.png`;
        a.href = canvas.toDataURL("image/png");
        a.click();
        feedback.downloaded(dlHd);
      } catch {
        feedback.error(dlHd, "تعذّر تنزيل صورة ستوري التخرج.", () => dlHd.click());
      }
    };
  }
  const shareBtn = document.getElementById("story-share-btn");
  if (shareBtn) {
    shareBtn.onclick = async () => {
      if (!feedback.busy(shareBtn, "جاري تجهيز الصورة", true)) return;
      try {
        const canvas = await exportStoryCanvasHD();
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
        if (!blob) throw new Error("Image export failed");
        const file = new File([blob], "bahth-graduation-2027.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({ title: "ستوري التخرج الرسمي — منصة بحثي", files: [file] });
            feedback.success(shareBtn, "تمت المشاركة");
            return;
          } catch (_) {}
        }
        const a = document.createElement("a");
        a.download = "bahth-graduation-2027.png";
        const url = URL.createObjectURL(blob);
        a.href = url;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 60_000);
        feedback.success(shareBtn, "تم تجهيز الصورة للنشر على إنستغرام وواتساب وسناب");
      } catch {
        feedback.error(shareBtn, "تعذّر تجهيز الصورة.", () => shareBtn.click());
      }
    };
  }
  const copyHandle = document.getElementById("story-copy-handle");
  if (copyHandle) {
    copyHandle.onclick = () => feedback.copy(copyHandle, `https://bahth.iq/@${state.story.handleSlug}`);
  }
}

// ============================================================================
// 10. BOOTSTRAP
// ============================================================================
function queueWelcomeBurst() {
  try {
    sessionStorage.setItem(WELCOME_BURST_KEY, "1");
  } catch {
    // The celebration is optional when session storage is unavailable.
  }
}

function takeWelcomeBurst() {
  try {
    const queued = sessionStorage.getItem(WELCOME_BURST_KEY) === "1";
    if (queued) sessionStorage.removeItem(WELCOME_BURST_KEY);
    return queued;
  } catch {
    return false;
  }
}

function navigateAfterAuth() {
  const destination = state.pendingScreen || "home";
  state.pendingScreen = null;
  queueWelcomeBurst();
  navigate(destination);
}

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
  const callbackUrl = authCallbackUrl;
  const callbackHash = new URLSearchParams(callbackUrl.hash.slice(1));
  const oauthError = callbackUrl.searchParams.has("error") ||
    callbackHash.has("error");
  const isGoogleCallback = returnScreen &&
    (callbackHash.has("access_token") || callbackUrl.searchParams.has("code"));
  const isSignupCallback = callbackHash.get("type") === "signup" && callbackHash.has("access_token");
  await loadPublicConfig();
  const { data: { session } } = await supabase.auth.getSession();
  if (session?.user) {
    state.user = session.user;
    await loadUserData();
    setupRealtime();
    if (!oauthError && (isGoogleCallback || isSignupCallback)) queueWelcomeBurst();
    state.screen = returnScreen || "home";
  } else {
    state.screen = returnScreen || oauthError ? "auth" : "landing";
    state.pendingScreen = returnScreen;
  }
  render();
  if (oauthError && !session?.user) {
    window.history.replaceState(window.history.state, "", callbackUrl.pathname);
    feedback.error(document.getElementById("auth-google-btn"), "لم تكتمل المتابعة باستخدام Google. حاول مرة أخرى أو استخدم بريدك الإلكتروني.", () => document.getElementById("auth-google-btn")?.click());
  }

  supabase.auth.onAuthStateChange((event, sess) => {
    if (event === "SIGNED_IN" && sess?.user && !state.user) {
      // Defer Supabase reads until the auth callback has released the session lock.
      setTimeout(async () => {
        if (state.user) return;
        state.user = sess.user;
        await loadUserData();
        if (state.user !== sess.user) return;
        setupRealtime();
        if (state.screen === "auth") state.screen = "home";
        render();
      }, 0);
    } else if (event === "SIGNED_OUT") {
      takeWelcomeBurst();
      state.user = null;
      state.profile = null;
      if (state.realtimeChannel) supabase.removeChannel(state.realtimeChannel);
      render();
    }
  });
}

mountStaticIcons();
init();

window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  const googleButton = document.getElementById("auth-google-btn");
  if (googleButton) googleButton.disabled = false;
});
