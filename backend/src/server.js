// Punto di avvio: apre il database e mette in ascolto il server.
import { createApp } from "./app.js";
import { DB_PATH, PORT } from "./config.js";
import { openDatabase } from "./db.js";

try {
  const db = openDatabase(DB_PATH);
  createApp(db).listen(PORT, () => {
    console.log(`Blog pronto su http://localhost:${PORT}`);
  });
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
