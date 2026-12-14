import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // Relative asset paths so the same build works on Flypod, GitHub Pages, etc.
  base: "./",
  plugins: [react()],
  server: {
    port: 5175,
    open: true,
  },
});
