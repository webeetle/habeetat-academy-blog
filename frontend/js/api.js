// Il "magazzino" dei dati del blog — versione del modulo Node.js.
//
// Le funzioni sono le stesse del modulo JavaScript (stessi nomi, parametri e
// risposte), ma i dati ora arrivano dalle API del backend, con fetch.
// Per questo le pagine non sono cambiate.

const API_URL = "/api";

/** Un errore delle API, con il codice HTTP (404, 400…) */
class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

/** Chiama le API e restituisce il JSON della risposta (o lancia un ApiError) */
async function request(path, { method = "GET", body } = {}) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_URL}${path}`, options);
  if (response.status === 204) return null; // nessun contenuto, es. dopo DELETE

  const data = await response.json();
  if (!response.ok) throw new ApiError(data.error ?? "Errore del server.", response.status);
  return data;
}

/** Come request, ma se l'articolo non esiste restituisce null invece di un errore */
async function requestOrNull(path) {
  try {
    return await request(path);
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}

const postPath = (slug) => `/posts/${encodeURIComponent(slug)}`;

// ---------------------------------------------------------------------------
// Articoli: lettura
// ---------------------------------------------------------------------------

export async function getPosts(filters = {}) {
  // Solo i filtri con un valore finiscono nell'URL: /api/posts?tag=css&limit=6
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== "") query.set(key, value);
  }
  return request(`/posts?${query}`);
}

export async function getFeaturedPost() {
  const { items } = await getPosts({ featured: true, limit: 1 });
  return items[0] ?? null;
}

export async function getPost(slug) {
  return requestOrNull(postPath(slug));
}

export async function getSuggestedPosts(slug) {
  return (await requestOrNull(`${postPath(slug)}/suggested`)) ?? [];
}

// ---------------------------------------------------------------------------
// Categorie e tag
// ---------------------------------------------------------------------------

export async function getCategories() {
  return request("/categories");
}

export async function getTags() {
  return request("/tags");
}

// ---------------------------------------------------------------------------
// Articoli: scrittura
// ---------------------------------------------------------------------------

export async function createPost(data) {
  return request("/posts", { method: "POST", body: data });
}

export async function updatePost(slug, data) {
  return request(postPath(slug), { method: "PUT", body: data });
}

export async function setPostStatus(slug, status) {
  return request(`${postPath(slug)}/status`, { method: "PATCH", body: { status } });
}

export async function deletePost(slug) {
  await request(postPath(slug), { method: "DELETE" });
}

/** Invia il file dell'immagine al server e restituisce il percorso da salvare */
export async function uploadImage(file) {
  const response = await fetch(`${API_URL}/uploads`, {
    method: "POST",
    headers: { "Content-Type": file.type },
    body: file,
  });
  const data = await response.json();
  if (!response.ok) throw new ApiError(data.error ?? "Caricamento non riuscito.", response.status);
  return data.url;
}
