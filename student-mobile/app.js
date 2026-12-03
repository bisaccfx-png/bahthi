import { feedback } from "./feedback.js";
import { drawIcon, icon, mountStaticIcons } from "./icons.js";
import { mountFlickCards, renderFlickCard } from "./flick-card.js";
import { mountSwipeTabs, renderSwipeTabs } from "./swipe-tabs.js";
import { clearIslandTasks, readIslandDownload, startIslandTask } from "./status-island.js";
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm";

// ============================================================================
// 1. SUPABASE CONNECTION (Brand-New Clean Project: bahth-apple-platform)
// ============================================================================
const SUPABASE_URL = "https://vgxrafxnbvodklaujsbw.supabase.co";
const GOOGLE_RETURN_SCREEN_KEY = "bahthi_google_return_screen";
const GOOGLE_RETURN_PACKAGE_KEY = "bahthi_google_return_package";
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
  in_progress: { label: "دا نجهّزه", cls: "badge-blue" },
  ready_preview: { label: "جاهز للمعاينة", cls: "badge-emerald", icon: "check" },
  awaiting_payment: { label: "الوصل دا ينراجع", cls: "badge-amber" },
  paid_unlocked: { label: "مدفوع • التنزيل مفتوح", cls: "badge-emerald", icon: "check" },
  revision_requested: { label: "دا نعدّله", cls: "badge-red" },
  completed: { label: "مكتمل ومستلم", cls: "badge-emerald", icon: "check" },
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
    q: "تستخدمون الذكاء الاصطناعي بكتابة البحث؟",
    a: "لا. فريق أكاديمي مختص بمجالك يكتب البحث ويعتمد على مراجع علمية موثّقة.",
  },
  {
    q: "أدفع شي قبل لا أشوف بحثي؟",
    a: "لا، تكدر تشوف بحثك كلّه بمعاينة محمية داخل «بحوثي». من تدفع وترفع الوصل، تكدر تنزّل الملفات.",
  },
  {
    q: "ما عندي عنوان بعد، أكدر أقدّم؟",
    a: "إي، اختار «تقديم سريع (بدون عنوان)». ندزّ لك 3 عناوين مقترحة ونتابع وياك تجهيز الخطة والمنهج.",
  },
  {
    q: "شلون أحصل على الـ20% من الدعوات؟",
    a: "من تدخل لحسابك، تلكى الكود والرابط بقسم «اربح ويّانا». من يدفع زميلك على طلب قدّمه برابطك، تنضاف عمولتك بالدينار العراقي.",
  },
  {
    q: "إذا المشرف طلب تعديل، أدفع عليه؟",
    a: "لا، تكدر تطلب تعديل مجاناً قبل الاستلام أو بعده، لحد ما يعتمد المشرف البحث.",
  },
];

const SCREEN_GUIDES = {
  landing: {
    title: "شلون تستخدم منصة بحثي؟",
    badge: "شرح ببيانات تجريبية",
    doneLabel: "تمام، كمّل",
    steps: [
      "قدّم طلبك واختار الباقة حسب عدد الصفحات. الأسعار تبدي من 35,000 د.ع وما تدفع شي بالبداية.",
      "فريقنا الأكاديمي يشتغل على بحثك خلال 2–5 أيام، وتتابع ويّانا عالواتساب.",
      "من يجهز البحث، شوفه كلّه داخل «بحوثي». بعدها ادفع بالباركود وارفع الوصل حتى تنزّل Word وPDF.",
    ],
  },
  auth: {
    title: "شلون تدخل أو تسوّي حساب؟",
    steps: [
      "اكتب اسمك الثلاثي وجامعتك مرة وحدة، ونضيفها لغلاف بحثك بكل طلب.",
      "إذا دخلت من رابط زميلك، نحفظ كود دعوته تلقائياً.",
      "تكدر ترجع لطلباتك وملفاتك من حسابك.",
    ],
  },
  home: {
    title: "شنو يطلع لك بالرئيسية؟",
    steps: [
      "من زر «قدّم طلبك» تختار طريقة التقديم: بعنوان جاهز أو تقديم سريع بدون عنوان.",
      "من «بحوثي» تتابع كل طلب وتشوف المعاينة وتنزّل الملفات من يصير التنزيل متاح.",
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
      "اكتب عنوانك واختار بحث عملي أو نظري، أو خلّي الباحث يختار الأنسب.",
      "اختار عدد الصفحات، ويطلع لك السعر بالدينار العراقي.",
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
      "راجع بيانات الغلاف والخطة. المبحث الأول للمنهجية بدون مصادر، والثاني للإطار النظري ويّا المصادر.",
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
  earn: {
    title: "شلون تربح ويّانا؟",
    steps: [
      "انسخ رابط دعوتك أو شاركه بكروب مرحلتك عالواتساب أو بالتليجرام.",
      "من يدفع زميلك على طلب قدّمه برابطك، تنضاف لك 20% من قيمته. تكدر تسحب من يوصل رصيدك للحد الأدنى الظاهر بالحساب.",
    ],
  },
  story: {
    title: "شلون تسوّي ستوري تخرّجك؟",
    steps: [
      "اختار القالب الكريمي أو الكحلي، وغيّر الخلفية للون اللي تحبّه.",
      "ارفع صورتك بزي التخرّج، وبعدين احفظ الستوري بجودة عالية حتى تشاركه.",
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
    quick_idea: "",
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
          feedback.softNotice(`بحثك ${row.order_code} جاهز تشوفه من «بحوثي».`);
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
          <div class="badge badge-indigo">${esc(g.badge || "شرح سريع")}</div>
          <h3 class="h3" style="margin-top:3px;">${esc(g.title)}</h3>
        </div>
      </div>
      <button class="pill-btn" id="close-guide-btn">اغلق</button>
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
  const unread = state.notifications.filter((n) => !n.is_read);
  if (unread.length && state.user) {
    supabase.from("notifications").update({ is_read: true }).eq("user_id", state.user.id).eq("is_read", false).then(() => {
      state.notifications.forEach((n) => (n.is_read = true));
      updateBottomNav();
    });
  }
  openModal(`
    <div class="row-between" style="margin-bottom:12px;">
      <h3 class="h3">إشعاراتك</h3>
      <button class="pill-btn" id="close-notifs">سكّر</button>
    </div>
    ${
      state.notifications.length === 0
        ? `<div class="card" style="text-align:center;color:var(--ink-2);">ما عندك إشعارات بعد.</div>`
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
      <button class="pill-btn" id="close-acc">سكّر</button>
    </div>
    <div class="card" style="background:var(--surface-soft);">
      <div style="font-weight:800;font-size:15px;">${esc(p?.full_name || "طالب")}</div>
      <div class="sub mono">${esc(p?.email || "")}</div>
      <div class="sub">${esc(p?.university || "بعدك ما محدد الجامعة")} • ${esc(p?.phone || "")}</div>
      <div class="row" style="margin-top:10px;flex-wrap:wrap;">
        <span class="badge badge-indigo mono">كود دعوتك: ${esc(p?.referral_code || "")}</span>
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
    closeModal();
    state.user = null;
    state.profile = null;
    state.orders = [];
    state.partner = null;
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
      <button class="pill-btn" id="close-rev">سكّر</button>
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

// SCREEN 00: STUDENT LANDING PAGE
const LANDING_PACKAGE_COPY = new Map([
  ["45 صفحة — بحث موسّع", "45 صفحة — بحث بتفاصيل أكثر"],
  ["للبحوث الميدانية والتطبيقية الموسّعة", "لبحث ميداني أو تطبيقي بتفاصيل أكثر"],
]);

function renderLanding() {
  const packages = state.packages;
  const startingPrice = Math.min(...packages.map((pkg) => pkg.price_iqd));
  return `
    <header class="topbar topbar-dark landing-nav">
      <div class="brand-wrap">
        <img src="./assets/logo-mobile.png" alt="" />
        <span class="brand-title">منصة بحثي</span>
      </div>
      <nav class="topbar-actions" aria-label="روابط الصفحة">
        <button class="guide-pill" data-guide="landing"><img src="./assets/mascot.png" alt="" />شرح</button>
        ${state.user
          ? `<button class="pill-btn pill-btn-blue" data-go="home">حسابي</button>`
          : `<button class="pill-btn pill-btn-ghost-dark" id="land-login-btn">ادخل</button>`}
        <a class="pill-btn pill-btn-blue landing-nav-prices" href="#landing-prices">الأسعار</a>
      </nav>
    </header>

    <section class="landing-hero" aria-labelledby="landing-title">
      <div class="landing-hero-content">
        <p class="landing-hero-tag">بحوث تخرّج لطلاب البكالوريوس بالعراق</p>
        <h1 id="landing-title">بحث تخرّجك يمّنا. <span>تشوفه كلّه قبل لا تدفع.</span></h1>
        <p class="landing-hero-intro">فريق أكاديمي مختص يجهّز بحثك. تستلمه Word وPDF، ونعدّل عليه مجاناً لحد ما يكتمل.</p>
        <div class="landing-actions">
          <button class="btn btn-blue" id="hero-cta-order">قدّم طلبك</button>
          <button class="btn landing-secondary" id="hero-scroll-how">شلون نشتغل؟ ${icon("arrow-down")}</button>
        </div>
        <p class="landing-trust">${state.user ? "" : "تحتاج حساب طالب · "}الأسعار تبدي من <bdi>${fmtIQD(startingPrice)}</bdi></p>
      </div>

      <div class="hero-preview-card">
        <div class="landing-preview-header">
          <img src="./assets/logo-mobile.png" alt="" />
          <span>هيچ تبين معاينة البحث</span>
        </div>
        <h2>أثر التحول الرقمي على جودة الخدمات المصرفية</h2>
        <p>جامعة تكريت · كلية الإدارة والاقتصاد</p>
        <ul class="landing-preview-chapters">
          <li>${icon("check")} المنهجية</li>
          <li>${icon("check")} الإطار النظري والتطبيقي</li>
          <li>${icon("check")} النتائج والمصادر</li>
        </ul>
        <div class="hero-preview-note">بهذا المثال تشوف الـ35 صفحة كلّها</div>
      </div>
    </section>

    <section id="how-section" class="landing-section" aria-labelledby="landing-how-title">
      <h2 class="h2" id="landing-how-title">شلون تطلب وتستلم بحثك؟</h2>
      <ol class="landing-steps" role="list">
        <li class="step-card">
          <span class="step-num-pill" aria-hidden="true">١</span>
          <h3 class="h3">قدّم طلبك</h3>
          <p class="sub">عندك عنوان؟ اكتب العنوان وتفاصيل البحث. إذا بعدك ما عندك، اختار التقديم السريع ودزّ تخصصك ورقم واتساب، ونقترح عليك 3 عناوين.</p>
        </li>
        <li class="step-card">
          <span class="step-num-pill" aria-hidden="true">٢</span>
          <h3 class="h3">تابع بحثك ويّانا</h3>
          <p class="sub">فريق مختص يشتغل على بحثك، عملي أو نظري، بمصادر موثّقة خلال <bdi>2–5</bdi> أيام. تكدر تتابع ويّانا عالواتساب.</p>
        </li>
        <li class="step-card">
          <span class="step-num-pill" aria-hidden="true">٣</span>
          <h3 class="h3">شوف بحثك، بعدها ادفع ونزّله</h3>
          <p class="sub">اقرأ البحث كلّه بحسابك. من تدفع بالباركود وترفع الوصل، تكدر تنزّل Word وPDF. وإذا المشرف طلب تعديل، نسويه مجاناً لحد ما يكتمل.</p>
        </li>
      </ol>
    </section>

    <section class="landing-section white landing-prices" id="landing-prices" aria-labelledby="landing-price-title">
      <h2 class="h2" id="landing-price-title">شكد سعر بحثك؟</h2>
      <p class="sub landing-section-intro">كل باقة بيها غلاف جامعي، وملفات Word وPDF جاهزة للطباعة. تدفع من بعد ما تشوف البحث.</p>
      <div class="landing-price-grid">
        ${packages.map((pkg) => {
          const label = LANDING_PACKAGE_COPY.get(pkg.label_ar) ?? pkg.label_ar;
          const subtitle = (pkg.subtitle_ar || "").replace(/\s*•\s*Word\+PDF\s*$/i, "");
          return `
          <article class="price-card${pkg.is_popular ? " featured" : ""}">
            ${pkg.is_popular ? `<span class="landing-popular">أكثر باقة يطلبوها</span>` : ""}
            <h3 class="h3">${esc(label)}</h3>
            <p class="landing-price"><bdi>${fmtIQD(pkg.price_iqd)}</bdi></p>
            <p class="sub">${pkg.is_popular ? "بيها 4 مباحث" : esc(LANDING_PACKAGE_COPY.get(subtitle) ?? subtitle)}</p>
            <button class="btn ${pkg.is_popular ? "btn-blue" : "landing-outline"}" data-pick-pkg="${pkg.pages}" aria-label="اختار الباقة: ${esc(label)}">اختار الباقة</button>
          </article>`;
        }).join("")}
      </div>
    </section>

    <section class="landing-section landing-extras" aria-labelledby="landing-extras-title">
      <h2 class="h2" id="landing-extras-title">شنو بعد موجود ببحثي؟</h2>
      <div class="landing-extras-grid">
        <article class="landing-extra">
          <span class="landing-extra-icon">20%</span>
          <h3 class="h3">اربح ويّانا</h3>
          <p class="sub">من يطلب زميلك برابطك ويدفع، يوصلك 20% من قيمة طلبه. إذا 5 زملاء اختاروا باقة بنفس سعر باقتك ودفعوا، أرباحك تغطّي سعر بحثك كلّه.</p>
          <p class="sub">تكدر تسحب أرباحك بزين كاش، كي كارد، ماستر كارد أو آسيا.</p>
          <button class="btn landing-outline" id="land-go-earn">${state.user ? "شوف كود دعوتك" : "ادخل حتى تشوف كود دعوتك"}</button>
        </article>
        <article class="landing-extra">
          <div class="landing-story-images" aria-hidden="true">
            <span><img src="./assets/grad-cap.png" alt="" /></span>
            <span><img src="./assets/grad-diploma.png" alt="" /></span>
          </div>
          <h3 class="h3">قوالب ستوري التخرج</h3>
          <p class="sub">اختار الكريمي أو الكحلي، وحط صورتك واسم بحثك ورابط حسابك. غيّر الخلفية مثل ما تحب، واحفظ الستوري بجودة عالية حتى تشاركه.</p>
          <button class="btn landing-outline" id="land-go-story">${state.user ? "شوف قوالب الستوري" : "ادخل حتى تفتح القوالب"}</button>
        </article>
      </div>
    </section>

    <section class="landing-section white" aria-labelledby="landing-faq-title">
      <h2 class="h2" id="landing-faq-title">أسئلة تنسأل هواية</h2>
      <div class="faq-list">
        ${FAQS.map((faq, i) => `
          <div class="faq-item" data-flip-id="faq-${i}">
            <button class="faq-q" id="landing-faq-q-${i}" data-faq="${i}" aria-controls="landing-faq-a-${i}" aria-expanded="${state.openFaq === i}">
              <span>${esc(faq.q)}</span>
              <svg class="faq-icon" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
                <path d="${state.openFaq === i ? "M4 9H14 M9 9V9" : "M4 9H14 M9 4V14"}" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
            <div class="faq-a" id="landing-faq-a-${i}" ${state.openFaq === i ? "" : "hidden"}>${esc(faq.a)}</div>
          </div>`).join("")}
      </div>
      <a class="landing-faq-support" target="_blank" rel="noopener" href="${getWhatsAppUrl("هلا بفريق بحثي، عندي سؤال عن بحث التخرّج")}">راسلنا عالواتساب</a>
    </section>

    <footer class="landing-footer">
      <div class="landing-footer-main">
        <h2 class="h2">جاهز تقدّم على بحثك؟</h2>
        <div class="landing-actions">
          <button class="btn btn-blue" id="foot-order-btn">قدّم طلبك</button>
          <button class="btn landing-secondary" id="foot-login-btn">ادخل لحسابك</button>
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
          ? `<div class="card" style="background:var(--emerald-tint);border-color:rgba(0,168,126,0.3);padding:10px 12px;">
              <div style="font-size:12px;font-weight:700;color:#007A5B;">${icon("check")} ضفنا كود الدعوة لحسابك: <span class="mono">${esc(savedRef)}</span></div>
             </div>`
          : ""
      }

      <form id="auth-form" class="card">
        ${
          isSignup
            ? `
          <div class="field">
            <label for="a-name">اسمك الثلاثي *</label>
            <input id="a-name" class="input" required placeholder="اكتب اسمك الثلاثي" />
          </div>
          <div class="field">
            <label for="a-email">البريد الإلكتروني *</label>
            <input id="a-email" type="email" class="input ltr" required placeholder="student@example.com" />
          </div>
          <div class="field">
            <label for="a-phone">رقم واتساب أو الموبايل *</label>
            <input id="a-phone" class="input ltr" required placeholder="07xxxxxxxxx" />
          </div>
          <div class="field">
            <label for="a-pass">كلمة المرور *</label>
            <input id="a-pass" type="password" class="input" required minlength="6" placeholder="اكتب 6 أحرف على الأقل" />
          </div>
          <div class="field">
            <label for="a-uni">الجامعة (اختياري، نضيفها للغلاف)</label>
            <input id="a-uni" class="input" placeholder="مثال: جامعة بغداد / تكريت" />
          </div>
          <div class="field">
            <label for="a-ref">كود الدعوة (اختياري)</label>
            <input id="a-ref" class="input mono" value="${esc(savedRef)}" placeholder="BHT-XXXXXX" />
          </div>
          `
            : `
          <div class="field">
            <label for="a-email">البريد الإلكتروني *</label>
            <input id="a-email" type="email" class="input ltr" required placeholder="student@example.com" />
          </div>
          <div class="field">
            <label for="a-pass">كلمة المرور *</label>
            <input id="a-pass" type="password" class="input" required placeholder="اكتب كلمة المرور" />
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
  const readyOrder = state.orders.find((order) => order.status === "ready_preview" && order.word_file_path && order.pdf_file_path)
    || state.orders.find((order) => order.download_unlocked && order.payment_status === "confirmed");
  const canDownload = readyOrder?.download_unlocked && readyOrder.payment_status === "confirmed";

  return `
    ${renderTopbar({ showHomeActions: true, guideKey: "home" })}
    <div class="page-pad">
      <div class="eyebrow">هلا${firstName ? ` ${esc(firstName)}` : " بيك"}</div>
      ${readyOrder ? `<div class="card" id="home-ready-banner" style="background:var(--emerald-tint);border-color:rgba(0,168,126,0.35);">
        <div class="row-between" style="gap:8px;">
          <div>
            <h2 class="h3">${canDownload ? "ملفاتك جاهزة للتنزيل" : "بحثك جاهز للمعاينة"}</h2>
            <p class="sub">${esc(readyOrder.title)} · <bdi>${esc(readyOrder.order_code)}</bdi></p>
          </div>
          <button class="pill-btn pill-btn-blue" ${canDownload ? "data-open-unlocked" : "data-open-preview"}="${esc(readyOrder.id)}">${canDownload ? "افتح الملفات" : "شوف بحثك"}</button>
        </div>
      </div>` : ""}

      ${renderFlickCard("request-card", "تقديم البحث", `
        <h1 id="request-card-title" class="h1" style="color:#fff;font-size:24px;">قدّم طلب بحث</h1>
        <p class="sub" style="margin:6px 0 14px;">عندك عنوان؟ اكتب تفاصيل بحثك. بعدك ما عندك؟ اختار التقديم السريع حتى نقترح عليك عناوين.</p>
        <button class="btn btn-blue" data-go="wizard-1">${icon("plus")} قدّم طلبك</button>
      `, `
        <div class="flick-request-options">
          <div><strong>عندي عنوان</strong><span class="sub">اكتب تفاصيل بحثك.</span></div>
          <div><strong>ما عندي عنوان</strong><span class="sub">اختار التقديم السريع حتى نقترح عليك عناوين.</span></div>
        </div>
        <button class="btn btn-blue" data-go="wizard-1">${icon("plus")} قدّم طلبك</button>
      `)}

      <div class="grid-2" style="margin-bottom:12px;">
        <div class="card" style="margin-bottom:0;cursor:pointer;" data-go="my-orders">
          <div style="font-size:12px;color:var(--ink-2);font-weight:700;">بحوثي</div>
          <div style="font-size:22px;font-weight:800;margin:4px 0;">${ordersCount} طلب</div>
          <div style="font-size:11.5px;color:var(--ink-3);margin-bottom:8px;">
            ${ordersCount ? esc(state.orders[0].order_code) : "بعد ما عندك طلبات"}
          </div>
          <div style="font-size:12px;font-weight:700;color:var(--blue);">${icon("chevron-next")} شوف طلباتك</div>
        </div>
        <div class="card" style="margin-bottom:0;cursor:pointer;" data-go="earn">
          <div style="font-size:12px;color:var(--ink-2);font-weight:700;">اربح ويّانا 20%</div>
          <div style="font-size:20px;font-weight:800;color:var(--emerald-dark);margin:4px 0;">${fmtIQD(availIQD)}</div>
          <div style="font-size:11.5px;color:var(--ink-3);margin-bottom:8px;">رصيدك للسحب</div>
          <div style="font-size:12px;font-weight:700;color:var(--blue);">${icon("chevron-next")} شوف كود دعوتك</div>
        </div>
      </div>

      <button class="btn btn-outline" data-go="story">${icon("graduation-cap")} سوّي ستوري تخرّجك</button>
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
        <div class="field"><label for="w-stu">اسمك وأسماء المشاركين *</label><input id="w-stu" class="input" value="${esc(w.student_names)}" placeholder="اكتب اسمك الثلاثي وأسماء المشاركين إذا أكو" /></div>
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
      </div>
    </div>
  `;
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

        <div class="field">
          <label>اختار نوع البحث</label>
          <div class="grid-3">
            ${[
              ["applied", "عملي", "ميداني / تطبيقي"],
              ["theoretical", "نظري", "مكتبي / مراجع"],
              ["auto", "خلّي الباحث يختار", "يختار الأنسب لبحثك"],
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
          <label>اختار عدد الصفحات والسعر</label>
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
            <label for="w-lang">لغة البحث</label>
            <select id="w-lang" class="select">
              ${["العربية", "الإنجليزية", "ثنائي اللغة"].map((l) => `<option ${w.language === l ? "selected" : ""}>${l}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="w-due">الموعد اللي تحتاجه</label>
            <input id="w-due" type="date" class="input ltr" value="${esc(w.due_date)}" />
          </div>
        </div>

        <div class="grid-2">
          <div class="field">
            <label for="w-struct">ترتيب المباحث</label>
            <select id="w-struct" class="select">
              ${["4 مباحث (قياسي)", "3 مباحث (مختصر)", "فصلان ومباحث"].map((s) => `<option ${w.chapters_structure === s ? "selected" : ""}>${s}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="w-meth">المنهج العلمي</label>
            <select id="w-meth" class="select">
              ${["حسب البحث", "المنهج الوصفي التحليلي", "المنهج الاستقرائي", "المنهج التجريبي", "دراسة حالة"].map((m) => `<option ${w.methodology === m ? "selected" : ""}>${m}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="w-cite">طريقة التوثيق بالمبحث الثاني</label>
          <select id="w-cite" class="select">
            ${["APA", "داخل المتن (النجفي، 1988، ص222)", "تهميش أسفل كل صفحة", "IEEE المرقم [1]"].map((c) => `<option ${w.citation_style === c ? "selected" : ""}>${c}</option>`).join("")}
          </select>
        </div>

        <div class="row-between" style="background:var(--emerald-tint);padding:10px 12px;border-radius:12px;">
          <span style="font-size:12.5px;font-weight:700;color:#052e22;">سعر باقتك (${w.pages_count} صفحة):</span>
          <span style="font-size:16px;font-weight:800;color:#007A5B;">${fmtIQD(w.price_iqd)}</span>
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
        <div style="font-size:12px;color:var(--ink-2);margin-top:4px;">دزّ رقم واتساب حتى نتواصل وياك ونقترح 3 عناوين ونرتّب تفاصيل البحث.</div>
      </div>

      <div class="card">
        <div class="field">
          <label for="wq-idea">عندك فكرة عن الموضوع؟ (اختياري)</label>
          <input id="wq-idea" class="input" value="${esc(w.quick_idea)}" placeholder="مثلاً التسويق أو الإدارة. تكدر تخليها فارغة" />
        </div>

        <div class="field">
          <label>شلون نساعدك بالعنوان؟</label>
          <div class="grid-2">
            <button type="button" class="pkg-tile ${w.quick_assist_type === "suggest_all" ? "active" : ""}" data-qassist="suggest_all">
              <div class="pkg-p">اقترحوا لي الموضوع</div>
              <div class="pkg-c">3 عناوين ويّا تفاصيلها</div>
            </button>
            <button type="button" class="pkg-tile ${w.quick_assist_type === "general_idea" ? "active" : ""}" data-qassist="general_idea">
              <div class="pkg-p">عندي فكرة عامة</div>
              <div class="pkg-c">نرتّب العنوان والمنهج وياك</div>
            </button>
          </div>
        </div>

        <div class="grid-2">
          <div class="field">
            <label for="wq-lang">لغة البحث</label>
            <select id="wq-lang" class="select">
              ${["العربية", "الإنجليزية"].map((l) => `<option ${w.language === l ? "selected" : ""}>${l}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="wq-pkg">الصفحات والسعر</label>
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
          <label for="wq-phone">رقم واتساب حتى ندزّ لك العناوين *</label>
          <input id="wq-phone" class="input ltr" value="${esc(w.whatsapp_phone)}" placeholder="07xxxxxxxxx" />
        </div>

        <div class="field">
          <label for="wq-notes">ملاحظة للباحث (اختياري)</label>
          <textarea id="wq-notes" class="textarea" placeholder="موعد تحتاجه أو ملاحظة من المشرف">${esc(w.notes)}</textarea>
        </div>

        <div style="font-size:12px;color:#007A5B;font-weight:600;display:flex;flex-direction:column;gap:3px;">
          <div>${icon("check")} الشغل ياخذ 2–5 أيام وتتابع ويّانا عالواتساب</div>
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
          <input id="w-phone3" class="input ltr" value="${esc(w.whatsapp_phone)}" placeholder="07xxxxxxxxx" />
        </div>
      </div>

      <div class="card">
        <div class="field">
          <label for="w-place">مكان التطبيق / المؤسسة (اختياري)</label>
          <input id="w-place" class="input" value="${esc(w.application_place)}" placeholder="اسم المؤسسة أو الدائرة إذا البحث عملي" />
        </div>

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
          <label>دليل القسم أو خطة المشرف (اختياري)</label>
          <label class="dropzone" for="w-file-input" style="display:block;">
            <div class="dropzone-ico">${icon("upload")}</div>
            <div style="font-weight:700;font-size:13px;">
              ${w.attachmentName ? `${icon("check")} اخترت: ${esc(w.attachmentName)}` : "ارفع دليل القسم أو الخطة أو الاستبيان (PDF أو Word)"}
            </div>
            <div style="font-size:11.5px;color:var(--ink-3);margin-top:2px;">المرفق يوصل للباحث ويّا الطلب.</div>
          </label>
          <input id="w-file-input" type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" class="hidden" />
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
  const rtypeLabel = w.research_type === "applied" ? "ميداني / تطبيقي" : w.research_type === "theoretical" ? "نظري / مكتبي" : "الباحث يختار الأنسب";
  return `
    ${renderTopbar({ title: isQuick ? "تقديم سريع · 3 من 3" : "الخطوة 4 من 4", backScreen: backTarget, backLabel: "السابق", guideKey: "wizard-4" })}
    <div class="page-pad">
      <div class="step-bar${isQuick ? " three" : ""}">${'<div class="step-seg done"></div>'.repeat(isQuick ? 3 : 4)}</div>
      <h1 class="h1" style="font-size:23px;margin-bottom:12px;">راجع طلبك</h1>

      <div class="card">
        <div class="row-between" style="margin-bottom:6px;">
          <span style="font-weight:800;font-size:13.5px;">بيانات الغلاف (نموذج 1)</span>
          <button class="back-btn" data-go="wizard-1">تعديل</button>
        </div>
        <div style="font-size:12.5px;color:var(--ink-2);line-height:1.7;">
          <div>${esc(w.university)} • ${esc(w.college || "—")} • ${esc(w.department || w.discipline)}</div>
          <div>الطالب: <strong style="color:var(--ink);">${esc(w.student_names)}</strong> (${esc(w.stage)})</div>
          <div>المشرف: ${esc(w.supervisor_title)} ${esc(w.supervisor_name || "نضيفه بعدين")} | ${esc(w.graduation_year)}</div>
        </div>
      </div>

      <div class="card">
        <div class="row-between" style="margin-bottom:6px;">
          <span style="font-weight:800;font-size:13.5px;">${isQuick ? "تفاصيل التقديم السريع" : "تفاصيل البحث والتوثيق"}</span>
          <button class="back-btn" data-go="${isQuick ? "wizard-2b" : "wizard-2a"}">تعديل</button>
        </div>
        <div style="font-size:12.5px;color:var(--ink-2);line-height:1.7;">
          <div>العنوان: <strong style="color:var(--ink);">${esc(w.title || "تقديم سريع: نقترح لك 3 عناوين")}</strong></div>
          <div>النوع: ${rtypeLabel} • <strong>${w.pages_count} صفحة</strong> • السعر: <strong style="color:#007A5B;">${fmtIQD(w.price_iqd)}</strong></div>
          <div>اللغة: ${esc(w.language)} • موعد التسليم: ${esc(w.due_date || "خلال 2–5 أيام")}</div>
          ${isQuick ? `<div>رقم واتساب: <bdi>${esc(w.whatsapp_phone)}</bdi></div>` : `<div>التوثيق: ${esc(w.citation_style)} (بالمبحث الثاني)</div>`}
          ${w.attachmentName ? `<div>المرفق: ${icon("paperclip")} ${esc(w.attachmentName)}</div>` : ""}
        </div>
      </div>

      <div class="card" style="background:var(--surface-soft);">
        <div style="font-weight:800;font-size:13px;margin-bottom:6px;">خطة البحث اللي توصل للباحث</div>
        <div style="font-size:12px;color:var(--ink-2);line-height:1.75;">
          <div>• الصفحات التمهيدية (الغلاف، الإهداء، الشكر، الفهرس)</div>
          <div>• <strong style="color:var(--ink);">المبحث الأول: منهجية البحث (بدون مصادر نهائياً)</strong></div>
          <div>• <strong style="color:var(--blue);">المبحث الثاني: الإطار النظري (المصادر هنا فقط)</strong></div>
          <div>• المبحث الثالث: الإطار التطبيقي والنتائج</div>
          <div>• الاستنتاجات والتوصيات + قائمة المصادر والملاحق</div>
        </div>
      </div>

      <div class="card-dark">
        <h3 class="h3" style="color:#fff;">جاهز تدزّ الطلب؟</h3>
        <p class="sub" style="margin:4px 0 14px;">طلبك يوصل للباحث وتتابعه عالواتساب. الشغل ياخذ 2–5 أيام، والتعديل مجاني لحد ما يكتمل البحث.</p>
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
        <p class="sub">الباحث يشتغل على طلبك خلال 2–5 أيام، وتتابع ويّانا عالواتساب. من يجهز البحث، تطلع لك المعاينة داخل «بحوثي».</p>
      </div>

      <div class="stack-8">
        <button class="btn btn-blue" data-go="my-orders">روح إلى بحوثي</button>
        <a class="btn btn-soft-emerald" style="text-decoration:none;" target="_blank" rel="noopener" href="${getWhatsAppUrl(waMsg)}">تابع طلبك عالواتساب</a>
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
                        ? `<div class="badge badge-red" style="margin-top:8px;">${icon("warning")} صورة الوصل مو واضحة. ارفعها مرة ثانية.</div>`
                        : ""
                    }
                    <div class="row" style="margin-top:12px;">
                      ${
                        canDownload
                          ? `<button class="btn btn-emerald btn-sm" data-open-unlocked="${o.id}">افتح الملفات والتعديلات</button>`
                          : canPreview
                          ? `<button class="btn btn-blue btn-sm" data-open-preview="${o.id}">${o.payment_status === "receipt_uploaded" ? "تابع الوصل" : "شوف المعاينة"}</button>`
                          : `<button class="btn btn-outline btn-sm" data-open-preview="${o.id}">شوف حالة الطلب</button>`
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
  const receiptPending = o.payment_status === "receipt_uploaded";
  const wm = `معاينة محمية • غير مدفوع • ${o.order_code} • ${state.profile?.email || ""}`;
  const ps = o.preview_summary || {};

  return `
    ${renderTopbar({ title: isReady ? "معاينة البحث" : "حالة الطلب", backScreen: "my-orders", backLabel: "بحوثي", guideKey: "preview" })}
    <div class="page-pad">
      ${
        isReady
          ? `<div class="card" style="background:var(--emerald-tint);border-color:rgba(0,168,126,0.3);">
              <div style="font-weight:800;color:#052e22;font-size:14px;">بحثك ${esc(o.order_code)} جاهز تشوفه</div>
              <div style="font-size:12px;color:#007A5B;margin-top:2px;">تكدر تراجع المعاينة جوّه. الملفات تنفتح من يتأكد الدفع.</div>
             </div>`
          : `<div class="card" style="background:var(--blue-tint);border-color:rgba(0,113,227,0.25);">
              <div style="font-weight:800;color:var(--blue);font-size:14px;">الباحث دا يجهّز طلبك ${esc(o.order_code)}</div>
              <div style="font-size:12px;color:var(--ink-2);margin-top:3px;">من يجهز البحث ويرفع الباحث ملفاته، تطلع المعاينة هنانا.</div>
             </div>`
      }

      ${
        receiptPending
          ? `<div class="card" style="background:var(--amber-tint);border-color:rgba(217,119,6,0.3);">
              <div style="font-weight:800;color:#92400E;">${icon("clock")} وصل الدفع مرفوع</div>
              <div style="font-size:12px;color:#92400E;margin-top:2px;">من يتأكد الباحث من الوصل، تكدر تنزّل Word وPDF.</div>
             </div>`
          : o.payment_status === "rejected"
          ? `<div class="card" style="background:var(--red-tint);border-color:rgba(255,74,90,0.3);">
              <div style="font-weight:800;color:#C91D32;">${icon("warning")} ارفع صورة الوصل مرة ثانية</div>
              <div style="font-size:12px;color:#C91D32;margin-top:2px;">الباحث وضّح إن صورة الوصل مو واضحة.</div>
             </div>`
          : ""
      }

      ${isReady ? `<div class="badge badge-red" style="width:100%;justify-content:center;padding:7px;margin-bottom:10px;">
        ${icon("lock")} معاينة محمية · التنزيل يفتح بعد تأكيد الدفع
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

          <details class="preview-summary" ${o.preview_pdf_path ? "" : "open"}>
            <summary style="font-weight:700;cursor:pointer;margin-bottom:8px;">ملخّص المباحث</summary>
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
          </details>
        </div>
      </div>

      ` : ""}

      <div class="card-dark" style="margin-top:12px;">
        <div class="row-between" style="margin-bottom:10px;">
          <span style="font-size:12.5px;color:#A1A1A6;">سعر البحث ويّا التعديل المجاني</span>
          <span style="font-size:18px;font-weight:800;color:#34D399;">${fmtIQD(o.price_iqd)}</span>
        </div>
        <button class="btn btn-blue" id="preview-go-pay" ${!isReady ? "disabled" : ""}>
          ${receiptPending ? "شوف تفاصيل الدفع" : o.payment_status === "rejected" ? "ارفع الوصل من جديد" : isReady ? "شوف الباركود وادفع" : "تكدر تدفع من يجهز البحث"}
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
  const ps = state.paymentSettings;

  return `
    ${renderTopbar({ title: "الدفع الآمن", backScreen: "preview", backLabel: "المعاينة", guideKey: "payment" })}
    <div class="page-pad">
      <h1 class="h1" style="font-size:23px;">ادفع وارفع الوصل</h1>
      <p class="sub" style="margin-bottom:14px;">امسح الباركود وحوّل المبلغ، وبعدين ارفع صورة الوصل.</p>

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
          <label>رفع صورة وصل الدفع *</label>
          <label class="dropzone" for="receipt-file" style="display:block;">
            <div class="dropzone-ico">${icon("upload")}</div>
            <div id="receipt-file-label" style="font-weight:700;font-size:13px;">اختار صورة الوصل من جهازك</div>
            <div style="font-size:11.5px;color:var(--ink-3);margin-top:2px;">PNG أو JPG. خلّي المبلغ وتاريخ التحويل واضحين.</div>
            <img id="receipt-preview-img" class="hidden" style="max-height:150px;margin:10px auto 0;border-radius:10px;display:block;" alt="معاينة الوصل" />
          </label>
          <input id="receipt-file" type="file" accept="image/*" required class="hidden"
            data-feedback-required="اختار صورة الوصل بالبداية" />
        </div>
        <div class="field">
          <label for="pay-ref">رقم العملية أو اسم المحوّل (اختياري)</label>
          <input id="pay-ref" class="input" placeholder="مثال: حوالة #88412 أو اسم الحساب المحوّل منه" />
        </div>
        <button type="submit" id="receipt-submit-btn" class="btn btn-blue">دزّ وصل الدفع</button>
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
            <h1 class="h3" style="color:#052e22;">تأكّد الدفع، تكدر تنزّل بحثك</h1>
            <div style="font-size:12px;color:#007A5B;margin-top:2px;">ملفات الطلب ${esc(o.order_code)} جاهزة</div>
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
        <p class="sub" style="margin-bottom:12px;">${o.pages_count} صفحة</p>

        <div class="stack-8">
          <button class="btn btn-blue" id="dl-word-btn">${icon("download")} نزّل ملف Word (.docx)</button>
          <button class="btn btn-dark" id="dl-pdf-btn">${icon("download")} نزّل نسخة PDF للطباعة</button>
          <button class="btn btn-soft-blue" id="unlocked-rev-btn">اطلب تعديل مجاني ${icon("edit")}</button>
        </div>
        <div style="text-align:center;font-size:11.5px;color:var(--ink-2);margin-top:8px;">
          التعديل يبقى مجاني حتى بعد الاستلام، لحد ما يكتمل بحثك.
        </div>
      </div>

      <div class="card-dark">
        <span class="badge badge-emerald">اربح ويّانا 20%</span>
        <h3 class="h3" style="color:#fff;margin-top:8px;">شارك رابطك واربح ويّانا</h3>
        <p class="sub" style="margin:4px 0 12px;">من يدفع زميل طلبه برابطك، يوصلك 20% من قيمته.</p>
        <button class="btn btn-emerald" data-go="earn">شوف كود دعوتك</button>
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
  const shareText = `استخدم كودي (${pt.referral_code}) ببحثي. فريق مختص يجهّز بحث تخرّجك وتشوفه قبل لا تدفع: ${refUrl}`;
  const shareButtons = `
    <div class="grid-2">
      <a class="btn btn-sm" style="background:#25D366;color:#052e22;text-decoration:none;" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(shareText)}">شارك عالواتساب</a>
      <a class="btn btn-sm" style="background:#2AABEE;color:#fff;text-decoration:none;" target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(refUrl)}&text=${encodeURIComponent(shareText)}">شارك بالتليجرام</a>
    </div>`;

  return `
    ${renderTopbar({ title: "اربح ويّانا 20%", backScreen: "home", backLabel: "الرئيسية", guideKey: "earn" })}
    <div class="page-pad">
      ${renderFlickCard("earn-card", "رصيد الدعوات", `
        <span class="badge badge-emerald" id="earn-card-title">اربح ويّانا 20% بالدينار العراقي</span>
        <div style="font-size:12px;color:#A1A1A6;margin-top:10px;">رصيدك المتاح للسحب (د.ع)</div>
        <div style="font-size:32px;font-weight:800;color:#fff;margin-top:2px;">${fmtIQD(pt.available_iqd)}</div>
        ${pt.pending_payout_iqd > 0 ? `<div style="font-size:11.5px;color:#FBBF24;">دا يتحوّل: ${fmtIQD(pt.pending_payout_iqd)}</div>` : ""}
        <div class="progress-track" style="margin:12px 0 6px;"><div class="progress-fill" style="width:${pct}%;"></div></div>
        <div style="font-size:11.5px;color:#D1D1D6;margin-bottom:14px;">
          ${pt.paid_referrals_count} من ${target} زملاء دفعوا طلباتهم من رابطك (${pct}%)
        </div>

        <div class="row-between" style="background:rgba(255,255,255,0.08);border-radius:12px;padding:10px 12px;margin-bottom:10px;">
          <div>
            <div style="font-size:11px;color:#A1A1A6;">كود دعوتك</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:#34D399;">${esc(pt.referral_code)}</div>
          </div>
          <button class="pill-btn pill-btn-emerald" id="copy-ref-btn" data-copy-ref>انسخ الرابط</button>
        </div>

        ${shareButtons}
      `, `
        <div class="flick-referral-code">
          <span class="sub">كود دعوتك</span>
          <strong class="mono" dir="ltr">${esc(pt.referral_code)}</strong>
          <span class="sub">${pt.paid_referrals_count} من ${target} زملاء دفعوا طلباتهم من رابطك (${pct}%)</span>
        </div>
        <button type="button" class="pill-btn pill-btn-emerald flick-copy-back" data-copy-ref>انسخ الرابط</button>
        ${shareButtons}
      `)}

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
        <div style="font-weight:800;font-size:13px;margin-bottom:8px;">نوع حساب الشراكة</div>
        <div class="grid-4">
          ${PARTNER_TIERS.map(
            (t) => `<button type="button" class="choice-chip ${pt.partner_tier === t.id ? "active" : ""}" style="padding:8px 4px;font-size:11px;" data-tier="${t.id}">${t.label}</button>`
          ).join("")}
        </div>
      </div>

      <div class="card">
        <h3 class="h3" style="margin-bottom:8px;">سجل أرباحك</h3>
        ${
          pt.commissions.length === 0
            ? `<div style="text-align:center;padding:12px 6px;color:var(--ink-2);font-size:12.5px;">
                <div style="font-weight:700;color:var(--ink);margin-bottom:4px;">بعد ما عندك أرباح</div>
                شارك الرابط ويّا زملائك. تنضاف عمولتك هنانا من يدفعون طلباتهم.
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
        <button class="choice-chip ${s.viewMode === "ready" ? "active" : ""}" id="story-mode-ready">شوف المعاينة ${s.viewMode === "ready" ? icon("check") : ""}</button>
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
                 <div style="font-weight:800;font-size:13px;">ارفع صورتك هنانا</div>
                 <div style="font-size:11px;color:#6E6E73;margin-top:3px;">صورتك تنضبط داخل الإطار تلقائياً</div>`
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
              <button class="btn btn-blue" id="story-share-btn">شارك الستوري ${icon("share")}</button>
              <button class="btn btn-dark" id="story-download-hd">احفظ الستوري بجودة عالية ${icon("download")}</button>
              <button class="btn btn-outline" id="story-copy-handle">انسخ رابط حساب الخريج ${icon("link")}</button>
              <button class="btn btn-soft-blue btn-sm" id="story-back-edit">${icon("camera")} غيّر الصورة أو الألوان ${icon("chevron-next")}</button>
             </div>`
          : `<div class="card">
              <div class="row-between" style="margin-bottom:10px;">
                <label for="story-color-picker" style="font-size:12.5px;font-weight:700;">لون خلفية القالب</label>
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
                <label for="story-show-title" style="font-size:12.5px;font-weight:600;">خلّي عنوان البحث يطلع جوّه الصورة</label>
                <input type="checkbox" id="story-show-title" ${s.showResearchTitle ? "checked" : ""} style="width:18px;height:18px;" />
              </div>
              <div class="stack-8">
                <button class="btn btn-blue" id="story-save-ready">احفظ التعديلات وشوف المعاينة ${icon("share")}</button>
                <button class="btn btn-outline btn-sm" id="story-download-hd">احفظ الستوري بجودة عالية ${icon("download")}</button>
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
  if (!state.user) clearIslandTasks();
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
  mountFlickCards(root);
  updateBottomNav();
  updatePreviewSecurity();
  bindEvents();
  mountSwipeTabs(root);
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
    container.innerHTML = `<div class="badge badge-blue" style="margin-bottom:8px;">ملف البحث (${pdf.numPages} صفحة)</div>`;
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
  const landStory = document.getElementById("land-go-story");
  if (landStory) landStory.onclick = () => navigate("story");
  const footOrder = document.getElementById("foot-order-btn");
  if (footOrder) footOrder.onclick = () => navigate("wizard-1");
  const footLogin = document.getElementById("foot-login-btn");
  if (footLogin) footLogin.onclick = () => {
    if (state.user) navigate("home");
    else landLogin.click();
  };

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

  // WIZARD 1
  const saveCover = () => saveFields({
    university: "w-uni", college: "w-col", department: "w-dept", student_names: "w-stu",
    supervisor_title: "w-sup-title", supervisor_name: "w-sup-name", stage: "w-stage",
    graduation_year: "w-gyear", academic_year: "w-ayear",
  });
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
    methodology: "w-meth", citation_style: "w-cite",
  });
  document.querySelectorAll("[data-rtype]").forEach((b) => {
    b.onclick = () => { saveResearchDetails(); state.wizard.research_type = b.dataset.rtype; render(); };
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
    saveFields({ quick_idea: "wq-idea", language: "wq-lang", whatsapp_phone: "wq-phone", notes: "wq-notes" });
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
    application_place: "w-place", quran_verse: "w-quran", whatsapp_phone: "w-phone3", notes: "w-notes3",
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
        feedback.success(document.querySelector(".confirmation-motion"), `وصل طلبك ${order.order_code} للباحث.`);
      } catch {
        feedback.error(w4Submit, "ما كدرنا ندزّ الطلب. جرّب مرة ثانية.", () => w4Submit.click());
        w4Submit.disabled = false;
        w4Submit.textContent = "دزّ الطلب";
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
      receiptLabel.append(document.createTextNode(` اخترت الوصل: ${f.name}`));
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
      if (!o || !f) return feedback.fields([[document.getElementById("receipt-file"), "اختار صورة الوصل بالبداية"]]);
      const btn = document.getElementById("receipt-submit-btn");
      btn.disabled = true;
      btn.textContent = "دا نرفع الوصل…";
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
        feedback.success(document.getElementById("preview-go-pay"), "وصلت صورة الوصل. من يأكّده الباحث، ينفتح التنزيل.");
      } catch {
        feedback.error(btn, "ما كدرنا ندزّ الوصل. تأكّد من الصورة وجرّب مرة ثانية.", () => recForm.requestSubmit(btn));
        btn.disabled = false;
        btn.textContent = "دزّ وصل الدفع";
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
  const unlockedRev = document.getElementById("unlocked-rev-btn");
  if (unlockedRev) unlockedRev.onclick = () => { const o = getSelectedOrder(); if (o) openFreeRevisionModal(o, unlockedRev); };

  // EARN 20%
  document.querySelectorAll("[data-copy-ref]").forEach((copyRef) => {
    copyRef.onclick = () => feedback.copy(copyRef, getReferralLink());
  });
  document.querySelectorAll("[data-tier]").forEach((b) => {
    b.onclick = async () => {
      const tier = b.dataset.tier;
      const { error } = await supabase.from("profiles").update({ partner_tier: tier }).eq("id", state.user.id);
      await loadUserData();
      render();
      const choice = document.querySelector(`[data-tier="${CSS.escape(tier)}"]`);
      if (error) feedback.error(choice, "ما كدرنا نغيّر نوع حساب الشراكة.", () => choice?.click());
      else feedback.success(choice, "غيّرنا نوع حساب الشراكة");
    };
  });
  document.querySelectorAll("[data-pmethod]").forEach((b) => {
    b.onclick = async () => {
      const m = b.dataset.pmethod;
      if (state.partner) state.partner.payout_method = m;
      const { error } = await supabase.from("profiles").update({ payout_method: m }).eq("id", state.user.id);
      render();
      const choice = document.querySelector(`[data-pmethod="${CSS.escape(m)}"]`);
      if (error) feedback.error(choice, "ما كدرنا نحفظ طريقة السحب.", () => choice?.click());
      else feedback.success(choice, "حفظنا طريقة السحب");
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
        feedback.success(document.querySelector(".story-photo-box"), "اخترت الصورة");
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
      if (saveError) feedback.error(result, "ما كدرنا نحفظ إعدادات الستوري.", saveStory);
      else if (photoError) feedback.error(result, "حفظنا الإعدادات، بس الصورة ما انرفعت.", saveStory);
      else feedback.success(result, "حفظنا إعدادات الستوري");
    };
    storySaveReady.onclick = saveStory;
  }

  const dlHd = document.getElementById("story-download-hd");
  if (dlHd) {
    dlHd.onclick = async () => {
      if (!feedback.busy(dlHd, "دا ننزّل الملف", true)) return;
      const retry = () => dlHd.click();
      const task = startIslandTask("دا نجهّز صورة الستوري", "PNG · HD", dlHd, retry);
      try {
        const canvas = await exportStoryCanvasHD();
        const a = document.createElement("a");
        a.download = `bahth-graduation-story-${Date.now()}.png`;
        a.href = canvas.toDataURL("image/png");
        a.click();
        feedback.downloaded(dlHd);
        task.done("تم تنزيل صورة الستوري");
      } catch {
        const message = "ما كدرنا ننزّل صورة الستوري.";
        task.error(message);
        feedback.error(dlHd, message, retry);
      }
    };
  }
  const shareBtn = document.getElementById("story-share-btn");
  if (shareBtn) {
    shareBtn.onclick = async () => {
      if (!feedback.busy(shareBtn, "دا نجهّز الصورة", true)) return;
      try {
        const canvas = await exportStoryCanvasHD();
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
        if (!blob) throw new Error("Image export failed");
        const file = new File([blob], "bahth-graduation-2027.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({ title: "ستوري التخرج الرسمي — منصة بحثي", files: [file] });
            feedback.success(shareBtn, "تشاركت الصورة");
            return;
          } catch (_) {}
        }
        const a = document.createElement("a");
        a.download = "bahth-graduation-2027.png";
        const url = URL.createObjectURL(blob);
        a.href = url;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 60_000);
        feedback.success(shareBtn, "الصورة جاهزة تشاركها على إنستغرام أو واتساب أو سناب");
      } catch {
        feedback.error(shareBtn, "ما كدرنا نجهّز الصورة.", () => shareBtn.click());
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
  await loadPublicConfig();
  if (returnScreen === "wizard-1" && pages > 0) selectWizardPackage(pages);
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
    feedback.error(document.getElementById("auth-google-btn"), "تسجيل Google ما اكتمل. جرّب مرة ثانية أو استخدم بريدك.", () => document.getElementById("auth-google-btn")?.click());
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
