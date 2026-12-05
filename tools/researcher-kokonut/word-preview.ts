import { renderAsync } from "docx-preview";
import html2canvas from "html2canvas";
import { PDFDocument } from "pdf-lib";

const pxToPoint = 0.75;

export async function createWordPreview(file: File) {
  const frame = document.createElement("iframe");
  frame.setAttribute("sandbox", "allow-same-origin");
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;
  Object.assign(frame.style, { position: "fixed", left: "-2000px", top: "0", width: "1200px", height: "1400px", border: "0" });
  frame.srcdoc = `<!doctype html>
    <meta http-equiv="Content-Security-Policy"
      content="default-src 'none'; img-src data: blob:; font-src data: blob:; style-src 'unsafe-inline'">
    <body style="margin:0;color:black;background:white"></body>`;

  try {
    await new Promise<void>((resolve) => {
      frame.addEventListener("load", () => resolve(), { once: true });
      document.body.append(frame);
    });
    const doc = frame.contentDocument!;
    await renderAsync(file, doc.body, doc.head, {
      className: "word-preview",
      breakPages: true,
      ignoreLastRenderedPageBreak: false,
      inWrapper: false,
      renderAltChunks: false,
      useBase64URL: true,
    });
    const sections = [...doc.body.querySelectorAll<HTMLElement>("section.word-preview")];
    if (!sections.length) throw new Error("Word preview has no pages");
    await doc.fonts.ready;
    await Promise.all([...doc.images].map((image) => image.decode().catch(() => {})));

    const pdf = await PDFDocument.create();
    for (const section of sections) {
      const width = Math.ceil(section.getBoundingClientRect().width);
      const fullHeight = section.scrollHeight;
      const minHeight = Math.ceil(parseFloat(frame.contentWindow!.getComputedStyle(section).minHeight));
      const pageHeight = minHeight > 0 ? minHeight : Math.ceil(width * 1.414);
      if (!width || !fullHeight || !pageHeight) throw new Error("Word preview has invalid dimensions");
      for (let y = 0; y < fullHeight; y += pageHeight) {
        const height = Math.min(pageHeight, fullHeight - y);
        const canvas = await html2canvas(section, {
          y,
          width,
          height,
          scale: Math.min(1.5, 1800 / Math.max(width, pageHeight)),
          logging: false,
          backgroundColor: "#ffffff",
        });
        const image = await pdf.embedJpg(canvas.toDataURL("image/jpeg", 0.85));
        const page = pdf.addPage([width * pxToPoint, pageHeight * pxToPoint]);
        page.drawImage(image, { x: 0, y: (pageHeight - height) * pxToPoint, width: width * pxToPoint, height: height * pxToPoint });
      }
    }
    return new Blob([await pdf.save()], { type: "application/pdf" });
  } finally {
    frame.remove();
  }
}
