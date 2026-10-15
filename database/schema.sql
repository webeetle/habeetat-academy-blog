-- =============================================================================
-- Schema del database del blog di Habeetat Academy (SQLite)
--
-- Per creare il database da zero:
--   sqlite3 database/blog.db < database/schema.sql
--   sqlite3 database/blog.db < database/seed.sql
-- =============================================================================

-- SQLite controlla le chiavi esterne solo se glielo chiediamo, a ogni connessione
PRAGMA foreign_keys = ON;

-- Si riparte sempre da zero: prima le tabelle che dipendono dalle altre
DROP TABLE IF EXISTS post_tags;
DROP TABLE IF EXISTS posts;
DROP TABLE IF EXISTS tags;
DROP TABLE IF EXISTS categories;


-- I "topic" del blog. Ogni articolo appartiene a UNA categoria.
CREATE TABLE categories (
  id          INTEGER PRIMARY KEY,
  slug        TEXT    NOT NULL UNIQUE,
  name        TEXT    NOT NULL,
  description TEXT    NOT NULL DEFAULT '',
  position    INTEGER NOT NULL,                 -- ordine e numero nelle card ("01", "02"…)
  color       TEXT    NOT NULL DEFAULT 'teal'
              CHECK (color IN ('teal', 'secondary', 'tertiary', 'amber'))
);


-- I tag, usati dai filtri dell'archivio. Un articolo può averne tanti.
CREATE TABLE tags (
  id   INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL
);


CREATE TABLE posts (
  id           INTEGER PRIMARY KEY,
  slug         TEXT    NOT NULL UNIQUE,          -- usato negli URL
  title        TEXT    NOT NULL,
  excerpt      TEXT    NOT NULL DEFAULT '',
  content      TEXT    NOT NULL DEFAULT '',      -- testo in Markdown
  cover_image  TEXT,                             -- percorso dell'immagine, può mancare
  category_id  INTEGER NOT NULL REFERENCES categories (id),
  status       TEXT    NOT NULL DEFAULT 'draft'
               CHECK (status IN ('draft', 'published', 'archived')),
  featured     INTEGER NOT NULL DEFAULT 0
               CHECK (featured IN (0, 1)),       -- SQLite non ha il tipo booleano
  summary      TEXT    NOT NULL DEFAULT '[]'     -- "L'articolo in un minuto": un array JSON di frasi
               CHECK (json_valid(summary)),
  published_at TEXT,                             -- data ISO 8601, NULL finché è una bozza
  created_at   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);


-- Relazione molti-a-molti tra articoli e tag.
-- ON DELETE CASCADE: se elimino un articolo, spariscono anche i suoi collegamenti.
CREATE TABLE post_tags (
  post_id INTEGER NOT NULL REFERENCES posts (id) ON DELETE CASCADE,
  tag_id  INTEGER NOT NULL REFERENCES tags (id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);


-- Bonus: indici sulle colonne usate più spesso nei filtri e negli ordinamenti.
-- Prova le query con EXPLAIN QUERY PLAN prima e dopo averli creati.
CREATE INDEX posts_status_date ON posts (status, published_at);
CREATE INDEX posts_category ON posts (category_id);
CREATE INDEX post_tags_tag ON post_tags (tag_id);
