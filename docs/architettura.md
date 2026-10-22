# Architettura: come si collegano i moduli

Questo documento è la "colla" tra i moduli: descrive le pagine, la forma dei dati e le API che più moduli usano. Se un modulo lo rispetta, il modulo successivo può partire senza riscrivere quello che c'è.

## Il percorso in una figura

```
 Moduli 02 + 04                       Modulo 05                          Modulo 06
┌────────────────────────────┐       ┌───────────────────────────┐       ┌──────────────────────────┐
│ frontend/                  │       │ backend/                  │       │ frontend-react/          │
│  pagine HTML + CSS         │       │  Node.js + Express        │       │  React + Vite            │
│  js/pagine → js/api.js ────┼──────▶│  /api/...  ──▶  MySQL  ◀──┼───────┼── componenti → /api/...  │
│              (modulo 04:   │ fetch │            database/*.sql │ fetch │                          │
│               js/data.js)  │       │            (modulo 03)    │       │                          │
└────────────────────────────┘       └───────────────────────────┘       └──────────────────────────┘
                                   Modulo 07: tests/ verifica tutto quanto
```

Il punto chiave è `frontend/js/api.js`:

- nel **modulo 04** le sue funzioni leggono i dati finti da `js/data.js` (e salvano in `localStorage`);
- nel **modulo 05** le stesse funzioni, con gli stessi nomi e parametri, chiamano le API con `fetch`.

Le pagine non sanno da dove arrivano i dati, quindi passare al backend vero cambia un solo file. Per questo le funzioni di `api.js` sono `async` fin dal modulo 04.

## Pagine

| Schermata Figma     | `frontend/` (moduli 02–05)    | `frontend-react/` (modulo 06) |
|---------------------|-------------------------------|-------------------------------|
| Home del blog       | `index.html`                  | `/`                           |
| Articolo            | `articolo.html?slug=…`        | `/articoli/:slug`             |
| Gestione post       | `gestione.html`               | `/gestione`                   |
| Nuovo articolo      | `editor.html`                 | `/gestione/nuovo`             |
| Modifica articolo   | `editor.html?slug=…`          | `/gestione/:slug`             |

## Forma dei dati

Questi sono gli oggetti JSON che girano tra `api.js`, il backend e React. Nel database (modulo 03) le tabelle sono diverse: è il backend a tradurle in questa forma.

### Articolo (`Post`)

```json
{
  "id": 1,
  "slug": "lean-ux-discovery",
  "title": "Lean UX Discovery: dare un nome alla scoperta",
  "excerpt": "Forse alcune metodologie non ci insegnano nuovi modi di lavorare. Ci aiutano semplicemente a dare un nome a quelli che abbiamo già.",
  "content": "## Lorem ipsum\n\nLorem ipsum dolor sit amet…",
  "coverImage": "assets/img/articoli/workshop-tavolo.jpg",
  "category": { "id": 7, "slug": "ui-ux", "name": "UI/UX" },
  "tags": [
    { "id": 11, "slug": "ux", "name": "UX" },
    { "id": 12, "slug": "metodologia", "name": "Metodologia" }
  ],
  "status": "published",
  "featured": true,
  "summary": [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Proin luctus dictum mauris, ut imperdiet odio accumsan vel."
  ],
  "publishedAt": "2026-09-17T07:00:00.000Z",
  "createdAt": "2026-09-10T14:30:00.000Z",
  "updatedAt": "2026-09-17T07:00:00.000Z"
}
```

| Campo        | Note                                                                                       |
|--------------|--------------------------------------------------------------------------------------------|
| `slug`       | unico, usato negli URL. Si ricava dal titolo alla creazione e **non cambia più**, così i link restano validi anche se il titolo viene modificato. |
| `content`    | testo in **Markdown** (titoli, paragrafi, liste, immagini, citazioni, codice).             |
| `coverImage` | percorso **relativo** (senza `/` iniziale), così funziona sia con Live Server sia con Express. Può essere `null`. |
| `status`     | `draft` (Bozza), `published` (Pubblicato) o `archived` (Archiviato).                       |
| `featured`   | l'articolo "In evidenza" in home. Uno solo alla volta.                                     |
| `summary`    | i punti di "L'articolo in un minuto". Se l'array è vuoto il box non si mostra.             |
| `publishedAt`| `null` finché l'articolo non viene pubblicato la prima volta.                              |

La **data** ("17 settembre 2026") e il **tempo di lettura** ("7 min") non si salvano: si calcolano nel frontend. La data mostrata è `publishedAt`, oppure `createdAt` per le bozze.

### Categoria (`Category`), i "topic"

```json
{ "id": 1, "slug": "git-bash", "name": "Git & Bash", "description": "Versionare il codice e lavorare da riga di comando.", "position": 1, "color": "teal", "postCount": 4 }
```

Un articolo ha **una** categoria; quella predefinita è "Generale". `position` dà l'ordine (e il numero "01", "02"… nelle card dei topic). `color` è il nome di un token (`teal`, `secondary`, `tertiary`, `amber`). `postCount` conta solo gli articoli pubblicati.

### Tag (`Tag`)

```json
{ "id": 11, "slug": "ux", "name": "UX" }
```

Un articolo ha **zero o più** tag. I filtri dell'archivio (Git, Bash, HTML, CSS…) sono tag.

### Dati in ingresso (creare e modificare)

Per creare o modificare un articolo si invia un oggetto più semplice: categoria e tag si indicano per slug e per nome.

```json
{
  "title": "Lean UX Discovery: dare un nome alla scoperta",
  "excerpt": "Forse alcune metodologie…",
  "content": "## Lorem ipsum\n\n…",
  "coverImage": "assets/img/articoli/workshop-tavolo.jpg",
  "category": "ui-ux",
  "tags": ["UX", "Metodologia"],
  "status": "draft"
}
```

- `title` è obbligatorio (massimo 120 caratteri).
- Per **pubblicare** servono anche `excerpt` e `content`.
- `category` è facoltativa: se manca si usa `generale`.
- I `tags` che non esistono ancora vengono creati.

### Ciclo di vita di un articolo

```
          Pubblica              Archivia
 Bozza ───────────▶ Pubblicato ───────────▶ Archiviato
 (draft)            (published)    ◀─────── (archived)
                                    Pubblica
```

Da qualsiasi stato si può modificare o eliminare. Dall'editor si può anche cambiare stato con il menu "Stato". Nel sito pubblico compaiono solo gli articoli `published`.

## API REST (modulo 05)

Tutte le risposte sono JSON. Gli errori hanno la forma `{ "error": "messaggio leggibile" }` con codice 400 (dati non validi) o 404 (non trovato).

| Metodo   | URL                              | Uso nel design                         | Risposta              |
|----------|----------------------------------|----------------------------------------|-----------------------|
| `GET`    | `/api/posts`                     | in evidenza, recenti, archivio, gestione | `{ items, total }`  |
| `GET`    | `/api/posts/:slug`               | pagina articolo, editor                | `Post`                |
| `GET`    | `/api/posts/:slug/suggested`     | "Articoli suggeriti" (3)               | `Post[]`              |
| `POST`   | `/api/posts`                     | editor: Salva un nuovo articolo        | `Post` (201)          |
| `PUT`    | `/api/posts/:slug`               | editor: Salva le modifiche             | `Post`                |
| `PATCH`  | `/api/posts/:slug/status`        | Pubblica / Archivia                    | `Post`                |
| `DELETE` | `/api/posts/:slug`               | Elimina                                | 204, senza corpo      |
| `GET`    | `/api/categories`                | "Sfoglia topic", menu Categoria        | `Category[]`          |
| `GET`    | `/api/tags`                      | filtri dell'archivio, tag nell'editor  | `Tag[]`               |
| `POST`   | `/api/uploads`                   | editor: immagine di copertina          | `{ url }` (201)       |

Parametri di `GET /api/posts` (tutti facoltativi):

| Parametro  | Esempio            | Significato                                                      |
|------------|--------------------|------------------------------------------------------------------|
| `q`        | `q=git`            | cerca nel titolo                                                 |
| `tag`      | `tag=css`          | solo articoli con quel tag (slug)                                |
| `category` | `category=react`   | solo articoli di quella categoria (slug)                         |
| `status`   | `status=all`       | `published` (predefinito), `draft`, `archived`, `all` per la gestione |
| `featured` | `featured=true`    | solo l'articolo in evidenza                                      |
| `sort`     | `sort=oldest`      | `recent` (predefinito), `oldest`, `title`                        |
| `limit`    | `limit=6`          | quanti articoli (predefinito 6, massimo 50)                      |
| `offset`   | `offset=6`         | da dove partire: "Carica altri articoli" e paginazione           |

`total` è il numero totale di risultati con quei filtri: serve per "Mostrando 6 di 24 post" e per sapere quando nascondere "Carica altri articoli". L'ordinamento per data usa `publishedAt`, oppure `createdAt` per le bozze.

`PATCH /api/posts/:slug/status` riceve `{ "status": "published" }`. `POST /api/uploads` riceve il file dell'immagine così com'è (`Content-Type: image/jpeg`, `image/png` o `image/webp`, massimo 5 MB) e risponde con il percorso da usare come `coverImage`.

### Funzioni di `frontend/js/api.js`

Le stesse operazioni delle API, come funzioni `async` (moduli 04 e 05):

```js
getPosts({ q, tag, category, status, featured, sort, limit, offset })  // → { items, total }
getFeaturedPost()                     // → Post | null
getPost(slug)                         // → Post | null
getSuggestedPosts(slug)               // → Post[]
createPost(data)                      // → Post
updatePost(slug, data)                // → Post
setPostStatus(slug, status)           // → Post
deletePost(slug)                      // → void
getCategories()                       // → Category[]
getTags()                             // → Tag[]
uploadImage(file)                     // → "percorso/immagine.jpg"
```

Le funzioni di scrittura lanciano un errore (`throw new Error("messaggio")`) se i dati non sono validi: le pagine lo mostrano all'utente.

## Scelte tecniche

| Scelta                    | Scelta fatta                          | Perché                                                         |
|---------------------------|---------------------------------------|----------------------------------------------------------------|
| Database                  | MySQL 8.4 LTS, database `blog`        | un server di database come nei progetti reali; si installa una volta sui portatili |
| Connessione da Node.js    | `mysql2` (versione con le Promise)    | si usa con `async`/`await`; utente e password stanno in `backend/.env` |
| Formato del contenuto     | Markdown                              | nell'editor basta una `textarea`; si converte in HTML con una libreria (`marked`, `react-markdown`) |
| Versione di Node.js       | 24 LTS                                | la LTS attuale; legge da sola il file `.env` (`process.loadEnvFile`) |
| Server web                | Express 5, che serve anche `frontend/` | un solo indirizzo (`http://localhost:3000`), nessun problema di CORS |
| Build React               | Vite, con proxy di `/api` verso Express | standard attuale, avvio immediato                             |
| Test end-to-end           | Playwright + playwright-bdd, scenari Gherkin in italiano | Gherkin eseguibile, gira su tutti i sistemi operativi |
| Autenticazione            | nessuna                               | il design non prevede un login                                 |
