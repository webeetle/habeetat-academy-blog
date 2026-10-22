// Controllo dei dati che arrivano dal frontend.
// Il backend non si fida mai del client: anche se il form controlla già i campi,
// chiunque potrebbe chiamare le API direttamente (con curl, Postman…).

import { badRequest } from "./errors.js";
import { slugify } from "./slug.js";

export const STATUSES = ["draft", "published", "archived"];
const SORTS = ["recent", "oldest", "title"];

/** Parametri di GET /api/posts: valori sensati o un errore 400 */
export function parseListQuery(query) {
  // Se un parametro arriva due volte (?tag=a&tag=b) Express crea un array: teniamo solo i testi
  const param = (name, fallback = "") => (typeof query[name] === "string" ? query[name] : fallback);

  const status = param("status", "published");
  if (![...STATUSES, "all"].includes(status)) throw badRequest("Parametro status non valido.");

  const sort = param("sort", "recent");
  if (!SORTS.includes(sort)) throw badRequest("Parametro sort non valido.");

  const limit = Number(param("limit", "6"));
  const offset = Number(param("offset", "0"));
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
    throw badRequest("Il parametro limit deve essere un numero intero tra 1 e 50.");
  }
  if (!Number.isInteger(offset) || offset < 0) {
    throw badRequest("Il parametro offset deve essere un numero intero positivo.");
  }

  let featured;
  if (param("featured") === "true") featured = true;
  if (param("featured") === "false") featured = false;

  return {
    q: param("q").trim(),
    tag: param("tag"),
    category: param("category"),
    status,
    featured,
    sort,
    limit,
    offset,
  };
}

export function validateStatus(status) {
  if (!STATUSES.includes(status)) throw badRequest("Stato non valido: usa draft, published o archived.");
  return status;
}

const text = (value) => (typeof value === "string" ? value.trim() : "");

/** Dati per creare o modificare un articolo (forma descritta in docs/architettura.md) */
export async function validatePostInput(body, db) {
  if (!body || typeof body !== "object") throw badRequest("Invia i dati dell'articolo in formato JSON.");

  const data = {
    title: text(body.title),
    excerpt: text(body.excerpt),
    content: typeof body.content === "string" ? body.content : "",
    coverImage: text(body.coverImage) || null,
    category: text(body.category) || "generale",
    tags: Array.isArray(body.tags) ? body.tags.map(text).filter(Boolean) : [],
    status: body.status ?? "draft",
  };

  if (!data.title) throw badRequest("Il titolo è obbligatorio.");
  if (data.title.length > 120) throw badRequest("Il titolo può avere al massimo 120 caratteri.");
  validateStatus(data.status);
  if (data.status === "published") {
    if (!data.excerpt) throw badRequest("Per pubblicare serve un estratto.");
    if (!data.content.trim()) throw badRequest("Per pubblicare serve il testo dell'articolo.");
  }
  if (data.coverImage && /^(data|javascript):/i.test(data.coverImage)) {
    throw badRequest("Carica l'immagine con /api/uploads e usa il percorso che ricevi.");
  }
  const [categories] = await db.query("SELECT 1 FROM categories WHERE slug = ?", [data.category]);
  if (categories.length === 0) throw badRequest("Categoria non valida.");
  if (data.tags.length > 10) throw badRequest("Un articolo può avere al massimo 10 tag.");
  if (data.tags.some((tag) => tag.length > 30)) throw badRequest("Un tag può avere al massimo 30 caratteri.");
  if (data.tags.some((tag) => !slugify(tag))) throw badRequest("Un tag deve contenere almeno una lettera o un numero.");

  return data;
}
