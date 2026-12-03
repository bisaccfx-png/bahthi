const paths = {
  "arrow-down": "M12 4v16m-6-6 6 6 6-6",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 20a2 2 0 0 0 4 0",
  camera: "M8 5 6 8H3v12h18V8h-3l-2-3ZM15 14a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  check: "m5 12 4 4L19 6",
  "check-circle": "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM8 12l3 3 5-6",
  "check-double": "m2 12 4 4L16 6m-5 9 1 1L22 6",
  "chevron-back": "m9 18 6-6-6-6",
  "chevron-next": "m15 18-6-6 6-6",
  circle: "M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2",
  close: "m6 6 12 12M18 6 6 18",
  coins: "M15 8a6 4 0 1 1-12 0 6 4 0 0 1 12 0ZM3 8v4c0 2.2 2.7 4 6 4m6-5c3.3 0 6 1.8 6 4s-2.7 4-6 4-6-1.8-6-4 2.7-4 6-4Zm-6 4v3c0 2.2 2.7 4 6 4s6-1.8 6-4v-3",
  document: "M13 3H5v18h14V9Zm0 0v6h6M8 13h8m-8 4h8",
  "document-add": "M13 3H5v18h14V9Zm0 0v6h6m-10 6h6m-3-3v6",
  documents: "M9 3h7l4 4v11H9Zm7 0v4h4M5 7H4v15h12v-1M12 11h5m-5 3h5",
  download: "M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5",
  edit: "m14 5 5 5m-13 3L17 2l5 5-11 11-6 1ZM4 22h16",
  "graduation-cap": "m2 9 10-5 10 5-10 5Zm4 2v5c3 3 9 3 12 0v-5m4-2v7",
  home: "m3 10 9-7 9 7v11h-6v-7H9v7H3Z",
  link: "M10 13a4 4 0 0 0 5.7 0l4.2-4.2a4 4 0 0 0-5.7-5.7L12 5.3m2 5.7a4 4 0 0 0-5.7 0l-4.2 4.2a4 4 0 0 0 5.7 5.7l2.2-2.2",
  lock: "M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Zm2 0V7a4 4 0 0 1 8 0v3m-4 4v3",
  paperclip: "m9 14 6-6a2 2 0 0 1 3 3l-8 8a4 4 0 0 1-6-6l9-9a6 6 0 0 1 8 8l-8 8",
  plus: "M12 5v14M5 12h14",
  "rotate-card": "M20 7v5h-5M4 17v-5h5m10.5-1a8 8 0 0 0-14-4m-1 6a8 8 0 0 0 14 4",
  share: "M12 15V3m-4 4 4-4 4 4M6 11H4v10h16V11h-2",
  sparkle: "M12 2c1.5 6 4 8.5 10 10-6 1.5-8.5 4-10 10-1.5-6-4-8.5-10-10 6-1.5 8.5-4 10-10Z",
  star: "m12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.6l6.2-.9Z",
  upload: "M12 16V4m-4 4 4-4 4 4M4 16v5h16v-5",
  warning: "M12 3 2 21h20L12 3Zm0 7v4m0 3v.1",
};

export function icon(name) {
  return `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${paths[name]}"/></svg>`;
}

export function drawIcon(ctx, name, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.strokeStyle = ctx.fillStyle;
  ctx.lineWidth = 1.8;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke(new Path2D(paths[name]));
  ctx.restore();
}

export function mountStaticIcons() {
  document.querySelectorAll("[data-icon]").forEach((element) => {
    element.innerHTML = icon(element.dataset.icon);
  });
}
