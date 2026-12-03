import React from "react";
import { createRoot } from "react-dom/client";
import {
  ClipboardList, FileText, FolderOpen, MessageSquareText,
  ReceiptText, Trash2, UsersRound,
} from "lucide-react";
import ActionSearchBar, { type CommandItem } from "./action-search-bar";
import "./tools.css";

export { normalizeSearch } from "./action-search-bar";
export { mountWorkspaceWidgets } from "./workspace-widgets";

type Order = {
  id: string;
  order_code: string;
  title: string;
  student_names: string | string[];
  university?: string;
  whatsapp_phone?: string;
  referral_code_used?: string;
};

type Options = {
  orders: Order[];
  trash: boolean;
  navigate: (screen: "payments" | "partners" | "followups") => void;
  openOrder: (id: string) => void;
  showFolder: (folder: "all" | "trash", query?: string) => void;
};

export function mountResearcherTools(host: HTMLElement, options: Options) {
  const actions = [
    { id: "orders", label: "كل الطلبات", icon: <ClipboardList />, run: () => options.showFolder("all") },
    { id: "payments", label: "الدفع والباركود", icon: <ReceiptText />, run: () => options.navigate("payments") },
    { id: "partners", label: "الدعوات والسحب", icon: <UsersRound />, run: () => options.navigate("partners") },
    { id: "followups", label: "التعديلات والمتابعة", icon: <MessageSquareText />, run: () => options.navigate("followups") },
    { id: "trash", label: "المحذوفات", icon: <Trash2 />, run: () => options.showFolder("trash") },
  ];
  const runById = new Map(actions.map(({ id, run }) => [id, run]));
  const items: CommandItem[] = [
    ...actions.map(({ id, label, icon }) => ({ id, label, icon, group: "أدوات الباحث" })),
    ...options.orders.map(order => ({
      id: "order:" + order.id,
      label: order.order_code ? order.order_code + " · " + order.title : order.title,
      icon: <FileText />,
      group: "طلبات البحث",
      keywords: [order.student_names, order.university, order.whatsapp_phone, order.referral_code_used]
        .flat()
        .filter((value): value is string => typeof value === "string" && value.length > 0),
      searchOnly: true,
    })),
  ];

  const root = createRoot(host);
  root.render(
    <ActionSearchBar
      className="bahthi-tools"
      items={items}
      label={options.trash ? "البحث في المحذوفات وأدوات الباحث" : "البحث في الطلبات وأدوات الباحث"}
      placeholder={options.trash ? "دوّر بالمحذوفات…" : "دوّر على طلب أو أداة…"}
      shortcut
      queryAction={() => ({
        id: "filter",
        label: options.trash ? "عرض النتائج في المحذوفات" : "عرض النتائج في جدول الطلبات",
        icon: <FolderOpen />,
        group: "جدول الطلبات",
      })}
      onSelect={(item, _path, query) => {
        if (item.id === "filter") options.showFolder(options.trash ? "trash" : "all", query.trim());
        else if (item.id.startsWith("order:")) options.openOrder(item.id.slice(6));
        else runById.get(item.id)?.();
        const heading = document.querySelector<HTMLElement>("#app-root h1");
        if (heading) {
          heading.tabIndex = -1;
          heading.focus();
        }
      }}
    />,
  );
  return () => root.unmount();
}
