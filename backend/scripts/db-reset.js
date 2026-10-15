// npm run db:reset — ricrea il database con i dati di esempio.
import { DB_PATH } from "../src/config.js";
import { resetDatabase } from "../src/db.js";

resetDatabase(DB_PATH);
console.log(`Database ricreato: ${DB_PATH}`);
