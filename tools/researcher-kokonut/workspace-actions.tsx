import React from "react";
import type { Root } from "react-dom/client";
import { BellRing, ClipboardCheck, Copy, ReceiptText } from "lucide-react";
import CommandButton from "./vendor/command-button";
import GradientButton from "./vendor/gradient-button";
import Loader from "./vendor/loader";
import ScrollIndex from "./vendor/scroll-index";
import SmoothTab from "./vendor/smooth-tab";

type ReceiptFilter = "all" | "pending";
type UploadFormat = "word" | "pdf";

export type WorkspaceActions = {
  copyCode: (button: HTMLButtonElement, code: string) => void;
  notify: (button: HTMLButtonElement) => void;
  receipts: { value: ReceiptFilter; show: (filter: ReceiptFilter) => void };
};

const COPY_ICON = <Copy size={14} aria-hidden="true" />;
const BELL_ICON = <BellRing size={17} aria-hidden="true" />;

export function mountWorkspaceActions(
  container: HTMLElement,
  createWidget: (host: HTMLElement | null) => Root | undefined,
  options?: WorkspaceActions,
) {
  const headingIndex = container.querySelector<HTMLElement>("#researcher-order-index");
  if (headingIndex) {
    createWidget(headingIndex)?.render(
      <ScrollIndex externalContentId="researcher-order-sections" selector="[data-order-section]" />,
    );
  }

  const copy = container.querySelector<HTMLElement>("[data-copy-order-code]");
  if (copy && options) {
    const code = copy.dataset.copyOrderCode ?? "";
    createWidget(copy)?.render(
      <CommandButton
        id="copy-order-code"
        shortcut="alt+c"
        className="researcher-copy-command"
        aria-label={`انسخ رقم الطلب ${code}`}
        onClick={event => options.copyCode(event.currentTarget, code)}
      >
        {COPY_ICON}
        <bdi dir="ltr" translate="no">{code}</bdi>
      </CommandButton>,
    );
  }

  const notify = container.querySelector<HTMLElement>("#researcher-notify");
  if (notify && options) {
    createWidget(notify)?.render(
      <GradientButton
        id="notify-ready-btn"
        className="researcher-notify-button"
        disabled={notify.dataset.disabled === "true"}
        icon={BELL_ICON}
        onClick={event => options.notify(event.currentTarget)}
      >
        {notify.dataset.notifyLabel}
      </GradientButton>,
    );
  }

  const receiptTabs = container.querySelector<HTMLElement>("#researcher-receipt-tabs");
  if (receiptTabs && options) {
    createWidget(receiptTabs)?.render(
      <SmoothTab
        items={[
          { id: "all", title: `الكل (${receiptTabs.dataset.allCount})`, icon: ReceiptText },
          { id: "pending", title: `تحتاج مراجعة (${receiptTabs.dataset.pendingCount})`, icon: ClipboardCheck },
        ]}
        defaultTabId={options.receipts.value}
        externalPanelId="researcher-receipt-results"
        direction="rtl"
        label="تصفية الوصولات"
        activeColor="receipt-active-background"
        activeTextColor="receipt-active-text"
        className="receipt-tabs"
        onChange={id => options.receipts.show(id === "pending" ? "pending" : "all")}
      />,
    );
  }

  const uploadRoots = new Map<UploadFormat, { host: HTMLElement; root: Root }>();
  for (const format of ["word", "pdf"] as const) {
    const host = container.querySelector<HTMLElement>(`#researcher-upload-${format}`);
    if (!host) continue;
    const root = createWidget(host);
    if (root) uploadRoots.set(format, { host, root });
  }

  return {
    updateUpload(format: UploadFormat, busy: boolean) {
      const slot = uploadRoots.get(format);
      if (!slot) return;
      const input = container.querySelector<HTMLInputElement>(`#upload-${format}-input`);
      if (input) input.disabled = busy;
      slot.host.closest(".upload-slot")?.setAttribute("aria-busy", String(busy));
      slot.root.render(busy ? (
        <Loader
          size="sm"
          className="researcher-upload-progress"
          title={format === "word" ? "دا نرفع ملف Word…" : "دا نرفع PDF للتسليم والمعاينة…"}
          subtitle=""
        />
      ) : null);
    },
  };
}
