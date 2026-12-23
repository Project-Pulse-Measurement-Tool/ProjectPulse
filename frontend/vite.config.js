import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// On Vercel the app is served from /. A local build is served by Django under /static/.
// The dev server proxies /api to Django.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === "build" && !process.env.VERCEL ? "/static/" : "/",
  server: { port: 5173, proxy: { "/api": "http://127.0.0.1:8000" } },
}));
