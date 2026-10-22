// Percorsi e impostazioni del server, in un solo posto.
// Si possono cambiare con le variabili d'ambiente, ad esempio:
//   PORT=4000 npm start
// oppure, una volta per tutte, nel file backend/.env (copia .env.example).
import { existsSync } from "node:fs";
import path from "node:path";

const backendDir = path.resolve(import.meta.dirname, "..");
const rootDir = path.resolve(backendDir, "..");

// Le variabili di .env si aggiungono a quelle d'ambiente, senza sostituirle
const envFile = path.join(backendDir, ".env");
if (existsSync(envFile)) process.loadEnvFile(envFile);

export const PORT = Number(process.env.PORT ?? 3000);
export const DATABASE_DIR = path.join(rootDir, "database");
export const FRONTEND_DIR = path.join(rootDir, "frontend");
export const UPLOADS_DIR = process.env.UPLOADS_DIR ?? path.join(backendDir, "uploads");

// La connessione a MySQL. La password non va mai scritta nel codice: sta in .env
export const DB_CONFIG = {
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER ?? "root",
  password: process.env.DB_PASSWORD ?? "",
  database: process.env.DB_NAME ?? "blog",
};
