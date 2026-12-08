const paths = {
  "arrow-next": "M20 12H4m6-6-6 6 6 6",
  "chevron-next": "m15 18-6-6 6-6",
  check: "m5 12 4 4L19 6",
  circle: "M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  "circle-dot": "M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-1v2",
  close: "m6 6 12 12M18 6 6 18",
  coins: "M15 8a6 4 0 1 1-12 0 6 4 0 0 1 12 0ZM3 8v4c0 2.2 2.7 4 6 4m6-5c3.3 0 6 1.8 6 4s-2.7 4-6 4-6-1.8-6-4 2.7-4 6-4Zm-6 4v3c0 2.2 2.7 4 6 4s6-1.8 6-4v-3",
  command: "M9 7V6a2 2 0 1 0-2 2h10a2 2 0 1 0-2-2v12a2 2 0 1 0 2-2H7a2 2 0 1 0 2 2Z",
  copy: "M9 9h12v12H9zM15 9V3H3v12h6",
  "credit-card": "M3 5h18v14H3ZM3 10h18M7 15h4",
  document: "M13 3H5v18h14V9Zm0 0v6h6M8 13h8m-8 4h8",
  download: "M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5",
  edit: "m14 5 5 5m-13 3L17 2l5 5-11 11-6 1ZM4 22h16",
  error: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 7v6m0 4v.01",
  folder: "M3 5h6l2 3h10v12H3Z",
  "folder-open": "M4 20V5h5l2 3h9v3M4 20l3-9h15l-3 9Z",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10v.01",
  layers: "m12 3 9 4.5-9 4.5-9-4.5L12 3ZM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5",
  lock: "M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Zm2 0V7a4 4 0 0 1 8 0v3m-4 4v3",
  moon: "M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12Z",
  plus: "M12 5v14M5 12h14",
  refresh: "M20 7v5h-5M4 17v-5h5m10.5-1a8 8 0 0 0-14-4m-1 6a8 8 0 0 0 14 4",
  sparkle: "M12 2c1.5 6 4 8.5 10 10-6 1.5-8.5 4-10 10-1.5-6-4-8.5-10-10 6-1.5 8.5-4 10-10Z",
  spinner: "M21 12a9 9 0 1 0-9 9",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-4-10v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19m0-14-1.4 1.4M6.4 17.6 5 19",
  upload: "M12 16V4m-4 4 4-4 4 4M4 16v5h16v-5",
  warning: "M12 3 2 21h20L12 3Zm0 7v4m0 3v.01",
};

export function icon(name, className = "ui-icon") {
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${paths[name]}"/></svg>`;
}
