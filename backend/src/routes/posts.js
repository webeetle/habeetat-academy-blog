// /api/posts — gli articoli del blog
import { Router } from "express";
import { notFound } from "../errors.js";
import {
  createPost,
  deletePost,
  getPost,
  getSuggestedPosts,
  listPosts,
  setPostStatus,
  updatePost,
} from "../posts.js";
import { parseListQuery, validatePostInput, validateStatus } from "../validation.js";

export function postsRouter(db) {
  const router = Router();

  // Gli handler sono async: se una query fallisce, Express 5 passa l'errore a handleErrors

  // GET /api/posts?q=git&tag=css&status=all&sort=recent&limit=6&offset=0
  router.get("/", async (req, res) => {
    res.json(await listPosts(db, parseListQuery(req.query)));
  });

  router.get("/:slug", async (req, res) => {
    const post = await getPost(db, req.params.slug);
    if (!post) throw notFound("Articolo");
    res.json(post);
  });

  router.get("/:slug/suggested", async (req, res) => {
    if (!(await getPost(db, req.params.slug))) throw notFound("Articolo");
    res.json(await getSuggestedPosts(db, req.params.slug));
  });

  router.post("/", async (req, res) => {
    const post = await createPost(db, await validatePostInput(req.body, db));
    res.status(201).json(post);
  });

  router.put("/:slug", async (req, res) => {
    const post = await updatePost(db, req.params.slug, await validatePostInput(req.body, db));
    if (!post) throw notFound("Articolo");
    res.json(post);
  });

  router.patch("/:slug/status", async (req, res) => {
    const status = validateStatus(req.body?.status);
    const current = await getPost(db, req.params.slug);
    if (!current) throw notFound("Articolo");
    if (status === "published") {
      // Per pubblicare valgono le stesse regole dell'editor
      await validatePostInput({ ...current, category: current.category.slug, tags: [], status }, db);
    }
    res.json(await setPostStatus(db, req.params.slug, status));
  });

  router.delete("/:slug", async (req, res) => {
    if (!(await deletePost(db, req.params.slug))) throw notFound("Articolo");
    res.status(204).end();
  });

  return router;
}
