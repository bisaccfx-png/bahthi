const paths = {
  calendar: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-2 5h18M8 3v4m8-4v4",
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
  if (name === "whatsapp") {
    return `<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.47 14.38c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.08-.8.38-.27.3-1.05 1.02-1.05 2.49s1.08 2.9 1.22 3.09c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35M12 21.8h0a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.72.98.99-3.62-.23-.37A9.79 9.79 0 0 1 12 2.2a9.8 9.8 0 0 1 0 19.6M20.34 3.66A11.72 11.72 0 0 0 12 0 12 12 0 0 0 1.62 18L0 24l6.15-1.61A12 12 0 0 0 24 12c0-3.2-1.3-6.16-3.66-8.34"/></svg>`;
  }
  return `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${paths[name]}"/></svg>`;
}

export function mountStaticIcons() {
  document.querySelectorAll("[data-icon]").forEach((element) => {
    element.innerHTML = icon(element.dataset.icon);
  });
}
