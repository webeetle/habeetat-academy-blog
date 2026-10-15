// Percorsi e impostazioni del server, in un solo posto.
// Si possono cambiare con le variabili d'ambiente, ad esempio:
//   PORT=4000 npm start
import path from "node:path";

const backendDir = path.resolve(import.meta.dirname, "..");
const rootDir = path.resolve(backendDir, "..");

export const PORT = Number(process.env.PORT ?? 3000);
export const DATABASE_DIR = path.join(rootDir, "database");
export const DB_PATH = process.env.DB_PATH ?? path.join(DATABASE_DIR, "blog.db");
export const FRONTEND_DIR = path.join(rootDir, "frontend");
export const UPLOADS_DIR = process.env.UPLOADS_DIR ?? path.join(backendDir, "uploads");
