// /api/categories e /api/tags — i "topic" e i filtri dell'archivio
import { Router } from "express";

export function categoriesRouter(db) {
  const router = Router();

  router.get("/", async (req, res) => {
    const [rows] = await db.query(`
      SELECT c.id, c.slug, c.name, c.description, c.position, c.color,
             count(p.id) AS postCount
      FROM categories AS c
      LEFT JOIN posts AS p ON p.category_id = c.id AND p.status = 'published'
      GROUP BY c.id
      ORDER BY c.position
    `);
    res.json(rows);
  });

  return router;
}

export function tagsRouter(db) {
  const router = Router();

  router.get("/", async (req, res) => {
    const [rows] = await db.query("SELECT id, slug, name FROM tags ORDER BY id");
    res.json(rows);
  });

  return router;
}
