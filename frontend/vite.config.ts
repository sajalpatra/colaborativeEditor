import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
// https://vite.dev/config/
const monacoEditorApiPath = fileURLToPath(
  new URL(
    "./node_modules/monaco-editor/esm/vs/editor/editor.api.js",
    import.meta.url,
  ),
);

export default defineConfig({
  resolve: {
    alias: {
      "monaco-editor/esm/vs/editor/editor.api.js": monacoEditorApiPath,
      "monaco-editor/esm/vs/editor/editor.api": monacoEditorApiPath,
    },
  },
  plugins: [react(), tailwindcss()],
});
