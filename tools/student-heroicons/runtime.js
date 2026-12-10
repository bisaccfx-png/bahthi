import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";

const playing = new WeakMap();
export function play(icon) {
  const Icon = icons[icon.dataset.heroicon];
  if (!Icon || !icon.isConnected) return;
  const existing = playing.get(icon);
  if (existing) return;

  const fallback = Array.from(icon.childNodes);
  const root = createRoot(icon);
  let controls;
  let timer;
  function cleanup() {
    if (!playing.has(icon)) return;
    clearTimeout(timer);
    playing.delete(icon);
    root.unmount();
    icon.replaceChildren(...fallback);
    delete icon.dataset.heroiconPlaying;
  }
  playing.set(icon, cleanup);
  try {
    flushSync(() => root.render(createElement(Icon, {
      size: 24,
      ref: value => { controls = value; },
    })));
    icon.dataset.heroiconPlaying = "";
    timer = setTimeout(cleanup, 1800);
    controls?.startAnimation?.();
  } catch (error) {
    cleanup();
    console.error("Could not animate icon", error);
  }
}
export function stop(icon) {
  playing.get(icon)?.();
}
