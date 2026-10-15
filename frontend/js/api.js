// Il "magazzino" dei dati del blog — versione del modulo JavaScript.
//
// Le pagine chiedono i dati SOLO a queste funzioni, mai direttamente a data.js.
// Così, nel modulo Node.js, basterà riscrivere questo file con fetch:
// stessi nomi, stessi parametri, stesse risposte, e le pagine non cambiano.
//
// I dati di partenza arrivano da data.js; le modifiche fatte dall'editor
// vengono salvate nel localStorage del browser.
// Per tornare ai dati di partenza, scrivi nella console: localStorage.clear()

import { posts as initialPosts, categories, tags as initialTags } from "./data.js";
import { postDate, slugify } from "./utils.js";

const STORAGE_KEY = "habeetat-blog";
const STATUSES = ["draft", "published", "archived"];

// ---------------------------------------------------------------------------
// Lettura e salvataggio
// ---------------------------------------------------------------------------

function load() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return { posts: structuredClone(initialPosts), tags: structuredClone(initialTags) };
}

function save(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

// Le funzioni restituiscono sempre copie: chi le usa non può modificare i dati per sbaglio
const copy = (value) => structuredClone(value);

const sorters = {
  recent: (a, b) => postDate(b).localeCompare(postDate(a)),
  oldest: (a, b) => postDate(a).localeCompare(postDate(b)),
  title: (a, b) => a.title.localeCompare(b.title, "it"),
};

// ---------------------------------------------------------------------------
// Articoli: lettura
// ---------------------------------------------------------------------------

export async function getPosts({
  q = "",
  tag = "",
  category = "",
  status = "published",
  featured,
  sort = "recent",
  limit = 6,
  offset = 0,
} = {}) {
  const search = q.trim().toLowerCase();

  const result = load()
    .posts.filter((post) => status === "all" || post.status === status)
    .filter((post) => post.title.toLowerCase().includes(search))
    .filter((post) => !tag || post.tags.some((t) => t.slug === tag))
    .filter((post) => !category || post.category.slug === category)
    .filter((post) => featured === undefined || post.featured === featured)
    .sort(sorters[sort] ?? sorters.recent);

  return {
    items: copy(result.slice(offset, offset + limit)),
    total: result.length,
  };
}

export async function getFeaturedPost() {
  const { items } = await getPosts({ featured: true, limit: 1 });
  return items[0] ?? null;
}

export async function getPost(slug) {
  const post = load().posts.find((p) => p.slug === slug);
  return post ? copy(post) : null;
}

/**
 * 3 articoli pubblicati simili a quello indicato.
 * Punteggio: 2 punti se la categoria è la stessa, 1 per ogni tag in comune.
 */
export async function getSuggestedPosts(slug) {
  const { posts } = load();
  const current = posts.find((p) => p.slug === slug);
  if (!current) return [];

  const currentTags = current.tags.map((t) => t.slug);
  const score = (post) =>
    (post.category.slug === current.category.slug ? 2 : 0) +
    post.tags.filter((t) => currentTags.includes(t.slug)).length;

  const suggested = posts
    .filter((p) => p.status === "published" && p.slug !== slug)
    .sort((a, b) => score(b) - score(a) || sorters.recent(a, b))
    .slice(0, 3);

  return copy(suggested);
}

// ---------------------------------------------------------------------------
// Categorie e tag
// ---------------------------------------------------------------------------

export async function getCategories() {
  const published = load().posts.filter((p) => p.status === "published");
  return categories
    .map((category) => ({
      ...category,
      postCount: published.filter((p) => p.category.slug === category.slug).length,
    }))
    .sort((a, b) => a.position - b.position);
}

export async function getTags() {
  return copy(load().tags);
}

// ---------------------------------------------------------------------------
// Articoli: scrittura
// ---------------------------------------------------------------------------

/** Controlla i dati dell'editor. Se qualcosa non va, lancia un errore leggibile. */
function validate(data) {
  const title = data.title?.trim() ?? "";
  if (!title) throw new Error("Il titolo è obbligatorio.");
  if (title.length > 120) throw new Error("Il titolo può avere al massimo 120 caratteri.");
  if (data.status && !STATUSES.includes(data.status)) throw new Error("Stato non valido.");
  if (data.status === "published") {
    if (!data.excerpt?.trim()) throw new Error("Per pubblicare serve un estratto.");
    if (!data.content?.trim()) throw new Error("Per pubblicare serve il testo dell'articolo.");
  }
  if (data.category && !categories.some((c) => c.slug === data.category)) {
    throw new Error("Categoria non valida.");
  }
}

function findCategory(slug = "generale") {
  const { id, name } = categories.find((c) => c.slug === slug);
  return { id, slug, name };
}

/** Trasforma una lista di nomi in tag, creando quelli che non esistono ancora. */
function resolveTags(db, names = []) {
  const valid = names.map((name) => name.trim()).filter((name) => slugify(name)); // niente tag vuoti o di soli simboli
  return [...new Set(valid)].map((name) => {
    const slug = slugify(name);
    let tag = db.tags.find((t) => t.slug === slug);
    if (!tag) {
      tag = { id: Math.max(0, ...db.tags.map((t) => t.id)) + 1, slug, name };
      db.tags.push(tag);
    }
    return tag;
  });
}

/** Uno slug libero: "titolo", poi "titolo-2", "titolo-3"… */
function uniqueSlug(db, title) {
  const base = slugify(title) || "articolo";
  let slug = base;
  for (let n = 2; db.posts.some((p) => p.slug === slug); n++) {
    slug = `${base}-${n}`;
  }
  return slug;
}

function findOrFail(db, slug) {
  const post = db.posts.find((p) => p.slug === slug);
  if (!post) throw new Error("Articolo non trovato.");
  return post;
}

export async function createPost(data) {
  validate(data);
  const db = load();
  const now = new Date().toISOString();
  const status = data.status ?? "draft";

  const post = {
    id: Math.max(0, ...db.posts.map((p) => p.id)) + 1,
    slug: uniqueSlug(db, data.title),
    title: data.title.trim(),
    excerpt: data.excerpt?.trim() ?? "",
    content: data.content ?? "",
    coverImage: data.coverImage ?? null,
    category: findCategory(data.category),
    tags: resolveTags(db, data.tags),
    status,
    featured: false,
    summary: [],
    publishedAt: status === "published" ? now : null,
    createdAt: now,
    updatedAt: now,
  };

  db.posts.push(post);
  save(db);
  return copy(post);
}

export async function updatePost(slug, data) {
  validate(data);
  const db = load();
  const post = findOrFail(db, slug);
  const now = new Date().toISOString();

  post.title = data.title.trim();
  post.excerpt = data.excerpt?.trim() ?? "";
  post.content = data.content ?? "";
  post.coverImage = data.coverImage ?? null;
  post.category = findCategory(data.category);
  post.tags = resolveTags(db, data.tags);
  post.status = data.status ?? post.status;
  if (post.status === "published" && !post.publishedAt) post.publishedAt = now;
  post.updatedAt = now;

  save(db);
  return copy(post);
}

export async function setPostStatus(slug, status) {
  if (!STATUSES.includes(status)) throw new Error("Stato non valido.");
  const db = load();
  const post = findOrFail(db, slug);
  if (status === "published") validate({ ...post, category: post.category.slug, status });

  post.status = status;
  if (status === "published" && !post.publishedAt) post.publishedAt = new Date().toISOString();
  post.updatedAt = new Date().toISOString();

  save(db);
  return copy(post);
}

export async function deletePost(slug) {
  const db = load();
  findOrFail(db, slug);
  db.posts = db.posts.filter((p) => p.slug !== slug);
  save(db);
}

/**
 * Senza un server non possiamo salvare file: trasformiamo l'immagine in testo
 * (un "data URL") e la salviamo insieme all'articolo. Funziona per immagini
 * piccole: il localStorage ha spazio per pochi megabyte.
 */
export async function uploadImage(file) {
  if (file.size > 1024 * 1024) {
    throw new Error("Senza backend l'immagine può pesare al massimo 1 MB.");
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Impossibile leggere l'immagine."));
    reader.readAsDataURL(file);
  });
}
