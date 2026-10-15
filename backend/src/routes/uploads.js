// /api/uploads — caricamento dell'immagine di copertina.
// Il browser invia il file così com'è (non un form), con il suo Content-Type.
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import express, { Router } from "express";
import { badRequest } from "../errors.js";

const EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export function uploadsRouter(uploadsDir) {
  const router = Router();
  const readImage = express.raw({ type: Object.keys(EXTENSIONS), limit: "5mb" });

  router.post("/", readImage, async (req, res) => {
    const extension = EXTENSIONS[req.get("Content-Type")];
    if (!extension || !Buffer.isBuffer(req.body) || req.body.length === 0) {
      throw badRequest("Invia un'immagine JPEG, PNG o WebP.");
    }

    // Un nome casuale: due file con lo stesso nome non si sovrascrivono
    const fileName = `${randomUUID()}.${extension}`;
    await mkdir(uploadsDir, { recursive: true });
    await writeFile(path.join(uploadsDir, fileName), req.body);

    res.status(201).json({ url: `uploads/${fileName}` });
  });

  return router;
}
