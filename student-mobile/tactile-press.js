// ============================================================================
// BAHTHI APPLE TACTILE INTERACTIONS
// - Selectable chips (.choice-chip, .pkg-tile, .toggle-pill, .studio-chip):
//   Apple Selection Pop + Crisp Expanding Hairline Ring (survives screen render)
// - Action buttons (.btn, .pill-btn, .studio-mini-btn, etc.):
//   Tactile Spring Press + Subtle Directional Ripple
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

const CHIP_KEY_ATTRS = [
  "data-pmethod",
  "data-tier",
  "data-disc",
  "data-rtype",
  "data-pages",
  "data-qassist",
  "data-tog",
  "data-rs-uni",
  "data-rs-toggle",
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let initialized = false;
let activePressed = null;
let pendingChipSelector = null;
let pendingChipExpiry = 0;

function getChipIdentitySelector(el) {
  for (const attr of CHIP_KEY_ATTRS) {
    const val = el.getAttribute(attr);
    if (val !== null) return `[${attr}="${CSS.escape(val)}"]`;
  }
  return null;
}

function playChipSelectionEffect(el) {
  if (!el || reducedMotion.matches) return;
  el.classList.remove("tp-chip-selected");
  void el.offsetWidth;
  el.classList.add("tp-chip-selected");

  const ring = document.createElement("span");
  ring.className = "tp-chip-ring";
  ring.setAttribute("aria-hidden", "true");
  el.appendChild(ring);

  const cleanup = () => {
    ring.remove();
    el.classList.remove("tp-chip-selected");
  };
  ring.addEventListener("animationend", cleanup, { once: true });
  setTimeout(cleanup, 480);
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
  setTimeout(() => clip.remove(), 560);
}

function releasePressed() {
  if (!activePressed) return;
  activePressed.classList.remove("tp-pressed", "tp-chip-pressed");
  activePressed = null;
}

function replayPendingChipAfterRender() {
  if (!pendingChipSelector || Date.now() > pendingChipExpiry) {
    pendingChipSelector = null;
    return;
  }
  const target = document.querySelector(pendingChipSelector);
  if (target) {
    pendingChipSelector = null;
    requestAnimationFrame(() => playChipSelectionEffect(target));
  }
}

export function initTactilePress() {
  if (initialized) return;
  initialized = true;

  // Observe screen-root rerenders so chip selection pop + hairline ring
  // plays cleanly right after state-driven re-renders (e.g. زين كاش / كي كارد)
  const screenRoot = document.getElementById("screen-root");
  if (screenRoot) {
    const observer = new MutationObserver(() => replayPendingChipAfterRender());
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
    const selector = getChipIdentitySelector(chip);
    if (selector) {
      pendingChipSelector = selector;
      pendingChipExpiry = Date.now() + 900;
    }
    // For chips that don't replace the DOM (e.g. studio-chip), play immediately
    requestAnimationFrame(() => {
      if (document.contains(chip)) {
        pendingChipSelector = null;
        playChipSelectionEffect(chip);
      }
    });
  }, { passive: true });

  document.addEventListener("pointerup", releasePressed, { passive: true });
  document.addEventListener("pointercancel", releasePressed, { passive: true });
  window.addEventListener("blur", releasePressed, { passive: true });

  // Keyboard activation (Enter / Space)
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
