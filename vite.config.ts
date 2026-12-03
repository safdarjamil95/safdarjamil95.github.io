import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { blogPages } from "./build/blog";

export default defineConfig({
  plugins: [react(), blogPages()],
  base: "./",
  build: {
    rollupOptions: {
      input: ["index.html", "research/index.html", "publications/index.html", "blog/index.html", "cv/index.html"],
      output: {
        assetFileNames: ({ names }) =>
          names.some((name) => /^Safdar_Jamil_(Academic_CV|Industry_Resume)\.pdf$/.test(name))
            ? "assets/pdf/[name][extname]"
            : "assets/[name]-[hash][extname]",
      },
    },
  },
});
