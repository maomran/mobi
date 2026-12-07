import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative paths, so the app works at any GitHub Pages path (e.g. /hanyu/).
export default defineConfig({
  base: "./",
  plugins: [react()],
});
