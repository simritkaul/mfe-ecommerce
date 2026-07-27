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
      name: "productsApp",
      filename: "remoteEntry.js",
      exposes: {
        "./ProductList": "./src/ProductList.tsx",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 3001,
    strictPort: true,
  },
  preview: {
    port: 3001,
    strictPort: true,
    headers: {
      "access-control-allow-origin": "*",
    },
  },
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
});
