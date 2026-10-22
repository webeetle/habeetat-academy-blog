# Modulo 05 — Node.js

> **Proposta da validare con il docente.** I task sono ricavati dal Figma e dal programma dell'Academy: il docente li adatta alle proprie lezioni. La soluzione di riferimento è già pronta nella branch indicata qui sotto.

|                   |                                                                   |
|-------------------|-------------------------------------------------------------------|
| Docente           | Angelo Capozzi                                                    |
| Lezioni           | lun 14, mer 16, ven 18 dic · lun 11, mer 13, ven 15 gen           |
| Si parte da       | `modulo/05-nodejs`                                                |
| La soluzione è in | `modulo/06-react`                                                 |

## Cosa trovi già nel progetto

- Il frontend dinamico con i dati finti (modulo 04).
- Schema, dati di esempio e query del database (modulo 03).

## Obiettivo

Costruire le **API REST** del blog con Node.js ed Express, collegate al database MySQL `blog`, e collegarci il frontend.

Il modulo è diviso dalle vacanze di Natale. Una possibile divisione: a dicembre i fondamenti di Node.js applicati al progetto (npm, moduli, filesystem, lo script che crea il database); a gennaio Express, le API e il collegamento con il frontend.

## Task

### Base

- [ ] `backend/`: progetto npm (`npm init`), dipendenze e script `start` e `dev` (`node --watch`).
- [ ] Script `npm run db:reset`: legge `database/schema.sql` e `database/seed.sql` con il modulo `fs` e ricrea il database (creandolo, se non c'è).
- [ ] Connessione a MySQL con la libreria `mysql2` (la versione `mysql2/promise`, da usare con `async`/`await`). Utente e password in un file `.env`, che non va su Git.
- [ ] Le API in lettura descritte in [architettura](../architettura.md#api-rest-modulo-05), con ricerca, filtri e paginazione.
- [ ] Le API in scrittura (crea, modifica, cambia stato, elimina), con validazione dei dati (errore 400) e articolo non trovato (errore 404).
- [ ] Express serve anche la cartella `frontend/`: tutto il blog risponde su `http://localhost:3000`.
- [ ] Riscrivi `frontend/js/api.js` usando `fetch`: stesse funzioni, stessi parametri, stesse risposte.

### Bonus

- [ ] Caricamento dell'immagine di copertina (`POST /api/uploads`), salvata in `backend/uploads/`. Si può fare con `express.raw`, senza librerie in più.
- [ ] "L'articolo in un minuto" generato dall'API di un modello di intelligenza artificiale, con la chiave salvata in un file `.env`.
- [ ] Protezione delle API di scrittura con una password letta da `.env`.
- [ ] Un middleware scritto da te che registra ogni richiesta (metodo, URL, tempo di risposta).

## È fatto quando

- Con `npm run db:reset` e `npm start` in `backend/`, il blog funziona su `http://localhost:3000` con i dati del database.
- Un articolo creato dall'editor c'è ancora dopo aver riavviato il server.
- `GET /api/posts?tag=css&limit=2` restituisce JSON nella forma descritta in [architettura](../architettura.md#forma-dei-dati).

## Non serve ancora

React e i test automatici: arrivano nei moduli successivi, e useranno queste API.
