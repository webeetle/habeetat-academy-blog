# Modulo 03 — Database

> **Proposta da validare con il docente.** I task sono ricavati dal Figma e dal programma dell'Academy: il docente li adatta alle proprie lezioni. La soluzione di riferimento è già pronta nella branch indicata qui sotto.

|                   |                                                              |
|-------------------|--------------------------------------------------------------|
| Docente           | Rosario Esposito                                             |
| Lezioni           | lun 16, mer 18, ven 20, lun 23, mer 25, ven 27 nov           |
| Si parte da       | `modulo/03-database`                                         |
| La soluzione è in | `modulo/04-javascript`                                       |

## Cosa trovi già nel progetto

Le pagine statiche del blog (soluzione del modulo 02).

## Obiettivo

Progettare il database del blog e scrivere **una query per ogni parte del design**.

Proposta: **SQLite**. Il database è un singolo file, non serve installare un server; si usa da terminale (`sqlite3`) o da VS Code con l'estensione SQLite Viewer.

## Task

### Base

- [ ] Partendo da [cosa mostra ogni schermata](../design/README.md#cosa-mostra-ogni-schermata), elenca le informazioni da salvare e raggruppale in entità.
- [ ] Disegna il diagramma E-R: articoli, categorie, tag e la relazione molti-a-molti tra articoli e tag.
- [ ] `database/schema.sql`: le tabelle, con chiavi primarie ed esterne, `NOT NULL`, `UNIQUE` sullo slug, `CHECK` sullo stato (`draft`, `published`, `archived`) e valori predefiniti.
- [ ] `database/seed.sql`: le categorie (Generale, Git & Bash, HTML & CSS, Database & SQL, JavaScript, Node.js, React, UI/UX, Human Skills, Testing), i tag e 24 articoli in stati diversi, come nella schermata Gestione post.
- [ ] `database/queries.sql`: una query per ogni pezzo del design, con un commento che dice quale.
  1. L'articolo in evidenza.
  2. I 3 articoli pubblicati più recenti.
  3. I topic con il numero di articoli pubblicati (`LEFT JOIN`, `GROUP BY`, `COUNT`).
  4. L'archivio: ricerca nel titolo (`LIKE`), filtro per tag, ordinamento, 6 risultati alla volta (`LIMIT`, `OFFSET`).
  5. Un articolo a partire dallo slug, con la sua categoria e i suoi tag.
  6. 3 articoli suggeriti: stessa categoria o tag in comune, escluso quello aperto.
  7. La tabella di Gestione post, con filtri per categoria e stato, e il totale per "Mostrando 6 di 24 post".
  8. Creare una bozza, modificarla, pubblicarla, archiviarla, eliminarla.

### Bonus

- [ ] Indici sulle colonne usate nei filtri, confrontando i piani di esecuzione con `EXPLAIN QUERY PLAN`.
- [ ] Una transazione che crea un articolo insieme ai suoi tag.
- [ ] Una vista `published_posts`.
- [ ] Esportare gli articoli in JSON con le funzioni JSON di SQLite: tornerà utile nel modulo JavaScript.

## È fatto quando

- Questi comandi girano senza errori:
  ```bash
  sqlite3 database/blog.db < database/schema.sql
  sqlite3 database/blog.db < database/seed.sql
  ```
- Ogni query di `queries.sql` restituisce quello che mostra il Figma.

Il file `blog.db` **non** va nel repository (è in `.gitignore`): chiunque lo ricrea con gli script.

## Non serve ancora

Collegare il database alle pagine: succede nel modulo Node.js.
