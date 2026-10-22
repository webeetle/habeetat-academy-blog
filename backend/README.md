# Backend del blog

API REST in **Node.js + Express**, collegate al database MySQL `blog` (gli script SQL sono in `database/`). Il server serve anche il frontend: tutto il blog risponde su un solo indirizzo.

Servono **Node.js 24** o più recente e **MySQL 8.4** acceso (come installarlo: [database/README.md](../database/README.md#installare-mysql)).

## Avvio

```bash
cd backend
npm install          # la prima volta: scarica Express e mysql2
cp .env.example .env # la prima volta: poi scrivi in .env la password di MySQL
npm run db:reset     # crea (o ricrea) il database blog con i dati di esempio
npm run dev          # avvia il server e lo riavvia a ogni modifica del codice
```

Su Windows, al posto di `cp` usa `copy .env.example .env`. Se l'utente `root` di MySQL non ha password, `.env` non serve.

Poi apri <http://localhost:3000>.

| Comando            | Cosa fa                                                         |
|--------------------|-----------------------------------------------------------------|
| `npm start`        | avvia il server                                                 |
| `npm run dev`      | avvia il server e lo riavvia quando modifichi un file           |
| `npm run db:reset` | riporta il database ai dati di esempio (anche a server acceso)  |

Se la porta 3000 è occupata: `PORT=3001 npm run dev` (su Windows PowerShell: `$env:PORT=3001; npm run dev`).

## Il file .env

Il backend si collega a MySQL con questi valori, che puoi cambiare in `backend/.env`:

| Variabile     | Predefinito | Cosa indica                    |
|---------------|-------------|--------------------------------|
| `DB_HOST`     | `localhost` | il computer dove gira MySQL    |
| `DB_PORT`     | `3306`      | la porta di MySQL              |
| `DB_USER`     | `root`      | l'utente                       |
| `DB_PASSWORD` | (vuota)     | la password dell'utente        |
| `DB_NAME`     | `blog`      | il nome del database           |

`.env` contiene la password, quindi **non va su Git** (è in `.gitignore`). Su Git va solo `.env.example`, senza password, come modello.

## Struttura

```
backend/
├── scripts/db-reset.js    npm run db:reset
├── src/
│   ├── server.js          avvio: apre il database e accende il server
│   ├── app.js             l'applicazione Express: middleware, rotte, errori
│   ├── config.js          porte, percorsi e connessione al database (legge .env)
│   ├── db.js              connessione a MySQL e transazioni
│   ├── posts.js           le query sugli articoli
│   ├── validation.js      il controllo dei dati in arrivo
│   ├── errors.js          errori con codice HTTP (400, 404)
│   ├── slug.js            titolo → slug
│   └── routes/            una rotta per ogni gruppo di API
│       ├── posts.js       /api/posts
│       ├── catalog.js     /api/categories, /api/tags
│       └── uploads.js     /api/uploads
├── uploads/               le immagini caricate dall'editor (non va su Git)
├── .env.example           il modello per .env
└── .env                   utente e password di MySQL (non va su Git)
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
