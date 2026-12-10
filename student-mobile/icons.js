import staticIcons from "./heroicons-static.generated.js";

const fallbackIcons = {
  circle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/></svg>',
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.47 14.38c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.08-.8.38-.27.3-1.05 1.02-1.05 2.49s1.08 2.9 1.22 3.09c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35M12 21.8h0a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.72.98.99-3.62-.23-.37A9.79 9.79 0 0 1 12 2.2a9.8 9.8 0 0 1 0 19.6M20.34 3.66A11.72 11.72 0 0 0 12 0 12 12 0 0 0 1.62 18L0 24l6.15-1.61A12 12 0 0 0 24 12c0-3.2-1.3-6.16-3.66-8.34"/></svg>`,
};

export function icon(name, className = "ui-icon") {
  const artwork = staticIcons[name] ?? fallbackIcons[name];
  return artwork
    ? `<span class="${className} heroicon" data-heroicon="${name}" aria-hidden="true">${artwork}</span>`
    : "";
}

export function mountStaticIcons() {
  document.querySelectorAll("[data-icon]").forEach((element) => {
    element.innerHTML = icon(element.dataset.icon);
  });
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const mouseHover = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
const triggerSelector = "button, a[href], summary, [role=button], label";
let motionModule;
const fallbackAnimations = new WeakMap();

export function animateStudentIcons(control) {
  if (reducedMotion.matches || !control?.isConnected || control.matches(":disabled, [aria-disabled=true]")) return;
  const nodes = control.matches(".heroicon") ? [control] : control.querySelectorAll(".heroicon");
  for (const node of nodes) {
    if (Object.hasOwn(fallbackIcons, node.dataset.heroicon)) {
      if (fallbackAnimations.has(node)) continue;
      const animation = node.animate(
        [{scale: "1"}, {scale: "1.13"}, {scale: "1"}],
        {duration: 340, easing: "ease-out"}
      );
      fallbackAnimations.set(node, animation);
      animation.finished.catch(() => {}).finally(() => fallbackAnimations.delete(node));
      continue;
    }
    motionModule ??= import("./heroicons-motion.generated.js").catch(() => {
      motionModule = undefined;
      return null;
    });
    motionModule.then(runtime => {
      if (!reducedMotion.matches) runtime?.play(node);
    });
  }
}

function controlFor(target) {
  return target instanceof Element && (target.closest(triggerSelector) ?? target.closest(".heroicon"));
}

document.addEventListener("pointerover", event => {
  if (event.pointerType !== "mouse" || !mouseHover.matches) return;
  const control = controlFor(event.target);
  if (control && !(event.relatedTarget instanceof Node && control.contains(event.relatedTarget))) {
    animateStudentIcons(control);
  }
});
document.addEventListener("focusin", event => {
  const control = controlFor(event.target);
  // A touch focus event can precede the click; only preview motion for keyboard focus.
  if (control?.matches(":focus-visible")) requestAnimationFrame(() => animateStudentIcons(control));
});
document.addEventListener("click", event => {
  const control = controlFor(event.target);
  if (!control) return;
  const id = control.id;
  const isThemeToggle = control.hasAttribute("data-toggle-theme");
  // Let the actual control navigate or update first, then animate its surviving glyph.
  requestAnimationFrame(() => {
    const target = control.isConnected ? control
      : id ? document.getElementById(id)
      : isThemeToggle ? document.querySelector("[data-toggle-theme]") : null;
    animateStudentIcons(target);
  });
}, true);
reducedMotion.addEventListener("change", event => {
  if (!event.matches) return;
  document.querySelectorAll(".heroicon").forEach(node => fallbackAnimations.get(node)?.cancel());
  motionModule?.then(runtime => {
    document.querySelectorAll("[data-heroicon-playing]").forEach(node => runtime?.stop(node));
  });
});
