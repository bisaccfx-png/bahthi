import { feedback } from "./feedback.js";
import { icon } from "./icons.js";
import { generateReportDocxBlob } from "./report-docx.js";

const DRAFT_STORAGE_KEY = "bahthi_report_studio_v2";
const DEFAULT_LOGO_SRC = "./assets/tikrit-logo.webp";
const FIXED_PREPARED_LABEL = "الاعداد";
const FIXED_SUPERVISOR_LABEL = "الاشراف";
const DEFAULT_ACADEMIC_YEAR = "2026-2027";

const DEFAULT_UNI_PRESETS = [
  { label: "تكريت", uniCol: "جامعة تكريت كلية ادارة واقتصاد", dept: "قسم ادارة اعمال" },
  { label: "بغداد", uniCol: "جامعة بغداد — كلية الإدارة والاقتصاد", dept: "قسم إدارة الأعمال" },
  { label: "الموصل", uniCol: "جامعة الموصل — كلية الإدارة والاقتصاد", dept: "قسم إدارة الأعمال" },
  { label: "البصرة", uniCol: "جامعة البصرة — كلية الإدارة والاقتصاد", dept: "قسم إدارة الأعمال" },
  { label: "المستنصرية", uniCol: "الجامعة المستنصرية — كلية الإدارة والاقتصاد", dept: "قسم إدارة الأعمال" },
  { label: "الكوفة", uniCol: "جامعة الكوفة — كلية الإدارة والاقتصاد", dept: "قسم إدارة الأعمال" },
];

const DEFAULT_PROMPT_TEMPLATE = `اكتب لي تقريراً جامعياً منظماً باللغة العربية الفصحى{department} حول:
«{topic}»

شروط التنسيق:
1. ابدأ مباشرة بعنوان التقرير بصيغة (# العنوان) بدون أي مقدمات ترحيبية أو خاتمة محادثة.
2. قسّم التقرير إلى: المقدمة، المحاور الأساسية، الخاتمة، والمصادر.
3. استخدم فقرات واضحة ونقاطاً منظمة بدون رموز تعبيرية.
4. أضف 3 إلى 5 مصادر علمية في النهاية.`;

const liveContext = {
  supabase: null,
  user: null,
  profile: null,
  settings: null,
};

export function setReportStudioContext({ supabase = null, user = null, profile = null, settings = null } = {}) {
  liveContext.supabase = supabase;
  liveContext.user = user;
  liveContext.profile = profile;
  if (settings) liveContext.settings = settings;
}

export function loadReportIntoStudio(report) {
  if (!report) return;
  studioState.draft = {
    ...createDefaultDraft(),
    ministry: report.ministry || "وزارة التعليم العالي والبحث العلمي",
    universityCollege: report.university_college || "",
    department: report.department || "",
    titleAr: report.title_ar || "",
    titleEn: report.title_en || "",
    studentName: report.student_name || "",
    supervisorName: report.supervisor_name || "",
    rawMarkdown: report.report_markdown || "",
  };
  studioState.activeTab = "ai";
  studioState.mobileView = "preview";
  studioState.lastClearedMarkdown = "";
  saveLocalDraft(studioState.draft);
  syncBlocksFromMarkdown();
}

function getActivePresets() {
  const presets = liveContext.settings?.university_presets;
  if (Array.isArray(presets) && presets.length) return presets;
  return DEFAULT_UNI_PRESETS;
}

function getFixedAcademicYear() {
  return String(liveContext.settings?.fixed_academic_year || DEFAULT_ACADEMIC_YEAR).trim() || DEFAULT_ACADEMIC_YEAR;
}

// Identifies untouched starter content saved before blank drafts were introduced.
const LEGACY_AI_REPORT = `# بحث عن التسويق الفيروسي (Viral Marketing)

## المقدمة
يُعد التسويق الفيروسي أحد أبرز أساليب التسويق الرقمي المعاصر التي تعتمد على تشجيع الأفراد على مشاركة الرسائل التسويقية عبر شبكات التواصل الاجتماعي والمنصات الرقمية بصورة سريعة ومتسارعة، تماماً كطريقة انتشار الفيروسات. وقد ازدادت أهمية هذا الأسلوب مع التوسع الهائل في استخدام الهواتف الذكية والإنترنت، مما أتاح للمؤسسات الوصول إلى ملايين المستهلكين بتكلفة منخفضة مقارنة بوسائل الإعلان التقليدية.

## أولاً: مفهوم التسويق الفيروسي
يشير التسويق الفيروسي إلى استراتيجية تسويقية تهدف إلى تصميم محتوى جذاب ومؤثر يدفع المتلقين إلى إعادة نشره ومشاركته طوعاً مع دوائرهم الاجتماعية. ويعتمد نجاح هذه الاستراتيجية على قوة الكلمة المنقولة إلكترونياً (Electronic Word of Mouth) والثقة المتبادلة بين المستخدمين.

## ثانياً: خصائص وعناصر نجاح الحملة الفيروسية
لكي تحقق الحملة التسويقية الفيروسية انتشاراً واسعاً ومستداماً، لا بد من توافر مجموعة من العناصر الأساسية:
- **القيمة المضافة للمحتوى:** تقديم فائدة حقيقية أو فكرة مبتكرة تثير اهتمام الجمهور وتدفعه للمشاركة.
- **سهولة الانتشار والمشاركة:** إتاحة أدوات مشاركة مباشرة وسريعة عبر المنصات الرقمية المختلفة دون تعقيد.
- **التوقيت المناسب:** ربط الرسالة التسويقية بالأحداث والاهتمامات الراهنة للجمهور المستهدف.
- **الوضوح والبساطة:** صياغة رسالة قصيرة وواضحة يسهل تذكّرها وإعادة تداولها.

## ثالثاً: مقارنة بين التسويق الفيروسي والتسويق التقليدي
| معيار المقارنة | التسويق الفيروسي | التسويق التقليدي |
|---|---|---|
| التكلفة المالية | منخفضة نسبياً مع عائد انتشار مرتفع | مرتفعة خاصة في القنوات المرئية والمطبوعة |
| سرعة الانتشار | فورية ومتسارعة عبر الشبكات الرقمية | تدريجية ومحدودة بمدة عرض الإعلان |
| دور المستهلك | مشارك فاعل يساهم في نشر الرسالة | متلقٍ سلبي للرسالة الإعلانية |
| إمكانية القياس | دقيقة وفورية عبر مؤشرات التفاعل | محدودة وتحتاج إلى دراسات موسّعة |

## رابعاً: التحديات والمخاطر المحتملة
على الرغم من المزايا الكبيرة للتسويق الفيروسي، فإنه يواجه جملة من التحديات؛ أبرزها صعوبة السيطرة الكاملة على مسار الرسالة بعد إطلاقها، واحتمال تعرض العلامة التجارية لردود فعل سلبية إذا أُسيء فهم المحتوى، فضلاً عن سرعة تلاشي الأثر إذا لم يُدعم بجودة حقيقية في المنتج أو الخدمة المقدمة.

## الخاتمة
يمثل التسويق الفيروسي أداة استراتيجية فعالة للمؤسسات الحديثة الساعية إلى تعزيز حضورها الرقمي وتوسيع قاعدة عملائها بأقل تكلفة ممكنة. غير أن تحقيق أثر مستدام يتطلب دمج الابتكار في صناعة المحتوى مع المصداقية العالية وفهم سلوك المستهلك الرقمي.

## المصادر
1. كوتلر، فيليب وآرمسترونغ، غاري (2022). مبادئ التسويق، دار المريخ للنشر.
2. الصميدعي، محمود جاسم (2020). التسويق الإلكتروني والرقمي المعاصر، دار المسيرة، عمّان.
3. Berger, J. (2016). Contagious: Why Things Catch On. Simon & Schuster.`;

const REPORT_SAMPLE_TITLE = "قواعد البيانات";
const SAMPLE_REPORT = `# ${REPORT_SAMPLE_TITLE}

## المقدمة
تحتاج المكتبة الجامعية إلى سجل موحّد يبيّن الكتب المتوفرة وعدد نسخها وحالة كل إعارة. وعند حفظ هذه المعلومات في ملفات متفرقة، قد يتكرر سجل الكتاب أو يصعب تحديد النسخة المعارة. يوضّح هذا التقرير كيف ينظّم النموذج العلائقي هذه البيانات، ويعرض مثالاً تعليمياً مبسّطاً باستخدام PostgreSQL.

## النموذج العلائقي
تُنظَّم البيانات في جداول، لكل منها أعمدة ذات أنواع محددة وصفوف تمثل السجلات. يميّز المفتاح الأساسي كل سجل، بينما يشير المفتاح الخارجي إلى سجل في جدول مرتبط. في المكتبة يمكن أن يمتلك العنوان الواحد عدة نسخ، ولكل نسخة رقم جرد مستقل. بهذا تبقى بيانات العنوان في جدول الكتب وتُربط النسخ به دون تكرارها.

## تصميم قاعدة بيانات المكتبة
| الجدول | المفتاح الأساسي | البيانات الأساسية |
|---|---|---|
| الكتب | رقم الكتاب | العنوان والمؤلف وسنة النشر |
| النسخ | رقم النسخة | رقم الكتاب وموقع الرف |
| المستعيرون | رقم المستعير | الاسم والرقم الجامعي |
| الإعارات | رقم الإعارة | رقم النسخة ورقم المستعير وتواريخ الإعارة |

يرتبط جدول النسخ بالكتب، ويرتبط جدول الإعارات بالنسخ والمستعيرين. تمنع المفاتيح الخارجية تسجيل إعارة لنسخة غائبة عن سجل المكتبة. ويمنع قيد فريد على الرقم الجامعي تسجيل المستعير نفسه بمعرّفين مختلفين.

## تنفيذ عملية الإعارة
عند إعارة نسخة، يتحقق النظام من عدم وجود إعارة مفتوحة لها، ثم يسجّل الإعارة وموعد الإرجاع. ينبغي تنفيذ الخطوات المترابطة ضمن معاملة واحدة. ولمنع إعارة النسخة نفسها مرتين إذا جرى طلبها في اللحظة نفسها، يمكن فرض قيد فريد بفهرس جزئي على رقم النسخة في سجلات الإعارة التي لم يُسجَّل لها تاريخ إرجاع.

### مثال ببيانات تجريبية
للكتاب «مدخل إلى قواعد البيانات» نسختان برقمَي 201 و202. إذا سُجّلت إعارة مفتوحة للنسخة 201، تظهر النسخة 202 متاحة. وعند إغلاق سجل إعارة النسخة 201 بتاريخ الإرجاع، تظهر النسختان متاحتين من جديد.

## الاستعلامات والتقارير
تستطيع المكتبة ربط جدول الإعارات بجدول النسخ لمعرفة الكتب المعارة، أو استخراج الإعارات المتأخرة بمقارنة موعد الإرجاع بالتاريخ الحالي واستبعاد السجلات المغلقة. ويمكن تجهيز تقرير شهري لعدد الإعارات حسب عنوان الكتاب، مع حصر بيانات المستعيرين على الموظفين المخوّلين.

## الخلاصة
يفصل النموذج العلائقي بين بيانات الكتاب والنسخة والإعارة. ويضمن الجمع بين المفاتيح والقيود والمعاملات اتساق السجلات عند تنفيذ العمليات اليومية. يتيح هذا التصميم أيضاً بناء تقارير تشغيلية انطلاقاً من البيانات نفسها.

## المراجع
1. PostgreSQL Documentation. The SQL Language: Concepts.
2. PostgreSQL Documentation. Data Definition: Constraints.
3. PostgreSQL Documentation. Advanced Features: Transactions.
4. PostgreSQL Documentation. Indexes: Partial Indexes.`;

function createDefaultDraft() {
  return {
    ministry: "",
    universityCollege: "",
    department: "",
    titleAr: "",
    titleEn: "",
    studentName: "",
    supervisorName: "",
    logoMode: "none", // "default" | "upload" | "none"
    logoDataUrl: "",
    showOuterBorder: true,
    showHeaderBox: true,
    bodyPageBorder: true,
    includePageNumbers: true,
    fontFamily: "arial",
    fontChosenByUser: false,
    fontSizePt: 14,
    rawMarkdown: "",
  };
}

function loadLocalDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return createDefaultDraft();
    const parsed = JSON.parse(raw);
    if (parsed.rawMarkdown === LEGACY_AI_REPORT &&
        parsed.titleAr === "بحث عن التسويق الفيروسي" &&
        parsed.studentName === "محمد نصير حاتم / د" &&
        parsed.supervisorName === "مظهر احمد خلف") return createDefaultDraft();
    const merged = { ...createDefaultDraft(), ...parsed };
    if (!parsed.fontChosenByUser) merged.fontFamily = "arial";
    if (merged.logoMode === "default") merged.logoDataUrl = DEFAULT_LOGO_SRC;
    return merged;
  } catch {
    return createDefaultDraft();
  }
}

export function hasReportDraft() {
  const draft = loadLocalDraft();
  return Boolean(draft.rawMarkdown || draft.titleAr || draft.titleEn || draft.studentName ||
    draft.supervisorName || draft.universityCollege || draft.department || draft.ministry ||
    draft.logoMode === "upload");
}

export function openReportDraft({ fresh = false } = {}) {
  studioState.draft = fresh ? createDefaultDraft() : loadLocalDraft();
  studioState.activeTab = "ai";
  studioState.mobileView = "edit";
  studioState.lastClearedMarkdown = "";
  studioState.directEdit = true;
  studioState.zoomMode = "fit";
  studioState.zoom = 0.78;
  syncBlocksFromMarkdown();
}

function saveLocalDraft(draft) {
  try {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors
  }
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getFontStack(fontFamily) {
  if (fontFamily === "amiri") return "'Amiri', 'Traditional Arabic', 'IBM Plex Sans Arabic', serif";
  if (fontFamily === "ibm") return "'IBM Plex Sans Arabic', 'Segoe UI', sans-serif";
  return "Arial, 'IBM Plex Sans Arabic', sans-serif";
}

// ============================================================================
// AI REPORT CLEANER & PARSER (Gemini / ChatGPT -> Pure Monochrome Blocks)
// ============================================================================
const AI_PREAMBLE_PATTERNS = [
  /^(?:أهلاً|مرحباً|بالتأكيد|بالطبع|تفضل|حسناً|يسعدني|إليك|فيما يلي)[^\n]{0,180}(?:تقرير|بحث|ملخص|مقال|النص)[^\n]*:?\s*$/i,
  /^(?:sure|certainly|here is|below is|of course)[^\n]{0,180}:?\s*$/i,
];

const AI_OUTRO_PATTERNS = [
  /^(?:هل تريد|إذا أردت|أتمنى أن|آمل أن|أخبرني إذا|لا تتردد|يمكنني أيضاً|هل تود)[^\n]*$/i,
  /^(?:let me know|feel free|would you like|hope this helps|if you need)[^\n]*$/i,
];

function stripEmojis(text) {
  return text.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "");
}

export function cleanAiReportText(rawText) {
  let text = String(rawText ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\u00A0/g, " ");

  text = stripEmojis(text);
  text = text.replace(/^```(?:markdown|md|text)?\s*\n/i, "").replace(/\n```\s*$/i, "");

  const lines = text.split("\n");
  while (lines.length && (!lines[0].trim() || AI_PREAMBLE_PATTERNS.some((rx) => rx.test(lines[0].trim())) || /^[-*_]{3,}$/.test(lines[0].trim()))) {
    lines.shift();
  }
  while (lines.length && (!lines[lines.length - 1].trim() || AI_OUTRO_PATTERNS.some((rx) => rx.test(lines[lines.length - 1].trim())) || /^[-*_]{3,}$/.test(lines[lines.length - 1].trim()))) {
    lines.pop();
  }

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

export function extractTitleFromReport(markdown) {
  const lines = String(markdown || "").split("\n").map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return null;
  const first = lines[0].replace(/^#{1,3}\s+/, "").replace(/\*\*/g, "").trim();
  if (!first || first.length > 140) return null;
  const enMatch = first.match(/\(([A-Za-z0-9\s\-&:,/]{2,80})\)\s*$/);
  if (enMatch) {
    const titleAr = first.slice(0, enMatch.index).trim();
    const titleEn = `(${enMatch[1].trim()})`;
    return { titleAr: titleAr || first, titleEn };
  }
  return { titleAr: first, titleEn: "" };
}

function htmlToCleanMarkdown(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  doc.querySelectorAll("style, script, svg, button").forEach((el) => el.remove());

  const out = [];
  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent || "";
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const tag = node.tagName.toLowerCase();
    const inner = () => Array.from(node.childNodes).map(walk).join("");
    if (tag === "h1") { out.push(`# ${inner().trim()}`); return ""; }
    if (tag === "h2") { out.push(`## ${inner().trim()}`); return ""; }
    if (tag === "h3" || tag === "h4") { out.push(`### ${inner().trim()}`); return ""; }
    if (tag === "p") { const t = inner().trim(); if (t) out.push(t); return ""; }
    if (tag === "blockquote") { const t = inner().trim(); if (t) out.push(`> ${t}`); return ""; }
    if (tag === "ul") {
      Array.from(node.children).forEach((li) => {
        const t = Array.from(li.childNodes).map(walk).join("").trim();
        if (t) out.push(`- ${t}`);
      });
      out.push("");
      return "";
    }
    if (tag === "ol") {
      Array.from(node.children).forEach((li, idx) => {
        const t = Array.from(li.childNodes).map(walk).join("").trim();
        if (t) out.push(`${idx + 1}. ${t}`);
      });
      out.push("");
      return "";
    }
    if (tag === "table") {
      const rows = Array.from(node.querySelectorAll("tr")).map((tr) =>
        Array.from(tr.querySelectorAll("th, td")).map((cell) => cell.textContent.replace(/\s+/g, " ").trim())
      ).filter((r) => r.length);
      if (rows.length) {
        out.push(`| ${rows[0].join(" | ")} |`);
        out.push(`| ${rows[0].map(() => "---").join(" | ")} |`);
        rows.slice(1).forEach((r) => out.push(`| ${r.join(" | ")} |`));
        out.push("");
      }
      return "";
    }
    if (tag === "strong" || tag === "b") {
      const t = inner().trim();
      return t ? `**${t}**` : "";
    }
    if (tag === "br") return "\n";
    return inner();
  }

  Array.from(doc.body.childNodes).forEach((child) => {
    const res = walk(child);
    if (res && res.trim()) out.push(res.trim());
  });
  return cleanAiReportText(out.join("\n\n"));
}

function cleanInlineSyntax(str) {
  return String(str ?? "")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/__(.+?)__/g, "**$1**")
    .replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, "$1")
    .trim();
}

export function parseReportMarkdown(markdown) {
  const cleaned = cleanAiReportText(markdown);
  if (!cleaned) return [];
  const lines = cleaned.split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line || /^[-*_]{3,}$/.test(line)) {
      i++;
      continue;
    }

    if (line.startsWith("|") && line.endsWith("|")) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const rows = tableLines
        .filter((l) => !/^\|[\s:-]+(?:\|[\s:-]+)*\|?$/.test(l))
        .map((l) => l.replace(/^\||\|$/g, "").split("|").map((c) => cleanInlineSyntax(c)));
      if (rows.length) blocks.push({ type: "table", rows });
      continue;
    }

    const hMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      blocks.push({ type: `h${level}`, text: cleanInlineSyntax(hMatch[2].replace(/\*\*/g, "")) });
      i++;
      continue;
    }

    const boldHeading = line.match(/^\*\*([^*]{2,90})\*\*:?$/);
    if (boldHeading) {
      blocks.push({ type: "h2", text: cleanInlineSyntax(boldHeading[1]) });
      i++;
      continue;
    }

    if (line.startsWith(">")) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({ type: "blockquote", text: cleanInlineSyntax(qLines.join(" ")) });
      continue;
    }

    if (/^[-*•●▪]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*•●▪]\s+/.test(lines[i].trim())) {
        items.push(cleanInlineSyntax(lines[i].trim().replace(/^[-*•●▪]\s+/, "")));
        i++;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    if (/^(?:\d+|[٠-٩]+)[.)\-]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^(?:\d+|[٠-٩]+)[.)\-]\s+/.test(lines[i].trim())) {
        items.push(cleanInlineSyntax(lines[i].trim().replace(/^(?:\d+|[٠-٩]+)[.)\-]\s+/, "")));
        i++;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    const pLines = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(?:#{1,3}\s|>|\||[-*•●▪]\s|(?:\d+|[٠-٩]+)[.)\-]\s|[-*_]{3,}$|\*\*[^*]{2,90}\*\*:?$)/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    blocks.push({ type: "p", text: cleanInlineSyntax(pLines.join(" ")) });
  }

  return blocks;
}

function blocksToMarkdown(blocks) {
  return blocks.map((b) => {
    if (b.type === "h1") return `# ${b.text}`;
    if (b.type === "h2") return `## ${b.text}`;
    if (b.type === "h3") return `### ${b.text}`;
    if (b.type === "blockquote") return `> ${b.text}`;
    if (b.type === "ul") return (b.items || []).map((it) => `- ${it}`).join("\n");
    if (b.type === "ol") return (b.items || []).map((it, idx) => `${idx + 1}. ${it}`).join("\n");
    if (b.type === "table") {
      const rows = b.rows || [];
      if (!rows.length) return "";
      const head = `| ${rows[0].join(" | ")} |`;
      const sep = `| ${rows[0].map(() => "---").join(" | ")} |`;
      const rest = rows.slice(1).map((r) => `| ${r.join(" | ")} |`).join("\n");
      return rest ? `${head}\n${sep}\n${rest}` : `${head}\n${sep}`;
    }
    return b.text || "";
  }).filter(Boolean).join("\n\n");
}

function renderInlineHtml(text) {
  const safe = esc(text);
  return safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function estimateBlockUnits(block, fontSizePt) {
  const scale = (Number(fontSizePt) || 14) / 14;
  if (block.type === "h1") return 3.2 * scale;
  if (block.type === "h2") return 2.4 * scale;
  if (block.type === "h3") return 1.9 * scale;
  if (block.type === "p" || block.type === "blockquote") {
    const charsPerLine = Math.max(46, Math.round(74 / scale));
    const lines = Math.max(1, Math.ceil((block.text || "").length / charsPerLine));
    return (lines * 1.15 + 0.85) * scale;
  }
  if (block.type === "ul" || block.type === "ol") {
    const charsPerLine = Math.max(42, Math.round(68 / scale));
    const lines = (block.items || []).reduce((sum, it) => sum + Math.max(1, Math.ceil(it.length / charsPerLine)) * 1.15 + 0.35, 0);
    return (lines + 0.6) * scale;
  }
  if (block.type === "table") {
    return ((block.rows?.length || 1) * 1.9 + 1.4) * scale;
  }
  return 1.5;
}

function paginateBlocks(blocks, fontSizePt) {
  if (!blocks.length) return [];
  const MAX_UNITS = 29;
  const pages = [];
  let current = [];
  let units = 0;
  const isHeading = (block) => ["h1", "h2", "h3"].includes(block.type);

  blocks.forEach((block, idx) => {
    const cost = estimateBlockUnits(block, fontSizePt);
    const threshold = isHeading(block) ? MAX_UNITS - 3.2 : MAX_UNITS;
    if (current.length > 0 && units + cost > threshold) {
      // Carry trailing headings to the page containing their first content block.
      let splitAt = current.length;
      while (splitAt > 0 && isHeading(current[splitAt - 1].block)) splitAt--;
      if (splitAt > 0) {
        pages.push(current.slice(0, splitAt));
        current = current.slice(splitAt);
        units = current.reduce((total, item) => total + estimateBlockUnits(item.block, fontSizePt), 0);
      }
    }
    current.push({ block, idx });
    units += cost;
  });
  if (current.length) pages.push(current);
  return pages;
}

function renderCoverLogoHtml(draft, thumb = false) {
  if (draft.logoMode === "none") return "";
  const src = draft.logoMode === "upload" && draft.logoDataUrl ? draft.logoDataUrl : DEFAULT_LOGO_SRC;
  const dim = thumb ? 'width="46" height="46"' : 'width="128" height="128"';
  return `<img src="${esc(src)}" ${dim} alt="شعار الجامعة" />`;
}

function renderCoverSheetHtml(draft, editable = true) {
  const ce = editable ? 'contenteditable="true" spellcheck="false"' : "";
  return `
    <div class="a4-sheet-slot" data-sheet-slot="cover">
      <section class="a4-sheet a4-cover-sheet${editable ? " is-direct-edit" : ""}" data-sheet="cover"
        style="--report-font:${getFontStack(draft.fontFamily)};--report-size:${Number(draft.fontSizePt) || 14}pt;">
        <div class="a4-frame a4-cover-frame${draft.showOuterBorder ? "" : " no-border"}">
          <div class="a4-cover-top">
            <div class="a4-cover-ministry-box${draft.showHeaderBox ? "" : " no-box"}">
              <div ${ce} data-cover-edit="ministry">${esc(draft.ministry)}</div>
              <div ${ce} data-cover-edit="universityCollege">${esc(draft.universityCollege)}</div>
              <div ${ce} data-cover-edit="department">${esc(draft.department)}</div>
            </div>
            <div class="a4-cover-logo-slot">
              ${renderCoverLogoHtml(draft)}
            </div>
          </div>

          <div class="a4-cover-center">
            <div class="a4-cover-title-ar" ${ce} data-cover-edit="titleAr" data-placeholder="عنوان التقرير" aria-label="عنوان التقرير">${esc(draft.titleAr)}</div>
            ${draft.titleEn?.trim()
              ? `<div class="a4-cover-title-en" ${ce} data-cover-edit="titleEn">${esc(draft.titleEn)}</div>`
              : ""}
            <div class="a4-cover-prepared">
              <div class="a4-cover-role-label">${FIXED_PREPARED_LABEL}</div>
              <div class="a4-cover-person" ${ce} data-cover-edit="studentName" data-placeholder="اسم الطالب" aria-label="اسم الطالب">${esc(draft.studentName)}</div>
            </div>
          </div>

          <div class="a4-cover-bottom">
            <div class="a4-cover-supervisor">
              <div class="a4-cover-role-label">${FIXED_SUPERVISOR_LABEL}</div>
              <div class="a4-cover-person" ${ce} data-cover-edit="supervisorName" data-placeholder="اسم المشرف" aria-label="اسم المشرف">${esc(draft.supervisorName)}</div>
            </div>
            <div class="a4-cover-year"><bdi>${esc(getFixedAcademicYear())}</bdi></div>
          </div>
        </div>
      </section>
    </div>`;
}

export function renderReportSample() {
  const draft = {
    ...createDefaultDraft(),
    ministry: "وزارة التعليم العالي والبحث العلمي",
    universityCollege: "جامعة تكريت — كلية علوم الحاسوب والرياضيات",
    department: "قسم علوم الحاسوب",
    titleAr: REPORT_SAMPLE_TITLE,
    titleEn: "Databases",
    logoMode: "default",
    fontFamily: "arial",
  };
  return renderCoverSheetHtml(draft, false) +
    renderBodySheetsHtml(draft, parseReportMarkdown(SAMPLE_REPORT), false);
}

function renderBlockHtml(block, idx, editable = true) {
  const ce = editable ? 'contenteditable="true" spellcheck="false"' : "";
  if (block.type === "h1") return `<h1 ${ce} data-block-idx="${idx}">${renderInlineHtml(block.text)}</h1>`;
  if (block.type === "h2") return `<h2 ${ce} data-block-idx="${idx}">${renderInlineHtml(block.text)}</h2>`;
  if (block.type === "h3") return `<h3 ${ce} data-block-idx="${idx}">${renderInlineHtml(block.text)}</h3>`;
  if (block.type === "blockquote") return `<blockquote ${ce} data-block-idx="${idx}">${renderInlineHtml(block.text)}</blockquote>`;
  if (block.type === "ul") {
    return `<ul>${(block.items || []).map((it, liIdx) =>
      `<li ${ce} data-block-idx="${idx}" data-item-idx="${liIdx}">${renderInlineHtml(it)}</li>`
    ).join("")}</ul>`;
  }
  if (block.type === "ol") {
    return `<ol>${(block.items || []).map((it, liIdx) =>
      `<li ${ce} data-block-idx="${idx}" data-item-idx="${liIdx}">${renderInlineHtml(it)}</li>`
    ).join("")}</ol>`;
  }
  if (block.type === "table") {
    const rows = block.rows || [];
    if (!rows.length) return "";
    const head = `<thead><tr>${rows[0].map((c, cIdx) =>
      `<th ${ce} data-block-idx="${idx}" data-row-idx="0" data-col-idx="${cIdx}">${renderInlineHtml(c)}</th>`
    ).join("")}</tr></thead>`;
    const body = rows.slice(1).map((r, rIdx) =>
      `<tr>${r.map((c, cIdx) =>
        `<td ${ce} data-block-idx="${idx}" data-row-idx="${rIdx + 1}" data-col-idx="${cIdx}">${renderInlineHtml(c)}</td>`
      ).join("")}</tr>`
    ).join("");
    return `<table>${head}<tbody>${body}</tbody></table>`;
  }
  return `<p ${ce} data-block-idx="${idx}">${renderInlineHtml(block.text)}</p>`;
}

function renderBodySheetsHtml(draft, blocks, editable = true) {
  if (!blocks.length) {
    return `
      <div class="a4-sheet-slot" data-sheet-slot="empty">
        <section class="a4-sheet" style="--report-font:${getFontStack(draft.fontFamily)};--report-size:${Number(draft.fontSizePt) || 14}pt;">
          <div class="a4-frame a4-body-frame${draft.bodyPageBorder ? "" : " no-border"}">
            <div class="a4-empty-body">
              <strong>بعد ماكو نص بالتقرير</strong><br/>
              الصق نص التقرير حتى تشوفه مرتّب بالمعاينة.
            </div>
          </div>
        </section>
      </div>`;
  }
  const pages = paginateBlocks(blocks, draft.fontSizePt);
  return pages.map((items, pageIndex) => `
    <div class="a4-sheet-slot" data-sheet-slot="body-${pageIndex + 2}">
      <section class="a4-sheet${editable ? " is-direct-edit" : ""}" data-sheet="body-${pageIndex + 2}"
        style="--report-font:${getFontStack(draft.fontFamily)};--report-size:${Number(draft.fontSizePt) || 14}pt;">
        <div class="a4-frame a4-body-frame${draft.bodyPageBorder ? "" : " no-border"}">
          <div class="a4-body-content">
            ${items.map(({ block, idx }) => renderBlockHtml(block, idx, editable)).join("")}
          </div>
          ${draft.includePageNumbers ? `<footer class="a4-page-footer">- ${pageIndex + 2} -</footer>` : ""}
        </div>
      </section>
    </div>`).join("");
}

// ============================================================================
// UNIVERSAL VECTOR PDF PRINT ENGINE (iOS Safari, Android Chrome, & Desktop)
// ============================================================================
function triggerEditableVectorPdfPrint(draft, blocks, triggerBtn, onPrint, onFinish) {
  const prevMount = document.getElementById("bahthi-print-mount");
  if (prevMount) prevMount.remove();

  const mount = document.createElement("div");
  mount.id = "bahthi-print-mount";
  mount.setAttribute("aria-hidden", "true");
  mount.innerHTML =
    renderCoverSheetHtml(draft, false) +
    (blocks.length ? renderBodySheetsHtml(draft, blocks, false) : "");

  const prevTitle = document.title;
  document.title = draft.titleAr?.trim() || "تقرير جامعي";
  document.body.appendChild(mount);
  document.body.classList.add("bahthi-printing-report");

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    document.body.classList.remove("bahthi-printing-report");
    document.title = prevTitle;
    mount.remove();
    window.removeEventListener("afterprint", cleanup);
    onFinish();
  };
  window.addEventListener("afterprint", cleanup);

  const runPrint = () => {
    try {
      window.print();
      onPrint();
      feedback.success(triggerBtn, "اختار «حفظ بتنسيق PDF» من نافذة الطباعة حتى ينحفظ تقريرك جاهز.");
    } catch {
      cleanup();
      feedback.error(triggerBtn, "ما كدرنا نفتح الطباعة. جرّب تنزّل Word.");
      return;
    }
    setTimeout(cleanup, 12000);
  };

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => setTimeout(runPrint, 120));
  } else {
    setTimeout(runPrint, 300);
  }
}

function copyTextReliably(text) {
  // Synchronous fallback works reliably inside click gesture even on non-HTTPS mobile browsers
  let copied = false;
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:-9999px;opacity:0;";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    copied = document.execCommand("copy");
    ta.remove();
  } catch {
    copied = false;
  }
  if (!copied && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
    copied = true;
  }
  return copied;
}

function buildAcademicPrompt(draft) {
  const topic = `${draft.titleAr?.trim() || "موضوع التقرير"}${draft.titleEn?.trim() ? ` ${draft.titleEn.trim()}` : ""}`;
  const dept = draft.department?.trim() ? ` لقسم ${draft.department.trim()}` : "";
  const tpl = String(liveContext.settings?.prompt_template || DEFAULT_PROMPT_TEMPLATE);
  return tpl
    .replaceAll("{topic}", topic)
    .replaceAll("{department}", dept);
}

async function logStudentReportToSupabase(draft, blocks, exportFormat) {
  const sb = liveContext.supabase;
  const uid = liveContext.user?.id;
  if (!sb || !uid) return;
  const titleAr = String(draft.titleAr || "").trim();
  if (!titleAr) return;
  const bodyPages = Math.max(1, paginateBlocks(blocks, draft.fontSizePt).length);
  const totalPages = 1 + (blocks.length ? bodyPages : 0);
  const words = (draft.rawMarkdown || "").trim() ? draft.rawMarkdown.trim().split(/\s+/).length : 0;
  try {
    await sb.from("student_reports").insert({
      student_id: uid,
      ministry: String(draft.ministry || "").trim() || "وزارة التعليم العالي والبحث العلمي",
      university_college: String(draft.universityCollege || "").trim(),
      department: String(draft.department || "").trim(),
      title_ar: titleAr.slice(0, 300),
      title_en: String(draft.titleEn || "").trim().slice(0, 200),
      student_name: String(draft.studentName || "").trim().slice(0, 240),
      supervisor_name: String(draft.supervisorName || "").trim().slice(0, 200),
      academic_year: getFixedAcademicYear(),
      report_markdown: String(draft.rawMarkdown || "").slice(0, 60000),
      word_count: words,
      pages_count: totalPages,
      export_format: exportFormat,
      status: "new",
      researcher_notes: "",
    });
  } catch {
    // Non-blocking: export succeeds even if network is offline
  }
}

// ============================================================================
// STUDIO STATE & CUSTOMER-FRIENDLY RENDERER
// ============================================================================
const studioState = {
  draft: loadLocalDraft(),
  activeTab: "ai", // "ai" | "cover"
  mobileView: "edit", // "edit" | "preview"
  lastClearedMarkdown: "",
  directEdit: true,
  zoomMode: "fit",
  zoom: 0.78,
};

const numFmt = new Intl.NumberFormat("ar-IQ");

let studioBlocks = parseReportMarkdown(studioState.draft.rawMarkdown);

function syncBlocksFromMarkdown() {
  studioBlocks = parseReportMarkdown(studioState.draft.rawMarkdown);
}

function formatStatsLabel(totalPages, words) {
  return `${numFmt.format(totalPages)} صفحات · ${numFmt.format(words)} كلمة`;
}

function getSafeFileName(title, ext) {
  const clean = String(title || "تقرير-جامعي")
    .replace(/[\\/:*?"<>|]+/g, "")
    .trim()
    .slice(0, 64) || "تقرير-جامعي";
  return `${clean}.${ext}`;
}

export function renderReportStudio({ renderTopbar }) {
  syncBlocksFromMarkdown();
  const d = studioState.draft;
  const bodyPagesCount = Math.max(1, paginateBlocks(studioBlocks, d.fontSizePt).length);
  const totalPages = 1 + (studioBlocks.length ? bodyPagesCount : 0);
  const wordCount = (d.rawMarkdown || "").trim() ? d.rawMarkdown.trim().split(/\s+/).length : 0;

  return `
    ${renderTopbar({
      title: "سوّي تقريرك",
      backScreen: "landing",
      backLabel: "رجوع",
      guideKey: "report-studio",
      extraClass: "report-studio-nav",
    })}

    <!-- Mobile Sticky Switcher (Phones <= 900px) -->
    <div class="studio-mobile-switch">
      <div class="studio-mobile-switch-track" role="tablist" aria-label="التبديل بين التعديل والمعاينة">
        <button type="button" role="tab" id="rs-mtab-edit" aria-controls="rs-controls-pane"
          class="studio-mobile-switch-btn${studioState.mobileView === "edit" ? " active" : ""}"
          data-rs-mobile-view="edit" aria-selected="${studioState.mobileView === "edit"}"
          tabindex="${studioState.mobileView === "edit" ? "0" : "-1"}">
          عدّل التقرير
        </button>
        <button type="button" role="tab" id="rs-mtab-preview" aria-controls="rs-preview-pane"
          class="studio-mobile-switch-btn${studioState.mobileView === "preview" ? " active" : ""}"
          data-rs-mobile-view="preview" aria-selected="${studioState.mobileView === "preview"}"
          tabindex="${studioState.mobileView === "preview" ? "0" : "-1"}">
          شوف التقرير (<span id="rs-mobile-pages-count" class="tabular-num">${numFmt.format(totalPages)}</span>)
        </button>
      </div>
    </div>

    <div class="studio-shell" id="rs-shell" data-mobile-view="${esc(studioState.mobileView)}">
      <div class="studio-hero-strip">
        <div class="studio-hero-copy">
          <h1>سوّي تقريرك بغلاف جامعي</h1>
          <p>الصق نص التقرير، اكتب بيانات الغلاف، واحفظه PDF أو نزّله Word.</p>
        </div>
        <div class="studio-top-actions">
          <button type="button" class="btn btn-blue" data-rs-export-pdf id="rs-export-pdf">${icon("document")} حفظ <span translate="no">PDF</span></button>
          <button type="button" class="btn btn-outline" data-rs-export-docx id="rs-export-docx">${icon("download")} نزّل <span translate="no">Word</span></button>
        </div>
      </div>

      <!-- CONTROLS COLUMN -->
      <aside class="studio-controls" id="rs-controls-pane" aria-label="إعداد التقرير والغلاف">
        <div class="studio-panel">
          <div class="studio-seg-tabs two-col" role="tablist" aria-label="أقسام التقرير">
            <button type="button" role="tab" id="rs-tab-ai" aria-controls="rs-panel-ai"
              class="studio-seg-btn${studioState.activeTab === "ai" ? " active" : ""}"
              data-rs-tab="ai" aria-selected="${studioState.activeTab === "ai"}"
              tabindex="${studioState.activeTab === "ai" ? "0" : "-1"}">نص التقرير</button>
            <button type="button" role="tab" id="rs-tab-cover" aria-controls="rs-panel-cover"
              class="studio-seg-btn${studioState.activeTab === "cover" ? " active" : ""}"
              data-rs-tab="cover" aria-selected="${studioState.activeTab === "cover"}"
              tabindex="${studioState.activeTab === "cover" ? "0" : "-1"}">بيانات الغلاف</button>
          </div>

          <!-- TAB 1: REPORT TEXT FROM GEMINI OR CHATGPT -->
          <div id="rs-panel-ai" role="tabpanel" aria-labelledby="rs-tab-ai" ${studioState.activeTab === "ai" ? "" : "hidden"}>
            <div class="studio-ai-bridge">
              <button type="button" class="studio-mini-btn" id="rs-open-chatgpt">افتح <span translate="no">ChatGPT</span></button>
              <button type="button" class="studio-mini-btn" id="rs-open-gemini">افتح <span translate="no">Gemini</span></button>
            </div>

            <div class="field" style="margin-bottom:8px;">
              <label for="rs-raw-md">نص التقرير</label>
              <textarea id="rs-raw-md" name="report_markdown" autocomplete="off" class="studio-ai-textarea" placeholder="الصق نص التقرير هنا…">${esc(d.rawMarkdown)}</textarea>
            </div>

            <div class="studio-ai-toolbar">
              <button type="button" class="studio-mini-btn is-primary" id="rs-paste-clipboard">الصق التقرير</button>
              <button type="button" class="studio-mini-btn" id="rs-clean-link">رتّب النص والعنوان</button>
              <label class="studio-mini-btn" for="rs-import-file" tabindex="0" role="button">اختار ملف</label>
              <input id="rs-import-file" name="report_file" type="file" accept=".md,.txt,.html,.htm,text/plain,text/markdown,text/html" class="hidden" />
              <button type="button" class="studio-mini-btn is-danger" id="rs-clear-report">امسح النص</button>
            </div>

            <div class="studio-undo-bar" id="rs-undo-bar" role="status" aria-live="polite" ${studioState.lastClearedMarkdown ? "" : "hidden"}>
              <span>انمسح النص.</span>
              <button type="button" class="studio-undo-btn" id="rs-undo-clear">رجّعه</button>
            </div>
          </div>

          <!-- TAB 2: COVER PAGE METADATA -->
          <div id="rs-panel-cover" role="tabpanel" aria-labelledby="rs-tab-cover" ${studioState.activeTab === "cover" ? "" : "hidden"}>
            <div class="studio-check-row" style="margin-top:0;margin-bottom:12px;" role="group" aria-label="اختيار سريع للجامعة">
              ${getActivePresets().map((p, idx) =>
                `<button type="button" class="studio-chip" data-rs-uni="${idx}">${esc(p.label)}</button>`
              ).join("")}
            </div>

            <div class="studio-form-grid">
              <div class="field span-2">
                <label for="rs-ministry">الوزارة</label>
                <input id="rs-ministry" name="ministry" autocomplete="off" class="input" data-rs-field="ministry" value="${esc(d.ministry)}" placeholder="وزارة التعليم العالي والبحث العلمي…" />
              </div>
              <div class="field span-2">
                <label for="rs-unicol">الجامعة والكلية</label>
                <input id="rs-unicol" name="university_college" autocomplete="off" class="input" data-rs-field="universityCollege" value="${esc(d.universityCollege)}" placeholder="جامعة تكريت كلية ادارة واقتصاد…" />
              </div>
              <div class="field span-2">
                <label for="rs-dept">القسم</label>
                <input id="rs-dept" name="department" autocomplete="off" class="input" data-rs-field="department" value="${esc(d.department)}" placeholder="قسم ادارة اعمال…" />
              </div>

              <div class="studio-form-divider" aria-hidden="true"></div>

              <div class="field span-2">
                <label for="rs-title-ar">عنوان التقرير</label>
                <input id="rs-title-ar" name="title_ar" autocomplete="off" class="input" data-rs-field="titleAr" value="${esc(d.titleAr)}" placeholder="اكتب عنوان تقريرك هنانا…" />
              </div>
              <div class="field span-2">
                <label for="rs-title-en">العنوان بالإنجليزي (اختياري)</label>
                <input id="rs-title-en" name="title_en" autocomplete="off" spellcheck="false" class="input ltr" data-rs-field="titleEn" value="${esc(d.titleEn)}" placeholder="اكتب العنوان الإنجليزي…" />
              </div>

              <div class="studio-form-divider" aria-hidden="true"></div>

              <div class="field span-2">
                <label for="rs-student">اسمك / الشعبة</label>
                <textarea id="rs-student" name="student_name" autocomplete="off" class="textarea" style="min-height:60px;" data-rs-field="studentName" placeholder="اسمك الثلاثي / الشعبة…">${esc(d.studentName)}</textarea>
              </div>
              <div class="field span-2">
                <label for="rs-supervisor">اسم المشرف</label>
                <input id="rs-supervisor" name="supervisor_name" autocomplete="off" class="input" data-rs-field="supervisorName" value="${esc(d.supervisorName)}" placeholder="اسم الأستاذ المشرف…" />
              </div>

              <div class="studio-form-divider" aria-hidden="true"></div>

              <div class="field span-2">
                <label>شعار الجامعة</label>
                <div class="studio-logo-row">
                  <div class="studio-logo-thumb" id="rs-logo-thumb">
                    ${renderCoverLogoHtml(d, true) || `<span style="font-size:11px;color:var(--ink-3);">مخفي</span>`}
                  </div>
                  <div class="studio-logo-actions">
                    <label class="studio-mini-btn is-primary" for="rs-logo-upload" tabindex="0" role="button">${d.logoMode === "none" ? "ارفع شعار الجامعة" : "بدّل الشعار"}</label>
                    <input id="rs-logo-upload" name="university_logo" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" class="hidden" />
                    ${d.logoMode !== "default"
                      ? `<button type="button" class="studio-mini-btn" id="rs-logo-default">استخدم شعار جامعة تكريت</button>`
                      : ""}
                    ${d.logoMode !== "none" ? '<button type="button" class="studio-mini-btn" id="rs-logo-none">اخفي الشعار</button>' : ""}
                  </div>
                </div>
              </div>

              <div class="field">
                <label for="rs-font">نوع الخط</label>
                <select id="rs-font" name="font_family" class="select" data-rs-field="fontFamily">
                  <option value="arial" ${d.fontFamily === "arial" ? "selected" : ""}>Arial (الأساسي)</option>
                  <option value="amiri" ${d.fontFamily === "amiri" ? "selected" : ""}>خط جامعي كلاسيكي</option>
                  <option value="ibm" ${d.fontFamily === "ibm" ? "selected" : ""}>خط حديث واضح</option>
                </select>
              </div>
              <div class="field">
                <label for="rs-size">حجم الخط</label>
                <select id="rs-size" name="font_size_pt" class="select" data-rs-field="fontSizePt">
                  <option value="12" ${Number(d.fontSizePt) === 12 ? "selected" : ""}>صغير (12)</option>
                  <option value="14" ${Number(d.fontSizePt) === 14 ? "selected" : ""}>عادي (14)</option>
                  <option value="16" ${Number(d.fontSizePt) === 16 ? "selected" : ""}>كبير (16)</option>
                </select>
              </div>
            </div>

            <div class="studio-check-row" role="group" aria-label="خيارات التنسيق">
              <button type="button" class="studio-chip${d.showOuterBorder ? " active" : ""}" aria-pressed="${Boolean(d.showOuterBorder)}" data-rs-toggle="showOuterBorder">إطار الورقة</button>
              <button type="button" class="studio-chip${d.showHeaderBox ? " active" : ""}" aria-pressed="${Boolean(d.showHeaderBox)}" data-rs-toggle="showHeaderBox">مربع الجامعة</button>
              <button type="button" class="studio-chip${d.includePageNumbers ? " active" : ""}" aria-pressed="${Boolean(d.includePageNumbers)}" data-rs-toggle="includePageNumbers">أرقام الصفحات</button>
            </div>
          </div>

          <div class="studio-status-line" aria-live="polite">
            <span id="rs-stats-text" class="tabular-num">${formatStatsLabel(totalPages, wordCount)}</span>
          </div>
        </div>
      </aside>

      <!-- LIVE A4 PREVIEW STAGE -->
      <section class="studio-stage" id="rs-preview-pane" aria-label="معاينة التقرير">
        <div class="studio-stage-bar">
          <div class="studio-stage-meta">
            <span>اضغط على أي سطر بالورقة وعدّله مباشرة</span>
          </div>
          <div class="studio-stage-controls">
            <button type="button" class="studio-mini-btn${studioState.directEdit ? " is-primary" : ""}" id="rs-toggle-edit" aria-pressed="${Boolean(studioState.directEdit)}">
              ${studioState.directEdit ? "التعديل المباشر: شغّال" : "التعديل المباشر: مطفّي"}
            </button>
            <div class="studio-zoom-group" role="group" aria-label="التكبير والتصغير">
              <button type="button" class="studio-zoom-btn" id="rs-zoom-out" aria-label="تصغير">−</button>
              <button type="button" class="studio-zoom-btn tabular-num" id="rs-zoom-fit" title="ملاءمة الشاشة" aria-label="ملاءمة الشاشة">
                <span id="rs-zoom-label">${Math.round(studioState.zoom * 100)}%</span>
              </button>
              <button type="button" class="studio-zoom-btn" id="rs-zoom-in" aria-label="تكبير">+</button>
            </div>
          </div>
        </div>

        <div class="studio-pages-viewport" id="rs-pages-viewport">
          <div id="rs-sheets-container">
            ${renderCoverSheetHtml(d, studioState.directEdit)}
            ${renderBodySheetsHtml(d, studioBlocks, studioState.directEdit)}
          </div>
        </div>
      </section>
    </div>

    <!-- Mobile Sticky Bottom Export Bar (Phones <= 900px) -->
    <div class="studio-mobile-bar" aria-label="حفظ وتنزيل التقرير">
      <button type="button" class="btn btn-blue" data-rs-export-pdf>${icon("document")} حفظ <span translate="no">PDF</span></button>
      <button type="button" class="btn btn-outline" data-rs-export-docx>${icon("download")} نزّل <span translate="no">Word</span></button>
    </div>
  `;
}

// ============================================================================
// INTERACTIVE MOUNT & LIVE BINDINGS
// ============================================================================
let resizeListener = null;

export function unmountReportStudio() {
  if (resizeListener) {
    window.removeEventListener("resize", resizeListener);
    resizeListener = null;
  }
}

export function mountReportStudio(root, triggerFullRerender) {
  unmountReportStudio();

  const applyZoom = () => {
    const viewport = root.querySelector("#rs-pages-viewport");
    const slots = root.querySelectorAll(".a4-sheet-slot");
    const label = root.querySelector("#rs-zoom-label");
    if (!viewport || !slots.length) return;
    const isHidden = viewport.clientWidth === 0;
    const fallbackWidth = Math.max(280, window.innerWidth - 40);
    const available = Math.max(260, (isHidden ? fallbackWidth : viewport.clientWidth) - 16);
    const naturalA4W = 794;
    const fitScale = Math.min(0.86, available / naturalA4W);
    const desired = studioState.zoomMode === "fit" ? fitScale : studioState.zoom;
    const scale = Math.max(0.32, Math.min(1.15, desired));

    slots.forEach((slot) => {
      const sheet = slot.querySelector(".a4-sheet");
      if (!sheet) return;
      sheet.style.transform = `scale(${scale})`;
      const naturalH = Math.max(1123, sheet.scrollHeight || 1123);
      slot.style.width = `${Math.round(naturalA4W * scale)}px`;
      slot.style.height = `${Math.round(naturalH * scale)}px`;
    });
    if (label) label.textContent = `${Math.round(scale * 100)}%`;
  };

  const refreshPreviewOnly = () => {
    syncBlocksFromMarkdown();
    const container = root.querySelector("#rs-sheets-container");
    if (container) {
      container.innerHTML =
        renderCoverSheetHtml(studioState.draft, studioState.directEdit) +
        renderBodySheetsHtml(studioState.draft, studioBlocks, studioState.directEdit);
      bindInlineSheetEditors();
      applyZoom();
    }
    const bodyPages = Math.max(1, paginateBlocks(studioBlocks, studioState.draft.fontSizePt).length);
    const totalPages = 1 + (studioBlocks.length ? bodyPages : 0);
    const stats = root.querySelector("#rs-stats-text");
    if (stats) {
      const words = (studioState.draft.rawMarkdown || "").trim()
        ? studioState.draft.rawMarkdown.trim().split(/\s+/).length
        : 0;
      stats.textContent = formatStatsLabel(totalPages, words);
    }
    const mobileCount = root.querySelector("#rs-mobile-pages-count");
    if (mobileCount) mobileCount.textContent = numFmt.format(totalPages);
    const thumb = root.querySelector("#rs-logo-thumb");
    if (thumb) {
      thumb.innerHTML = renderCoverLogoHtml(studioState.draft, true) || `<span style="font-size:11px;color:var(--ink-3);">مخفي</span>`;
    }
    saveLocalDraft(studioState.draft);
  };

  const bindInlineSheetEditors = () => {
    if (!studioState.directEdit) return;
    root.querySelectorAll("[data-cover-edit]").forEach((el) => {
      el.oninput = () => {
        const key = el.dataset.coverEdit;
        studioState.draft[key] = el.innerText.replace(/\r/g, "").trimEnd();
        const formInput = root.querySelector(`[data-rs-field="${key}"]`);
        if (formInput && document.activeElement !== formInput) {
          formInput.value = studioState.draft[key];
        }
        saveLocalDraft(studioState.draft);
      };
    });

    root.querySelectorAll("[data-block-idx]").forEach((el) => {
      el.onblur = () => {
        const bIdx = Number(el.dataset.blockIdx);
        const block = studioBlocks[bIdx];
        if (!block) return;
        const text = el.innerText.replace(/\s+/g, " ").trim();
        if (el.dataset.itemIdx !== undefined) {
          const itemIdx = Number(el.dataset.itemIdx);
          if (block.items && block.items[itemIdx] !== undefined) block.items[itemIdx] = text;
        } else if (el.dataset.rowIdx !== undefined && el.dataset.colIdx !== undefined) {
          const rIdx = Number(el.dataset.rowIdx);
          const cIdx = Number(el.dataset.colIdx);
          if (block.rows?.[rIdx]?.[cIdx] !== undefined) block.rows[rIdx][cIdx] = text;
        } else {
          block.text = text;
        }
        studioState.draft.rawMarkdown = blocksToMarkdown(studioBlocks);
        const ta = root.querySelector("#rs-raw-md");
        if (ta) ta.value = studioState.draft.rawMarkdown;
        saveLocalDraft(studioState.draft);
      };
    });
  };

  // RTL Keyboard navigation for ARIA tablists
  root.querySelectorAll('[role="tablist"]').forEach((tablist) => {
    tablist.addEventListener("keydown", (e) => {
      const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
      const currentIdx = tabs.indexOf(document.activeElement);
      if (currentIdx === -1 || !tabs.length) return;
      let nextIdx = -1;
      if (e.key === "ArrowLeft") nextIdx = (currentIdx + 1) % tabs.length;
      else if (e.key === "ArrowRight") nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabs.length - 1;
      if (nextIdx >= 0) {
        e.preventDefault();
        tabs[nextIdx].focus();
        tabs[nextIdx].click();
      }
    });
  });

  root.querySelectorAll('label[role="button"]').forEach((lbl) => {
    lbl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        lbl.click();
      }
    });
  });

  // Mobile Sticky View Switcher
  root.querySelectorAll("[data-rs-mobile-view]").forEach((btn) => {
    btn.onclick = () => {
      studioState.mobileView = btn.dataset.rsMobileView;
      const shell = root.querySelector("#rs-shell");
      if (shell) shell.dataset.mobileView = studioState.mobileView;
      root.querySelectorAll("[data-rs-mobile-view]").forEach((b) => {
        const active = b.dataset.rsMobileView === studioState.mobileView;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
        b.tabIndex = active ? 0 : -1;
      });
      if (studioState.mobileView === "preview") {
        studioState.zoomMode = "fit";
        requestAnimationFrame(() => applyZoom());
      }
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    };
  });

  // Tab switches
  root.querySelectorAll("[data-rs-tab]").forEach((btn) => {
    btn.onclick = () => {
      studioState.activeTab = btn.dataset.rsTab;
      triggerFullRerender();
    };
  });

  // Cover input bindings
  root.querySelectorAll("[data-rs-field]").forEach((input) => {
    const evt = input.tagName === "SELECT" ? "change" : "input";
    input.addEventListener(evt, () => {
      const key = input.dataset.rsField;
      studioState.draft[key] = key === "fontSizePt" ? Number(input.value) : input.value;
      if (key === "fontFamily") studioState.draft.fontChosenByUser = true;
      refreshPreviewOnly();
    });
  });

  // Toggle chips
  root.querySelectorAll("[data-rs-toggle]").forEach((btn) => {
    btn.onclick = () => {
      const key = btn.dataset.rsToggle;
      studioState.draft[key] = !studioState.draft[key];
      const active = Boolean(studioState.draft[key]);
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
      if (key === "showOuterBorder") studioState.draft.bodyPageBorder = active;
      refreshPreviewOnly();
    };
  });

  // University presets
  root.querySelectorAll("[data-rs-uni]").forEach((btn) => {
    btn.onclick = () => {
      const preset = getActivePresets()[Number(btn.dataset.rsUni)];
      if (!preset) return;
      studioState.draft.universityCollege = preset.uniCol;
      studioState.draft.department = preset.dept;
      const uEl = root.querySelector("#rs-unicol");
      const dEl = root.querySelector("#rs-dept");
      if (uEl) uEl.value = preset.uniCol;
      if (dEl) dEl.value = preset.dept;
      refreshPreviewOnly();
    };
  });

  // Logo upload / restore default / hide-show
  const logoUpload = root.querySelector("#rs-logo-upload");
  if (logoUpload) {
    logoUpload.onchange = () => {
      const file = logoUpload.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        studioState.draft.logoMode = "upload";
        studioState.draft.logoDataUrl = String(reader.result || "");
        saveLocalDraft(studioState.draft);
        triggerFullRerender();
        feedback.success(root.querySelector("#rs-logo-thumb"), "تبدّل شعار الجامعة بنجاح.");
      };
      reader.readAsDataURL(file);
    };
  }
  const logoDefault = root.querySelector("#rs-logo-default");
  if (logoDefault) {
    logoDefault.onclick = () => {
      studioState.draft.logoMode = "default";
      studioState.draft.logoDataUrl = DEFAULT_LOGO_SRC;
      saveLocalDraft(studioState.draft);
      triggerFullRerender();
    };
  }
  const logoNone = root.querySelector("#rs-logo-none");
  if (logoNone) {
    logoNone.onclick = () => {
      if (studioState.draft.logoMode === "none") {
        studioState.draft.logoMode = studioState.draft.logoDataUrl && studioState.draft.logoDataUrl !== DEFAULT_LOGO_SRC ? "upload" : "default";
        if (studioState.draft.logoMode === "default") studioState.draft.logoDataUrl = DEFAULT_LOGO_SRC;
      } else {
        studioState.draft.logoMode = "none";
      }
      saveLocalDraft(studioState.draft);
      triggerFullRerender();
    };
  }

  // Report textarea & Undo clear
  const rawMd = root.querySelector("#rs-raw-md");
  const undoBar = root.querySelector("#rs-undo-bar");
  const syncUndoBar = () => {
    if (undoBar) undoBar.hidden = !studioState.lastClearedMarkdown;
  };
  if (rawMd) {
    rawMd.addEventListener("input", () => {
      studioState.draft.rawMarkdown = rawMd.value;
      if (rawMd.value.trim()) {
        studioState.lastClearedMarkdown = "";
        syncUndoBar();
      }
      refreshPreviewOnly();
    });
    rawMd.addEventListener("paste", (e) => {
      const html = e.clipboardData?.getData("text/html") || "";
      const hasRichBlocks = /<(h1|h2|h3|ul|ol|table)\b/i.test(html);
      setTimeout(() => {
        if (hasRichBlocks && !studioState.draft.rawMarkdown.trim()) {
          const converted = htmlToCleanMarkdown(html);
          if (converted) rawMd.value = converted;
        }
        studioState.draft.rawMarkdown = rawMd.value;
        studioState.lastClearedMarkdown = "";
        syncUndoBar();
        refreshPreviewOnly();
      }, 0);
    });
  }

  // Paste from Clipboard
  const pasteBtn = root.querySelector("#rs-paste-clipboard");
  if (pasteBtn) {
    pasteBtn.onclick = async () => {
      try {
        const text = await navigator.clipboard.readText();
        if (!text.trim()) {
          return feedback.warning(pasteBtn, "ماكو شي منسوخ بالحافظة. انسخ التقرير أول شي.");
        }
        const cleaned = cleanAiReportText(text);
        studioState.draft.rawMarkdown = cleaned;
        const extracted = extractTitleFromReport(cleaned);
        if (extracted?.titleAr) {
          studioState.draft.titleAr = extracted.titleAr;
          if (extracted.titleEn) studioState.draft.titleEn = extracted.titleEn;
        }
        if (rawMd) rawMd.value = cleaned;
        refreshPreviewOnly();
        feedback.success(pasteBtn, "لصقنا التقرير ورتّبناه إلك.");
      } catch {
        feedback.warning(pasteBtn, "اضغط داخل المربع والصق التقرير مباشرة.");
        rawMd?.focus();
      }
    };
  }

  // Clean & Auto-link Title
  const cleanBtn = root.querySelector("#rs-clean-link");
  if (cleanBtn) {
    cleanBtn.onclick = () => {
      const cleaned = cleanAiReportText(studioState.draft.rawMarkdown);
      studioState.draft.rawMarkdown = cleaned;
      const extracted = extractTitleFromReport(cleaned);
      if (extracted?.titleAr) {
        studioState.draft.titleAr = extracted.titleAr;
        if (extracted.titleEn) studioState.draft.titleEn = extracted.titleEn;
      }
      if (rawMd) rawMd.value = cleaned;
      refreshPreviewOnly();
      feedback.success(cleanBtn, "رتّبنا النص وحدّثنا العنوان بالغلاف.");
    };
  }

  // Import file (.md / .txt / .html)
  const importFile = root.querySelector("#rs-import-file");
  if (importFile) {
    importFile.onchange = async () => {
      const f = importFile.files?.[0];
      if (!f) return;
      const text = await f.text();
      const cleaned = /\.html?$/i.test(f.name) ? htmlToCleanMarkdown(text) : cleanAiReportText(text);
      studioState.draft.rawMarkdown = cleaned;
      const extracted = extractTitleFromReport(cleaned);
      if (extracted?.titleAr) {
        studioState.draft.titleAr = extracted.titleAr;
        if (extracted.titleEn) studioState.draft.titleEn = extracted.titleEn;
      }
      if (rawMd) rawMd.value = cleaned;
      refreshPreviewOnly();
      feedback.success(cleanBtn, "جبنا التقرير من الملف ورتّبناه إلك.");
    };
  }

  // Clear report with instant Undo
  const clearBtn = root.querySelector("#rs-clear-report");
  if (clearBtn) {
    clearBtn.onclick = () => {
      if (!studioState.draft.rawMarkdown.trim()) return;
      studioState.lastClearedMarkdown = studioState.draft.rawMarkdown;
      studioState.draft.rawMarkdown = "";
      if (rawMd) rawMd.value = "";
      syncUndoBar();
      refreshPreviewOnly();
    };
  }
  const undoClearBtn = root.querySelector("#rs-undo-clear");
  if (undoClearBtn) {
    undoClearBtn.onclick = () => {
      if (!studioState.lastClearedMarkdown) return;
      studioState.draft.rawMarkdown = studioState.lastClearedMarkdown;
      studioState.lastClearedMarkdown = "";
      if (rawMd) rawMd.value = studioState.draft.rawMarkdown;
      syncUndoBar();
      refreshPreviewOnly();
    };
  }

  // Direct ChatGPT & Gemini launchers
  const openChatGpt = root.querySelector("#rs-open-chatgpt");
  if (openChatGpt) {
    openChatGpt.onclick = () => {
      const prompt = buildAcademicPrompt(studioState.draft);
      window.open(`https://chatgpt.com/?q=${encodeURIComponent(prompt)}`, "_blank", "noopener");
      feedback.success(openChatGpt, "فتحنا لك ChatGPT بطلب التقرير جاهز. بس يكمّل انسخه والصقه هنانا.");
    };
  }
  const openGemini = root.querySelector("#rs-open-gemini");
  if (openGemini) {
    openGemini.onclick = () => {
      const prompt = buildAcademicPrompt(studioState.draft);
      const ok = copyTextReliably(prompt);
      window.open("https://gemini.google.com/app", "_blank", "noopener");
      feedback.success(
        openGemini,
        ok
          ? "نسخنا لك البرومبت تلقائياً وفتحنا Gemini — بس اضغط لصق (Paste) داخل مربع الكتابة!"
          : "فتحنا Gemini — انسخ عنوان التقرير والصقه هناك ثم ارجع الصق التقرير هنانا."
      );
    };
  }

  // Stage Controls: Direct Edit toggle & Zoom
  const toggleEditBtn = root.querySelector("#rs-toggle-edit");
  if (toggleEditBtn) {
    toggleEditBtn.onclick = () => {
      studioState.directEdit = !studioState.directEdit;
      toggleEditBtn.classList.toggle("is-primary", studioState.directEdit);
      toggleEditBtn.setAttribute("aria-pressed", String(studioState.directEdit));
      toggleEditBtn.textContent = studioState.directEdit ? "التعديل المباشر: شغّال" : "التعديل المباشر: مطفّي";
      refreshPreviewOnly();
    };
  }
  const zoomIn = root.querySelector("#rs-zoom-in");
  if (zoomIn) {
    zoomIn.onclick = () => {
      const currentScale = parseFloat(root.querySelector("#rs-zoom-label")?.textContent) / 100 || 0.5;
      studioState.zoomMode = "manual";
      studioState.zoom = Math.min(1.1, Math.round((currentScale + 0.12) * 100) / 100);
      applyZoom();
    };
  }
  const zoomOut = root.querySelector("#rs-zoom-out");
  if (zoomOut) {
    zoomOut.onclick = () => {
      const currentScale = parseFloat(root.querySelector("#rs-zoom-label")?.textContent) / 100 || 0.5;
      studioState.zoomMode = "manual";
      studioState.zoom = Math.max(0.32, Math.round((currentScale - 0.12) * 100) / 100);
      applyZoom();
    };
  }
  const zoomFit = root.querySelector("#rs-zoom-fit");
  if (zoomFit) {
    zoomFit.onclick = () => {
      studioState.zoomMode = "fit";
      applyZoom();
    };
  }

  const exportButtons = root.querySelectorAll("[data-rs-export-pdf], [data-rs-export-docx]");
  const setExportBusy = (activeButton, label) => {
    const original = activeButton.innerHTML;
    exportButtons.forEach((button) => { button.disabled = true; });
    activeButton.textContent = label;
    activeButton.setAttribute("aria-busy", "true");
    return () => {
      exportButtons.forEach((button) => { button.disabled = false; });
      activeButton.innerHTML = original;
      activeButton.removeAttribute("aria-busy");
    };
  };

  // Export Editable Vector PDF
  root.querySelectorAll("[data-rs-export-pdf]").forEach((pdfBtn) => {
    pdfBtn.onclick = () => {
      const finish = setExportBusy(pdfBtn, "دا نجهّز المعاينة للطباعة…");
      try {
        syncBlocksFromMarkdown();
        const draft = { ...studioState.draft };
        const blocks = studioBlocks;
        triggerEditableVectorPdfPrint(draft, blocks, pdfBtn,
          () => logStudentReportToSupabase(draft, blocks, "pdf"), finish);
      } catch {
        finish();
        feedback.error(pdfBtn, "ما كدرنا نجهّز المعاينة للطباعة. جرّب مرة ثانية.");
      }
    };
  });

  // Export Editable Word (.docx)
  root.querySelectorAll("[data-rs-export-docx]").forEach((docxBtn) => {
    docxBtn.onclick = async () => {
      const finish = setExportBusy(docxBtn, "دا نجهّز Word…");
      try {
        syncBlocksFromMarkdown();
        const draft = { ...studioState.draft, academicYear: getFixedAcademicYear() };
        const blocks = studioBlocks;
        const blob = await generateReportDocxBlob(draft, blocks);
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = getSafeFileName(draft.titleAr, "docx");
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 60_000);
        logStudentReportToSupabase(draft, blocks, "docx");
        feedback.success(docxBtn, "نزل ملف Word وجاهز تكدر تعدّل عليه.");
      } catch {
        feedback.error(docxBtn, "ما كدرنا نجهّز ملف Word. جرّب مرة ثانية.");
      } finally {
        finish();
      }
    };
  });

  bindInlineSheetEditors();
  applyZoom();
  resizeListener = () => applyZoom();
  window.addEventListener("resize", resizeListener);
}
