import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  plugins: [tailwindcss()],
  build: {
    outDir: fileURLToPath(new URL("../../researcher-desktop", import.meta.url)),
    emptyOutDir: false,
    rolldownOptions: {
      output: {
        banner: "/*! Kokonut UI Command Palette\n" + readFileSync(new URL("./LICENSE", import.meta.url), "utf8") + "*/",
      },
    },
    lib: {
      entry: fileURLToPath(new URL("./researcher-tools.tsx", import.meta.url)),
      formats: ["es"],
      fileName: () => "researcher-tools.js",
      cssFileName: "researcher-tools",
    },
  },
});
