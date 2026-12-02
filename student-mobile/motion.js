(() => {
  "use strict";

  const {
    gsap, CustomEase, CustomBounce, CustomWiggle, ScrollTrigger, ScrollToPlugin,
    DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin, Flip, SplitText, TextPlugin,
    ScrambleTextPlugin, Physics2DPlugin, PhysicsPropsPlugin, Observer,
  } = window;
  if (!gsap) return;

  gsap.registerPlugin(
    CustomEase, CustomBounce, CustomWiggle, ScrollTrigger, ScrollToPlugin,
    DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin, Flip, SplitText, TextPlugin,
    ScrambleTextPlugin, Physics2DPlugin, PhysicsPropsPlugin, Observer,
  );
  CustomEase.create("bahthiEnter", "0.22,0.61,0.36,1");
  CustomBounce.create("bahthiConfirm", { strength: 0.28 });
  CustomWiggle.create("bahthiAttention", { wiggles: 2, type: "easeOut" });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const plus = "M4 9H14 M9 4V14";
  const minus = "M4 9H14 M9 9V9";
  let screenContext;
  let overlayContext;
  let scrollTween;
  let previousScreen;

  function clearScreen() {
    screenContext?.revert();
    screenContext = null;
  }

  function clearOverlay() {
    overlayContext?.revert();
    overlayContext = null;
  }

  function revealLanding(root) {
    const title = root.querySelector(".landing-hero h1 > span");
    const accent = root.querySelector(".hero-accent-line");
    const spark = root.querySelector(".hero-accent-spark");
    const code = root.querySelector(".hero-preview-code");
    const formats = root.querySelector(".hero-format");
    const split = SplitText.create(title, { type: "lines", aria: "auto" });

    const intro = gsap.timeline({ defaults: { ease: "bahthiEnter" } });
    intro
      .from(root.querySelector(".landing-hero-tag"), { opacity: 0.4, y: 6, duration: 0.24 })
      .from(split.lines, { opacity: 0.55, y: 11, duration: 0.36, stagger: 0.06 }, 0.04)
      .fromTo(accent, { drawSVG: 0 }, { drawSVG: "100%", duration: 0.5 }, 0.09)
      .from(root.querySelector(".hero-preview-card"), { opacity: 0.7, y: 12, duration: 0.32 }, 0.16);
    intro.fromTo(spark, { opacity: 1 }, {
      opacity: 0,
      motionPath: { path: accent, align: accent, alignOrigin: [0.5, 0.5] },
      duration: 0.45,
    }, 0.09);
    intro.to(code, {
      scrambleText: { text: code.textContent.trim(), chars: "0123456789", revealDelay: 0.08 },
      duration: 0.36,
    }, 0.21);
    intro.from(formats, { text: "", duration: 0.25, ease: "none" }, 0.24);

    ScrollTrigger.batch(root.querySelectorAll(".landing-section > .h2, .landing-footer > div:first-child"), {
      start: "top 94%",
      once: true,
      onEnter: (items) => gsap.from(items, { opacity: 0.76, y: 8, duration: 0.35, stagger: 0.035, clearProps: "opacity,transform" }),
    });

    const observer = Observer.create({
      target: window,
      type: "wheel,touch",
      tolerance: 12,
      onChangeY: () => scrollTween?.kill(),
    });
    return () => {
      observer.kill();
      split.revert();
    };
  }

  function animateScreen(root, screen) {
    const entered = previousScreen !== screen;
    previousScreen = screen;
    if (reducedMotion.matches) return;

    screenContext = gsap.context(() => {
      if (screen === "landing" && entered) return revealLanding(root);
      if (screen.startsWith("wizard-")) {
        const step = [...root.querySelectorAll(".step-seg.done")].at(-1);
        if (step) gsap.from(step, { scaleX: 0.35, transformOrigin: "right", duration: 0.27, ease: "bahthiEnter", clearProps: "transform" });
      }
      if (screen === "story") {
        const photo = root.querySelector(".story-photo-box");
        if (photo) gsap.from(photo, { y: 8, opacity: 0.8, duration: 0.3, ease: "slow(0.4, 0.7, false)", clearProps: "transform,opacity" });
      }
      if (screen === "thank-you" && entered) {
        const mark = root.querySelector(".confirmation-motion");
        if (!mark) return;
        gsap.fromTo(mark.querySelector("strong"), { scale: 0.8, y: -8 }, { scale: 1, y: 0, duration: 0.48, ease: "bahthiConfirm" });
        gsap.to(mark.querySelectorAll(".confirmation-spark"), {
          physics2D: { velocity: 46, angle: (i) => 208 + i * 46, gravity: 110 },
          duration: 0.42,
        });
        gsap.to(mark.querySelectorAll(".confirmation-spark"), {
          physicsProps: { opacity: { velocity: -2.6 } }, duration: 0.42,
        });
      }
    }, root);
  }

  function faqBefore(root) {
    return reducedMotion.matches ? null : Flip.getState(root.querySelectorAll(".faq-item"));
  }

  function faqAfter(root, previous, index, open) {
    if (reducedMotion.matches || !previous) return;
    screenContext?.add(() => {
      Flip.from(previous, {
        targets: root.querySelectorAll(".faq-item"),
        simple: true,
        duration: 0.24,
        ease: "bahthiEnter",
      });
      const icon = root.querySelector(`[data-faq="${index}"] path`);
      if (icon) gsap.fromTo(icon, { morphSVG: open ? plus : minus }, { morphSVG: open ? minus : plus, duration: 0.2 });
      const answer = root.querySelector(".faq-a");
      if (answer) gsap.from(answer, { opacity: 0.45, duration: 0.27, clearProps: "opacity" });
    });
  }

  function scrollTo(target) {
    if (!target) return;
    scrollTween?.kill();
    if (reducedMotion.matches) {
      if (target === window) window.scrollTo(0, 0);
      else target.scrollIntoView({ behavior: "instant", block: "start" });
      return;
    }
    scrollTween = gsap.to(window, {
      scrollTo: target === window ? { y: 0, autoKill: true } : { y: target, offsetY: 58, autoKill: true },
      duration: 0.36,
      ease: "bahthiEnter",
      overwrite: "auto",
    });
  }

  function animateOverlay(sheet) {
    clearOverlay();
    if (reducedMotion.matches) return;
    overlayContext = gsap.context(() => {
      gsap.from(sheet, { y: 16, opacity: 0.8, duration: 0.25, ease: "bahthiEnter", clearProps: "transform,opacity" });
    }, sheet);
  }

  function animateToast(element, type) {
    if (reducedMotion.matches) return;
    const intro = gsap.timeline({ onComplete: () => gsap.set(element, { clearProps: "transform,opacity" }) });
    intro.from(element, { y: -7, opacity: 0.6, duration: 0.21, ease: "bahthiEnter" });
    if (type === "error") intro.to(element, { x: 4, duration: 0.24, ease: "bahthiAttention" }, 0);
  }

  reducedMotion.addEventListener("change", () => {
    clearScreen();
    clearOverlay();
    scrollTween?.kill();
  });

  window.bahthiMotion = {
    clearScreen, animateScreen, faqBefore, faqAfter, scrollTo,
    animateOverlay, clearOverlay, animateToast,
  };
})();
