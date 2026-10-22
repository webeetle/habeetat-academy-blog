// npm run db:reset — ricrea il database con i dati di esempio.
import { DB_CONFIG } from "../src/config.js";
import { resetDatabase } from "../src/db.js";

try {
  await resetDatabase(DB_CONFIG);
  console.log(`Database ricreato: ${DB_CONFIG.database} su ${DB_CONFIG.host}:${DB_CONFIG.port}`);
} catch (error) {
  console.error(`Non riesco a ricreare il database: ${error.message}`);
  console.error("Controlla che MySQL sia acceso e che utente e password in backend/.env siano giusti.");
  process.exit(1);
}
