# Database del blog

Il database è **SQLite**: un unico file, `blog.db`, che non va nel repository. Ognuno lo crea sul proprio computer partendo dagli script SQL.

| File          | Contenuto                                                      |
|---------------|----------------------------------------------------------------|
| `schema.sql`  | le tabelle, con chiavi, vincoli e indici                       |
| `seed.sql`    | i dati di esempio: 10 categorie, 15 tag, 24 articoli           |
| `queries.sql` | una query per ogni pezzo del design, più i bonus               |

## Creare il database

Dalla cartella principale del progetto:

```bash
sqlite3 database/blog.db < database/schema.sql
sqlite3 database/blog.db < database/seed.sql
```

Per ripartire da zero basta rilanciare i due comandi: `schema.sql` cancella e ricrea le tabelle.

## Eseguire le query

```bash
sqlite3 -header -column database/blog.db < database/queries.sql
```

Oppure apri `blog.db` in VS Code con l'estensione SQLite Viewer, o entra nel terminale di SQLite con `sqlite3 database/blog.db` e incolla le query una alla volta (`.quit` per uscire).

## Diagramma E-R

```mermaid
erDiagram
    categories ||--o{ posts : "contiene"
    posts ||--o{ post_tags : "ha"
    tags ||--o{ post_tags : "è su"

    categories {
        INTEGER id PK
        TEXT slug UK
        TEXT name
        TEXT description
        INTEGER position
        TEXT color
    }
    posts {
        INTEGER id PK
        TEXT slug UK
        TEXT title
        TEXT excerpt
        TEXT content
        TEXT cover_image
        INTEGER category_id FK
        TEXT status
        INTEGER featured
        TEXT summary
        TEXT published_at
        TEXT created_at
        TEXT updated_at
    }
    tags {
        INTEGER id PK
        TEXT slug UK
        TEXT name
    }
    post_tags {
        INTEGER post_id PK, FK
        INTEGER tag_id PK, FK
    }
```

- Un articolo appartiene a **una** categoria; una categoria contiene **molti** articoli (uno-a-molti: la chiave esterna `category_id` sta in `posts`).
- Un articolo ha **molti** tag e un tag è su **molti** articoli (molti-a-molti: serve la tabella di collegamento `post_tags`).

## Da dove arriva ogni dato del design

| Nel Figma                       | Nel database                                         |
|---------------------------------|------------------------------------------------------|
| titolo, estratto, copertina     | `posts.title`, `posts.excerpt`, `posts.cover_image`  |
| testo dell'articolo             | `posts.content`, in Markdown                         |
| tag (le pillole)                | `tags` + `post_tags`                                 |
| topic (le card colorate)        | `categories`                                         |
| Bozza / Pubblicato / Archiviato | `posts.status`: `draft`, `published`, `archived`     |
| In evidenza                     | `posts.featured = 1`                                 |
| L'articolo in un minuto         | `posts.summary`, un array JSON di frasi              |
| data                            | `posts.published_at` (o `created_at` per le bozze)   |
| tempo di lettura ("7 min")      | non si salva: si calcola dal testo                   |
