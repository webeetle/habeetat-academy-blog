// Tutte le query sugli articoli.
// Ogni funzione riceve il database (db) e restituisce oggetti nella forma
// descritta in docs/architettura.md: è qui che le righe delle tabelle
// diventano il JSON che arriva al frontend.
//
// db.query(sql, valori) restituisce [righe, campi]: con [rows] teniamo solo le righe.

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

/** Le date arrivano da mysql2 come oggetti Date: le API le restituiscono come testo ISO 8601 */
const toIso = (date) => (date ? date.toISOString() : null);

async function tagsOf(db, postId) {
  const [rows] = await db.query(
    `
      SELECT t.id, t.slug, t.name
      FROM tags AS t
      JOIN post_tags AS pt ON pt.tag_id = t.id
      WHERE pt.post_id = ?
      ORDER BY t.id
    `,
    [postId],
  );
  return rows;
}

async function toPost(db, row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    coverImage: row.cover_image,
    category: { id: row.category_id, slug: row.category_slug, name: row.category_name },
    tags: await tagsOf(db, row.id),
    status: row.status,
    featured: row.featured === 1, // BOOLEAN in MySQL è un numero: 1 o 0
    summary: row.summary, // la colonna è di tipo JSON: mysql2 la trasforma già in array
    publishedAt: toIso(row.published_at),
    createdAt: toIso(row.created_at),
    updatedAt: toIso(row.updated_at),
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
  title: "p.title ASC", // in MySQL i confronti tra testi non distinguono già le maiuscole
};

export async function listPosts(db, { q, tag, category, status, featured, sort, limit, offset }) {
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
    params.push(featured);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const [[{ total }]] = await db.query(
    `SELECT count(*) AS total FROM posts AS p JOIN categories AS c ON c.id = p.category_id ${where}`,
    params,
  );

  const [rows] = await db.query(`${SELECT_POST} ${where} ORDER BY ${SORTS[sort]} LIMIT ? OFFSET ?`, [
    ...params,
    limit,
    offset,
  ]);

  const items = await Promise.all(rows.map((row) => toPost(db, row)));
  return { items, total };
}

export async function getPost(db, slug) {
  const [[row]] = await db.query(`${SELECT_POST} WHERE p.slug = ?`, [slug]);
  return row ? toPost(db, row) : null;
}

/** 3 articoli pubblicati affini: 2 punti per la stessa categoria, 1 per ogni tag in comune */
export async function getSuggestedPosts(db, slug) {
  const [rows] = await db.query(
    `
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
    `,
    [slug],
  );
  return Promise.all(rows.map((row) => getPost(db, row.slug)));
}

// ---------------------------------------------------------------------------
// Scrittura
// ---------------------------------------------------------------------------

const now = () => new Date();

async function slugExists(db, slug) {
  const [rows] = await db.query("SELECT 1 FROM posts WHERE slug = ?", [slug]);
  return rows.length > 0;
}

/** Uno slug libero: "titolo", poi "titolo-2", "titolo-3"… */
async function uniqueSlug(db, title) {
  const base = slugify(title) || "articolo";
  let slug = base;
  for (let n = 2; await slugExists(db, slug); n++) {
    slug = `${base}-${n}`;
  }
  return slug;
}

/** Collega i tag all'articolo, creando quelli che non esistono ancora */
async function saveTags(db, postId, names) {
  await db.query("DELETE FROM post_tags WHERE post_id = ?", [postId]);

  for (const name of names) {
    const slug = slugify(name);
    // INSERT IGNORE: se il tag (o il collegamento) esiste già, non succede niente
    await db.query("INSERT IGNORE INTO tags (slug, name) VALUES (?, ?)", [slug, name]);
    const [[tag]] = await db.query("SELECT id FROM tags WHERE slug = ?", [slug]);
    await db.query("INSERT IGNORE INTO post_tags (post_id, tag_id) VALUES (?, ?)", [postId, tag.id]);
  }
}

async function categoryId(db, slug) {
  const [[category]] = await db.query("SELECT id FROM categories WHERE slug = ?", [slug]);
  return category.id;
}

export function createPost(db, data) {
  return transaction(db, async (connection) => {
    const timestamp = now();
    const slug = await uniqueSlug(connection, data.title);
    const [{ insertId }] = await connection.query(
      `
        INSERT INTO posts (slug, title, excerpt, content, cover_image, category_id, status,
                           published_at, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        slug,
        data.title,
        data.excerpt,
        data.content,
        data.coverImage,
        await categoryId(connection, data.category),
        data.status,
        data.status === "published" ? timestamp : null,
        timestamp,
        timestamp,
      ],
    );
    await saveTags(connection, insertId, data.tags);
    return getPost(connection, slug);
  });
}

export function updatePost(db, slug, data) {
  return transaction(db, async (connection) => {
    const post = await getPost(connection, slug);
    if (!post) return null;

    const timestamp = now();
    await connection.query(
      `
        UPDATE posts
        SET title = ?, excerpt = ?, content = ?, cover_image = ?, category_id = ?, status = ?,
            published_at = CASE WHEN ? = 'published' THEN coalesce(published_at, ?) ELSE published_at END,
            updated_at = ?
        WHERE id = ?
      `,
      [
        data.title,
        data.excerpt,
        data.content,
        data.coverImage,
        await categoryId(connection, data.category),
        data.status,
        data.status,
        timestamp,
        timestamp,
        post.id,
      ],
    );
    await saveTags(connection, post.id, data.tags);
    return getPost(connection, slug);
  });
}

export async function setPostStatus(db, slug, status) {
  const timestamp = now();
  const [{ affectedRows }] = await db.query(
    `
      UPDATE posts
      SET status = ?,
          published_at = CASE WHEN ? = 'published' THEN coalesce(published_at, ?) ELSE published_at END,
          updated_at = ?
      WHERE slug = ?
    `,
    [status, status, timestamp, timestamp, slug],
  );
  return affectedRows ? getPost(db, slug) : null;
}

/** Restituisce true se l'articolo esisteva. I suoi tag si scollegano da soli (ON DELETE CASCADE). */
export async function deletePost(db, slug) {
  const [{ affectedRows }] = await db.query("DELETE FROM posts WHERE slug = ?", [slug]);
  return affectedRows > 0;
}
