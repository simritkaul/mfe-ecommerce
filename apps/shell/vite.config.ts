import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federationPlugin from "@originjs/vite-plugin-federation";

// Handle CommonJS / ESM default export type discrepancy
const federation = (federationPlugin as any).default || federationPlugin;

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "shell",
      remotes: {
        productsApp: "http://localhost:3001/assets/remoteEntry.js",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 3000,
    strictPort: true,
  },
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
});
