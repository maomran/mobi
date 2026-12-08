import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// A new id for every build. The app compares it with version.json on the
// server to notice when a newer version has been deployed.
const BUILD_ID = Date.now().toString(36);

const versionFile = (): Plugin => ({
  name: "version-file",
  apply: "build",
  generateBundle() {
    this.emitFile({ type: "asset", fileName: "version.json", source: JSON.stringify({ id: BUILD_ID }) });
  },
});

// Relative paths, so the app works at any GitHub Pages path (e.g. /mobi/).
export default defineConfig({
  base: "./",
  define: { __BUILD_ID__: JSON.stringify(BUILD_ID) },
  plugins: [react(), versionFile()],
});
