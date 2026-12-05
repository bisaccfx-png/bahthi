import { useState } from "react";
import { createRoot } from "react-dom/client";
import WheelPicker, { type WheelColumn } from "./components/kokonutui/wheel-picker";
import wheelStyles from "./student-wheel.css?inline";

type DateSelection = { day: string; month: string; year: string };

const monthName = new Intl.DateTimeFormat("ar-IQ", { month: "long", calendar: "gregory", timeZone: "UTC" });
const pad = (value: number) => String(value).padStart(2, "0");
const months = Array.from({ length: 12 }, (_, index) => ({
  value: pad(index + 1),
  label: monthName.format(new Date(Date.UTC(2024, index, 1))),
}));

function dateOptions(first: number, last: number, format: (value: number) => string) {
  return Array.from({ length: last - first + 1 }, (_, index) => {
    const value = format(first + index);
    return { value, label: value };
  });
}

function daysInMonth({ year, month }: DateSelection) {
  const date = new Date(0);
  date.setUTCFullYear(Number(year), Number(month), 0);
  return date.getUTCDate();
}

function DateWheel({ initial, onChange }: { initial: DateSelection; onChange: (date: string) => void }) {
  const [value, setValue] = useState(initial);
  const year = Number(initial.year);
  const columns: WheelColumn[] = [
    { id: "day", label: "اليوم", options: dateOptions(1, daysInMonth(value), pad), className: "w-14" },
    { id: "month", label: "الشهر", options: months, className: "w-28" },
    { id: "year", label: "السنة", options: dateOptions(Math.max(1, year - 100), year + 100, value => String(value).padStart(4, "0")), className: "w-16" },
  ];
  return (
    <WheelPicker
      label="موعد التسليم"
      className="due-date-wheel"
      columns={columns}
      value={value}
      onValueChange={({ day, month, year }) => {
        const selection = { day, month, year };
        selection.day = pad(Math.min(Number(day), daysInMonth(selection)));
        setValue(selection);
        onChange(`${year}-${month}-${selection.day}`);
      }}
    />
  );
}

export function mountDueDatePicker(host: HTMLElement, date: string, onChange: (date: string) => void) {
  const today = new Date();
  const [year, month, day] = (date || `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`).split("-");
  const shadow = host.shadowRoot || host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = wheelStyles;
  const mount = document.createElement("div");
  shadow.replaceChildren(style, mount);
  const root = createRoot(mount);
  onChange(`${year}-${month}-${day}`);
  root.render(<DateWheel initial={{ year, month, day }} onChange={onChange} />);
  return () => root.unmount();
}
