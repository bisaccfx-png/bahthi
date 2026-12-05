import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import PageFlip from "./components/kokonutui/page-flip";
import bookStyles from "./student-book.css?inline";

interface PdfPage {
  getViewport(options: { scale: number }): { width: number; height: number };
  render(options: {
    canvasContext: CanvasRenderingContext2D;
    viewport: ReturnType<PdfPage["getViewport"]>;
  }): { promise: Promise<void>; cancel(): void };
}

interface PdfDocument {
  numPages: number;
  getPage(number: number): Promise<PdfPage>;
}

async function renderPage(pdf: PdfDocument, number: number, watermark: string, signal: AbortSignal) {
  const page = await pdf.getPage(number);
  signal.throwIfAborted();

  const base = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale: 1440 / Math.max(base.width, base.height) });
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  const context = canvas.getContext("2d")!;
  const task = page.render({ canvasContext: context, viewport });
  const cancel = () => task.cancel();
  signal.addEventListener("abort", cancel, { once: true });
  try {
    await task.promise;
  } finally {
    signal.removeEventListener("abort", cancel);
  }

  context.translate(canvas.width / 2, canvas.height / 2);
  context.rotate(-Math.PI / 6);
  context.font = `700 ${Math.round(canvas.width * 0.033)}px "IBM Plex Sans Arabic", sans-serif`;
  context.fillStyle = "rgba(185, 28, 28, 0.32)";
  context.textAlign = "center";
  context.fillText(watermark, 0, 0, canvas.width * 0.94);
  return canvas;
}

function CanvasPage({ number, load }: { number: number; load: (number: number) => Promise<HTMLCanvasElement> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;
    load(number).then((image) => {
      const canvas = canvasRef.current;
      if (!active || !canvas) return;
      canvas.width = image.width;
      canvas.height = image.height;
      canvas.getContext("2d")!.drawImage(image, 0, 0);
      setStatus("ready");
    }).catch(() => {
      if (active) setStatus("failed");
    });
    return () => { active = false; };
  }, [load, number]);

  return (
    <div className="pdf-book-page" dir="rtl">
      <canvas ref={canvasRef} hidden={status !== "ready"} role="img" aria-label={`صفحة ${number} من البحث`} />
      {status !== "ready" && <span role="status">{status === "loading" ? "دا نحمّل الصفحة…" : "ما كدرنا نعرض هالصفحة."}</span>}
    </div>
  );
}

export function mountPdfBook(host: HTMLElement, pdf: PdfDocument, watermark: string, signal: AbortSignal) {
  // Isolate Tailwind utilities from the rest of the static student app.
  const shadow = host.shadowRoot || host.attachShadow({ mode: "open" });
  const stylesheet = document.createElement("style");
  stylesheet.textContent = bookStyles;
  const container = document.createElement("div");
  container.dir = "ltr";
  signal.throwIfAborted();
  shadow.replaceChildren(stylesheet, container);

  // A curl can show the same PDF page in two layers. Render it once and keep
  // only a few recently visited pages in memory.
  const cache = new Map<number, Promise<HTMLCanvasElement>>();
  const load = (number: number) => {
    let pending = cache.get(number);
    if (pending) {
      cache.delete(number);
    } else {
      pending = renderPage(pdf, number, watermark, signal).catch((error) => {
        cache.delete(number);
        throw error;
      });
    }
    cache.set(number, pending);
    if (cache.size > 8) cache.delete(cache.keys().next().value!);
    return pending;
  };

  const root = createRoot(container);
  root.render(
    <PageFlip
      pages={Array.from({ length: pdf.numPages }, (_, index) => (
        <CanvasPage key={index + 1} number={index + 1} load={load} />
      ))}
      labels={{
        previous: "الصفحة السابقة",
        next: "الصفحة التالية",
        count: (first, last, total) => `${first === last ? first : `${first}–${last}`} / ${total}`,
      }}
    />
  );
  return () => {
    root.unmount();
    cache.clear();
    shadow.replaceChildren();
  };
}
