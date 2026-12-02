(() => {
  "use strict";

  const {
    gsap,
    CustomEase,
    CustomBounce,
    CustomWiggle,
    ScrollTrigger,
    ScrollToPlugin,
    DrawSVGPlugin,
    MorphSVGPlugin,
    MotionPathPlugin,
    Flip,
    SplitText,
    TextPlugin,
    ScrambleTextPlugin,
    Physics2DPlugin,
    PhysicsPropsPlugin,
    Observer,
  } = window;
  if (!gsap) return;

  gsap.registerPlugin(
    CustomEase,
    CustomBounce,
    CustomWiggle,
    ScrollTrigger,
    ScrollToPlugin,
    DrawSVGPlugin,
    MorphSVGPlugin,
    MotionPathPlugin,
    Flip,
    SplitText,
    TextPlugin,
    ScrambleTextPlugin,
    Physics2DPlugin,
    PhysicsPropsPlugin,
    Observer
  );

  // Custom brand motion curves
  CustomEase.create("bahthiEnter", "0.22, 1, 0.36, 1");
  CustomEase.create("bahthiSnap", "0.34, 1.42, 0.64, 1");
  CustomEase.create("bahthiExit", "0.4, 0, 1, 1");
  CustomBounce.create("bahthiConfirm", { strength: 0.34, squash: 1.4 });
  CustomWiggle.create("bahthiAttention", { wiggles: 4, type: "easeOut" });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const WELCOME_COLORS = ["#006ee6", "#38bdf8", "#10b981", "#34d399", "#818cf8", "#f59e0b", "#ffffff"];
  const PLUS_PATH = "M4 9H14 M9 4V14";
  const MINUS_PATH = "M4 9H14 M9 9V9";

  const WIZARD_ORDER = {
    "wizard-1": 1,
    "wizard-2a": 2,
    "wizard-2b": 2,
    "wizard-3": 3,
    "wizard-4": 4,
  };

  let screenContext = null;
  let stopWelcomeBurst = null;
  let overlayContext = null;
  let scrollTween = null;
  let previousScreen = null;
  let navWasVisible = false;
  let lastActiveNav = null;
  let lastInteraction = null;
  let lastOrdersBadgeText = "";

  // =========================================================================
  // HELPERS
  // =========================================================================
  function clearScreen() {
    screenContext?.revert();
    screenContext = null;
    ScrollTrigger.getAll().forEach((st) => st.kill());
  }

  function clearOverlay() {
    overlayContext?.revert();
    overlayContext = null;
  }

  function animateCounterText(el, options = {}) {
    if (!el) return;
    const raw = el.textContent.trim();
    const match = raw.match(/^([^0-9]*?)([\d,]+)(.*)$/);
    if (!match) return;
    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr.replace(/,/g, ""));
    if (!Number.isFinite(target) || target === 0) return;

    const useCommas = numStr.includes(",");
    const counter = { val: 0 };
    gsap.to(counter, {
      val: target,
      duration: options.duration || 0.95,
      ease: options.ease || "power2.out",
      delay: options.delay || 0,
      scrollTrigger: options.scrollTrigger,
      onUpdate: () => {
        const rounded = Math.round(counter.val);
        const formatted = useCommas ? rounded.toLocaleString("en-US") : String(rounded);
        el.textContent = `${prefix}${formatted}${suffix}`;
      },
      onComplete: () => {
        el.textContent = raw;
      },
    });
  }

  function animateFirstTextNodeNumber(el, options = {}) {
    if (!el) return;
    const textNode = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && /\d/.test(n.textContent));
    if (!textNode) return;
    const original = textNode.textContent;
    const match = original.match(/^(\s*)([\d,]+)(.*)$/);
    if (!match) return;
    const [, lead, numStr, tail] = match;
    const target = Number(numStr.replace(/,/g, ""));
    if (!Number.isFinite(target) || target === 0) return;

    const useCommas = numStr.includes(",");
    const counter = { val: 0 };
    gsap.to(counter, {
      val: target,
      duration: options.duration || 1.0,
      ease: options.ease || "power2.out",
      delay: options.delay || 0,
      scrollTrigger: options.scrollTrigger,
      onUpdate: () => {
        const rounded = Math.round(counter.val);
        const formatted = useCommas ? rounded.toLocaleString("en-US") : String(rounded);
        textNode.textContent = `${lead}${formatted}${tail}`;
      },
      onComplete: () => {
        textNode.textContent = original;
      },
    });
  }

  function addScrollProgressLine(root, theme = "blue") {
    const bar = document.createElement("div");
    bar.className = `gsap-scroll-progress gsap-scroll-progress-${theme}`;
    bar.setAttribute("aria-hidden", "true");
    root.prepend(bar);

    gsap.set(bar, { scaleX: 0, transformOrigin: "right center" });
    gsap.to(bar, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.15,
      },
    });

    return () => bar.remove();
  }

  function spawnCelebrationBurst(container, count = 12) {
    if (!container) return () => {};
    const palette = ["#00C896", "#2997FF", "#5E5CE6", "#FBBF24", "#34D399"];
    const nodes = [];
    for (let i = 0; i < count; i++) {
      const dot = document.createElement("span");
      dot.className = "gsap-confetti-dot";
      dot.setAttribute("aria-hidden", "true");
      dot.style.background = palette[i % palette.length];
      if (i % 3 === 0) {
        dot.style.width = "7px";
        dot.style.height = "4px";
        dot.style.borderRadius = "2px";
      }
      container.appendChild(dot);
      nodes.push(dot);
    }

    gsap.set(nodes, { x: 0, y: 0, scale: 0.3, opacity: 1 });
    gsap.to(nodes, {
      physics2D: {
        velocity: () => gsap.utils.random(95, 195),
        angle: (i) => 205 + (i / Math.max(1, count - 1)) * 130 + gsap.utils.random(-8, 8),
        gravity: 340,
        friction: 0.04,
      },
      rotation: () => gsap.utils.random(-260, 260),
      scale: () => gsap.utils.random(0.85, 1.3),
      duration: 0.95,
      ease: "none",
    });
    gsap.to(nodes, {
      opacity: 0,
      duration: 0.45,
      delay: 0.45,
      ease: "power2.in",
      onComplete: () => nodes.forEach((n) => n.remove()),
    });

    return () => nodes.forEach((n) => n.remove());
  }

  function queueWelcomeBurst(root) {
    const timer = window.setTimeout(() => {
      stopWelcomeBurst = null;
      if (reducedMotion.matches) return;

      const layer = document.createElement("div");
      layer.className = "welcome-confetti";
      layer.setAttribute("aria-hidden", "true");
      const { random } = gsap.utils;
      for (let i = 0; i < 42; i++) {
        const particle = document.createElement("span");
        const isCircle = i % 2 === 0;
        const width = random(isCircle ? 6 : 9, 13, 1);
        const height = isCircle ? width : random(6, 8, 1);
        particle.className = "welcome-confetti-particle";
        particle.style.width = `${width}px`;
        particle.style.height = `${height}px`;
        particle.style.margin = `${-height / 2}px 0 0 ${-width / 2}px`;
        particle.style.borderRadius = isCircle ? "50%" : "2px";
        particle.style.color = WELCOME_COLORS[i % WELCOME_COLORS.length];
        layer.append(particle);
      }
      document.body.append(layer);

      const hero = root.querySelector(".page-pad > .card-dark");
      const context = gsap.context(() => {
        const burst = gsap.timeline({
          onComplete: () => {
            layer.remove();
            stopWelcomeBurst = null;
          },
        });
        if (hero) {
          burst.fromTo(hero, { scale: 0.97 }, {
            scale: 1,
            duration: 0.42,
            ease: "power2.out",
            clearProps: "transform",
          }, 0);
        }
        for (const particle of layer.children) {
          burst.to(particle, {
            physics2D: {
              velocity: random(240, 540),
              angle: random(-150, -30),
              gravity: 680,
            },
            rotation: random(-360, 360),
            scale: 0.2,
            opacity: 0,
            duration: random(1.1, 1.9),
            ease: "none",
            force3D: true,
            onComplete: () => particle.remove(),
          }, 0);
        }
      });
      stopWelcomeBurst = () => {
        context.revert();
        layer.remove();
      };
    }, 250);
    stopWelcomeBurst = () => window.clearTimeout(timer);
  }

  function cancelWelcomeBurst() {
    stopWelcomeBurst?.();
    stopWelcomeBurst = null;
  }

  function animateTopbarShared(root, isEntered) {
    const topbar = root.querySelector(".topbar:not(.landing-nav)");
    if (topbar && isEntered) {
      gsap.from(topbar, {
        y: -10,
        opacity: 0,
        duration: 0.32,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
      });
    }

    const notifBtn = root.querySelector(".notif-btn");
    const notifDot = root.querySelector(".notif-dot");
    if (notifBtn && notifDot) {
      gsap.fromTo(
        notifDot,
        { scale: 0.4 },
        { scale: 1, duration: 0.45, ease: "bahthiSnap", clearProps: "transform" }
      );
      gsap.to(notifBtn, {
        rotation: 10,
        duration: 0.65,
        repeat: 2,
        repeatDelay: 4.5,
        ease: "bahthiAttention",
        clearProps: "transform",
      });
    }

    const mascot = root.querySelector(".guide-pill img");
    if (mascot && isEntered) {
      gsap.from(mascot, {
        scale: 0.6,
        rotation: -18,
        duration: 0.45,
        delay: 0.14,
        ease: "bahthiSnap",
        clearProps: "transform",
      });
    }
  }

  // =========================================================================
  // GLOBAL DELEGATED INTERACTION CAPTURE & TACTILE FEEDBACK
  // =========================================================================
  function setupGlobalInteractions() {
    const shell = document.getElementById("app-shell");
    if (!shell) return;

    // Capture interactive button clicks before app.js triggers render()
    shell.addEventListener(
      "click",
      (e) => {
        const target = e.target.closest(
          "[data-disc], [data-rtype], [data-pages], [data-qassist], [data-tog], [data-auth-tab], [data-tier], [data-pmethod], [data-stpl], [data-swatch], #story-mode-ready, #story-back-edit, [data-faq]"
        );
        if (!target) return;

        if (target.hasAttribute("data-faq")) {
          lastInteraction = { type: "faq", time: Date.now() };
          return;
        }
        if (target.hasAttribute("data-disc")) {
          lastInteraction = { type: "chip", selector: `[data-disc="${CSS.escape(target.dataset.disc)}"]`, time: Date.now() };
        } else if (target.hasAttribute("data-rtype")) {
          lastInteraction = { type: "chip", selector: `[data-rtype="${CSS.escape(target.dataset.rtype)}"]`, time: Date.now() };
        } else if (target.hasAttribute("data-pages")) {
          lastInteraction = { type: "pages", selector: `[data-pages="${CSS.escape(target.dataset.pages)}"]`, time: Date.now() };
        } else if (target.hasAttribute("data-qassist")) {
          lastInteraction = { type: "chip", selector: `[data-qassist="${CSS.escape(target.dataset.qassist)}"]`, time: Date.now() };
        } else if (target.hasAttribute("data-tog")) {
          lastInteraction = { type: "chip", selector: `[data-tog="${CSS.escape(target.dataset.tog)}"]`, time: Date.now() };
        } else if (target.hasAttribute("data-auth-tab")) {
          lastInteraction = { type: "auth-tab", selector: `[data-auth-tab="${CSS.escape(target.dataset.authTab)}"]`, time: Date.now() };
        } else if (target.hasAttribute("data-tier")) {
          lastInteraction = { type: "chip", selector: `[data-tier="${CSS.escape(target.dataset.tier)}"]`, time: Date.now() };
        } else if (target.hasAttribute("data-pmethod")) {
          lastInteraction = { type: "chip", selector: `[data-pmethod="${CSS.escape(target.dataset.pmethod)}"]`, time: Date.now() };
        } else if (target.hasAttribute("data-stpl")) {
          lastInteraction = { type: "story-mode", selector: `[data-stpl="${CSS.escape(target.dataset.stpl)}"]`, time: Date.now() };
        } else if (target.hasAttribute("data-swatch")) {
          lastInteraction = { type: "story-swatch", selector: `[data-swatch="${CSS.escape(target.dataset.swatch)}"]`, time: Date.now() };
        } else if (target.id === "story-mode-ready" || target.id === "story-back-edit") {
          lastInteraction = { type: "story-mode", selector: `#${target.id}`, time: Date.now() };
        }
      },
      true
    );

    // Tactile press feel on buttons & interactive tiles
    const pressSelector = ".btn:not(:disabled), .pill-btn, .choice-chip, .pkg-tile, .toggle-pill, .guide-pill, .bnav-item, .price-card";
    shell.addEventListener("pointerdown", (e) => {
      if (reducedMotion.matches) return;
      const el = e.target.closest(pressSelector);
      if (!el) return;
      gsap.to(el, { scale: 0.965, duration: 0.12, ease: "power2.out", overwrite: "auto" });
    });

    const releasePress = (e) => {
      if (reducedMotion.matches) return;
      const el = e.target.closest(pressSelector);
      if (!el) return;
      gsap.to(el, { scale: 1, duration: 0.28, ease: "bahthiSnap", overwrite: "auto", clearProps: "scale" });
    };
    shell.addEventListener("pointerup", releasePress);
    shell.addEventListener("pointercancel", releasePress);
    shell.addEventListener("pointerout", (e) => {
      if (reducedMotion.matches) return;
      const el = e.target.closest(pressSelector);
      if (!el || el.contains(e.relatedTarget)) return;
      gsap.to(el, { scale: 1, duration: 0.22, ease: "power2.out", overwrite: "auto", clearProps: "scale" });
    });
  }

  // =========================================================================
  // SCREEN 00: LANDING PAGE CHOREOGRAPHY
  // =========================================================================
  function revealLanding(root) {
    const cleanups = [];
    cleanups.push(addScrollProgressLine(root, "hero"));

    // 1. Floating Nav + Scroll elevation
    const nav = root.querySelector(".landing-nav");
    if (nav) {
      gsap.from(nav, {
        y: -16,
        opacity: 0,
        duration: 0.45,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
      });
      ScrollTrigger.create({
        start: "top -36",
        onEnter: () => nav.classList.add("is-scrolled"),
        onLeaveBack: () => nav.classList.remove("is-scrolled"),
      });
    }

    // 2. Hero Entrance Timeline
    const hero = root.querySelector(".landing-hero");
    const heroTag = root.querySelector(".landing-hero-tag");
    const heroH1 = root.querySelector(".landing-hero h1");
    const accent = root.querySelector(".hero-accent-line");
    const spark = root.querySelector(".hero-accent-spark");
    const heroP = root.querySelector(".landing-hero > p");
    const heroBtns = root.querySelectorAll(".landing-actions .btn");
    const heroTrust = root.querySelector(".landing-trust");
    const previewCard = root.querySelector(".hero-preview-card");
    const code = root.querySelector(".hero-preview-code");
    const formats = root.querySelector(".hero-format");

    // Ambient living aurora glow inside hero
    if (hero) {
      const orb1 = document.createElement("div");
      orb1.className = "gsap-hero-orb gsap-hero-orb-1";
      orb1.setAttribute("aria-hidden", "true");
      const orb2 = document.createElement("div");
      orb2.className = "gsap-hero-orb gsap-hero-orb-2";
      orb2.setAttribute("aria-hidden", "true");
      hero.prepend(orb2);
      hero.prepend(orb1);
      cleanups.push(() => {
        orb1.remove();
        orb2.remove();
      });

      gsap.to(orb1, {
        x: 24,
        y: 18,
        scale: 1.12,
        duration: 6.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(orb2, {
        x: -22,
        y: -16,
        scale: 1.15,
        duration: 7.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    // SplitText lines only (preserves Arabic cursive ligatures!)
    let split = null;
    if (heroH1) {
      split = SplitText.create(heroH1, { type: "lines", aria: "auto" });
      cleanups.push(() => split?.revert());
    }

    const intro = gsap.timeline({ defaults: { ease: "bahthiEnter" } });
    if (heroTag) {
      intro.from(heroTag, { y: 12, opacity: 0, scale: 0.94, duration: 0.42, clearProps: "transform,opacity" }, 0.04);
    }
    if (split?.lines?.length) {
      intro.from(
        split.lines,
        {
          y: 22,
          opacity: 0,
          duration: 0.56,
          stagger: 0.09,
          clearProps: "transform,opacity",
        },
        0.1
      );
    }
    if (accent) {
      intro.fromTo(accent, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.72, ease: "power2.inOut" }, 0.24);
    }
    if (spark && accent) {
      intro.fromTo(
        spark,
        { opacity: 1, scale: 1.3 },
        {
          opacity: 0,
          scale: 0.5,
          motionPath: { path: accent, align: accent, alignOrigin: [0.5, 0.5] },
          duration: 0.68,
          ease: "power2.inOut",
        },
        0.24
      );
    }
    if (heroP) {
      intro.from(heroP, { y: 14, opacity: 0, duration: 0.48, clearProps: "transform,opacity" }, 0.3);
    }
    if (heroBtns.length) {
      intro.from(
        heroBtns,
        {
          y: 16,
          opacity: 0,
          scale: 0.96,
          duration: 0.46,
          stagger: 0.08,
          clearProps: "transform,opacity",
        },
        0.38
      );
    }
    if (heroTrust) {
      intro.from(heroTrust, { y: 8, opacity: 0, duration: 0.4, clearProps: "transform,opacity" }, 0.48);
    }

    // 3. Hero Preview Card — 3D Elevation + Terminal Decode + Subtle Scroll Parallax
    if (previewCard) {
      intro.from(
        previewCard,
        {
          y: 34,
          opacity: 0,
          scale: 0.95,
          rotateX: 8,
          transformPerspective: 900,
          transformOrigin: "center bottom",
          duration: 0.68,
          ease: "bahthiEnter",
          clearProps: "transform,opacity",
        },
        0.42
      );

      const innerBlocks = previewCard.querySelectorAll(".grid-2 > div, .grid-3 > div, .hero-preview-note");
      if (innerBlocks.length) {
        intro.from(
          innerBlocks,
          {
            y: 12,
            opacity: 0,
            duration: 0.38,
            stagger: 0.055,
            clearProps: "transform,opacity",
          },
          0.62
        );
      }

      if (code) {
        intro.to(
          code,
          {
            scrambleText: { text: code.textContent.trim(), chars: "0123456789RES-", revealDelay: 0.1 },
            duration: 0.58,
          },
          0.56
        );
      }
      if (formats) {
        intro.from(formats, { text: "", duration: 0.36, ease: "none" }, 0.72);
      }

      // Gentle scroll parallax on preview card
      gsap.to(previewCard, {
        y: -14,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }

    // 4. Stat Strip + Animated Counters
    const statStrip = root.querySelector(".stat-strip");
    if (statStrip) {
      const tiles = statStrip.querySelectorAll(".stat-tile");
      gsap.from(statStrip, {
        y: 26,
        opacity: 0,
        scale: 0.97,
        duration: 0.58,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: statStrip, start: "top 92%", once: true },
      });
      gsap.from(tiles, {
        y: 14,
        opacity: 0,
        duration: 0.44,
        stagger: 0.07,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: statStrip, start: "top 90%", once: true },
      });

      statStrip.querySelectorAll(".stat-tile-num").forEach((numEl, idx) => {
        const txt = numEl.textContent.trim();
        if (/\d/.test(txt)) {
          animateCounterText(numEl, {
            duration: 0.95,
            delay: idx * 0.08,
            scrollTrigger: { trigger: statStrip, start: "top 90%", once: true },
          });
        } else {
          gsap.from(numEl, {
            scale: 0.55,
            rotation: -10,
            duration: 0.52,
            delay: 0.18,
            ease: "bahthiSnap",
            clearProps: "transform",
            scrollTrigger: { trigger: statStrip, start: "top 90%", once: true },
          });
        }
      });
    }

    // 5. Process Strip (1 → 2 → 3)
    const processItems = root.querySelectorAll(".landing-process li");
    if (processItems.length) {
      gsap.from(processItems, {
        x: 24,
        opacity: 0,
        duration: 0.48,
        stagger: 0.11,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".landing-process", start: "top 90%", once: true },
      });
    }

    // 6. Section Headers (Kicker + H2 + Sub)
    root.querySelectorAll(".landing-section").forEach((sec) => {
      const headerEls = sec.querySelectorAll(":scope > .section-kicker, :scope > .h2, :scope > .sub");
      if (headerEls.length) {
        gsap.from(headerEls, {
          y: 18,
          opacity: 0,
          duration: 0.52,
          stagger: 0.07,
          ease: "bahthiEnter",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: sec, start: "top 88%", once: true },
        });
      }
    });

    // 7. How We Work Step Cards (01, 02, 03)
    root.querySelectorAll("#how-section .step-card").forEach((card, i) => {
      const pill = card.querySelector(".step-num-pill");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: card, start: "top 90%", once: true },
      });
      tl.from(card, {
        y: 26,
        opacity: 0,
        scale: 0.97,
        duration: 0.52,
        delay: i * 0.05,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
      });
      if (pill) {
        tl.from(
          pill,
          { scale: 0.5, rotation: -16, duration: 0.45, ease: "bahthiSnap", clearProps: "transform" },
          "-=0.32"
        );
      }
    });

    // 8. Services 6-Card Wave
    const serviceCards = root.querySelectorAll(".landing-services .card");
    if (serviceCards.length) {
      gsap.from(serviceCards, {
        y: 24,
        opacity: 0,
        scale: 0.95,
        duration: 0.5,
        stagger: { amount: 0.32, from: "start" },
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".landing-services .grid-2", start: "top 88%", once: true },
      });
    }

    // 9. Referral 20% Section — Benefits + Dark Card + Progress + 5 Slots + IQD Counter
    const refBenefits = root.querySelectorAll(".landing-referral-benefits li");
    if (refBenefits.length) {
      gsap.from(refBenefits, {
        x: 18,
        opacity: 0,
        duration: 0.42,
        stagger: 0.09,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".landing-referral-benefits", start: "top 90%", once: true },
      });
    }

    const refCard = root.querySelector(".landing-referral-card");
    if (refCard) {
      const fill = refCard.querySelector(".progress-fill");
      const slots = refCard.querySelectorAll(".referral-slots span");
      const amountDiv = refCard.querySelector("div[style*='font-size:26px']");

      const refTl = gsap.timeline({
        scrollTrigger: { trigger: refCard, start: "top 86%", once: true },
      });
      refTl.from(refCard, {
        y: 28,
        opacity: 0,
        scale: 0.96,
        duration: 0.58,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
      });
      if (fill) {
        refTl.from(
          fill,
          { scaleX: 0, transformOrigin: "right center", duration: 0.85, ease: "power3.out", clearProps: "transform" },
          0.2
        );
      }
      if (slots.length) {
        refTl.from(
          slots,
          {
            scale: 0.55,
            y: 12,
            opacity: 0,
            duration: 0.42,
            stagger: 0.07,
            ease: "bahthiSnap",
            clearProps: "transform,opacity",
          },
          0.26
        );
      }
      if (amountDiv) {
        animateFirstTextNodeNumber(amountDiv, {
          duration: 1.0,
          delay: 0.15,
          scrollTrigger: { trigger: refCard, start: "top 86%", once: true },
        });
      }
    }

    // 10. Graduation Story Preview Cards + Floating Assets
    const storyPreviewBtn = root.querySelector("#land-go-story");
    const storyPreviewSection = storyPreviewBtn?.closest(".landing-section");
    if (storyPreviewSection) {
      const cards = storyPreviewSection.querySelectorAll(".grid-2 > div");
      if (cards.length === 2) {
        gsap.from(cards[0], {
          x: 24,
          rotation: 4,
          opacity: 0,
          duration: 0.62,
          ease: "bahthiEnter",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: cards[0], start: "top 88%", once: true },
        });
        gsap.from(cards[1], {
          x: -24,
          rotation: -4,
          opacity: 0,
          duration: 0.62,
          delay: 0.08,
          ease: "bahthiEnter",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: cards[1], start: "top 88%", once: true },
        });
      }

      const capImg = storyPreviewSection.querySelector("img[src*='grad-cap']");
      const dipImg = storyPreviewSection.querySelector("img[src*='grad-diploma']");
      if (capImg) {
        gsap.to(capImg, { y: -5, rotation: -4, duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }
      if (dipImg) {
        gsap.to(dipImg, { y: -5, rotation: 3.5, duration: 3.0, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.4 });
      }
    }

    // 11. Comparison Rows
    const compareRows = root.querySelectorAll(".compare-row");
    if (compareRows.length) {
      gsap.from(compareRows, {
        y: 18,
        opacity: 0,
        duration: 0.46,
        stagger: 0.08,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".compare-card", start: "top 88%", once: true },
      });
    }

    // 12. Pricing Cards + Featured Card Emphasis
    const priceCards = root.querySelectorAll(".landing-prices .price-card");
    if (priceCards.length) {
      gsap.from(priceCards, {
        y: 26,
        opacity: 0,
        scale: 0.96,
        duration: 0.54,
        stagger: 0.09,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".landing-price-grid", start: "top 88%", once: true },
      });

      const featured = root.querySelector(".price-card.featured");
      const inclusions = featured?.querySelectorAll(".price-inclusions > div");
      if (inclusions?.length) {
        gsap.from(inclusions, {
          x: 14,
          opacity: 0,
          duration: 0.36,
          stagger: 0.07,
          delay: 0.2,
          ease: "bahthiEnter",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: featured, start: "top 86%", once: true },
        });
      }
    }

    // 13. FAQ List Entrance
    const faqItems = root.querySelectorAll(".faq-item");
    if (faqItems.length) {
      gsap.from(faqItems, {
        y: 16,
        opacity: 0,
        duration: 0.42,
        stagger: 0.06,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".faq-list", start: "top 88%", once: true },
      });
    }

    // 14. Footer Finale
    const footer = root.querySelector(".landing-footer");
    if (footer) {
      const footItems = footer.querySelectorAll("img, .h2, .sub, .grid-2 .btn");
      gsap.from(footItems, {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: footer, start: "top 92%", once: true },
      });
    }

    // Cancel smooth programmatic scroll if user grabs scroll manually
    const observer = Observer.create({
      target: window,
      type: "wheel,touch",
      tolerance: 12,
      onChangeY: () => scrollTween?.kill(),
    });
    cleanups.push(() => observer.kill());

    ScrollTrigger.refresh();
    return () => cleanups.forEach((fn) => fn());
  }

  // =========================================================================
  // SCREEN 02: AUTH SCREEN
  // =========================================================================
  function revealAuth(root, isEntered) {
    if (!isEntered && lastInteraction?.type === "auth-tab") {
      const activeTab = root.querySelector(lastInteraction.selector);
      if (activeTab) {
        gsap.fromTo(activeTab, { scale: 0.94 }, { scale: 1, duration: 0.3, ease: "bahthiSnap", clearProps: "transform" });
      }
      const fields = root.querySelectorAll("#auth-form .field, #auth-submit-btn");
      gsap.from(fields, {
        y: 12,
        opacity: 0,
        duration: 0.34,
        stagger: 0.04,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
      });
      const h1 = root.querySelector(".h1");
      if (h1) gsap.from(h1, { y: 8, opacity: 0.4, duration: 0.28, ease: "bahthiEnter", clearProps: "transform,opacity" });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: "bahthiEnter" } });
    tl.from(root.querySelectorAll(".page-pad > .eyebrow, .page-pad > .h1, .page-pad > .sub"), {
      y: 16,
      opacity: 0,
      duration: 0.44,
      stagger: 0.06,
      clearProps: "transform,opacity",
    })
      .from(
        root.querySelector(".segmented"),
        { y: 12, opacity: 0, scale: 0.97, duration: 0.38, clearProps: "transform,opacity" },
        0.14
      )
      .from(
        root.querySelectorAll("#auth-form, .auth-divider, #auth-google-btn"),
        { y: 18, opacity: 0, duration: 0.44, stagger: 0.07, clearProps: "transform,opacity" },
        0.2
      )
      .from(
        root.querySelectorAll("#auth-form .field"),
        { y: 10, opacity: 0, duration: 0.34, stagger: 0.04, clearProps: "transform,opacity" },
        0.26
      );
  }

  // =========================================================================
  // SCREEN 03: STUDENT HOME DASHBOARD
  // =========================================================================
  function revealHome(root, welcomeBurst) {
    const tl = gsap.timeline({ defaults: { ease: "bahthiEnter" } });
    const eyebrow = root.querySelector(".page-pad > .eyebrow");
    const darkHero = root.querySelector(".page-pad > .card-dark");
    const readyBanner = root.querySelector("#home-ready-banner");
    const kpiCards = root.querySelectorAll(".grid-2 > .card");
    const otherCards = root.querySelectorAll(".page-pad > .card:not(#home-ready-banner)");

    if (eyebrow) tl.from(eyebrow, { y: 10, opacity: 0, duration: 0.34, clearProps: "transform,opacity" }, 0);
    if (darkHero) {
      tl.from(
        darkHero,
        {
          y: 22,
          opacity: 0,
          duration: 0.52,
          ...(welcomeBurst ? { clearProps: "opacity" } : { scale: 0.96, clearProps: "transform,opacity" }),
        },
        0.05
      );
      tl.from(
        darkHero.querySelectorAll(".h1, .sub, .btn"),
        { y: 12, opacity: 0, duration: 0.38, stagger: 0.06, clearProps: "transform,opacity" },
        0.16
      );
    }

    if (readyBanner) {
      tl.from(
        readyBanner,
        { y: 16, opacity: 0, scale: 0.96, duration: 0.46, ease: "bahthiSnap", clearProps: "transform,opacity" },
        0.2
      );
      readyBanner.classList.add("gsap-pulse-emerald");
    }

    if (kpiCards.length) {
      tl.from(
        kpiCards,
        { y: 20, opacity: 0, scale: 0.95, duration: 0.46, stagger: 0.09, clearProps: "transform,opacity" },
        0.24
      );
      kpiCards.forEach((card) => {
        const bigNum = card.querySelector("div[style*='font-size:22px'], div[style*='font-size:20px']");
        if (bigNum) animateCounterText(bigNum, { duration: 0.85, delay: 0.28 });
      });
    }

    if (otherCards.length) {
      tl.from(
        otherCards,
        { y: 18, opacity: 0, duration: 0.44, stagger: 0.09, clearProps: "transform,opacity" },
        0.34
      );
    }
  }

  // =========================================================================
  // SCREENS 04–07: ORDER WIZARD
  // =========================================================================
  function revealWizard(root, screen, isEntered, prevScreen) {
    if (!isEntered) {
      // Micro-interaction on same-screen state update (chip / package / toggle click)
      if (lastInteraction?.selector) {
        const el = root.querySelector(lastInteraction.selector);
        if (el) {
          gsap.fromTo(
            el,
            { scale: 0.9 },
            { scale: 1, duration: 0.34, ease: "bahthiSnap", clearProps: "transform" }
          );
        }
      }
      if (lastInteraction?.type === "pages") {
        const priceSummary = root.querySelector(".card .row-between[style*='emerald-tint']");
        if (priceSummary) {
          gsap.fromTo(
            priceSummary,
            { scale: 0.96 },
            { scale: 1, duration: 0.36, ease: "bahthiSnap", clearProps: "transform" }
          );
        }
      }
      return;
    }

    // Animate newly active step segment in RTL direction
    const doneSteps = root.querySelectorAll(".step-seg.done");
    const lastDone = doneSteps[doneSteps.length - 1];
    if (lastDone) {
      gsap.from(lastDone, {
        scaleX: 0.12,
        transformOrigin: "right center",
        duration: 0.46,
        ease: "bahthiEnter",
        clearProps: "transform",
      });
    }

    // Direction-aware subtle slide (RTL forward = slide from left -> 0, backward = slide from right -> 0)
    const prevOrder = WIZARD_ORDER[prevScreen] || 0;
    const currOrder = WIZARD_ORDER[screen] || 1;
    const slideX = prevOrder ? (currOrder >= prevOrder ? -18 : 18) : 0;

    const pagePad = root.querySelector(".page-pad");
    const headerEls = root.querySelectorAll(".page-pad > .h1, .page-pad > .sub, .page-pad > .segmented");
    const chips = root.querySelectorAll(".chip-grid .choice-chip");
    const cards = root.querySelectorAll(".page-pad > .card, .page-pad > .card-dark, .page-pad > .stack-8, .page-pad > .btn");

    const tl = gsap.timeline({ defaults: { ease: "bahthiEnter" } });
    if (pagePad && slideX) {
      tl.from(pagePad, { x: slideX, duration: 0.38, clearProps: "transform" }, 0);
    }
    if (headerEls.length) {
      tl.from(headerEls, { y: 14, opacity: 0, duration: 0.4, stagger: 0.05, clearProps: "transform,opacity" }, 0.02);
    }
    if (chips.length) {
      tl.from(
        chips,
        { y: 12, opacity: 0, scale: 0.94, duration: 0.34, stagger: 0.035, clearProps: "transform,opacity" },
        0.09
      );
    }
    if (cards.length) {
      tl.from(
        cards,
        { y: 18, opacity: 0, duration: 0.42, stagger: 0.07, clearProps: "transform,opacity" },
        0.12
      );
    }

    // Floating dropzone icon in wizard-3
    const dropIco = root.querySelector(".dropzone-ico");
    if (dropIco) {
      gsap.to(dropIco, { y: -4, duration: 1.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }
  }

  // =========================================================================
  // SCREEN 08: THANK YOU CELEBRATION
  // =========================================================================
  function revealThankYou(root, isEntered) {
    const cleanups = [];
    const cards = root.querySelectorAll(".page-pad > .card, .page-pad > .stack-8");
    const mark = root.querySelector(".confirmation-motion");
    const codeBadge = root.querySelector(".badge.mono");

    const tl = gsap.timeline({ defaults: { ease: "bahthiEnter" } });
    tl.from(cards, {
      y: 24,
      opacity: 0,
      scale: 0.97,
      duration: 0.5,
      stagger: 0.1,
      clearProps: "transform,opacity",
    });

    if (mark && isEntered) {
      mark.classList.add("gsap-confirm-ring");
      const check = mark.querySelector("strong");
      if (check) {
        gsap.fromTo(
          check,
          { scale: 0.35, rotation: -22, y: -10 },
          { scale: 1, rotation: 0, y: 0, duration: 0.65, ease: "bahthiConfirm", clearProps: "transform" }
        );
      }

      const sparks = mark.querySelectorAll(".confirmation-spark");
      if (sparks.length) {
        gsap.to(sparks, {
          physics2D: { velocity: 65, angle: (i) => 205 + i * 50, gravity: 150 },
          duration: 0.58,
        });
        gsap.to(sparks, {
          physicsProps: { opacity: { velocity: -2.1 } },
          duration: 0.58,
        });
      }

      cleanups.push(spawnCelebrationBurst(mark, 14));
    }

    if (codeBadge && isEntered) {
      gsap.to(codeBadge, {
        scrambleText: { text: codeBadge.textContent.trim(), chars: "0123456789RES-", revealDelay: 0.12 },
        duration: 0.6,
        delay: 0.18,
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }

  // =========================================================================
  // SCREEN 09: MY ORDERS
  // =========================================================================
  function revealMyOrders(root) {
    const header = root.querySelector(".page-pad > .row-between");
    const cards = root.querySelectorAll(".page-pad > .card");

    if (header) {
      gsap.from(header, { y: 12, opacity: 0, duration: 0.38, ease: "bahthiEnter", clearProps: "transform,opacity" });
    }
    if (cards.length) {
      gsap.from(cards, {
        y: 22,
        opacity: 0,
        scale: 0.97,
        duration: 0.46,
        stagger: 0.08,
        delay: 0.06,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
      });
    }

    // Float empty state document icon if present
    const emptyIco = root.querySelector(".card div[style*='font-size:34px']");
    if (emptyIco) {
      gsap.to(emptyIco, { y: -6, rotation: 3, duration: 2.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }
  }

  // =========================================================================
  // SCREEN 10: PROTECTED PREVIEW
  // =========================================================================
  function revealPreview(root) {
    const cleanups = [];
    cleanups.push(addScrollProgressLine(root, "blue"));

    const banners = root.querySelectorAll(".page-pad > .card, .page-pad > .badge, .page-pad > .card-dark");
    const docWrap = root.querySelector(".protected-doc-wrap");
    const watermarks = root.querySelectorAll(".watermark-line");

    gsap.from(banners, {
      y: 18,
      opacity: 0,
      duration: 0.44,
      stagger: 0.07,
      ease: "bahthiEnter",
      clearProps: "transform,opacity",
    });

    if (docWrap) {
      gsap.from(docWrap, {
        y: 24,
        opacity: 0,
        scale: 0.98,
        duration: 0.56,
        delay: 0.1,
        ease: "bahthiEnter",
        clearProps: "transform,opacity",
      });

      const chapters = docWrap.querySelectorAll(".stack-12 > div");
      if (chapters.length) {
        gsap.from(chapters, {
          y: 14,
          opacity: 0,
          duration: 0.42,
          stagger: 0.09,
          delay: 0.24,
          ease: "bahthiEnter",
          clearProps: "transform,opacity",
        });
      }
    }

    // Subtle slow anti-screenshot watermark drift
    if (watermarks.length) {
      watermarks.forEach((line, idx) => {
        gsap.to(line, {
          x: idx % 2 === 0 ? 12 : -12,
          duration: 5 + idx * 0.7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }

    // Animate dynamically rendered PDF canvases when pdf.js appends them
    const pdfContainer = root.querySelector("#pdf-preview-container");
    if (pdfContainer && typeof MutationObserver !== "undefined") {
      const mo = new MutationObserver((mutations) => {
        mutations.forEach((m) => {
          m.addedNodes.forEach((node) => {
            if (node.nodeType === 1 && (node.tagName === "CANVAS" || node.classList?.contains("badge"))) {
              gsap.from(node, {
                y: 18,
                opacity: 0,
                scale: 0.97,
                duration: 0.45,
                ease: "bahthiEnter",
                clearProps: "transform,opacity",
              });
            }
          });
        });
      });
      mo.observe(pdfContainer, { childList: true });
      cleanups.push(() => mo.disconnect());
    }

    return () => cleanups.forEach((fn) => fn());
  }

  // =========================================================================
  // SCREEN 11: QR PAYMENT & RECEIPT UPLOAD
  // =========================================================================
  function revealPayment(root) {
    const cleanups = [];
    const headerEls = root.querySelectorAll(".page-pad > .h1, .page-pad > .sub");
    const qrCard = root.querySelector(".qr-card");
    const qrFrame = root.querySelector(".qr-frame");
    const form = root.querySelector("#receipt-form");

    const tl = gsap.timeline({ defaults: { ease: "bahthiEnter" } });
    tl.from(headerEls, { y: 14, opacity: 0, duration: 0.4, stagger: 0.05, clearProps: "transform,opacity" }, 0);
    if (qrCard) {
      tl.from(qrCard, { y: 24, opacity: 0, scale: 0.96, duration: 0.52, clearProps: "transform,opacity" }, 0.08);
      const priceEl = qrCard.querySelector("div[style*='font-size:26px']");
      if (priceEl) animateCounterText(priceEl, { duration: 0.85, delay: 0.14 });
    }
    if (form) {
      tl.from(form, { y: 20, opacity: 0, duration: 0.48, clearProps: "transform,opacity" }, 0.18);
    }

    // Live QR scanning beam inside .qr-frame
    if (qrFrame) {
      qrFrame.style.position = "relative";
      const laser = document.createElement("div");
      laser.className = "gsap-qr-laser";
      laser.setAttribute("aria-hidden", "true");
      qrFrame.appendChild(laser);
      cleanups.push(() => laser.remove());

      gsap.fromTo(
        laser,
        { top: "8%", opacity: 0.85 },
        {
          top: "88%",
          opacity: 0.55,
          duration: 2.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        }
      );
    }

    const dropIco = root.querySelector(".dropzone-ico");
    if (dropIco) {
      gsap.to(dropIco, { y: -4, duration: 1.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }

    return () => cleanups.forEach((fn) => fn());
  }

  // =========================================================================
  // SCREEN 12: UNLOCKED DOWNLOADS
  // =========================================================================
  function revealOrderUnlocked(root, isEntered) {
    const cleanups = [];
    const cards = root.querySelectorAll(".page-pad > .card, .page-pad > .card-dark");
    const firstBanner = cards[0];
    const checkSteps = root.querySelectorAll(".card .stack-8[style*='007A5B'] > div");

    const tl = gsap.timeline({ defaults: { ease: "bahthiEnter" } });
    tl.from(cards, {
      y: 22,
      opacity: 0,
      scale: 0.97,
      duration: 0.48,
      stagger: 0.1,
      clearProps: "transform,opacity",
    });

    if (checkSteps.length) {
      tl.from(
        checkSteps,
        { x: 16, opacity: 0, duration: 0.34, stagger: 0.08, clearProps: "transform,opacity" },
        0.22
      );
    }

    if (firstBanner && isEntered) {
      firstBanner.style.position = "relative";
      firstBanner.style.overflow = "visible";
      const anchor = document.createElement("div");
      anchor.className = "gsap-burst-anchor";
      anchor.setAttribute("aria-hidden", "true");
      firstBanner.appendChild(anchor);
      cleanups.push(() => anchor.remove());
      cleanups.push(spawnCelebrationBurst(anchor, 10));
    }

    return () => cleanups.forEach((fn) => fn());
  }

  // =========================================================================
  // SCREEN 13: EARN 20% IQD PARTNERS
  // =========================================================================
  function revealEarn(root, isEntered) {
    if (!isEntered && lastInteraction?.selector) {
      const el = root.querySelector(lastInteraction.selector);
      if (el) {
        gsap.fromTo(el, { scale: 0.9 }, { scale: 1, duration: 0.32, ease: "bahthiSnap", clearProps: "transform" });
      }
      return;
    }

    const darkCard = root.querySelector(".page-pad > .card-dark");
    const otherCards = root.querySelectorAll(".page-pad > .card");
    const fill = darkCard?.querySelector(".progress-fill");
    const balanceEl = darkCard?.querySelector("div[style*='font-size:32px']");
    const refCodeEl = darkCard?.querySelector(".mono[style*='font-size:16px']");

    const tl = gsap.timeline({ defaults: { ease: "bahthiEnter" } });
    if (darkCard) {
      tl.from(darkCard, { y: 22, opacity: 0, scale: 0.96, duration: 0.52, clearProps: "transform,opacity" }, 0);
    }
    if (fill) {
      tl.from(
        fill,
        { scaleX: 0, transformOrigin: "right center", duration: 0.85, ease: "power3.out", clearProps: "transform" },
        0.18
      );
    }
    if (balanceEl) {
      animateCounterText(balanceEl, { duration: 0.95, delay: 0.14 });
    }
    if (refCodeEl) {
      tl.to(
        refCodeEl,
        {
          scrambleText: { text: refCodeEl.textContent.trim(), chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-", revealDelay: 0.08 },
          duration: 0.56,
        },
        0.2
      );
    }
    if (otherCards.length) {
      tl.from(
        otherCards,
        { y: 20, opacity: 0, duration: 0.44, stagger: 0.09, clearProps: "transform,opacity" },
        0.16
      );
    }
  }

  // =========================================================================
  // SCREEN 14: GRADUATION STORY STUDIO
  // =========================================================================
  function revealStory(root, isEntered) {
    const stage = root.querySelector(".story-stage");
    const cap = root.querySelector(".story-cap-decor");
    const emblem = root.querySelector(".story-emblem-decor");
    const diploma = root.querySelector(".story-diploma-decor");
    const yearDigits = root.querySelectorAll(".story-year-col span");
    const photo = root.querySelector(".story-photo-box");
    const isNavy = stage?.classList.contains("navy");

    // Ambient floating decorations (always gentle on story screen)
    if (cap) {
      gsap.to(cap, { y: -5, rotation: -5, duration: 3.1, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }
    if (emblem) {
      gsap.to(emblem, { scale: 1.06, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }
    if (diploma) {
      gsap.to(diploma, { y: -4, rotation: 3.5, duration: 3.4, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.35 });
    }

    if (!isEntered && lastInteraction?.type === "story-swatch") {
      const swatch = root.querySelector(lastInteraction.selector);
      if (swatch) gsap.fromTo(swatch, { scale: 0.78 }, { scale: 1, duration: 0.32, ease: "bahthiSnap", clearProps: "transform" });
      if (stage) gsap.fromTo(stage, { scale: 0.985 }, { scale: 1, duration: 0.32, ease: "bahthiEnter", clearProps: "transform" });
      return;
    }

    if (!isEntered && lastInteraction?.type === "story-mode") {
      const btn = root.querySelector(lastInteraction.selector);
      if (btn) gsap.fromTo(btn, { scale: 0.92 }, { scale: 1, duration: 0.3, ease: "bahthiSnap", clearProps: "transform" });
      if (stage) {
        gsap.fromTo(
          stage,
          { scale: 0.96, opacity: 0.72 },
          { scale: 1, opacity: 1, duration: 0.42, ease: "bahthiEnter", clearProps: "transform,opacity" }
        );
      }
      if (photo) {
        gsap.fromTo(
          photo,
          { scale: 0.92, rotation: isNavy ? 2 : -4 },
          { scale: 1, rotation: isNavy ? -3.5 : 0, duration: 0.48, ease: "bahthiSnap", clearProps: "scale" }
        );
      }
      const actions = root.querySelectorAll(".page-pad > .stack-8, .page-pad > .card");
      if (actions.length) {
        gsap.from(actions, { y: 12, opacity: 0, duration: 0.36, ease: "bahthiEnter", clearProps: "transform,opacity" });
      }
      return;
    }

    // Full cinematic studio entrance
    const tl = gsap.timeline({ defaults: { ease: "bahthiEnter" } });
    tl.from(root.querySelectorAll(".page-pad > .grid-3 .choice-chip"), {
      y: 10,
      opacity: 0,
      duration: 0.34,
      stagger: 0.05,
      clearProps: "transform,opacity",
    });

    if (stage) {
      tl.from(stage, { y: 22, opacity: 0, scale: 0.95, duration: 0.56, clearProps: "transform,opacity" }, 0.06);
    }
    if (cap) tl.from(cap, { x: -16, y: -14, rotation: -18, opacity: 0, duration: 0.5, clearProps: "opacity" }, 0.18);
    if (emblem) tl.from(emblem, { scale: 0.5, opacity: 0, duration: 0.48, ease: "bahthiSnap", clearProps: "opacity" }, 0.2);
    if (diploma) tl.from(diploma, { x: -18, y: 14, opacity: 0, duration: 0.5, clearProps: "opacity" }, 0.24);
    if (yearDigits.length) {
      tl.from(yearDigits, { y: 12, opacity: 0, duration: 0.36, stagger: 0.06, clearProps: "transform,opacity" }, 0.22);
    }
    if (photo) {
      tl.fromTo(
        photo,
        { y: 18, scale: 0.92, opacity: 0, rotation: isNavy ? 1.5 : -2.5 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          rotation: isNavy ? -3.5 : 0,
          duration: 0.58,
          ease: "bahthiSnap",
          clearProps: "y,scale,opacity",
        },
        0.18
      );
    }
    const bottomPanel = root.querySelectorAll(".page-pad > .card, .page-pad > .stack-8");
    if (bottomPanel.length) {
      tl.from(bottomPanel, { y: 18, opacity: 0, duration: 0.44, clearProps: "transform,opacity" }, 0.28);
    }
  }

  // =========================================================================
  // MAIN SCREEN DISPATCHER
  // =========================================================================
  function animateScreen(root, screen, welcomeBurst = false) {
    const prev = previousScreen;
    const isEntered = prev !== screen;
    previousScreen = screen;

    if (screen !== "home") cancelWelcomeBurst();
    if (reducedMotion.matches) {
      lastInteraction = null;
      return;
    }
    if (screen === "home" && welcomeBurst) queueWelcomeBurst(root);

    // Ignore stale interactions older than 1200ms
    if (lastInteraction && Date.now() - lastInteraction.time > 1200) {
      lastInteraction = null;
    }

    screenContext = gsap.context(() => {
      animateTopbarShared(root, isEntered);

      if (screen === "landing") {
        if (isEntered) return revealLanding(root);
        return;
      }
      if (screen === "auth") return revealAuth(root, isEntered);
      if (screen === "home") return isEntered ? revealHome(root, welcomeBurst) : undefined;
      if (screen.startsWith("wizard-")) return revealWizard(root, screen, isEntered, prev);
      if (screen === "thank-you") return revealThankYou(root, isEntered);
      if (screen === "my-orders") return isEntered ? revealMyOrders(root) : undefined;
      if (screen === "preview") return isEntered ? revealPreview(root) : undefined;
      if (screen === "payment") return isEntered ? revealPayment(root) : undefined;
      if (screen === "order-unlocked") return revealOrderUnlocked(root, isEntered);
      if (screen === "earn") return revealEarn(root, isEntered);
      if (screen === "story") return revealStory(root, isEntered);
    }, root);

    lastInteraction = null;
  }

  // =========================================================================
  // FAQ FLIP + MORPHSVG
  // =========================================================================
  function faqBefore(root) {
    return reducedMotion.matches ? null : Flip.getState(root.querySelectorAll(".faq-item"));
  }

  function faqAfter(root, previous, index, open) {
    if (reducedMotion.matches || !previous) return;
    const run = () => {
      Flip.from(previous, {
        targets: root.querySelectorAll(".faq-item"),
        simple: true,
        duration: 0.3,
        ease: "bahthiEnter",
      });
      const icon = root.querySelector(`[data-faq="${index}"] path`);
      if (icon) {
        gsap.fromTo(
          icon,
          { morphSVG: open ? PLUS_PATH : MINUS_PATH },
          { morphSVG: open ? MINUS_PATH : PLUS_PATH, duration: 0.24, ease: "power2.inOut" }
        );
      }
      const answer = root.querySelector(".faq-a");
      if (answer) {
        gsap.from(answer, {
          y: -8,
          opacity: 0,
          duration: 0.32,
          ease: "bahthiEnter",
          clearProps: "transform,opacity",
        });
      }
    };

    if (screenContext) screenContext.add(run);
    else run();
  }

  // =========================================================================
  // SMOOTH SCROLLING
  // =========================================================================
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
      duration: target === window ? 0.34 : 0.62,
      ease: "bahthiEnter",
      overwrite: "auto",
    });
  }

  // =========================================================================
  // BOTTOM NAV ANIMATION
  // =========================================================================
  function animateBottomNav(nav, showNav, currentScreen) {
    if (!nav || reducedMotion.matches) {
      navWasVisible = showNav;
      lastActiveNav = currentScreen;
      return;
    }

    if (showNav && !navWasVisible) {
      gsap.fromTo(
        nav,
        { y: 34, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, ease: "bahthiEnter", clearProps: "transform,opacity" }
      );
    }

    if (showNav && lastActiveNav !== currentScreen) {
      const activeIco = nav.querySelector(".bnav-item.active .bnav-ico");
      if (activeIco) {
        gsap.fromTo(
          activeIco,
          { scale: 0.72, y: 2 },
          { scale: 1, y: 0, duration: 0.4, ease: "bahthiSnap", clearProps: "transform" }
        );
      }
    }

    const badge = nav.querySelector("#bnav-orders-badge");
    if (badge && !badge.classList.contains("hidden") && badge.textContent !== lastOrdersBadgeText) {
      lastOrdersBadgeText = badge.textContent;
      gsap.fromTo(
        badge,
        { scale: 0.4 },
        { scale: 1, duration: 0.42, ease: "bahthiSnap", clearProps: "transform" }
      );
    }

    navWasVisible = showNav;
    lastActiveNav = currentScreen;
  }

  // =========================================================================
  // MODAL OVERLAY (ENTRANCE + SMOOTH EXIT)
  // =========================================================================
  function animateOverlay(sheet) {
    clearOverlay();
    if (reducedMotion.matches) return;
    const backdrop = document.getElementById("modal-backdrop");
    overlayContext = gsap.context(() => {
      if (backdrop) {
        gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "power2.out", clearProps: "opacity" });
      }
      gsap.fromTo(
        sheet,
        { y: 42, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.36, ease: "bahthiEnter", clearProps: "transform,opacity" }
      );
      const children = sheet.querySelectorAll(".card, .field, .btn");
      if (children.length) {
        gsap.from(children, {
          y: 12,
          opacity: 0,
          duration: 0.3,
          stagger: 0.04,
          delay: 0.08,
          ease: "bahthiEnter",
          clearProps: "transform,opacity",
        });
      }
    }, sheet);
  }

  function closeOverlay(backdrop, sheet, onDone) {
    clearOverlay();
    if (reducedMotion.matches || !backdrop || !sheet) {
      onDone?.();
      return;
    }
    overlayContext = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set([backdrop, sheet], { clearProps: "transform,opacity" });
          onDone?.();
        },
      });
      tl.to(sheet, { y: 30, opacity: 0, duration: 0.18, ease: "bahthiExit" }, 0)
        .to(backdrop, { opacity: 0, duration: 0.18, ease: "bahthiExit" }, 0);
    }, sheet);
  }

  // =========================================================================
  // TOAST, RECEIPT PREVIEW & PRIVACY SHIELD
  // =========================================================================
  function animateToast(element, type) {
    if (reducedMotion.matches) return;
    const intro = gsap.timeline({ onComplete: () => gsap.set(element, { clearProps: "transform,opacity" }) });
    intro.from(element, { y: -18, scale: 0.94, opacity: 0, duration: 0.32, ease: "bahthiSnap" });
    if (type === "error") {
      intro.to(element, { x: 6, duration: 0.34, ease: "bahthiAttention" }, 0.05);
      // Subtly shake visible auth/receipt form on error for tactile cue
      const form = document.querySelector("#auth-form, #receipt-form");
      if (form) {
        gsap.to(form, { x: 5, duration: 0.32, ease: "bahthiAttention", clearProps: "transform" });
      }
    }
  }

  function animateReceiptPreview(img) {
    if (!img || reducedMotion.matches) return;
    gsap.fromTo(
      img,
      { scale: 0.88, opacity: 0, y: 10 },
      { scale: 1, opacity: 1, y: 0, duration: 0.38, ease: "bahthiSnap", clearProps: "transform,opacity" }
    );
  }

  function animatePrivacyShield(shield) {
    if (!shield || reducedMotion.matches) return;
    const card = shield.querySelector(".privacy-shield-card");
    const ico = shield.querySelector(".shield-ico");
    gsap.fromTo(shield, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "power2.out", clearProps: "opacity" });
    if (card) {
      gsap.fromTo(card, { scale: 0.9, y: 14 }, { scale: 1, y: 0, duration: 0.32, ease: "bahthiSnap", clearProps: "transform" });
    }
    if (ico) {
      gsap.to(ico, { rotation: 8, duration: 0.4, ease: "bahthiAttention", clearProps: "transform" });
    }
  }

  // =========================================================================
  // REDUCED MOTION & INIT
  // =========================================================================
  reducedMotion.addEventListener("change", () => {
    cancelWelcomeBurst();
    clearScreen();
    clearOverlay();
    scrollTween?.kill();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupGlobalInteractions, { once: true });
  } else {
    setupGlobalInteractions();
  }

  window.bahthiMotion = {
    clearScreen,
    animateScreen,
    faqBefore,
    faqAfter,
    scrollTo,
    animateBottomNav,
    animateOverlay,
    closeOverlay,
    clearOverlay,
    animateToast,
    animateReceiptPreview,
    animatePrivacyShield,
  };
})();
