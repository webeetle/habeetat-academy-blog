# Architettura: come si collegano i moduli

Questo documento è la "colla" tra i moduli: descrive le pagine, la forma dei dati e le API che più moduli usano. Se un modulo lo rispetta, il modulo successivo può partire senza riscrivere quello che c'è.

## Il percorso in una figura

```
 Moduli 02 + 04                       Modulo 05                          Modulo 06
┌────────────────────────────┐       ┌───────────────────────────┐       ┌──────────────────────────┐
│ frontend/                  │       │ backend/                  │       │ frontend-react/          │
│  pagine HTML + CSS         │       │  Node.js + Express        │       │  React + Vite            │
│  js/pagine → js/api.js ────┼──────▶│  /api/...  ──▶  SQLite ◀──┼───────┼── componenti → /api/...  │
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
| Modifica articolo   | `editor.html?id=…`            | `/gestione/:id`               |

## Forma dei dati

Questi sono gli oggetti JSON che girano tra `api.js`, il backend e React. Nel database (modulo 03) le tabelle possono essere diverse: è il backend a tradurle in questa forma.

### Articolo (`Post`)

```json
{
  "id": 1,
  "slug": "lean-ux-discovery",
  "title": "Lean UX Discovery: dare un nome alla scoperta",
  "excerpt": "Forse alcune metodologie non ci insegnano nuovi modi di lavorare. Ci aiutano semplicemente a dare un nome a quelli che abbiamo già.",
  "content": "## Lorem ipsum\n\nLorem ipsum dolor sit amet…",
  "coverImage": "assets/img/articoli/workshop-tavolo.jpg",
  "category": { "id": 2, "slug": "ui-ux", "name": "UI/UX" },
  "tags": [
    { "id": 1, "slug": "ux", "name": "UX" },
    { "id": 2, "slug": "metodologia", "name": "Metodologia" }
  ],
  "status": "published",
  "featured": true,
  "summary": [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Proin luctus dictum mauris, ut imperdiet odio accumsan vel."
  ],
  "publishedAt": "2026-09-17T09:00:00.000Z",
  "createdAt": "2026-09-10T15:30:00.000Z",
  "updatedAt": "2026-09-17T09:00:00.000Z"
}
```

| Campo        | Note                                                                                       |
|--------------|--------------------------------------------------------------------------------------------|
| `slug`       | unico, usato negli URL. Si ricava dal titolo.                                              |
| `content`    | testo in **Markdown** (titoli, paragrafi, immagini, citazioni).                            |
| `coverImage` | percorso **relativo** (senza `/` iniziale), così funziona sia con Live Server sia con Express. |
| `status`     | `draft` (Bozza), `published` (Pubblicato) o `archived` (Archiviato).                       |
| `featured`   | l'articolo "In evidenza" in home. Uno solo alla volta.                                     |
| `summary`    | i punti di "L'articolo in un minuto". Possono mancare (array vuoto).                       |
| `publishedAt`| `null` finché l'articolo è una bozza.                                                      |

La **data** ("17 settembre 2026") e il **tempo di lettura** ("7 min") non si salvano: si calcolano nel frontend da `publishedAt` e `content`.

### Categoria (`Category`), i "topic"

```json
{ "id": 3, "slug": "git-bash", "name": "Git & Bash", "description": "Versionare il codice e lavorare da riga di comando.", "position": 1, "color": "teal", "postCount": 4 }
```

Un articolo ha **una** categoria; quella predefinita è "Generale". `color` è il nome di un token (`teal`, `secondary`, `tertiary`, `amber`). `postCount` conta solo gli articoli pubblicati.

### Tag (`Tag`)

```json
{ "id": 1, "slug": "ux", "name": "UX" }
```

Un articolo ha **zero o più** tag. I filtri dell'archivio (Git, Bash, Html, CSS…) sono tag.

### Ciclo di vita di un articolo

```
          Pubblica              Archivia
 Bozza ───────────▶ Pubblicato ───────────▶ Archiviato
 (draft)            (published)             (archived)
```

Da qualsiasi stato si può modificare o eliminare. Dall'editor si può anche cambiare stato con il menu "Stato". Nel sito pubblico compaiono solo gli articoli `published`.

## API REST (modulo 05)

Tutte le risposte sono JSON. Gli errori hanno la forma `{ "error": "messaggio leggibile" }`.

| Metodo   | URL                              | Uso nel design                         | Risposta              |
|----------|----------------------------------|----------------------------------------|-----------------------|
| `GET`    | `/api/posts`                     | archivio, recenti, gestione            | `{ items, total }`    |
| `GET`    | `/api/posts/featured`            | "In evidenza"                          | `Post`                |
| `GET`    | `/api/posts/:slug`               | pagina articolo                        | `Post`                |
| `GET`    | `/api/posts/:slug/suggested`     | "Articoli suggeriti" (3)               | `Post[]`              |
| `POST`   | `/api/posts`                     | editor: Salva un nuovo articolo        | `Post` (201)          |
| `PUT`    | `/api/posts/:id`                 | editor: Salva le modifiche             | `Post`                |
| `PATCH`  | `/api/posts/:id/status`          | Pubblica / Archivia                    | `Post`                |
| `DELETE` | `/api/posts/:id`                 | Elimina                                | 204                   |
| `GET`    | `/api/categories`                | "Sfoglia topic", menu Categoria        | `Category[]`          |
| `GET`    | `/api/tags`                      | filtri dell'archivio, tag nell'editor  | `Tag[]`               |

Parametri di `GET /api/posts` (tutti facoltativi):

| Parametro  | Esempio            | Significato                                                      |
|------------|--------------------|------------------------------------------------------------------|
| `q`        | `q=git`            | cerca nel titolo                                                 |
| `tag`      | `tag=css`          | solo articoli con quel tag                                       |
| `category` | `category=react`   | solo articoli di quella categoria                                |
| `status`   | `status=all`       | `published` (predefinito), `draft`, `archived`, `all` per la gestione |
| `sort`     | `sort=oldest`      | `recent` (predefinito), `oldest`, `title`                        |
| `limit`    | `limit=6`          | quanti articoli (predefinito 6)                                  |
| `offset`   | `offset=6`         | da dove partire: "Carica altri articoli" e paginazione           |

`total` è il numero totale di risultati con quei filtri: serve per "Mostrando 6 di 24 post" e per sapere quando nascondere "Carica altri articoli".

### Funzioni di `frontend/js/api.js`

Le stesse operazioni delle API, come funzioni `async` (moduli 04 e 05):

```js
getPosts({ q, tag, category, status, sort, limit, offset })  // → { items, total }
getFeaturedPost()                                             // → Post
getPost(slug)                                                 // → Post | null
getSuggestedPosts(slug)                                       // → Post[]
createPost(data)                                              // → Post
updatePost(id, data)                                          // → Post
setPostStatus(id, status)                                     // → Post
deletePost(id)                                                // → void
getCategories()                                               // → Category[]
getTags()                                                     // → Tag[]
```

## Scelte tecniche proposte

Sono le scelte che tengono insieme il percorso. Ognuna va confermata dal docente del modulo interessato.

| Scelta                    | Proposta                              | Perché                                                         | Da confermare con |
|---------------------------|---------------------------------------|----------------------------------------------------------------|-------------------|
| Database                  | SQLite                                | è un file: niente server da installare sui portatili           | Database, Node.js |
| Formato del contenuto     | Markdown                              | nell'editor basta una `textarea`; si converte in HTML con una libreria (`marked`, `react-markdown`) | JavaScript, React |
| Versione di Node.js       | 24 LTS                                | include `node:sqlite`, quindi nessuna dipendenza nativa da compilare | Node.js           |
| Server web                | Express, che serve anche `frontend/`  | un solo indirizzo (`http://localhost:3000`), nessun problema di CORS | Node.js           |
| Build React               | Vite, con proxy di `/api` verso Express | standard attuale, avvio immediato                             | React             |
| Test end-to-end           | Playwright, scenari Gherkin in italiano | supporta Gherkin e gira su tutti i sistemi operativi          | Testing           |
| Autenticazione            | nessuna (bonus del modulo 05)         | il design non prevede un login                                 | Node.js           |
