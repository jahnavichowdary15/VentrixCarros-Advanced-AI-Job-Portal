import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Port 3000 is already allowed by the backend's CORS list.
export default defineConfig({
  plugins: [react()],
  server: { port: 3000, strictPort: true },
  preview: { port: 3000 },
  // Some page styles contain hand-written CSS that a minifier could "repair" differently
  // from the browser, so CSS is shipped as written to keep the pages looking the same.
  build: { cssMinify: false },
});
