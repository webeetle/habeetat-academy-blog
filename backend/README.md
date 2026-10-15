# Backend del blog

API REST in **Node.js + Express**, collegate al database SQLite di `database/`. Il server serve anche il frontend: tutto il blog risponde su un solo indirizzo.

Serve **Node.js 24** o più recente (per il modulo integrato `node:sqlite`).

## Avvio

```bash
cd backend
npm install          # la prima volta: scarica Express
npm run db:reset     # crea (o ricrea) il database con i dati di esempio
npm run dev          # avvia il server e lo riavvia a ogni modifica del codice
```

Poi apri <http://localhost:3000>.

| Comando            | Cosa fa                                                         |
|--------------------|-----------------------------------------------------------------|
| `npm start`        | avvia il server                                                 |
| `npm run dev`      | avvia il server e lo riavvia quando modifichi un file           |
| `npm run db:reset` | riporta il database ai dati di esempio (anche a server acceso)  |

Se la porta 3000 è occupata: `PORT=3001 npm run dev` (su Windows PowerShell: `$env:PORT=3001; npm run dev`).

## Struttura

```
backend/
├── scripts/db-reset.js    npm run db:reset
├── src/
│   ├── server.js          avvio: apre il database e accende il server
│   ├── app.js             l'applicazione Express: middleware, rotte, errori
│   ├── config.js          porte e percorsi
│   ├── db.js              connessione a SQLite e transazioni
│   ├── posts.js           le query sugli articoli
│   ├── validation.js      il controllo dei dati in arrivo
│   ├── errors.js          errori con codice HTTP (400, 404)
│   ├── slug.js            titolo → slug
│   └── routes/            una rotta per ogni gruppo di API
│       ├── posts.js       /api/posts
│       ├── catalog.js     /api/categories, /api/tags
│       └── uploads.js     /api/uploads
└── uploads/               le immagini caricate dall'editor (non va su Git)
```

Le API sono descritte in [docs/architettura.md](../docs/architettura.md#api-rest-modulo-05).

## Provare le API dal terminale

```bash
curl "http://localhost:3000/api/posts?tag=css&limit=2"
curl http://localhost:3000/api/posts/lean-ux-discovery
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title": "Prova dal terminale", "tags": ["Bash"]}'
```

In VS Code puoi usare anche l'estensione REST Client o Thunder Client.
