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

  // GET /api/posts?q=git&tag=css&status=all&sort=recent&limit=6&offset=0
  router.get("/", (req, res) => {
    res.json(listPosts(db, parseListQuery(req.query)));
  });

  router.get("/:slug", (req, res) => {
    const post = getPost(db, req.params.slug);
    if (!post) throw notFound("Articolo");
    res.json(post);
  });

  router.get("/:slug/suggested", (req, res) => {
    if (!getPost(db, req.params.slug)) throw notFound("Articolo");
    res.json(getSuggestedPosts(db, req.params.slug));
  });

  router.post("/", (req, res) => {
    const post = createPost(db, validatePostInput(req.body, db));
    res.status(201).json(post);
  });

  router.put("/:slug", (req, res) => {
    const post = updatePost(db, req.params.slug, validatePostInput(req.body, db));
    if (!post) throw notFound("Articolo");
    res.json(post);
  });

  router.patch("/:slug/status", (req, res) => {
    const status = validateStatus(req.body?.status);
    const current = getPost(db, req.params.slug);
    if (!current) throw notFound("Articolo");
    if (status === "published") {
      // Per pubblicare valgono le stesse regole dell'editor
      validatePostInput({ ...current, category: current.category.slug, tags: [], status }, db);
    }
    res.json(setPostStatus(db, req.params.slug, status));
  });

  router.delete("/:slug", (req, res) => {
    if (!deletePost(db, req.params.slug)) throw notFound("Articolo");
    res.status(204).end();
  });

  return router;
}
