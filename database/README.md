# Database del blog

Il database è **MySQL 8.4** e si chiama `blog`. Ognuno lo crea sul proprio computer partendo dagli script SQL.

| File          | Contenuto                                                      |
|---------------|----------------------------------------------------------------|
| `schema.sql`  | le tabelle, con chiavi, vincoli e indici                       |
| `seed.sql`    | i dati di esempio: 10 categorie, 15 tag, 24 articoli           |
| `queries.sql` | una query per ogni pezzo del design, più i bonus               |

## Installare MySQL

Serve **MySQL Community Server 8.4 LTS**:

- **Windows**: l'installer da <https://dev.mysql.com/downloads/installer/>. Durante l'installazione scegli la password dell'utente `root` e annotala.
- **macOS**: `brew install mysql@8.4`, poi `brew services start mysql@8.4`. L'utente `root` non ha password.
- **Linux**: `sudo apt install mysql-server`.

Per controllare che funzioni: `mysql -u root -p -e "SELECT VERSION()"` (se `root` non ha password, togli `-p`).

## Creare il database

Dalla cartella principale del progetto:

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS blog"
mysql -u root -p blog < database/schema.sql
mysql -u root -p blog < database/seed.sql
```

Per ripartire da zero basta rilanciare gli ultimi due comandi: `schema.sql` cancella e ricrea le tabelle.

Su Windows, in PowerShell il simbolo `<` non funziona: usa il **Prompt dei comandi** (cmd) o Git Bash, oppure entra in mysql e usa `source`: `mysql -u root -p blog`, poi `source database/schema.sql;`.

## Eseguire le query

```bash
mysql -u root -p --table blog < database/queries.sql
```

Oppure entra nel terminale di MySQL con `mysql -u root -p blog` e incolla le query una alla volta (`exit` per uscire). Se preferisci un'interfaccia grafica: **MySQL Workbench**, oppure in VS Code l'estensione **SQLTools** con il driver MySQL.

## Diagramma E-R

```mermaid
erDiagram
    categories ||--o{ posts : "contiene"
    posts ||--o{ post_tags : "ha"
    tags ||--o{ post_tags : "è su"

    categories {
        INT id PK
        VARCHAR slug UK
        VARCHAR name
        VARCHAR description
        INT position
        VARCHAR color
    }
    posts {
        INT id PK
        VARCHAR slug UK
        VARCHAR title
        TEXT excerpt
        MEDIUMTEXT content
        VARCHAR cover_image
        INT category_id FK
        VARCHAR status
        BOOLEAN featured
        JSON summary
        DATETIME published_at
        DATETIME created_at
        DATETIME updated_at
    }
    tags {
        INT id PK
        VARCHAR slug UK
        VARCHAR name
    }
    post_tags {
        INT post_id PK, FK
        INT tag_id PK, FK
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
| In evidenza                     | `posts.featured = TRUE`                              |
| L'articolo in un minuto         | `posts.summary`, un array JSON di frasi              |
| data                            | `posts.published_at` (o `created_at` per le bozze)   |
| tempo di lettura ("7 min")      | non si salva: si calcola dal testo                   |
