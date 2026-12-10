(() => {
  "use strict";

  // Include custom UI glyphs, not document previews, payment QR codes, or spinners.
  const selector = [
    ".ui-icon",
    ".faq-icon",
    ".island-chevron",
    ".feedback-icon",
    ".tp-inline-ico:not(.tp-inline-spin)",
    ".landing-extra-icon",
    ".guide-pill > img",
    ".service-mascot > img",
    ".guide-mascot",
    'img[src="./assets/logo-mobile.png"]',
  ].join(", ");
  const watched = new WeakSet();

  function reveal(icon) {
    observer?.unobserve(icon);
    watched.delete(icon);
    icon.dataset.iconMotion = "visible";
  }

  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        for (const { target, isIntersecting, intersectionRatio } of entries) {
          if (target.isConnected && isIntersecting && intersectionRatio > 0) reveal(target);
        }
      }, { threshold: 0.2 })
    : null;

  function visit(node, callback) {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches(selector)) callback(node);
    node.querySelectorAll(selector).forEach(callback);
  }

  function watch(icon) {
    if (!icon.isConnected || icon.dataset.iconMotion === "visible" || watched.has(icon)) return;
    icon.dataset.iconMotion = "ready";
    if (observer) {
      watched.add(icon);
      observer.observe(icon);
    } else {
      reveal(icon);
    }
  }

  visit(document.body, watch);
  new MutationObserver((records) => {
    for (const { addedNodes, removedNodes } of records) {
      for (const node of removedNodes) {
        visit(node, (icon) => {
          if (icon.isConnected || !watched.has(icon)) return;
          observer.unobserve(icon);
          watched.delete(icon);
        });
      }
      for (const node of addedNodes) visit(node, watch);
    }
  }).observe(document.body, { childList: true, subtree: true });
})();
