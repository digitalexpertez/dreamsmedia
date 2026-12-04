import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0",
    cors: true,
    port: 5174,
    strictPort: true,
    allowedHosts: [
      ".trycloudflare.com",
      "carmaker-hardhat-affidavit.ngrok-free.dev",
      "hybrid-overture-blurred.ngrok-free.dev",
    ],
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
