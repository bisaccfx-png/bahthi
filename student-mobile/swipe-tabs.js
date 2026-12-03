// Adapted from Swipe Tabs by @dorianbaffier (Kokonut UI, MIT).
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
let mounted;

export function renderSwipeTabs(key, label, attribute, options, selected) {
  return `<div class="segmented swipe-tabs" role="tablist" aria-label="${label}" data-swipe-tabs="${key}">
    <span class="swipe-indicator" aria-hidden="true"></span>
    ${options.map(([id, title]) => `<button type="button" class="seg-btn${id === selected ? " active" : ""}"
      role="tab" id="${key}-tab-${id}" aria-selected="${id === selected}" aria-controls="${key}-panel"
      tabindex="${id === selected ? 0 : -1}" ${attribute}="${id}">${title}</button>`).join("")}
  </div>`;
}

const clamp = (value, max) => Math.min(max, Math.max(0, value));

export function mountSwipeTabs(root) {
  const previous = mounted?.snapshot();
  mounted?.dispose();
  mounted = null;
  const list = root.querySelector("[data-swipe-tabs]");
  if (!list) return;

  const key = list.dataset.swipeTabs;
  const panel = root.querySelector(`#${key}-panel`);
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const indicator = list.querySelector(".swipe-indicator");
  const index = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
  const last = tabs.length - 1;
  const direction = getComputedStyle(list).direction === "rtl" ? 1 : -1;
  const abort = new AbortController();
  const { signal } = abort;
  const progress = { value: previous?.key === key ? previous.value : index };
  const gsap = window.gsap;
  const region = list.parentElement;
  let gesture, tween, panelTween;
  let suppressClick = false;
  let restoreFocus = false;

  function draw() {
    const value = clamp(progress.value, last);
    const start = Math.floor(value);
    const a = tabs[start], b = tabs[Math.min(start + 1, last)];
    const portion = value - start;
    const left = a.offsetLeft + (b.offsetLeft - a.offsetLeft) * portion;
    const width = a.offsetWidth + (b.offsetWidth - a.offsetWidth) * portion;
    const compression = Math.min(0.35, Math.abs(progress.value - value)) * width * 0.4;
    const keepRight = (progress.value < 0 && direction === 1) ||
      (progress.value > last && direction === -1);
    indicator.style.width = `${width - compression}px`;
    indicator.style.height = `${a.offsetHeight}px`;
    indicator.style.transform = `translate3d(${left + (keepRight ? compression : 0)}px,${a.offsetTop}px,0)`;
  }

  function settle() {
    tween?.kill();
    panelTween?.kill();
    if (!gsap || motion.matches) {
      progress.value = index;
      draw();
      panel.style.removeProperty("transform");
      panel.style.removeProperty("opacity");
      return;
    }
    tween = gsap.to(progress, { value: index, duration: 0.24, ease: "power3.out", onUpdate: draw });
    if (panel.style.transform) {
      panelTween = gsap.to(panel, { x: 0, duration: 0.21, ease: "power3.out", clearProps: "transform" });
    }
  }

  function activate(destination, focus = false) {
    if (destination === index) { settle(); return; }
    restoreFocus = focus;
    tabs[destination].click();
  }

  list.addEventListener("click", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (!tab) return;
    if ((suppressClick && event.detail > 0) || tab === tabs[index]) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    restoreFocus ||= tab === document.activeElement;
  }, { capture: true, signal });
  list.addEventListener("keydown", (event) => {
    let next;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else if (event.key === "ArrowLeft") next = (index + direction + tabs.length) % tabs.length;
    else if (event.key === "ArrowRight") next = (index - direction + tabs.length) % tabs.length;
    else return;
    event.preventDefault();
    activate(next, true);
  }, { signal });

  region.addEventListener("pointerdown", (event) => {
    if (gesture || !event.isPrimary || event.button !== 0) return;
    const onStrip = list.contains(event.target);
    if (!onStrip && (!panel.contains(event.target) ||
      event.target.closest("input, textarea, select, button, a, label, [contenteditable]"))) return;
    suppressClick = false;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, onStrip, moving: false, samples: [] };
  }, { signal });

  region.addEventListener("pointermove", (event) => {
    if (gesture?.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = Math.abs(event.clientY - gesture.y);
    if (!gesture.moving) {
      if (Math.max(Math.abs(dx), dy) < 8) return;
      if (dy >= Math.abs(dx)) { gesture = null; return; }
      gesture.moving = true;
      gesture.start = progress.value;
      tween?.kill();
      panelTween?.kill();
      panel.style.removeProperty("opacity");
      region.setPointerCapture(event.pointerId);
    }
    gesture.samples.push({ x: event.clientX, t: event.timeStamp });
    if (gesture.samples.length > 8) gesture.samples.shift();
    if (motion.matches) return;
    const width = gesture.onStrip ? tabs[index].offsetWidth : panel.clientWidth * 0.64;
    const raw = gesture.start + dx * direction / Math.max(1, width);
    const bound = clamp(raw, last);
    progress.value = bound + (raw - bound) * 0.35;
    draw();
    if (!gesture.onStrip) {
      const offset = raw === bound ? 0.35 : 0.12;
      if (gsap) gsap.set(panel, { x: dx * offset });
      else panel.style.transform = `translateX(${dx * offset}px)`;
    }
  }, { signal });

  function release(event, cancelled = false) {
    if (gesture?.id !== event.pointerId) return;
    const drag = gesture;
    gesture = null;
    if (!drag.moving) return;
    suppressClick = true;
    if (region.hasPointerCapture(event.pointerId)) region.releasePointerCapture(event.pointerId);
    const end = drag.samples.at(-1);
    const start = drag.samples.find((sample) => end.t - sample.t <= 100);
    const elapsed = end.t - start.t;
    const velocity = event.timeStamp - end.t <= 100 && elapsed > 0 ? (end.x - start.x) / elapsed : 0;
    const dx = event.clientX - drag.x;
    const intentional = Math.abs(dx) >= (drag.onStrip ? 34 : 56) || (Math.abs(dx) >= 18 && Math.abs(velocity) > 0.35);
    if (cancelled || !intentional) { settle(); return; }
    activate(clamp(index + Math.sign(dx) * direction, last));
  }
  region.addEventListener("pointerup", release, { signal });
  region.addEventListener("pointercancel", (event) => release(event, true), { signal });
  region.addEventListener("lostpointercapture", (event) => {
    if (event.target === region) release(event, true);
  }, { signal });
  region.addEventListener("pointerleave", (event) => {
    if (!gesture?.moving) release(event, true);
  }, { signal });
  const observer = new ResizeObserver(draw);
  observer.observe(list);
  motion.addEventListener("change", settle, { signal });

  draw();
  settle();
  if (previous?.key === key && previous.index !== index) {
    if (previous.restoreFocus) tabs[index].focus({ preventScroll: true });
    if (!motion.matches && gsap) {
      panelTween = gsap.from(panel, {
        x: Math.sign(previous.index - index) * direction * 22, opacity: 0.75,
        duration: 0.22, ease: "power2.out", clearProps: "transform,opacity",
      });
    }
  }
  mounted = {
    snapshot: () => ({ key, index, value: progress.value, restoreFocus }),
    dispose() { abort.abort(); tween?.kill(); panelTween?.kill(); observer.disconnect(); },
  };
}
