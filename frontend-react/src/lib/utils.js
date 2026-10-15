// Formattazione di date, tempo di lettura… riusate dal frontend del modulo 04.
export { formatDate, formatShortDate, postDate, readingTime } from "@frontend/js/utils.js";

export const STATUS_LABELS = {
  draft: "Bozza",
  published: "Pubblicato",
  archived: "Archiviato",
};

/**
 * Nel database i percorsi delle immagini sono relativi ("assets/…", "uploads/…").
 * In una pagina come /articoli/lean-ux-discovery vanno resi assoluti ("/assets/…"),
 * altrimenti il browser li cercherebbe in /articoli/assets/…
 */
export function imageUrl(path) {
  if (!path || /^(https?:|data:|blob:|mailto:|\/|#)/.test(path)) return path;
  return `/${path}`;
}
