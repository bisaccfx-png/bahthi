// ============================================================================
// APPLE TACTILE SPRING + DIRECTIONAL RIPPLE INTERACTION
// Works automatically across all buttons, icon buttons, tabs, chips, and pills
// on both mobile touch screens and desktop mouse/keyboard.
// ============================================================================

const TACTILE_SELECTOR = [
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

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let initialized = false;
let activePressed = null;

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
  setTimeout(() => clip.remove(), 600);
}

function releasePressed() {
  if (!activePressed) return;
  activePressed.classList.remove("tp-pressed");
  activePressed = null;
}

export function initTactilePress() {
  if (initialized) return;
  initialized = true;

  document.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const el = e.target?.closest?.(TACTILE_SELECTOR);
    if (!el || el.disabled || el.getAttribute("aria-disabled") === "true") return;

    el.classList.add("tp-ready", "tp-pressed");
    activePressed = el;
    spawnRipple(el, e.clientX, e.clientY);

    if (e.pointerType === "touch" && typeof navigator.vibrate === "function") {
      try { navigator.vibrate(8); } catch { /* ignore */ }
    }
  }, { passive: true });

  document.addEventListener("pointerup", releasePressed, { passive: true });
  document.addEventListener("pointercancel", releasePressed, { passive: true });
  window.addEventListener("blur", releasePressed, { passive: true });

  // Keyboard activation ripple (Enter / Space)
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const el = document.activeElement?.closest?.(TACTILE_SELECTOR);
    if (!el || el.disabled) return;
    el.classList.add("tp-ready", "tp-pressed");
    activePressed = el;
    spawnRipple(el, null, null);
  });

  document.addEventListener("keyup", releasePressed, { passive: true });
}
