import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Il backend del modulo Node.js. Se gira su un'altra porta: BACKEND_URL=http://localhost:3001 npm run dev
const backend = process.env.BACKEND_URL ?? "http://localhost:3000";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // "@frontend" è la cartella frontend/ dei moduli precedenti:
      // da lì riusiamo CSS, icone, api.js e utils.js, senza copiarli
      "@frontend": fileURLToPath(new URL("../frontend", import.meta.url)),
    },
  },
  server: {
    fs: { allow: [".."] }, // Vite può leggere anche i file fuori da frontend-react/
    // Le richieste che React non sa gestire vanno al backend Express
    proxy: {
      "/api": backend,
      "/uploads": backend,
      "/assets": backend, // le immagini degli articoli, es. assets/img/articoli/…
    },
  },
});
