import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import type { Plugin } from "vite";

// Inline the (small) main stylesheet into index.html so it no longer blocks rendering.
function inlineCss(): Plugin {
  return {
    name: "inline-css",
    enforce: "post",
    apply: "build",
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const html = bundle["index.html"];

        if (!html || html.type !== "asset") {
          return;
        }

        let source = String(html.source);

        for (const [fileName, chunk] of Object.entries(bundle)) {
          if (chunk.type !== "asset" || !fileName.endsWith(".css")) continue;

          const css = String(chunk.source);
          const linkPattern = new RegExp(
            `<link[^>]*rel="stylesheet"[^>]*href="[^"]*${fileName.split("/").pop()}"[^>]*>`,
          );

          if (css.length < 100_000 && linkPattern.test(source)) {
            source = source.replace(linkPattern, () => `<style>${css}</style>`);
            delete bundle[fileName];
          }
        }

        html.source = source;
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), inlineCss()],
  build: {
    sourcemap: true,
  },
  base: "/abdullah-portfolio/",
  resolve: {
    alias: {
      "@Assets": path.resolve(__dirname, "./src/assets"),
      "@Components": path.resolve(__dirname, "./src/components"),
      "@Layouts": path.resolve(__dirname, "./src/layouts"),
      "@Pages": path.resolve(__dirname, "./src/pages"),
      "@Hooks": path.resolve(__dirname, "./src/hooks"),
      "@Utils": path.resolve(__dirname, "./src/utils"),
      "@Data": path.resolve(__dirname, "./src/data"),
      "@Context": path.resolve(__dirname, "./src/context"),
      "@Types": path.resolve(__dirname, "./src/types"),
      "@Services": path.resolve(__dirname, "./src/services"),
      "@Styles": path.resolve(__dirname, "./src/styles"),
      "@Locales": path.resolve(__dirname, "./src/locales"),
      "@I18n": path.resolve(__dirname, "./src/i18n"),

      "@": path.resolve(__dirname, "./src"),
    },
  },
});
