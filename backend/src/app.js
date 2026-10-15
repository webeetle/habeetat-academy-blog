// L'applicazione Express: middleware, API e file statici.
// È separata da server.js così i test possono crearla con un database di prova.
import express from "express";
import { FRONTEND_DIR, UPLOADS_DIR } from "./config.js";
import { categoriesRouter, tagsRouter } from "./routes/catalog.js";
import { postsRouter } from "./routes/posts.js";
import { uploadsRouter } from "./routes/uploads.js";

/** Bonus: un middleware scritto da noi, che registra ogni chiamata alle API */
function logRequests(req, res, next) {
  const start = performance.now();
  res.on("finish", () => {
    const ms = Math.round(performance.now() - start);
    console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${ms} ms)`);
  });
  next();
}

/** Trasforma qualsiasi errore in una risposta JSON { error } */
function handleErrors(error, req, res, next) {
  const messages = {
    "entity.too.large": "Il file è troppo grande (massimo 5 MB).",
    "entity.parse.failed": "Il corpo della richiesta non è un JSON valido.",
  };
  const status = error.status ?? 500;
  if (status >= 500) console.error(error);
  res.status(status).json({
    error: messages[error.type] ?? (status >= 500 ? "Errore interno del server." : error.message),
  });
}

export function createApp(db, { log = true, uploadsDir = UPLOADS_DIR } = {}) {
  const app = express();

  app.use(express.json({ limit: "1mb" }));
  if (log) app.use("/api", logRequests);

  // Le API
  app.use("/api/posts", postsRouter(db));
  app.use("/api/categories", categoriesRouter(db));
  app.use("/api/tags", tagsRouter(db));
  app.use("/api/uploads", uploadsRouter(uploadsDir));
  app.use("/api", (req, res) => res.status(404).json({ error: "Questa API non esiste." }));

  // I file: le immagini caricate e il frontend del modulo JavaScript
  app.use("/uploads", express.static(uploadsDir));
  app.use(express.static(FRONTEND_DIR));

  app.use(handleErrors);
  return app;
}
