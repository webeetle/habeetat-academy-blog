// Le "fixture" sono oggetti che Playwright prepara prima di ogni scenario
// e riordina alla fine. Qui ne aggiungiamo una: la lista degli articoli
// creati durante lo scenario, che vengono eliminati quando lo scenario finisce.
// Così ogni scenario lascia il database come l'ha trovato.
import { createBdd, test as base } from "playwright-bdd";

export const test = base.extend({
  createdPosts: async ({ request }, use) => {
    const slugs = [];
    await use(slugs);
    for (const slug of slugs) {
      await request.delete(`/api/posts/${slug}`); // se non esiste più, pazienza (404)
    }
  },
});

export const { Given, When, Then } = createBdd(test);

/** Lo stesso slug che calcola il backend a partire dal titolo */
export function slugify(text) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
