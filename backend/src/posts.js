// Tutte le query sugli articoli.
// Ogni funzione riceve il database (db) e restituisce oggetti nella forma
// descritta in docs/architettura.md: è qui che le righe delle tabelle
// diventano il JSON che arriva al frontend.

import { transaction } from "./db.js";
import { slugify } from "./slug.js";

// ---------------------------------------------------------------------------
// Da riga del database a oggetto JSON
// ---------------------------------------------------------------------------

const SELECT_POST = `
  SELECT p.*, c.slug AS category_slug, c.name AS category_name
  FROM posts AS p
  JOIN categories AS c ON c.id = p.category_id
`;

function tagsOf(db, postId) {
  const rows = db
    .prepare(`
      SELECT t.id, t.slug, t.name
      FROM tags AS t
      JOIN post_tags AS pt ON pt.tag_id = t.id
      WHERE pt.post_id = ?
      ORDER BY t.id
    `)
    .all(postId);
  return rows.map((row) => ({ ...row }));
}

function toPost(db, row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    coverImage: row.cover_image,
    category: { id: row.category_id, slug: row.category_slug, name: row.category_name },
    tags: tagsOf(db, row.id),
    status: row.status,
    featured: row.featured === 1,
    summary: JSON.parse(row.summary),
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// ---------------------------------------------------------------------------
// Lettura
// ---------------------------------------------------------------------------

// ORDER BY non accetta parametri (?): per questo l'ordinamento si sceglie da
// questa lista fissa. Mai inserire nell'SQL un testo scritto dall'utente!
const SORTS = {
  recent: "coalesce(p.published_at, p.created_at) DESC",
  oldest: "coalesce(p.published_at, p.created_at) ASC",
  title: "p.title COLLATE NOCASE ASC",
};

export function listPosts(db, { q, tag, category, status, featured, sort, limit, offset }) {
  // Costruiamo la WHERE pezzo per pezzo, solo con i filtri richiesti.
  // I valori vanno sempre nei parametri (?), mai dentro la stringa SQL.
  const conditions = [];
  const params = [];

  if (status !== "all") {
    conditions.push("p.status = ?");
    params.push(status);
  }
  if (q) {
    conditions.push("p.title LIKE ?");
    params.push(`%${q}%`);
  }
  if (category) {
    conditions.push("c.slug = ?");
    params.push(category);
  }
  if (tag) {
    conditions.push(`p.id IN (
      SELECT pt.post_id FROM post_tags AS pt JOIN tags AS t ON t.id = pt.tag_id WHERE t.slug = ?
    )`);
    params.push(tag);
  }
  if (featured !== undefined) {
    conditions.push("p.featured = ?");
    params.push(featured ? 1 : 0);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const { total } = db
    .prepare(`SELECT count(*) AS total FROM posts AS p JOIN categories AS c ON c.id = p.category_id ${where}`)
    .get(...params);

  const rows = db
    .prepare(`${SELECT_POST} ${where} ORDER BY ${SORTS[sort]} LIMIT ? OFFSET ?`)
    .all(...params, limit, offset);

  return { items: rows.map((row) => toPost(db, row)), total };
}

export function getPost(db, slug) {
  const row = db.prepare(`${SELECT_POST} WHERE p.slug = ?`).get(slug);
  return row ? toPost(db, row) : null;
}

/** 3 articoli pubblicati affini: 2 punti per la stessa categoria, 1 per ogni tag in comune */
export function getSuggestedPosts(db, slug) {
  const rows = db
    .prepare(`
      SELECT s.slug,
             2 * (s.category_id = p.category_id) + count(st.tag_id) AS affinity
      FROM posts AS p
      JOIN posts AS s ON s.id <> p.id AND s.status = 'published'
      LEFT JOIN post_tags AS pt ON pt.post_id = p.id
      LEFT JOIN post_tags AS st ON st.post_id = s.id AND st.tag_id = pt.tag_id
      WHERE p.slug = ?
      GROUP BY s.id
      ORDER BY affinity DESC, s.published_at DESC
      LIMIT 3
    `)
    .all(slug);
  return rows.map((row) => getPost(db, row.slug));
}

// ---------------------------------------------------------------------------
// Scrittura
// ---------------------------------------------------------------------------

const now = () => new Date().toISOString();

/** Uno slug libero: "titolo", poi "titolo-2", "titolo-3"… */
function uniqueSlug(db, title) {
  const base = slugify(title) || "articolo";
  const exists = db.prepare("SELECT 1 FROM posts WHERE slug = ?");
  let slug = base;
  for (let n = 2; exists.get(slug); n++) {
    slug = `${base}-${n}`;
  }
  return slug;
}

/** Collega i tag all'articolo, creando quelli che non esistono ancora */
function saveTags(db, postId, names) {
  db.prepare("DELETE FROM post_tags WHERE post_id = ?").run(postId);
  const insertTag = db.prepare("INSERT INTO tags (slug, name) VALUES (?, ?) ON CONFLICT (slug) DO NOTHING");
  const findTag = db.prepare("SELECT id FROM tags WHERE slug = ?");
  const link = db.prepare("INSERT OR IGNORE INTO post_tags (post_id, tag_id) VALUES (?, ?)");

  for (const name of names) {
    const slug = slugify(name);
    insertTag.run(slug, name);
    link.run(postId, findTag.get(slug).id);
  }
}

function categoryId(db, slug) {
  return db.prepare("SELECT id FROM categories WHERE slug = ?").get(slug).id;
}

export function createPost(db, data) {
  return transaction(db, () => {
    const timestamp = now();
    const slug = uniqueSlug(db, data.title);
    const { lastInsertRowid } = db
      .prepare(`
        INSERT INTO posts (slug, title, excerpt, content, cover_image, category_id, status,
                           published_at, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        slug,
        data.title,
        data.excerpt,
        data.content,
        data.coverImage,
        categoryId(db, data.category),
        data.status,
        data.status === "published" ? timestamp : null,
        timestamp,
        timestamp,
      );
    saveTags(db, lastInsertRowid, data.tags);
    return getPost(db, slug);
  });
}

export function updatePost(db, slug, data) {
  return transaction(db, () => {
    const post = getPost(db, slug);
    if (!post) return null;

    const timestamp = now();
    db.prepare(`
      UPDATE posts
      SET title = ?, excerpt = ?, content = ?, cover_image = ?, category_id = ?, status = ?,
          published_at = CASE WHEN ? = 'published' THEN coalesce(published_at, ?) ELSE published_at END,
          updated_at = ?
      WHERE id = ?
    `).run(
      data.title,
      data.excerpt,
      data.content,
      data.coverImage,
      categoryId(db, data.category),
      data.status,
      data.status,
      timestamp,
      timestamp,
      post.id,
    );
    saveTags(db, post.id, data.tags);
    return getPost(db, slug);
  });
}

export function setPostStatus(db, slug, status) {
  const timestamp = now();
  const { changes } = db
    .prepare(`
      UPDATE posts
      SET status = ?,
          published_at = CASE WHEN ? = 'published' THEN coalesce(published_at, ?) ELSE published_at END,
          updated_at = ?
      WHERE slug = ?
    `)
    .run(status, status, timestamp, timestamp, slug);
  return changes ? getPost(db, slug) : null;
}

/** Restituisce true se l'articolo esisteva. I suoi tag si scollegano da soli (ON DELETE CASCADE). */
export function deletePost(db, slug) {
  return db.prepare("DELETE FROM posts WHERE slug = ?").run(slug).changes > 0;
}
