import React, { useEffect, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { ClipboardList, MessageSquareText, ReceiptText, RefreshCw, Search, Trash2 } from "lucide-react";
import AppleActivityCard from "./vendor/apple-activity-card";
import ParticleButton, { type ParticleButtonStatus } from "./vendor/particle-button";
import StackedEmptyState from "./vendor/stacked-empty-state";
import { StatusIsland, type IslandTask } from "./vendor/status-island";
import SwitchButton from "./vendor/switch-button";
import { mountWorkspaceActions, type WorkspaceActions } from "./workspace-actions";
import { mountResearchReview, type ReviewOptions } from "./research-review";

type Theme = "light" | "dark";
type SyncStatus = "connecting" | "connected" | "disconnected";

type WidgetOptions = {
  theme: Theme;
  changeTheme: (theme: Theme) => void;
  counts?: { all: number; completed: number; inProgress: number; awaitingPayment: number };
  refresh?: () => void;
  actions?: WorkspaceActions;
  review?: ReviewOptions;
};

const syncTasks: Record<SyncStatus, IslandTask> = {
  connecting: { id: "student", status: "running", label: "دا نربط بمنصة الطالب…" },
  connected: { id: "student", status: "done", label: "متصل بمنصة الطالب" },
  disconnected: { id: "student", status: "error", label: "انقطع الاتصال بمنصة الطالب" },
};

const refreshTasks: Partial<Record<ParticleButtonStatus, IslandTask>> = {
  pending: { id: "refresh", status: "running", label: "دا نحدّث بيانات اللوحة…" },
  success: { id: "refresh", status: "done", label: "تحدّثت البيانات." },
  error: { id: "refresh", status: "error", label: "تعذّر تحديث بعض البيانات" },
};

const emptyIcons = {
  orders: ClipboardList,
  search: Search,
  trash: Trash2,
  payments: ReceiptText,
  followups: MessageSquareText,
};

function ThemeSwitch({ initialTheme, changeTheme }: { initialTheme: Theme; changeTheme: WidgetOptions["changeTheme"] }) {
  const [theme, setTheme] = useState(initialTheme);
  return (
    <SwitchButton
      id="toggle-theme-btn"
      className="theme-btn"
      size="sm"
      showLabel={false}
      theme={theme}
      aria-label="الوضع الفاتح / الداكن"
      title="الوضع الفاتح / الداكن"
      onThemeChange={next => { setTheme(next); changeTheme(next); }}
    />
  );
}

const REFRESH_ICON = <RefreshCw size={14} aria-hidden="true" />;

function RefreshButton({ status, refresh, restoreFocus }: {
  status: ParticleButtonStatus;
  refresh: () => void;
  restoreFocus: boolean;
}) {
  useEffect(() => {
    if (restoreFocus) document.getElementById("refresh-data-btn")?.focus({ preventScroll: true });
  }, [restoreFocus]);
  return (
    <ParticleButton
      id="refresh-data-btn"
      className="btn btn-outline researcher-refresh"
      status={status}
      onClick={refresh}
      icon={REFRESH_ICON}
      pendingLabel="دا نحدّث البيانات…"
      successLabel="تحدّثت البيانات."
      errorLabel="تعذّر التحديث، جرّب مجددًا"
    >
      حدّث البيانات
    </ParticleButton>
  );
}

export function mountWorkspaceWidgets(container: HTMLElement, options: WidgetOptions) {
  const roots: Root[] = [];
  function createWidget(host: HTMLElement | null) {
    if (!host) return;
    const root = createRoot(host);
    roots.push(root);
    return root;
  }

  createWidget(container.querySelector("#researcher-theme"))?.render(
    <ThemeSwitch initialTheme={options.theme} changeTheme={options.changeTheme} />,
  );

  const refreshRoot = createWidget(container.querySelector("#researcher-refresh"));
  const syncHost = container.querySelector<HTMLElement>("#researcher-sync");
  const syncRoot = createWidget(syncHost);
  const { updateUpload } = mountWorkspaceActions(container, createWidget, options.actions);
  mountResearchReview(container, createWidget, options.review);

  for (const host of container.querySelectorAll<HTMLElement>("[data-researcher-empty]")) {
    const kind = host.dataset.researcherEmpty as keyof typeof emptyIcons;
    createWidget(host)?.render(
      <StackedEmptyState
        className="researcher-empty"
        icon={emptyIcons[kind]}
        title={host.dataset.emptyTitle}
        description={host.dataset.emptyDescription}
      />,
    );
  }

  if (options.counts) {
    const { all, completed, inProgress, awaitingPayment } = options.counts;
    createWidget(container.querySelector("#researcher-activity"))?.render(
      <AppleActivityCard
        title="حالات الطلبات"
        className="researcher-activity-card"
        activities={[
          { label: "مكتملة", color: "#10a882", colorEnd: "#37d4a5", size: 116, current: completed, target: all, unit: "طلب" },
          { label: "دا تنجهّز", color: "#367bea", colorEnd: "#70b8ff", size: 82, current: inProgress, target: all, unit: "طلب" },
          { label: "بانتظار الدفع", color: "#d28720", colorEnd: "#f0b45d", size: 48, current: awaitingPayment, target: all, unit: "طلب" },
        ]}
      />,
    );
  }

  return {
    updateUpload,
    updateStatus(connection: SyncStatus, refreshStatus: ParticleButtonStatus, restoreFocus = false) {
      if (options.refresh) {
        refreshRoot?.render(<RefreshButton status={refreshStatus} refresh={options.refresh} restoreFocus={restoreFocus} />);
      }
      const lastRefresh = refreshTasks[refreshStatus];
      const tasks = lastRefresh ? [lastRefresh, syncTasks[connection]] : [syncTasks[connection]];
      if (syncHost) syncHost.dataset.connection = connection;
      syncRoot?.render(<StatusIsland tasks={tasks} className="researcher-sync-island" />);
    },
    destroy() {
      for (const root of roots) root.unmount();
    },
  };
}
