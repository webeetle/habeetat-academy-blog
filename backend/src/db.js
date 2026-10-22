// Connessione al database MySQL, con la libreria mysql2.
// Tutte le operazioni sono asincrone: si aspetta la risposta del server con await.
import { readFile } from "node:fs/promises";
import path from "node:path";
import mysql from "mysql2/promise";
import { DATABASE_DIR } from "./config.js";

/**
 * Un "pool" tiene aperte alcune connessioni e le riusa: ogni richiesta HTTP
 * ne prende una libera invece di aprirne una nuova ogni volta.
 */
export async function openDatabase(config) {
  const db = mysql.createPool({
    ...config,
    timezone: "Z", // le date nel database sono in UTC
  });
  try {
    await db.query("SELECT 1 FROM posts LIMIT 1"); // il database risponde e ha le tabelle?
  } catch (error) {
    await db.end();
    throw new Error(
      `Non riesco a usare il database "${config.database}": ${error.message || error.code}\n` +
        "Controlla che MySQL sia acceso, che utente e password in backend/.env siano giusti " +
        "e di aver creato il database con: npm run db:reset",
    );
  }
  return db;
}

/**
 * Crea il database se non esiste, poi ricrea tabelle e dati da
 * database/schema.sql e database/seed.sql. Funziona anche mentre il server
 * è acceso: schema.sql fa già DROP TABLE.
 */
export async function resetDatabase({ database, ...config }) {
  // multipleStatements: un file .sql contiene tanti comandi separati da ;
  const connection = await mysql.createConnection({ ...config, multipleStatements: true });
  try {
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\``);
    await connection.query(`USE \`${database}\``);
    for (const script of ["schema.sql", "seed.sql"]) {
      await connection.query(await readFile(path.join(DATABASE_DIR, script), "utf8"));
    }
  } finally {
    await connection.end();
  }
}

/**
 * Esegue fn dentro una transazione: o va tutto a buon fine, o non cambia niente.
 * Tutti i comandi della transazione devono passare dalla stessa connessione,
 * quella che fn riceve come parametro.
 */
export async function transaction(db, fn) {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const result = await fn(connection);
    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release(); // la connessione torna libera nel pool
  }
}
