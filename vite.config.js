import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Ensure SPA fallback: all routes serve index.html
  appType: "spa",
  server: {
    historyApiFallback: true,
  },
  preview: {
    historyApiFallback: true,
  },
});
