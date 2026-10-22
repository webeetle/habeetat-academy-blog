// Test delle API del backend (modulo 05), con il test runner integrato in Node.js.
// Ogni esecuzione ricrea da zero il database di prova blog_test (lo stesso MySQL
// del backend, ma non tocca il database blog), avvia l'applicazione Express su
// una porta libera e la interroga con fetch.
import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";
import { createApp } from "../../backend/src/app.js";
import { DB_CONFIG } from "../../backend/src/config.js";
import { openDatabase, resetDatabase } from "../../backend/src/db.js";

const TEST_DB_CONFIG = { ...DB_CONFIG, database: "blog_test" };

let db;
let server;
let baseUrl;
let tempDir;

before(async () => {
  tempDir = mkdtempSync(path.join(tmpdir(), "habeetat-blog-"));
  await resetDatabase(TEST_DB_CONFIG);
  db = await openDatabase(TEST_DB_CONFIG);
  const app = createApp(db, { log: false, uploadsDir: path.join(tempDir, "uploads") });
  server = app.listen(0); // 0 = una porta libera qualsiasi
  await once(server, "listening");
  baseUrl = `http://localhost:${server.address().port}/api`;
});

after(async () => {
  server.close();
  await db.end(); // chiude le connessioni a MySQL, altrimenti il test non termina
  rmSync(tempDir, { recursive: true, force: true });
});

/** Piccolo aiuto: chiama l'API e restituisce codice di stato e JSON */
async function api(pathname, { method = "GET", body } = {}) {
  const response = await fetch(`${baseUrl}${pathname}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = response.status === 204 ? null : await response.json();
  return { status: response.status, data };
}

describe("GET /api/posts", () => {
  test("di base restituisce 6 articoli pubblicati, dal più recente", async () => {
    const { status, data } = await api("/posts");
    assert.equal(status, 200);
    assert.equal(data.items.length, 6);
    assert.equal(data.total, 18);
    assert.ok(data.items.every((post) => post.status === "published"));
    assert.equal(data.items[0].slug, "lean-ux-discovery");
  });

  test("con status=all conta anche bozze e archiviati", async () => {
    const { data } = await api("/posts?status=all");
    assert.equal(data.total, 24);
  });

  test("filtra per tag", async () => {
    const { data } = await api("/posts?tag=react");
    assert.ok(data.total > 0);
    assert.ok(data.items.every((post) => post.tags.some((tag) => tag.slug === "react")));
  });

  test("cerca nel titolo senza distinguere le maiuscole", async () => {
    const { data } = await api("/posts?q=FLEXBOX");
    assert.equal(data.total, 1);
  });

  test("pagina i risultati con limit e offset", async () => {
    const first = await api("/posts?limit=3");
    const second = await api("/posts?limit=3&offset=3");
    assert.equal(second.data.items.length, 3);
    assert.notEqual(first.data.items[0].slug, second.data.items[0].slug);
  });

  test("restituisce l'articolo in evidenza", async () => {
    const { data } = await api("/posts?featured=true&limit=1");
    assert.equal(data.items[0].slug, "lean-ux-discovery");
    assert.equal(data.items[0].featured, true);
  });

  test("rifiuta parametri non validi con 400", async () => {
    assert.equal((await api("/posts?limit=0")).status, 400);
    assert.equal((await api("/posts?sort=casuale")).status, 400);
    assert.equal((await api("/posts?status=cancellato")).status, 400);
  });
});

describe("GET /api/posts/:slug", () => {
  test("restituisce l'articolo nella forma di docs/architettura.md", async () => {
    const { status, data } = await api("/posts/lean-ux-discovery");
    assert.equal(status, 200);
    assert.equal(data.category.slug, "ui-ux");
    assert.deepEqual(data.tags.map((tag) => tag.slug), ["ux", "metodologia"]);
    assert.equal(data.summary.length, 5);
  });

  test("risponde 404 se l'articolo non esiste", async () => {
    const { status, data } = await api("/posts/non-esiste");
    assert.equal(status, 404);
    assert.ok(data.error);
  });

  test("suggerisce 3 articoli pubblicati, escluso quello aperto", async () => {
    const { data } = await api("/posts/lean-ux-discovery/suggested");
    assert.equal(data.length, 3);
    assert.ok(data.every((post) => post.slug !== "lean-ux-discovery" && post.status === "published"));
  });
});

describe("Ciclo di vita di un articolo", () => {
  test("crea, modifica, pubblica, archivia ed elimina", async () => {
    const created = await api("/posts", { method: "POST", body: { title: "Articolo di prova", tags: ["Test API"] } });
    assert.equal(created.status, 201);
    assert.equal(created.data.slug, "articolo-di-prova");
    assert.equal(created.data.status, "draft");
    assert.equal(created.data.publishedAt, null);
    assert.equal(created.data.category.slug, "generale");

    // Per pubblicare servono estratto e testo
    const refused = await api("/posts/articolo-di-prova/status", { method: "PATCH", body: { status: "published" } });
    assert.equal(refused.status, 400);

    const updated = await api("/posts/articolo-di-prova", {
      method: "PUT",
      body: { title: "Articolo di prova, rivisto", excerpt: "Estratto", content: "## Testo", status: "published" },
    });
    assert.equal(updated.status, 200);
    assert.equal(updated.data.slug, "articolo-di-prova", "lo slug non cambia con il titolo");
    assert.ok(updated.data.publishedAt);

    const archived = await api("/posts/articolo-di-prova/status", { method: "PATCH", body: { status: "archived" } });
    assert.equal(archived.data.status, "archived");

    assert.equal((await api("/posts/articolo-di-prova", { method: "DELETE" })).status, 204);
    assert.equal((await api("/posts/articolo-di-prova")).status, 404);
  });

  test("due articoli con lo stesso titolo hanno slug diversi", async () => {
    const first = await api("/posts", { method: "POST", body: { title: "Titolo ripetuto" } });
    const second = await api("/posts", { method: "POST", body: { title: "Titolo ripetuto" } });
    assert.equal(second.data.slug, "titolo-ripetuto-2");
    await api(`/posts/${first.data.slug}`, { method: "DELETE" });
    await api(`/posts/${second.data.slug}`, { method: "DELETE" });
  });

  test("rifiuta dati non validi con 400 e un messaggio", async () => {
    const cases = [
      { title: "" },
      { title: "x".repeat(121) },
      { title: "Ok", category: "inventata" },
      { title: "Ok", status: "boh" },
    ];
    for (const body of cases) {
      const { status, data } = await api("/posts", { method: "POST", body });
      assert.equal(status, 400, JSON.stringify(body));
      assert.equal(typeof data.error, "string");
    }
  });
});

describe("Categorie, tag e immagini", () => {
  test("le categorie contano solo gli articoli pubblicati", async () => {
    const { data } = await api("/categories");
    assert.equal(data.length, 10);
    assert.equal(data.reduce((sum, category) => sum + category.postCount, 0), 18);
  });

  test("ci sono almeno i 15 tag di esempio", async () => {
    const { data } = await api("/tags");
    assert.ok(data.length >= 15);
  });

  test("carica un'immagine e rifiuta i file che non lo sono", async () => {
    const png = Buffer.from("89504e470d0a1a0a", "hex");
    const ok = await fetch(`${baseUrl}/uploads`, { method: "POST", headers: { "Content-Type": "image/png" }, body: png });
    assert.equal(ok.status, 201);
    assert.match((await ok.json()).url, /^uploads\/.+\.png$/);

    const text = await fetch(`${baseUrl}/uploads`, { method: "POST", headers: { "Content-Type": "text/plain" }, body: "ciao" });
    assert.equal(text.status, 400);
  });
});
