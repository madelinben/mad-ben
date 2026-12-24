import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

// GitHub Pages PR preview only (see .github/workflows/preview.yml): a static SPA build under a
// sub-path, no Worker. The production Cloudflare build ignores these.
declare const process: { env: { PREVIEW_BASE?: string } };
const PREVIEW_BASE = process.env.PREVIEW_BASE;

export default defineConfig({
  base: PREVIEW_BASE ?? "/",
  server: { port: 3000, host: true, allowedHosts: [".mad-ben.dev"] }, // dev only
  plugins: [
    PREVIEW_BASE ? null : cloudflare({ viteEnvironment: { name: "ssr" } }),
    tanstackStart(
      PREVIEW_BASE
        ? { spa: { enabled: true, prerender: { outputPath: "/index.html" } } }
        : undefined,
    ),
    viteReact(),
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
  ],
});
