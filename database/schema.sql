-- =============================================================================
-- Schema del database del blog di Habeetat Academy (MySQL 8.4)
--
-- Per creare il database da zero:
--   mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS blog"
--   mysql -u root -p blog < database/schema.sql
--   mysql -u root -p blog < database/seed.sql
-- =============================================================================

-- Si riparte sempre da zero: prima le tabelle che dipendono dalle altre
DROP TABLE IF EXISTS post_tags;
DROP TABLE IF EXISTS posts;
DROP TABLE IF EXISTS tags;
DROP TABLE IF EXISTS categories;


-- I "topic" del blog. Ogni articolo appartiene a UNA categoria.
CREATE TABLE categories (
  id          INT          NOT NULL AUTO_INCREMENT PRIMARY KEY,
  slug        VARCHAR(50)  NOT NULL UNIQUE,
  name        VARCHAR(50)  NOT NULL,
  description VARCHAR(255) NOT NULL DEFAULT '',
  position    INT          NOT NULL,              -- ordine e numero nelle card ("01", "02"…)
  color       VARCHAR(20)  NOT NULL DEFAULT 'teal'
              CHECK (color IN ('teal', 'secondary', 'tertiary', 'amber'))
);


-- I tag, usati dai filtri dell'archivio. Un articolo può averne tanti.
CREATE TABLE tags (
  id   INT         NOT NULL AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(50) NOT NULL
);


CREATE TABLE posts (
  id           INT          NOT NULL AUTO_INCREMENT PRIMARY KEY,
  slug         VARCHAR(150) NOT NULL UNIQUE,      -- usato negli URL
  title        VARCHAR(150) NOT NULL,
  excerpt      TEXT         NOT NULL DEFAULT (''),  -- i testi lunghi (TEXT) vogliono il default tra parentesi
  content      MEDIUMTEXT   NOT NULL DEFAULT (''),  -- testo in Markdown: TEXT si ferma a 64 KB, MEDIUMTEXT a 16 MB
  cover_image  VARCHAR(255),                      -- percorso dell'immagine, può mancare
  category_id  INT          NOT NULL,
  status       VARCHAR(20)  NOT NULL DEFAULT 'draft'
               CHECK (status IN ('draft', 'published', 'archived')),
  featured     BOOLEAN      NOT NULL DEFAULT FALSE, -- in MySQL BOOLEAN è un numero: FALSE = 0, TRUE = 1
  summary      JSON         NOT NULL DEFAULT (JSON_ARRAY()), -- "L'articolo in un minuto": un array di frasi
  published_at DATETIME(3),                       -- data e ora in UTC, NULL finché è una bozza
  created_at   DATETIME(3)  NOT NULL DEFAULT (UTC_TIMESTAMP(3)), -- (3) = con i millesimi di secondo
  updated_at   DATETIME(3)  NOT NULL DEFAULT (UTC_TIMESTAMP(3)),
  FOREIGN KEY (category_id) REFERENCES categories (id)
);


-- Relazione molti-a-molti tra articoli e tag.
-- ON DELETE CASCADE: se elimino un articolo, spariscono anche i suoi collegamenti.
CREATE TABLE post_tags (
  post_id INT NOT NULL,
  tag_id  INT NOT NULL,
  PRIMARY KEY (post_id, tag_id),
  FOREIGN KEY (post_id) REFERENCES posts (id) ON DELETE CASCADE,
  FOREIGN KEY (tag_id) REFERENCES tags (id) ON DELETE CASCADE
);


-- Bonus: indici sulle colonne usate più spesso nei filtri e negli ordinamenti.
-- Prova le query con EXPLAIN prima e dopo averli creati.
CREATE INDEX posts_status_date ON posts (status, published_at);
CREATE INDEX posts_category ON posts (category_id);
CREATE INDEX post_tags_tag ON post_tags (tag_id);
