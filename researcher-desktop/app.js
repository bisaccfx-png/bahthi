import { feedback } from "./feedback.js";
import { icon } from "./icons.js";
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm";

// ============================================================================
// 1. SUPABASE CONNECTION (Brand-New Clean Project: bahth-apple-platform)
// ============================================================================
const SUPABASE_URL = "https://vgxrafxnbvodklaujsbw.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_mtWhVwDIRo478dy0RXdlUg_y0jgqx6S";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

// ============================================================================
// 2. STATE & LABELS
// ============================================================================
const STATUS_META = {
  new: { label: "طلب جديد", cls: "badge-purple" },
  in_progress: { label: "قيد الإعداد", cls: "badge-blue" },
  ready_preview: { label: "بانتظار الدفع", cls: "badge-amber" },
  awaiting_payment: { label: "وصل مرفوع", cls: "badge-amber" },
  paid_unlocked: { label: "مكتمل ومسلّم", cls: "badge-emerald", icon: "check" },
  revision_requested: { label: "تعديل مجاني", cls: "badge-red" },
  completed: { label: "مكتمل ومسلّم", cls: "badge-emerald", icon: "check" },
};

const PAYOUT_LABELS = {
  zaincash: "زين كاش",
  kicard: "كي كارد",
  mastercard: "ماستر كارد",
  asia: "آسيا",
};

const TIER_LABELS = {
  student: "تحدي 5 زملاء",
  class_rep: "ممثل مرحلة",
  college_page: "صفحة كلية",
  alumni: "مجرّب",
};

const state = {
  theme: localStorage.getItem("bahth_desk_theme") || "light",
  user: null,
  profile: null,
  authTab: "login",
  screen: "orders", // orders | detail | payments | partners | followups
  folderFilter: "all", // all | new | full | quick | in_progress | awaiting_payment | completed | revision
  searchQuery: "",
  selectedOrderId: null,
  selectedPartnerId: null,
  detailTab: "cover", // cover | tools | whatsapp
  realtimeOnline: false,
  realtimeChannel: null,
  orders: [],
  receipts: [],
  partners: [],
  followups: [],
  paymentSettings: {
    account_name: "حساب منصة بحثي للبحوث العلمية",
    payment_methods_label: "زين كاش • ماستر كارد • كي كارد",
    wallet_number: "0770 123 4567",
    whatsapp_support: "9647701234567",
    qr_image_url: null,
    lock_download_before_payment: true,
    min_payout_iqd: 10000,
  },
};

document.documentElement.setAttribute("data-theme", state.theme);

// ============================================================================
// 3. HELPERS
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

function fmtBytes(b) {
  if (!b) return "";
  if (b < 1024 * 1024) return `${Math.round(b / 1024)} KB`;
  return `${(b / (1024 * 1024)).toFixed(1)} MB`;
}

function initialChar(name) {
  return (name || "ط").trim().charAt(0) || "ط";
}

function waUrl(phone, text) {
  let cleaned = String(phone || "").replace(/[^0-9]/g, "");
  if (cleaned.startsWith("07")) cleaned = "964" + cleaned.slice(1);
  return `https://wa.me/${cleaned || "9647701234567"}?text=${encodeURIComponent(text)}`;
}

function isStaff() {
  return state.profile && ["researcher", "admin"].includes(state.profile.role);
}

function fallbackQrSvg() {
  return `
    <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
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
      <rect x="68" y="68" width="44" height="44" rx="10" fill="#0071E3"/>
      <text x="90" y="95" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="sans-serif">بحثي</text>
    </svg>`;
}

function openModal(html) {
  const root = document.getElementById("modal-root");
  root.innerHTML = `<div class="modal-card">${html}</div>`;
  root.classList.remove("hidden");
  root.onclick = (e) => {
    if (e.target === root) closeModal();
  };
}

function closeModal() {
  document.getElementById("modal-root").classList.add("hidden");
}

// ============================================================================
// 4. DATA LOADING & REALTIME SYNC (SUPABASE)
// ============================================================================
async function loadProfile() {
  if (!state.user) return;
  const { data } = await supabase.from("profiles").select("*").eq("id", state.user.id).maybeSingle();
  state.profile = data || null;
}

async function loadWorkspaceData() {
  if (!isStaff()) return;

  const [ordersRes, receiptsRes, followupsRes, settingsRes, partnersRes] = await Promise.all([
    supabase
      .from("research_orders")
      .select("*, student:profiles!research_orders_student_id_fkey(full_name, email, phone, university)")
      .order("created_at", { ascending: false }),
    supabase
      .from("payment_receipts")
      .select("*, order:research_orders(order_code, title, university, price_iqd, referral_code_used, referrer_id, download_unlocked), student:profiles!payment_receipts_student_id_fkey(full_name, university, phone)")
      .order("created_at", { ascending: false }),
    supabase
      .from("followups_and_revisions")
      .select("*, order:research_orders(order_code, title, whatsapp_phone, student_names), student:profiles!followups_and_revisions_student_id_fkey(full_name, phone)")
      .order("created_at", { ascending: false }),
    supabase.from("payment_settings").select("*").eq("id", 1).maybeSingle(),
    supabase.rpc("get_staff_partners_overview"),
  ]);

  if (ordersRes.data) state.orders = ordersRes.data;
  if (receiptsRes.data) state.receipts = receiptsRes.data;
  if (followupsRes.data) state.followups = followupsRes.data;
  if (settingsRes.data) state.paymentSettings = { ...state.paymentSettings, ...settingsRes.data };
  if (Array.isArray(partnersRes.data)) {
    state.partners = partnersRes.data;
    if (!state.selectedPartnerId && state.partners.length) {
      state.selectedPartnerId = state.partners[0].id;
    }
  }
}

function setupRealtime() {
  if (state.realtimeChannel) {
    supabase.removeChannel(state.realtimeChannel);
    state.realtimeChannel = null;
  }
  if (!isStaff()) return;

  state.realtimeChannel = supabase
    .channel("researcher-workspace-live")
    .on("postgres_changes", { event: "*", schema: "public", table: "research_orders" }, async (payload) => {
      await loadWorkspaceData();
      if (payload.eventType === "INSERT") {
        feedback.softNotice(`طلب بحث جديد من منصة الطالب: ${payload.new.order_code}`);
      }
      render();
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "payment_receipts" }, async (payload) => {
      await loadWorkspaceData();
      if (payload.eventType === "INSERT") {
        feedback.softNotice(`وصل دفع جديد مرفوع للتحقق (${fmtIQD(payload.new.amount_iqd)})`);
      }
      render();
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "followups_and_revisions" }, async (payload) => {
      await loadWorkspaceData();
      if (payload.eventType === "INSERT") {
        feedback.softNotice(`متابعة/تعديل جديد: ${payload.new.title}`);
      }
      render();
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "payout_requests" }, async (payload) => {
      await loadWorkspaceData();
      if (payload.eventType === "INSERT") {
        feedback.softNotice(`طلب سحب أرباح جديد (${fmtIQD(payload.new.amount_iqd)})`);
      }
      render();
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "payment_settings" }, async () => {
      await loadWorkspaceData();
      render();
    })
    .subscribe((status) => {
      state.realtimeOnline = status === "SUBSCRIBED";
      const pill = document.getElementById("sync-status-label");
      if (pill) {
        pill.textContent = state.realtimeOnline
          ? "متصل ومزامَن • منصة الطالب (Supabase)"
          : "جاري المزامنة مع منصة الطالب...";
      }
    });
}

// ============================================================================
// 5. COMPUTED COUNTS & FILTERS
// ============================================================================
function getCounts() {
  const orders = state.orders;
  return {
    all: orders.length,
    newCount: orders.filter((o) => o.status === "new").length,
    fullCount: orders.filter((o) => o.submission_mode === "full").length,
    quickCount: orders.filter((o) => o.submission_mode === "quick").length,
    inProgress: orders.filter((o) => ["new", "in_progress"].includes(o.status)).length,
    awaitingPayment: orders.filter((o) => ["ready_preview", "awaiting_payment"].includes(o.status) && !o.download_unlocked).length,
    completed: orders.filter((o) => o.download_unlocked || o.status === "completed").length,
    pendingReceipts: state.receipts.filter((r) => r.status === "pending").length,
    openFollowups: state.followups.filter((f) => f.status !== "resolved").length,
    partnersActive: state.partners.filter((p) => Number(p.total_referrals) > 0 || Number(p.available_iqd) > 0).length,
  };
}

function getFilteredOrders() {
  const q = state.searchQuery.trim().toLowerCase();
  return state.orders.filter((o) => {
    if (state.folderFilter === "new" && o.status !== "new") return false;
    if (state.folderFilter === "full" && o.submission_mode !== "full") return false;
    if (state.folderFilter === "quick" && o.submission_mode !== "quick") return false;
    if (state.folderFilter === "in_progress" && !["new", "in_progress"].includes(o.status)) return false;
    if (state.folderFilter === "awaiting_payment" && !(["ready_preview", "awaiting_payment"].includes(o.status) && !o.download_unlocked)) return false;
    if (state.folderFilter === "completed" && !(o.download_unlocked || o.status === "completed")) return false;
    if (state.folderFilter === "revision" && o.status !== "revision_requested") return false;

    if (q) {
      const hay = `${o.order_code} ${o.title} ${o.student_names} ${o.university} ${o.whatsapp_phone || ""} ${o.referral_code_used || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

// ============================================================================
// 6. AUTH GATE (APPLE WORKSPACE LOGIN / RESEARCHER ACTIVATION)
// ============================================================================
function renderAuthGate() {
  const needsActivation = Boolean(state.user) && !isStaff();
  const isLogin = state.authTab === "login";

  return `
    <div class="auth-gate">
      <div class="auth-box">
        <div class="row-between" style="margin-bottom:14px;">
          <div class="brand-id">
            <img src="./assets/logo-desktop.png" alt="منصة بحثي" />
            <div>
              <div class="brand-name">منصة بحثي — لوحة الباحث</div>
              <div class="brand-sub">Apple Workspace • مزامنة Supabase</div>
            </div>
          </div>
          <button class="theme-btn" id="toggle-theme-btn" title="تبديل الوضع" aria-label="تبديل الوضع">${icon(state.theme === "dark" ? "sun" : "moon")}</button>
        </div>

        ${
          needsActivation
            ? `
          <h2 class="h2" style="margin-bottom:6px;">تفعيل صلاحية الباحث الأكاديمي</h2>
          <p class="sub" style="margin-bottom:14px;">أنت مسجّل الدخول بحساب <strong class="mono">${esc(state.user.email)}</strong>. أدخل رمز تفعيل لوحة الباحث للوصول إلى جميع الطلبات والمدفوعات.</p>
          <form id="activate-staff-form">
            <div class="field">
              <label>رمز تفعيل لوحة الباحث *</label>
              <input id="staff-code" class="input mono" required placeholder="أدخل رمز التفعيل" />
            </div>
            <button type="submit" class="btn btn-blue btn-block" id="activate-btn">تفعيل الدخول للوحة الباحث ${icon("check")}</button>
          </form>
          <button class="btn btn-outline btn-block" style="margin-top:8px;" id="gate-signout">تسجيل الخروج</button>`
            : `
          <div class="seg-tabs">
            <button class="seg-tab ${isLogin ? "active" : ""}" data-atab="login">تسجيل دخول الباحث</button>
            <button class="seg-tab ${!isLogin ? "active" : ""}" data-atab="signup">إنشاء حساب باحث جديد</button>
          </div>
          <form id="desk-auth-form">
            ${
              !isLogin
                ? `<div class="field"><label>اسم الباحث *</label><input id="d-name" class="input" required placeholder="د. / أ. الاسم الكامل" /></div>`
                : ""
            }
            <div class="field"><label>البريد الإلكتروني *</label><input id="d-email" type="email" class="input ltr" required placeholder="researcher@bahth.iq" /></div>
            <div class="field"><label>كلمة المرور *</label><input id="d-pass" type="password" class="input" required minlength="6" placeholder="••••••••" /></div>
            ${
              !isLogin
                ? `<div class="field"><label>رمز تفعيل لوحة الباحث *</label><input id="d-code" class="input mono" required placeholder="أدخل رمز التفعيل" /></div>`
                : ""
            }
            <button type="submit" class="btn btn-blue btn-block" id="desk-auth-btn">
              ${isLogin ? "دخول إلى لوحة الباحث" : "إنشاء حساب باحث وتفعيل اللوحة"}
            </button>
          </form>
          <div style="margin-top:14px;padding:10px 12px;border-radius:10px;background:var(--surface-soft);font-size:11.5px;color:var(--muted);">
            ${icon("lock")} محمي بصلاحيات Row-Level Security في مشروع Supabase الجديد (<span class="mono">bahth-apple-platform</span>).
          </div>`
        }
      </div>
    </div>
  `;
}

// ============================================================================
// 7. SIDEBAR + TOPBAR SHELL (EXACT APPLE WORKSPACE LAYOUT)
// ============================================================================
function renderShell(mainHtml, breadcrumbHtml, topPillText, topPillIcon) {
  const c = getCounts();
  return `
    <div class="workspace">
      <aside class="sidebar">
        <div class="brand-header">
          <div class="brand-id">
            <img src="./assets/logo-desktop.png" alt="منصة بحثي" />
            <div>
              <div class="brand-name">منصة بحثي</div>
              <div class="brand-sub">12 باحثاً أكاديمياً</div>
            </div>
          </div>
          <button class="theme-btn" id="toggle-theme-btn" title="الوضع الفاتح / الداكن" aria-label="الوضع الفاتح / الداكن">${icon(state.theme === "dark" ? "sun" : "moon")}</button>
        </div>

        <div class="search-box">
          <input id="global-search" type="search" value="${esc(state.searchQuery)}" placeholder="بحث في الطلبات..." />
          <span class="search-kbd">${icon("command")}K</span>
        </div>

        <nav class="nav-list">
          <button class="nav-item ${["orders", "detail"].includes(state.screen) ? "active" : ""}" data-screen="orders">
            <span class="nav-label">${icon("folder")} الطلبات</span>
            <span class="nav-count">${c.all}</span>
          </button>
          <button class="nav-item ${state.screen === "payments" ? "active" : ""}" data-screen="payments">
            <span class="nav-label">${icon("credit-card")} الدفع والباركود</span>
            <span class="nav-count ${c.pendingReceipts ? "alert" : ""}">${c.pendingReceipts}</span>
          </button>
          <button class="nav-item ${state.screen === "partners" ? "active" : ""}" data-screen="partners">
            <span class="nav-label">${icon("coins")} اربح معنا 20%</span>
            <span class="nav-count">${c.partnersActive || state.partners.length}</span>
          </button>
          <button class="nav-item ${state.screen === "followups" ? "active" : ""}" data-screen="followups">
            <span class="nav-label">${icon("edit")} التعديلات والمتابعة</span>
            <span class="nav-count ${c.openFollowups ? "alert" : ""}">${c.openFollowups}</span>
          </button>
        </nav>

        <div class="sidebar-section-label"><span>مجلدات العمل</span>${icon("plus")}</div>
        <div class="nav-list folder-nav">
          <button class="nav-item ${state.screen === "orders" && state.folderFilter === "all" ? "active" : ""}" data-folder="all">
            <span class="row"><span class="folder-dot" style="background:#8E8E93;"></span>جميع الطلبات</span>
            <span class="nav-count">${c.all}</span>
          </button>
          <button class="nav-item ${state.screen === "orders" && state.folderFilter === "new" ? "active" : ""}" data-folder="new">
            <span class="row"><span class="folder-dot" style="background:#A594F9;"></span>طلبات جديدة</span>
            <span class="nav-count">${c.newCount}</span>
          </button>
          <button class="nav-item ${state.screen === "orders" && state.folderFilter === "full" ? "active" : ""}" data-folder="full">
            <span class="row"><span class="folder-dot" style="background:#0071E3;"></span>تقديم كامل (بعنوان)</span>
            <span class="nav-count">${c.fullCount}</span>
          </button>
          <button class="nav-item ${state.screen === "orders" && state.folderFilter === "quick" ? "active" : ""}" data-folder="quick">
            <span class="row"><span class="folder-dot" style="background:#F59E0B;"></span>سريع (بدون عنوان)</span>
            <span class="nav-count">${c.quickCount}</span>
          </button>
          <button class="nav-item ${state.screen === "orders" && state.folderFilter === "in_progress" ? "active" : ""}" data-folder="in_progress">
            <span class="row"><span class="folder-dot" style="background:#38BDF8;"></span>قيد الإعداد (Word & PDF)</span>
            <span class="nav-count">${c.inProgress}</span>
          </button>
          <button class="nav-item ${state.screen === "orders" && state.folderFilter === "awaiting_payment" ? "active" : ""}" data-folder="awaiting_payment">
            <span class="row"><span class="folder-dot" style="background:#D97706;"></span>بانتظار الدفع</span>
            <span class="nav-count">${c.awaitingPayment}</span>
          </button>
          <button class="nav-item ${state.screen === "orders" && state.folderFilter === "completed" ? "active" : ""}" data-folder="completed">
            <span class="row"><span class="folder-dot" style="background:#00C896;"></span>مكتملة ومسلّمة</span>
            <span class="nav-count">${c.completed}</span>
          </button>
          <button class="nav-item" data-screen="partners">
            <span class="row"><span class="folder-dot" style="background:#00C896;"></span>أكواد الإحالة 20%</span>
          </button>
          <button class="nav-item" data-screen="followups">
            <span class="row"><span class="folder-dot" style="background:#FF6978;"></span>طلبات التعديل المجاني</span>
          </button>
        </div>

        <div class="sidebar-footer">
          <div class="sync-pill">
            <span class="sync-dot"></span>
            <span id="sync-status-label">${state.realtimeOnline ? "متصل ومزامَن • منصة الطالب (Supabase)" : "مربوط بـ Supabase Realtime"}</span>
          </div>
          <div class="row-between" style="padding:0 4px;font-size:11.5px;color:var(--muted);">
            <span>${esc(state.profile?.full_name || "باحث")}</span>
            <button id="desk-signout" style="background:none;border:none;color:var(--red);font:inherit;font-weight:700;cursor:pointer;">خروج</button>
          </div>
        </div>
      </aside>

      <div class="main-area">
        <header class="topbar">
          <div class="breadcrumb">${breadcrumbHtml}</div>
          <div class="topbar-meta">
            <span class="meta-pill">${esc(topPillText)}${topPillIcon ? " " + icon(topPillIcon) : ""}</span>
            <button class="btn btn-outline" id="refresh-data-btn" style="padding:5px 10px;">${icon("refresh")} تحديث</button>
          </div>
        </header>
        <main class="content">${mainHtml}</main>
      </div>
    </div>
  `;
}

// ============================================================================
// 8. SCREEN 01 — ORDERS & 4 APPLE 3D FOLDERS
// ============================================================================
function renderOrdersScreen() {
  const c = getCounts();
  const list = getFilteredOrders();

  const html = `
    <div class="page-head">
      <div>
        <h1 class="h1">المجلدات</h1>
      </div>
      <div class="filter-pills" aria-label="تصفية الطلبات">
        <button class="fpill ${state.folderFilter === "all" ? "active" : ""}" data-folder="all">الكل (${c.all})</button>
        <button class="fpill ${state.folderFilter === "new" ? "active" : ""}" data-folder="new">جديد (${c.newCount})</button>
        <button class="fpill ${state.folderFilter === "in_progress" ? "active" : ""}" data-folder="in_progress">قيد الإعداد (${c.inProgress})</button>
        <button class="fpill ${state.folderFilter === "awaiting_payment" ? "active" : ""}" data-folder="awaiting_payment">بانتظار الدفع (${c.awaitingPayment})</button>
      </div>
    </div>

    <div class="folder-grid">
      <button type="button" class="folder-card ${state.folderFilter === "new" ? "selected" : ""}" data-folder="new">
        <span class="folder-icon-wrap folder-purple" aria-hidden="true">
          <span class="folder-back"></span>
          <span class="folder-body">${c.newCount} جديد</span>
        </span>
        <span class="folder-title">طلبات جديدة</span>
        <span class="folder-sub">${c.all} طلبات • ${c.fullCount} كامل و ${c.quickCount} سريع</span>
      </button>

      <button type="button" class="folder-card ${state.folderFilter === "in_progress" ? "selected" : ""}" data-folder="in_progress">
        <span class="folder-icon-wrap folder-blue" aria-hidden="true">
          <span class="folder-back"></span>
          <span class="folder-body">W • docx + pdf</span>
        </span>
        <span class="folder-title">قيد الإعداد (Word & PDF)</span>
        <span class="folder-sub">${c.inProgress} بحوث • رفع الصيغتين للزبون</span>
      </button>

      <button type="button" class="folder-card ${state.folderFilter === "awaiting_payment" ? "selected" : ""}" data-folder="awaiting_payment">
        <span class="folder-icon-wrap folder-gold" aria-hidden="true">
          <span class="folder-back"></span>
          <span class="folder-body">د.ع • ${c.pendingReceipts} وصل</span>
        </span>
        <span class="folder-title">بانتظار الدفع</span>
        <span class="folder-sub">${c.awaitingPayment} معاينة محمية قبل الدفع</span>
      </button>

      <button type="button" class="folder-card" data-screen="followups">
        <span class="folder-icon-wrap folder-red" aria-hidden="true">
          <span class="folder-back"></span>
          <span class="folder-body">${icon("warning")} ${c.openFollowups} متابعة</span>
        </span>
        <span class="folder-title">التعديلات والمتابعة</span>
        <span class="folder-sub">تعديل مجاني • وصولات • واتساب</span>
      </button>
    </div>

    <div class="card orders-card">
      <div class="page-head" style="margin-bottom:12px;">
        <div>
          <h2 class="h2">الطلبات</h2>
          <p class="sub">اختر أي طلب لمراجعة تفاصيل الزبون ورفع الصيغتين (Word & PDF) وإعلامه بالاكتمال</p>
        </div>
      </div>

      ${
        list.length === 0
          ? `<div style="text-align:center;padding:34px 16px;color:var(--muted);">
              <div style="font-size:28px;margin-bottom:6px;">${icon("folder-open")}</div>
              <div style="font-weight:700;color:var(--ink);">لا توجد طلبات في هذا المجلد حالياً</div>
              <div class="sub">بمجرد إرسال أي طالب طلبه من منصة الهاتف سيظهر هنا فوراً عبر Supabase Realtime.</div>
             </div>`
          : `<div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>عنوان البحث والطلب</th>
                    <th>الطالب والجامعة</th>
                    <th>الحالة</th>
                    <th>الإجراء</th>
                  </tr>
                </thead>
                <tbody>
                  ${list
                    .map((o) => {
                      const sm = STATUS_META[o.status] || { label: o.status, cls: "badge-blue" };
                      return `
                        <tr>
                          <td>
                            <div style="font-weight:800;font-size:13.5px;color:var(--ink);">${esc(o.title)}</div>
                            <div class="sub">
                              <span class="mono">${esc(o.order_code)}</span> •
                              ${o.submission_mode === "quick" ? "تقديم سريع (بدون عنوان)" : "تقديم كامل"} •
                              ${esc(o.discipline)} • ${o.pages_count} ص
                              ${o.referral_code_used ? ` • عبر <span class="mono">${esc(o.referral_code_used)}</span>` : ""}
                            </div>
                          </td>
                          <td>
                            <div class="row">
                              <span class="avatar">${esc(initialChar(o.student_names))}</span>
                              <div>
                                <div style="font-weight:700;">${esc(o.student_names)}</div>
                                <div class="sub">${esc(o.university)} • <span class="ltr">${esc(o.whatsapp_phone || o.student?.phone || "—")}</span></div>
                              </div>
                            </div>
                          </td>
                          <td><span class="badge ${sm.cls}">${esc(sm.label)}${sm.icon ? icon(sm.icon) : ""}</span></td>
                          <td><button class="btn btn-blue" data-open-order="${o.id}">فتح الطلب ${icon("chevron-next")}</button></td>
                        </tr>`;
                    })
                    .join("")}
                </tbody>
              </table>
             </div>`
      }
    </div>
  `;

  return renderShell(
    html,
    `<span>مجلدات العمل</span> ${icon("chevron-next")} <span class="current">الطلبات النشطة</span>`,
    "فريق أكاديمي مختص • 2–5 أيام • معاينة محمية"
  );
}

// ============================================================================
// 9. SCREEN 02 — ORDER DETAIL & DUAL FORMAT UPLOAD (WORD + PDF)
// ============================================================================
function renderDetailScreen() {
  const o = state.orders.find((x) => x.id === state.selectedOrderId) || state.orders[0];
  if (!o) return renderOrdersScreen();

  const hasWord = Boolean(o.word_file_path);
  const hasPdf = Boolean(o.pdf_file_path);
  const uploadedCount = (hasWord ? 1 : 0) + (hasPdf ? 1 : 0);
  const notified = Boolean(o.student_notified_at);
  const ps = o.preview_summary || {};
  const waMsg = `مرحباً ${o.student_names}، معك فريق منصة بحثي بخصوص طلبك ${o.order_code} (${o.title}).`;

  const html = `
    <div class="page-head">
      <div>
        <h1 class="h1">${esc(o.title)}.</h1>
        <p class="sub">
          <button type="button" class="copy-order-code mono" id="copy-order-code" data-order-code="${esc(o.order_code)}"
            aria-label="نسخ رقم الطلب ${esc(o.order_code)}" title="نسخ رقم الطلب">${esc(o.order_code)} ${icon("copy")}</button> • ${esc(o.student_names)} (${esc(o.whatsapp_phone || o.student?.phone || "—")}) •
          ${esc(o.university)} — ${esc(o.college || o.discipline)} •
          ${o.submission_mode === "quick" ? "تقديم سريع" : "تقديم كامل"}
        </p>
      </div>
      <div class="row">
        <select id="detail-status-sel" class="select" style="width:auto;">
          ${Object.entries(STATUS_META)
            .map(([k, m]) => `<option value="${k}" ${o.status === k ? "selected" : ""}>${m.label}</option>`)
            .join("")}
        </select>
        <a class="btn btn-soft-emerald" target="_blank" rel="noopener" href="${waUrl(o.whatsapp_phone || o.student?.phone, waMsg)}">واتساب الزبون</a>
      </div>
    </div>

    <div class="step-strip">
      <div class="step-pill-box done">${icon("check")} 1. استلام تفاصيل الزبون</div>
      <div class="step-pill-box ${uploadedCount === 2 ? "done" : "active"}">${icon(uploadedCount === 2 ? "check" : "circle-dot")} 2. الإعداد ورفع Word & PDF (${uploadedCount}/2)</div>
      <div class="step-pill-box ${o.download_unlocked ? "done" : notified ? "active" : ""}">${o.download_unlocked ? icon("check") : notified ? icon("circle-dot") : "3."} إعلام الزبون والمعاينة والدفع</div>
    </div>

    <div class="split-detail">
      <!-- RIGHT COLUMN: STUDENT DETAILS -->
      <div>
        <div class="card" style="background:var(--blue-tint);border-color:rgba(0,113,227,0.28);">
          <div style="font-weight:800;color:var(--blue);font-size:13px;">قاعدة الهيكلة: المبحث الأول (منهجية البحث) بدون مصادر نهائياً</div>
          <div class="sub" style="color:var(--ink-2);margin-top:3px;">
            المصادر والتوثيق في المبحث الثاني (الإطار النظري) فقط • نظام التوثيق: ${esc(o.citation_style)} • ${esc(o.methodology)}
          </div>
        </div>

        <div class="card">
          <div class="row-between" style="margin-bottom:12px;">
            <h2 class="h2" style="font-size:16px;">تفاصيل الطلب المرسلة من منصة الزبون (نموذج 1 + المواصفات + المرفقات)</h2>
            <span class="badge badge-blue">نموذج (1)</span>
          </div>

          <div class="stack-8">
            <div style="padding:12px;border-radius:12px;background:var(--surface-soft);">
              <div class="row-between" style="margin-bottom:4px;">
                <strong>بيانات الغلاف الجامعي</strong>
                <span class="badge badge-purple">${esc(o.discipline)}</span>
              </div>
              <div class="sub" style="color:var(--ink-2);">
                ${esc(o.university)} • ${esc(o.college || "—")} • ${esc(o.department || "—")}<br/>
                الطالب: <strong>${esc(o.student_names)}</strong> (${esc(o.stage || "المرحلة الرابعة")}) •
                المشرف: ${esc(o.supervisor_title || "")} ${esc(o.supervisor_name || "غير محدد")} • ${esc(o.graduation_year || "2027")}
              </div>
            </div>

            <div style="padding:12px;border-radius:12px;background:var(--surface-soft);">
              <div class="row-between" style="margin-bottom:4px;">
                <strong>المواصفات والباقة</strong>
                <span class="badge badge-emerald">${fmtIQD(o.price_iqd)}</span>
              </div>
              <div class="sub" style="color:var(--ink-2);">
                نوع البحث: ${o.research_type === "applied" ? "ميداني / تطبيقي" : o.research_type === "theoretical" ? "نظري / مكتبي" : "حسب الأنسب"} •
                <strong>${o.pages_count} صفحة</strong> • اللغة: ${esc(o.language)} • التوثيق: ${esc(o.citation_style)}<br/>
                هيكلية المباحث: ${esc(o.chapters_structure)} • موعد التسليم: ${esc(o.due_date || "خلال 2–5 أيام")}
              </div>
            </div>

            <div style="padding:12px;border-radius:12px;background:var(--surface-soft);">
              <div class="row-between" style="margin-bottom:4px;">
                <strong>الأدوات والمرفقات والملاحظات</strong>
                ${o.attachment_path ? `<button class="btn btn-soft-blue" style="padding:4px 10px;font-size:11.5px;" id="dl-student-att">${icon("download")} تحميل مرفق الزبون</button>` : `<span class="badge badge-blue">بدون مرفق</span>`}
              </div>
              <div class="sub" style="color:var(--ink-2);">
                مكان التطبيق: ${esc(o.application_place || "—")} •
                التمهيدية: ${o.include_quran ? `الآية ${icon("check")}` : ""} ${o.include_dedication ? `• الإهداء ${icon("check")}` : ""} ${o.include_arabic_abstract ? `• المستخلص ${icon("check")}` : ""} ${o.include_english_abstract ? `• Abstract ${icon("check")}` : ""}<br/>
                ${o.attachment_name ? `مرفق الزبون: <strong>${esc(o.attachment_name)}</strong><br/>` : ""}
                ملاحظات الزبون: ${esc(o.notes || "لا توجد ملاحظات إضافية")} • واتساب: <span class="ltr">${esc(o.whatsapp_phone || o.student?.phone || "—")}</span>
              </div>
            </div>
          </div>

          <div style="margin-top:14px;border-top:1px solid var(--border);padding-top:12px;">
            <div style="font-weight:700;font-size:12.5px;margin-bottom:8px;">ملخص المعاينة النصي للزبون (اختياري — يظهر مع صفحات PDF المحمية)</div>
            <div class="field"><input id="ps-ch1" class="input" value="${esc(ps.ch1 || "")}" placeholder="مقتطف المبحث الأول (المنهجية — بدون مصادر)..." /></div>
            <div class="field"><input id="ps-ch2" class="input" value="${esc(ps.ch2 || "")}" placeholder="مقتطف المبحث الثاني (الإطار النظري مع التوثيق)..." /></div>
            <div class="field"><input id="ps-ch3" class="input" value="${esc(ps.ch3 || "")}" placeholder="مقتطف المبحث الثالث (التطبيقي والنتائج)..." /></div>
          </div>
        </div>
      </div>

      <!-- LEFT COLUMN: DUAL FORMAT UPLOAD & NOTIFY -->
      <div>
        <div class="card">
          <div class="row-between" style="margin-bottom:6px;">
            <h2 class="h2" style="font-size:16px;">رفع ملف البحث بالصيغتين</h2>
            <span class="badge ${uploadedCount === 2 ? "badge-emerald" : "badge-amber"}">صيغتان • ${uploadedCount}/2</span>
          </div>
          <p class="sub" style="margin-bottom:14px;">ارفع ملفي Word و PDF لتفعيل المعاينة المحمية للزبون وفتح التنزيل بعد الدفع.</p>

          <div class="upload-slot word">
            <div class="row-between">
              <div class="row">
                <div class="file-icon-box w">W</div>
                <div>
                  <div style="font-weight:800;font-size:13px;">1. ملف Word النهائي (.docx)</div>
                  <div class="sub" style="color:${hasWord ? "var(--emerald)" : "var(--muted)"};">
                    ${hasWord ? `${icon("check")} ${esc(o.word_file_name)} (${fmtBytes(o.word_file_size)})` : "لم يُرفع ملف Word بعد"}
                  </div>
                </div>
              </div>
              <label class="btn btn-blue" for="upload-word-input" style="cursor:pointer;">${hasWord ? "استبدال Word" : "رفع Word"} ${icon("upload")}</label>
              <input id="upload-word-input" type="file" accept=".doc,.docx" class="hidden" />
            </div>
          </div>

          <div class="upload-slot pdf">
            <div class="row-between">
              <div class="row">
                <div class="file-icon-box p">PDF</div>
                <div>
                  <div style="font-weight:800;font-size:13px;">2. نسخة PDF للطباعة (.pdf)</div>
                  <div class="sub" style="color:${hasPdf ? "var(--emerald)" : "var(--muted)"};">
                    ${hasPdf ? `${icon("check")} ${esc(o.pdf_file_name)} (${fmtBytes(o.pdf_file_size)})` : "لم تُرفع نسخة PDF بعد"}
                  </div>
                </div>
              </div>
              <label class="btn btn-soft-red" for="upload-pdf-input" style="cursor:pointer;">${hasPdf ? "استبدال PDF" : "رفع PDF"} ${icon("upload")}</label>
              <input id="upload-pdf-input" type="file" accept=".pdf" class="hidden" />
            </div>
          </div>

          <div style="font-size:11.5px;color:var(--muted);margin-top:8px;">
            ${icon("lock")} تُقفل الصيغتان تلقائياً في Supabase Storage وتُعرض للزبون «معاينة محمية» حتى تأكيد الدفع.
          </div>
        </div>

        <div class="dark-panel">
          <span class="badge badge-emerald">الخطوة النهائية بعد رفع الصيغتين ${icon("check")}</span>
          <h2 class="h2" style="color:#fff;margin-top:10px;">إعلام الزبون بأن بحثه قد كمل</h2>
          <p class="sub" style="color:#A1A1A6;margin:4px 0 14px;">
            يرسل إشعاراً فورياً للزبون في تطبيق الطالب ويفتح له شاشة «المعاينة المحمية» ثم الدفع بالباركود.
          </p>
          <button class="btn btn-emerald btn-block" id="notify-ready-btn" ${uploadedCount < 2 ? "disabled" : ""}>
            ${notified ? "تحديث وإعادة إعلام الزبون بالاكتمال" : "إعلام الزبون بأن بحثه قد كمل"} ${icon("check")}
          </button>
          <div class="row-between" style="margin-top:12px;font-size:11.5px;color:#A1A1A6;">
            <span>${icon(hasWord ? "check" : "circle")} ${hasWord ? "Word (.docx) مرفوع" : "بانتظار Word"}</span>
            <span>${icon(hasPdf ? "check" : "circle")} ${hasPdf ? "PDF (.pdf) مرفوع" : "بانتظار PDF"}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  return renderShell(
    html,
    `<button data-screen="orders">الطلبات النشطة</button> ${icon("chevron-next")} <span class="mono">${esc(o.order_code)}</span> ${icon("chevron-next")} <span class="current">تفاصيل الطلب ورفع البحث</span>`,
    `${o.pages_count} صفحة • 2–5 أيام • ${fmtIQD(o.price_iqd)}`
  );
}

// ============================================================================
// 10. SCREEN 03 — PAYMENTS & ACTIVE QR CODE
// ============================================================================
function renderPaymentsScreen() {
  const ps = state.paymentSettings;

  const html = `
    <div class="page-head">
      <div>
        <h1 class="h1">الدفع والباركود.</h1>
        <p class="sub">تأكيد صورة وصل الدفع يفتح تنزيل Word و PDF تلقائياً للزبون ويُضيف عمولة 20% (د.ع) لحساب صاحب الكود.</p>
      </div>
    </div>

    <div class="split-detail payment-layout">
      <!-- RECEIPTS TABLE -->
      <div class="card">
        <h2 class="h2" style="font-size:16px;margin-bottom:12px;">وصولات الدفع المرفوعة من الطلبة</h2>
        ${
          state.receipts.length === 0
            ? `<div style="text-align:center;padding:30px 14px;color:var(--muted);">لا توجد وصولات دفع مرفوعة بعد.</div>`
            : `<div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>الطالب والوصل والعمولة</th>
                      <th>الإجراء والتحقق</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${state.receipts
                      .map((r) => {
                        const comm = r.order?.referrer_id ? Math.round(r.amount_iqd * 0.2) : 0;
                        return `
                          <tr>
                            <td>
                              <div class="row">
                                <span class="avatar">${esc(initialChar(r.student?.full_name))}</span>
                                <div>
                                  <div style="font-weight:800;">
                                    ${fmtIQD(r.amount_iqd)} • <span class="mono">${esc(r.order?.order_code || "")}</span>
                                    ${r.status === "pending" ? `<span class="badge badge-amber">وصل مرفوع ${icon("check")}</span>` : r.status === "confirmed" ? `<span class="badge badge-emerald">تم التأكيد ${icon("check")}</span>` : `<span class="badge badge-red">مرفوض</span>`}
                                  </div>
                                  <div class="sub">${esc(r.student?.full_name || "")} • ${esc(r.order?.university || r.student?.university || "")}</div>
                                  <div class="sub">
                                    ${esc(PAYOUT_LABELS[r.payment_method] || r.payment_method)}
                                    ${r.transfer_reference ? ` • ${esc(r.transfer_reference)}` : ""}
                                    ${comm ? ` • كود <span class="mono">${esc(r.order?.referral_code_used)}</span> ${icon("arrow-next")} <strong style="color:var(--emerald);">عمولة +${fmtIQD(comm)}</strong>` : " • تسجيل مباشر"}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div class="row" style="flex-wrap:wrap;">
                                <button class="btn btn-outline" data-result-receipt="${esc(r.id)}" data-view-receipt="${esc(r.receipt_path)}" data-rec-code="${esc(r.order?.order_code || "")}">عرض الوصل</button>
                                ${
                                  r.status === "pending"
                                    ? `<button class="btn btn-emerald" data-approve-receipt="${r.id}">تأكيد وفتح التنزيل ${icon("check")}</button>
                                       <button class="btn btn-soft-red" data-reject-receipt="${r.id}">رفض</button>`
                                    : r.status === "confirmed"
                                    ? `<span class="badge badge-emerald">تم التأكيد وفتح التنزيل ${icon("check")}</span>`
                                    : `<span class="badge badge-red">تم طلب إعادة الرفع</span>`
                                }
                              </div>
                            </td>
                          </tr>`;
                      })
                      .join("")}
                  </tbody>
                </table>
               </div>`
        }
      </div>

      <!-- ACTIVE PAYMENT QR PANEL -->
      <div class="dark-panel">
        <h2 class="h2" style="color:#fff;text-align:center;">باركود الدفع الفعّال</h2>
        <p class="sub" style="color:#A1A1A6;text-align:center;">يظهر للطالب فور معاينة بحثه في تطبيق الهاتف</p>

        <div class="qr-preview-box">
          ${ps.qr_image_url ? `<img src="${esc(ps.qr_image_url)}" alt="باركود الدفع" />` : fallbackQrSvg()}
        </div>

        <label class="btn btn-blue btn-block" for="upload-qr-input" style="cursor:pointer;margin-bottom:14px;">
          تغيير صورة الباركود ${icon("upload")}
        </label>
        <input id="upload-qr-input" type="file" accept="image/*" class="hidden" />

        <form id="qr-settings-form">
          <div class="field">
            <label style="color:#D1D1D6;">اسم الحساب</label>
            <input id="qs-name" class="input" value="${esc(ps.account_name)}" />
          </div>
          <div class="field">
            <label style="color:#D1D1D6;">طرق الدفع الظاهرة</label>
            <input id="qs-methods" class="input" value="${esc(ps.payment_methods_label)}" />
          </div>
          <div class="field">
            <label style="color:#D1D1D6;">رقم المحفظة / البطاقة</label>
            <input id="qs-wallet" class="input ltr" value="${esc(ps.wallet_number)}" />
          </div>
          <div class="field">
            <label style="color:#D1D1D6;">رقم واتساب الدعم (دولي)</label>
            <input id="qs-wa" class="input ltr" value="${esc(ps.whatsapp_support)}" />
          </div>
          <div class="row-between" style="margin:10px 0 12px;font-size:12px;color:#34D399;font-weight:700;">
            <span>قفل Word & PDF قبل الدفع مفعّل ${icon("check")}</span>
            <input type="checkbox" id="qs-lock" ${ps.lock_download_before_payment ? "checked" : ""} />
          </div>
          <button type="submit" class="btn btn-emerald btn-block">حفظ ومزامنة إعدادات الدفع ${icon("check")}</button>
        </form>
      </div>
    </div>
  `;

  return renderShell(
    html,
    `<span>منصة بحثي</span> ${icon("chevron-next")} <span class="current">الدفع والباركود</span>`,
    "قفل تنزيل Word & PDF قبل الدفع", "check"
  );
}

// ============================================================================
// 11. SCREEN 04 — EARN 20% REFERRALS & PAYOUTS
// ============================================================================
function renderPartnersScreen() {
  const partners = state.partners;
  const active = partners.find((p) => p.id === state.selectedPartnerId) || partners[0] || null;

  const html = `
    <div class="page-head">
      <div>
        <h1 class="h1">أصحاب أكواد الإحالة 20%</h1>
        <p class="sub">اختر أي صاحب كود لترى المسجّلين عبر كوده وطريقة السحب المطلوبة بالدينار العراقي</p>
      </div>
    </div>

    ${
      partners.length === 0
        ? `<div class="card" style="text-align:center;padding:34px;color:var(--muted);">
            لا يوجد طلبة مسجلون بعد. فور إنشاء أي طالب لحسابه سيحصل تلقائياً على كود <span class="mono">BHT-XXXXXX</span> ويظهر هنا.
           </div>`
        : `
      <div class="partner-grid">
        ${partners
          .slice(0, 8)
          .map(
            (p) => `
          <div class="partner-card ${active?.id === p.id ? "selected" : ""}" data-select-partner="${p.id}">
            <div class="row-between" style="margin-bottom:6px;">
              <span class="mono" style="font-size:11px;font-weight:700;color:${active?.id === p.id ? "#34D399" : "var(--blue)"};">${esc(p.referral_code)}</span>
              <span class="badge ${p.has_pending_payout ? "badge-amber" : "badge-emerald"}">${esc(PAYOUT_LABELS[p.payout_method] || "زين كاش")}</span>
            </div>
            <div style="font-weight:800;font-size:14.5px;">${esc(p.full_name)}</div>
            <div class="sub">${esc(TIER_LABELS[p.partner_tier] || "طالب")} • ${p.total_referrals} مسجّلين (${p.paid_referrals} مدفوع)</div>
            <div style="font-size:18px;font-weight:800;margin-top:8px;color:${active?.id === p.id ? "#34D399" : "var(--emerald)"};">${fmtIQD(p.available_iqd)}</div>
          </div>`
          )
          .join("")}
      </div>

      ${
        active
          ? `<div class="card">
              <div class="page-head" style="margin-bottom:14px;">
                <div>
                  <h2 class="h2" style="font-size:16px;">
                    المسجّلون عن طريق كود <span class="mono">${esc(active.referral_code)}</span> — ${esc(active.full_name)} (${esc(TIER_LABELS[active.partner_tier] || "طالب")})
                  </h2>
                  <p class="sub">
                    طريقة السحب المختارة: <strong>${esc(PAYOUT_LABELS[active.payout_method] || "زين كاش")}</strong>
                    <span class="ltr">${esc(active.payout_account || "غير محدد")}</span> •
                    الحد الأدنى للسحب 10,000 د.ع ${Number(active.available_iqd) >= 10000 ? `(مؤهّل للسحب ${icon("check")})` : ""}
                  </p>
                </div>
                <button class="btn btn-emerald" id="pay-partner-btn" data-partner-id="${active.id}" ${Number(active.available_iqd) <= 0 ? "disabled" : ""}>
                  تحويل ${fmtIQD(active.available_iqd)} ${icon("check")}
                </button>
              </div>

              ${
                (active.referrals || []).length === 0
                  ? `<div style="text-align:center;padding:24px;color:var(--muted);">لم يسجّل أي زميل عبر هذا الكود بعد.</div>`
                  : `<div class="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>اسم المسجّل</th>
                            <th>الجامعة والواتساب والبريد</th>
                            <th>رقم الطلب</th>
                            <th>العمولة 20% (د.ع)</th>
                            <th>الحالة</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${active.referrals
                            .map(
                              (r) => `
                            <tr>
                              <td>
                                <div class="row">
                                  <span class="avatar">${esc(initialChar(r.student_name))}</span>
                                  <div>
                                    <div style="font-weight:700;">${esc(r.student_name)}</div>
                                    <div class="sub">${esc(r.university)}</div>
                                  </div>
                                </div>
                              </td>
                              <td class="sub"><span class="ltr">${esc(r.phone || "—")}</span> • <span class="mono">${esc(r.email)}</span></td>
                              <td class="mono" style="font-weight:700;">${esc(r.order_code)}</td>
                              <td style="font-weight:800;color:var(--emerald);">+${fmtIQD(r.commission_iqd)}</td>
                              <td>
                                <span class="badge ${r.status === "earned" ? "badge-emerald" : r.status === "paid_out" ? "badge-blue" : "badge-amber"}">
                                  ${r.status === "earned" ? "مدفوع" : r.status === "paid_out" ? "محوّل" : "بانتظار الدفع"}${r.status === "earned" || r.status === "paid_out" ? " " + icon("check") : ""}
                                </span>
                              </td>
                            </tr>`
                            )
                            .join("")}
                        </tbody>
                      </table>
                     </div>`
              }
             </div>`
          : ""
      }`
    }
  `;

  return renderShell(
    html,
    `<span>منصة بحثي</span> ${icon("chevron-next")} <span class="current">اربح معنا 20%</span>`,
    "عمولة 20% (د.ع) • حد السحب 10,000 د.ع • 5 زملاء = مجاناً"
  );
}

// ============================================================================
// 12. SCREEN 05 — FREE REVISIONS & FOLLOWUPS
// ============================================================================
function renderFollowupsScreen() {
  const openItems = state.followups.filter((f) => f.status !== "resolved");
  const recCount = openItems.filter((f) => f.category === "receipt_reupload").length;
  const quickCount = openItems.filter((f) => f.category === "quick_titles").length;
  const revCount = openItems.filter((f) => f.category === "free_revision").length;

  const catMeta = {
    receipt_reupload: { label: "وصل دفع", cls: "badge-red" },
    quick_titles: { label: "سريع", cls: "badge-amber" },
    free_revision: { label: "تعديل مجاني", cls: "badge-blue" },
  };

  const html = `
    <div class="page-head">
      <div>
        <h1 class="h1">التعديلات والمتابعة</h1>
        <p class="sub">مرتبطة مباشرة بالتعديل المجاني، وصولات الدفع، والتقديم السريع في منصة الزبون</p>
      </div>
    </div>

    <div class="folder-grid three">
      <div class="folder-card">
        <div class="folder-icon-wrap folder-red">
          <div class="folder-back"></div>
          <div class="folder-body">وصل • ${recCount}</div>
        </div>
        <div class="folder-title">إعادة رفع وصل الدفع</div>
        <div class="folder-sub">${recCount} طلب • وصل غير واضح (شاشة الدفع)</div>
      </div>
      <div class="folder-card">
        <div class="folder-icon-wrap folder-gold">
          <div class="folder-back"></div>
          <div class="folder-body">سريع • ${quickCount}</div>
        </div>
        <div class="folder-title">تقديم سريع (بدون عنوان) • 2–5 أيام</div>
        <div class="folder-sub">${quickCount} طلب • اقتراح 3 عناوين عبر الواتساب</div>
      </div>
      <div class="folder-card">
        <div class="folder-icon-wrap folder-blue">
          <div class="folder-back"></div>
          <div class="folder-body">W • تعديل ${revCount}</div>
        </div>
        <div class="folder-title">طلبات التعديل المجاني</div>
        <div class="folder-sub">${revCount} طلب • تعديل وإعادة رفع Word & PDF</div>
      </div>
    </div>

    <div class="card">
      <h2 class="h2" style="font-size:16px;margin-bottom:12px;">الطلبات النشطة للمتابعة</h2>
      ${
        openItems.length === 0
          ? `<div style="text-align:center;padding:28px;color:var(--muted);">${icon("check")} لا توجد طلبات متابعة أو تعديلات مفتوحة حالياً!</div>`
          : `<div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>تفاصيل الطلب من منصة الزبون</th>
                    <th>رقم الطلب</th>
                    <th>التصنيف</th>
                    <th>الحل السريع</th>
                  </tr>
                </thead>
                <tbody>
                  ${openItems
                    .map((f) => {
                      const cm = catMeta[f.category] || { label: f.category, cls: "badge-blue" };
                      const phone = f.order?.whatsapp_phone || f.student?.phone || "";
                      return `
                        <tr>
                          <td>
                            <div style="font-weight:800;">${esc(f.title)}</div>
                            <div class="sub">${esc(f.details || "")}</div>
                          </td>
                          <td class="mono" style="font-weight:700;">${esc(f.order?.order_code || "")}</td>
                          <td><span class="badge ${cm.cls}">${esc(cm.label)}</span></td>
                          <td>
                            <div class="row" style="flex-wrap:wrap;">
                              <button class="btn btn-blue" data-open-order="${f.order_id}">فتح الطلب</button>
                              <a class="btn btn-soft-emerald" target="_blank" rel="noopener" href="${waUrl(phone, `مرحباً ${f.student?.full_name || ""}، بخصوص طلبك ${f.order?.order_code || ""}: ${f.title}`)}">واتساب</a>
                              <button class="btn btn-outline" data-resolve-followup="${f.id}">تم الحل ${icon("check")}</button>
                            </div>
                          </td>
                        </tr>`;
                    })
                    .join("")}
                </tbody>
              </table>
             </div>`
      }
    </div>

    <div class="dark-panel" style="padding:14px 18px;font-size:12.5px;text-align:center;">
      ${icon("check")} مربوط بالكامل مع منصة الزبون: تقديم كامل وسريع (2–5 أيام) • رفع Word & PDF وإعلام بالاكتمال • معاينة محمية ودفع باركود • تعديل مجاني
    </div>
  `;

  return renderShell(
    html,
    `<span>منصة بحثي</span> ${icon("chevron-next")} <span class="current">التعديلات والمتابعة</span>`,
    "تعديل مجاني مفعّل • متابعة واتساب 2–5 أيام"
  );
}

// ============================================================================
// 13. RENDER & EVENT BINDING
// ============================================================================
function render() {
  const root = document.getElementById("app-root");
  if (!state.user || !isStaff()) {
    root.innerHTML = renderAuthGate();
    bindAuthEvents();
    return;
  }

  const views = {
    orders: renderOrdersScreen,
    detail: renderDetailScreen,
    payments: renderPaymentsScreen,
    partners: renderPartnersScreen,
    followups: renderFollowupsScreen,
  };
  root.innerHTML = (views[state.screen] || renderOrdersScreen)();
  bindWorkspaceEvents();
}

function bindThemeToggle() {
  const btn = document.getElementById("toggle-theme-btn");
  if (btn) {
    btn.onclick = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("bahth_desk_theme", state.theme);
      document.documentElement.setAttribute("data-theme", state.theme);
      render();
    };
  }
}

function bindAuthEvents() {
  bindThemeToggle();
  document.querySelectorAll("[data-atab]").forEach((b) => {
    b.onclick = () => { state.authTab = b.dataset.atab; render(); };
  });

  const gateOut = document.getElementById("gate-signout");
  if (gateOut) gateOut.onclick = async () => { await supabase.auth.signOut(); state.user = null; state.profile = null; render(); };

  const actForm = document.getElementById("activate-staff-form");
  if (actForm) {
    actForm.onsubmit = async (e) => {
      e.preventDefault();
      const code = document.getElementById("staff-code").value.trim();
      const btn = document.getElementById("activate-btn");
      btn.disabled = true;
      const { error } = await supabase.rpc("claim_researcher_access", { p_code: code });
      if (error) {
        if (feedback.isServiceError(error)) {
          feedback.error(btn, error.message, () => actForm.requestSubmit(btn));
        } else {
          feedback.fields([[document.getElementById("staff-code"), error.message]]);
        }
        btn.disabled = false;
        return;
      }
      await loadProfile();
      await loadWorkspaceData();
      setupRealtime();
      render();
      feedback.success(document.querySelector("#app-root .topbar"), "تم تفعيل صلاحية لوحة الباحث بنجاح!");
    };
  }

  const authForm = document.getElementById("desk-auth-form");
  if (authForm) {
    authForm.onsubmit = async (e) => {
      e.preventDefault();
      const btn = document.getElementById("desk-auth-btn");
      btn.disabled = true;
      const email = document.getElementById("d-email").value.trim();
      const password = document.getElementById("d-pass").value;

      if (state.authTab === "signup") {
        const full_name = document.getElementById("d-name").value.trim();
        const code = document.getElementById("d-code").value.trim();
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name } },
        });
        if (error) {
          feedback.error(btn, error.message, () => authForm.requestSubmit(btn));
          btn.disabled = false;
          return;
        }
        if (data.session) {
          state.user = data.session.user;
          const { error: claimErr } = await supabase.rpc("claim_researcher_access", { p_code: code });
          await loadProfile();
          await loadWorkspaceData();
          setupRealtime();
          render();
          if (claimErr) {
            const activation = document.getElementById("activate-staff-form");
            if (feedback.isServiceError(claimErr)) {
              feedback.error(activation?.querySelector("#activate-btn"), claimErr.message, () => activation?.requestSubmit());
            } else {
              feedback.fields([[document.getElementById("staff-code"), claimErr.message]]);
            }
          } else {
            feedback.success(document.querySelector("#app-root .topbar"), "تم إنشاء وتفعيل حساب الباحث بنجاح!");
          }
        } else {
          state.authTab = "login";
          render();
          feedback.info(document.getElementById("desk-auth-btn"), "تم إنشاء الحساب! يرجى تأكيد بريدك الإلكتروني ثم تسجيل الدخول وتفعيل اللوحة.");
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          if (feedback.isServiceError(error)) {
            feedback.error(btn, "تعذّر الاتصال. حاول تسجيل الدخول مرة أخرى.", () => authForm.requestSubmit(btn));
          } else {
            feedback.fields([[document.getElementById("d-email"), "تأكد من البريد الإلكتروني"],
              [document.getElementById("d-pass"), "تأكد من كلمة المرور"]]);
          }
          btn.disabled = false;
          return;
        }
        state.user = data.user;
        await loadProfile();
        if (isStaff()) {
          await loadWorkspaceData();
          setupRealtime();
        }
        render();
        if (isStaff()) feedback.success(document.querySelector("#app-root .topbar"), "أهلاً بك في لوحة الباحث (Apple Workspace)");
      }
    };
  }
}

function bindWorkspaceEvents() {
  bindThemeToggle();

  const copyOrderCode = document.getElementById("copy-order-code");
  if (copyOrderCode) copyOrderCode.onclick = () => feedback.copy(copyOrderCode, copyOrderCode.dataset.orderCode);

  document.querySelectorAll("[data-screen]").forEach((el) => {
    el.onclick = () => {
      state.screen = el.dataset.screen;
      render();
    };
  });

  document.querySelectorAll("[data-folder]").forEach((el) => {
    el.onclick = () => {
      state.folderFilter = el.dataset.folder;
      state.screen = "orders";
      render();
    };
  });

  document.querySelectorAll("[data-open-order]").forEach((el) => {
    el.onclick = () => {
      state.selectedOrderId = el.dataset.openOrder;
      state.screen = "detail";
      render();
    };
  });

  const search = document.getElementById("global-search");
  if (search) {
    search.oninput = () => {
      state.searchQuery = search.value;
      if (state.screen !== "orders") state.screen = "orders";
      render();
      const s2 = document.getElementById("global-search");
      if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); }
    };
  }

  const refreshBtn = document.getElementById("refresh-data-btn");
  if (refreshBtn) {
    refreshBtn.onclick = async () => {
      await loadWorkspaceData();
      render();
      feedback.success(document.getElementById("refresh-data-btn"), "تم تحديث البيانات");
    };
  }

  const signout = document.getElementById("desk-signout");
  if (signout) {
    signout.onclick = async () => {
      await supabase.auth.signOut();
      if (state.realtimeChannel) supabase.removeChannel(state.realtimeChannel);
      state.user = null;
      state.profile = null;
      render();
    };
  }

  // SCREEN 02 EVENTS
  const statusSel = document.getElementById("detail-status-sel");
  if (statusSel) {
    statusSel.onchange = async () => {
      const o = state.orders.find((x) => x.id === state.selectedOrderId);
      if (!o) return;
      const { error } = await supabase.from("research_orders").update({ status: statusSel.value }).eq("id", o.id);
      if (error) return feedback.error(statusSel, error.message, () => statusSel.dispatchEvent(new Event("change")));
      await loadWorkspaceData();
      render();
      feedback.success(document.getElementById("detail-status-sel"), "تم تحديث حالة الطلب ومزامنتها للطالب");
    };
  }

  const dlStudentAtt = document.getElementById("dl-student-att");
  if (dlStudentAtt) {
    dlStudentAtt.onclick = async () => {
      const o = state.orders.find((x) => x.id === state.selectedOrderId);
      if (!o?.attachment_path) return;
      if (!feedback.busy(dlStudentAtt, "جاري التنزيل", true)) return;
      try {
        const { data, error } = await supabase.storage.from("student-attachments").createSignedUrl(o.attachment_path, 120);
        if (error || !data?.signedUrl) throw error || new Error("Missing attachment URL");
        const response = await fetch(data.signedUrl);
        if (!response.ok) throw new Error("Attachment download failed");
        const url = URL.createObjectURL(await response.blob());
        const link = document.createElement("a");
        link.href = url;
        link.download = o.attachment_name || o.attachment_path.split("/").pop() || "attachment";
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 60_000);
        feedback.downloaded(dlStudentAtt);
      } catch {
        feedback.error(dlStudentAtt, "تعذّر تنزيل المرفق.", () => dlStudentAtt.click());
      }
    };
  }

  const upWord = document.getElementById("upload-word-input");
  if (upWord) {
    upWord.onchange = async () => {
      const f = upWord.files?.[0];
      const o = state.orders.find((x) => x.id === state.selectedOrderId);
      if (!f || !o) return;
      feedback.busy(upWord, "جاري رفع ملف Word (.docx)...");
      const path = `${o.id}/word-${Date.now()}-${f.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const { error: uErr } = await supabase.storage.from("deliverables").upload(path, f, { upsert: true });
      if (uErr) return feedback.error(upWord, uErr.message, () => upWord.dispatchEvent(new Event("change")));
      const { error: dErr } = await supabase
        .from("research_orders")
        .update({
          word_file_path: path,
          word_file_name: f.name,
          word_file_size: f.size,
          status: o.status === "new" ? "in_progress" : o.status,
        })
        .eq("id", o.id);
      if (dErr) return feedback.error(upWord, dErr.message, () => upWord.dispatchEvent(new Event("change")));
      await loadWorkspaceData();
      render();
      feedback.success(document.getElementById("upload-word-input"), "تم رفع ملف Word بنجاح");
    };
  }

  const upPdf = document.getElementById("upload-pdf-input");
  if (upPdf) {
    upPdf.onchange = async () => {
      const f = upPdf.files?.[0];
      const o = state.orders.find((x) => x.id === state.selectedOrderId);
      if (!f || !o) return;
      feedback.busy(upPdf, "جاري رفع نسخة PDF للطباعة والمعاينة المحمية...");
      const cleanName = f.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const delivPath = `${o.id}/pdf-${Date.now()}-${cleanName}`;
      const prevPath = `${o.id}/preview-${Date.now()}-${cleanName}`;
      const [r1, r2] = await Promise.all([
        supabase.storage.from("deliverables").upload(delivPath, f, { upsert: true }),
        supabase.storage.from("previews").upload(prevPath, f, { upsert: true }),
      ]);
      if (r1.error) return feedback.error(upPdf, r1.error.message, () => upPdf.dispatchEvent(new Event("change")));
      const { error: dErr } = await supabase
        .from("research_orders")
        .update({
          pdf_file_path: delivPath,
          pdf_file_name: f.name,
          pdf_file_size: f.size,
          preview_pdf_path: r2.error ? null : prevPath,
          status: o.status === "new" ? "in_progress" : o.status,
        })
        .eq("id", o.id);
      if (dErr) return feedback.error(upPdf, dErr.message, () => upPdf.dispatchEvent(new Event("change")));
      await loadWorkspaceData();
      render();
      const upload = document.getElementById("upload-pdf-input");
      if (r2.error) feedback.error(upload, "تم رفع نسخة PDF وتعذّر تجهيز المعاينة المحمية.", () => upload?.click());
      else feedback.success(upload, "تم رفع نسخة PDF وتجهيز المعاينة المحمية بنجاح");
    };
  }

  const notifyBtn = document.getElementById("notify-ready-btn");
  if (notifyBtn) {
    notifyBtn.onclick = async () => {
      const o = state.orders.find((x) => x.id === state.selectedOrderId);
      if (!o) return;
      notifyBtn.disabled = true;
      const summary = {
        ch1: document.getElementById("ps-ch1")?.value.trim() || undefined,
        ch2: document.getElementById("ps-ch2")?.value.trim() || undefined,
        ch3: document.getElementById("ps-ch3")?.value.trim() || undefined,
      };
      const hasAnySummary = summary.ch1 || summary.ch2 || summary.ch3;
      const { error } = await supabase.rpc("notify_order_ready", {
        p_order_id: o.id,
        p_preview_summary: hasAnySummary ? summary : null,
      });
      if (error) {
        feedback.error(notifyBtn, error.message, () => notifyBtn.click());
        notifyBtn.disabled = false;
        return;
      }
      await loadWorkspaceData();
      render();
      feedback.success(document.getElementById("notify-ready-btn"), `تم إعلام الزبون باكتمال ${o.order_code} وفتح المعاينة المحمية فوراً!`);
    };
  }

  // SCREEN 03 EVENTS (RECEIPTS & QR)
  document.querySelectorAll("[data-view-receipt]").forEach((btn) => {
    btn.onclick = async () => {
      const path = btn.dataset.viewReceipt;
      const code = btn.dataset.recCode;
      if (!feedback.busy(btn, "جاري فتح الوصل", true)) return;
      try {
        const { data, error } = await supabase.storage.from("payment-receipts").createSignedUrl(path, 180);
        if (error || !data?.signedUrl) throw error || new Error("Missing receipt URL");
        feedback.clear(btn);
        openModal(`
          <div class="row-between" style="margin-bottom:12px;">
            <h3 class="h2" style="font-size:16px;">صورة وصل الدفع — ${esc(code)}</h3>
            <button class="btn btn-outline" id="close-rec-modal">إغلاق</button>
          </div>
          <img id="receipt-modal-image" alt="وصل الدفع" style="width:100%;max-height:68vh;object-fit:contain;border-radius:12px;background:#000;" />
        `);
        document.getElementById("close-rec-modal").onclick = closeModal;
        const image = document.getElementById("receipt-modal-image");
        image.onerror = () => feedback.error(image, "تعذّر عرض صورة الوصل.", () => {
          closeModal();
          btn.click();
        });
        image.src = data.signedUrl;
      } catch {
        feedback.error(btn, "تعذّر عرض صورة الوصل.", () => btn.click());
      }
    };
  });

  document.querySelectorAll("[data-approve-receipt]").forEach((btn) => {
    btn.onclick = async () => {
      btn.disabled = true;
      const { data, error } = await supabase.rpc("review_payment_receipt", {
        p_receipt_id: btn.dataset.approveReceipt,
        p_decision: "confirmed",
      });
      if (error) {
        feedback.error(btn, error.message, () => btn.click());
        btn.disabled = false;
        return;
      }
      await loadWorkspaceData();
      const commNote = data?.commission_iqd ? ` + إضافة عمولة ${fmtIQD(data.commission_iqd)}` : "";
      render();
      feedback.success(document.querySelector(`[data-result-receipt="${CSS.escape(btn.dataset.approveReceipt)}"]`) || document.querySelector("#app-root .topbar"), `تم تأكيد الدفع وفتح تنزيل Word و PDF للزبون${commNote}!`);
    };
  });

  document.querySelectorAll("[data-reject-receipt]").forEach((btn) => {
    btn.onclick = async () => {
      const reason = prompt("سبب رفض الوصل (سيصل للطالب):", "صورة الوصل غير واضحة — يرجى إعادة الرفع");
      if (reason === null) return;
      btn.disabled = true;
      const { error } = await supabase.rpc("review_payment_receipt", {
        p_receipt_id: btn.dataset.rejectReceipt,
        p_decision: "rejected",
        p_reason: reason,
      });
      if (error) {
        feedback.error(btn, error.message, () => btn.click());
        btn.disabled = false;
        return;
      }
      await loadWorkspaceData();
      render();
      feedback.success(document.querySelector(`[data-result-receipt="${CSS.escape(btn.dataset.rejectReceipt)}"]`) || document.querySelector("#app-root .topbar"), "تم رفض الوصل وإرسال إشعار إعادة رفع للزبون");
    };
  });

  const upQr = document.getElementById("upload-qr-input");
  if (upQr) {
    upQr.onchange = async () => {
      const f = upQr.files?.[0];
      if (!f) return;
      feedback.busy(upQr, "جاري رفع صورة الباركود ومزامنتها لتطبيق الطالب...");
      const path = `active-qr-${Date.now()}.${f.name.split(".").pop() || "png"}`;
      const { error: uErr } = await supabase.storage.from("payment-qr").upload(path, f, { upsert: true });
      if (uErr) return feedback.error(upQr, uErr.message, () => upQr.dispatchEvent(new Event("change")));
      const { data: pub } = supabase.storage.from("payment-qr").getPublicUrl(path);
      const { error: sErr } = await supabase
        .from("payment_settings")
        .update({ qr_storage_path: path, qr_image_url: pub.publicUrl })
        .eq("id", 1);
      if (sErr) return feedback.error(upQr, sErr.message, () => upQr.dispatchEvent(new Event("change")));
      await loadWorkspaceData();
      render();
      feedback.success(document.getElementById("upload-qr-input"), "تم تحديث باركود الدفع الفعّال في تطبيق الطالب فوراً!");
    };
  }

  const qrForm = document.getElementById("qr-settings-form");
  if (qrForm) {
    qrForm.onsubmit = async (e) => {
      e.preventDefault();
      const { error } = await supabase
        .from("payment_settings")
        .update({
          account_name: document.getElementById("qs-name").value.trim(),
          payment_methods_label: document.getElementById("qs-methods").value.trim(),
          wallet_number: document.getElementById("qs-wallet").value.trim(),
          whatsapp_support: document.getElementById("qs-wa").value.trim(),
          lock_download_before_payment: document.getElementById("qs-lock").checked,
        })
        .eq("id", 1);
      if (error) return feedback.error(qrForm.querySelector("button[type=submit]"), error.message, () => qrForm.requestSubmit());
      await loadWorkspaceData();
      render();
      feedback.success(document.querySelector("#qr-settings-form button[type=submit]"), "تم حفظ ومزامنة إعدادات الدفع مع تطبيق الطالب");
    };
  }

  // SCREEN 04 EVENTS (PARTNERS)
  document.querySelectorAll("[data-select-partner]").forEach((card) => {
    card.onclick = () => {
      state.selectedPartnerId = card.dataset.selectPartner;
      render();
    };
  });

  const payPartnerBtn = document.getElementById("pay-partner-btn");
  if (payPartnerBtn) {
    payPartnerBtn.onclick = async () => {
      const pid = payPartnerBtn.dataset.partnerId;
      if (!confirm("هل قمت بتحويل المبلغ للشريك وتريد تسجيله كـ «تم التحويل»؟")) return;
      payPartnerBtn.disabled = true;
      const { data, error } = await supabase.rpc("process_partner_payout", { p_partner_id: pid });
      if (error) {
        feedback.error(payPartnerBtn, error.message, () => payPartnerBtn.click());
        payPartnerBtn.disabled = false;
        return;
      }
      await loadWorkspaceData();
      render();
      feedback.success(document.getElementById("pay-partner-btn") || document.querySelector(".partner-card.selected") || document.querySelector("#app-root .topbar"), `تم توثيق تحويل ${fmtIQD(data?.paid_iqd)} وإشعار الشريك فوراً!`);
    };
  }

  // SCREEN 05 EVENTS (FOLLOWUPS)
  document.querySelectorAll("[data-resolve-followup]").forEach((btn) => {
    btn.onclick = async () => {
      const { error } = await supabase
        .from("followups_and_revisions")
        .update({ status: "resolved", resolved_at: new Date().toISOString() })
        .eq("id", btn.dataset.resolveFollowup);
      if (error) return feedback.error(btn, error.message, () => btn.click());
      await loadWorkspaceData();
      render();
      feedback.success(document.querySelector(`[data-resolve-followup="${CSS.escape(btn.dataset.resolveFollowup)}"]`) || document.querySelector("#app-root .topbar"), "تم إغلاق المتابعة");
    };
  });
}

// Keyboard shortcut Cmd/Ctrl + K for instant search
window.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    document.getElementById("global-search")?.focus();
  }
});

// ============================================================================
// 14. BOOTSTRAP
// ============================================================================
async function init() {
  const { data: { session } } = await supabase.auth.getSession();
  if (session?.user) {
    state.user = session.user;
    await loadProfile();
    if (isStaff()) {
      await loadWorkspaceData();
      setupRealtime();
    }
  }
  render();
}

init();
