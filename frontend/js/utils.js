// Piccole funzioni di utilità usate da tutte le pagine.
// Non toccano la pagina (niente document): si possono usare e testare anche in Node.js.

const dateFormatter = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Rome",
});

const shortDateFormatter = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Europe/Rome",
});

/** "2026-09-17T07:00:00.000Z" → "17 settembre 2026" */
export function formatDate(isoDate) {
  return dateFormatter.format(new Date(isoDate));
}

/** "2026-09-17T07:00:00.000Z" → "17 set 2026" */
export function formatShortDate(isoDate) {
  return shortDateFormatter.format(new Date(isoDate));
}

/** La data da mostrare per un articolo: quella di pubblicazione, o di creazione per le bozze. */
export function postDate(post) {
  return post.publishedAt ?? post.createdAt;
}

/** Minuti di lettura, contando circa 200 parole al minuto (minimo 1). */
export function readingTime(text = "") {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** "Lean UX: dare un nome!" → "lean-ux-dare-un-nome" */
export function slugify(text = "") {
  return text
    .normalize("NFD") // separa le lettere dagli accenti: "è" → "e" + "`"
    .replace(/[̀-ͯ]/g, "") // ...e toglie gli accenti
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-") // tutto ciò che non è lettera o numero diventa "-"
    .replace(/^-+|-+$/g, ""); // niente "-" all'inizio o alla fine
}

/**
 * Rende sicuro un testo prima di inserirlo nell'HTML.
 * Senza questa funzione, un titolo come "<script>…" verrebbe eseguito dal browser.
 */
export function escapeHtml(text = "") {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Aspetta che l'utente smetta di scrivere prima di eseguire fn (es. la ricerca). */
export function debounce(fn, delay = 250) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
