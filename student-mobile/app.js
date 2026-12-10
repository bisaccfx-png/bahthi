import { feedback } from "./feedback.js";
import { icon, mountStaticIcons } from "./icons.js";
import { mountFlickCards, renderFlickCard } from "./flick-card.js";
import { mountSwipeTabs, renderSwipeTabs } from "./swipe-tabs.js";
import { clearIslandTasks, readIslandDownload, startIslandTask } from "./status-island.js";
import { flashInlineChipStatus, initTactilePress } from "./tactile-press.js";
import { hasReportDraft, loadReportIntoStudio, mountReportStudio, openReportDraft, renderReportSample, renderReportStudio, setReportStudioContext, unmountReportStudio } from "./report-studio.js";
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm";

const STUDENT_THEME_KEY = "bahthi_student_theme";
const STUDENT_MASCOT_URL = "./assets/mascot.png?v=2";
const DEFAULT_WHATSAPP_SUPPORT = "9647841223684";
const LEGACY_WHATSAPP_SUPPORT = "9647701234567";
const SERVICE_TIP_KEY = "bahthi_service_tip:";
const SERVICE_TIP_INTERVAL = 7 * 24 * 60 * 60 * 1000;
const serviceTipHistory = new Map();
let activeServiceTip = null;
let studentTheme = localStorage.getItem(STUDENT_THEME_KEY) === "dark" ? "dark" : "light";
document.documentElement.dataset.theme = studentTheme;

function syncThemeColorMeta() {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", studentTheme === "dark" ? "#0B0E14" : "#F5F5F7");
}
syncThemeColorMeta();

function setStudentTheme(next) {
  studentTheme = next === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = studentTheme;
  syncThemeColorMeta();
  try { localStorage.setItem(STUDENT_THEME_KEY, studentTheme); } catch {}
}

function renderThemeToggleBtn(darkSurface = false) {
  const isDark = studentTheme === "dark";
  const label = isDark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن";
  const glyph = isDark
    ? `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
    : `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  return `<button type="button" class="theme-toggle-btn${darkSurface ? " on-dark" : ""}" data-toggle-theme aria-label="${label}" title="${label}">${glyph}</button>`;
}

// ============================================================================
// 1. SUPABASE CONNECTION (Brand-New Clean Project: bahth-apple-platform)
// ============================================================================
const SUPABASE_URL = "https://vgxrafxnbvodklaujsbw.supabase.co";
const GOOGLE_RETURN_SCREEN_KEY = "bahthi_google_return_screen";
const GOOGLE_RETURN_PACKAGE_KEY = "bahthi_google_return_package";
const GOOGLE_RETURN_SCREENS = new Set(["home", "wizard-1", "earn", "free-6pages", "my-reports", "report-studio", "new-report"]);
const FREE_ORDER_MODE = "free_6pages";
const FREE_ORDER_TITLE = "سوي 6 صفحات من بحثك مجاناً";
const FREE_COVER_FIELDS = [
  ["university", "الجامعة", true],
  ["college", "الكلية"],
  ["department", "القسم العلمي"],
  ["supervisor_name", "اسم المشرف"],
  ["stage", "المرحلة"],
  ["academic_year", "العام الدراسي"],
  ["graduation_year", "سنة التخرج"],
];
const WELCOME_BURST_KEY = "bahthi_welcome_burst";
const STUDENT_NOTIFICATION_KINDS = ["order_ready", "payment_confirmed", "receipt_rejected", "commission_earned", "payout_paid"];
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
  "علوم صرفة",
  "قانون / زراعة / أخرى",
];

const SUPERVISOR_TITLES = ["أ.د.", "أ.م.د.", "م.د.", "م.م.", "أستاذ"];

const STATUS_META = {
  new: { label: "طلب جديد", cls: "badge-indigo" },
  in_progress: { label: "دا نجهّزه", cls: "badge-blue" },
  ready_preview: { label: "جاهز للمعاينة", cls: "badge-emerald", icon: "check" },
  awaiting_payment: { label: "الوصل دا ينراجع", cls: "badge-amber" },
  paid_unlocked: { label: "مدفوع • التنزيل مفتوح", cls: "badge-emerald", icon: "check" },
  revision_requested: { label: "دا نعدّله", cls: "badge-red" },
  completed: { label: "مكتمل ومستلم", cls: "badge-emerald", icon: "check" },
};

const PAYOUT_METHODS = [
  { id: "zaincash", label: "زين كاش" },
  { id: "kicard", label: "كي كارد" },
  { id: "mastercard", label: "ماستر كارد" },
  { id: "asia", label: "آسيا" },
];

const FAQS = [
  {
    q: "أدفع شي قبل لا أشوف بحثي؟",
    a: "لا، تكدر تشوف بحثك كلّه بمعاينة محمية داخل «بحوثي». من تدفع وترفع الوصل، تكدر تنزّل الملفات.",
  },
  {
    q: "شوكت أستلم بحثي؟",
    a: "تحدّد موعد التسليم اللي يناسبك عند طلب البحث الكامل، وتتابع حالة الطلب من حسابك أو تتواصل ويّانا عالواتساب.",
  },
  {
    q: "إذا المشرف طلب تعديل، أدفع عليه؟",
    a: "لا، تكدر تطلب تعديل مجاناً قبل الاستلام أو بعده، لحد ما يعتمد المشرف البحث.",
  },
  {
    q: "ما عندي عنوان بعد، أكدر أقدّم؟",
    a: "إي، اختار «تقديم سريع (بدون عنوان)». ندزّ لك 3 عناوين مقترحة ونتابع وياك تجهيز الخطة والمنهج.",
  },
  {
    q: "شلون أعرف سعر البحث؟",
    a: "تشوف سعر كل خيار بحاسبة الأسعار قبل الطلب. وإذا عندك متطلبات خاصة من المشرف، نتفق وياك على السعر قبل البدء.",
  },
  {
    q: "تستخدمون الذكاء الاصطناعي بكتابة البحث؟",
    a: "لا. فريق أكاديمي مختص بمجالك يكتب البحث ويعتمد على مراجع علمية موثّقة.",
  },
  {
    q: "شلون أحصل على الـ20% من الدعوات؟",
    a: "من تدخل لحسابك، تلكى الكود والرابط بقسم «اربح ويّانا». من يدفع زميلك على طلب قدّمه برابطك، تنضاف عمولتك بالدينار العراقي.",
  },
];

function getStartingPriceIQD() {
  const prices = (state.packages || [])
    .map((pkg) => Number(pkg.price_iqd))
    .filter((n) => Number.isFinite(n) && n > 0);
  return prices.length ? Math.min(...prices) : 60000;
}

function getScreenGuide(key) {
  const startPrice = fmtIQD(getStartingPriceIQD());
  const guides = {
    landing: {
      title: "شلون تستخدم منصة بحثي؟",
      badge: "شرح ببيانات تجريبية",
      doneLabel: "تمام، كمّل",
      steps: [
        `اختار البحث بالسعر المناسب إلك أو احسب الخصم. الأسعار تبدي من ${startPrice} وما تدفع شي بالبداية.`,
        "حدّد شوكت تريد تستلم بحثك بأي وقت، وفريقنا الأكاديمي يشتغل عليه وتتابع ويّانا عالواتساب.",
        "من يجهز البحث، شوفه كلّه داخل «بحوثي». بعدها ادفع بالباركود وارفع الوصل حتى تنزّل Word وPDF.",
      ],
    },
    auth: {
      title: "شلون تدخل أو تسوّي حساب؟",
      steps: [
        "اكتب اسمك الثلاثي وجامعتك مرة وحدة، ونضيفها لغلاف بحثك بكل طلب.",
        "إذا دخلت من رابط زميلك، نحفظ كود دعوته تلقائياً.",
        "تابع طلباتك وملفاتك من «بحوثي».",
      ],
    },
    home: {
      title: "شنو يطلع لك بالرئيسية؟",
      steps: [
        "من «اطلب إعداد بحث كامل» قدّم بعنوانك أو خلّي الباحث يقترح لك عناوين.",
        "من «بحوثي» تابع طلباتك وافتح المعاينة ونزّل الملفات من تجهز.",
        "من «اربح ويّانا» تشوف كود دعوتك ورصيدك.",
      ],
    },
    "wizard-1": {
      title: "شلون تعبي بيانات الغلاف؟",
      steps: [
        "اختار تخصصك واكتب جامعتك وكليتك وقسمك واسم المشرف حتى نجهّز الغلاف.",
        "إذا عندك عنوان جاهز، اختار «عندي عنوان». وإذا بعدك ما مختار، اضغط «ما عندي عنوان».",
      ],
    },
    "wizard-2a": {
      title: "شلون تحدد تفاصيل بحثك؟",
      steps: [
        "اكتب عنوان بحثك واختار اللغة وترتيب المباحث المناسب لقسمك.",
        "اختار البحث بالسعر المناسب إلك قبل إرسال الطلب.",
      ],
    },
    "wizard-2b": {
      title: "شلون تقدّم إذا ما عندك عنوان؟",
      steps: [
        "إذا عندك فكرة، اكتبها. اكتب رقم واتساب حتى نكدر نتواصل وياك.",
        "من يوصل الطلب للباحث، يتواصل وياك ويقترح عليك 3 عناوين.",
      ],
    },
    "wizard-3": {
      title: "شنو تكدر تضيف للطلب؟",
      steps: [
        "اكتب رقم واتساب للمتابعة. باقي التفاصيل والمرفقات تكدر تخليها فارغة.",
        "إذا عندك دليل قسم أو خطة من المشرف، ارفعها PDF أو Word حتى توصل للباحث ويّا الطلب.",
      ],
    },
    "wizard-4": {
      title: "راجع طلبك قبل لا تدزّه",
      steps: [
        "راجع بيانات الغلاف وتفاصيل البحث والسعر قبل الإرسال.",
        "من تدزّ الطلب يطلع لك رقمه حتى تتابعه من «بحوثي».",
      ],
    },
    preview: {
      title: "شلون تشوف بحثك قبل الدفع؟",
      steps: [
        "من يجهز البحث، تكدر تراجعه بالمعاينة المحمية. يطلع رقم طلبك على الصفحات.",
        "تكدر تنزّل Word وPDF من يراجع الباحث الوصل ويأكد الدفع.",
      ],
    },
    payment: {
      title: "شلون تدفع وترفع الوصل؟",
      steps: [
        "امسح باركود الدفع وحوّل المبلغ اللي يطلع لك.",
        "ارفع صورة واضحة للوصل ودزّها. من يتأكد الدفع، ينفتح تنزيل Word وPDF.",
      ],
    },
    "order-unlocked": {
      title: "شلون تنزّل البحث أو تطلب تعديل؟",
      steps: [
        "نزّل Word إذا تحتاج نسخة تكدر تعدّل عليها، أو PDF إذا تريد تطبعها.",
        "إذا المشرف طلب تعديل، اضغط «اطلب تعديل مجاني» ودزّ ملاحظاته للباحث.",
      ],
    },
    "free-6pages": {
      title: "شلون تطلب 6 صفحات مجاناً؟",
      steps: [
        "اكتب اسمك وجامعتك وعنوان بحثك ورقم واتساب للمتابعة.",
        "الباحث يجهّز لك الغلاف والآية والإهداء والشكر والمقدمة والفهرس ويسلّمها Word وPDF مجاناً.",
      ],
    },
    earn: {
      title: "شلون تربح ويّانا وتفيد زملاءك؟",
      steps: [
        "شارك رابطك أو كود دعوتك ويّا زميلك أو بكروب مرحلتك عالواتساب والتليجرام.",
        "من يدفع زميلك طلبه، تنضاف إلك عمولة 20%. تكدر تسحبها من يوصل رصيدك للحد المطلوب.",
      ],
    },
    "report-studio": {
      title: "شلون تسوّي تقريرك بغلاف جامعي؟",
      steps: [
        "الصق التقرير اللي جبته من Gemini أو ChatGPT، أو افتحهم مباشرة من الأزرار الجاهزة.",
        "عبّي بيانات الغلاف (جامعتك، قسمك، العنوان، اسمك، والمشرف) وتكدر تبدّل الشعار براحتك.",
        "اضغط «حفظ PDF» أو «نزّل Word» ويصير تقريرك جاهز للطباعة والتعديل.",
      ],
    },
    "my-reports": {
      title: "شنو تلكى بقسم تقاريري؟",
      steps: [
        "اضغط «سوّي تقرير جديد» حتى تضيف غلاف جامعي لتقريرك.",
        "من تحفظ PDF أو تنزّل Word، تلكى تقريرك هنانا وتكدر تعدّل عليه.",
      ],
    },
  };
  return guides[key] || guides.home;
}

// ============================================================================
// 3. APP STATE
// ============================================================================
const state = {
  screen: "landing",
  user: null,
  profile: null,
  packages: [
    { id: "pkg_20", pages: 20, price_iqd: 60000, label_ar: "بحث كامل", is_popular: true },
    { id: "pkg_30", pages: 30, price_iqd: 70000, label_ar: "بحث كامل", is_popular: false },
  ],
  services: [
    {
      id: "free_6pages",
      title_ar: "سوي 6 صفحات من بحثك مجاناً",
      subtitle_ar: "جرّب شغلنا قبل لا تدفع. الباحث يجهّز لك الغلاف الجامعي، الآية القرآنية، الإهداء، الشكر والعرفان، المقدمة حسب عنوانك وفهرس مقترح.",
      badge_ar: "مجاناً · مرة واحدة لكل حساب",
      cta_label_ar: "سوي 6 صفحات مجاناً",
      price_label_ar: "0 د.ع",
      highlights: [
        "الغلاف الجامعي المنسّق حسب قسمك",
        "الآية القرآنية والإهداء والشكر والعرفان",
        "مقدمة أكاديمية وفهرس مقترح لعنوانك",
        "تسليم مباشر بصيغتي Word وPDF مجاناً",
      ],
      target_screen: "free-6pages",
      is_featured: true,
      sort_order: 1,
    },
    {
      id: "full_research",
      title_ar: "إعداد بحث كامل",
      subtitle_ar: "فريق أكاديمي مختص يجهّز بحث تخرّجك من الصفر بمصادر علمية موثّقة. تشوفه كلّه قبل لا تدفع.",
      badge_ar: "الدفع بعد المعاينة · تعديل مجاني",
      cta_label_ar: "اطلب إعداد بحث كامل",
      price_label_ar: "تبدي من 60,000 د.ع",
      highlights: [
        "معاينة كاملة لبحثك قبل دفع أي دينار",
        "بحث أكاديمي متكامل بمباحث مرتّبة ومصادر موثّقة",
        "تسليم Word قابل للتعديل + PDF جاهز للطباعة",
        "تعديلات مجانية مستمرة لحد موافقة المشرف",
      ],
      target_screen: "wizard-1",
      is_featured: true,
      sort_order: 2,
    },
  ],
  paymentSettings: {
    account_name: "حساب منصة بحثي للبحوث العلمية",
    payment_methods_label: "زين كاش • ماستر كارد • كي كارد",
    wallet_number: "0770 123 4567",
    whatsapp_support: DEFAULT_WHATSAPP_SUPPORT,
    qr_image_url: null,
    lock_download_before_payment: true,
    min_payout_iqd: 10000,
    free_research_referrals_target: 5,
    referral_discount_iqd: 5000,
  },
  reportStudioSettings: null,
  orders: [],
  myReports: [],
  notifications: [],
  partner: null,
  freeDraft: null,
  freeSubmitting: false,
  selectedOrderId: null,
  lastSubmittedOrder: null,
  authTab: "signup",
  openFaq: -1,
  busy: false,
  realtimeChannel: null,
  landingCalc: {
    open: false,
    pages: 20,
    mode: "full",
    hasReferral: Boolean(localStorage.getItem("bahth_ref_code")),
  },
  wizard: defaultWizard(),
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
    participant_names: [],
    supervisor_title: "أ.م.د.",
    supervisor_name: "",
    stage: "المرحلة الرابعة",
    graduation_year: "1448 هـ / 2027 م",
    academic_year: "2026 - 2027",
    title: "",
    quick_idea: "",
    research_type: "auto",
    pages_count: 20,
    price_iqd: 60000,
    language: "العربية",
    due_date: d,
    chapters_structure: "4 مباحث",
    methodology: "المنهج العلمي المعتمد",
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

// Capture referral code from a shared link.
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

function getWhatsAppSupportNumber() {
  const digits = String(state.paymentSettings.whatsapp_support || "").replace(/[^0-9]/g, "");
  const phone = /^07\d{9}$/.test(digits) ? `964${digits.slice(1)}` : digits.replace(/^00/, "");
  return !phone || phone === LEGACY_WHATSAPP_SUPPORT ? DEFAULT_WHATSAPP_SUPPORT : phone;
}

function getWhatsAppUrl(text) {
  return `https://wa.me/${getWhatsAppSupportNumber()}?text=${encodeURIComponent(text)}`;
}

function updateWhatsAppContact() {
  const contact = document.getElementById("whatsapp-contact");
  contact?.setAttribute("href", getWhatsAppUrl("هلا بفريق بحثي، عندي سؤال عن المنصة"));
}

function getReferralCode() {
  return state.profile?.referral_code || "";
}

function getReferralDiscountIQD() {
  const raw = Number(state.paymentSettings?.referral_discount_iqd ?? 5000);
  return Number.isFinite(raw) && raw > 0 ? Math.round(raw) : 0;
}

function getActiveOrderReferralCode() {
  const myCode = (state.profile?.referral_code || "").trim().toUpperCase();
  const candidates = [
    state.wizard?.applied_referral_code,
    state.profile?.referred_by_code,
    localStorage.getItem("bahth_ref_code"),
  ];
  for (const raw of candidates) {
    const clean = (raw || "").trim();
    if (!clean) continue;
    if (myCode && clean.toUpperCase() === myCode) continue;
    return clean;
  }
  return "";
}

function getOrderPricingSummary(basePrice, hasReferral) {
  const base = Number(basePrice) || getStartingPriceIQD();
  const maxDiscount = hasReferral ? getReferralDiscountIQD() : 0;
  const discount = Math.min(maxDiscount, Math.max(base - 15000, 0));
  return { base, discount, final: base - discount };
}

function getReferralLink(code) {
  const base = window.location.origin + window.location.pathname;
  return `${base}?ref=${encodeURIComponent(code)}`;
}

function getSelectedOrder() {
  return state.orders.find((o) => o.id === state.selectedOrderId) || state.orders[0] || null;
}

function getOrderPreviewPath(order) {
  return order?.preview_pdf_path || order?.word_preview_pdf_path || "";
}

function isFreeOrder(order) {
  return order?.submission_mode === FREE_ORDER_MODE;
}

function findFreeOrder() {
  return state.orders.find(isFreeOrder);
}

function canDownloadOrder(order) {
  return Boolean(order?.download_unlocked && (isFreeOrder(order) || order.payment_status === "confirmed"));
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
  const [{ data: pkgs }, { data: ps }, { data: svcs }, { data: rss }] = await Promise.all([
    supabase.from("pricing_packages").select("*").order("sort_order", { ascending: true }),
    supabase.from("payment_settings").select("*").eq("id", 1).maybeSingle(),
    supabase.from("service_offerings").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
    supabase.from("report_studio_settings").select("*").eq("id", 1).maybeSingle(),
  ]);
  if (pkgs && pkgs.length) {
    state.packages = pkgs;
    const matchedWiz = pkgs.find((item) => Number(item.pages) === Number(state.wizard.pages_count));
    if (matchedWiz) {
      state.wizard.price_iqd = Number(matchedWiz.price_iqd);
    } else {
      const defPkg = pkgs.find((item) => item.is_popular) || pkgs[0];
      if (defPkg) {
        state.wizard.pages_count = Number(defPkg.pages);
        state.wizard.price_iqd = Number(defPkg.price_iqd);
      }
    }
    if (state.landingCalc.pages !== "custom" && !pkgs.some((item) => Number(item.pages) === Number(state.landingCalc.pages))) {
      const defPkg = pkgs.find((item) => item.is_popular) || pkgs[0];
      if (defPkg) state.landingCalc.pages = Number(defPkg.pages);
    }
  }
  if (ps) {
    state.paymentSettings = { ...state.paymentSettings, ...ps };
    updateWhatsAppContact();
  }
  if (svcs && svcs.length) state.services = svcs;
  if (rss) state.reportStudioSettings = rss;
  setReportStudioContext({
    supabase,
    user: state.user,
    profile: state.profile,
    settings: state.reportStudioSettings,
  });
}

async function loadUserData() {
  const user = state.user;
  if (!user) return;
  const uid = user.id;
  const [{ data: prof }, { data: orders }, { data: notifs }, { data: partner }, { data: reports }] =
    await Promise.all([
      supabase.from("profiles").select("*").eq("id", uid).maybeSingle(),
      supabase.from("research_orders").select("*").eq("student_id", uid).order("created_at", { ascending: false }),
      supabase.from("notifications").select("*").eq("user_id", uid).in("kind", STUDENT_NOTIFICATION_KINDS).order("created_at", { ascending: false }).limit(25),
      supabase.rpc("get_partner_summary"),
      supabase.from("student_reports").select("*").eq("student_id", uid).order("created_at", { ascending: false }).limit(50),
    ]);

  if (state.user !== user) return;

  if (prof) {
    state.profile = prof;
    if (!state.wizard.student_names) state.wizard.student_names = prof.full_name || "";
    if (!state.wizard.university) state.wizard.university = prof.university || "";
    if (!state.wizard.whatsapp_phone) state.wizard.whatsapp_phone = prof.phone || "";
  }
  state.orders = orders || [];
  state.myReports = reports || [];
  state.notifications = (notifs || []).filter((notice) => notice.user_id === uid && STUDENT_NOTIFICATION_KINDS.includes(notice.kind));
  if (partner) state.partner = partner;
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
        if (state.user?.id !== uid) return;
        const row = payload.new;
        if (row?.status === "ready_preview" && payload.old?.status !== "ready_preview") {
          feedback.softNotice(`بحثك ${row.order_code} جاهز تشوفه من «بحوثي».`);
        } else if (row?.download_unlocked && !payload.old?.download_unlocked) {
          feedback.softNotice(isFreeOrder(row) ? `صفحاتك المجانية جاهزة للتنزيل — ${row.order_code}` : `تم تأكيد الدفع وفتح تنزيل Word و PDF لطلبك ${row.order_code}!`);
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
        const notice = payload.new;
        if (state.user?.id !== uid || notice?.user_id !== uid || !STUDENT_NOTIFICATION_KINDS.includes(notice.kind)) return;
        await loadUserData();
        if (state.user?.id !== uid) return;
        if (notice.title && state.notifications.some((item) => item.id === notice.id)) feedback.softNotice(notice.title);
        render();
      }
    )
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "referral_commissions", filter: `referrer_id=eq.${uid}` },
      async () => {
        await loadUserData();
        if (state.user?.id !== uid) return;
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
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "service_offerings" },
      async () => {
        await loadPublicConfig();
        render();
      }
    )
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "report_studio_settings" },
      async () => {
        await loadPublicConfig();
        render();
      }
    )
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "student_reports", filter: `student_id=eq.${uid}` },
      async () => {
        await loadUserData();
        if (state.user?.id !== uid) return;
        render();
      }
    )
    .subscribe();
}

// ============================================================================
// 6. NAVIGATION & MODALS
// ============================================================================
function resolveReportEntry(screen) {
  if (screen !== "new-report" && screen !== "resume-report") return screen;
  openReportDraft({ fresh: screen === "new-report" });
  return "report-studio";
}

function navigate(screen, opts = {}) {
  const protectedScreens = [
    "home",
    "wizard-1",
    "wizard-2a",
    "wizard-2b",
    "wizard-3",
    "wizard-4",
    "free-6pages",
    "thank-you",
    "my-orders",
    "my-reports",
    "report-studio",
    "new-report",
    "resume-report",
    "preview",
    "payment",
    "order-unlocked",
    "earn",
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
  if (screen === "payment" && isFreeOrder(getSelectedOrder())) screen = "preview";
  state.screen = resolveReportEntry(screen);
  render();
  if (window.bahthiMotion) window.bahthiMotion.scrollTo(window);
  else window.scrollTo(0, 0);
}

const RESEARCH_SAMPLE_TITLE = "دور الرفاهية التنظيمية في تعزيز الرضا الوظيفي";
const RESEARCH_SAMPLE_PAGES = 22;
const RESEARCH_SAMPLE_DIR = "./assets/research-sample";
let inlineReportPage = 0;
let inlineResearchPage = 0;
let inlineReportResize;

function renderSamplePager(documentLabel = "التقرير") {
  return `<div class="report-sample-pager" role="group" aria-label="التنقّل بين صفحات ${documentLabel}">
    <button type="button" data-sample-step="-1" aria-label="الصفحة السابقة" disabled>${icon("chevron-next")}</button>
    <output data-sample-count aria-live="polite"></output>
    <button type="button" data-sample-step="1" aria-label="الصفحة التالية">${icon("chevron-next")}</button>
  </div>`;
}

function bindSamplePager(root, count, goTo) {
  const previous = root.querySelector('[data-sample-step="-1"]');
  const next = root.querySelector('[data-sample-step="1"]');
  const label = root.querySelector("[data-sample-count]");
  let index = 0;
  const move = (step) => {
    const requested = index + step;
    if (requested >= 0 && requested < count) goTo(requested);
  };
  previous.onclick = () => move(-1);
  next.onclick = () => move(1);
  root.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey ||
        !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    if (!root.querySelector("[data-sample-zoom][aria-pressed=true]") || event.target.closest(".report-sample-pager")) {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? 1 : -1);
    }
  });
  return (current) => {
    index = current;
    const text = `صفحة ${current + 1} من ${count}`;
    if (label.textContent !== text) label.textContent = text;
    previous.disabled = current === 0;
    next.disabled = current === count - 1;
  };
}

function mountLandingReportSample(root) {
  const pages = root.querySelector(".report-inline-pages");
  const sheets = [...pages.children];
  const show = (index) => {
    if (index !== inlineReportPage) sheets[inlineReportPage].hidden = true;
    sheets[index].hidden = false;
    inlineReportPage = index;
    update(index);
  };
  const update = bindSamplePager(root, sheets.length, show);
  sheets.forEach((sheet, i) => { sheet.hidden = i !== inlineReportPage; });
  pages.dataset.ready = "";
  show(inlineReportPage);
  inlineReportResize = new ResizeObserver(() => {
    pages.style.setProperty("--sample-zoom", String((pages.clientWidth - 1) / 794));
  });
  inlineReportResize.observe(pages);
  const trigger = root.querySelector("[data-report-sample]");
  trigger.onclick = () => openLandingSample(trigger, inlineReportPage);
}

function researchSamplePage(index) {
  return `${RESEARCH_SAMPLE_DIR}/page-${index + 1}.webp`;
}

function mountLandingResearchSample(root) {
  const cover = root.querySelector("[data-research-page]");
  const show = (index) => {
    inlineResearchPage = index;
    cover.src = researchSamplePage(index);
    cover.alt = index === 0 ? `غلاف البحث: ${RESEARCH_SAMPLE_TITLE}` : `صفحة ${index + 1} من نموذج البحث`;
    update(index);
  };
  const update = bindSamplePager(cover.closest(".research-inline-viewer"), RESEARCH_SAMPLE_PAGES, show);
  update(inlineResearchPage);
  root.querySelectorAll("[data-research-sample]").forEach((trigger) => {
    trigger.onclick = () => openLandingSample(trigger, inlineResearchPage, true);
  });
}

function openLandingSample(trigger, initialPage, research = false) {
  const title = research ? "نموذج بحث تخرّج" : "نموذج تقرير جامعي";
  const documentLabel = research ? "البحث" : "التقرير";
  const dialog = document.createElement("dialog");
  dialog.className = "landing-report-sample";
  dialog.setAttribute("aria-labelledby", "landing-report-sample-title");
  dialog.innerHTML = `
    <header class="report-sample-header">
      <h2 class="h2" id="landing-report-sample-title">${title}</h2>
      <div class="row">
        <button class="btn btn-outline" type="button" data-sample-zoom aria-pressed="false">تكبير</button>
        <button class="btn btn-outline" type="button" data-sample-close autofocus>إغلاق</button>
      </div>
    </header>
    <div class="report-sample-reader" role="region" aria-label="صفحات ${documentLabel}" tabindex="0">
      <div class="report-sample-pages">${research
        ? Array.from({ length: RESEARCH_SAMPLE_PAGES }, (_, index) => `
          <div class="a4-sheet-slot">
            <img class="research-sample-sheet" src="${researchSamplePage(index)}"
              width="1132" height="1600" alt="" loading="lazy" decoding="async" />
          </div>`).join("")
        : renderReportSample()}</div>
    </div>
    <footer class="report-sample-footer">
      ${renderSamplePager(documentLabel)}
      ${research
        ? `<a class="btn btn-blue" href="${RESEARCH_SAMPLE_DIR}/research-sample.pdf" target="_blank" rel="noopener">افتح ملف PDF</a>`
        : '<button class="btn btn-blue" type="button" data-sample-start>سوّي تقرير جديد</button>'}
    </footer>`;
  document.body.append(dialog);
  const reader = dialog.querySelector(".report-sample-reader");
  const pages = dialog.querySelector(".report-sample-pages");
  const sheets = [...pages.children];
  sheets.forEach((sheet, i) => {
    sheet.dataset.pageNumber = i + 1;
    sheet.setAttribute("role", "group");
    sheet.setAttribute("aria-label", `الصفحة ${i + 1}`);
  });
  const zoomButton = dialog.querySelector("[data-sample-zoom]");
  let activePage = initialPage;
  const goTo = (index) => {
    const start = sheets[index].getBoundingClientRect().top - reader.getBoundingClientRect().top;
    reader.scrollTop += start - 14;
    activePage = index;
    update(index);
  };
  const update = bindSamplePager(dialog, sheets.length, goTo);
  const followScroll = () => {
    const bounds = reader.getBoundingClientRect();
    const atEnd = reader.scrollTop + reader.clientHeight >= reader.scrollHeight - 2;
    const readingLine = bounds.top + Math.min(100, bounds.height / 3);
    activePage = atEnd
      ? sheets.length - 1
      : Math.max(0, sheets.findLastIndex((sheet) => sheet.getBoundingClientRect().top <= readingLine));
    update(activePage);
  };
  const fitPages = () => {
    const fit = Math.min(0.88, (reader.clientWidth - 28) / 794);
    const isZoomed = zoomButton.getAttribute("aria-pressed") === "true";
    pages.style.setProperty("--sample-zoom", String(isZoomed ? 1 : fit));
    goTo(activePage);
  };
  const resize = new ResizeObserver(fitPages);
  dialog.addEventListener("close", () => {
    resize.disconnect();
    dialog.remove();
    if (state.screen === "landing") {
      const selector = research ? "[data-research-sample]" : "[data-report-sample]";
      (trigger.isConnected ? trigger : document.querySelector(selector))?.focus({ preventScroll: true });
    }
  }, { once: true });
  zoomButton.onclick = () => {
    const isZoomed = zoomButton.getAttribute("aria-pressed") !== "true";
    zoomButton.setAttribute("aria-pressed", String(isZoomed));
    zoomButton.textContent = isZoomed ? "تصغير" : "تكبير";
    fitPages();
  };
  dialog.querySelector("[data-sample-close]").onclick = () => dialog.close();
  const start = dialog.querySelector("[data-sample-start]");
  if (start) start.onclick = () => {
    dialog.close();
    navigate("new-report");
  };
  dialog.showModal();
  fitPages();
  reader.addEventListener("scroll", followScroll, { passive: true });
  resize.observe(reader);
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

function clearStudentSession() {
  state.user = null;
  state.profile = null;
  state.orders = [];
  state.myReports = [];
  state.notifications = [];
  state.partner = null;
  state.freeDraft = null;
  state.freeSubmitting = false;
  state.pendingScreen = null;
  state.selectedOrderId = null;
  state.lastSubmittedOrder = null;
  state.wizard = defaultWizard();
  if (state.realtimeChannel) supabase.removeChannel(state.realtimeChannel);
  state.realtimeChannel = null;
  feedback.clearNotice();
  document.getElementById("modal-sheet").replaceChildren();
  window.bahthiMotion?.clearOverlay();
  document.getElementById("modal-backdrop").classList.add("hidden");
}

function getServiceLessons() {
  const hasFreeOrder = Boolean(findFreeOrder());
  return [
    {
      title: hasFreeOrder ? "تابع طلب صفحاتك المجانية" : "تقدر تبدي بـ6 صفحات مجاناً",
      text: hasFreeOrder ? "تابع حالة طلبك ونزّل الصفحات من تجهز." : "دزّ عنوانك وبياناتك حتى يجهّز الباحث صفحاتك بصيغتي Word وPDF. مرة واحدة لكل حساب.",
      action: hasFreeOrder ? "تابع طلبك" : "اطلب 6 صفحات",
      screen: "free-6pages",
    },
    {
      title: "تحتاج بحث كامل؟",
      text: "قدّم بعنوانك، أو اختار التقديم السريع حتى نقترح لك عناوين. تشوف بحثك قبل الدفع.",
      action: "ابدأ طلب بحث",
      screen: "wizard-1",
    },
    {
      title: "تابع طلباتك من بحوثي",
      text: "من تفاصيل الطلب تتابع حالته، وتفتح المعاينة، وتطلب تعديل.",
      action: "افتح بحوثي",
      screen: "my-orders",
    },
    {
      title: "عندك رابط دعوة خاص بيك",
      text: "شاركه ويّا زملائك. من يدفع زميل على طلب قدّمه برابطك، تنضاف لك عمولة 20%.",
      action: "شوف رابط دعوتك",
      screen: "earn",
    },
  ];
}

function saveNextServiceTip(accountId, index, total) {
  const history = { index: (index + 1) % total, nextAt: Date.now() + SERVICE_TIP_INTERVAL };
  serviceTipHistory.set(accountId, history);
  try { localStorage.setItem(SERVICE_TIP_KEY + accountId, JSON.stringify(history)); } catch {}
}

function getServiceTip(total) {
  const accountId = state.user?.id;
  if (!accountId) return null;
  if (activeServiceTip?.accountId === accountId) return activeServiceTip;

  let history = serviceTipHistory.get(accountId);
  if (!history) {
    try { history = JSON.parse(localStorage.getItem(SERVICE_TIP_KEY + accountId)); } catch {}
  }
  if (history?.nextAt > Date.now()) return null;
  const index = Number.isInteger(history?.index) && history.index >= 0 && history.index < total ? history.index : 0;
  activeServiceTip = { accountId, index, introduction: !history };
  saveNextServiceTip(accountId, index, total);
  return activeServiceTip;
}

function renderTopbarGuide(key) {
  return `<button type="button" class="guide-pill" data-guide="${esc(key)}">
    ${state.user ? "" : `<img src="${STUDENT_MASCOT_URL}" width="24" height="24" alt="" />`}<span>شرح</span>
  </button>`;
}

function renderServiceTip() {
  const lessons = getServiceLessons();
  const tip = getServiceTip(lessons.length);
  if (!tip) return "";
  const lesson = lessons[tip.index];
  const hasNext = tip.introduction && tip.index < lessons.length - 1;
  return `<section class="service-assistant" id="service-assistant" aria-labelledby="service-tip-title">
    <span class="service-mascot" aria-hidden="true"><img src="${STUDENT_MASCOT_URL}" width="32" height="32" alt="" /></span>
    <div class="service-tip-bubble">
      <div role="status">
        <span class="service-tip-label">${tip.introduction ? "دليل بحثي" : "تذكير من بحثي"}</span>
        <h2 class="h3" id="service-tip-title" tabindex="-1">${lesson.title}</h2>
        <p class="sub">${lesson.text}</p>
      </div>
      <div class="service-tip-actions">
        <button type="button" class="pill-btn pill-btn-blue" data-go="${lesson.screen}">${lesson.action}</button>
        ${hasNext ? '<button type="button" class="pill-btn" data-next-service-tip>التالي</button>' : ""}
        <button type="button" class="pill-btn service-tip-dismiss" data-dismiss-service-tip>أغلق</button>
      </div>
    </div>
  </section>`;
}

function advanceServiceTip() {
  const tip = activeServiceTip;
  const total = getServiceLessons().length;
  if (!tip?.introduction || tip.index >= total - 1) return;
  tip.index += 1;
  saveNextServiceTip(tip.accountId, tip.index, total);
  render();
  document.getElementById("service-tip-title")?.focus({ preventScroll: true });
}

function openInteractiveGuide(key, trigger) {
  const g = getScreenGuide(key);
  openModal(`
    <div class="row-between" style="margin-bottom:12px;">
      <div class="row">
        <img class="guide-mascot" src="${STUDENT_MASCOT_URL}" width="36" height="36" alt="" />
        <div>
          <div class="badge badge-indigo">${esc(g.badge || "شرح سريع")}</div>
          <h3 class="h3" style="margin-top:3px;">${esc(g.title)}</h3>
        </div>
      </div>
      <button class="pill-btn" id="close-guide-btn">أغلق</button>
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
    <button class="btn btn-indigo" id="close-guide-ok">${esc(g.doneLabel || "تمام، كمّل")} ${icon("check")}</button>
  `, trigger);
  document.getElementById("close-guide-btn").onclick = closeModal;
  document.getElementById("close-guide-ok").onclick = closeModal;
}

function openNotificationsModal(trigger) {
  const user = state.user;
  const unread = state.notifications.filter((n) => !n.is_read).map((n) => n.id);
  if (unread.length && user) {
    supabase.from("notifications").update({ is_read: true }).eq("user_id", user.id).in("id", unread).then(({ error }) => {
      if (error || state.user !== user) return;
      state.notifications.forEach((n) => { if (unread.includes(n.id)) n.is_read = true; });
      updateBottomNav();
    });
  }
  openModal(`
    <div class="row-between" style="margin-bottom:12px;">
      <h3 class="h3">إشعاراتك</h3>
      <button class="pill-btn" id="close-notifs">أغلق</button>
    </div>
    ${
      state.notifications.length === 0
        ? `<div class="card" style="text-align:center;color:var(--ink-2);background:var(--surface-soft);">ما عندك إشعارات بعد.</div>`
        : `<div class="stack-8">${state.notifications
            .map(
              (n) => `
          <div class="card" style="margin-bottom:0;background:${n.is_read ? "var(--surface-soft)" : "var(--blue-tint)"};${n.is_read ? "" : "border-color:rgba(0,113,227,0.35);"}">
            <div style="font-weight:700;font-size:13px;color:var(--ink);">${esc(n.title)}</div>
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
      <button class="pill-btn" id="close-acc">أغلق</button>
    </div>
    <div class="card" style="background:var(--surface-soft);">
      <div style="font-weight:800;font-size:15px;">${esc(p?.full_name || "طالب")}</div>
      <div class="sub mono">${esc(p?.email || "")}</div>
      <div class="sub">${esc(p?.university || "بعدك ما محدد الجامعة")} • ${esc(p?.phone || "")}</div>
      <div class="row" style="margin-top:10px;flex-wrap:wrap;">
        <span class="badge badge-indigo">كود دعوتك: <bdi class="mono" dir="ltr">${esc(p?.referral_code || "")}</bdi></span>
      </div>
    </div>
    <div class="stack-8">
      <button class="btn btn-outline" id="acc-go-landing">ارجع لصفحة بحثي</button>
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
    clearStudentSession();
    navigate("landing");
    feedback.success(document.getElementById("land-login-btn"), "طلعت من حسابك");
  };
}

function openFreeRevisionModal(order, trigger) {
  openModal(`
    <div class="row-between" style="margin-bottom:10px;">
      <div>
        <span class="badge badge-emerald">تعديل مجاني</span>
        <h3 class="h3" style="margin-top:4px;">طلب تعديل على ${esc(order.order_code)}</h3>
      </div>
      <button class="pill-btn" id="close-rev">أغلق</button>
    </div>
    <p class="sub" style="margin-bottom:12px;">دزّ ملاحظات المشرف للباحث حتى يعدّل Word وPDF مجاناً.</p>
    <div class="field">
      <label for="rev-title">عنوان التعديل *</label>
      <input id="rev-title" class="input" placeholder="مثال: تعديل ملاحظات المشرف في المبحث الثاني" />
    </div>
    <div class="field">
      <label for="rev-details">شنو التعديل المطلوب؟ *</label>
      <textarea id="rev-details" class="textarea" placeholder="اكتب الصفحات اللي تحتاج تعديل وملاحظات المشرف عليها"></textarea>
    </div>
    <button class="btn btn-blue" id="rev-submit">دزّ طلب التعديل ${icon("edit")}</button>
  `, trigger);
  document.getElementById("close-rev").onclick = closeModal;
  document.getElementById("rev-submit").onclick = async () => {
    const title = document.getElementById("rev-title").value.trim();
    const details = document.getElementById("rev-details").value.trim();
    if (!title) return feedback.fields([[document.getElementById("rev-title"), "اكتب عنوان التعديل"]]);
    const btn = document.getElementById("rev-submit");
    btn.disabled = true;
    btn.textContent = "دا ندزّ الطلب…";
    const { error } = await supabase.from("followups_and_revisions").insert({
      order_id: order.id,
      student_id: state.user.id,
      category: "free_revision",
      title,
      details,
    });
    if (error) {
      feedback.error(btn, "ما كدرنا ندزّ طلب التعديل. جرّب مرة ثانية.", () => btn.click());
      btn.disabled = false;
      btn.innerHTML = `دزّ طلب التعديل ${icon("edit")}`;
      return;
    }
    closeModal();
    await loadUserData();
    render();
    feedback.success(document.querySelector("#preview-free-rev, #unlocked-rev-btn"), "وصل طلب التعديل للباحث.");
  };
}

// ============================================================================
// 7. PROTECTED PREVIEW SECURITY GUARDS (Screen 09)
// ============================================================================
function updatePreviewSecurity() {
  const isProtected = Boolean(document.querySelector(".protected-doc-wrap"));
  document.body.classList.toggle("preview-protected", isProtected);
  if (!isProtected) {
    document.getElementById("privacy-shield").classList.add("hidden");
  }
}

window.addEventListener("blur", () => {
  if (document.body.classList.contains("preview-protected")) {
    const shield = document.getElementById("privacy-shield");
    shield.classList.remove("hidden");
    window.bahthiMotion?.animatePrivacyShield(shield);
  }
});
window.addEventListener("focus", () => {
  document.getElementById("privacy-shield").classList.add("hidden");
});
document.addEventListener("contextmenu", (e) => {
  if (document.body.classList.contains("preview-protected")) e.preventDefault();
});
document.addEventListener("keydown", (e) => {
  if (!document.body.classList.contains("preview-protected")) return;
  if ((e.ctrlKey || e.metaKey) && ["p", "s", "c", "u"].includes(e.key.toLowerCase())) {
    e.preventDefault();
    feedback.warning(document.querySelector(".protected-doc-wrap"), "النسخ والطباعة مسدودة بالمعاينة قبل الدفع.");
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
  const showNav = Boolean(state.user) && ["home", "my-orders", "my-reports", "order-unlocked", "earn"].includes(state.screen);
  nav.classList.toggle("hidden", !showNav);
  const reportsBtn = document.getElementById("bnav-reports-btn");
  if (reportsBtn) reportsBtn.classList.toggle("hidden", !getReportServiceOffering());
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
  const repBadge = document.getElementById("bnav-reports-badge");
  if (repBadge) {
    if (state.myReports.length > 0) {
      repBadge.textContent = String(state.myReports.length);
      repBadge.classList.remove("hidden");
    } else {
      repBadge.classList.add("hidden");
    }
  }
  window.bahthiMotion?.animateBottomNav(nav, showNav, state.screen);
}

function renderTopbar({ title, titleIcon, backScreen, backLabel, guideKey, dark = false, showHomeActions = false, extraClass = "" }) {
  const unreadCount = state.notifications.filter((n) => !n.is_read).length;
  if (showHomeActions) {
    return `
      <header class="topbar ${esc(extraClass)}">
        <button type="button" class="brand-wrap" data-go="home" aria-label="الرئيسية — منصة بحثي">
          <img src="./assets/logo-mobile.png" width="28" height="28" alt="" />
          <span class="brand-title">منصة بحثي</span>
        </button>
        <div class="topbar-actions">
          ${renderThemeToggleBtn(false)}
          <button type="button" class="notif-btn" id="open-notifs-btn" title="الإشعارات" aria-label="الإشعارات">
            ${icon("bell")}${unreadCount ? `<span class="notif-dot">${unreadCount}</span>` : ""}
          </button>
          <button type="button" class="pill-btn" id="open-account-btn">حسابي</button>
          ${renderTopbarGuide(guideKey || "home")}
        </div>
      </header>`;
  }
  return `
    <header class="topbar ${dark ? "topbar-dark" : ""} ${esc(extraClass)}">
      <button type="button" class="back-btn" data-go="${esc(backScreen || "home")}">${esc(backLabel || "الرئيسية")} ${icon("chevron-back")}</button>
      <div class="topbar-center" style="${dark ? "color:#fff;" : ""}">${esc(title || "")}${titleIcon ? ` ${icon(titleIcon)}` : ""}</div>
      <div class="topbar-actions">
        ${renderThemeToggleBtn(dark)}
        ${renderTopbarGuide(guideKey || state.screen)}
      </div>
    </header>`;
}

// SCREEN 00: STUDENT LANDING PAGE
function getReportServiceOffering() {
  const enabled = state.reportStudioSettings?.is_enabled !== false;
  if (!enabled) return null;
  const row = state.services.find((s) => s.id === "report_studio");
  if (row && row.is_active === false) return null;
  return row || {
    id: "report_studio",
    title_ar: "سوّي تقريرك بغلاف جامعي جاهز",
    subtitle_ar: "الصق التقرير اللي جبته من Gemini أو ChatGPT، اكتب اسمك وجامعتك والمشرف، ونزّله مرتّب وجاهز للطباعة بصيغة PDF أو Word.",
    badge_ar: "غلاف وترتيب فوري · مجاناً",
    cta_label_ar: "يلا سوّي تقريرك",
    target_screen: "report-studio",
  };
}
function renderLandingPriceCalcInner() {
  const packages = state.packages || [];
  const calc = state.landingCalc;
  const isCustom = calc.pages === "custom";
  const selectedPkg = isCustom
    ? null
    : (packages.find((p) => Number(p.pages) === Number(calc.pages)) || packages.find((p) => p.is_popular) || packages[0]);
  const refDiscount = getReferralDiscountIQD();
  const pricing = selectedPkg ? getOrderPricingSummary(selectedPkg.price_iqd, calc.hasReferral) : null;
  const customWaMsg = "هلا بفريق بحثي، أريد معرفة سعر إعداد بحث تخرّج بمتطلبات خاصة من المشرف.";

  return `
    <div class="price-calc-controls">
      <div class="price-calc-group">
        <span class="price-calc-label">1. اختار البحث</span>
        <div class="price-calc-chips" role="group" aria-label="اختار البحث">
          ${packages.map((pkg) => {
            const active = !isCustom && Number(selectedPkg?.pages) === Number(pkg.pages);
            return `<button type="button" class="choice-chip price-calc-chip${active ? " active" : ""}" data-calc-pages="${pkg.pages}" aria-pressed="${active}">
              <span class="tabular-num">${esc(pkg.label_ar || "بحث كامل")} · ${fmtIQD(pkg.price_iqd)}</span>
            </button>`;
          }).join("")}
          <button type="button" class="choice-chip price-calc-chip${isCustom ? " active" : ""}" data-calc-pages="custom" aria-pressed="${isCustom}">
            <span>طلب خاص</span>
          </button>
        </div>
      </div>

      ${!isCustom ? `
      <div class="price-calc-group">
        <span class="price-calc-label">2. هل عندك عنوان جاهز؟</span>
        <div class="price-calc-chips" role="group" aria-label="حالة عنوان البحث">
          <button type="button" class="choice-chip price-calc-chip${calc.mode === "full" ? " active" : ""}" data-calc-mode="full" aria-pressed="${calc.mode === "full"}">عندي عنوان جاهز</button>
          <button type="button" class="choice-chip price-calc-chip${calc.mode === "quick" ? " active" : ""}" data-calc-mode="quick" aria-pressed="${calc.mode === "quick"}">ما عندي عنوان (نقترح 3 عناوين مجاناً)</button>
        </div>
      </div>

      ${refDiscount > 0 ? `
      <div class="price-calc-group">
        <button type="button" class="toggle-pill price-calc-ref-toggle${calc.hasReferral ? " active" : ""}" data-calc-ref aria-pressed="${calc.hasReferral}">
          ${icon(calc.hasReferral ? "check-circle" : "circle")} عندي كود دعوة من صديق (خصم فوري ${fmtIQD(refDiscount)})
        </button>
      </div>` : ""}
      ` : `
      <div class="price-calc-custom-note">
        <p class="sub">إذا عندك متطلبات خاصة من المشرف، نحدد السعر حسب التفاصيل ونتفق وياك قبل البدء.</p>
      </div>
      `}
    </div>

    <div class="price-calc-summary ${isCustom ? "is-custom" : ""}" aria-live="polite">
      ${isCustom ? `
        <span class="badge badge-indigo">تسعير مخصص حسب بحثك</span>
        <h3 class="price-calc-custom-title">نحدد لك السعر النهائي قبل البدء</h3>
        <p class="sub">دزّ لنا موضوعك ومتطلباتك والوقت اللي تريد تستلم بيه بحثك عالواتساب، ونردّ عليك بالسعر الدقيق خلال دقائق.</p>
        <ul class="price-calc-perks">
          <li>${icon("check")} حدّد شوكت تريد تستلم بحثك بأي وقت</li>
          <li>${icon("check")} اتفاق واضح على السعر النهائي قبل بدء العمل</li>
          <li>${icon("check")} تشوف بحثك كلّه بالمعاينة قبل دفع أي دينار</li>
          <li>${icon("check")} تسليم Word + PDF وتعديل مجاني لحد موافقة المشرف</li>
        </ul>
        <div class="price-calc-actions">
          <a class="btn btn-emerald" target="_blank" rel="noopener" href="${getWhatsAppUrl(customWaMsg)}">${icon("whatsapp")} اطلب تسعيرة خاصة عبر واتساب</a>
          <button type="button" class="btn landing-outline" data-go="free-6pages">أو جرّب 6 صفحات مجاناً أولاً</button>
        </div>
      ` : `
        <div class="row-between" style="gap:8px;flex-wrap:wrap;">
          <span class="badge badge-blue">سعر ثابت · الدفع بعد المعاينة</span>
          ${selectedPkg.is_popular ? `<span class="badge badge-emerald">الأكثر طلباً</span>` : ""}
        </div>
        <div class="price-calc-figure">
          ${pricing.discount > 0 ? `<span class="price-calc-old tabular-num"><bdi>${fmtIQD(pricing.base)}</bdi></span>` : ""}
          <span class="price-calc-total tabular-num"><bdi>${fmtIQD(pricing.final)}</bdi></span>
        </div>
        ${pricing.discount > 0
          ? `<div class="price-calc-saved">${icon("check")} وفّرت <bdi class="tabular-num">${fmtIQD(pricing.discount)}</bdi> بكود دعوة صديقك</div>`
          : `<div class="price-calc-hint">تدفع المبلغ فقط بعد ما تشوف بحثك كامل داخل حسابك</div>`}
        <ul class="price-calc-perks">
          <li>${icon("check")} مباحث مرتّبة ومصادر علمية موثّقة</li>
          <li>${icon("check")} حدّد شوكت تريد تستلم بحثك بأي وقت</li>
          <li>${icon("check")} ${calc.mode === "quick" ? "اقتراح 3 عناوين مناسبة لتخصصك مجاناً" : "غلاف جامعي منسّق حسب كليتك وقسمك"}</li>
          <li>${icon("check")} ملف Word قابل للتعديل + PDF جاهز للطباعة</li>
          <li>${icon("check")} تعديل مجاني مستمر لحد موافقة المشرف</li>
        </ul>
        <button type="button" class="btn btn-blue" id="landing-calc-start" data-calc-start-pages="${selectedPkg.pages}" data-calc-start-mode="${calc.mode}">
          ابدأ طلبك بهذا السعر
        </button>
      `}
    </div>
  `;
}

function renderLanding() {
  const packages = state.packages;
  const startingPrice = getStartingPriceIQD();
  const services = state.services.length ? state.services : [];
  const reportSvc = getReportServiceOffering();
  const freeService = services.find((service) => service.id === "free_6pages");
  const fullService = services.find((service) => service.id === "full_research");
  const freeLabel = freeService?.cta_label_ar || "سوي 6 صفحات مجاناً";
  const fullLabel = fullService?.cta_label_ar || "اطلب إعداد بحث كامل";

  return `
    <header class="topbar topbar-dark landing-nav">
      <div class="brand-wrap">
        <img src="./assets/logo-mobile.png" width="28" height="28" alt="" />
        <span class="brand-title">منصة بحثي</span>
      </div>
      <nav class="topbar-actions" aria-label="روابط الصفحة">
        ${renderThemeToggleBtn(true)}
        ${reportSvc ? `<a class="pill-btn pill-btn-ghost-dark landing-report-nav-btn" href="#landing-report-service">التقارير</a>` : ""}
        ${renderTopbarGuide("landing")}
        ${state.user
          ? `<button type="button" class="pill-btn pill-btn-blue" data-go="home">حسابي</button>`
          : `<button type="button" class="pill-btn pill-btn-ghost-dark" id="land-login-btn">ادخل</button>`}
        <a class="pill-btn pill-btn-blue landing-nav-prices" href="#landing-prices">الأسعار</a>
      </nav>
    </header>

    <section class="landing-hero" aria-labelledby="landing-title">
      <div class="landing-hero-content">
        <h1 id="landing-title">بحث تخرّجك يمّنا. <span>جرّب 6 صفحات مجاناً أو اطلب بحثك الكامل.</span></h1>
        <p class="landing-hero-intro">فريق أكاديمي مختص لطلاب البكالوريوس بالعراق. جرّب الصفحات التمهيدية والمقدمة مجاناً، أو اطلب بحثاً كاملاً تشوفه كلّه قبل لا تدفع.</p>
        <div class="landing-actions landing-dual-cta">
          <button type="button" class="btn btn-emerald" id="hero-cta-free" data-go="free-6pages">${esc(freeLabel)}</button>
          <button type="button" class="btn btn-blue" id="hero-cta-order">${esc(fullLabel)}</button>
        </div>
        <p class="landing-trust">${state.user ? "" : "تحتاج حساب طالب · "}النسخة المجانية مرة لكل حساب · البحث الكامل يبدي من <bdi class="tabular-num">${fmtIQD(startingPrice)}</bdi></p>
        <button class="landing-hero-exp-link" type="button" data-research-sample>${icon("document")} شوف البحث بدون حساب</button>
      </div>

      <article class="research-inline-viewer" aria-labelledby="research-sample-title">
        <div class="research-sample-heading">
          <p class="research-sample-label">نموذج من بحوث العملاء <span>تقدير امتياز</span></p>
          <h2 id="research-sample-title">${RESEARCH_SAMPLE_TITLE}</h2>
        </div>
        <button class="research-sample-open" type="button" data-research-sample aria-label="افتح معاينة البحث بملء الشاشة">
          <img data-research-page src="${researchSamplePage(inlineResearchPage)}" width="1132" height="1600"
            alt="${inlineResearchPage === 0 ? `غلاف البحث: ${RESEARCH_SAMPLE_TITLE}` : `صفحة ${inlineResearchPage + 1} من نموذج البحث`}" decoding="async" />
        </button>
        ${renderSamplePager("البحث")}
      </article>
    </section>

    <section id="landing-services" class="landing-section white" aria-labelledby="landing-sample-title" tabindex="-1">
      <h2 class="h2" id="landing-sample-title">شوف نموذج قبل لا تسجّل</h2>
      <p class="sub landing-section-intro">عينة توضيحية من الصفحات المجانية، بعنوان «أثر التحول الرقمي على جودة الخدمات المصرفية».</p>
      <div class="landing-sample-grid">
        <article class="landing-sample-card">
          <h3 class="h3">الغلاف الجامعي</h3>
          <div class="landing-sample-cover">
            <p>الجامعة · الكلية · القسم</p>
            <strong>أثر التحول الرقمي على جودة الخدمات المصرفية</strong>
            <p>بحث مقدّم ضمن متطلبات نيل شهادة البكالوريوس</p>
            <p>إعداد الطالب · إشراف الأستاذ</p>
          </div>
        </article>
        <article class="landing-sample-card">
          <h3 class="h3">مقتطف من المقدمة</h3>
          <p>غيّرت التطبيقات المصرفية طريقة إجراء التحويلات ومتابعة الحسابات. يدرس هذا البحث أثر التحول الرقمي في جودة الخدمة المصرفية من خلال ثلاثة جوانب: سرعة إنجاز المعاملات، سهولة الاستخدام، وموثوقية الخدمة من وجهة نظر العملاء.</p>
        </article>
        <article class="landing-sample-card">
          <h3 class="h3">الفهرس المقترح</h3>
          <ol>
            <li>منهجية البحث</li>
            <li>التحول الرقمي في العمل المصرفي</li>
            <li>مؤشرات جودة الخدمة المصرفية</li>
            <li>النتائج والتوصيات</li>
          </ol>
        </article>
      </div>
    </section>

    <section id="how-section" class="landing-section" aria-labelledby="landing-how-title">
      <h2 class="h2" id="landing-how-title">شلون تطلب وتستلم بحثك؟</h2>
      <ol class="landing-steps" role="list">
        <li class="step-card">
          <span class="step-num-pill" aria-hidden="true">١</span>
          <h3 class="h3">اختار شلون تبدي</h3>
          <p class="sub">ابدأ بـ6 صفحات تشمل الغلاف والآية والإهداء والشكر والمقدمة وفهرس مقترح، أو اطلب بحثاً كاملاً بعنوانك أو بالتقديم السريع.</p>
        </li>
        <li class="step-card">
          <span class="step-num-pill" aria-hidden="true">٢</span>
          <h3 class="h3">حدّد موعد تسليم البحث الكامل</h3>
          <p class="sub">فريق أكاديمي مختص يجهّز بحثك من الصفر بمصادر علمية موثّقة حسب الوقت اللي تحدده، وتتابع ويّانا عالواتساب.</p>
        </li>
        <li class="step-card">
          <span class="step-num-pill" aria-hidden="true">٣</span>
          <h3 class="h3">شوف بحثك، بعدها ادفع ونزّله</h3>
          <p class="sub">الصفحات المجانية تنزّلها مباشرة بصيغتي Word وPDF. والبحث الكامل تعاينه بحسابك قبل الدفع، وبعده تنزّل الملفات وتطلب تعديلات مجانية لحد موافقة المشرف.</p>
        </li>
      </ol>
    </section>

    <section class="landing-section white landing-prices" id="landing-prices" aria-labelledby="landing-price-title">
      <h2 class="h2" id="landing-price-title">اختار باقة البحث الكامل</h2>
      <p class="sub landing-section-intro">كل باقة تشمل غلاف جامعي وملفات Word وPDF وتعديلات مجانية لحد موافقة المشرف. تدفع بعد ما تعاين بحثك كله.</p>

      <div class="landing-price-grid">
        ${packages.map((pkg) => {
          const label = pkg.label_ar || "بحث كامل";
          return `
          <article class="price-card${pkg.is_popular ? " featured" : ""}">
            ${pkg.is_popular ? `<span class="landing-popular">الأكثر طلباً</span>` : ""}
            <h3 class="h3">${esc(label)}</h3>
            <p class="landing-price tabular-num"><bdi>${fmtIQD(pkg.price_iqd)}</bdi></p>
            <button type="button" class="btn ${pkg.is_popular ? "btn-blue" : "landing-outline"}" data-pick-pkg="${pkg.pages}" aria-label="اطلب ${esc(label)} بسعر ${fmtIQD(pkg.price_iqd)}">اطلب البحث</button>
          </article>`;
        }).join("")}
      </div>

      <details class="landing-calc-details"${state.landingCalc.open ? " open" : ""}>
        <summary>حاسبة السعر والخصم</summary>
        <div class="price-calc-card" id="landing-price-calc" aria-label="حاسبة سعر البحث">
          ${renderLandingPriceCalcInner()}
        </div>
      </details>

      <div class="price-custom-strip">
        <div>
          <h3 class="h3">عندك متطلبات خاصة من المشرف؟</h3>
          <p class="sub">أرسل لنا تفاصيل بحثك ومتطلباتك، ونحدد لك السعر النهائي ونتفق عليه قبل ما نبدي أي شغل.</p>
        </div>
        <a class="btn btn-outline price-custom-btn" target="_blank" rel="noopener" href="${getWhatsAppUrl("هلا بفريق بحثي، أريد معرفة سعر بحث تخرّج بمتطلبات خاصة.")}">${icon("whatsapp")} اطلب تسعيرة خاصة</a>
      </div>
    </section>

    <section class="landing-section white" aria-labelledby="landing-faq-title">
      <h2 class="h2" id="landing-faq-title">أسئلة تنسأل هواية</h2>
      <div class="faq-list">
        ${FAQS.map((faq, i) => `
          <div class="faq-item" data-flip-id="faq-${i}">
            <button type="button" class="faq-q" id="landing-faq-q-${i}" data-faq="${i}" aria-controls="landing-faq-a-${i}" aria-expanded="${state.openFaq === i}">
              <span>${esc(faq.q)}</span>
              <svg class="faq-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
                <path d="${state.openFaq === i ? "M4 9H14 M9 9V9" : "M4 9H14 M9 4V14"}" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
            <div class="faq-a" id="landing-faq-a-${i}" ${state.openFaq === i ? "" : "hidden"}>${esc(faq.a)}</div>
          </div>`).join("")}
      </div>
    </section>

    <section class="landing-section landing-extras" aria-labelledby="landing-extras-title">
      <h2 class="h2" id="landing-extras-title">شنو بعد موجود ببحثي؟</h2>
      <div class="landing-extras-grid">
        ${reportSvc ? `<article class="landing-extra landing-report-layout" id="landing-report-service" tabindex="-1">
          <div class="landing-report-copy">
            <h3 class="h2">${esc(reportSvc.title_ar)}</h3>
            <p class="sub">${esc(reportSvc.subtitle_ar)}</p>
            <button type="button" class="btn btn-blue" data-go="new-report">${esc(reportSvc.cta_label_ar)}</button>
          </div>
          <div class="report-inline-viewer">
            <h4 class="h3">نموذج تقرير · قسم علوم الحاسوب</h4>
            <div class="report-inline-pages">${renderReportSample()}</div>
            ${renderSamplePager()}
            <button type="button" class="btn landing-outline" data-report-sample aria-haspopup="dialog">معاينة التقرير كامل</button>
          </div>
        </article>` : ""}
        <article class="landing-extra">
          <span class="landing-extra-icon tabular-num">20%</span>
          <h3 class="h3">خصم لزميلك + ربح 20% إلك</h3>
          <p class="sub">شارك كودك ويّا زملائك: زميلك يحصل <strong>خصم فوري ${fmtIQD(getReferralDiscountIQD())}</strong> على بحثه، وإنت يوصلك 20% كاش من قيمة طلبه. إذا 5 زملاء طلبوا من رابطك، أرباحك تغطّي سعر بحثك كلّه.</p>
          <p class="sub">تسحب أرباحك بزين كاش، كي كارد، ماستر كارد أو آسيا.</p>
          <button type="button" class="btn landing-outline" id="land-go-earn">${state.user ? "شوف كود دعوتك" : "ادخل حتى تشوف كود دعوتك"}</button>
        </article>
      </div>
    </section>

    <footer class="landing-footer">
      <div class="landing-footer-main">
        <h2 class="h2">جاهز تبدي بحثك اليوم؟</h2>
        <div class="landing-actions">
          <button type="button" class="btn btn-emerald" data-go="free-6pages">${esc(freeLabel)}</button>
          <button type="button" class="btn btn-blue" id="foot-order-btn">${esc(fullLabel)}</button>
        </div>
      </div>
      <div class="landing-footer-meta">
        <span>© 2026 منصة بحثي</span>
        <span>تكدر تدفع وتسحب بزين كاش، ماستر كارد، كي كارد وآسيا</span>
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
    ${renderTopbar({ title: "حساب الطالب", backScreen: "landing", backLabel: "صفحة بحثي", guideKey: "auth" })}
    <div class="page-pad">
      <h1 class="h1" style="margin-bottom:6px;">${isSignup ? "سوّي حسابك" : "ادخل لحسابك"}</h1>
      <p class="sub" style="margin-bottom:14px;">${isSignup ? "نسجّل بياناتك حتى نستخدمها بغلاف بحثك وتتابع طلبك من حسابك." : "من حسابك تتابع بحوثك وتوصل لملفاتك."}</p>

      ${renderSwipeTabs("auth", "حساب الطالب", "data-auth-tab", [["signup", "حساب جديد"], ["login", "عندي حساب"]], state.authTab)}
      <div class="swipe-tabs-panel" id="auth-panel" role="tabpanel" aria-labelledby="auth-tab-${state.authTab}">
      ${
        savedRef && isSignup
          ? `<div class="card" style="background:var(--emerald-tint);border-color:color-mix(in srgb, var(--emerald) 30%, transparent);padding:10px 12px;">
              <div style="font-size:12px;font-weight:700;color:var(--emerald-ink);">${icon("check")} ضفنا كود الدعوة <bdi class="mono" dir="ltr">${esc(savedRef)}</bdi> — إلك خصم فوري ${fmtIQD(getReferralDiscountIQD())} على بحثك الكامل!</div>
             </div>`
          : ""
      }

      <form id="auth-form" class="card">
        ${
          isSignup
            ? `
          <div class="field">
            <label for="a-name">اسمك الثلاثي *</label>
            <input id="a-name" class="input" autocomplete="name" required placeholder="اكتب اسمك الثلاثي" />
          </div>
          <div class="field">
            <label for="a-email">البريد الإلكتروني *</label>
            <input id="a-email" type="email" class="input ltr" autocomplete="email" required placeholder="student@example.com" />
          </div>
          <div class="field">
            <label for="a-phone">رقم واتساب أو الموبايل *</label>
            <input id="a-phone" type="tel" class="input ltr" autocomplete="tel" required placeholder="07xxxxxxxxx" />
          </div>
          <div class="field">
            <label for="a-pass">كلمة المرور *</label>
            <input id="a-pass" type="password" class="input" autocomplete="new-password" required minlength="6" placeholder="اكتب 6 أحرف على الأقل" />
          </div>
          <div class="field">
            <label for="a-uni">الجامعة (اختياري، نضيفها للغلاف)</label>
            <input id="a-uni" class="input" placeholder="مثال: جامعة بغداد / تكريت" />
          </div>
          <div class="field">
            <label for="a-ref">كود الدعوة (اختياري)</label>
            <input id="a-ref" class="input mono" dir="ltr" value="${esc(savedRef)}" placeholder="B-001" spellcheck="false" autocapitalize="characters" aria-describedby="a-ref-hint" />
            <small class="sub" id="a-ref-hint">استخدم كود زميلك حتى تحصل على خصم ${fmtIQD(getReferralDiscountIQD())} على البحث الكامل.</small>
          </div>
          `
            : `
          <div class="field">
            <label for="a-email">البريد الإلكتروني *</label>
            <input id="a-email" type="email" class="input ltr" autocomplete="username" required placeholder="student@example.com" />
          </div>
          <div class="field">
            <label for="a-pass">كلمة المرور *</label>
            <input id="a-pass" type="password" class="input" autocomplete="current-password" required placeholder="اكتب كلمة المرور" />
          </div>`
        }
        <button type="submit" id="auth-submit-btn" class="btn btn-blue">
          ${isSignup ? "سوّي حسابك" : "ادخل لحسابك"}
        </button>
      </form>
      <div class="auth-divider" aria-hidden="true">أو</div>
      <button type="button" id="auth-google-btn" class="btn btn-outline auth-google">
        كمّل بـ <bdi lang="en">Google</bdi>
      </button>
      <div style="text-align:center;font-size:11.5px;color:var(--ink-3);margin-top:8px;">
        <a class="privacy-link" href="./privacy.html">سياسة الخصوصية</a>
      </div>
      </div>
    </div>
  `;
}

// SCREEN 03: STUDENT HOME
function renderHome() {
  const firstName = state.profile?.full_name?.trim().split(/\s+/)[0];
  const ordersCount = state.orders.length;
  const availIQD = state.partner?.available_iqd || 0;
  const freeOrder = findFreeOrder();
  const readyOrder = state.orders.find((order) => !order.download_unlocked && (getOrderPreviewPath(order) || (order.status === "ready_preview" && order.word_file_path && order.pdf_file_path)))
    || state.orders.find(canDownloadOrder);
  const canDownload = canDownloadOrder(readyOrder);

  return `
    ${renderTopbar({ showHomeActions: true, guideKey: "home" })}
    <div class="page-pad">
      <h1 class="h1 home-greeting" tabindex="-1">هلا${firstName ? ` ${esc(firstName)}` : " بيك"}، اختار خدمتك</h1>
      ${renderServiceTip()}
      ${readyOrder ? `<div class="card banner-emerald" id="home-ready-banner">
        <div class="row-between" style="gap:10px;">
          <div style="min-width:0;flex:1;">
            <h2 class="h3 banner-title">${isFreeOrder(readyOrder) ? "صفحاتك المجانية جاهزة" : canDownload ? "ملفاتك جاهزة للتنزيل" : "بحثك جاهز للمعاينة"}</h2>
            <p class="sub">${esc(readyOrder.title)} · <bdi class="mono">${esc(readyOrder.order_code)}</bdi></p>
          </div>
          <button type="button" class="pill-btn pill-btn-blue" ${canDownload ? "data-open-unlocked" : "data-open-preview"}="${esc(readyOrder.id)}">${canDownload ? "افتح الملفات" : "شوف بحثك"}</button>
        </div>
      </div>` : ""}

      <div class="home-dual-paths">
        <article class="card home-free-card">
          <div class="row-between" style="margin-bottom:8px;">
            <span class="badge badge-emerald">مجاناً</span>
            ${freeOrder ? `<span class="badge badge-indigo mono">${esc(freeOrder.order_code)}</span>` : `<span class="badge badge-dark-soft">مرة واحدة لكل حساب</span>`}
          </div>
          <h2 class="h2" style="font-size:19px;">${FREE_ORDER_TITLE}</h2>
          <p class="sub" style="margin:6px 0 14px;">${freeOrder
            ? "قدّمت طلبك المجاني. تابع حالته من هنا."
            : "الغلاف الجامعي، الآية، الإهداء، الشكر والعرفان، المقدمة وفهرس مقترح بصيغتي Word وPDF."}</p>
          ${freeOrder
            ? `<button type="button" class="btn btn-emerald" ${canDownloadOrder(freeOrder) ? "data-open-unlocked" : "data-open-preview"}="${esc(freeOrder.id)}">${canDownloadOrder(freeOrder) ? "نزّل الصفحات المجانية" : "تابع طلب الـ 6 صفحات"}</button>`
            : `<button type="button" class="btn btn-emerald" data-go="free-6pages">سوي 6 صفحات مجاناً</button>`}
        </article>

        ${renderFlickCard("request-card", "إعداد بحث كامل", `
          <div class="row-between" style="margin-bottom:6px;">
            <span class="badge badge-blue-dark">الدفع بعد المعاينة</span>
            <span class="sub tabular-num" style="margin:0;">تبدي من ${fmtIQD(getStartingPriceIQD())}</span>
          </div>
          <h2 id="request-card-title" class="h1" style="color:#fff;font-size:22px;">إعداد بحث كامل</h2>
          <p class="sub" style="margin:6px 0 14px;">قدّم بعنوانك أو اختار التقديم السريع حتى نقترح عليك 3 عناوين.</p>
          <button type="button" class="btn btn-blue" data-go="wizard-1">${icon("plus")} اطلب إعداد بحث كامل</button>
        `, `
          <div class="flick-request-options">
            <div><strong>عندي عنوان</strong><span class="sub">اكتب تفاصيل بحثك واختار السعر المناسب.</span></div>
            <div><strong>ما عندي عنوان</strong><span class="sub">اختار التقديم السريع حتى نقترح عليك 3 عناوين.</span></div>
          </div>
          <button type="button" class="btn btn-blue" data-go="wizard-1">${icon("plus")} اطلب إعداد بحث كامل</button>
        `)}
      </div>

      <div class="grid-2" style="margin-bottom:12px;">
        <button type="button" class="card card-btn" data-go="my-orders">
          <div style="font-size:12px;color:var(--ink-2);font-weight:700;">بحوثي</div>
          <div class="tabular-num" style="font-size:22px;font-weight:800;margin:4px 0;">${ordersCount} طلب</div>
          <div style="font-size:11.5px;color:var(--ink-3);margin-bottom:8px;">
            ${ordersCount ? `<bdi class="mono">${esc(state.orders[0].order_code)}</bdi>` : "بعد ما عندك طلبات"}
          </div>
          <div class="text-blue-ink" style="font-size:12px;font-weight:700;">${icon("chevron-next")} شوف طلباتك</div>
        </button>
        <button type="button" class="card card-btn" data-go="earn">
          <div style="font-size:12px;color:var(--ink-2);font-weight:700;">اربح ويّانا 20%</div>
          <div class="tabular-num text-emerald-ink" style="font-size:20px;font-weight:800;margin:4px 0;">${fmtIQD(availIQD)}</div>
          <div style="font-size:11.5px;color:var(--ink-3);margin-bottom:8px;">رصيدك للسحب</div>
          <div class="text-blue-ink" style="font-size:12px;font-weight:700;">${icon("chevron-next")} شوف كود دعوتك</div>
        </button>
      </div>

      ${getReportServiceOffering() ? `<article class="card" style="margin-bottom:12px;">
        <div class="row-between" style="margin-bottom:6px;">
          <span class="badge badge-dark-soft">${esc(getReportServiceOffering().badge_ar || "غلاف وترتيب فوري")}</span>
          <span class="sub tabular-num" style="margin:0;font-size:11.5px;">${state.myReports.length ? `${state.myReports.length} تقرير محفوظ` : "PDF و Word"}</span>
        </div>
        <h2 class="h3">${esc(getReportServiceOffering().title_ar)}</h2>
        <p class="sub" style="margin:5px 0 12px;">${esc(getReportServiceOffering().subtitle_ar)}</p>
        <div class="grid-2" style="gap:8px;">
          <button type="button" class="btn btn-blue" data-go="new-report">سوّي تقرير جديد</button>
          <button type="button" class="btn btn-outline" data-go="my-reports">افتح تقاريري</button>
        </div>
      </article>` : ""}
    </div>
  `;
}

function renderParticipantNames(id, names) {
  return names.map((name, index) => `
    <div class="participant-name">
      <label for="${id}-participant-${index}">اسم المشارك ${index + 1}</label>
      <div class="participant-name-controls">
        <input id="${id}-participant-${index}" class="input" data-participant-name
          maxlength="240" value="${esc(name)}" placeholder="اكتب اسم المشارك الثلاثي" />
        <button type="button" class="btn btn-outline btn-sm" data-remove-participant="${index}"
          aria-label="حذف اسم المشارك ${index + 1}">${icon("close")}</button>
      </div>
    </div>`).join("");
}

function renderStudentNames(id, draft) {
  return `
    <div class="field student-names" data-student-names>
      <label for="${id}">اسمك الثلاثي *</label>
      <input id="${id}" name="student_names" class="input" maxlength="240"
        autocomplete="name" value="${esc(draft.student_names)}" placeholder="اكتب اسمك الثلاثي" required />
      <div class="stack-8" data-participant-names>${renderParticipantNames(id, draft.participant_names)}</div>
      <button type="button" class="btn btn-outline btn-sm" data-add-participant>${icon("plus")} إضافة اسم آخر</button>
    </div>`;
}

function readParticipantNames(container) {
  return Array.from(container.querySelectorAll("[data-participant-name]"), (input) => input.value);
}

function formatStudentNames(draft) {
  return [draft.student_names, ...draft.participant_names].map((name) => name.trim()).filter(Boolean).join("، ");
}

function bindStudentNames(group) {
  const id = group.querySelector('[name="student_names"]').id;
  const list = group.querySelector("[data-participant-names]");
  const add = group.querySelector("[data-add-participant]");
  group.addEventListener("click", (event) => {
    const remove = event.target.closest("[data-remove-participant]");
    if (!remove && !event.target.closest("[data-add-participant]")) return;

    const names = readParticipantNames(list);
    const index = remove ? Number(remove.dataset.removeParticipant) : names.length;
    if (remove) names.splice(index, 1);
    else names.push("");
    list.innerHTML = renderParticipantNames(id, names);
    const input = list.querySelectorAll("[data-participant-name]")[index];
    (input || add).focus();
    group.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

// SCREEN 04: WIZARD STEP 1 (Cover + Branching)
function renderWizard1() {
  const w = state.wizard;
  return `
    ${renderTopbar({ title: "الخطوة 1 من 4", backScreen: "home", backLabel: "الرئيسية", guideKey: "wizard-1" })}
    <div class="page-pad">
      <div class="step-bar"><div class="step-seg done"></div><div class="step-seg"></div><div class="step-seg"></div><div class="step-seg"></div></div>
      <h1 class="h1" style="font-size:23px;">بيانات الغلاف والمشرف</h1>
      <p class="sub" style="margin-bottom:14px;">هاي البيانات نستخدمها بصفحة عنوان بحثك.</p>

      <div class="field">
        <label>اختار تخصصك العام</label>
        <div class="chip-grid">
          ${DISCIPLINES.map(
            (d) => `<button type="button" class="choice-chip ${w.discipline === d ? "active" : ""}" data-disc="${esc(d)}">${esc(d)}</button>`
          ).join("")}
        </div>
      </div>

      <div class="card">
        <div class="field"><label for="w-uni">اسم الجامعة *</label><input id="w-uni" class="input" value="${esc(w.university)}" placeholder="اكتب اسم جامعتك..." /></div>
        <div class="grid-2">
          <div class="field"><label for="w-col">الكلية</label><input id="w-col" class="input" value="${esc(w.college)}" placeholder="اسم الكلية..." /></div>
          <div class="field"><label for="w-dept">القسم العلمي</label><input id="w-dept" class="input" value="${esc(w.department)}" placeholder="اسم القسم..." /></div>
        </div>
        ${renderStudentNames("w-stu", w)}
        <div class="grid-2">
          <div class="field">
            <label for="w-sup-title">اللقب العلمي</label>
            <select id="w-sup-title" class="select">
              ${SUPERVISOR_TITLES.map((t) => `<option value="${esc(t)}" ${w.supervisor_title === t ? "selected" : ""}>${esc(t)}</option>`).join("")}
            </select>
          </div>
          <div class="field"><label for="w-sup-name">اسم الأستاذ المشرف</label><input id="w-sup-name" class="input" value="${esc(w.supervisor_name)}" placeholder="اكتب اسم المشرف إذا تعرفه" /></div>
        </div>
        <div class="grid-3">
          <div class="field"><label for="w-stage">المرحلة</label><input id="w-stage" class="input" value="${esc(w.stage)}" /></div>
          <div class="field"><label for="w-gyear">سنة التخرج</label><input id="w-gyear" class="input" value="${esc(w.graduation_year)}" /></div>
          <div class="field"><label for="w-ayear">العام الدراسي</label><input id="w-ayear" class="input" value="${esc(w.academic_year)}" /></div>
        </div>
        <div style="font-size:11.5px;color:var(--ink-2);">${icon("check")} نضيف عبارة البكالوريوس وشعار الجامعة للغلاف تلقائياً.</div>
      </div>

      <div class="stack-8">
        <button class="btn btn-blue" id="w1-next-full">عندي عنوان ${icon("chevron-next")}</button>
        <button class="btn btn-outline" id="w1-next-quick">ما عندي عنوان · تقديم سريع</button>
        <button class="btn btn-outline" id="w1-next-free">${findFreeOrder() ? "تابع طلب الست صفحات" : FREE_ORDER_TITLE} <span class="badge badge-emerald">مجاني</span></button>
      </div>
    </div>
  `;
}

function renderFreeRequest() {
  const previous = findFreeOrder();
  const topbar = renderTopbar({ title: "6 صفحات مجانية", backScreen: "home", backLabel: "الرئيسية" });
  if (previous) return `${topbar}
    <div class="page-pad">
      <div class="card stack-8">
        <h1 class="h2">سبق وقدّمت طلب الصفحات المجانية</h1>
        <p class="sub">الخدمة متاحة مرة واحدة لكل حساب.</p>
        <button class="btn btn-blue" data-open-preview="${esc(previous.id)}">تابع طلبك <bdi>${esc(previous.order_code)}</bdi></button>
        <button class="btn btn-outline" data-upgrade-free="${esc(previous.id)}">أكمل بحثك الكامل الآن</button>
      </div>
    </div>`;

  const draft = state.freeDraft || {
    ...state.wizard,
    dedication_text: "إلى عائلتي وكل من ساندني في مسيرتي الدراسية، أهدي هذا العمل.",
    acknowledgement_text: "أتقدّم بالشكر والتقدير إلى أستاذي المشرف على توجيهاته ودعمه في إعداد هذا البحث.",
  };
  const fields = FREE_COVER_FIELDS.map(([name, label, required]) => `
    <div class="field">
      <label for="free-${name}">${label}${required ? " *" : ""}</label>
      <input id="free-${name}" name="${name}" class="input" maxlength="240" value="${esc(draft[name])}" ${required ? "required" : ""} />
    </div>`).join("");
  return `${topbar}
    <div class="page-pad">
      <h1 class="h1 free-request-title">${FREE_ORDER_TITLE}</h1>
      <p class="sub">تستلم صفحاتك بصيغتي Word وPDF. الخدمة مرة واحدة لكل حساب.</p>
      <form id="free-request-form" class="free-request-form">
        <div class="card">
          <h2 class="h3">بيانات الطالب والغلاف</h2>
          ${renderStudentNames("free-student_names", draft)}
          <div class="free-fields">
            ${fields}
            <div class="field"><label for="free-discipline">التخصص</label>
              <select id="free-discipline" name="discipline" class="select">${DISCIPLINES.map((d) => `<option ${draft.discipline === d ? "selected" : ""}>${esc(d)}</option>`).join("")}</select>
            </div>
            <div class="field"><label for="free-supervisor-title">لقب المشرف</label>
              <select id="free-supervisor-title" name="supervisor_title" class="select">${SUPERVISOR_TITLES.map((t) => `<option ${draft.supervisor_title === t ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>
            </div>
          </div>
          <div class="field"><label for="free-title">موضوع البحث أو عنوانه *</label><input id="free-title" class="input" name="title" required maxlength="300" value="${esc(draft.title)}" /></div>
          <div class="field"><label for="free-phone">رقم واتساب للمتابعة *</label><input id="free-phone" class="input ltr" name="whatsapp_phone" type="tel" autocomplete="tel" required maxlength="30" value="${esc(draft.whatsapp_phone)}" /></div>
        </div>
        <div class="card">
          <h2 class="h3">الصفحات التمهيدية</h2>
          <div class="field"><label for="free-verse-preset">اختار آية أو اكتبها بنفسك</label>
            <select id="free-verse-preset" class="select">
              <option value="">اختار آية</option>
              <option>وَقُل رَّبِّ زِدْنِي عِلْمًا (طه 114)</option>
              <option>وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ (هود 88)</option>
            </select>
            <input id="free-verse" name="quran_verse" class="input" aria-label="نص الآية القرآنية" maxlength="600" value="${esc(draft.quran_verse)}" />
          </div>
          <div class="field"><label for="free-dedication">الإهداء</label><textarea id="free-dedication" class="textarea" name="dedication_text" maxlength="1800">${esc(draft.dedication_text)}</textarea></div>
          <div class="field"><label for="free-acknowledgement">الشكر والعرفان</label><textarea id="free-acknowledgement" class="textarea" name="acknowledgement_text" maxlength="1800">${esc(draft.acknowledgement_text)}</textarea></div>
        </div>
        <button class="btn btn-blue" type="submit" ${state.freeSubmitting ? "disabled" : ""}>${state.freeSubmitting ? "دا ندزّ طلبك…" : "دزّ الطلب المجاني"}</button>
      </form>
    </div>`;
}

async function submitFreeRequest(form) {
  const user = state.user;
  if (!user || state.freeSubmitting || findFreeOrder()) return;
  const draft = Object.fromEntries([...new FormData(form)].map(([name, value]) => [name, value.trim()]));
  const participant_names = readParticipantNames(form);
  state.freeDraft = { ...draft, participant_names };
  const required = ["student_names", "university", "title", "whatsapp_phone"];
  const invalid = required.filter((name) => !draft[name]);
  if (invalid.length) return feedback.fields(invalid.map((name) => [form.elements.namedItem(name), "كمّل هالحقل."]));
  if (draft.whatsapp_phone.replace(/[^0-9٠-٩۰-۹]/g, "").length < 8) {
    return feedback.fields([[form.elements.namedItem("whatsapp_phone"), "اكتب رقم واتساب صحيح للمتابعة."]]);
  }
  draft.whatsapp_phone = draft.whatsapp_phone
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x6f0));

  state.freeSubmitting = true;
  render();
  let action;
  try {
    const { data: order, error } = await supabase.from("research_orders").insert({
      ...Object.fromEntries(Object.entries(draft).map(([name, value]) => [name, value || null])),
      student_names: formatStudentNames({ ...draft, participant_names }),
      student_id: user.id,
      submission_mode: FREE_ORDER_MODE,
      research_type: "auto",
      pages_count: 6,
      price_iqd: 0,
      include_quran: true,
      include_dedication: true,
      include_arabic_abstract: false,
      include_english_abstract: false,
    }).select().single();
    if (state.user !== user) return;
    if (error?.code === "23505" && [error.message, error.details].some((text) => text?.includes("research_orders_one_free_per_student"))) {
      await loadUserData();
      action = "duplicate";
    } else if (error || !order) {
      action = "failed";
    } else {
      state.freeDraft = null;
      state.orders = [order, ...state.orders.filter((item) => item.id !== order.id)];
      action = order;
    }
  } catch {
    action = "failed";
  } finally {
    if (state.user === user) state.freeSubmitting = false;
  }
  if (state.user !== user || state.screen !== "free-6pages") return;
  if (typeof action === "object") {
    navigate("my-orders");
    feedback.softNotice(`وصل طلبك المجاني ${action.order_code}. تابع حالته من «بحوثي».`, "success");
  } else {
    render();
    if (action === "duplicate") feedback.softNotice("عندك طلب مجاني واحد مسبقاً. تكدر تتابعه من بحوثي.");
    else feedback.error(document.querySelector("#free-request-form button[type='submit']"), "ما كدرنا ندزّ طلبك المجاني. جرّب مرة ثانية.");
  }
}

function upgradeFreeOrder(order) {
  const fields = [
    ...FREE_COVER_FIELDS.map(([name]) => name),
    "discipline", "supervisor_title", "title", "whatsapp_phone", "quran_verse", "dedication_text", "acknowledgement_text",
  ];
  state.wizard = defaultWizard();
  const [studentName = "", ...participantNames] = (order.student_names || "").split(/[،,\n]+/).map((name) => name.trim()).filter(Boolean);
  state.wizard.student_names = studentName;
  state.wizard.participant_names = participantNames;
  fields.forEach((name) => {
    if (order[name] != null) state.wizard[name] = order[name];
  });
  if (!state.packages.some((pkg) => Number(pkg.pages) === Number(state.wizard.pages_count))) selectWizardPackage(state.packages[0].pages);
  navigate("wizard-2a");
  const packages = document.getElementById("wizard-packages");
  packages?.focus({ preventScroll: true });
  if (packages) {
    if (window.bahthiMotion) window.bahthiMotion.scrollTo(packages);
    else packages.scrollIntoView({ block: "start" });
  }
}

// SCREEN 05A: WIZARD STEP 2 (Full Specs)
const submissionModes = [["full", "عندي عنوان"], ["quick", "ما عندي عنوان"]];

function renderWizard2A() {
  const w = state.wizard;
  return `
    ${renderTopbar({ title: "الخطوة 2 من 4", backScreen: "wizard-1", backLabel: "السابق", guideKey: "wizard-2a" })}
    <div class="page-pad">
      <div class="step-bar"><div class="step-seg done"></div><div class="step-seg done"></div><div class="step-seg"></div><div class="step-seg"></div></div>
      <h1 class="h1" style="font-size:23px;">تفاصيل بحثك</h1>

      ${renderSwipeTabs("mode", "طريقة تقديم البحث", "data-mode", submissionModes, "full")}
      <div class="swipe-tabs-panel" id="mode-panel" role="tabpanel" aria-labelledby="mode-tab-full">
      <div class="card">
        <div class="field">
          <label for="w-title">عنوان البحث المعتمد *</label>
          <input id="w-title" class="input" value="${esc(w.title)}" placeholder="اكتب عنوان بحثك أو الفكرة المقترحة..." />
        </div>

        <div class="field" id="wizard-packages" tabindex="-1">
          <label>اختار البحث</label>
          <div class="grid-2">
            ${state.packages
              .map(
                (p) => `
              <button type="button" class="pkg-tile ${Number(w.pages_count) === Number(p.pages) ? "active" : ""}" data-pages="${p.pages}" data-price="${p.price_iqd}">
                <div class="pkg-p">${esc(p.label_ar || "بحث كامل")}</div>
                <div class="pkg-c">${fmtIQD(p.price_iqd)}</div>
                ${p.is_popular ? `<span class="badge badge-blue">الأكثر طلباً</span>` : ""}
              </button>`
              )
              .join("")}
          </div>
          <div style="font-size:11.5px;color:var(--ink-3);margin-top:6px;">عندك متطلبات خاصة؟ اكتبها بالملاحظات بالخطوة الجاية حتى نثبّت السعر قبل البدء.</div>
        </div>

        <div class="grid-2">
          <div class="field">
            <label for="w-lang">لغة البحث</label>
            <select id="w-lang" class="select">
              ${["العربية", "الإنجليزية", "ثنائي اللغة"].map((l) => `<option ${w.language === l ? "selected" : ""}>${l}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label id="w-due-label" for="w-due">حدّد شوكت تريد تستلم بحثك</label>
            <input id="w-due" type="date" class="input ltr" value="${esc(w.due_date)}" />
            <button id="w-due-trigger" type="button" class="input due-date-trigger" aria-haspopup="dialog"
              aria-labelledby="w-due-label w-due-value" aria-controls="w-due-dialog" hidden>
              <span id="w-due-value"></span>${icon("calendar")}
            </button>
            <dialog id="w-due-dialog" class="due-date-dialog" aria-labelledby="w-due-heading">
              <h2 id="w-due-heading" class="h2" tabindex="-1" autofocus>حدّد شوكت تريد تستلم بحثك</h2>
              <div class="due-date-columns" aria-hidden="true"><span>اليوم</span><span>الشهر</span><span>السنة</span></div>
              <div id="w-due-wheel"></div>
              <div class="due-date-actions">
                <button type="button" class="btn btn-outline" id="w-due-cancel">إلغاء</button>
                <button type="button" class="btn btn-outline" id="w-due-clear">بدون موعد</button>
                <button type="button" class="btn btn-blue" id="w-due-apply">تأكيد الموعد</button>
              </div>
            </dialog>
          </div>
        </div>

        <div class="field">
          <label for="w-struct">ترتيب المباحث</label>
          <select id="w-struct" class="select">
            ${["4 مباحث", "3 مباحث", "فصلان ومباحث", "حسب خطة المشرف"].map((s) => `<option ${w.chapters_structure === s ? "selected" : ""}>${s}</option>`).join("")}
          </select>
        </div>

        <div class="row-between" style="background:var(--emerald-tint);padding:10px 12px;border-radius:12px;">
          <span style="font-size:12.5px;font-weight:700;color:var(--ink);">سعر البحث</span>
          <span style="font-size:16px;font-weight:800;color:var(--emerald-ink);">${fmtIQD(w.price_iqd)}</span>
        </div>
        <div style="font-size:11.5px;color:var(--ink-2);margin-top:8px;">${icon("check")} نرتّب الخطوط والهوامش والترقيم بملف Word تلقائياً.</div>
      </div>

      <button class="btn btn-blue" id="w2a-next">كمّل للمرفقات</button>
      </div>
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
      <h1 class="h1" style="font-size:23px;">قدّم بدون عنوان</h1>

      ${renderSwipeTabs("mode", "طريقة تقديم البحث", "data-mode", submissionModes, "quick")}
      <div class="swipe-tabs-panel" id="mode-panel" role="tabpanel" aria-labelledby="mode-tab-quick">
      <div class="card" style="background:var(--indigo-tint);border-color:rgba(94,92,230,0.25);">
        <div style="font-weight:800;color:var(--indigo-dark);font-size:13.5px;">خلّينا نساعدك بالعنوان</div>
        <div style="font-size:12px;color:var(--ink-2);margin-top:4px;">الباحث يتواصل وياك عالواتساب حتى تختار عنوان وتحدد تفاصيل البحث.</div>
      </div>

      <div class="card">
        <div class="field">
          <label for="wq-idea">عندك فكرة عن الموضوع؟ (اختياري)</label>
          <input id="wq-idea" class="input" value="${esc(w.quick_idea)}" placeholder="مثلاً التسويق أو الإدارة" />
        </div>

        <div class="field">
          <label>شلون نساعدك بالعنوان؟</label>
          <div class="field">
          <label for="wq-lang">لغة البحث</label>
          <select id="wq-lang" class="select">
            ${["العربية", "الإنجليزية"].map((l) => `<option ${w.language === l ? "selected" : ""}>${l}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="wq-pkg">اختار البحث</label>
          <select id="wq-pkg" class="select">
            ${state.packages
              .map(
                (p) => `<option value="${p.pages}" ${Number(w.pages_count) === Number(p.pages) ? "selected" : ""}>${esc(p.label_ar || "بحث كامل")} · ${fmtIQD(p.price_iqd)}${p.is_popular ? " · الأكثر طلباً" : ""}</option>`
              )
              .join("")}
          </select>
        </div>

        <div class="field">
          <label for="wq-due">حدّد شوكت تريد تستلم بحثك (بأي وقت)</label>
          <input id="wq-due" type="date" class="input ltr" value="${esc(w.due_date)}" />
        </div>

        <div class="field">
          <label for="wq-phone">رقم واتساب للمتابعة *</label>
          <input id="wq-phone" class="input ltr" value="${esc(w.whatsapp_phone)}" placeholder="07xxxxxxxxx" />
        </div>

        <div class="field">
          <label for="wq-notes">ملاحظة للباحث (اختياري)</label>
          <textarea id="wq-notes" class="textarea" placeholder="أي ملاحظة من المشرف أو تفاصيل إضافية">${esc(w.notes)}</textarea>
        </div>

        <div style="font-size:12px;color:var(--emerald-ink);font-weight:600;display:flex;flex-direction:column;gap:3px;">
          <div>${icon("check")} حدّد شوكت تريد تستلم بحثك بأي وقت وتتابع ويّانا عالواتساب</div>
        </div>
      </div>

      <button class="btn btn-blue" id="w2b-next">راجع طلبك</button>
      </div>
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
      <h1 class="h1" style="font-size:23px;">المتابعة والمرفقات</h1>
      <p class="sub" style="margin-bottom:14px;">اكتب رقم واتساب للمتابعة. باقي الحقول تكدر تخليها فارغة.</p>

      <div class="card">
        <div class="field">
          <label for="w-phone3">رقم واتساب للمتابعة *</label>
          <input id="w-phone3" type="tel" autocomplete="tel" class="input ltr" value="${esc(w.whatsapp_phone)}" placeholder="07xxxxxxxxx" />
        </div>
      </div>

      <div class="card">
        <div class="field">
          <label>اختار الصفحات الإضافية حسب قسمك</label>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">
            <button type="button" class="toggle-pill ${w.include_quran ? "active" : ""}" data-tog="include_quran" aria-pressed="${w.include_quran}">${icon(w.include_quran ? "check-circle" : "circle")} الآية القرآنية</button>
            <button type="button" class="toggle-pill ${w.include_dedication ? "active" : ""}" data-tog="include_dedication" aria-pressed="${w.include_dedication}">${icon(w.include_dedication ? "check-circle" : "circle")} الإهداء</button>
            <button type="button" class="toggle-pill ${w.include_supervisor_ack ? "active" : ""}" data-tog="include_supervisor_ack" aria-pressed="${w.include_supervisor_ack}">${icon(w.include_supervisor_ack ? "check-circle" : "circle")} إقرار المشرف</button>
            <button type="button" class="toggle-pill ${w.include_arabic_abstract ? "active" : ""}" data-tog="include_arabic_abstract" aria-pressed="${w.include_arabic_abstract}">${icon(w.include_arabic_abstract ? "check-circle" : "circle")} المستخلص العربي</button>
            <button type="button" class="toggle-pill ${w.include_english_abstract ? "active" : ""}" data-tog="include_english_abstract" aria-pressed="${w.include_english_abstract}">${icon(w.include_english_abstract ? "check-circle" : "circle")} Abstract وغلاف إنجليزي</button>
          </div>
        </div>

        <div class="field">
          <p class="upload-field-title" id="w-file-title">دليل القسم أو خطة المشرف (اختياري)</p>
          <label class="dropzone" for="w-file-input" style="display:block;">
            <div class="dropzone-ico">${icon("upload")}</div>
            <div style="font-weight:700;font-size:13px;">
              ${w.attachmentName ? `${icon("check")} اخترت: ${esc(w.attachmentName)}` : "اختار ملف PDF أو Word أو صورة"}
            </div>
            <div style="font-size:11.5px;color:var(--ink-3);margin-top:2px;">الباحث يستلم المرفق ويّا الطلب.</div>
          </label>
          <input id="w-file-input" type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" class="student-file-picker" aria-labelledby="w-file-title" />
        </div>

        <div class="field">
          <label for="w-quran">الآية القرآنية (إذا عندك آية معيّنة)</label>
          <input id="w-quran" class="input" value="${esc(w.quran_verse)}" placeholder="اكتب الآية أو السورة ورقمها. تكدر تخليها فارغة" />
        </div>

        <div class="field">
          <label for="w-notes3">ملاحظات للباحث (اختياري)</label>
          <textarea id="w-notes3" class="textarea" placeholder="إذا المشرف طلب تفاصيل معيّنة، اكتبها هنانا">${esc(w.notes)}</textarea>
        </div>
      </div>

      <button class="btn btn-blue" id="w3-next">راجع طلبك</button>
    </div>
  `;
}

// SCREEN 07: WIZARD STEP 4 (Review & Submit)
function renderWizard4() {
  const w = state.wizard;
  const isQuick = w.submission_mode === "quick";
  const backTarget = isQuick ? "wizard-2b" : "wizard-3";
  return `
    ${renderTopbar({ title: isQuick ? "تقديم سريع · 3 من 3" : "الخطوة 4 من 4", backScreen: backTarget, backLabel: "السابق", guideKey: "wizard-4" })}
    <div class="page-pad">
      <div class="step-bar${isQuick ? " three" : ""}">${'<div class="step-seg done"></div>'.repeat(isQuick ? 3 : 4)}</div>
      <h1 class="h1" style="font-size:23px;margin-bottom:12px;">راجع طلبك</h1>

      <div class="card">
        <div class="row-between" style="margin-bottom:6px;">
          <span style="font-weight:800;font-size:13.5px;">بيانات الغلاف</span>
          <button class="back-btn" data-go="wizard-1">تعديل</button>
        </div>
        <div style="font-size:12.5px;color:var(--ink-2);line-height:1.7;">
          <div>${esc(w.university)} • ${esc(w.college || "—")} • ${esc(w.department || w.discipline)}</div>
          <div>${w.participant_names.some((name) => name.trim()) ? "أسماء الطلاب" : "الطالب"}: <strong style="color:var(--ink);">${esc(formatStudentNames(w))}</strong> (${esc(w.stage)})</div>
          <div>المشرف: ${esc(w.supervisor_title)} ${esc(w.supervisor_name || "نضيفه بعدين")} | ${esc(w.graduation_year)}</div>
        </div>
      </div>

      <div class="card">
        <div class="row-between" style="margin-bottom:6px;">
          <span style="font-weight:800;font-size:13.5px;">${isQuick ? "تفاصيل التقديم السريع" : "تفاصيل البحث"}</span>
          <button class="back-btn" data-go="${isQuick ? "wizard-2b" : "wizard-2a"}">تعديل</button>
        </div>
        ${(() => {
          const activeRef = getActiveOrderReferralCode();
          const pricing = getOrderPricingSummary(w.price_iqd, Boolean(activeRef));
          return `
        <div style="font-size:12.5px;color:var(--ink-2);line-height:1.7;">
          <div>العنوان: <strong style="color:var(--ink);">${esc(w.title || "تقديم سريع: نقترح لك 3 عناوين")}</strong></div>
          <div>سعر البحث ${
            pricing.discount > 0
              ? `<span style="text-decoration:line-through;opacity:0.6;margin-inline-end:6px;">${fmtIQD(pricing.base)}</span><strong style="color:var(--emerald-ink);">${fmtIQD(pricing.final)}</strong>`
              : `<strong style="color:var(--emerald-ink);">${fmtIQD(pricing.base)}</strong>`
          }</div>
          <div>اللغة: ${esc(w.language)} • موعد الاستلام: ${esc(w.due_date || "بأي وقت تحدده")}</div>
          ${isQuick ? `<div>رقم واتساب: <bdi>${esc(w.whatsapp_phone)}</bdi></div>` : ""}
          ${w.attachmentName ? `<div>المرفق: ${icon("paperclip")} ${esc(w.attachmentName)}</div>` : ""}
        </div>
        ${
          activeRef && pricing.discount > 0
            ? `<div class="earn-ref-applied">
                <span>${icon("check")} تم تطبيق كود الدعوة <bdi class="mono" dir="ltr">${esc(activeRef)}</bdi> — خصم فوري <strong>${fmtIQD(pricing.discount)}</strong></span>
                ${state.wizard.applied_referral_code ? `<button type="button" class="back-btn" id="w4-ref-clear" style="font-size:11.5px;">إزالة</button>` : ""}
               </div>`
            : getReferralDiscountIQD() > 0
              ? `<div class="earn-ref-box">
                  <label for="w4-ref-input" style="font-size:12px;font-weight:700;color:var(--ink);display:block;margin-bottom:6px;">كود الدعوة لخصم ${fmtIQD(getReferralDiscountIQD())}</label>
                  <div class="row" style="gap:8px;">
                    <input id="w4-ref-input" class="input mono" dir="ltr" placeholder="مثال: B-001" spellcheck="false" autocapitalize="characters" style="flex:1;min-height:40px;" />
                    <button type="button" class="btn btn-sm btn-emerald" id="w4-ref-apply" style="width:auto;min-height:40px;padding:0 14px;">تطبيق</button>
                  </div>
                 </div>`
              : ""
        }`;
        })()}
      </div>

      <div class="card" style="background:var(--surface-soft);">
        <div style="font-weight:800;font-size:13px;margin-bottom:6px;">خطة البحث</div>
        <div style="font-size:12px;color:var(--ink-2);line-height:1.75;">
          <div>• الصفحات التمهيدية (الغلاف، الإهداء، الشكر، الفهرس)</div>
          <div>• <strong style="color:var(--ink);">المبحث الأول: منهجية البحث ومشكلته وأهدافه</strong></div>
          <div>• <strong style="color:var(--blue);">المباحث الرئيسية: محتوى البحث موثّق بمصادر علمية معتمدة</strong></div>
          <div>• المبحث الختامي: التحليل والنتائج والاستنتاجات والتوصيات</div>
          <div>• قائمة المصادر والملاحق مرتّبة حسب دليل القسم</div>
        </div>
      </div>

      <div class="card-dark">
        <h3 class="h3" style="color:#fff;">المتابعة والتسليم</h3>
        <p class="sub" style="margin:4px 0 14px;">من تدزّ الطلب تكدر تتابعه من «بحوثي». تدفع بعد معاينة البحث الكامل، والتعديلات مجانية لحد موافقة المشرف.</p>
        <button class="btn btn-emerald" id="w4-submit-btn">دزّ الطلب</button>
      </div>
    </div>
  `;
}

// SCREEN 08: THANK YOU
function renderThankYou() {
  const o = state.lastSubmittedOrder || state.orders[0];
  const code = o?.order_code || "RES-2026-NEW";
  const waMsg = `هلا بفريق بحثي، هذا رقم الطلب اللي قدّمته: ${code}. اسم الطالب: ${o?.student_names || state.profile?.full_name || ""}`;
  return `
    ${renderTopbar({ title: "تم استلام الطلب", backScreen: "home", backLabel: "الرئيسية", guideKey: "home" })}
    <div class="page-pad">
      <div class="card" style="text-align:center;padding:24px 16px;">
        <div class="confirmation-motion" aria-hidden="true">
          <strong>${icon("check")}</strong><i class="confirmation-spark"></i><i class="confirmation-spark"></i><i class="confirmation-spark"></i>
        </div>
        <span class="badge badge-indigo mono" style="font-size:12.5px;">${esc(code)}</span>
        <h1 class="h1" style="font-size:24px;margin-top:10px;">وصلنا طلبك</h1>
        <p class="sub" style="margin-top:6px;">احفظ رقم الطلب حتى تتابعه من «بحوثي».</p>
      </div>

      <div class="card">
        <h2 class="h3" style="margin-bottom:6px;">شنو يصير هسّه؟</h2>
        <p class="sub">نجهّز بحثك حسب الوقت اللي حددته${o?.due_date ? ` (<bdi class="mono">${esc(o.due_date)}</bdi>)` : ""}، ومن يجهز تلكى المعاينة في «بحوثي».</p>
      </div>

      <div class="stack-8">
        <button class="btn btn-blue" data-go="my-orders">افتح بحوثي</button>
        <a class="btn btn-soft-emerald" style="text-decoration:none;" target="_blank" rel="noopener" href="${getWhatsAppUrl(waMsg)}">${icon("whatsapp")} تابع طلبك عالواتساب</a>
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
          <div class="sub">شوف وين وصل كل طلب وافتح ملفاته من تجهز.</div>
        </div>
        <button class="pill-btn pill-btn-blue" data-go="wizard-1">${icon("plus")} طلب جديد</button>
      </div>

      ${
        state.orders.length === 0
          ? `<div class="card" style="text-align:center;padding:28px 16px;">
              <div class="orders-empty-icon">${icon("document")}</div>
              <h3 class="h3">بعد ما عندك بحوث</h3>
              <p class="sub" style="margin:6px 0 14px;">قدّم طلبك بدون دفع مسبق. من يجهز البحث، تطلعلك المعاينة هنانا.</p>
              <button class="btn btn-blue" data-go="wizard-1">${icon("plus")} قدّم أول طلب</button>
             </div>`
          : state.orders
              .map((o) => {
                const sm = STATUS_META[o.status] || { label: o.status, cls: "badge-blue" };
                const free = isFreeOrder(o);
                const canPreview = Boolean(getOrderPreviewPath(o) || (o.word_file_path && o.pdf_file_path));
                const canDownload = canDownloadOrder(o);
                return `
                  <div class="card">
                    <div class="row-between" style="margin-bottom:6px;">
                      <span class="badge badge-indigo mono">${esc(o.order_code)}</span>
                      <span class="badge ${sm.cls}">${esc(sm.label)}${sm.icon ? icon(sm.icon) : ""}</span>
                    </div>
                    ${free ? '<span class="badge badge-emerald">6 صفحات مجانية</span>' : ""}
                    <h3 class="h3">${esc(o.title)}</h3>
                    <div class="sub">${esc(o.university)} • ${free ? "6 صفحات مجانية" : fmtIQD(o.price_iqd)}</div>
                    ${
                      o.payment_status === "rejected"
                        ? `<div class="badge badge-red" style="margin-top:8px;">${icon("warning")} صورة الوصل مو واضحة. ارفعها مرة ثانية.</div>`
                        : ""
                    }
                    <div class="row" style="margin-top:12px;">
                      ${
                        free && canDownload
                          ? `<button class="btn btn-emerald btn-sm" data-download-free="${esc(o.id)}" data-format="word" ${o.word_file_path ? "" : "disabled"}>نزّل Word</button>
                            <button class="btn btn-outline btn-sm" data-download-free="${esc(o.id)}" data-format="pdf" ${o.pdf_file_path ? "" : "disabled"}>نزّل PDF</button>
                            <button class="btn btn-outline btn-sm" data-open-preview="${esc(o.id)}">تفاصيل الطلب</button>`
                          : canDownload
                          ? `<button class="btn btn-emerald btn-sm" data-open-unlocked="${o.id}">${free ? "نزّل الصفحات المجانية" : "افتح الملفات والتعديلات"}</button>`
                          : canPreview && !free
                          ? `<button class="btn btn-blue btn-sm" data-open-preview="${o.id}">${o.payment_status === "receipt_uploaded" ? "تابع الوصل" : "شوف المعاينة"}</button>`
                          : `<button class="btn btn-outline btn-sm" data-open-preview="${o.id}">شوف حالة الطلب</button>`
                      }
                    </div>
                    ${free ? `<button class="btn btn-blue btn-sm free-upgrade" data-upgrade-free="${esc(o.id)}">أكمل بحثك الكامل الآن</button>` : ""}
                  </div>`;
              })
              .join("")
      }
    </div>
  `;
}

function renderFreeOrder(order) {
  const delivered = canDownloadOrder(order);
  return `
    ${renderTopbar({ title: "6 صفحات مجانية", backScreen: "my-orders", backLabel: "بحوثي" })}
    <div class="page-pad">
      <div class="card stack-8">
        <div class="row-between"><span class="badge badge-emerald">6 صفحات مجانية</span><span class="badge badge-indigo mono">${esc(order.order_code)}</span></div>
        <h1 class="h2">${esc(order.title)}</h1>
        <p class="sub">${delivered ? "الباحث سلّم طلبك. نزّل ملفاتك مجاناً." : "الباحث دا يجهّز صفحاتك. من تجهز نبلّغك وتكدر تنزّلها مجاناً."}</p>
        ${delivered ? renderDownloadButtons(order) : ""}
      </div>
      <button class="btn btn-blue" data-upgrade-free="${esc(order.id)}">أكمل بحثك الكامل الآن</button>
    </div>`;
}

// SCREEN 09: PROTECTED PREVIEW
function renderPreview() {
  const o = getSelectedOrder();
  if (!o) return renderMyOrders();
  if (isFreeOrder(o)) return renderFreeOrder(o);
  const canPay = Boolean(o.word_file_path && o.pdf_file_path);
  const hasPreviewFile = Boolean(getOrderPreviewPath(o));
  const isReady = hasPreviewFile || canPay;
  const receiptPending = o.payment_status === "receipt_uploaded";
  const wm = `معاينة محمية • غير مدفوع • ${o.order_code} • ${state.profile?.email || ""}`;
  const ps = o.preview_summary || {};

  return `
    ${renderTopbar({ title: isReady ? "معاينة البحث" : "حالة الطلب", backScreen: "my-orders", backLabel: "بحوثي", guideKey: "preview" })}
    <div class="page-pad">
      ${
        isReady
          ? `<div class="card" style="background:var(--emerald-tint);border-color:color-mix(in srgb, var(--emerald) 30%, transparent);">
              <div style="font-weight:800;color:var(--ink);font-size:14px;">بحثك ${esc(o.order_code)} جاهز للمعاينة</div>
              <div style="font-size:12px;color:var(--emerald-ink);margin-top:2px;">${canPay ? "تصفّح البحث أدناه قبل الدفع." : "تصفّح البحث هسّه. الدفع يتاح من تجهز ملفات Word وPDF."}</div>
             </div>`
          : `<div class="card" style="background:var(--blue-tint);border-color:rgba(0,113,227,0.25);">
              <div style="font-weight:800;color:var(--blue);font-size:14px;">الباحث دا يجهّز طلبك ${esc(o.order_code)}</div>
              <div style="font-size:12px;color:var(--ink-2);margin-top:3px;">من يجهز البحث ويرفع الباحث ملفاته، تطلع المعاينة هنانا.</div>
             </div>`
      }

      ${
        receiptPending
          ? `<div class="card" style="background:var(--amber-tint);border-color:rgba(217,119,6,0.3);">
              <div style="font-weight:800;color:#92400E;">${icon("clock")} وصل الدفع قيد المراجعة</div>
              <div style="font-size:12px;color:#92400E;margin-top:2px;">من يتأكد الباحث من الوصل، تكدر تنزّل Word وPDF.</div>
             </div>`
          : o.payment_status === "rejected"
          ? `<div class="card" style="background:var(--red-tint);border-color:rgba(255,74,90,0.3);">
              <div style="font-weight:800;color:#C91D32;">${icon("warning")} ارفع صورة الوصل مرة ثانية</div>
              <div style="font-size:12px;color:#C91D32;margin-top:2px;">خلّي المبلغ وتاريخ التحويل واضحين بالصورة الجديدة.</div>
             </div>`
          : ""
      }

      ${isReady ? `<div class="badge badge-red" style="width:100%;justify-content:center;padding:7px;margin-bottom:10px;">
        ${icon("lock")} معاينة محمية · التنزيل يفتح بعد تأكيد الدفع
      </div>

      <div class="protected-doc-wrap">
        <div class="watermark-layer" aria-hidden="true">
          <div class="watermark-line">${esc(wm)}</div>
          <div class="watermark-line">معاينة محمية • غير مدفوع • ${esc(o.order_code)}</div>
          <div class="watermark-line">معاينة محمية • منصة بحثي • ${esc(o.order_code)}</div>
          <div class="watermark-line">${esc(wm)}</div>
        </div>

        <div style="position:relative;z-index:2;">
          <div style="text-align:center;border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:12px;">
            <div style="font-size:11.5px;color:var(--ink-2);">${esc(o.university)} • ${esc(o.college || "")} • ${esc(o.department || o.discipline)}</div>
            <h2 class="h2" style="font-size:17px;margin:6px 0;">${esc(o.title)}</h2>
            <div style="font-size:12px;color:var(--ink-2);">إعداد: ${esc(o.student_names)} | إشراف: ${esc(o.supervisor_title || "")} ${esc(o.supervisor_name || "—")}</div>
          </div>

          ${hasPreviewFile ? `<div id="pdf-preview-container" class="pdf-preview-container" aria-label="تقليب صفحات البحث">
            <p class="sub" role="status">دا نجهّز صفحات المعاينة…</p>
          </div>` : ""}

          <details class="preview-summary" ${hasPreviewFile ? "" : "open"}>
            <summary style="font-weight:700;cursor:pointer;margin-bottom:8px;">ملخّص المباحث</summary>
            <div class="stack-12" style="font-size:12.5px;line-height:1.75;color:#2C2C2E;">
            <div>
              <div style="font-weight:800;color:var(--ink);margin-bottom:3px;">المبحث الأول: منهجية البحث</div>
              <p>${esc(ps.ch1 || `تتمثل مشكلة البحث في دراسة «${o.title}» من خلال تحديد أهداف البحث وأهميته العلمية واختبار الفرضيات المعتمدة وفق ${o.methodology || "المنهج العلمي المعتمد"} لطلبة الدراسات الأولية.`)}</p>
            </div>
            <div>
              <div style="font-weight:800;color:var(--ink);margin-bottom:3px;">المبحث الثاني: المحور الرئيسي للدراسة (مع التوثيق)</div>
              <p>${esc(ps.ch2 || `يتناول هذا المبحث التأصيل المفاهيمي والعلمي لمتغيرات الدراسة بالاعتماد على أحدث الكتب والرسائل الجامعية والدوريات المحكّمة الموثّقة وفق أصول البحث العلمي.`)}</p>
            </div>
            <div>
              <div style="font-weight:800;color:var(--ink);margin-bottom:3px;">المبحث الثالث: التحليل والنتائج والتوصيات</div>
              <p>${esc(ps.ch3 || `يعرض هذا المبحث مناقشة المحاور والنتائج والاستنتاجات والتوصيات العلمية وقائمة المصادر المرتبة حسب الأصول الأكاديمية.`)}</p>
            </div>
            </div>
          </details>
        </div>
      </div>

      ` : ""}

      <div class="card-dark" style="margin-top:12px;">
        <div class="row-between" style="margin-bottom:10px;">
          <span style="font-size:12.5px;color:#A1A1A6;">سعر البحث ويّا التعديل المجاني</span>
          <span style="font-size:18px;font-weight:800;color:var(--emerald);">${fmtIQD(o.price_iqd)}</span>
        </div>
        <button class="btn btn-blue" id="preview-go-pay" ${!canPay ? "disabled" : ""}>
          ${receiptPending ? "شوف تفاصيل الدفع" : o.payment_status === "rejected" ? "ارفع الوصل من جديد" : canPay ? "شوف الباركود وادفع" : "تكدر تدفع من تجهز الصيغتين"}
        </button>
        <button class="btn btn-sm" style="margin-top:8px;background:rgba(255,255,255,0.10);color:#fff;" id="preview-free-rev">
          اطلب تعديل مجاني ${icon("edit")}
        </button>
      </div>
    </div>
  `;
}

// SCREEN 10: QR PAYMENT & RECEIPT UPLOAD
function renderPayment() {
  const o = getSelectedOrder();
  if (!o) return renderMyOrders();
  if (isFreeOrder(o)) return renderFreeOrder(o);
  const ps = state.paymentSettings;
  if (o.payment_status === "receipt_uploaded") {
    return `
      ${renderTopbar({ title: "وصل الدفع", backScreen: "preview", backLabel: "المعاينة", guideKey: "payment" })}
      <div class="page-pad">
        <div class="card stack-8">
          <h1 class="h1">الوصل قيد المراجعة</h1>
          <p class="sub">وصلنا وصل الدفع للطلب <bdi class="mono">${esc(o.order_code)}</bdi>. من يتأكّد الدفع، تنفتح ملفات البحث بحسابك.</p>
          <button type="button" class="btn btn-blue" data-go="my-orders">تابع الطلب من بحوثي</button>
        </div>
      </div>`;
  }

  return `
    ${renderTopbar({ title: "الدفع الآمن", backScreen: "preview", backLabel: "المعاينة", guideKey: "payment" })}
    <div class="page-pad">
      <h1 class="h1" style="font-size:23px;">ادفع وارفع الوصل</h1>
      <p class="sub" style="margin-bottom:14px;">امسح الباركود وحوّل المبلغ، وبعدين ارفع صورة الوصل.</p>

      <div class="qr-card">
        <div style="font-size:26px;font-weight:800;color:var(--emerald);">${fmtIQD(o.price_iqd)}</div>
        <div style="font-size:12px;color:#A1A1A6;margin-top:2px;">المبلغ المطلوب (<span class="mono">${esc(o.order_code)}</span>)</div>
        <div class="qr-frame">
          ${ps.qr_image_url ? `<img src="${esc(ps.qr_image_url)}" alt="باركود الدفع" />` : generateFallbackQrSvg("بحثي")}
        </div>
        <div style="font-size:12px;color:#58A6FF;font-weight:700;">${esc(ps.payment_methods_label)}</div>
        <div style="font-size:13px;font-weight:700;margin-top:3px;">${esc(ps.account_name)}</div>
        <div class="row" style="justify-content:center;margin-top:8px;">
          <span class="badge badge-dark mono" style="font-size:13px;padding:6px 12px;">${esc(ps.wallet_number)}</span>
          <button class="pill-btn pill-btn-ghost-dark" id="copy-wallet-btn">انسخ الرقم</button>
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
          <p class="upload-field-title" id="receipt-file-title">رفع صورة وصل الدفع *</p>
          <label class="dropzone" for="receipt-file" style="display:block;">
            <div class="dropzone-ico">${icon("upload")}</div>
            <div id="receipt-file-label" aria-live="polite" style="font-weight:700;font-size:13px;">اختار صورة الوصل من جهازك</div>
            <div id="receipt-file-hint" style="font-size:11.5px;color:var(--ink-3);margin-top:2px;">خلّي المبلغ وتاريخ التحويل واضحين بالصورة.</div>
            <img id="receipt-preview-img" class="hidden" style="max-height:150px;margin:10px auto 0;border-radius:10px;display:block;" alt="معاينة الوصل" />
          </label>
          <input id="receipt-file" type="file" accept="image/*" required class="student-file-picker"
            aria-labelledby="receipt-file-title" aria-describedby="receipt-file-hint"
            data-feedback-required="اختار صورة الوصل بالبداية" />
        </div>
        <div class="field">
          <label for="pay-ref">رقم العملية أو اسم المحوّل (اختياري)</label>
          <input id="pay-ref" class="input" placeholder="مثال: حوالة #88412 أو اسم الحساب المحوّل منه" />
        </div>
        <button type="submit" id="receipt-submit-btn" class="btn btn-blue">دزّ وصل الدفع</button>
        <p class="sub receipt-upload-status" id="receipt-upload-status" role="status"></p>
      </form>
    </div>
  `;
}

// SCREEN 11: UNLOCKED DOWNLOAD + FREE REVISION
function renderDownloadButtons(o) {
  return `
    <button class="btn btn-blue" id="dl-word-btn" ${o.word_file_path ? "" : "disabled"}>${o.word_file_path ? `${icon("download")} نزّل ملف Word (.docx)` : "ملف Word غير متاح حالياً"}</button>
    <button class="btn btn-dark" id="dl-pdf-btn" ${o.pdf_file_path ? "" : "disabled"}>${o.pdf_file_path ? `${icon("download")} نزّل نسخة PDF للطباعة` : "ملف PDF غير متاح حالياً"}</button>`;
}

function renderOrderUnlocked() {
  const o = getSelectedOrder();
  if (!o) return renderMyOrders();
  if (isFreeOrder(o)) return renderFreeOrder(o);

  return `
    ${renderTopbar({ showHomeActions: true, guideKey: "order-unlocked" })}
    <div class="page-pad">
      <div class="card" style="background:var(--emerald-tint);border-color:color-mix(in srgb, var(--emerald) 35%, transparent);">
        <h1 class="h3" style="color:var(--ink);">تأكّد الدفع</h1>
        <div style="font-size:12px;color:var(--emerald-ink);margin-top:2px;">ملفات الطلب ${esc(o.order_code)}</div>
      </div>

      <div class="card">
        <div class="row-between" style="margin-bottom:8px;">
          <span class="badge badge-indigo mono">${esc(o.order_code)}</span>
          <span class="badge badge-emerald">مدفوع • التنزيل مفتوح ${icon("check")}</span>
        </div>
        <h2 class="h2" style="font-size:18px;">${esc(o.title)}</h2>

        <div class="stack-8">
          ${renderDownloadButtons(o)}
          <button class="btn btn-soft-blue" id="unlocked-rev-btn">اطلب تعديل مجاني ${icon("edit")}</button>
        </div>
        <div style="text-align:center;font-size:11.5px;color:var(--ink-2);margin-top:8px;">
          التعديل يبقى مجاني حتى بعد الاستلام، لحد ما يكتمل بحثك.
        </div>
      </div>

      <div class="card-dark">
        <span class="badge badge-emerald">اربح ويّانا 20%</span>
        <h3 class="h3" style="color:#fff;margin-top:8px;">هديّة لزملائك وربح 20% إلك</h3>
        <p class="sub" style="margin:4px 0 12px;">زميلك يحصل خصم فوري ${fmtIQD(getReferralDiscountIQD())} بكودك، وإنت يوصلك 20% كاش أول ما يدفع طلبه.</p>
        <button class="btn btn-emerald" data-go="earn">شوف كود دعوتك</button>
      </div>
    </div>
  `;
}

// SCREEN 12: EARN 20% IQD PARTNERS (DUAL-SIDED REWARD: FRIEND DISCOUNT + 20% CASH)
function renderEarn() {
  const pt = state.partner || {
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
  const friendDiscount = getReferralDiscountIQD();
  const pct = Math.min(100, Math.round((pt.paid_referrals_count / target) * 100));
  const code = getReferralCode();
  const refUrl = code ? getReferralLink(code) : "";
  const shareText = friendDiscount > 0
    ? `هلا، جرب منصة بحثي لبحث التخرّج — تشوف بحثك كامل بالمعاينة قبل لا تدفع، وبكودي (${code}) تحصل خصم فوري ${fmtIQD(friendDiscount)} على بحثك:\n${refUrl}`
    : `استخدم كودي (${code}) ببحثي. فريق مختص يجهّز بحث تخرّجك وتشوفه قبل لا تدفع:\n${refUrl}`;
  const groupTemplate = friendDiscount > 0
    ? `السلام عليكم شباب 👋\nإذا أحد محتار ببحث التخرّج أو يريد يرتّب تقرير جامعي جاهز، جربوا منصة بحثي — الحلو بيهم تگدر تشوف البحث كامل بالمعاينة قبل لا تدفع دينار، وتعديلات المشرف مجانية.\nاستخدموا كودي (${code}) حتى تحصلون خصم فوري ${fmtIQD(friendDiscount)} على البحث:\n${refUrl}`
    : `السلام عليكم شباب 👋\nإذا أحد محتاج بحث تخرّج أو تقرير جامعي مرتّب، جربوا منصة بحثي — تشوف بحثك كامل قبل لا تدفع.\nكودي (${code}):\n${refUrl}`;
  const copyButtons = code ? `
    <div class="row flick-referral-actions">
      <button type="button" class="pill-btn pill-btn-emerald" data-copy-ref="code">انسخ الكود</button>
      <button type="button" class="pill-btn pill-btn-emerald" data-copy-ref="link">انسخ الرابط</button>
    </div>` : "";
  const shareButtons = code ? `
    <div class="grid-2">
      <a class="btn btn-sm" style="background:var(--emerald);color:var(--dark);text-decoration:none;" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(shareText)}">شارك عالواتساب</a>
      <a class="btn btn-sm" style="background:#2AABEE;color:#fff;text-decoration:none;" target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(refUrl)}&text=${encodeURIComponent(shareText)}">شارك بالتليجرام</a>
    </div>` : "";

  return `
    ${renderTopbar({ title: "اربح ويّانا 20%", backScreen: "home", backLabel: "الرئيسية", guideKey: "earn" })}
    <div class="page-pad">
      ${renderFlickCard("earn-card", "رصيد الدعوات", `
        <span class="badge badge-emerald" id="earn-card-title">${
          friendDiscount > 0
            ? `خصم ${fmtIQD(friendDiscount)} لصديقك + أرباح 20% إلك`
            : "اربح ويّانا 20% بالدينار العراقي"
        }</span>
        <div style="font-size:12px;color:#A1A1A6;margin-top:10px;">رصيدك المتاح للسحب (د.ع)</div>
        <div style="font-size:32px;font-weight:800;color:#fff;margin-top:2px;">${fmtIQD(pt.available_iqd)}</div>
        ${pt.pending_payout_iqd > 0 ? `<div style="font-size:11.5px;color:#FBBF24;">دا يتحوّل: ${fmtIQD(pt.pending_payout_iqd)}</div>` : ""}

        ${friendDiscount > 0 ? `
        <div class="earn-dual-grid">
          <div class="earn-dual-tile">
            <span class="earn-dual-label">هديّة لزميلك</span>
            <strong class="earn-dual-val">خصم ${fmtIQD(friendDiscount)}</strong>
          </div>
          <div class="earn-dual-tile">
            <span class="earn-dual-label">ربحك الكاش</span>
            <strong class="earn-dual-val">20% من طلبه</strong>
          </div>
        </div>` : ""}

        <div class="progress-track" style="margin:12px 0 6px;"><div class="progress-fill" style="width:${pct}%;"></div></div>
        <div style="font-size:11.5px;color:#D1D1D6;margin-bottom:14px;">
          ${pt.paid_referrals_count} من ${target} زملاء دفعوا طلباتهم من رابطك (${pct}%)
        </div>

        <div class="row-between" style="background:rgba(255,255,255,0.08);border-radius:12px;padding:10px 12px;margin-bottom:10px;">
          <div>
            <div style="font-size:11px;color:#A1A1A6;">كود دعوتك</div>
            <bdi class="mono" dir="ltr" style="font-size:16px;font-weight:800;color:var(--emerald);">${esc(code || "—")}</bdi>
          </div>
          ${copyButtons}
        </div>

        ${shareButtons}
      `, `
        <div class="flick-referral-code">
          <span class="sub">كود دعوتك</span>
          <strong><bdi class="mono" dir="ltr">${esc(code || "—")}</bdi></strong>
          <span class="sub">${
            friendDiscount > 0
              ? `زميلك يحصل خصم ${fmtIQD(friendDiscount)} وإنت تربح 20% كاش`
              : `${pt.paid_referrals_count} من ${target} زملاء دفعوا طلباتهم من رابطك (${pct}%)`
          }</span>
        </div>
        ${copyButtons}
        ${shareButtons}
      `)}

      <div class="card">
        <div class="row-between" style="margin-bottom:10px;">
          <h3 class="h3">شلون تشتغل الدعوات؟</h3>
        </div>
        <div class="earn-steps">
          <div class="earn-step">
            <span class="earn-step-num">1</span>
            <div><strong>شارك كودك ويّا زميلك</strong></div>
          </div>
          <div class="earn-step">
            <span class="earn-step-num">2</span>
            <div><strong>زميلك يستخدم كودك عند الطلب</strong>${friendDiscount > 0 ? `<div class="sub">يحصل على خصم ${fmtIQD(friendDiscount)} على بحثه.</div>` : ""}</div>
          </div>
          <div class="earn-step">
            <span class="earn-step-num">3</span>
            <div><strong>يوصلك 20% كاش بحسابك</strong><div class="sub">تنضاف العمولة من يدفع زميلك طلبه.</div></div>
          </div>
        </div>
        ${code ? `
        <div class="earn-template-box">
          <div class="row-between" style="margin-bottom:6px;">
            <span style="font-size:12px;font-weight:800;color:var(--ink);">رسالة جاهزة للمشاركة</span>
            <button type="button" class="pill-btn pill-btn-blue" id="copy-earn-template-btn" data-template="${esc(groupTemplate)}">انسخ الرسالة</button>
          </div>
          <p class="earn-template-text">${esc(groupTemplate)}</p>
        </div>` : ""}
      </div>

      <form id="payout-form" class="card">
        <h3 class="h3" style="margin-bottom:10px;">اسحب أرباحك</h3>
        <div class="grid-4" style="margin-bottom:12px;">
          ${PAYOUT_METHODS.map(
            (m) => `<button type="button" class="choice-chip ${pt.payout_method === m.id ? "active" : ""}" style="padding:8px 4px;font-size:11.5px;" data-pmethod="${m.id}">${m.label}</button>`
          ).join("")}
        </div>
        <div class="field">
          <label for="payout-acc">رقم المحفظة أو البطاقة</label>
          <input id="payout-acc" class="input ltr" value="${esc(pt.payout_account || state.profile?.phone || "")}" placeholder="07xxxxxxxxx" />
        </div>
        <button type="submit" id="payout-submit-btn" class="btn ${pt.available_iqd >= minPayout ? "btn-emerald" : "btn-outline"}" ${pt.available_iqd < minPayout ? "disabled" : ""}>
          ${
            pt.available_iqd >= minPayout
              ? `اسحب ${fmtIQD(pt.available_iqd)} ${icon("check")}`
              : `تكدر تسحب من يوصل رصيدك لـ ${fmtIQD(minPayout)}`
          }
        </button>
      </form>

      <div class="card">
        <h3 class="h3" style="margin-bottom:8px;">سجل أرباحك</h3>
        ${
          pt.commissions.length === 0
            ? `<div style="text-align:center;padding:12px 6px;color:var(--ink-2);font-size:12.5px;">
                <div style="font-weight:700;color:var(--ink);margin-bottom:4px;">بعد ما عندك أرباح</div>
                تظهر أرباح الدعوات هنانا من يدفع زملاؤك طلباتهم.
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
                    <div style="font-weight:800;color:var(--emerald-ink);">+${fmtIQD(c.commission_iqd)}</div>
                    <span class="badge ${c.status === "earned" ? "badge-emerald" : c.status === "paid_out" ? "badge-blue" : "badge-amber"}">
                      ${c.status === "earned" ? "متاح للسحب" : c.status === "paid_out" ? "تحوّل المبلغ" : "بعده ما اندفع"}${c.status === "earned" || c.status === "paid_out" ? icon("check") : ""}
                    </span>
                  </div>
                </div>`
                )
                .join("")}</div>`
        }
      </div>
    </div>
  `;
}

// SCREEN: MY REPORTS (DEDICATED AUTHENTICATED REPORT SERVICE SECTION)
function renderMyReports() {
  const reports = state.myReports || [];
  const svc = getReportServiceOffering();
  const fmtReportDate = (iso) => {
    if (!iso) return "";
    try {
      return new Intl.DateTimeFormat("ar-IQ", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
    } catch {
      return "";
    }
  };

  return `
    ${renderTopbar({ showHomeActions: true, guideKey: "my-reports" })}
    <div class="page-pad">
      <h1 class="h1" style="font-size:23px;margin-bottom:4px;">تقاريري</h1>
      <p class="sub" style="margin-bottom:14px;">سوّي تقرير جديد بغلاف جامعي جاهز أو ارجع عدّل تقاريرك المحفوظة.</p>

      <article class="card home-free-card" style="margin-bottom:14px;">
        <div class="row-between" style="margin-bottom:6px;">
          <span class="badge badge-emerald">غلاف وترتيب فوري · مجاناً</span>
          <span class="sub" style="margin:0;font-size:11.5px;">PDF و Word</span>
        </div>
        <h2 class="h3" style="font-size:17px;">${esc(svc?.title_ar || "سوّي تقريرك بغلاف جامعي جاهز")}</h2>
        <p class="sub" style="margin:5px 0 12px;">الصق نص التقرير، اكتب بيانات الغلاف، ونزّله.</p>
        <div class="stack-8">
          <button type="button" class="btn btn-blue" data-go="new-report">${icon("plus")} سوّي تقرير جديد</button>
          ${hasReportDraft() ? '<button type="button" class="btn btn-outline" data-go="resume-report">كمّل مسودتك</button>' : ""}
        </div>
      </article>

      <div class="row-between" style="margin-bottom:10px;">
        <h2 class="h3">تقاريرك المحفوظة</h2>
        <span class="sub tabular-num" style="margin:0;">${reports.length} تقرير</span>
      </div>

      ${reports.length === 0
        ? `<div class="card" style="text-align:center;padding:22px 16px;">
            <div style="font-weight:800;font-size:15px;margin-bottom:6px;">بعد ما عندك تقارير محفوظة</div>
            <p class="sub" style="margin-bottom:14px;">من تحفظ PDF أو تنزّل Word، ينحفظ التقرير بحسابك حتى ترجع تعدّل عليه.</p>
          </div>`
        : `<div class="stack-8">
            ${reports.map((r) => `
              <article class="card" style="margin-bottom:0;">
                <div class="row-between" style="gap:8px;margin-bottom:6px;">
                  <span class="badge ${r.export_format === "docx" ? "badge-emerald" : "badge-blue"}">${r.export_format === "docx" ? "Word" : "PDF"}</span>
                  <span class="sub mono" style="margin:0;font-size:11.5px;">${esc(r.report_code)}</span>
                </div>
                <h3 class="h3" style="font-size:15.5px;margin-bottom:2px;">${esc(r.title_ar)}</h3>
                ${r.title_en ? `<div class="sub ltr" style="text-align:right;margin-bottom:4px;">${esc(r.title_en)}</div>` : ""}
                <div class="sub" style="margin-bottom:10px;">
                  ${esc(r.university_college || "غلاف جامعي")} · ${Number(r.pages_count || 1)} صفحات · ${esc(fmtReportDate(r.created_at))}
                </div>
                <button type="button" class="btn btn-outline" data-open-student-report="${esc(r.id)}">
                  ${icon("edit")} افتح وعدّل التقرير
                </button>
              </article>
            `).join("")}
          </div>`}
    </div>
  `;
}

// ============================================================================
// 9. RENDER & EVENT WIRING
// ============================================================================
let unmountDueDatePicker;

function render() {
  if (state.screen !== "home" || !state.user) activeServiceTip = null;
  if (!state.user) clearIslandTasks();
  const root = document.getElementById("screen-root");
  inlineReportResize?.disconnect();
  inlineReportResize = undefined;
  const landingCalculator = root.querySelector(".landing-calc-details");
  if (landingCalculator) state.landingCalc.open = landingCalculator.open;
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
    "free-6pages": renderFreeRequest,
    "thank-you": renderThankYou,
    "my-orders": renderMyOrders,
    "my-reports": renderMyReports,
    preview: renderPreview,
    payment: renderPayment,
    "order-unlocked": renderOrderUnlocked,
    earn: renderEarn,
    "report-studio": () => {
      if (!state.user) return renderAuth();
      setReportStudioContext({
        supabase,
        user: state.user,
        profile: state.profile,
        settings: state.reportStudioSettings,
      });
      return renderReportStudio({
        renderTopbar: (opts) => renderTopbar({
          ...opts,
          backScreen: "my-reports",
          backLabel: "تقاريري",
        }),
      });
    },
  };
  window.bahthiMotion?.clearScreen();
  unmountReportStudio();
  unmountDueDatePicker?.();
  unmountDueDatePicker = null;
  root.innerHTML = (views[state.screen] || renderLanding)();
  if (state.screen === "report-studio" && state.user) {
    mountReportStudio(root, render);
  }
  mountFlickCards(root);
  updateBottomNav();
  updatePreviewSecurity();
  bindEvents();
  if (state.screen === "wizard-2a") void hydrateDueDatePicker(root);
  mountSwipeTabs(root);
  window.bahthiMotion?.animateScreen(root, state.screen, welcomeBurst);
  hydrateProtectedPdfPreview();
}

async function hydrateDueDatePicker(root) {
  const input = root.querySelector("#w-due");
  const trigger = root.querySelector("#w-due-trigger");
  const dialog = root.querySelector("#w-due-dialog");
  if (!input || typeof dialog?.showModal !== "function" || !Element.prototype.attachShadow) return;

  let mountDueDatePicker;
  try {
    ({ mountDueDatePicker } = await import("./due-date-picker.js"));
  } catch {
    return;
  }
  if (!input.isConnected) return;

  const formatter = new Intl.DateTimeFormat("ar-IQ", {
    year: "numeric", month: "short", day: "numeric", calendar: "gregory", timeZone: "UTC",
  });
  const label = root.querySelector("#w-due-label");
  const value = root.querySelector("#w-due-value");
  const wheel = root.querySelector("#w-due-wheel");
  const updateLabel = () => {
    value.textContent = input.value ? formatter.format(new Date(`${input.value}T00:00:00Z`)) : "اختار تاريخ";
  };

  let draft;
  const close = () => dialog.close();
  const apply = (date) => {
    input.value = date;
    state.wizard.due_date = input.value;
    updateLabel();
    close();
  };

  trigger.onclick = () => {
    unmountDueDatePicker?.();
    unmountDueDatePicker = mountDueDatePicker(wheel, input.value, (date) => { draft = date; });
    dialog.showModal();
  };
  dialog.onclose = () => {
    if (!trigger.isConnected || dialog.open) return;
    unmountDueDatePicker?.();
    unmountDueDatePicker = null;
    trigger.focus({ preventScroll: true });
  };
  root.querySelector("#w-due-cancel").onclick = close;
  root.querySelector("#w-due-clear").onclick = () => apply("");
  root.querySelector("#w-due-apply").onclick = () => apply(draft);

  updateLabel();
  label.htmlFor = trigger.id;
  // Keep the native input available if the enhanced picker fails to load.
  trigger.hidden = false;
  if (document.activeElement === input) trigger.focus({ preventScroll: true });
  input.hidden = true;
}

let pdfPreview = null;

function clearPdfPreview() {
  if (!pdfPreview) return;
  const active = pdfPreview;
  pdfPreview = null;
  active.abort.abort();
  active.unmount?.();
  active.task?.destroy().catch(() => {});
}

async function hydrateProtectedPdfPreview() {
  const host = document.getElementById("pdf-preview-container");
  const order = host ? getSelectedOrder() : null;
  const path = getOrderPreviewPath(order);
  if (order && pdfPreview?.path === path && pdfPreview?.orderId === order.id) {
    host.replaceWith(pdfPreview.host);
    return;
  }
  clearPdfPreview();
  if (!host || !path) return;

  const preview = { host, path, orderId: order.id, abort: new AbortController(), task: null, unmount: null };
  pdfPreview = preview;
  const { signal } = preview.abort;
  try {
    const pdfjs = window.pdfjsLib;
    if (!pdfjs) throw new Error("PDF.js did not load");
    const [{ data: signed, error }, { mountPdfBook }] = await Promise.all([
      supabase.storage.from("previews").createSignedUrl(path, 300),
      import("./pdf-book.js"),
    ]);
    signal.throwIfAborted();
    if (error || !signed?.signedUrl) throw error || new Error("Preview file unavailable");
    pdfjs.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    preview.task = pdfjs.getDocument({ url: signed.signedUrl, isEvalSupported: false });
    const pdf = await preview.task.promise;
    signal.throwIfAborted();
    const watermark = ["معاينة • منصة بحثي", order.order_code, state.profile?.email].filter(Boolean).join(" • ");
    preview.unmount = mountPdfBook(host, pdf, watermark, signal);
    host.replaceChildren();
  } catch {
    if (signal.aborted) return;
    host.innerHTML = `<p class="sub" role="status">ما كدرنا نفتح المعاينة.</p>
      <button type="button" class="btn btn-outline btn-sm">حاول مرة ثانية</button>`;
    host.querySelector("button").onclick = () => {
      host.innerHTML = '<p class="sub" role="status">دا نجهّز صفحات المعاينة…</p>';
      clearPdfPreview();
      hydrateProtectedPdfPreview();
    };
    host.parentElement?.querySelector(".preview-summary")?.setAttribute("open", "");
  }
}

function bindEvents() {
  // Generic data-go, data-guide & theme toggle
  document.querySelectorAll("[data-go]").forEach((el) => {
    el.onclick = () => navigate(el.dataset.go);
  });
  const reportSample = document.querySelector(".report-inline-viewer");
  if (reportSample) mountLandingReportSample(reportSample);
  const landingHero = document.querySelector(".landing-hero");
  if (landingHero) mountLandingResearchSample(landingHero);
  document.querySelectorAll("[data-guide]").forEach((el) => {
    el.onclick = () => openInteractiveGuide(el.dataset.guide, el);
  });
  const nextTip = document.querySelector("[data-next-service-tip]");
  if (nextTip) nextTip.onclick = advanceServiceTip;
  const dismissTip = document.querySelector("[data-dismiss-service-tip]");
  if (dismissTip) dismissTip.onclick = () => {
    activeServiceTip = null;
    document.getElementById("service-assistant")?.remove();
    document.querySelector(".home-greeting")?.focus({ preventScroll: true });
  };
  document.querySelectorAll("[data-toggle-theme]").forEach((el) => {
    el.onclick = () => {
      setStudentTheme(studentTheme === "dark" ? "light" : "dark");
      render();
    };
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
  if (landLogin) landLogin.onclick = () => {
    state.pendingScreen = null;
    state.authTab = "login";
    navigate("auth");
  };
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
  const footOrder = document.getElementById("foot-order-btn");
  if (footOrder) footOrder.onclick = () => navigate("wizard-1");

  function bindLandingPriceCalc() {
    const host = document.getElementById("landing-price-calc");
    if (!host) return;
    host.querySelectorAll("[data-calc-pages]").forEach((btn) => {
      btn.onclick = () => {
        const val = btn.dataset.calcPages;
        state.landingCalc.pages = val === "custom" ? "custom" : Number(val);
        host.innerHTML = renderLandingPriceCalcInner();
        bindLandingPriceCalc();
      };
    });
    host.querySelectorAll("[data-calc-mode]").forEach((btn) => {
      btn.onclick = () => {
        state.landingCalc.mode = btn.dataset.calcMode === "quick" ? "quick" : "full";
        host.innerHTML = renderLandingPriceCalcInner();
        bindLandingPriceCalc();
      };
    });
    const refToggle = host.querySelector("[data-calc-ref]");
    if (refToggle) {
      refToggle.onclick = () => {
        state.landingCalc.hasReferral = !state.landingCalc.hasReferral;
        host.innerHTML = renderLandingPriceCalcInner();
        bindLandingPriceCalc();
      };
    }
    host.querySelectorAll("[data-go]").forEach((el) => {
      el.onclick = () => navigate(el.dataset.go);
    });
    const startBtn = host.querySelector("#landing-calc-start");
    if (startBtn) {
      startBtn.onclick = () => {
        selectWizardPackage(Number(startBtn.dataset.calcStartPages));
        state.wizard.submission_mode = startBtn.dataset.calcStartMode === "quick" ? "quick" : "full";
        navigate("wizard-1");
      };
    }
  }
  bindLandingPriceCalc();

  document.querySelectorAll("[data-pick-pkg]").forEach((button) => {
    button.onclick = () => {
      selectWizardPackage(Number(button.dataset.pickPkg));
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
        if (intendedScreen === "wizard-1") {
          sessionStorage.setItem(GOOGLE_RETURN_PACKAGE_KEY, String(state.wizard.pages_count));
        }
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
        takeGoogleReturn();
        googleButton.disabled = false;
        feedback.error(googleButton, "ما كدرنا نفتح تسجيل Google. جرّب مرة ثانية أو استخدم بريدك.", () => googleButton.click());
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
          feedback.error(btn, "ما كدرنا نسوّي الحساب. راجع بياناتك، وإذا عندك حساب ادخل بيه.", () => authForm.requestSubmit(btn));
          btn.disabled = false;
          return;
        }
        if (data.session) {
          state.user = data.session.user;
          await loadUserData();
          setupRealtime();
          navigateAfterAuth();
          feedback.success(document.querySelector("#screen-root .topbar"), "حسابك جاهز. هلا بيك ببحثي!");
        } else {
          if (["free-6pages", "new-report"].includes(state.pendingScreen)) {
            try { sessionStorage.setItem(GOOGLE_RETURN_SCREEN_KEY, state.pendingScreen); } catch {}
          }
          state.authTab = "login";
          render();
          feedback.info(document.getElementById("auth-submit-btn"), "سوّينا حسابك. أكّد بريدك من الرابط اللي دزّيناه، وبعدين ادخل.");
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          if (feedback.isServiceError(error)) {
            feedback.error(btn, "ما كدرنا نتّصل. جرّب تدخل مرة ثانية.", () => authForm.requestSubmit(btn));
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
        feedback.success(document.querySelector("#screen-root .topbar"), "هلا بيك مرّة ثانية ببحثي");
      }
    };
  }

  const saveFields = (fields) => {
    for (const [key, id] of Object.entries(fields)) {
      state.wizard[key] = document.getElementById(id).value.trim();
    }
  };

  const studentNames = document.querySelector("[data-student-names]");
  if (studentNames) bindStudentNames(studentNames);

  // WIZARD 1
  const primaryStudent = document.getElementById("w-stu");
  const saveCoverNames = () => {
    state.wizard.student_names = primaryStudent.value.trim();
    state.wizard.participant_names = readParticipantNames(studentNames);
  };
  if (primaryStudent) studentNames.addEventListener("input", saveCoverNames);
  const saveCover = () => {
    saveFields({
      university: "w-uni", college: "w-col", department: "w-dept",
      supervisor_title: "w-sup-title", supervisor_name: "w-sup-name", stage: "w-stage",
      graduation_year: "w-gyear", academic_year: "w-ayear",
    });
    saveCoverNames();
  };
  document.querySelectorAll("[data-disc]").forEach((b) => {
    b.onclick = () => { saveCover(); state.wizard.discipline = b.dataset.disc; render(); };
  });
  const saveW1 = () => {
    saveCover();
    if (!state.wizard.university || !state.wizard.student_names) {
      feedback.fields([
        [!state.wizard.university && document.getElementById("w-uni"), "اكتب اسم جامعتك"],
        [!state.wizard.student_names && document.getElementById("w-stu"), "اكتب اسمك"],
      ]);
      return false;
    }
    return true;
  };
  const w1Full = document.getElementById("w1-next-full");
  if (w1Full) w1Full.onclick = () => { if (saveW1()) { state.wizard.submission_mode = "full"; navigate("wizard-2a"); } };
  const w1Quick = document.getElementById("w1-next-quick");
  if (w1Quick) w1Quick.onclick = () => { if (saveW1()) { state.wizard.submission_mode = "quick"; navigate("wizard-2b"); } };
  const w1Free = document.getElementById("w1-next-free");
  if (w1Free) w1Free.onclick = () => { saveCover(); navigate("free-6pages"); };

  const freeForm = document.getElementById("free-request-form");
  if (freeForm) {
    const saveDraft = () => {
      state.freeDraft = {
        ...Object.fromEntries(new FormData(freeForm)),
        participant_names: readParticipantNames(freeForm),
      };
    };
    freeForm.addEventListener("input", saveDraft);
    document.getElementById("free-verse-preset").onchange = (event) => {
      if (event.target.value) document.getElementById("free-verse").value = event.target.value;
      saveDraft();
    };
    freeForm.onsubmit = (event) => { event.preventDefault(); submitFreeRequest(freeForm); };
  }
  document.querySelectorAll("[data-upgrade-free]").forEach((button) => {
    button.onclick = () => {
      const order = state.orders.find((item) => item.id === button.dataset.upgradeFree && isFreeOrder(item));
      if (order) upgradeFreeOrder(order);
    };
  });

  // WIZARD MODE SWITCHER (2A <-> 2B)
  document.querySelectorAll("[data-mode]").forEach((b) => {
    b.onclick = () => {
      state.wizard.submission_mode = b.dataset.mode;
      navigate(b.dataset.mode === "quick" ? "wizard-2b" : "wizard-2a");
    };
  });

  // WIZARD 2A
  const saveResearchDetails = () => saveFields({
    title: "w-title", language: "w-lang", due_date: "w-due", chapters_structure: "w-struct",
  });
  document.querySelectorAll("[data-pages]").forEach((b) => {
    b.onclick = () => {
      saveResearchDetails();
      state.wizard.pages_count = Number(b.dataset.pages);
      state.wizard.price_iqd = Number(b.dataset.price);
      render();
    };
  });
  const w2aNext = document.getElementById("w2a-next");
  if (w2aNext) {
    w2aNext.onclick = () => {
      saveResearchDetails();
      if (!state.wizard.title) return feedback.fields([[document.getElementById("w-title"), "اكتب عنوان بحثك"]]);
      navigate("wizard-3");
    };
  }

  // WIZARD 2B
  const saveQuickDetails = () => {
    saveFields({ quick_idea: "wq-idea", language: "wq-lang", due_date: "wq-due", whatsapp_phone: "wq-phone", notes: "wq-notes" });
    selectWizardPackage(Number(document.getElementById("wq-pkg").value));
  };
  document.querySelectorAll("[data-qassist]").forEach((b) => {
    b.onclick = () => { saveQuickDetails(); state.wizard.quick_assist_type = b.dataset.qassist; render(); };
  });
  const w2bNext = document.getElementById("w2b-next");
  if (w2bNext) {
    w2bNext.onclick = () => {
      saveQuickDetails();
      const idea = state.wizard.quick_idea;
      state.wizard.title = idea ? `تقديم سريع: ${idea}` : `تقديم سريع: مجال ${state.wizard.discipline} (اقتراح 3 عناوين)`;
      state.wizard.research_type = "auto";
      if (!state.wizard.whatsapp_phone) return feedback.fields([[document.getElementById("wq-phone"), "اكتب رقم واتساب حتى ندزّ لك العناوين"]]);
      navigate("wizard-4");
    };
  }

  // WIZARD 3
  const saveFollowupDetails = () => saveFields({
    quran_verse: "w-quran", whatsapp_phone: "w-phone3", notes: "w-notes3",
  });
  document.querySelectorAll("[data-tog]").forEach((b) => {
    b.onclick = () => {
      saveFollowupDetails();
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
        saveFollowupDetails();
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
      saveFollowupDetails();
      if (!state.wizard.whatsapp_phone) return feedback.fields([[document.getElementById("w-phone3"), "اكتب رقم واتساب للمتابعة"]]);
      navigate("wizard-4");
    };
  }

  // WIZARD 4 SUBMIT -> REAL SUPABASE INSERT + STORAGE UPLOAD
  const w4Submit = document.getElementById("w4-submit-btn");
  if (w4Submit) {
    w4Submit.onclick = async () => {
      w4Submit.disabled = true;
      w4Submit.textContent = "دا ندزّ طلبك للباحث…";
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

        const savedRef = getActiveOrderReferralCode() || null;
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
            student_names: formatStudentNames(w),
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
            dedication_text: w.dedication_text || null,
            acknowledgement_text: w.acknowledgement_text || null,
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
        feedback.success(document.querySelector(".confirmation-motion"), `وصل طلبك ${order.order_code} للباحث.`);
      } catch {
        feedback.error(w4Submit, "ما كدرنا ندزّ الطلب. جرّب مرة ثانية.", () => w4Submit.click());
        w4Submit.disabled = false;
        w4Submit.textContent = "دزّ الطلب";
      }
    };
  }

  // MY ORDERS & MY REPORTS
  document.querySelectorAll("[data-open-preview]").forEach((b) => {
    b.onclick = () => navigate("preview", { orderId: b.dataset.openPreview });
  });
  document.querySelectorAll("[data-open-unlocked]").forEach((b) => {
    b.onclick = () => navigate("order-unlocked", { orderId: b.dataset.openUnlocked });
  });
  document.querySelectorAll("[data-open-student-report]").forEach((b) => {
    b.onclick = () => {
      const report = state.myReports.find((r) => r.id === b.dataset.openStudentReport);
      if (report) loadReportIntoStudio(report);
      navigate("report-studio");
    };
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
      receiptLabel.append(document.createTextNode(` اخترت الوصل: ${f.name}`));
      feedback.pulse(receiptLabel.querySelector("svg"));
      const img = document.getElementById("receipt-preview-img");
      const url = URL.createObjectURL(f);
      img.onload = img.onerror = () => URL.revokeObjectURL(url);
      img.src = url;
      img.classList.remove("hidden");
      window.bahthiMotion?.animateReceiptPreview(img);
    };
  }
  const recForm = document.getElementById("receipt-form");
  if (recForm) {
    recForm.onsubmit = async (e) => {
      e.preventDefault();
      const o = getSelectedOrder();
      const f = recFile.files?.[0];
      if (!o || !f) return feedback.fields([[recFile, "اختار صورة الوصل بالبداية"]]);
      const btn = document.getElementById("receipt-submit-btn");
      if (btn.disabled) return;
      const transferReference = document.getElementById("pay-ref").value.trim() || null;
      const paymentMethod = document.getElementById("pay-method").value;
      const status = document.getElementById("receipt-upload-status");
      btn.disabled = true;
      recFile.disabled = true;
      status.textContent = "دا نرفع صورة الوصل…";
      try {
        const safeName = `${Date.now()}-${f.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
        const path = `${state.user.id}/${o.id}/${safeName}`;
        const { error: upErr } = await supabase.storage.from("payment-receipts").upload(path, f, { upsert: true });
        if (upErr) throw upErr;

        status.textContent = "دا نسجّل الوصل للمراجعة…";
        const { error: insErr } = await supabase.from("payment_receipts").insert({
          order_id: o.id,
          student_id: state.user.id,
          amount_iqd: o.price_iqd,
          receipt_path: path,
          receipt_file_name: f.name,
          transfer_reference: transferReference,
          payment_method: paymentMethod,
        });
        if (insErr) throw insErr;

        await loadUserData();
        navigate("preview", { orderId: o.id });
        feedback.success(document.getElementById("preview-go-pay"), "وصلت صورة الوصل. من يأكّده الباحث، ينفتح التنزيل.");
      } catch {
        status.textContent = "";
        feedback.error(btn, "ما كدرنا ندزّ الوصل. تأكّد من الصورة وجرّب مرة ثانية.", () => recForm.requestSubmit(btn));
        btn.disabled = false;
        recFile.disabled = false;
      }
    };
  }

  // UNLOCKED DOWNLOADS (Signed URLs enforced by Supabase Storage RLS!)
  const downloadDeliverable = async (btn, path, fallbackName) => {
    if (!path) return feedback.warning(btn, "الملف بعده ما مرفوع");
    if (!feedback.busy(btn, "دا ننزّل الملف", true)) return;
    const retry = () => btn.click();
    const task = startIslandTask("دا ننزّل الملف", fallbackName, btn, retry);
    const fail = (message) => {
      task.error(message);
      feedback.error(btn, message, retry);
    };
    try {
      const { data, error } = await supabase.storage.from("deliverables").createSignedUrl(path, 120, { download: fallbackName || true });
      if (error || !data?.signedUrl) {
        const message = feedback.isServiceError(error) ? "انقطع الاتصال أثناء التنزيل. جرّب مرة ثانية." : "تكدر تنزّل الملف من يتأكّد الدفع.";
        return fail(message);
      }
      const response = await fetch(data.signedUrl);
      if (!response.ok) throw new Error("Download failed");
      const url = URL.createObjectURL(await readIslandDownload(response, task));
      const a = document.createElement("a");
      a.href = url;
      a.download = fallbackName || "bahth-file";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      feedback.downloaded(btn);
      task.done("تم تنزيل الملف");
    } catch {
      fail("ما كدرنا ننزّل الملف.");
    }
  };
  const dlWord = document.getElementById("dl-word-btn");
  if (dlWord) dlWord.onclick = () => { const o = getSelectedOrder(); downloadDeliverable(dlWord, o?.word_file_path, o?.word_file_name || `${o?.order_code}.docx`); };
  const dlPdf = document.getElementById("dl-pdf-btn");
  if (dlPdf) dlPdf.onclick = () => { const o = getSelectedOrder(); downloadDeliverable(dlPdf, o?.pdf_file_path, o?.pdf_file_name || `${o?.order_code}.pdf`); };
  document.querySelectorAll("[data-download-free]").forEach((button) => {
    button.onclick = () => {
      const order = state.orders.find((item) => item.id === button.dataset.downloadFree && isFreeOrder(item));
      if (!canDownloadOrder(order)) return;
      const format = button.dataset.format;
      const extension = format === "word" ? "docx" : "pdf";
      downloadDeliverable(button, order[`${format}_file_path`], order[`${format}_file_name`] || `${order.order_code}.${extension}`);
    };
  });
  const unlockedRev = document.getElementById("unlocked-rev-btn");
  if (unlockedRev) unlockedRev.onclick = () => { const o = getSelectedOrder(); if (o) openFreeRevisionModal(o, unlockedRev); };

  // WIZARD 4 REFERRAL CODE APPLY / CLEAR
  const w4RefApply = document.getElementById("w4-ref-apply");
  if (w4RefApply) {
    w4RefApply.onclick = async () => {
      const input = document.getElementById("w4-ref-input");
      const raw = input?.value.trim() || "";
      if (!raw) return feedback.fields([[input, "اكتب كود الدعوة بالبداية"]]);
      w4RefApply.disabled = true;
      w4RefApply.textContent = "دا نتحقّق…";
      try {
        const { data, error } = await supabase.rpc("validate_referral_code", { p_code: raw });
        if (error) throw error;
        if (!data?.valid) {
          const msg = data?.reason === "self" ? "ما تكدر تستخدم كودك الشخصي" : "الكود مو صحيح، تأكّد منه وجرّب مرة ثانية";
          feedback.fields([[input, msg]]);
          w4RefApply.disabled = false;
          w4RefApply.textContent = "تطبيق";
          return;
        }
        state.wizard.applied_referral_code = data.canonical_code;
        localStorage.setItem("bahth_ref_code", data.canonical_code);
        render();
        feedback.success(document.querySelector(".earn-ref-applied"), `تفعّل خصم ${fmtIQD(data.discount_iqd)} بكود ${data.canonical_code}!`);
      } catch {
        feedback.error(w4RefApply, "ما كدرنا نتحقّق من الكود هسّه.", () => w4RefApply.click());
        w4RefApply.disabled = false;
        w4RefApply.textContent = "تطبيق";
      }
    };
  }
  const w4RefClear = document.getElementById("w4-ref-clear");
  if (w4RefClear) {
    w4RefClear.onclick = () => {
      state.wizard.applied_referral_code = "";
      localStorage.removeItem("bahth_ref_code");
      render();
    };
  }

  // EARN 20%
  document.querySelectorAll("[data-copy-ref]").forEach((copyRef) => {
    copyRef.onclick = () => {
      const code = getReferralCode();
      if (code) feedback.copy(copyRef, copyRef.dataset.copyRef === "code" ? code : getReferralLink(code));
    };
  });
  const copyEarnTpl = document.getElementById("copy-earn-template-btn");
  if (copyEarnTpl) {
    copyEarnTpl.onclick = () => {
      const text = copyEarnTpl.dataset.template || "";
      if (text) feedback.copy(copyEarnTpl, text);
    };
  }
  document.querySelectorAll("[data-pmethod]").forEach((b) => {
    b.onclick = async () => {
      const m = b.dataset.pmethod;
      flashInlineChipStatus(b, { label: "دا نحفظ…", tone: "pending", duration: 0 });
      if (state.partner) state.partner.payout_method = m;
      const { error } = await supabase.from("profiles").update({ payout_method: m }).eq("id", state.user.id);
      render();
      const choice = document.querySelector(`[data-pmethod="${CSS.escape(m)}"]`);
      if (error) {
        flashInlineChipStatus(choice, { label: "حاول ثانية", tone: "error", duration: 2000 });
      } else {
        flashInlineChipStatus(choice, { label: "انحفظت", tone: "success", duration: 1400 });
      }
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
        feedback.error(btn, "ما كدرنا ندزّ طلب السحب. راجع البيانات والرصيد وجرّب مرة ثانية.", () => payoutForm.requestSubmit(btn));
        btn.disabled = false;
        return;
      }
      await loadUserData();
      render();
      feedback.success(document.getElementById("payout-submit-btn") || document.querySelector("#screen-root .topbar"), `وصل طلب سحب ${fmtIQD(data?.amount_iqd)}.`);
    };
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

function selectWizardPackage(pages) {
  const pkg = state.packages.find((item) => Number(item.pages) === pages);
  if (pkg) {
    state.wizard.pages_count = pkg.pages;
    state.wizard.price_iqd = pkg.price_iqd;
  }
}

function takeGoogleReturn() {
  try {
    const screen = sessionStorage.getItem(GOOGLE_RETURN_SCREEN_KEY);
    const pages = Number(sessionStorage.getItem(GOOGLE_RETURN_PACKAGE_KEY));
    sessionStorage.removeItem(GOOGLE_RETURN_SCREEN_KEY);
    sessionStorage.removeItem(GOOGLE_RETURN_PACKAGE_KEY);
    return { screen: GOOGLE_RETURN_SCREENS.has(screen) ? screen : null, pages };
  } catch {
    return { screen: null, pages: 0 };
  }
}

async function init() {
  const { screen: returnScreen, pages } = takeGoogleReturn();
  const callbackUrl = authCallbackUrl;
  const callbackHash = new URLSearchParams(callbackUrl.hash.slice(1));
  const oauthError = callbackUrl.searchParams.has("error") ||
    callbackHash.has("error");
  const isGoogleCallback = returnScreen &&
    (callbackHash.has("access_token") || callbackUrl.searchParams.has("code"));
  const isSignupCallback = callbackHash.get("type") === "signup" && callbackHash.has("access_token");
  const wantReportStudio =
    callbackUrl.hash === "#report-studio" ||
    callbackUrl.searchParams.get("service") === "report-studio";
  // Instant first paint with default packages & services so visitors never see a blank shell.
  if (!returnScreen && !oauthError && !wantReportStudio) {
    state.screen = "landing";
    render();
  }
  await loadPublicConfig();
  if (returnScreen === "wizard-1" && pages > 0) selectWizardPackage(pages);
  const { data: { session } } = await supabase.auth.getSession();
  if (session?.user) {
    state.user = session.user;
    await loadUserData();
    setupRealtime();
    if (!oauthError && (isGoogleCallback || isSignupCallback)) queueWelcomeBurst();
    state.screen = resolveReportEntry(wantReportStudio ? "report-studio" : (returnScreen || state.pendingScreen || "home"));
    state.pendingScreen = null;
  } else if (wantReportStudio || returnScreen || oauthError) {
    state.screen = "auth";
    state.pendingScreen = wantReportStudio ? "report-studio" : returnScreen;
  }
  // Keep the screen the guest opened while public settings and the session were loading.
  if (session?.user || wantReportStudio || returnScreen || oauthError || state.screen === "landing") {
    render();
  }
  if (oauthError && !session?.user) {
    window.history.replaceState(window.history.state, "", callbackUrl.pathname);
    feedback.error(document.getElementById("auth-google-btn"), "تسجيل Google ما اكتمل. جرّب مرة ثانية أو استخدم بريدك.", () => document.getElementById("auth-google-btn")?.click());
  }

  supabase.auth.onAuthStateChange((event, sess) => {
    if (event === "SIGNED_IN" && sess?.user && state.user?.id !== sess.user.id) {
      const changedAccount = Boolean(state.user);
      if (changedAccount) {
        clearStudentSession();
        state.screen = "landing";
        render();
      }
      // Defer Supabase reads until the auth callback has released the session lock.
      setTimeout(async () => {
        if (state.user) return;
        state.user = sess.user;
        await loadUserData();
        if (state.user !== sess.user) return;
        setupRealtime();
        if (changedAccount || state.screen === "auth") {
          state.screen = resolveReportEntry(state.pendingScreen || "home");
          state.pendingScreen = null;
        }
        render();
      }, 0);
    } else if (event === "SIGNED_OUT") {
      takeWelcomeBurst();
      clearStudentSession();
      state.screen = "landing";
      render();
    }
  });
}

mountStaticIcons();
updateWhatsAppContact();
initTactilePress();
init();

window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  const googleButton = document.getElementById("auth-google-btn");
  if (googleButton) googleButton.disabled = false;
});
