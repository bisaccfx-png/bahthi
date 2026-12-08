// ============================================================================
// BAHTHI APPLE INLINE MORPH CONFIRMATION & TACTILE PRESS
// - Selectable chips (.choice-chip, .pkg-tile, .toggle-pill, .studio-chip):
//   Shows crisp inline confirmation text + drawn checkmark RIGHT INSIDE the
//   clicked button itself (zero layout shift, persists across screen renders).
// - Action buttons (.btn, .pill-btn, .studio-mini-btn, etc.):
//   Tactile Spring Press + Subtle Directional Ripple.
// ============================================================================

const CHIP_SELECTOR = ".choice-chip, .pkg-tile, .toggle-pill, .studio-chip";

const ACTION_SELECTOR = [
  "button",
  "label.studio-mini-btn",
  "a.pill-btn",
  "a.btn",
  "[data-tactile]",
].join(", ");

const LIGHT_RIPPLE_MATCH = [
  ".btn-blue",
  ".btn-emerald",
  ".btn-indigo",
  ".is-primary",
  ".pill-btn-blue",
  ".pill-btn-ghost-dark",
  ".landing-hero-exp-link",
  ".landing-secondary",
  ".theme-toggle-btn.on-dark",
].join(", ");

const AUTO_CHIP_ATTRS = [
  "data-disc",
  "data-rtype",
  "data-pages",
  "data-qassist",
  "data-tog",
  "data-rs-uni",
  "data-rs-toggle",
];

const CHECK_SVG = `<svg class="tp-inline-ico tp-inline-check" viewBox="0 0 16 16" fill="none" aria-hidden="true">
  <path d="M3.2 8.4 6.4 11.4 12.8 4.6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const SPIN_SVG = `<svg class="tp-inline-ico tp-inline-spin" viewBox="0 0 16 16" fill="none" aria-hidden="true">
  <circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="2" opacity="0.25"/>
  <path d="M13.5 8A5.5 5.5 0 0 0 8 2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
</svg>`;

const ERR_SVG = `<svg class="tp-inline-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
  <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.8"/>
  <path d="M8 4.8v3.6M8 11.2h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const activeTimers = new WeakMap();
let initialized = false;
let activePressed = null;
let pendingInline = null;

function esc(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Displays confirmation/status text smoothly RIGHT INSIDE the clicked button
 * without shifting its width or height, then glides back to the button's label.
 */
export function flashInlineChipStatus(el, {
  label = "تم الاختيار",
  tone = "blue", // "success" | "blue" | "pending" | "error"
  duration = 1250,
} = {}) {
  if (!el) return;
  const prevTimer = activeTimers.get(el);
  if (prevTimer) clearTimeout(prevTimer);

  el.querySelectorAll(".tp-inline-overlay").forEach((n) => n.remove());

  const ico = tone === "pending"
    ? SPIN_SVG
    : tone === "error"
      ? ERR_SVG
      : CHECK_SVG;

  const overlay = document.createElement("span");
  overlay.className = `tp-inline-overlay tone-${tone}`;
  overlay.setAttribute("aria-live", "polite");
  overlay.innerHTML = `${ico}<span>${esc(label)}</span>`;
  el.appendChild(overlay);

  if (tone === "error" && !reducedMotion.matches) {
    el.classList.remove("tp-chip-error-shake");
    void el.offsetWidth;
    el.classList.add("tp-chip-error-shake");
    setTimeout(() => el.classList.remove("tp-chip-error-shake"), 360);
  }

  if (duration > 0) {
    const timer = setTimeout(() => {
      if (!overlay.isConnected) return;
      if (reducedMotion.matches) {
        overlay.remove();
        return;
      }
      overlay.classList.add("is-leaving");
      overlay.addEventListener("animationend", () => overlay.remove(), { once: true });
      setTimeout(() => overlay.remove(), 240);
    }, duration);
    activeTimers.set(el, timer);
  }
}

function getAutoChipInfo(el) {
  for (const attr of AUTO_CHIP_ATTRS) {
    const val = el.getAttribute(attr);
    if (val !== null) {
      const label = attr === "data-rs-uni"
        ? "تم التحديد"
        : attr === "data-tog" || attr === "data-rs-toggle"
          ? "تم التحديث"
          : "تم الاختيار";
      return {
        selector: `[${attr}="${CSS.escape(val)}"]`,
        label,
        tone: "blue",
        duration: 1050,
      };
    }
  }
  return null;
}

function isDarkOrFilledSurface(el) {
  if (el.matches(LIGHT_RIPPLE_MATCH)) return true;
  const bg = getComputedStyle(el).backgroundColor || "";
  const match = bg.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?/);
  if (!match) return false;
  const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
  if (alpha < 0.35) return false;
  const luminance = (0.299 * Number(match[1]) + 0.587 * Number(match[2]) + 0.114 * Number(match[3])) / 255;
  return luminance < 0.58;
}

function spawnRipple(el, clientX, clientY) {
  if (!el || reducedMotion.matches) return;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  el.classList.add("tp-ready");
  const x = typeof clientX === "number" && Number.isFinite(clientX)
    ? clientX - rect.left
    : rect.width / 2;
  const y = typeof clientY === "number" && Number.isFinite(clientY)
    ? clientY - rect.top
    : rect.height / 2;

  const maxDistX = Math.max(x, rect.width - x);
  const maxDistY = Math.max(y, rect.height - y);
  const diameter = Math.ceil(Math.hypot(maxDistX, maxDistY) * 2.15);

  const clip = document.createElement("span");
  clip.className = "tp-ripple-clip";
  clip.setAttribute("aria-hidden", "true");

  const wave = document.createElement("span");
  wave.className = `tp-ripple-wave ${isDarkOrFilledSurface(el) ? "is-light" : "is-tint"}`;
  wave.style.left = `${x}px`;
  wave.style.top = `${y}px`;
  wave.style.width = `${diameter}px`;
  wave.style.height = `${diameter}px`;

  clip.appendChild(wave);
  el.appendChild(clip);
  wave.addEventListener("animationend", () => clip.remove(), { once: true });
  setTimeout(() => clip.remove(), 520);
}

function releasePressed() {
  if (!activePressed) return;
  activePressed.classList.remove("tp-pressed", "tp-chip-pressed");
  activePressed = null;
}

function replayPendingInline() {
  if (!pendingInline || Date.now() > pendingInline.expiry) {
    pendingInline = null;
    return;
  }
  const target = document.querySelector(pendingInline.selector);
  if (target) {
    const info = pendingInline;
    pendingInline = null;
    requestAnimationFrame(() => flashInlineChipStatus(target, info));
  }
}

export function initTactilePress() {
  if (initialized) return;
  initialized = true;

  const screenRoot = document.getElementById("screen-root");
  if (screenRoot) {
    const observer = new MutationObserver(() => replayPendingInline());
    observer.observe(screenRoot, { childList: true });
  }

  document.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;

    const chip = e.target?.closest?.(CHIP_SELECTOR);
    if (chip && !chip.disabled && chip.getAttribute("aria-disabled") !== "true") {
      chip.classList.add("tp-chip-pressed");
      activePressed = chip;
      if (e.pointerType === "touch" && typeof navigator.vibrate === "function") {
        try { navigator.vibrate(6); } catch { /* ignore */ }
      }
      return;
    }

    const el = e.target?.closest?.(ACTION_SELECTOR);
    if (!el || el.disabled || el.getAttribute("aria-disabled") === "true") return;

    el.classList.add("tp-ready", "tp-pressed");
    activePressed = el;
    spawnRipple(el, e.clientX, e.clientY);

    if (e.pointerType === "touch" && typeof navigator.vibrate === "function") {
      try { navigator.vibrate(8); } catch { /* ignore */ }
    }
  }, { passive: true });

  document.addEventListener("click", (e) => {
    const chip = e.target?.closest?.(CHIP_SELECTOR);
    if (!chip || chip.disabled) return;
    // Skip auto-confirm for async chips that drive their own pending/success/error inline text
    if (chip.hasAttribute("data-pmethod") || chip.hasAttribute("data-tier")) return;
    const info = getAutoChipInfo(chip);
    if (!info) return;
    pendingInline = { ...info, expiry: Date.now() + 900 };
    requestAnimationFrame(() => {
      if (document.contains(chip)) {
        pendingInline = null;
        flashInlineChipStatus(chip, info);
      }
    });
  }, { passive: true });

  document.addEventListener("pointerup", releasePressed, { passive: true });
  document.addEventListener("pointercancel", releasePressed, { passive: true });
  window.addEventListener("blur", releasePressed, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const chip = document.activeElement?.closest?.(CHIP_SELECTOR);
    if (chip && !chip.disabled) {
      chip.classList.add("tp-chip-pressed");
      activePressed = chip;
      return;
    }
    const el = document.activeElement?.closest?.(ACTION_SELECTOR);
    if (!el || el.disabled) return;
    el.classList.add("tp-ready", "tp-pressed");
    activePressed = el;
    spawnRipple(el, null, null);
  });

  document.addEventListener("keyup", releasePressed, { passive: true });
}
