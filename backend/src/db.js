// Connessione al database SQLite, con il modulo integrato in Node.js (node:sqlite).
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { DATABASE_DIR } from "./config.js";

export function openDatabase(file) {
  if (!existsSync(file)) {
    throw new Error(`Database non trovato (${file}). Crealo con: npm run db:reset`);
  }
  const db = new DatabaseSync(file);
  db.exec("PRAGMA foreign_keys = ON"); // SQLite controlla le chiavi esterne solo se glielo chiediamo
  return db;
}

/**
 * Ricrea tabelle e dati da database/schema.sql e database/seed.sql.
 * Non cancella il file (schema.sql fa già DROP TABLE): così funziona anche
 * mentre il server è acceso, senza doverlo riavviare.
 */
export function resetDatabase(file) {
  const db = new DatabaseSync(file);
  for (const script of ["schema.sql", "seed.sql"]) {
    db.exec(readFileSync(path.join(DATABASE_DIR, script), "utf8"));
  }
  db.close();
}

/** Esegue fn dentro una transazione: o va tutto a buon fine, o non cambia niente. */
export function transaction(db, fn) {
  db.exec("BEGIN");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}
