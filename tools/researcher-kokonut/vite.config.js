import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig(({ mode }) => {
  const studentBook = mode === "pdf-book";
  const dueDatePicker = mode === "due-date-picker";
  const wordPreview = mode === "word-preview";
  const name = studentBook || dueDatePicker || wordPreview ? mode : "researcher-tools";
  const entry = wordPreview ? "./word-preview.ts" : `./${name}.tsx`;
  const vendorLicenses = wordPreview
    ? ["docx-preview/LICENSE", "html2canvas/LICENSE", "pdf-lib/LICENSE.md"]
        .map((license) => license + "\n" + readFileSync(path(`./node_modules/${license}`), "utf8")).join("\n")
    : `Kokonut UI ${studentBook ? "Page Flip" : dueDatePicker ? "Wheel Picker" : "Command Palette"}\n` + readFileSync(path("./LICENSE"), "utf8");

  return {
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
    plugins: wordPreview ? [] : [tailwindcss()],
    resolve: { alias: { "@/lib/utils": path("./utils.ts") } },
    build: {
      outDir: path(studentBook || dueDatePicker ? "../../student-mobile" : "../../researcher-desktop"),
      emptyOutDir: false,
      rolldownOptions: {
        output: { banner: "/*! " + vendorLicenses + "*/" },
      },
      lib: {
        entry: path(entry),
        formats: ["es"],
        fileName: () => `${name}.js`,
        cssFileName: name,
      },
    },
  };
});
