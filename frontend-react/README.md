# Frontend React del blog

Le 5 schermate del Figma riscritte in **React**, a componenti, con le API del backend del modulo Node.js.

## Avvio

Servono due terminali: uno per il backend, uno per React.

```bash
# terminale 1: il backend (modulo 05)
cd backend
npm install
npm run db:reset
npm run dev

# terminale 2: React
cd frontend-react
npm install
npm run dev
```

Poi apri <http://localhost:5173>.

Durante lo sviluppo Vite gira sulla porta 5173 e inoltra al backend (porta 3000) le richieste a `/api`, `/uploads` e `/assets`: lo trovi in `vite.config.js`. Se il backend usa un'altra porta: `BACKEND_URL=http://localhost:3001 npm run dev`.

| Comando           | Cosa fa                                            |
|-------------------|----------------------------------------------------|
| `npm run dev`     | avvia il server di sviluppo                        |
| `npm run build`   | crea la versione ottimizzata in `dist/`            |
| `npm run lint`    | controlla il codice con Oxlint                     |

## Cosa riusiamo dai moduli precedenti

In `vite.config.js` l'alias `@frontend` punta alla cartella `frontend/`. Da lì React prende, senza copiarli:

- gli stili: `tokens.css` e `style.css` del modulo HTML & CSS (le classi sono le stesse);
- le icone e i loghi di `frontend/assets/`;
- `api.js` del modulo Node.js e `utils.js` del modulo JavaScript, che non dipendono dalla pagina.

Cambia solo il modo di costruire l'interfaccia: componenti React al posto delle stringhe HTML di `components.js`.

## Struttura

```
src/
├── main.jsx               punto di partenza: router e stili
├── App.jsx                le rotte
├── pages/                 una pagina per ogni schermata del Figma
│   ├── HomePage.jsx       /
│   ├── ArticlePage.jsx    /articoli/:slug
│   ├── AdminPage.jsx      /gestione
│   ├── EditorPage.jsx     /gestione/nuovo e /gestione/:slug
│   └── NotFoundPage.jsx   tutto il resto
├── components/            i componenti del design system
│   ├── Layout.jsx, Sidebar.jsx, Footer.jsx
│   ├── Button.jsx, Panel.jsx, Badges.jsx
│   ├── PostCard.jsx, FeaturedPost.jsx, TopicTile.jsx, ListTile.jsx
│   ├── Archive.jsx        ricerca, filtri e "Carica altri articoli"
│   ├── TagEditor.jsx, AutoTextarea.jsx, Markdown.jsx, Pagination.jsx
│   └── PostParts.jsx      PostMeta, Cover, Message
├── hooks/
│   ├── useApi.js          caricamento dati con stato di caricamento ed errore
│   └── useDebouncedValue.js
└── lib/
    ├── api.js             riesporta frontend/js/api.js
    └── utils.js           date, tempo di lettura, percorsi delle immagini
```
