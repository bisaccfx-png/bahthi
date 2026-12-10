import { feedback } from "./feedback.js";
import { icon } from "./icons.js";
import { mountResearcherTools, mountWorkspaceWidgets, normalizeSearch } from "./researcher-tools.js";
import {
  bindReportServiceEvents,
  getReportServiceCounts,
  renderReportsListScreen,
  renderReportsPromptsScreen,
  renderReportsTemplatesScreen,
} from "./report-service-sections.js";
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
  in_progress: { label: "دا ينجهّز", cls: "badge-blue" },
  ready_preview: { label: "بانتظار الدفع", cls: "badge-amber" },
  awaiting_payment: { label: "الوصل يحتاج مراجعة", cls: "badge-amber" },
  paid_unlocked: { label: "التنزيل مفتوح", cls: "badge-emerald", icon: "check" },
  revision_requested: { label: "مطلوب تعديل", cls: "badge-red" },
  completed: { label: "مكتمل ومسلّم", cls: "badge-emerald", icon: "check" },
};

const PAYOUT_LABELS = {
  zaincash: "زين كاش",
  kicard: "كي كارد",
  mastercard: "ماستر كارد",
  asia: "آسيا",
};

const ORDER_FOLDERS = {
  all: { label: "كل الطلبات", count: "all", color: "#8E8E93" },
  new: { label: "طلبات جديدة", count: "newCount", color: "#A594F9" },
  in_progress: { label: "دا تنجهّز", count: "inProgress", color: "#0071E3" },
  due_soon: { label: "مواعيد قريبة أو فاتت", count: "dueSoon", color: "#D97706" },
  awaiting_payment: { label: "بانتظار الدفع", count: "awaitingPayment", color: "#D97706" },
  completed: { label: "طلبات مكتملة", count: "completed", color: "#00C896" },
  trash: { label: "المحذوفات", count: "trashCount", color: "#8E8E93" },
  full: { label: "عندهم عنوان", count: "fullCount" },
  quick: { label: "بدون عنوان", count: "quickCount" },
  free_6pages: { label: "6 صفحات مجانية", count: "free6Count", color: "#007A5B" },
};

const FOLLOWUP_CATEGORIES = {
  receipt_reupload: { label: "إعادة رفع الوصل", cls: "badge-red", color: "red" },
  quick_titles: { label: "اقتراح عناوين", cls: "badge-amber", color: "gold" },
  free_revision: { label: "تعديل مجاني", cls: "badge-blue", color: "blue" },
};

const state = {
  theme: localStorage.getItem("bahth_desk_theme") || "light",
  user: null,
  profile: null,
  authTab: "login",
  screen: "orders", // orders | detail | payments | partners | followups
  folderFilter: "all",
  followupFilter: "all",
  receiptFilter: "all",
  searchQuery: "",
  selectedOrderId: null,
  selectedPartnerId: null,
  previewDrafts: new Map(),
  deliverableUploads: new Set(),
  deliverableDeletes: new Set(),
  notifyingOrders: new Set(),
  receiptDecisions: new Set(),
  purgingOrders: new Set(),
  fileCleanup: null,
  resolvingFollowups: new Set(),
  dismissedFollowupPreviews: new Set(),
  qrUploadPending: false,
  syncStatus: "connecting",
  refreshStatus: "idle",
  refreshTimer: 0,
  realtimeChannel: null,
  orders: [],
  receipts: [],
  partners: [],
  followups: [],
  serviceOfferings: [],
  pricingPackages: [],
  studentReports: [],
  reportStudioSettings: null,
  reportStatusFilter: "all",
  reportSearchQuery: "",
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

function isInTrash(order) {
  return order.researcher_trash?.in_trash === true;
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
  const user = state.user;

  const [ordersRes, receiptsRes, followupsRes, settingsRes, partnersRes, offeringsRes, packagesRes, reportsRes, reportSettingsRes] = await Promise.all([
    supabase
      .from("research_orders")
      .select("*, student:profiles!research_orders_student_id_fkey(full_name, email, phone, university), researcher_trash:researcher_order_trash(in_trash)")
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
    supabase.from("service_offerings").select("*").order("sort_order", { ascending: true }),
    supabase.from("pricing_packages").select("*").order("sort_order", { ascending: true }),
    supabase
      .from("student_reports")
      .select("*, student:profiles!student_reports_student_id_fkey(full_name, email, phone, university)")
      .order("created_at", { ascending: false })
      .limit(200),
    supabase.from("report_studio_settings").select("*").eq("id", 1).maybeSingle(),
  ]);

  if (user !== state.user) return;
  if (ordersRes.data) state.orders = ordersRes.data;
  if (receiptsRes.data) state.receipts = receiptsRes.data;
  if (followupsRes.data) state.followups = followupsRes.data;
  if (settingsRes.data) state.paymentSettings = { ...state.paymentSettings, ...settingsRes.data };
  if (Array.isArray(partnersRes.data)) {
    state.partners = partnersRes.data;
  }
  if (Array.isArray(offeringsRes.data)) state.serviceOfferings = offeringsRes.data;
  if (Array.isArray(packagesRes.data)) state.pricingPackages = packagesRes.data;
  if (Array.isArray(reportsRes.data)) state.studentReports = reportsRes.data;
  if (reportSettingsRes.data) state.reportStudioSettings = reportSettingsRes.data;
  return [ordersRes, receiptsRes, followupsRes, settingsRes, partnersRes, offeringsRes, packagesRes, reportsRes, reportSettingsRes].every((result) => !result.error);
}

function setupRealtime() {
  if (state.realtimeChannel) {
    supabase.removeChannel(state.realtimeChannel);
    state.realtimeChannel = null;
  }
  if (!isStaff()) return;
  void cleanDeletedFiles().catch(() => {});
  state.syncStatus = "connecting";

  state.realtimeChannel = supabase
    .channel("researcher-workspace-live")
    .on("postgres_changes", { event: "*", schema: "public", table: "research_orders" }, async (payload) => {
      await loadWorkspaceData();
      if (payload.eventType === "INSERT") {
        feedback.softNotice(`وصل طلب بحث جديد: ${payload.new.order_code}`);
      }
      render();
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "payment_receipts" }, async (payload) => {
      await loadWorkspaceData();
      if (payload.eventType === "INSERT") {
        feedback.softNotice(`وصل دفع جديد يحتاج مراجعة (${fmtIQD(payload.new.amount_iqd)})`);
      }
      render();
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "followups_and_revisions" }, async (payload) => {
      await loadWorkspaceData();
      if (payload.eventType === "INSERT") {
        feedback.softNotice(`وصلت متابعة جديدة: ${payload.new.title}`);
      }
      render();
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "payout_requests" }, async (payload) => {
      await loadWorkspaceData();
      if (payload.eventType === "INSERT") {
        feedback.softNotice(`وصل طلب سحب جديد (${fmtIQD(payload.new.amount_iqd)})`);
      }
      render();
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "payment_settings" }, async () => {
      await loadWorkspaceData();
      render();
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "service_offerings" }, async () => {
      await loadWorkspaceData();
      render();
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "pricing_packages" }, async () => {
      await loadWorkspaceData();
      render();
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "student_reports" }, async (payload) => {
      await loadWorkspaceData();
      if (payload.eventType === "INSERT") {
        feedback.softNotice(`وصل تقرير جديد من خدمة التقارير: ${payload.new.report_code}`);
      }
      render();
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "report_studio_settings" }, async () => {
      await loadWorkspaceData();
      render();
    })
    .subscribe((status) => {
      state.syncStatus = status === "SUBSCRIBED" ? "connected" : "disconnected";
      workspaceWidgets?.updateStatus(state.syncStatus, state.refreshStatus);
    });
}

// ============================================================================
// 5. COMPUTED COUNTS & FILTERS
// ============================================================================
const baghdadDay = new Intl.DateTimeFormat("sv-SE", {
  year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Baghdad",
});

function getDueWindow() {
  const today = baghdadDay.format(new Date());
  const end = new Date(`${today}T00:00:00Z`);
  end.setUTCDate(end.getUTCDate() + 3);
  return { today, through: end.toISOString().slice(0, 10) };
}

function needsDeliveryBy(order, date) {
  return ["new", "in_progress", "revision_requested"].includes(order.status) && !order.download_unlocked &&
    typeof order.due_date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(order.due_date) && order.due_date <= date;
}

function getCounts() {
  const orders = state.orders.filter((order) => !isInTrash(order));
  const { through } = getDueWindow();
  return {
    all: orders.length,
    trashCount: state.orders.length - orders.length,
    newCount: orders.filter((o) => o.status === "new").length,
    fullCount: orders.filter((o) => o.submission_mode === "full").length,
    quickCount: orders.filter((o) => o.submission_mode === "quick").length,
    free6Count: orders.filter((o) => o.submission_mode === "free_6pages").length,
    inProgress: orders.filter((o) => o.status === "in_progress").length,
    dueSoon: orders.filter((order) => needsDeliveryBy(order, through)).length,
    awaitingPayment: orders.filter(isAwaitingPayment).length,
    completed: orders.filter((o) => o.download_unlocked || o.status === "completed").length,
    pendingReceipts: state.receipts.filter((r) => r.status === "pending").length,
    openFollowups: state.followups.filter((f) => f.status !== "resolved").length,
    partnersActive: state.partners.filter((p) => Number(p.total_referrals) > 0 || Number(p.available_iqd) > 0).length,
    catalogCount: state.serviceOfferings.length + state.pricingPackages.length,
  };
}

function isAwaitingPayment(order) {
  return order.submission_mode !== "free_6pages" && ["ready_preview", "awaiting_payment"].includes(order.status) && !order.download_unlocked;
}

function getFilteredOrders() {
  const q = normalizeSearch(state.searchQuery.trim());
  const showTrash = state.folderFilter === "trash";
  const dueSoon = state.folderFilter === "due_soon";
  const through = dueSoon ? getDueWindow().through : null;
  const orders = state.orders.filter((o) => {
    if (isInTrash(o) !== showTrash) return false;
    if (state.folderFilter === "new" && o.status !== "new") return false;
    if (state.folderFilter === "full" && o.submission_mode !== "full") return false;
    if (state.folderFilter === "quick" && o.submission_mode !== "quick") return false;
    if (state.folderFilter === "free_6pages" && o.submission_mode !== "free_6pages") return false;
    if (state.folderFilter === "in_progress" && o.status !== "in_progress") return false;
    if (dueSoon && !needsDeliveryBy(o, through)) return false;
    if (state.folderFilter === "awaiting_payment" && !isAwaitingPayment(o)) return false;
    if (state.folderFilter === "completed" && !(o.download_unlocked || o.status === "completed")) return false;
    if (state.folderFilter === "revision" && o.status !== "revision_requested") return false;

    if (q) {
      const hay = normalizeSearch(`${o.order_code} ${o.title} ${o.student_names} ${o.university} ${o.whatsapp_phone || ""} ${o.referral_code_used || ""}`);
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  return dueSoon ? orders.sort((a, b) => a.due_date.localeCompare(b.due_date)) : orders;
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
              <div class="brand-sub">دخول فريق بحثي</div>
            </div>
          </div>
          <div id="researcher-theme"></div>
        </div>

        ${
          needsActivation
            ? `
          <h2 class="h2" style="margin-bottom:6px;">فعّل دخولك للوحة الباحث</h2>
          <p class="sub" style="margin-bottom:14px;">داخل بحساب <strong class="mono">${esc(state.user.email)}</strong>. اكتب رمز التفعيل حتى تافتح الطلبات والمدفوعات.</p>
          <form id="activate-staff-form">
            <div class="field">
              <label for="staff-code">رمز التفعيل *</label>
              <input id="staff-code" class="input mono" required placeholder="اكتب رمز التفعيل" />
            </div>
            <button type="submit" class="btn btn-blue btn-block" id="activate-btn">فعّل الدخول ${icon("check")}</button>
          </form>
          <button class="btn btn-outline btn-block" style="margin-top:8px;" id="gate-signout">اطلع من الحساب</button>`
            : `
          <div class="seg-tabs">
            <button class="seg-tab ${isLogin ? "active" : ""}" data-atab="login">عندي حساب</button>
            <button class="seg-tab ${!isLogin ? "active" : ""}" data-atab="signup">حساب باحث جديد</button>
          </div>
          <form id="desk-auth-form">
            ${
              !isLogin
                ? `<div class="field"><label for="d-name">اسم الباحث *</label><input id="d-name" class="input" required placeholder="د. / أ. الاسم الكامل" /></div>`
                : ""
            }
            <div class="field"><label for="d-email">البريد الإلكتروني *</label><input id="d-email" type="email" class="input ltr" required placeholder="researcher@bahth.iq" /></div>
            <div class="field"><label for="d-pass">كلمة المرور *</label><input id="d-pass" type="password" class="input" required minlength="6" placeholder="••••••••" /></div>
            ${
              !isLogin
                ? `<div class="field"><label for="d-code">رمز التفعيل *</label><input id="d-code" class="input mono" required placeholder="اكتب رمز التفعيل" /></div>`
                : ""
            }
            <button type="submit" class="btn btn-blue btn-block" id="desk-auth-btn">
              ${isLogin ? "ادخل للوحة الباحث" : "سوّي حساب وفعّل الدخول"}
            </button>
          </form>`
        }
      </div>
    </div>
  `;
}

// ============================================================================
// 7. SIDEBAR + TOPBAR SHELL (EXACT APPLE WORKSPACE LAYOUT)
// ============================================================================
function renderShell(mainHtml, breadcrumbHtml, topPillText) {
  const c = getCounts();
  const rc = getReportServiceCounts(state.studentReports, state.reportStudioSettings);
  return `
    <div class="workspace">
      <aside class="sidebar">
        <div class="brand-header">
          <div class="brand-id">
            <img src="./assets/logo-desktop.png" alt="منصة بحثي" />
            <div>
              <div class="brand-name">منصة بحثي</div>
              <div class="brand-sub">لوحة الباحث</div>
            </div>
          </div>
          <div id="researcher-theme"></div>
        </div>

        <div id="researcher-tools"></div>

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
            <span class="nav-label">${icon("coins")} الدعوات والسحب</span>
            <span class="nav-count">${c.partnersActive || state.partners.length}</span>
          </button>
          <button class="nav-item ${state.screen === "followups" ? "active" : ""}" data-screen="followups">
            <span class="nav-label">${icon("edit")} التعديلات والمتابعة</span>
            <span class="nav-count ${c.openFollowups ? "alert" : ""}">${c.openFollowups}</span>
          </button>
          <button class="nav-item ${state.screen === "catalog" ? "active" : ""}" data-screen="catalog">
            <span class="nav-label">${icon("layers")} الخدمات والباقات</span>
            <span class="nav-count">${c.catalogCount}</span>
          </button>
        </nav>

        <div class="sidebar-section-label"><span>خدمة التقارير</span></div>
        <nav class="nav-list" aria-label="أقسام خدمة التقارير">
          <button class="nav-item ${state.screen === "reports-list" ? "active" : ""}" data-screen="reports-list">
            <span class="nav-label">${icon("document")} تقارير الطلاب</span>
            <span class="nav-count ${rc.newCount ? "alert" : ""}">${rc.total}</span>
          </button>
          <button class="nav-item ${state.screen === "reports-templates" ? "active" : ""}" data-screen="reports-templates">
            <span class="nav-label">${icon("layers")} قوالب الجامعات والغلاف</span>
            <span class="nav-count">${rc.presetsCount}</span>
          </button>
          <button class="nav-item ${state.screen === "reports-prompts" ? "active" : ""}" data-screen="reports-prompts">
            <span class="nav-label">${icon("sparkle")} برومبت Gemini و ChatGPT</span>
          </button>
        </nav>

        <div class="sidebar-section-label"><span>حالة الطلب</span></div>
        <div class="nav-list folder-nav">
          ${Object.entries(ORDER_FOLDERS).filter(([, folder]) => folder.color).map(([key, folder]) => {
            const active = state.screen === "orders" && state.folderFilter === key;
            return `
              <button class="nav-item ${active ? "active" : ""}" data-folder="${key}" aria-pressed="${active}">
                <span class="row"><span class="folder-dot" style="background:${folder.color};"></span>${folder.label}</span>
                <span class="nav-count">${c[folder.count]}</span>
              </button>`;
          }).join("")}
        </div>

        <div class="sidebar-footer">
          <div id="researcher-sync"></div>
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
            ${topPillText ? `<span class="meta-pill">${esc(topPillText)}</span>` : ""}
            <div id="researcher-refresh"></div>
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
function emptyState(kind, title, description = "") {
  return `<div data-researcher-empty="${kind}" data-empty-title="${esc(title)}" data-empty-description="${esc(description)}"></div>`;
}

function renderOrdersScreen() {
  const c = getCounts();
  const list = getFilteredOrders();
  const showTrash = state.folderFilter === "trash";
  const showDueSoon = state.folderFilter === "due_soon";
  const { today } = getDueWindow();

  const html = `
    <div class="page-head">
      <h1 class="h1">الطلبات</h1>
    </div>

    ${state.folderFilter === "all" && !state.searchQuery.trim() ? `<div class="folder-grid" aria-label="اختصارات الشغل">
      ${[
        { label: "طلبات جديدة", count: c.newCount, color: "purple", action: 'data-folder="new"' },
        { label: "مواعيد قريبة أو فاتت", count: c.dueSoon, color: "blue", action: 'data-folder="due_soon"' },
        { label: "وصولات تحتاج مراجعة", count: c.pendingReceipts, color: "gold", action: 'data-screen="payments" data-receipt-view="pending"' },
        { label: "متابعات مفتوحة", count: c.openFollowups, color: "red", action: 'data-screen="followups"' },
      ].map((item) => `
        <button type="button" class="folder-card" ${item.action} aria-label="${item.label} (${item.count})">
          <span class="folder-icon-wrap folder-${item.color}" aria-hidden="true">
            <span class="folder-back"></span>
            <span class="folder-body">${item.count}</span>
          </span>
          <span class="folder-title">${item.label}</span>
        </button>`).join("")}
    </div>` : ""}

    ${c.all && state.folderFilter === "all" && !state.searchQuery.trim() ? '<div id="researcher-activity"></div>' : ""}

    <div class="card orders-card">
      <div class="page-head" style="margin-bottom:12px;">
        <div><h2 class="h2">${ORDER_FOLDERS[state.folderFilter]?.label || "الطلبات"}</h2></div>
        ${showTrash ? `<p class="sub">تكدر ترجع أي طلب للقائمة من هنانا.</p>` : `<div class="filter-pills" role="group" aria-label="نوع تقديم الطلب">
          ${["full", "quick", "free_6pages"].map((key) => {
            const active = state.folderFilter === key;
            return `<button class="fpill ${active ? "active" : ""}" data-folder="${active ? "all" : key}" aria-pressed="${active}">${ORDER_FOLDERS[key].label} (${c[ORDER_FOLDERS[key].count]})</button>`;
          }).join("")}
        </div>`}
      </div>
      ${showDueSoon ? '<p class="sub">طلبات مفتوحة موعدها خلال 3 أيام أو فات. تظهر الأقدم أولاً.</p>' : ""}

      ${state.searchQuery ? `<div class="order-search-filter">
        <span>نتائج البحث عن <bdi>${esc(state.searchQuery)}</bdi></span>
        <button type="button" class="btn btn-outline" id="clear-order-search">مسح البحث</button>
      </div>` : ""}

      ${
        list.length === 0
          ? state.searchQuery.trim()
            ? emptyState("search", "ماكو طلبات بهالقائمة", "جرّب رقم الطلب أو اسم الطالب.")
            : showTrash
              ? emptyState("trash", "المحذوفات فارغة")
              : emptyState("orders", "ماكو طلبات بهالقائمة")
          : `<div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>عنوان البحث والطلب</th>
                    <th>الطالب والجامعة</th>
                    <th>الحالة</th>
                    <th>موعد التسليم</th>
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
                              ${o.submission_mode === "free_6pages" ? '<span class="badge badge-emerald">6 صفحات مجانية</span>' : o.submission_mode === "quick" ? "بدون عنوان" : "بعنوان جاهز"} •
                              ${esc(o.discipline)} • ${o.pages_count} ص
                              ${o.referral_code_used ? ` • عبر <bdi class="mono" dir="ltr">${esc(o.referral_code_used)}</bdi>` : ""}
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
                          <td>
                            ${o.due_date ? `<bdi class="mono">${esc(o.due_date)}</bdi>` : "—"}
                            ${needsDeliveryBy(o, today) ? `<div class="sub"><span class="badge ${o.due_date === today ? "badge-amber" : "badge-red"}">${o.due_date === today ? "اليوم" : "فات الموعد"}</span></div>` : ""}
                          </td>
                          <td><div class="row" style="flex-wrap:wrap;">
                            ${showTrash ? "" : `<button class="btn btn-blue" data-open-order="${esc(o.id)}">افتح الطلب ${icon("chevron-next")}</button>`}
                            ${renderOrderTrashButton(o)}
                          </div></td>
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
    `<span>منصة بحثي</span> ${icon("chevron-next")} <span class="current">الطلبات</span>`
  );
}

function renderOrderTrashButton(order) {
  const inTrash = isInTrash(order);
  const label = inTrash ? "استرجع الطلب" : "احذف الطلب";
  const disabled = state.purgingOrders.has(order.id) ? "disabled" : "";
  return `<button type="button" class="btn ${inTrash ? "btn-outline" : "btn-soft-red"}" data-order-trash="${esc(order.id)}"
    aria-label="${label} ${esc(order.order_code)}" ${disabled}>${label}</button>
    ${inTrash ? `<button type="button" class="btn btn-soft-red" data-purge-order="${esc(order.id)}"
      aria-label="حذف نهائي للطلب ${esc(order.order_code)}" ${disabled}>حذف نهائي</button>` : ""}`;
}

// ============================================================================
// 9. SCREEN 02 — ORDER DETAIL & DUAL FORMAT UPLOAD (WORD + PDF)
// ============================================================================
function renderDetailScreen() {
  const o = state.orders.find((x) => x.id === state.selectedOrderId);
  if (!o) return renderOrdersScreen();
  if (isInTrash(o)) {
    return renderShell(`
      <div class="page-head"><h1 class="h1">${esc(o.title)}</h1></div>
      <div class="card">
        <p class="sub" style="margin-bottom:12px;">الطلب <bdi>${esc(o.order_code)}</bdi> بالمحذوفات. استرجعه حتى تكمّل الشغل عليه.</p>
        ${renderOrderTrashButton(o)}
      </div>`,
      `<button data-folder="trash">المحذوفات</button> ${icon("chevron-next")} <span class="mono">${esc(o.order_code)}</span>`);
  }

  const free = o.submission_mode === "free_6pages";
  const hasWord = Boolean(o.word_file_path);
  const hasPdf = Boolean(o.pdf_file_path);
  const uploadedCount = (hasWord ? 1 : 0) + (hasPdf ? 1 : 0);
  const notified = Boolean(o.student_notified_at);
  const ps = state.previewDrafts.get(o.id) || o.preview_summary || {};
  const phone = o.whatsapp_phone || o.student?.phone;
  const introPages = [
    o.include_quran && "الآية القرآنية",
    o.include_dedication && "الإهداء",
    o.include_supervisor_ack && "إقرار المشرف",
    o.include_arabic_abstract && "المستخلص العربي",
    o.include_english_abstract && "المستخلص الإنجليزي",
  ].filter(Boolean);
  const waMsg = free
    ? `هلا ${o.student_names}، وياك فريق بحثي بخصوص طلب الست صفحات المجانية ${o.order_code} بعنوان «${o.title}».`
    : `هلا ${o.student_names}، وياك فريق بحثي بخصوص طلبك ${o.order_code} (${o.title}).`;
  const frontMatter = [
    ["موضوع البحث", o.title],
    ["الآية القرآنية", o.quran_verse],
    ["الإهداء", o.dedication_text],
    ["الشكر والعرفان", o.acknowledgement_text],
    ["رقم واتساب", phone],
  ];

  const html = `
    <div class="page-head">
      <div>
        <h1 class="h1">${esc(o.title)}</h1>
        <div class="order-code-row">
          <div data-copy-order-code="${esc(o.order_code)}"></div>
          <p class="sub">${esc(o.student_names)} • ${free ? "6 صفحات مجانية" : o.submission_mode === "quick" ? "تقديم سريع" : "بعنوان جاهز"}</p>
        </div>
      </div>
      <div class="row" style="flex-wrap:wrap;">
        <select id="detail-status-sel" class="select" style="width:auto;" aria-label="حالة الطلب">
          ${Object.entries(STATUS_META)
            .filter(([key]) => !free || key === o.status || ["new", "in_progress", "revision_requested"].includes(key) || (o.download_unlocked && key === "completed"))
            .map(([k, m]) => `<option value="${k}" ${o.status === k ? "selected" : ""}>${m.label}</option>`)
            .join("")}
        </select>
        ${phone ? `<a class="btn btn-soft-emerald" target="_blank" rel="noopener" href="${waUrl(phone, waMsg)}">راسل الطالب عالواتساب</a>` : ""}
        ${renderOrderTrashButton(o)}
      </div>
    </div>

    <div class="step-strip">
      <div class="step-pill-box done">${icon("check")} 1. وصل الطلب</div>
      <div class="step-pill-box ${uploadedCount === 2 ? "done" : "active"}">${icon(uploadedCount === 2 ? "check" : "circle-dot")} 2. ارفع Word وPDF</div>
      <div class="step-pill-box ${notified || o.download_unlocked ? "done" : uploadedCount === 2 ? "active" : ""}">${notified || o.download_unlocked ? icon("check") : ""} 3. ${free ? "التسليم المجاني" : "إشعار المعاينة"}</div>
    </div>

    <div id="researcher-order-index"></div>
    <div class="split-detail" id="researcher-order-sections">
      <!-- RIGHT COLUMN: STUDENT DETAILS -->
      <div>
        ${free ? "" : `<div class="card" style="background:var(--blue-tint);border-color:rgba(0,113,227,0.28);">
          <div style="font-weight:800;color:var(--blue);font-size:13px;">المبحث الأول للمنهجية، بدون مصادر</div>
          <div class="sub" style="color:var(--ink-2);margin-top:3px;">
            المصادر والتوثيق بالمبحث الثاني بس${o.methodology ? ` • ${esc(o.methodology)}` : ""}
          </div>
        </div>`}

        <div class="card">
          <div class="row-between" style="margin-bottom:12px;">
            <h2 class="h2" style="font-size:16px;" data-order-section tabindex="-1">تفاصيل الطلب</h2>
            <span class="badge badge-blue">نموذج (1)</span>
          </div>

          <div class="stack-8">
            <div style="padding:12px;border-radius:12px;background:var(--surface-soft);">
              <div class="row-between" style="margin-bottom:4px;">
                <strong>بيانات الغلاف الجامعي</strong>
                <span class="badge badge-purple">${esc(o.discipline)}</span>
              </div>
              <div class="sub" style="color:var(--ink-2);">
                ${[o.university, o.college, o.department].filter(Boolean).map(esc).join(" • ")}<br/>
                الطالب: <strong>${esc(o.student_names)}</strong> (${esc(o.stage || "المرحلة الرابعة")}) •
                المشرف: ${esc(o.supervisor_title || "")} ${esc(o.supervisor_name || "غير محدد")} • ${esc(o.graduation_year || "2027")} ${free && o.academic_year ? `• العام الدراسي: ${esc(o.academic_year)}` : ""}
              </div>
            </div>

            <div style="padding:12px;border-radius:12px;background:var(--surface-soft);">
              <div class="row-between" style="margin-bottom:4px;">
                <strong>المواصفات والباقة</strong>
                <span class="row" style="gap:6px;">
                  ${Number(o.referral_discount_iqd) > 0 ? `<span class="badge badge-blue">خصم دعوة -${fmtIQD(o.referral_discount_iqd)}</span>` : ""}
                  <span class="badge badge-emerald">${free ? "مجاني" : fmtIQD(o.price_iqd)}</span>
                </span>
              </div>
              <div class="sub" style="color:var(--ink-2);">
                ${free ? "الغلاف الجامعي، الآية، الإهداء، الشكر والعرفان، المقدمة، وفهرس مقترح. التسليم Word وPDF." : `<strong>${o.pages_count} صفحة</strong> • اللغة: ${esc(o.language)} • ترتيب المباحث: ${esc(o.chapters_structure)}<br/>
                موعد الاستلام: ${esc(o.due_date || "بأي وقت يحدده الطالب")}`}
              </div>
            </div>

            ${free || o.dedication_text || o.acknowledgement_text ? `
              <section class="stack-8" aria-label="نصوص الصفحات التمهيدية">
                ${frontMatter.map(([label, value]) => `
                  <div class="free-order-note">
                    <div class="row-between">
                      <strong>${label}</strong>
                      ${value ? `<button type="button" class="btn btn-outline" data-copy-front-matter="${esc(value)}" aria-label="انسخ ${label}">انسخ</button>` : ""}
                    </div>
                    <p class="sub" dir="auto">${esc(value || "غير محدد")}</p>
                  </div>`).join("")}
              </section>` : ""}

            <div style="padding:12px;border-radius:12px;background:var(--surface-soft);">
              <div class="row-between" style="margin-bottom:4px;">
                <strong>المرفقات وملاحظات الطالب</strong>
                ${o.attachment_path ? `<button class="btn btn-soft-blue" style="padding:4px 10px;font-size:11.5px;" id="dl-student-att">${icon("download")} نزّل المرفق</button>` : `<span class="badge badge-blue">بدون مرفق</span>`}
              </div>
              <div class="sub" style="color:var(--ink-2);">
                ${o.application_place ? `المؤسسة / الجهة: ${esc(o.application_place)}<br/>` : ""}
                ${introPages.length ? `الصفحات التمهيدية: ${introPages.join("، ")}<br/>` : ""}
                ${o.attachment_name ? `مرفق الطالب: <strong>${esc(o.attachment_name)}</strong><br/>` : ""}
                ${esc(o.notes || "ماكو ملاحظات إضافية.")}${phone ? ` • واتساب: <bdi>${esc(phone)}</bdi>` : ""}
              </div>
            </div>
          </div>


        </div>
      </div>

      <!-- LEFT COLUMN: DUAL FORMAT UPLOAD & NOTIFY -->
      <div>
        <div class="card">
          <div class="row-between" style="margin-bottom:6px;">
            <h2 class="h2" style="font-size:16px;" data-order-section tabindex="-1">ملفات التسليم</h2>
            <span class="badge ${uploadedCount === 2 ? "badge-emerald" : "badge-amber"}">${uploadedCount} من 2</span>
          </div>
          ${uploadedCount < 2
            ? `<p class="sub" style="margin-bottom:12px;">باقي ترفع ${uploadedCount === 0 ? "ملفّي Word وPDF" : hasWord ? "ملف PDF" : "ملف Word"} حتى تكدر تدزّ الإشعار.</p>`
            : '<p class="sub" style="margin-bottom:12px;">ملفّا التسليم جاهزين.</p>'}

          <div class="upload-slot word">
            <div class="row-between">
              <div class="row">
                <div class="file-icon-box w">W</div>
                <div>
                  <div style="font-weight:800;font-size:13px;">1. ملف Word النهائي (.docx)</div>
                  <div class="sub" style="color:${hasWord ? "var(--emerald)" : "var(--muted)"};">
                    ${hasWord ? `${icon("check")} ${esc(o.word_file_name)} (${fmtBytes(o.word_file_size)})` : "بعد ما مرفوع Word"}
                  </div>
                </div>
              </div>
              <div class="stack-8">
                <label class="btn btn-blue" for="upload-word-input" style="cursor:pointer;">${hasWord ? "بدّل Word" : "ارفع Word"} ${icon("upload")}</label>
                ${hasWord ? `<button class="btn btn-soft-red" type="button" data-delete-deliverable="word" ${state.deliverableDeletes.has(`${o.id}:word`) || state.deliverableUploads.has(`${o.id}:word`) ? "disabled" : ""}>حذف Word</button>` : ""}
              </div>
              <input id="upload-word-input" type="file" accept=".doc,.docx" class="researcher-file-picker" ${state.deliverableDeletes.has(`${o.id}:word`) ? "disabled" : ""} />
            </div>
            <div id="researcher-upload-word"></div>
          </div>

          <div class="upload-slot pdf">
            <div class="row-between">
              <div class="row">
                <div class="file-icon-box p">PDF</div>
                <div>
                  <div style="font-weight:800;font-size:13px;">2. نسخة PDF للطباعة (.pdf)</div>
                  <div class="sub" style="color:${hasPdf ? "var(--emerald)" : "var(--muted)"};">
                    ${hasPdf ? `${icon("check")} ${esc(o.pdf_file_name)} (${fmtBytes(o.pdf_file_size)})` : "بعد ما مرفوع PDF"}
                  </div>
                </div>
              </div>
              <div class="stack-8">
                <label class="btn btn-soft-red" for="upload-pdf-input" style="cursor:pointer;">${hasPdf ? "بدّل PDF" : "ارفع PDF"} ${icon("upload")}</label>
                ${hasPdf ? `<button class="btn btn-soft-red" type="button" data-delete-deliverable="pdf" ${state.deliverableDeletes.has(`${o.id}:pdf`) || state.deliverableUploads.has(`${o.id}:pdf`) ? "disabled" : ""}>حذف PDF</button>` : ""}
              </div>
              <input id="upload-pdf-input" type="file" accept=".pdf" class="researcher-file-picker" ${state.deliverableDeletes.has(`${o.id}:pdf`) ? "disabled" : ""} />
            </div>
            <div id="researcher-upload-pdf"></div>
          </div>

          ${free ? "" : o.preview_pdf_path || o.word_preview_pdf_path
            ? `<p class="sub" style="margin-top:8px;">معاينة تقليب الصفحات جاهزة للطالب من ملف ${o.preview_pdf_path ? "PDF" : "Word"}.</p>`
            : hasPdf || hasWord
              ? `<p class="sub" style="margin-top:8px;">المعاينة بعد ما جاهزة. ارفع PDF أو Word بصيغة DOCX حتى تطلع للطالب.</p>`
              : ""}
        </div>

        <div class="dark-panel">
          <h2 class="h2" style="color:#fff;" data-order-section tabindex="-1">${free ? "تسليم الصفحات المجانية" : "معاينة الطالب"}</h2>
          <p class="sub" style="color:#A1A1A6;margin:4px 0 14px;">
            ${free ? "ارفع الملفّين، بعدها سلّم الطلب حتى ينفتح التنزيل المجاني بحساب الطالب ويوصله إشعار." : "من تدزّ الإشعار، تنفتح المعاينة بحساب الطالب."}
          </p>
          ${free ? "" : `<details class="preview-fields" ${state.previewDrafts.has(o.id) ? "open" : ""}>
            <summary>أضف ملخّص للمعاينة (اختياري)</summary>
            ${["المبحث الأول (المنهجية)", "المبحث الثاني (المحور الرئيسي)", "المبحث الثالث (النتائج والتوصيات)"].map((label, index) => {
              const key = `ch${index + 1}`;
              return `<div class="field">
                <label for="ps-${key}">${label}</label>
                <input id="ps-${key}" class="input" data-preview-chapter="${key}" value="${esc(ps[key] || "")}" />
              </div>`;
            }).join("")}
          </details>`}
          <div id="researcher-notify"
            data-disabled="${uploadedCount < 2 || state.notifyingOrders.has(o.id) || state.deliverableDeletes.has(`${o.id}:pdf`) || state.deliverableDeletes.has(`${o.id}:word`)}"
            data-notify-label="${free ? "تسليم الـ 6 صفحات وفتح التنزيل المجاني" : notified ? "حدّث المعاينة ودزّ الإشعار" : "دزّ إشعار الجاهزية"}"></div>
        </div>
      </div>
    </div>
  `;

  return renderShell(
    html,
    `<button data-screen="orders">الطلبات</button> ${icon("chevron-next")} <span class="mono">${esc(o.order_code)}</span> ${icon("chevron-next")} <span class="current">تفاصيل الطلب</span>`,
    o.due_date ? `موعد التسليم ${o.due_date}` : ""
  );
}

// ============================================================================
// 10. SCREEN 03 — PAYMENTS & ACTIVE QR CODE
// ============================================================================
function renderPaymentsScreen() {
  const ps = state.paymentSettings;
  const pending = state.receipts.filter((receipt) => receipt.status === "pending");
  const receipts = [
    ...pending,
    ...state.receipts.filter((receipt) => receipt.status !== "pending"),
  ];

  const html = `
    <div class="page-head"><h1 class="h1">الدفع والباركود</h1></div>

    <div class="split-detail payment-layout">
      <!-- RECEIPTS TABLE -->
      <div class="card">
        <div class="page-head" style="margin-bottom:12px;">
          <h2 class="h2" style="font-size:16px;">وصولات الدفع</h2>
          <div id="researcher-receipt-tabs" data-all-count="${receipts.length}" data-pending-count="${pending.length}"></div>
        </div>
        <div id="researcher-receipt-results" role="tabpanel" tabindex="0">
        ${
          receipts.length > 0
            ? `<div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>الطالب ومبلغ الوصل</th>
                      <th>المراجعة</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${receipts
                      .map((r) => {
                        const comm = r.order?.referrer_id ? Math.round(r.amount_iqd * 0.2) : 0;
                        return `
                          <tr data-receipt-status="${esc(r.status)}">
                            <td>
                              <div class="row">
                                <span class="avatar">${esc(initialChar(r.student?.full_name))}</span>
                                <div>
                                  <div style="font-weight:800;">
                                    ${fmtIQD(r.amount_iqd)} • <span class="mono">${esc(r.order?.order_code || "")}</span>
                                    ${r.status === "pending" ? `<span class="badge badge-amber">يحتاج مراجعة ${icon("check")}</span>` : r.status === "confirmed" ? `<span class="badge badge-emerald">مؤكّد ${icon("check")}</span>` : `<span class="badge badge-red">مرفوض</span>`}
                                  </div>
                                  <div class="sub">${esc(r.student?.full_name || "")} • ${esc(r.order?.university || r.student?.university || "")}</div>
                                  <div class="sub">
                                    ${esc(PAYOUT_LABELS[r.payment_method] || r.payment_method)}
                                    ${r.transfer_reference ? ` • ${esc(r.transfer_reference)}` : ""}
                                    ${comm ? ` • كود <bdi class="mono" dir="ltr">${esc(r.order?.referral_code_used)}</bdi> ${icon("arrow-next")} <strong style="color:var(--emerald);">عمولة +${fmtIQD(comm)}</strong>` : ""}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div class="row" style="flex-wrap:wrap;">
                                <button class="btn btn-outline" data-result-receipt="${esc(r.id)}" data-view-receipt="${esc(r.receipt_path)}" data-rec-code="${esc(r.order?.order_code || "")}">شوف الوصل</button>
                                <button type="button" class="btn btn-soft-red" data-delete-receipt="${esc(r.id)}"
                                  ${state.receiptDecisions.has(r.id) ? "disabled" : ""}>حذف الوصل</button>
                                ${
                                  r.status === "pending"
                                    ? `<button class="btn btn-emerald" data-approve-receipt="${r.id}">أكّد الدفع ${icon("check")}</button>
                                       <div data-reject-receipt="${esc(r.id)}"></div>`
                                    : ""
                                }
                              </div>
                            </td>
                          </tr>`;
                      })
                      .join("")}
                  </tbody>
                </table>
               </div>`
            : ""
        }
          <div data-receipt-empty="all" class="hidden">${emptyState("payments", "بعد ماكو وصولات مرفوعة.")}</div>
          <div data-receipt-empty="pending" class="hidden">${emptyState("payments", "ماكو وصولات تحتاج مراجعة هسّه.")}</div>
        </div>
      </div>

      <!-- ACTIVE PAYMENT QR PANEL -->
      <div class="dark-panel">
        <h2 class="h2" style="color:#fff;text-align:center;">إعدادات باركود الدفع</h2>
        <p class="sub" style="color:#A1A1A6;text-align:center;">هذا الباركود يطلع للطالب بشاشة الدفع.</p>

        <div class="qr-preview-box" id="researcher-qr-preview">
          ${ps.qr_image_url ? `<img src="${esc(ps.qr_image_url)}" alt="باركود الدفع" />` : `<p class="sub">بعد ما مرفوع باركود للدفع.</p>`}
        </div>

        <div id="researcher-qr-upload"></div>

        <form id="qr-settings-form">
          <div class="field">
            <label for="qs-name" style="color:#D1D1D6;">اسم الحساب</label>
            <input id="qs-name" class="input" value="${esc(ps.account_name)}" />
          </div>
          <div class="field">
            <label for="qs-methods" style="color:#D1D1D6;">طرق الدفع اللي تطلع للطالب</label>
            <input id="qs-methods" class="input" value="${esc(ps.payment_methods_label)}" />
          </div>
          <div class="field">
            <label for="qs-wallet" style="color:#D1D1D6;">رقم المحفظة / البطاقة</label>
            <input id="qs-wallet" class="input ltr" value="${esc(ps.wallet_number)}" />
          </div>
          <div class="field">
            <label for="qs-wa" style="color:#D1D1D6;">رقم واتساب الدعم (دولي)</label>
            <input id="qs-wa" class="input ltr" value="${esc(ps.whatsapp_support)}" />
          </div>
          <div class="field">
            <label for="qs-ref-discount" style="color:#D1D1D6;">خصم كود الدعوة لزميل الطالب (د.ع)</label>
            <input id="qs-ref-discount" type="number" min="0" max="25000" step="1000" class="input ltr" value="${Number(ps.referral_discount_iqd ?? 5000)}" />
          </div>
          <div class="row-between" style="margin:10px 0 12px;font-size:12px;color:#34D399;font-weight:700;">
            <label for="qs-lock">خلّي التنزيل مقفول قبل الدفع</label>
            <input type="checkbox" id="qs-lock" ${ps.lock_download_before_payment ? "checked" : ""} />
          </div>
          <button type="submit" class="btn btn-emerald btn-block">احفظ إعدادات الدفع ${icon("check")}</button>
        </form>
      </div>
    </div>
  `;

  return renderShell(
    html,
    `<span>منصة بحثي</span> ${icon("chevron-next")} <span class="current">الدفع والباركود</span>`
  );
}

// ============================================================================
// 11. SCREEN 04 — EARN 20% REFERRALS & PAYOUTS
// ============================================================================
function renderPartnersScreen() {
  const partners = [...state.partners].sort((a, b) => Number(Boolean(b.has_pending_payout)) - Number(Boolean(a.has_pending_payout)));
  const active = partners.find((p) => p.id === state.selectedPartnerId) || partners[0] || null;
  const partnerCards = partners.slice(0, 8);
  if (active && !partnerCards.includes(active)) partnerCards[partnerCards.length - 1] = active;
  const minPayout = state.paymentSettings.min_payout_iqd ?? 10000;

  const html = `
    <div class="page-head">
      <div>
        <h1 class="h1">الدعوات والسحب</h1>
      </div>
    </div>

    ${
      partners.length === 0
        ? `<div class="card" style="text-align:center;padding:34px;color:var(--muted);">بعد ماكو طلاب مسجّلين عندهم أكواد دعوة.</div>`
        : `
      ${partners.length > partnerCards.length ? `<div class="field partner-picker">
        <label for="partner-picker">اختار من كل أصحاب الدعوات (${partners.length})</label>
        <select id="partner-picker" class="select">
          ${partners.map((partner) => `<option value="${esc(partner.id)}" ${partner.id === active?.id ? "selected" : ""}>${esc(partner.full_name)} · ${esc(partner.referral_code)}</option>`).join("")}
        </select>
      </div>` : ""}
      <div class="partner-grid">
        ${partnerCards
          .map(
            (p) => `
          <button type="button" class="partner-card ${active?.id === p.id ? "selected" : ""}" data-select-partner="${esc(p.id)}" aria-pressed="${active?.id === p.id}">
            <span class="row-between" style="margin-bottom:6px;">
              <bdi class="mono" dir="ltr" style="font-size:11px;font-weight:700;color:${active?.id === p.id ? "#34D399" : "var(--blue)"};">${esc(p.referral_code)}</bdi>
              <span class="badge ${p.has_pending_payout ? "badge-amber" : "badge-emerald"}">${p.has_pending_payout ? "طلب سحب" : esc(PAYOUT_LABELS[p.payout_method] || "زين كاش")}</span>
            </span>
            <span style="display:block;font-weight:800;font-size:14.5px;">${esc(p.full_name)}</span>
            <span class="sub" style="display:block;">${p.total_referrals} مسجّلين (${p.paid_referrals} مدفوع)</span>
            <span style="display:block;font-size:18px;font-weight:800;margin-top:8px;color:${active?.id === p.id ? "#34D399" : "var(--emerald)"};">${fmtIQD(p.available_iqd)}</span>
          </button>`
          )
          .join("")}
      </div>

      ${
        active
          ? `<div class="card">
              <div class="page-head" style="margin-bottom:14px;">
                <div>
                  <h2 class="h2" style="font-size:16px;">
                    الطلاب اللي سجّلوا بكود <bdi class="mono" dir="ltr">${esc(active.referral_code)}</bdi> — ${esc(active.full_name)}
                  </h2>
                  <p class="sub">
                    طريقة السحب: <strong>${esc(PAYOUT_LABELS[active.payout_method] || "زين كاش")}</strong>
                    <span class="ltr">${esc(active.payout_account || "غير محدد")}</span> •
                    أقل مبلغ للسحب <span data-payout-minimum="${esc(fmtIQD(minPayout))}">${fmtIQD(minPayout)}</span>
                    ${Number(active.available_iqd) >= Number(minPayout) ? `· يكدر يسحب ${icon("check")}` : ""}
                  </p>
                </div>
                <div class="stack-8">
                  <button type="button" class="btn btn-outline" id="copy-partner-code" data-code="${esc(active.referral_code)}">انسخ كود الدعوة</button>
                  <button class="btn btn-emerald" id="pay-partner-btn" data-partner-id="${active.id}" ${Number(active.available_iqd) <= 0 ? "disabled" : ""}>
                    سجّل تحويل ${fmtIQD(active.available_iqd)} ${icon("check")}
                  </button>
                </div>
              </div>

              ${
                (active.referrals || []).length === 0
                  ? `<div style="text-align:center;padding:24px;color:var(--muted);">بعد ماكو طلاب سجّلوا بهالكود.</div>`
                  : `<div class="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>اسم الطالب</th>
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
    `<span>منصة بحثي</span> ${icon("chevron-next")} <span class="current">الدعوات والسحب</span>`,
    "عمولة الدعوة 20%"
  );
}

// ============================================================================
// 12. SCREEN 05 — FREE REVISIONS & FOLLOWUPS
// ============================================================================
function renderFollowupsScreen() {
  const openItems = state.followups.filter((item) => item.status !== "resolved");
  const visibleItems = state.followupFilter === "all" ? openItems : openItems.filter((item) => item.category === state.followupFilter);

  const html = `
    <div class="page-head">
      <div>
        <h1 class="h1">التعديلات والمتابعة</h1>
        <p class="sub">اختار نوع المتابعة حتى توصل للطلب الصح.</p>
      </div>
    </div>

    ${state.followupFilter === "all" && openItems.length ? '<section class="card" id="researcher-followup-previews" aria-label="معاينات آخر المتابعات"></section>' : ""}

    <div class="folder-grid three" role="group" aria-label="تصفية المتابعات">
      ${Object.entries(FOLLOWUP_CATEGORIES).map(([key, category]) => {
        const active = state.followupFilter === key;
        const count = openItems.filter((item) => item.category === key).length;
        return `
          <button type="button" class="folder-card ${active ? "selected" : ""}" data-followup="${active ? "all" : key}" aria-pressed="${active}" aria-label="${category.label} (${count})">
            <span class="folder-icon-wrap folder-${category.color}" aria-hidden="true">
              <span class="folder-back"></span>
              <span class="folder-body">${count}</span>
            </span>
            <span class="folder-title">${category.label}</span>
          </button>`;
      }).join("")}
    </div>

    <div class="card">
      <h2 class="h2" style="font-size:16px;margin-bottom:12px;">${FOLLOWUP_CATEGORIES[state.followupFilter]?.label || "كل المتابعات المفتوحة"}</h2>
      ${
        visibleItems.length === 0
          ? emptyState("followups", "ماكو متابعات مفتوحة بهالقائمة.")
          : `<div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>تفاصيل المتابعة</th>
                    <th>رقم الطلب</th>
                    <th>التصنيف</th>
                    <th>الإجراء</th>
                  </tr>
                </thead>
                <tbody>
                  ${visibleItems
                    .map((f) => {
                      const cm = FOLLOWUP_CATEGORIES[f.category] || { label: f.category, cls: "badge-blue" };
                      const phone = f.order?.whatsapp_phone || f.student?.phone || "";
                      return `
                        <tr id="followup-${esc(f.id)}" tabindex="-1">
                          <td>
                            <div style="font-weight:800;">${esc(f.title)}</div>
                            <div class="sub">${esc(f.details || "")}</div>
                          </td>
                          <td class="mono" style="font-weight:700;">${esc(f.order?.order_code || "")}</td>
                          <td><span class="badge ${cm.cls}">${esc(cm.label)}</span></td>
                          <td>
                            <div class="row" style="flex-wrap:wrap;">
                              <button class="btn btn-blue" data-open-order="${f.order_id}">افتح الطلب</button>
                              <a class="btn btn-soft-emerald" target="_blank" rel="noopener" href="${waUrl(phone, `هلا ${f.student?.full_name || ""}، بخصوص طلبك ${f.order?.order_code || ""}: ${f.title}`)}">واتساب</a>
                              <div data-resolve-followup="${esc(f.id)}"></div>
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

  `;

  return renderShell(
    html,
    `<span>منصة بحثي</span> ${icon("chevron-next")} <span class="current">التعديلات والمتابعة</span>`
  );
}

// ============================================================================
// 12B. SCREEN 06 — SERVICES & PRICING CATALOG (الخدمات والباقات)
// ============================================================================
let active3DController = null;

function render3DStageMarkup(id) {
  return `
    <div id="${id}" class="stage-3d-frame" data-ready="false" aria-label="عرض ثلاثي الأبعاد لمنصة عمل الباحث">
      <div class="stage-3d-fallback">
        <strong>منصة عمل الباحث الأكاديمية</strong>
        <span>مجلّد بحث التخرج • عيّنة الـ 6 صفحات • قلم التحرير • ختم الاعتماد</span>
      </div>
      <div class="stage-3d-toolbar">
        <span class="stage-3d-caption" data-3d-caption>اسحب للتدوير أو انقر على أي جزء</span>
        <button type="button" class="stage-3d-chip" data-3d-explode aria-pressed="false">تفكيك الأجزاء</button>
      </div>
    </div>
  `;
}

async function mountActive3DStage(stageId) {
  active3DController?.destroy();
  active3DController = null;
  const host = document.getElementById(stageId);
  if (!host) return;
  try {
    const { mountResearcherWorkbench3D } = await import("./workbench-3d.js");
    if (!host.isConnected) return;
    const caption = host.querySelector("[data-3d-caption]");
    const explodeBtn = host.querySelector("[data-3d-explode]");
    let exploded = false;

    const controller = mountResearcherWorkbench3D(host, {
      onReady() {
        host.dataset.ready = "true";
      },
      onFail() {
        host.dataset.ready = "false";
      },
      onSelectPart(labelAr) {
        if (caption) caption.textContent = labelAr;
      },
    });
    active3DController = controller;

    if (explodeBtn) {
      explodeBtn.onclick = () => {
        exploded = !exploded;
        controller.setExploded(exploded);
        explodeBtn.setAttribute("aria-pressed", String(exploded));
        explodeBtn.textContent = exploded ? "تجميع الأجزاء" : "تفكيك الأجزاء";
        if (caption) caption.textContent = exploded ? "وضع التفكيك — انقر على أي جزء" : "اسحب للتدوير أو انقر على أي جزء";
      };
    }
  } catch {
    host.dataset.ready = "false";
  }
}

function renderCatalogScreen() {
  const offerings = state.serviceOfferings;
  const packages = state.pricingPackages;

  const html = `
    <div class="page-head">
      <div>
        <h1 class="h1">الخدمات والباقات</h1>
        <p class="sub">أي تعديل تحفظه هنا يتحدّث مباشرة بواجهة الطالب (<bdi class="mono" dir="ltr" translate="no">bahthiapp.pages.dev</bdi>).</p>
      </div>
    </div>

    <div class="dark-panel" style="margin-bottom:20px;">
      <div class="split-detail" style="align-items:center;">
        <div>
          <h2 class="h2" style="color:#fff;">العرض التفاعلي لهوية بحثي الأكاديمية</h2>
          <p class="sub" style="color:#A1A1A6;margin:8px 0 14px;max-width:52ch;">
            واجهة الطالب تركّز على مسارين واضحين: <strong style="color:#fff;">سوي 6 صفحات من بحثك مجاناً</strong> و<strong style="color:#fff;">إعداد بحث كامل</strong>. استخدم النماذج أدناه لتحديث النصوص والأسعار والباقات بقاعدة البيانات فوراً.
          </p>
          <div class="row" style="flex-wrap:wrap;">
            <span class="badge badge-emerald">عروض فعّالة: ${offerings.filter((o) => o.is_active).length}</span>
            <span class="badge badge-blue">باقات الأسعار: ${packages.length}</span>
          </div>
        </div>
        <div>
          ${render3DStageMarkup("catalog-3d-stage")}
        </div>
      </div>
    </div>

    <div class="catalog-grid">
      ${offerings.map((svc) => {
        const highlightsText = Array.isArray(svc.highlights) ? svc.highlights.join("\n") : "";
        return `
          <form class="card catalog-card" data-offering-form="${esc(svc.id)}">
            <div class="row-between">
              <div>
                <h2 class="h2">${esc(svc.title_ar)}</h2>
                <span class="sub mono" dir="ltr" translate="no">${esc(svc.id)}</span>
              </div>
              <span class="badge ${svc.is_active ? "badge-emerald" : "badge-red"}">${svc.is_active ? "ظاهر للطالب" : "مخفي"}</span>
            </div>

            <div class="field">
              <label for="svc-title-${esc(svc.id)}">عنوان الخدمة</label>
              <input id="svc-title-${esc(svc.id)}" name="title_ar" class="input" required value="${esc(svc.title_ar)}" />
            </div>

            <div class="form-grid-2">
              <div class="field">
                <label for="svc-price-${esc(svc.id)}">نص السعر</label>
                <input id="svc-price-${esc(svc.id)}" name="price_label_ar" class="input" value="${esc(svc.price_label_ar)}" placeholder="0 د.ع…" />
              </div>
              <div class="field">
                <label for="svc-cta-${esc(svc.id)}">نص الزر الرئيسي</label>
                <input id="svc-cta-${esc(svc.id)}" name="cta_label_ar" class="input" required value="${esc(svc.cta_label_ar)}" />
              </div>
            </div>

            <div class="field">
              <label for="svc-badge-${esc(svc.id)}">وسم التوضيح</label>
              <input id="svc-badge-${esc(svc.id)}" name="badge_ar" class="input" value="${esc(svc.badge_ar)}" />
            </div>

            <div class="field">
              <label for="svc-sub-${esc(svc.id)}">الوصف</label>
              <textarea id="svc-sub-${esc(svc.id)}" name="subtitle_ar" class="textarea" required>${esc(svc.subtitle_ar)}</textarea>
            </div>

            <div class="field">
              <label for="svc-hl-${esc(svc.id)}">المزايا (سطر لكل نقطة)</label>
              <textarea id="svc-hl-${esc(svc.id)}" name="highlights" class="textarea">${esc(highlightsText)}</textarea>
            </div>

            <div class="row-between">
              <label class="check-row" for="svc-active-${esc(svc.id)}">
                <input type="checkbox" id="svc-active-${esc(svc.id)}" name="is_active" ${svc.is_active ? "checked" : ""} />
                <span>إظهار الخدمة بواجهة الطالب</span>
              </label>
              <button type="submit" class="btn btn-blue">حفظ العرض ${icon("check")}</button>
            </div>
          </form>
        `;
      }).join("")}
    </div>

    <div class="card">
      <div class="page-head" style="margin-bottom:14px;">
        <div>
          <h2 class="h2">باقات أسعار البحث الكامل</h2>
          <p class="sub">التسعير بالدينار العراقي لصفحات البحث الكامل.</p>
        </div>
      </div>

      <div class="package-grid">
        ${packages.map((pkg) => `
          <form class="package-edit-card ${pkg.is_popular ? "popular" : ""}" data-package-form="${esc(pkg.id)}">
            <div class="row-between" style="margin-bottom:10px;">
              <strong>${esc(pkg.label_ar)}</strong>
              <span class="badge ${pkg.is_popular ? "badge-blue" : "badge-emerald"} tabular">${fmtIQD(pkg.price_iqd)}</span>
            </div>
            <div class="form-grid-2">
              <div class="field">
                <label for="pkg-pages-${esc(pkg.id)}">عدد الصفحات</label>
                <input id="pkg-pages-${esc(pkg.id)}" name="pages" type="number" inputmode="numeric" min="6" max="120" class="input ltr" required value="${pkg.pages}" />
              </div>
              <div class="field">
                <label for="pkg-price-${esc(pkg.id)}">السعر (د.ع)</label>
                <input id="pkg-price-${esc(pkg.id)}" name="price_iqd" type="number" inputmode="numeric" min="0" step="1000" class="input ltr" required value="${pkg.price_iqd}" />
              </div>
            </div>
            <div class="field">
              <label for="pkg-label-${esc(pkg.id)}">العنوان</label>
              <input id="pkg-label-${esc(pkg.id)}" name="label_ar" class="input" required value="${esc(pkg.label_ar)}" />
            </div>
            <div class="field">
              <label for="pkg-sub-${esc(pkg.id)}">الوصف المختصر</label>
              <input id="pkg-sub-${esc(pkg.id)}" name="subtitle_ar" class="input" required value="${esc(pkg.subtitle_ar)}" />
            </div>
            <div class="row-between">
              <label class="check-row" for="pkg-pop-${esc(pkg.id)}">
                <input type="checkbox" id="pkg-pop-${esc(pkg.id)}" name="is_popular" ${pkg.is_popular ? "checked" : ""} />
                <span>تمييز كـ «الأكثر طلباً»</span>
              </label>
              <button type="submit" class="btn btn-outline">حفظ الباقة ${icon("check")}</button>
            </div>
          </form>
        `).join("")}
      </div>
    </div>
  `;

  return renderShell(
    html,
    `<span>منصة بحثي</span> ${icon("chevron-next")} <span class="current">الخدمات والباقات</span>`,
    "مزامنة فورية مع الطالب",
  );
}

// ============================================================================
// 13. RENDER & EVENT BINDING
// ============================================================================
let unmountResearcherTools;
let workspaceWidgets;
let lastRenderedScreen = null;

function render(restoreRefreshFocus = false) {
  unmountResearcherTools?.();
  unmountResearcherTools = undefined;
  workspaceWidgets?.destroy();
  active3DController?.destroy();
  active3DController = null;
  const root = document.getElementById("app-root");
  if (!state.user || !isStaff()) {
    document.documentElement.classList.remove("workspace-active");
    lastRenderedScreen = null;
    root.innerHTML = renderAuthGate();
    workspaceWidgets = mountWorkspaceWidgets(root, { theme: state.theme, changeTheme });
    bindAuthEvents();
    return;
  }

  document.documentElement.classList.add("workspace-active");
  const prevSidebarScroll = root.querySelector(".sidebar")?.scrollTop || 0;
  const prevMainScroll = root.querySelector(".main-area")?.scrollTop || 0;
  const sameScreen = lastRenderedScreen === state.screen;
  lastRenderedScreen = state.screen;

  const views = {
    orders: renderOrdersScreen,
    detail: renderDetailScreen,
    payments: renderPaymentsScreen,
    partners: renderPartnersScreen,
    followups: renderFollowupsScreen,
    catalog: renderCatalogScreen,
    "reports-list": () => renderReportsListScreen({ state, icon, renderShell }),
    "reports-templates": () => renderReportsTemplatesScreen({ state, icon, renderShell }),
    "reports-prompts": () => renderReportsPromptsScreen({ state, icon, renderShell }),
  };
  root.innerHTML = (views[state.screen] || renderOrdersScreen)();
  const nextSidebar = root.querySelector(".sidebar");
  const nextMain = root.querySelector(".main-area");
  if (nextSidebar && prevSidebarScroll) nextSidebar.scrollTop = prevSidebarScroll;
  if (nextMain) nextMain.scrollTop = sameScreen ? prevMainScroll : 0;
  bindWorkspaceEvents();
  bindReportServiceEvents({ state, supabase, feedback, loadWorkspaceData, render, openModal, closeModal, icon, waUrl });
  const showReceipts = bindReceiptFilter();
  workspaceWidgets = mountWorkspaceWidgets(root, {
    theme: state.theme,
    changeTheme,
    refresh: refreshWorkspace,
    counts: document.getElementById("researcher-activity") ? getCounts() : undefined,
    actions: {
      copyCode: (button, code) => feedback.copy(button, code),
      notify: notifyOrderReady,
      receipts: { value: state.receiptFilter, show: showReceipts },
    },
    review: {
      uploadQr: uploadPaymentQr,
      rejectReceipt,
      resolveFollowup,
      followups: document.getElementById("researcher-followup-previews") ? recentFollowups() : [],
      hideFollowupPreview: (id) => state.dismissedFollowupPreviews.add(id),
    },
  });
  workspaceWidgets.updateStatus(state.syncStatus, state.refreshStatus, restoreRefreshFocus);
  for (const format of ["word", "pdf"]) {
    if (state.deliverableUploads.has(`${state.selectedOrderId}:${format}`)) {
      workspaceWidgets.updateUpload(format, true);
    }
  }
  const trash = state.screen === "orders" && state.folderFilter === "trash";
  unmountResearcherTools = mountResearcherTools(document.getElementById("researcher-tools"), {
    orders: trash ? [] : state.orders.filter((order) => !isInTrash(order)),
    trash,
    navigate: (screen) => showWorkspaceScreen(screen),
    openOrder: showOrder,
    showFolder: (folder, query = "") => {
      state.folderFilter = folder;
      state.searchQuery = query;
      state.screen = "orders";
      render();
    },
  });
  if (state.screen === "catalog") {
    mountActive3DStage("catalog-3d-stage");
  }
}

function changeTheme(theme) {
  state.theme = theme;
  localStorage.setItem("bahth_desk_theme", theme);
  document.documentElement.setAttribute("data-theme", theme);
}

async function refreshWorkspace() {
  if (state.refreshStatus === "pending" || !isStaff()) return;
  const user = state.user;
  window.clearTimeout(state.refreshTimer);
  state.refreshStatus = "pending";
  workspaceWidgets?.updateStatus(state.syncStatus, state.refreshStatus);
  let refreshed = false;
  try {
    refreshed = await loadWorkspaceData();
    await cleanDeletedFiles().catch(() => {});
  } catch (error) {
    console.error("Workspace refresh failed", error);
  }
  if (state.user !== user) return;
  state.refreshStatus = refreshed ? "success" : "error";
  const restoreFocus = document.activeElement?.id === "refresh-data-btn";
  render(restoreFocus);
  state.refreshTimer = window.setTimeout(() => {
    state.refreshStatus = "idle";
    workspaceWidgets?.updateStatus(state.syncStatus, state.refreshStatus);
  }, refreshed ? 2500 : 5000);
}

function bindAuthEvents() {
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
          feedback.error(btn, "ما كدرنا نتّصل حتى نفعّل الحساب. جرّب مرة ثانية.", () => actForm.requestSubmit(btn));
        } else {
          feedback.fields([[document.getElementById("staff-code"), "ما كدرنا نفعّل الحساب. تأكّد من رمز التفعيل."]]);
        }
        btn.disabled = false;
        return;
      }
      await loadProfile();
      await loadWorkspaceData();
      setupRealtime();
      render();
      feedback.success(document.querySelector("#app-root .topbar"), "تفعّل دخولك للوحة الباحث.");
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
          feedback.error(btn, "ما كدرنا نسوّي الحساب. راجع بياناتك وجرّب مرة ثانية.", () => authForm.requestSubmit(btn));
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
              feedback.error(activation?.querySelector("#activate-btn"), "ما كدرنا نتّصل حتى نفعّل الحساب.", () => activation?.requestSubmit());
            } else {
              feedback.fields([[document.getElementById("staff-code"), "تأكّد من رمز التفعيل."]]);
            }
          } else {
            feedback.success(document.querySelector("#app-root .topbar"), "حساب الباحث جاهز.");
          }
        } else {
          state.authTab = "login";
          render();
          feedback.info(document.getElementById("desk-auth-btn"), "سوّينا حسابك. أكّد البريد من الرابط، وبعدين ادخل وفعّل اللوحة.");
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          if (feedback.isServiceError(error)) {
            feedback.error(btn, "ما كدرنا نتّصل. جرّب تدخل مرة ثانية.", () => authForm.requestSubmit(btn));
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
        if (isStaff()) feedback.success(document.querySelector("#app-root .topbar"), "هلا بيك بلوحة الباحث.");
      }
    };
  }
}

function showWorkspaceScreen(screen, receiptFilter = "all") {
  state.screen = screen;
  if (screen === "orders" && state.folderFilter === "trash") {
    state.folderFilter = "all";
    state.searchQuery = "";
  }
  if (screen === "payments") state.receiptFilter = receiptFilter;
  if (screen === "followups") state.followupFilter = "all";
  render();
}

function showOrder(id) {
  state.selectedOrderId = id;
  state.screen = "detail";
  render();
}

function bindReceiptFilter() {
  const results = document.getElementById("researcher-receipt-results");
  if (!results) return () => {};
  const table = results.querySelector(".table-wrap");
  const body = table?.querySelector("tbody");
  const all = Array.from(body?.rows ?? []);
  const pending = all.filter((row) => row.dataset.receiptStatus === "pending");
  const emptyAll = results.querySelector('[data-receipt-empty="all"]');
  const emptyPending = results.querySelector('[data-receipt-empty="pending"]');

  function show(filter) {
    state.receiptFilter = filter;
    const rows = filter === "pending" ? pending : all;
    body?.replaceChildren(...rows);
    table?.classList.toggle("hidden", rows.length === 0);
    emptyAll.classList.toggle("hidden", rows.length > 0 || filter !== "all");
    emptyPending.classList.toggle("hidden", rows.length > 0 || filter !== "pending");
  }
  show(state.receiptFilter);
  return show;
}

function recentFollowups() {
  const formatTime = new Intl.DateTimeFormat("ar-IQ", { month: "short", day: "numeric" });
  return state.followups.filter(
    (item) => item.status !== "resolved" && !state.dismissedFollowupPreviews.has(item.id),
  ).slice(0, 3).map((item) => {
    const time = item.created_at ? new Date(item.created_at) : null;
    return {
      id: item.id,
      title: item.title,
      category: FOLLOWUP_CATEGORIES[item.category]?.label || item.category,
      orderCode: item.order?.order_code,
      time: time && Number.isFinite(time.getTime()) ? formatTime.format(time) : "",
    };
  });
}

async function uploadPaymentQr(file) {
  if (!isStaff() || state.screen !== "payments") throw new Error("افتح إعدادات الدفع حتى ترفع الباركود.");
  if (state.qrUploadPending) throw new Error("انتظر حتى يكتمل رفع الصورة الأولى.");
  const user = state.user;
  state.qrUploadPending = true;
  const ext = file.name.match(/\.([a-z0-9]{1,12})$/i)?.[1] || "png";
  const path = `active-qr-${Date.now()}.${ext}`;
  try {
    const bucket = supabase.storage.from("payment-qr");
    const { error: uploadError } = await bucket.upload(path, file, { upsert: true });
    if (uploadError) throw new Error("ما كدرنا نرفع صورة الباركود.");
    if (state.user !== user) return;
    const { data: url } = bucket.getPublicUrl(path);
    const settings = { qr_storage_path: path, qr_image_url: url.publicUrl };
    const { error } = await supabase.from("payment_settings").update(settings).eq("id", 1);
    if (error) throw new Error("انرفعت الصورة، بس ما كدرنا نحفظها كباركود الدفع.");
    if (state.user !== user) return;
    Object.assign(state.paymentSettings, settings);
    const preview = document.getElementById("researcher-qr-preview");
    if (preview) {
      const image = new Image();
      image.alt = "باركود الدفع";
      image.src = settings.qr_image_url;
      preview.replaceChildren(image);
    }
  } finally {
    if (state.user === user) state.qrUploadPending = false;
  }
}

function cleanDeletedFiles() {
  if (state.fileCleanup) return state.fileCleanup;
  const user = state.user;
  const table = () => supabase.from("researcher_file_deletions");
  state.fileCleanup = (async () => {
    while (state.user === user) {
      const { data, error } = await table().select("bucket_id, object_path")
        .order("bucket_id").order("object_path").limit(50);
      if (error) throw error;
      for (const { bucket_id, object_path } of data) {
        if (state.user !== user) return false;
        const removal = await supabase.storage.from(bucket_id).remove([object_path]);
        if (removal.error) throw removal.error;
        if (state.user !== user) return false;
        const completed = await table().delete().eq("bucket_id", bucket_id).eq("object_path", object_path);
        if (completed.error) throw completed.error;
      }
      if (data.length < 50) return true;
    }
    return false;
  })().finally(() => { state.fileCleanup = null; });
  return state.fileCleanup;
}

async function deleteWorkspaceRecord(button, record, type) {
  if (!record || !isStaff()) return;
  const order = type === "order";
  const pending = order ? state.purgingOrders : state.receiptDecisions;
  if (pending.has(record.id) || (order && !isInTrash(record))) return;
  const question = order
    ? `تحذف الطلب ${record.order_code} نهائيًا من منصة الباحث وحساب الطالب؟ الحذف يشمل ملفاته ووصولاته ومتابعاته وما تكدر تسترجعه.`
    : "تحذف صورة وصل الدفع وسجله؟ إذا الدفع مؤكّد، يبقى تأكيد الدفع محفوظ.";
  if (!confirm(question)) return;

  const user = state.user;
  const rpc = order ? "purge_researcher_order" : "delete_researcher_receipt";
  const args = order ? { p_order_id: record.id } : { p_receipt_id: record.id };
  const target = () => document.querySelector("#app-root .topbar");
  let deleted;
  pending.add(record.id);
  button.disabled = true;
  try {
    const { data, error } = await supabase.rpc(rpc, args);
    if (error) throw error;
    if (state.user !== user) return;
    deleted = data === true;
    if (deleted && order) {
      state.orders = state.orders.filter(({ id }) => id !== record.id);
      state.receipts = state.receipts.filter(({ order_id }) => order_id !== record.id);
      state.followups = state.followups.filter(({ order_id }) => order_id !== record.id);
      if (state.selectedOrderId === record.id) {
        state.selectedOrderId = null;
        state.screen = "orders";
      }
    } else if (deleted) {
      state.receipts = state.receipts.filter(({ id }) => id !== record.id);
    }
  } catch {
    if (state.user === user) feedback.error(target(), "تعذّر الحذف. جرّب مرة ثانية.");
    return;
  } finally {
    if (state.user === user) {
      pending.delete(record.id);
      button.disabled = false;
    }
  }

  await loadWorkspaceData().catch(() => {});
  if (state.user !== user) return;
  render();
  if (!deleted) {
    feedback.warning(target(), order ? "الطلب تغيّر أو طلع من المحذوفات." : "الوصل انحذف مسبقًا.");
    return;
  }
  let filesRemoved = false;
  try {
    // A refresh may have started cleanup before this deletion was committed.
    if (state.fileCleanup) await state.fileCleanup.catch(() => {});
    if (state.user === user) filesRemoved = await cleanDeletedFiles();
  } catch {
    // Queued paths stay available for the next workspace refresh.
  }
  if (state.user !== user) return;
  if (filesRemoved) feedback.success(target(), order ? "انحذف الطلب نهائيًا." : "انحذف الوصل.");
  else feedback.warning(target(), "انحذف السجل. حذف ملفاته راح ينحاول مرة ثانية عند تحديث الصفحة.");
}

async function rejectReceipt(id, reason) {
  if (!isStaff() || state.screen !== "payments" || !state.receipts.some((r) => r.id === id && r.status === "pending")) {
    throw new Error("هذا الوصل ما عاد بانتظار المراجعة.");
  }
  if (state.receiptDecisions.has(id)) throw new Error("هذا الوصل دا ينراجع. انتظر لحظة.");
  const user = state.user;
  state.receiptDecisions.add(id);
  try {
    const { error } = await supabase.rpc("review_payment_receipt", {
      p_receipt_id: id,
      p_decision: "rejected",
      p_reason: reason,
    });
    if (error) throw new Error("ما كدرنا نحفظ الرفض. تأكّد من حالة الوصل وجرّب مرة ثانية.");
    if (state.user !== user) return;
    const receipt = state.receipts.find((r) => r.id === id);
    if (receipt) receipt.status = "rejected";
    try {
      await loadWorkspaceData();
    } catch (error) {
      console.error("Receipt review refresh failed", error);
    }
    if (state.user !== user || state.screen !== "payments") return;
    const restoreFocus = document.activeElement?.closest("[data-reject-receipt]");
    render();
    if (restoreFocus) document.getElementById("researcher-receipt-results")?.focus({ preventScroll: true });
    receiptReviewFeedback(id, "انرفض الوصل ودزّينا للطالب طلب إعادة الرفع.");
  } finally {
    if (state.user === user) state.receiptDecisions.delete(id);
  }
}

function receiptReviewFeedback(id, message) {
  const target = document.querySelector(`[data-result-receipt="${CSS.escape(id)}"]`) || document.querySelector("#app-root .topbar");
  feedback.success(target, message);
}

async function resolveFollowup(id) {
  const followup = state.followups.find((item) => item.id === id && item.status !== "resolved");
  if (!isStaff() || !followup || state.resolvingFollowups.has(id)) return;
  const user = state.user;
  state.resolvingFollowups.add(id);
  try {
    const resolved_at = new Date().toISOString();
    const { error } = await supabase.from("followups_and_revisions")
      .update({ status: "resolved", resolved_at }).eq("id", id);
    if (error) throw error;
    if (state.user !== user) return;
    const record = state.followups.find((item) => item.id === id);
    if (record) Object.assign(record, { status: "resolved", resolved_at });
    if (state.screen !== "followups") return;
    const restoreFocus = document.activeElement?.closest("[data-resolve-followup]");
    render();
    if (restoreFocus) {
      const heading = document.querySelector("#app-root .content h2");
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
    feedback.success(document.querySelector("#app-root .topbar"), "أُغلقت المتابعة.");
  } catch {
    if (state.user === user) feedback.error(document.querySelector(`[data-resolve-followup="${CSS.escape(id)}"]`), "تعذّر إغلاق المتابعة. جرّب مرة ثانية.");
  } finally {
    if (state.user === user) state.resolvingFollowups.delete(id);
  }
}

async function uploadDeliverable(format, file) {
  const order = state.orders.find(({ id }) => id === state.selectedOrderId);
  if (!isStaff() || !order || isInTrash(order) || state.screen !== "detail") return;
  const user = state.user;
  const task = `${order.id}:${format}`;
  if (state.deliverableUploads.has(task) || state.deliverableDeletes.has(task)) return;
  state.deliverableUploads.add(task);
  workspaceWidgets.updateUpload(format, true);
  const deleteButton = () => document.querySelector(`[data-delete-deliverable="${format}"]`);
  if (deleteButton()) deleteButton().disabled = true;

  const timestamp = Date.now();
  const name = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${order.id}/${format}-${timestamp}-${name}`;
  const free = order.submission_mode === "free_6pages";
  const canPreview = !free && (format === "pdf" || /\.docx$/i.test(file.name));
  const preview = canPreview ? `${order.id}/preview-${format}-${timestamp}.pdf` : null;
  const label = format === "word" ? "Word" : "PDF";
  const current = () => state.user === user && state.screen === "detail" && state.selectedOrderId === order.id;
  const input = () => document.getElementById(`upload-${format}-input`);
  const retry = () => { if (current()) uploadDeliverable(format, file); };
  let failure = `ما كدرنا نرفع ملف ${label}.`;
  try {
    const delivery = await supabase.storage.from("deliverables").upload(path, file, { upsert: true });
    if (delivery.error) throw delivery.error;
    if (state.user !== user) return;
    let previewPath = null;
    if (preview) {
      try {
        let previewFile = file;
        if (format === "word") {
          const { createWordPreview } = await import("./word-preview.js");
          previewFile = await createWordPreview(file);
        }
        if (state.user !== user) return;
        const { error } = await supabase.storage.from("previews").upload(preview, previewFile, {
          upsert: true,
          contentType: "application/pdf",
        });
        if (error) throw error;
        previewPath = preview;
      } catch {
        if (state.user !== user) return;
      }
    }
    failure = `انرفع ${label}، بس ما كدرنا نربطه بالطلب.`;
    const { error } = await supabase.from("research_orders").update({
      [`${format}_file_path`]: path,
      [`${format}_file_name`]: file.name,
      [`${format}_file_size`]: file.size,
      [format === "pdf" ? "preview_pdf_path" : "word_preview_pdf_path"]: previewPath,
    }).eq("id", order.id);
    if (error) throw error;
    failure = `انرفع ${label}، بس تعذّر تحديث بيانات الطلب.`;
    if (order.status === "new") {
      const { error: statusError } = await supabase.from("research_orders").update({ status: "in_progress" }).eq("id", order.id).eq("status", "new");
      if (statusError) throw statusError;
    }
    await loadWorkspaceData();
    if (state.user !== user) return;
    state.deliverableUploads.delete(task);
    if (!current()) return;
    render();
    if (free) {
      feedback.success(input(), `انرفع ${label}. كمّل رفع الملفّين وسلّم الطلب المجاني.`);
    } else if (preview && !previewPath) {
      feedback.error(input(), format === "pdf"
        ? "انرفع PDF، بس المعاينة ما انرفعت."
        : "انرفع Word، بس ما كدرنا نحوّله للمعاينة. تقدر ترفع نسخة PDF.", retry);
    } else if (!canPreview) {
      feedback.warning(input(), "انرفع Word. للمعاينة، ارفع نسخة PDF أو احفظ الملف بصيغة DOCX.");
    } else {
      feedback.success(input(), `انرفع ${label} وجهزت معاينة تقليب الصفحات.`);
    }
  } catch {
    if (current()) feedback.error(input(), failure, retry);
  } finally {
    if (state.user === user) state.deliverableUploads.delete(task);
    if (current()) {
      workspaceWidgets.updateUpload(format, false);
      if (deleteButton()) deleteButton().disabled = false;
      const field = input();
      if (field) field.value = "";
    }
  }
}

async function deleteDeliverable(format, order) {
  if (!isStaff() || isInTrash(order) || state.screen !== "detail" || state.selectedOrderId !== order.id) return;
  const user = state.user;
  const task = `${order.id}:${format}`;
  if (state.deliverableUploads.has(task) || state.deliverableDeletes.has(task) || state.notifyingOrders.has(order.id)) return;
  const label = format === "word" ? "Word" : "PDF";
  const filePath = order[`${format}_file_path`];
  const previewPath = (format === "pdf" ? order.preview_pdf_path : order.word_preview_pdf_path) || null;
  const otherPreview = format === "pdf" ? order.word_preview_pdf_path : order.preview_pdf_path;
  if (!filePath) return;
  const current = () => state.user === user && state.screen === "detail" && state.selectedOrderId === order.id;
  const target = () => document.getElementById(`researcher-upload-${format}`);
  const retry = () => { if (current()) deleteDeliverable(format, order); };
  state.deliverableDeletes.add(task);
  render();

  let result = "error";
  try {
    if ([filePath, previewPath].some((path) => path && !path.startsWith(`${order.id}/`))) {
      throw new Error("File does not belong to this order");
    }
    if (previewPath && previewPath !== otherPreview) {
      const { error } = await supabase.storage.from("previews").remove([previewPath]);
      if (error) throw error;
    }
    if (state.user !== user) return;
    const { error: fileError } = await supabase.storage.from("deliverables").remove([filePath]);
    if (fileError) throw fileError;
    if (state.user !== user) return;
    const { data, error } = await supabase.rpc("unlink_order_deliverable", {
      p_order_id: order.id,
      p_format: format,
      p_file_path: filePath,
      p_preview_path: previewPath,
    });
    if (error) throw error;
    if (state.user !== user) return;
    if (data) {
      const active = state.orders.find((item) => item.id === order.id);
      if (active) Object.assign(active, data);
    }
    result = data ? "removed" : "changed";
    await loadWorkspaceData();
  } catch {
    // Keep linked paths available for retry if storage or the database failed.
  } finally {
    if (state.user === user) state.deliverableDeletes.delete(task);
    if (current()) render();
  }
  if (!current()) return;
  if (result === "removed") feedback.success(target(), `حذفنا ملف ${label} ومعاينته من الطلب.`);
  else if (result === "changed") feedback.warning(target(), `ملف ${label} تغيّر أثناء الحذف. راجع النسخة الحالية.`);
  else feedback.error(target(), `حذف ملف ${label} ما اكتمل. جرّب مرة ثانية.`, retry);
}

async function notifyOrderReady(button) {
  const order = state.orders.find(({ id }) => id === state.selectedOrderId);
  if (!isStaff() || !order?.word_file_path || !order.pdf_file_path || state.notifyingOrders.has(order.id)) return;
  if (state.deliverableDeletes.has(`${order.id}:pdf`) || state.deliverableDeletes.has(`${order.id}:word`)) return;
  const user = state.user;
  state.notifyingOrders.add(order.id);
  button.disabled = true;
  const current = () => state.user === user && state.screen === "detail" && state.selectedOrderId === order.id;
  const target = () => document.getElementById("researcher-notify");
  const summary = Object.fromEntries(["ch1", "ch2", "ch3"].map(key => [
    key, document.getElementById(`ps-${key}`)?.value.trim() || undefined,
  ]));
  let sent = false;
  try {
    const { error } = await supabase.rpc("notify_order_ready", {
      p_order_id: order.id,
      p_preview_summary: Object.values(summary).some(Boolean) ? summary : null,
    });
    if (error) throw error;
    sent = true;
    if (state.user !== user) return;
    state.previewDrafts.delete(order.id);
    await loadWorkspaceData();
    if (state.user !== user) return;
    state.notifyingOrders.delete(order.id);
    if (!current()) return;
    render();
    feedback.success(target(), order.submission_mode === "free_6pages"
      ? `سلّمنا الصفحات المجانية للطلب ${order.order_code} وفتحنا التنزيل.`
      : `دزّينا للطالب إشعار الطلب ${order.order_code} وفتحنا المعاينة.`);
  } catch {
    if (current()) {
      if (sent) feedback.warning(target(), "اندزّ إشعار الجاهزية، بس تعذّر تحديث بيانات الطلب.");
      else feedback.error(target(), "ما كدرنا ندزّ إشعار الجاهزية. تأكّد من رفع الملفّين.", () => {
        if (current()) target()?.querySelector("button")?.click();
      });
    }
  } finally {
    if (state.user === user) state.notifyingOrders.delete(order.id);
    if (current()) {
      const currentButton = target()?.querySelector("button");
      if (currentButton) currentButton.disabled = false;
    }
  }
}

function bindWorkspaceEvents() {

  const clearSearch = document.getElementById("clear-order-search");
  if (clearSearch) clearSearch.onclick = () => {
    state.searchQuery = "";
    render();
    const heading = document.querySelector(".orders-card h2");
    heading.tabIndex = -1;
    heading.focus();
  };

  document.querySelectorAll("[data-screen]").forEach((el) => {
    el.onclick = () => showWorkspaceScreen(el.dataset.screen, el.dataset.receiptView);
  });

  document.querySelectorAll("[data-folder]").forEach((el) => {
    el.onclick = () => {
      if ((state.folderFilter === "trash") !== (el.dataset.folder === "trash")) state.searchQuery = "";
      state.folderFilter = el.dataset.folder;
      state.screen = "orders";
      render();
    };
  });

  document.querySelectorAll("[data-followup]").forEach((el) => {
    el.onclick = () => { state.followupFilter = el.dataset.followup; render(); };
  });

  document.querySelectorAll("[data-open-order]").forEach((el) => {
    el.onclick = () => showOrder(el.dataset.openOrder);
  });

  document.querySelectorAll("[data-order-trash]").forEach((button) => {
    button.onclick = async () => {
      const order = state.orders.find((item) => item.id === button.dataset.orderTrash);
      if (!order || !isStaff() || state.purgingOrders.has(order.id)) return;
      const inTrash = !isInTrash(order);
      if (inTrash && !confirm(`تنقل الطلب ${order.order_code} للمحذوفات؟ تكدر تسترجعه بعدين. الطلب وملفاته يبقن بحساب الطالب.`)) return;
      button.disabled = true;
      const { data, error } = await supabase.from("researcher_order_trash")
        .upsert({ order_id: order.id, in_trash: inTrash }, { onConflict: "order_id" })
        .select("in_trash")
        .single();
      if (error || data?.in_trash !== inTrash) {
        button.disabled = false;
        feedback.error(button, inTrash ? "ما كدرنا ننقل الطلب للمحذوفات." : "ما كدرنا نسترجع الطلب.", () => button.click());
        return;
      }
      const currentOrder = state.orders.find((item) => item.id === order.id);
      if (currentOrder) currentOrder.researcher_trash = data;
      render();
      feedback.success(document.getElementById("researcher-refresh"), inTrash ? "نقلنا الطلب للمحذوفات." : "رجّعنا الطلب لقائمة الطلبات.");
    };
  });

  document.querySelectorAll("[data-purge-order]").forEach((button) => {
    button.onclick = () => deleteWorkspaceRecord(button, state.orders.find(({ id }) => id === button.dataset.purgeOrder), "order");
  });

  const signout = document.getElementById("desk-signout");
  if (signout) {
    signout.onclick = async () => {
      await supabase.auth.signOut();
      if (state.realtimeChannel) supabase.removeChannel(state.realtimeChannel);
      state.user = null;
      state.profile = null;
      state.refreshStatus = "idle";
      window.clearTimeout(state.refreshTimer);
      state.previewDrafts.clear();
      state.deliverableUploads.clear();
      state.deliverableDeletes.clear();
      state.notifyingOrders.clear();
      state.receiptDecisions.clear();
      state.purgingOrders.clear();
      state.resolvingFollowups.clear();
      state.dismissedFollowupPreviews.clear();
      state.qrUploadPending = false;
      render();
    };
  }

  // SCREEN 02 EVENTS
  const draftOrder = state.orders.find((order) => order.id === state.selectedOrderId);
  if (draftOrder) {
    document.querySelectorAll("[data-preview-chapter]").forEach((input) => {
      input.oninput = () => {
        const draft = state.previewDrafts.get(draftOrder.id) || { ...draftOrder.preview_summary };
        draft[input.dataset.previewChapter] = input.value;
        state.previewDrafts.set(draftOrder.id, draft);
      };
    });
  }
  const statusSel = document.getElementById("detail-status-sel");
  if (statusSel) {
    statusSel.onchange = async () => {
      const o = state.orders.find((x) => x.id === state.selectedOrderId);
      if (!o) return;
      const { error } = await supabase.from("research_orders").update({ status: statusSel.value }).eq("id", o.id);
      if (error) return feedback.error(statusSel, "ما كدرنا نحفظ حالة الطلب.", () => statusSel.dispatchEvent(new Event("change")));
      await loadWorkspaceData();
      render();
      feedback.success(document.getElementById("detail-status-sel"), "حفظنا الحالة وتحدّثت بحساب الطالب.");
    };
  }

  const dlStudentAtt = document.getElementById("dl-student-att");
  if (dlStudentAtt) {
    dlStudentAtt.onclick = async () => {
      const o = state.orders.find((x) => x.id === state.selectedOrderId);
      if (!o?.attachment_path) return;
      if (!feedback.busy(dlStudentAtt, "دا ننزّل الملف", true)) return;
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
        feedback.error(dlStudentAtt, "ما كدرنا ننزّل المرفق.", () => dlStudentAtt.click());
      }
    };
  }

  document.querySelectorAll("[data-copy-front-matter]").forEach((button) => {
    button.onclick = () => feedback.copy(button, button.dataset.copyFrontMatter);
  });

  for (const format of ["word", "pdf"]) {
    const input = document.getElementById("upload-" + format + "-input");
    if (!input) continue;
    input.onchange = () => {
      const file = input.files?.[0];
      if (file) uploadDeliverable(format, file);
    };
  }
  document.querySelectorAll("[data-delete-deliverable]").forEach((button) => {
    button.onclick = () => {
      const order = state.orders.find((item) => item.id === state.selectedOrderId);
      if (!order) return;
      const format = button.dataset.deleteDeliverable;
      const label = format === "word" ? "Word" : "PDF";
      if (confirm(`تحذف ملف ${label} ومعاينته نهائياً من هذا الطلب؟`)) deleteDeliverable(format, order);
    };
  });

  // SCREEN 03 EVENTS (RECEIPTS & QR)
  document.querySelectorAll("[data-delete-receipt]").forEach((button) => {
    button.onclick = () => deleteWorkspaceRecord(button, state.receipts.find(({ id }) => id === button.dataset.deleteReceipt), "receipt");
  });

  document.querySelectorAll("[data-view-receipt]").forEach((btn) => {
    btn.onclick = async () => {
      const path = btn.dataset.viewReceipt;
      const code = btn.dataset.recCode;
      if (!feedback.busy(btn, "دا نفتح الوصل", true)) return;
      try {
        const { data, error } = await supabase.storage.from("payment-receipts").createSignedUrl(path, 180);
        if (error || !data?.signedUrl) throw error || new Error("Missing receipt URL");
        feedback.clear(btn);
        openModal(`
          <div class="row-between" style="margin-bottom:12px;">
            <h3 class="h2" style="font-size:16px;">صورة وصل الدفع — ${esc(code)}</h3>
            <button class="btn btn-outline" id="close-rec-modal">أغلق</button>
          </div>
          <img id="receipt-modal-image" alt="وصل الدفع" style="width:100%;max-height:68vh;object-fit:contain;border-radius:12px;background:#000;" />
        `);
        document.getElementById("close-rec-modal").onclick = closeModal;
        const image = document.getElementById("receipt-modal-image");
        image.onerror = () => feedback.error(image, "ما كدرنا نعرض صورة الوصل.", () => {
          closeModal();
          btn.click();
        });
        image.src = data.signedUrl;
      } catch {
        feedback.error(btn, "ما كدرنا نعرض صورة الوصل.", () => btn.click());
      }
    };
  });

  document.querySelectorAll("[data-approve-receipt]").forEach((button) => {
    button.onclick = async () => {
      const id = button.dataset.approveReceipt;
      if (state.receiptDecisions.has(id)) return;
      const user = state.user;
      state.receiptDecisions.add(id);
      button.disabled = true;
      try {
        const { data, error } = await supabase.rpc("review_payment_receipt", {
          p_receipt_id: id,
          p_decision: "confirmed",
        });
        if (error) throw error;
        if (state.user !== user) return;
        const receipt = state.receipts.find((r) => r.id === id);
        if (receipt) receipt.status = "confirmed";
        await loadWorkspaceData();
        if (state.user !== user || state.screen !== "payments") return;
        const commNote = data?.commission_iqd ? " + إضافة عمولة " + fmtIQD(data.commission_iqd) : "";
        render();
        receiptReviewFeedback(id, "تأكّد الدفع وانفتح تنزيل Word وPDF للطالب" + commNote + ".");
      } catch {
        if (state.user === user) feedback.error(button, "ما كدرنا نأكّد الدفع. حدّث الوصولات حتى تشوف آخر حالة.", () => button.click());
      } finally {
        if (state.user === user) state.receiptDecisions.delete(id);
        button.disabled = false;
      }
    };
  });

  const qrForm = document.getElementById("qr-settings-form");
  if (qrForm) {
    qrForm.onsubmit = async (e) => {
      e.preventDefault();
      const rawDiscount = Number(document.getElementById("qs-ref-discount")?.value ?? 5000);
      const referralDiscount = Number.isFinite(rawDiscount) ? Math.min(25000, Math.max(0, Math.round(rawDiscount))) : 5000;
      const { error } = await supabase
        .from("payment_settings")
        .update({
          account_name: document.getElementById("qs-name").value.trim(),
          payment_methods_label: document.getElementById("qs-methods").value.trim(),
          wallet_number: document.getElementById("qs-wallet").value.trim(),
          whatsapp_support: document.getElementById("qs-wa").value.trim(),
          referral_discount_iqd: referralDiscount,
          lock_download_before_payment: document.getElementById("qs-lock").checked,
        })
        .eq("id", 1);
      if (error) return feedback.error(qrForm.querySelector("button[type=submit]"), "ما كدرنا نحفظ إعدادات الدفع.", () => qrForm.requestSubmit());
      await loadWorkspaceData();
      render();
      feedback.success(document.querySelector("#qr-settings-form button[type=submit]"), "حفظنا إعدادات الدفع وتحدّثت عند الطالب.");
    };
  }

  // SCREEN 04 EVENTS (PARTNERS)
  const copyPartnerCode = document.getElementById("copy-partner-code");
  if (copyPartnerCode) {
    copyPartnerCode.onclick = () => feedback.copy(copyPartnerCode, copyPartnerCode.dataset.code);
  }
  const partnerPicker = document.getElementById("partner-picker");
  if (partnerPicker) partnerPicker.onchange = () => {
    state.selectedPartnerId = partnerPicker.value;
    render();
    document.getElementById("partner-picker")?.focus();
  };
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
      if (!confirm("حوّلت المبلغ للشريك وتريد تسجّله كتحويل مكتمل؟")) return;
      payPartnerBtn.disabled = true;
      const { data, error } = await supabase.rpc("process_partner_payout", { p_partner_id: pid });
      if (error) {
        feedback.error(payPartnerBtn, "ما كدرنا نسجّل التحويل. حدّث بيانات الشريك وراجع رصيده.", () => payPartnerBtn.click());
        payPartnerBtn.disabled = false;
        return;
      }
      await loadWorkspaceData();
      render();
      feedback.success(document.getElementById("pay-partner-btn") || document.querySelector(".partner-card.selected") || document.querySelector("#app-root .topbar"), `سجّلنا تحويل ${fmtIQD(data?.paid_iqd)} ودزّينا إشعار للشريك.`);
    };
  }

  // SCREEN 06 EVENTS (SERVICES & PRICING CATALOG)
  document.querySelectorAll("[data-offering-form]").forEach((form) => {
    form.onsubmit = async (e) => {
      e.preventDefault();
      const id = form.dataset.offeringForm;
      const submitBtn = form.querySelector("button[type=submit]");
      const fd = new FormData(form);
      const highlights = String(fd.get("highlights") || "")
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      submitBtn.disabled = true;
      const { error } = await supabase.from("service_offerings").update({
        title_ar: String(fd.get("title_ar") || "").trim(),
        subtitle_ar: String(fd.get("subtitle_ar") || "").trim(),
        badge_ar: String(fd.get("badge_ar") || "").trim(),
        cta_label_ar: String(fd.get("cta_label_ar") || "").trim(),
        price_label_ar: String(fd.get("price_label_ar") || "").trim(),
        highlights,
        is_active: form.querySelector('input[name="is_active"]').checked,
      }).eq("id", id);
      if (error) {
        submitBtn.disabled = false;
        feedback.error(submitBtn, "ما كدرنا نحفظ العرض. جرّب مرة ثانية.", () => form.requestSubmit());
        return;
      }
      await loadWorkspaceData();
      render();
      const updatedForm = document.querySelector(`[data-offering-form="${CSS.escape(id)}"] button[type=submit]`);
      feedback.success(updatedForm, "حفظنا العرض وتحدّث مباشرة بواجهة الطالب.");
    };
  });

  document.querySelectorAll("[data-package-form]").forEach((form) => {
    form.onsubmit = async (e) => {
      e.preventDefault();
      const id = form.dataset.packageForm;
      const submitBtn = form.querySelector("button[type=submit]");
      const fd = new FormData(form);
      submitBtn.disabled = true;
      const { error } = await supabase.from("pricing_packages").update({
        pages: Number(fd.get("pages")),
        price_iqd: Number(fd.get("price_iqd")),
        label_ar: String(fd.get("label_ar") || "").trim(),
        subtitle_ar: String(fd.get("subtitle_ar") || "").trim(),
        is_popular: form.querySelector('input[name="is_popular"]').checked,
      }).eq("id", id);
      if (error) {
        submitBtn.disabled = false;
        feedback.error(submitBtn, "ما كدرنا نحفظ الباقة. تأكّد من الأرقام وجرّب مرة ثانية.", () => form.requestSubmit());
        return;
      }
      await loadWorkspaceData();
      const minPkgPrice = Math.min(...state.pricingPackages.map((p) => Number(p.price_iqd) || Infinity));
      if (Number.isFinite(minPkgPrice)) {
        await supabase.from("service_offerings").update({
          price_label_ar: `تبدي من ${minPkgPrice.toLocaleString("en-US")} د.ع`,
        }).eq("id", "full_research");
        await loadWorkspaceData();
      }
      render();
      const updatedBtn = document.querySelector(`[data-package-form="${CSS.escape(id)}"] button[type=submit]`);
      feedback.success(updatedBtn, "حفظنا الباقة وتحدّث السعر بواجهة الطالب.");
    };
  });
}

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
