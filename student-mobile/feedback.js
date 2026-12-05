const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const active = new WeakMap();
let messageId = 0;
let notice;
let invalidFields = [];
let scrollTween;

const paths = {
  success: "m5 12 4 4L19 6",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10v.01",
  warning: "M12 3 2 21h20L12 3Zm0 7v4m0 3v.01",
  error: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 7v6m0 4v.01",
  close: "m6 6 12 12M18 6 6 18",
  busy: "M21 12a9 9 0 1 0-9 9",
};

function graphic(type) {
  return `<svg class="feedback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[type]}"/></svg>`;
}

function animateIn(node, style) {
  const gsap = window.gsap;
  if (!gsap) return;
  const reduced = motion.matches;
  const from = { opacity: 0 };
  if (!reduced && style === "field") Object.assign(from, { height: 0, y: -4 });
  if (!reduced && style === "chip") Object.assign(from, { scale: 0.92 });
  if (!reduced && style === "notice") Object.assign(from, { y: 8 });
  return gsap.from(node, {
    ...from,
    duration: reduced ? 0.2 : 0.26,
    ease: style === "chip" && !reduced ? "back.out(1.4)" : "power2.out",
    clearProps: "opacity,transform,height",
    overwrite: true,
  });
}

function remove(state, smooth = true) {
  state.enter?.kill();
  state.spin?.kill();
  state.shake?.revert();
  state.timer?.kill();
  state.exit?.kill();
  state.detach?.();
  if (!smooth || !window.gsap || !state.node.isConnected) {
    state.node.remove();
    return;
  }
  state.exit = window.gsap.to(state.node, {
    opacity: 0,
    ...(state.field && !motion.matches ? { height: 0 } : {}),
    duration: 0.2,
    ease: "power2.in",
    overwrite: true,
    onComplete: () => state.node.remove(),
  });
}

function clear(target, smooth = false) {
  const state = active.get(target);
  if (!state) return;
  active.delete(target);
  remove(state, smooth);
}

function message(text, level, kind) {
  const node = document.createElement("span");
  node.className = `feedback-message feedback-${kind} feedback-${level}`;
  node.setAttribute(level === "error" ? "role" : "aria-live", level === "error" ? "alert" : "polite");
  node.innerHTML = graphic(level);
  const label = document.createElement("span");
  node.append(label);
  return { node, setText: () => { label.textContent = text; } };
}

function arm(state, delay, dismiss) {
  if (window.gsap) {
    state.timer = window.gsap.delayedCall(delay, dismiss);
    return;
  }
  const id = window.setTimeout(dismiss, delay * 1000);
  state.timer = { kill: () => window.clearTimeout(id) };
}

function visualTarget(target) {
  return target.matches('input[type="file"]') ? target.labels?.[0] || target : target;
}

function attach(target, level, text, options = {}) {
  if (!target?.isConnected) return;
  clear(target);
  const anchor = visualTarget(target);
  const chip = options.chip && anchor.matches("button");
  const kind = chip ? "chip" : "action";
  const { node, setText } = message(text, level, kind);
  const state = { node, level };
  active.set(target, state);
  if (chip) {
    anchor.classList.add("feedback-control");
    anchor.append(node);
  } else {
    const group = anchor.closest(".field, .row, .row-between, .actions");
    (group || anchor).after(node);
  }
  setText();
  state.enter = animateIn(node, kind);
  if (level === "busy" && !motion.matches) {
    state.spin = window.gsap?.to(node.querySelector("svg"), {
      rotation: 360, duration: 0.85, repeat: -1, ease: "none",
      onRepeat: () => { if (!target.isConnected) clear(target); },
    });
  }
  if (options.retry) {
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "feedback-retry";
    retry.textContent = "جرّب مرة ثانية";
    retry.onclick = () => {
      clear(target);
      if (anchor.matches("button, select, input:not(.hidden)")) anchor.focus({ preventScroll: true });
      options.retry();
    };
    node.append(retry);
    const reset = () => clear(target);
    target.addEventListener("click", reset, { once: true });
    target.addEventListener("change", reset, { once: true });
    state.detach = () => {
      target.removeEventListener("click", reset);
      target.removeEventListener("change", reset);
    };
  }
  if (options.duration) arm(state, options.duration, () => clear(target, true));
  return true;
}

function fieldError(input, text) {
  if (!input?.isConnected) return;
  const prior = active.get(input);
  if (prior?.field && prior.text === text) return;
  clear(input);
  const anchor = visualTarget(input);
  const { node, setText } = message(text, "error", "field");
  const state = { node, field: true, text };
  node.id = `feedback-field-${++messageId}`;
  const described = input.getAttribute("aria-describedby");
  const invalid = input.getAttribute("aria-invalid");
  const labelDescription = anchor === input ? null : anchor.getAttribute("aria-describedby");
  input.setAttribute("aria-describedby", [described, node.id].filter(Boolean).join(" "));
  input.setAttribute("aria-invalid", "true");
  if (anchor !== input) anchor.setAttribute("aria-describedby", [labelDescription, node.id].filter(Boolean).join(" "));
  anchor.classList.add("feedback-invalid");
  anchor.after(node);
  setText();
  active.set(input, state);
  const reset = () => clear(input, true);
  input.addEventListener("input", reset);
  input.addEventListener("change", reset);
  state.detach = () => {
    if (described === null) input.removeAttribute("aria-describedby");
    else input.setAttribute("aria-describedby", described);
    if (invalid === null) input.removeAttribute("aria-invalid");
    else input.setAttribute("aria-invalid", invalid);
    if (anchor !== input) {
      if (labelDescription === null) anchor.removeAttribute("aria-describedby");
      else anchor.setAttribute("aria-describedby", labelDescription);
    }
    anchor.classList.remove("feedback-invalid");
    input.removeEventListener("input", reset);
    input.removeEventListener("change", reset);
  };
  state.enter = animateIn(node, "field");
  const gsap = window.gsap;
  if (gsap && !motion.matches) {
    state.shake = gsap.context(() => {
      gsap.timeline().to(anchor, { x: 3, duration: 0.06 }).to(anchor, { x: -3, duration: 0.08 })
        .to(anchor, { x: 2, duration: 0.08 }).to(anchor, { x: 0, duration: 0.08, clearProps: "transform" });
    });
  }
}

function focusField(input) {
  if (!input) return;
  scrollTween?.kill();
  const anchor = visualTarget(input);
  if (anchor !== input && !anchor.hasAttribute("tabindex")) anchor.tabIndex = -1;
  anchor.focus({ preventScroll: true });
  const box = anchor.getBoundingClientRect();
  let container = anchor.parentElement;
  while (container && !(/auto|scroll/.test(getComputedStyle(container).overflowY) &&
    container.scrollHeight > container.clientHeight)) container = container.parentElement;
  const bounds = container?.getBoundingClientRect();
  const visibleTop = Math.max(64, bounds?.top || 0);
  const visibleBottom = Math.min(window.innerHeight - 72, bounds?.bottom ?? window.innerHeight);
  if (box.top >= visibleTop && box.bottom <= visibleBottom) return;
  const start = container ? container.scrollTop : window.scrollY;
  const top = Math.max(0, start + box.top - visibleTop - 16);
  const scroll = (y) => { if (container) container.scrollTop = y; else window.scrollTo(0, y); };
  if (motion.matches || !window.gsap) {
    scroll(top);
    return;
  }
  const position = { y: start };
  scrollTween = window.gsap.to(position, {
    y: top, duration: 0.36, ease: "power2.out", onUpdate: () => scroll(position.y),
  });
}

function fields(errors) {
  const entries = errors.filter(([input]) => input?.isConnected);
  for (const [input, text] of entries) fieldError(input, text);
  focusField(entries[0]?.[0]);
}

document.addEventListener("invalid", (event) => {
  if (!event.target.form) return;
  event.preventDefault();
  const input = event.target;
  const text = input.validity.valueMissing ? input.dataset.feedbackRequired || "كمّل هالحقل."
    : input.validity.typeMismatch && input.type === "email" ? "تأكّد من كتابة بريدك الإلكتروني."
    : input.validity.tooShort ? `اكتب ${input.minLength} أحرف على الأقل.`
    : input.validationMessage;
  invalidFields.push([input, text]);
  if (invalidFields.length === 1) queueMicrotask(() => {
    const errors = invalidFields;
    invalidFields = [];
    fields(errors);
  });
}, true);

function clearNotice() {
  const previous = notice;
  notice = null;
  if (previous) remove(previous, false);
}

function softNotice(text, level = "info") {
  clearNotice();
  const { node, setText } = message(text, level, "notice");
  const close = document.createElement("button");
  const state = { node };
  const dismiss = () => { if (notice === state) { notice = null; remove(state); } };
  close.className = "feedback-close";
  close.type = "button";
  close.setAttribute("aria-label", "أغلق التنبيه");
  close.innerHTML = graphic("close");
  close.onclick = dismiss;
  node.append(close);
  document.body.append(node);
  setText();
  notice = state;
  state.enter = animateIn(node, "notice");
  arm(state, 5, dismiss);
}

export const feedback = {
  fields,
  clear,
  clearNotice,
  softNotice,
  isServiceError: (error) => error?.status === 0 || error?.status === 408 || error?.status === 429 ||
    error?.status >= 500 || error?.name === "AuthRetryableFetchError" ||
    error instanceof TypeError || /failed to fetch|networkerror|timed out/i.test(error?.message || ""),
  info: (target, text) => attach(target, "info", text),
  warning: (target, text) => attach(target, "warning", text, { duration: 3 }),
  error: (target, text, retry) => attach(target, "error", text, { retry }),
  success: (target, text = "تم") => attach(target, "success", text, { chip: text === "تم", duration: 3.2 }),
  pulse: (target) => { if (target?.isConnected) animateIn(target, "chip"); },
  copied: (target) => attach(target, "success", "نسخناه", { chip: true, duration: 1.6 }),
  busy: (target, text, chip = false) => active.get(target)?.level !== "busy" && attach(target, "busy", text, { chip }),
  downloaded: (target, text = "نزل الملف") => attach(target, "success", text, { chip: true, duration: 1.6 }),
  async copy(target, text) {
    try {
      await navigator.clipboard.writeText(text);
      feedback.copied(target);
    } catch {
      feedback.error(target, "ما كدرنا ننسخ. جرّب مرة ثانية.", () => feedback.copy(target, text));
    }
  },
};
