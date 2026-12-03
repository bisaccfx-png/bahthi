// Adapted from Status Island by @dorianbaffier (Kokonut UI, MIT).
import { icon } from "./icons.js";

const host = document.getElementById("status-island");
const toggle = document.getElementById("status-island-toggle");
const summary = toggle.querySelector(".island-summary");
const panel = document.getElementById("status-island-tasks");
const live = document.getElementById("status-island-live");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const tasks = new Map();
let expanded = false;
let timer;
let entrance;

function animate(node) {
  entrance?.kill();
  window.gsap?.set(host, { clearProps: "opacity,transform" });
  entrance = window.gsap?.from(node, {
    opacity: 0,
    ...(motion.matches ? {} : { y: 5 }),
    duration: motion.matches ? 0.12 : 0.22,
    ease: "power2.out",
    clearProps: "opacity,transform",
  });
}

function scheduleDismissal() {
  window.clearTimeout(timer);
  if (expanded || host.contains(document.activeElement)) return;
  const next = Math.min(...[...tasks.values()].map((task) => task.expires));
  if (!Number.isFinite(next)) return;
  timer = window.setTimeout(() => {
    const now = Date.now();
    for (const [id, task] of tasks) if (task.expires <= now) tasks.delete(id);
    render();
  }, Math.max(0, next - Date.now()));
}

function setExpanded(open, focus = false) {
  if (!tasks.size || open === expanded) return;
  if (!open) {
    const now = Date.now();
    for (const task of tasks.values()) {
      if (task.status !== "running") task.expires = now + (task.status === "error" ? 8000 : 4000);
    }
  }
  expanded = open;
  if (!open && focus) toggle.focus({ preventScroll: true });
  render();
  if (open) animate(panel);
}

function row(task) {
  const content = document.createDocumentFragment();
  const glyph = document.createElement("span");
  glyph.className = `island-glyph island-${task.status}`;
  if (task.status === "running") {
    glyph.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" pathLength="100"/><circle class="island-arc" cx="10" cy="10" r="7" pathLength="100"/></svg>';
    if (task.percent == null) glyph.classList.add("island-indeterminate");
    else glyph.style.setProperty("--island-progress", task.percent);
  } else {
    glyph.innerHTML = icon(task.status === "done" ? "check" : "warning");
  }
  const description = document.createElement("span");
  description.className = "island-description";
  const label = document.createElement("span");
  label.className = "island-label";
  label.textContent = task.label;
  description.append(label);
  if (task.detail) {
    const detail = document.createElement("bdi");
    detail.className = "island-detail";
    detail.textContent = task.detail;
    description.append(detail);
  }
  content.append(glyph, description);
  if (task.status === "running" && task.percent != null) {
    const percent = document.createElement("bdi");
    percent.className = "island-percent";
    percent.textContent = `${task.percent}%`;
    content.append(percent);
  }
  return content;
}

function render() {
  const current = [...tasks.values()].at(-1);
  const wasHidden = host.hidden;
  host.hidden = !current;
  if (!current) {
    expanded = false;
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    scheduleDismissal();
    return;
  }
  toggle.setAttribute("aria-expanded", String(expanded));
  toggle.setAttribute("aria-label", expanded ? "طي قائمة العمليات" : `${current.label}، عرض قائمة العمليات (${tasks.size})`);
  host.dataset.layers = String(Math.min(2, tasks.size - 1));
  summary.replaceChildren(row(current));
  panel.hidden = !expanded;
  if (expanded) {
    const focused = panel.contains(document.activeElement) ? document.activeElement.dataset.islandAction : null;
    const items = [...tasks.values()].reverse().map((task) => {
      const item = document.createElement("li");
      item.className = "island-row";
      item.append(row(task));
      if (task.status !== "running") {
        if (task.status === "error" && task.retry && task.anchor?.isConnected) {
          item.append(action(task, "retry", "إعادة المحاولة", () => {
            dismiss(task.id);
            if (task.anchor.isConnected) task.retry();
          }));
        }
        const close = action(task, "dismiss", "إخفاء العملية", () => dismiss(task.id));
        close.classList.add("island-icon-button");
        close.innerHTML = icon("close");
        item.append(close);
      }
      return item;
    });
    panel.replaceChildren(...items);
    if (focused) (panel.querySelector(`[data-island-action="${focused}"]`) || toggle).focus({ preventScroll: true });
  }
  if (wasHidden) animate(host);
  scheduleDismissal();
}

function action(task, type, label, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "island-action";
  button.dataset.islandAction = `${task.id}-${type}`;
  button.setAttribute("aria-label", label);
  button.textContent = label;
  button.onclick = onClick;
  return button;
}

function dismiss(id) {
  if (host.contains(document.activeElement)) {
    const target = tasks.size === 1 ? tasks.get(id)?.anchor : toggle;
    target?.focus({ preventScroll: true });
  }
  tasks.delete(id);
  render();
}

toggle.addEventListener("click", () => setExpanded(!expanded));
host.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") setExpanded(true); });
host.addEventListener("pointerleave", (event) => {
  if (event.pointerType === "mouse" && !panel.contains(document.activeElement)) setExpanded(false);
});
host.addEventListener("focusin", scheduleDismissal);
host.addEventListener("focusout", (event) => {
  if (host.contains(event.relatedTarget)) return;
  setExpanded(false);
  queueMicrotask(scheduleDismissal);
});
host.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && expanded) {
    event.preventDefault();
    setExpanded(false, true);
  }
});
document.addEventListener("pointerdown", (event) => { if (!host.contains(event.target)) setExpanded(false); });

let sequence = 0;
export function clearIslandTasks() {
  if (!tasks.size) return;
  tasks.clear();
  live.textContent = "";
  render();
}

export function startIslandTask(label, detail, anchor, retry) {
  const id = ++sequence;
  const task = { id, label, detail, anchor, retry, status: "running", expires: Infinity };
  for (const previous of tasks.values()) {
    if (previous.anchor === anchor && previous.status !== "running") tasks.delete(previous.id);
  }
  tasks.set(id, task);
  live.textContent = label;
  render();
  const finish = (status, text) => {
    if (!tasks.has(id)) return;
    task.status = status;
    task.label = text;
    task.expires = Date.now() + (status === "error" ? 8000 : 4000);
    live.textContent = text;
    render();
  };
  return {
    progress(ratio) {
      if (!tasks.has(id)) return;
      const percent = Math.max(0, Math.min(99, Math.floor(ratio * 100)));
      if (task.percent === percent) return;
      task.percent = percent;
      render();
    },
    done: (text) => finish("done", text),
    error: (text) => finish("error", text),
  };
}

export function readIslandDownload(response, task) {
  const bytes = Number(response.headers.get("content-length"));
  const encoding = response.headers.get("content-encoding");
  if (!response.body || !Number.isFinite(bytes) || bytes <= 0 ||
      (encoding && encoding !== "identity") || !window.TransformStream) return response.blob();

  let received = 0;
  const stream = response.body.pipeThrough(new TransformStream({
    transform(chunk, controller) {
      received += chunk.byteLength;
      task.progress(received / bytes);
      controller.enqueue(chunk);
    },
  }));
  return new Response(stream, { headers: { "content-type": response.headers.get("content-type") || "application/octet-stream" } }).blob();
}
