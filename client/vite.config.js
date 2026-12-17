import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  esbuild: { drop: ["console", "debugger"] },
  build: {
    assetsInlineLimit: 0,        // stops the base64 "basketball" chunk; images load as normal files
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler|@remix-run)\//.test(id)) return "react";
          if (/node_modules\/(redux|react-redux|@reduxjs|immer|reselect|redux-thunk)\//.test(id)) return "redux";
        },
      },
    },
  },
});