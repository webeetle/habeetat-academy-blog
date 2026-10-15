/** "Lean UX: dare un nome!" → "lean-ux-dare-un-nome" (la stessa funzione di frontend/js/utils.js) */
export function slugify(text = "") {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
