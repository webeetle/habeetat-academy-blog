// Converte il testo degli articoli da Markdown a HTML.
// Usiamo due librerie, caricate da una CDN:
// - marked: fa la conversione;
// - DOMPurify: toglie dall'HTML risultante tutto ciò che potrebbe essere
//   pericoloso (script, eventi onclick…), prima di inserirlo nella pagina.

import { marked } from "https://cdn.jsdelivr.net/npm/marked@18.1.1/lib/marked.esm.js";
import DOMPurify from "https://cdn.jsdelivr.net/npm/dompurify@3.4.17/dist/purify.es.mjs";

export function renderMarkdown(text = "") {
  return DOMPurify.sanitize(marked.parse(text));
}
