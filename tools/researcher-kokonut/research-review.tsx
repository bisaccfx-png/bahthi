import React from "react";
import type { Root } from "react-dom/client";
import { MessageSquareText, ReceiptText } from "lucide-react";
import FileUpload from "./vendor/file-upload";
import HoldButton from "./vendor/hold-button";
import { Mark, MarkerText } from "./vendor/marker-text";
import MorphPopover from "./vendor/morph-popover";
import NotificationStack from "./vendor/notification-stack";

type FollowupPreview = {
  id: string;
  title: string;
  orderCode?: string;
  category: string;
  time: string;
};

export type ReviewOptions = {
  uploadQr: (file: File) => Promise<void>;
  rejectReceipt: (id: string, reason: string) => Promise<void>;
  resolveFollowup: (id: string) => void;
  followups: FollowupPreview[];
  hideFollowupPreview: (id: string) => void;
};

const QR_TYPES = ["image/*"];

export function mountResearchReview(
  container: HTMLElement,
  createWidget: (host: HTMLElement | null) => Root | undefined,
  options?: ReviewOptions,
) {
  if (!options) return;

  const qr = container.querySelector<HTMLElement>("#researcher-qr-upload");
  createWidget(qr)?.render(
    <FileUpload
      className="researcher-qr-upload"
      acceptedFileTypes={QR_TYPES}
      maxFileSize={Infinity}
      maxFiles={1}
      multiple={false}
      allowCancel={false}
      onUpload={options.uploadQr}
    />,
  );

  for (const host of container.querySelectorAll<HTMLElement>("[data-reject-receipt]")) {
    const id = host.dataset.rejectReceipt ?? "";
    createWidget(host)?.render(
      <MorphPopover
        inline
        className="receipt-rejection"
        label="ارفض الوصل"
        placeholder="اكتب سبب رفض الوصل"
        sentLabel="انرفض الوصل"
        icon={<ReceiptText size={14} aria-hidden="true" />}
        onSubmit={reason => options.rejectReceipt(id, reason)}
      />,
    );
  }

  for (const host of container.querySelectorAll<HTMLElement>("[data-resolve-followup]")) {
    const id = host.dataset.resolveFollowup ?? "";
    createWidget(host)?.render(
      <HoldButton
        className="researcher-followup-hold"
        variant="green"
        holdDuration={850}
        resetAfter={1200}
        holdingLabel="استمر بالضغط"
        completeLabel="دا نغلق المتابعة…"
        onHoldComplete={() => options.resolveFollowup(id)}
        onClick={(event) => {
          if (event.detail === 0 && window.confirm("تريد تسكّر هالمتابعة؟")) options.resolveFollowup(id);
        }}
      >
        اضغط مطوّلًا للإغلاق
      </HoldButton>,
    );
  }

  const stack = container.querySelector<HTMLElement>("#researcher-followup-previews");
  if (stack) {
    createWidget(stack)?.render(
      <NotificationStack
        className="researcher-followup-stack"
        notifications={options.followups.map(item => ({
          id: item.id,
          app: item.category,
          title: item.title,
          body: [item.category, item.orderCode].filter(Boolean).join(" · "),
          time: item.time,
          icon: <MessageSquareText className="followup-preview-icon" size={18} aria-hidden="true" />,
          href: `#followup-${encodeURIComponent(item.id)}`,
        }))}
        onDismiss={options.hideFollowupPreview}
      />,
    );
  }

  const payout = container.querySelector<HTMLElement>("[data-payout-minimum]");
  if (payout) {
    createWidget(payout)?.render(
      <MarkerText as="span" className="payout-minimum-marker">
        <Mark type="highlight" color="var(--amber-tint)">
          <bdi>{payout.dataset.payoutMinimum}</bdi>
        </Mark>
      </MarkerText>,
    );
  }
}
