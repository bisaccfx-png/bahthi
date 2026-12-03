// Adapted from Flick Card by @dorianbaffier (Kokonut UI, MIT).
import { icon } from "./icons.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const interactive = "button, a, input, select, textarea, label, [data-no-flip]";
const degreesPerPixel = 0.65;
const velocityWindow = 80;
let mounted = [];

export function renderFlickCard(id, title, front, back) {
  return `
    <section class="flick-card" data-flick-card="${id}" aria-labelledby="${id}-title">
      <div class="flick-shadow" aria-hidden="true"></div>
      <div class="flick-tilt">
        <div class="flick-rotor">
          <div class="flick-edge" aria-hidden="true"></div>
          <div class="card-dark flick-face flick-front">${front}</div>
          <div class="card-dark flick-face flick-back" id="${id}-back" aria-hidden="true" inert>${back}</div>
        </div>
      </div>
      <button type="button" class="flick-toggle" aria-label="اقلب بطاقة ${title}" aria-pressed="false" aria-controls="${id}-back">
        ${icon("rotate-card")}
      </button>
    </section>`;
}

const showsBack = (angle) => Math.abs(Math.round(angle / 180) % 2) === 1;

function bind(card, startBack) {
  const rotor = card.querySelector(".flick-rotor");
  const tilt = card.querySelector(".flick-tilt");
  const front = card.querySelector(".flick-front");
  const back = card.querySelector(".flick-back");
  const toggle = card.querySelector(".flick-toggle");
  const abort = new AbortController();
  const { signal } = abort;
  const gsap = window.gsap;
  const position = { angle: startBack ? 180 : 0 };
  let target = position.angle;
  let backVisible;
  let gesture;
  let turn;
  let hover;

  function paint() {
    const rad = position.angle * Math.PI / 180;
    const lift = reducedMotion.matches ? 0 : Math.abs(Math.sin(rad));
    rotor.style.transform = `translateZ(${lift * 23}px) rotateY(${position.angle}deg)`;
    card.style.setProperty("--flick-light", String(lift * 0.18));
    card.style.setProperty("--flick-light-x", `${50 + Math.sin(rad) * 52}%`);
    card.style.setProperty("--flick-shadow", String(lift * 0.34));
    card.style.setProperty("--flick-shadow-width", String(1 - lift * 0.78));
    const visible = showsBack(position.angle);
    if (backVisible === visible) return;
    backVisible = visible;
    const leaving = visible ? front : back;
    if (leaving.contains(document.activeElement)) toggle.focus({ preventScroll: true });
    front.inert = visible;
    back.inert = !visible;
    front.setAttribute("aria-hidden", String(visible));
    back.setAttribute("aria-hidden", String(!visible));
    toggle.setAttribute("aria-pressed", String(visible));
  }

  function settle(angle) {
    turn?.kill();
    target = angle;
    const finish = () => {
      target = showsBack(target) ? 180 : 0;
      position.angle = target;
      paint();
    };
    if (!gsap || reducedMotion.matches || Math.abs(angle - position.angle) < 0.1) return finish();
    turn = gsap.to(position, {
      angle, duration: Math.min(0.52, 0.20 + Math.abs(angle - position.angle) / 750),
      ease: "power3.out", onUpdate: paint, onComplete: finish,
    });
  }

  function setTilt(x = 0, y = 0) {
    hover?.kill();
    if (!gsap || reducedMotion.matches) {
      tilt.style.transform = "";
      return;
    }
    hover = gsap.to(tilt, { rotationX: y, rotationY: x, duration: 0.2, ease: "power2.out" });
  }

  function end(event, cancelled = false) {
    if (gesture?.id !== event.pointerId) return;
    const drag = gesture;
    gesture = null;
    if (card.hasPointerCapture(drag.id)) card.releasePointerCapture(drag.id);
    setTilt();
    if (!drag.active) {
      if (!cancelled) settle(target + (event.clientX > drag.midpoint ? 180 : -180));
      return;
    }
    const distance = event.clientX - drag.x;
    const last = drag.samples.at(-1);
    const first = drag.samples.find((entry) => last.t - entry.t <= velocityWindow);
    const velocity = !cancelled && event.timeStamp - last.t <= velocityWindow && last.t > first.t
      ? (last.x - first.x) / (last.t - first.t)
      : 0;
    const projected = distance + velocity * 150;
    const shouldFlip = !cancelled && (Math.abs(projected) >= card.clientWidth * 0.29 || Math.abs(velocity) > 0.52);
    settle(drag.face + (shouldFlip ? Math.sign(projected || velocity) * 180 : 0));
  }

  toggle.addEventListener("click", () => {
    gesture = null;
    setTilt();
    settle(target - 180);
  }, { signal });
  card.addEventListener("pointerdown", (event) => {
    if (gesture || !event.isPrimary || event.button !== 0 || event.target.closest(interactive)) return;
    const rect = card.getBoundingClientRect();
    gesture = {
      id: event.pointerId, x: event.clientX, y: event.clientY, midpoint: rect.left + rect.width / 2,
      face: target, active: false, samples: [{ x: event.clientX, t: event.timeStamp }],
    };
  }, { signal });
  card.addEventListener("pointermove", (event) => {
    if (!gesture) {
      if (event.pointerType !== "mouse" || reducedMotion.matches || event.target.closest(interactive)) return;
      const rect = card.getBoundingClientRect();
      setTilt((event.clientX - rect.left - rect.width / 2) / rect.width * 7,
        (rect.top + rect.height / 2 - event.clientY) / rect.height * 6);
      return;
    }
    if (gesture.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    if (!gesture.active) {
      const dy = Math.abs(event.clientY - gesture.y);
      if (Math.max(Math.abs(dx), dy) < 8) return;
      if (dy >= Math.abs(dx)) { gesture = null; setTilt(); return; }
      gesture.active = true;
      gesture.angle = position.angle;
      turn?.kill();
      setTilt();
      card.setPointerCapture(event.pointerId);
    }
    gesture.samples.push({ x: event.clientX, t: event.timeStamp });
    if (gesture.samples.length > 8) gesture.samples.shift();
    if (reducedMotion.matches) return;
    position.angle = gesture.angle + Math.max(-178, Math.min(178, dx * degreesPerPixel));
    paint();
  }, { signal });
  card.addEventListener("pointerup", end, { signal });
  card.addEventListener("pointercancel", (event) => end(event, true), { signal });
  card.addEventListener("lostpointercapture", (event) => {
    if (event.target === card) end(event, true);
  }, { signal });
  card.addEventListener("pointerleave", (event) => {
    if (!gesture?.active && !card.hasPointerCapture(event.pointerId)) {
      gesture = null;
      setTilt();
    }
  }, { signal });
  card.addEventListener("pointerover", (event) => {
    if (!gesture && event.target.closest(interactive)) setTilt();
  }, { signal });
  reducedMotion.addEventListener("change", () => { setTilt(); settle(target); }, { signal });
  paint();
  return {
    key: card.dataset.flickCard,
    isBack: () => showsBack(target),
    dispose() { abort.abort(); turn?.kill(); hover?.kill(); },
  };
}

export function mountFlickCards(root) {
  const sides = new Map(mounted.map((card) => [card.key, card.isBack()]));
  mounted.forEach((card) => card.dispose());
  mounted = [...root.querySelectorAll("[data-flick-card]")].map((card) => bind(card, sides.get(card.dataset.flickCard)));
}
