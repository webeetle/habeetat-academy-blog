// Punto di avvio: apre il database e mette in ascolto il server.
import { createApp } from "./app.js";
import { DB_CONFIG, PORT } from "./config.js";
import { openDatabase } from "./db.js";

try {
  const db = await openDatabase(DB_CONFIG);
  createApp(db).listen(PORT, () => {
    console.log(`Blog pronto su http://localhost:${PORT} (database: ${DB_CONFIG.database})`);
  });
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
