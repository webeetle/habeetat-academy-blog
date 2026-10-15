-- =============================================================================
-- Le query del blog: una per ogni pezzo del design.
--
-- Si possono eseguire tutte insieme:
--   sqlite3 -header -column database/blog.db < database/queries.sql
-- oppure una alla volta, copiandole nel terminale di sqlite3 o in SQLite Viewer.
--
-- I valori di esempio ('git', 'lean-ux-discovery', …) nel backend del modulo
-- Node.js diventeranno parametri (?), scelti dall'utente.
-- =============================================================================

PRAGMA foreign_keys = ON;


-- -----------------------------------------------------------------------------
-- 1. Home › "In evidenza": l'articolo pubblicato con featured = 1
-- -----------------------------------------------------------------------------
SELECT id, slug, title, excerpt, cover_image, published_at
FROM posts
WHERE status = 'published'
  AND featured = 1
LIMIT 1;


-- -----------------------------------------------------------------------------
-- 2. Home › "Articoli recenti": i 3 pubblicati più recenti (escluso quello in
--    evidenza, che è già mostrato sopra), con i loro tag in una sola colonna
-- -----------------------------------------------------------------------------
SELECT p.slug,
       p.title,
       p.published_at,
       group_concat(t.name, ', ') AS tags
FROM posts AS p
LEFT JOIN post_tags AS pt ON pt.post_id = p.id
LEFT JOIN tags AS t ON t.id = pt.tag_id
WHERE p.status = 'published'
  AND p.featured = 0
GROUP BY p.id
ORDER BY p.published_at DESC
LIMIT 3;


-- -----------------------------------------------------------------------------
-- 3. Home › "Sfoglia topic": le categorie con il numero di articoli pubblicati.
--    LEFT JOIN: anche le categorie senza articoli compaiono, con 0.
--    La condizione sullo stato sta nella ON, non nella WHERE: perché?
-- -----------------------------------------------------------------------------
SELECT c.position,
       c.name,
       c.description,
       c.color,
       count(p.id) AS published_posts
FROM categories AS c
LEFT JOIN posts AS p ON p.category_id = c.id AND p.status = 'published'
GROUP BY c.id
ORDER BY c.position;


-- -----------------------------------------------------------------------------
-- 4. Home › "Archivio": ricerca nel titolo, filtro per tag, ordinamento,
--    6 risultati alla volta. "Carica altri articoli" = stessa query con OFFSET 6, 12…
-- -----------------------------------------------------------------------------
SELECT p.slug, p.title, p.excerpt, p.published_at
FROM posts AS p
WHERE p.status = 'published'
  AND p.title LIKE '%' || 'git' || '%'          -- LIKE in SQLite non distingue maiuscole e minuscole
  AND p.id IN (
        SELECT pt.post_id
        FROM post_tags AS pt
        JOIN tags AS t ON t.id = pt.tag_id
        WHERE t.slug = 'git'
      )
ORDER BY p.published_at DESC
LIMIT 6 OFFSET 0;

-- 4b. Il totale dei risultati con gli stessi filtri: serve per sapere se
--     mostrare ancora "Carica altri articoli"
SELECT count(*) AS total
FROM posts AS p
WHERE p.status = 'published'
  AND p.title LIKE '%' || 'git' || '%'
  AND p.id IN (
        SELECT pt.post_id
        FROM post_tags AS pt
        JOIN tags AS t ON t.id = pt.tag_id
        WHERE t.slug = 'git'
      );


-- -----------------------------------------------------------------------------
-- 5. Pagina articolo: un articolo a partire dallo slug, con categoria e tag
-- -----------------------------------------------------------------------------
SELECT p.id,
       p.title,
       p.excerpt,
       p.cover_image,
       p.published_at,
       p.summary,
       c.name AS category,
       group_concat(t.name, ', ') AS tags
FROM posts AS p
JOIN categories AS c ON c.id = p.category_id
LEFT JOIN post_tags AS pt ON pt.post_id = p.id
LEFT JOIN tags AS t ON t.id = pt.tag_id
WHERE p.slug = 'lean-ux-discovery'
GROUP BY p.id;


-- -----------------------------------------------------------------------------
-- 6. Pagina articolo › "Articoli suggeriti": 3 articoli pubblicati, escluso
--    quello aperto. Punteggio di affinità: 2 punti se la categoria è la stessa,
--    1 punto per ogni tag in comune. A parità di punteggio, i più recenti.
-- -----------------------------------------------------------------------------
SELECT s.slug,
       s.title,
       2 * (s.category_id = p.category_id) + count(st.tag_id) AS affinity
FROM posts AS p
JOIN posts AS s ON s.id <> p.id AND s.status = 'published'
LEFT JOIN post_tags AS pt ON pt.post_id = p.id
LEFT JOIN post_tags AS st ON st.post_id = s.id AND st.tag_id = pt.tag_id
WHERE p.slug = 'lean-ux-discovery'
GROUP BY s.id
ORDER BY affinity DESC, s.published_at DESC
LIMIT 3;


-- -----------------------------------------------------------------------------
-- 7. Gestione post: tutti i post, di qualsiasi stato, con filtri per categoria
--    e stato. Le bozze non hanno published_at: per loro si usa created_at.
-- -----------------------------------------------------------------------------
SELECT p.slug,
       p.title,
       c.name AS category,
       p.status,
       coalesce(p.published_at, p.created_at) AS date
FROM posts AS p
JOIN categories AS c ON c.id = p.category_id
WHERE c.slug = 'generale'
  AND p.status IN ('draft', 'published', 'archived')
ORDER BY date DESC
LIMIT 6 OFFSET 0;

-- 7b. "Mostrando 6 di 24 post": il totale, senza filtri
SELECT count(*) AS total FROM posts;


-- -----------------------------------------------------------------------------
-- 8. Editor: il ciclo di vita di un articolo
-- -----------------------------------------------------------------------------

-- 8a. Salva un nuovo articolo: nasce come bozza (è il valore predefinito di status)
INSERT INTO posts (slug, title, excerpt, content, category_id)
VALUES (
  'il-mio-primo-articolo',
  'Il mio primo articolo',
  'Le prime righe scritte nel blog dell''Academy.',   -- l'apostrofo si scrive due volte
  '## Ciao!

Questo è il mio primo articolo.',
  (SELECT id FROM categories WHERE slug = 'generale')
);

-- 8b. Collega due tag all'articolo
INSERT INTO post_tags (post_id, tag_id)
SELECT p.id, t.id
FROM posts AS p, tags AS t
WHERE p.slug = 'il-mio-primo-articolo'
  AND t.slug IN ('git', 'bash');

-- 8c. Modifica: si aggiorna anche updated_at
UPDATE posts
SET title = 'Il mio primo articolo (rivisto)',
    updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE slug = 'il-mio-primo-articolo';

-- 8d. Pubblica: published_at si imposta solo la prima volta (coalesce)
UPDATE posts
SET status = 'published',
    published_at = coalesce(published_at, strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE slug = 'il-mio-primo-articolo';

-- 8e. Archivia
UPDATE posts
SET status = 'archived',
    updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
WHERE slug = 'il-mio-primo-articolo';

-- 8f. Elimina: le righe di post_tags spariscono da sole grazie a ON DELETE CASCADE
DELETE FROM posts WHERE slug = 'il-mio-primo-articolo';

SELECT count(*) AS collegamenti_rimasti
FROM post_tags
WHERE post_id NOT IN (SELECT id FROM posts);


-- =============================================================================
-- Bonus
-- =============================================================================

-- 9. Transazione: l'articolo e i suoi tag si salvano insieme, o non si salva niente.
--    Se uno dei comandi fallisce, ROLLBACK annulla anche quelli già eseguiti.
BEGIN TRANSACTION;

INSERT INTO posts (slug, title, category_id)
VALUES ('bozza-con-tag', 'Una bozza con i tag', (SELECT id FROM categories WHERE slug = 'react'));

INSERT INTO post_tags (post_id, tag_id)
SELECT (SELECT id FROM posts WHERE slug = 'bozza-con-tag'), id
FROM tags
WHERE slug IN ('react', 'javascript');

COMMIT;

DELETE FROM posts WHERE slug = 'bozza-con-tag';


-- 10. Una vista: una query salvata che si usa come se fosse una tabella
DROP VIEW IF EXISTS published_posts;

CREATE VIEW published_posts AS
SELECT p.*, c.slug AS category_slug, c.name AS category_name
FROM posts AS p
JOIN categories AS c ON c.id = p.category_id
WHERE p.status = 'published';

SELECT title, category_name FROM published_posts ORDER BY published_at DESC LIMIT 3;


-- 11. Piano di esecuzione: SQLite usa l'indice posts_status_date?
EXPLAIN QUERY PLAN
SELECT slug FROM posts WHERE status = 'published' ORDER BY published_at DESC;


-- 12. Tutti gli articoli in JSON, nella forma descritta in docs/architettura.md.
--     È così che è stato creato frontend/js/data.js per il modulo JavaScript.
SELECT json_group_array(json(post)) AS posts
FROM (
  SELECT json_object(
           'id', p.id,
           'slug', p.slug,
           'title', p.title,
           'excerpt', p.excerpt,
           'content', p.content,
           'coverImage', p.cover_image,
           'category', json_object('id', c.id, 'slug', c.slug, 'name', c.name),
           'tags', (
             SELECT json_group_array(json_object('id', t.id, 'slug', t.slug, 'name', t.name))
             FROM post_tags AS pt
             JOIN tags AS t ON t.id = pt.tag_id
             WHERE pt.post_id = p.id
           ),
           'status', p.status,
           'featured', json(iif(p.featured, 'true', 'false')),
           'summary', json(p.summary),
           'publishedAt', p.published_at,
           'createdAt', p.created_at,
           'updatedAt', p.updated_at
         ) AS post
  FROM posts AS p
  JOIN categories AS c ON c.id = p.category_id
  ORDER BY p.id
);
