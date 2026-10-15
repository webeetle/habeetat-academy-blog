// I "mattoncini" dell'interfaccia: ogni funzione riceve dei dati
// e restituisce l'HTML di un componente del design system, come stringa.
// Tutti i testi passano da escapeHtml prima di finire nell'HTML.

import { escapeHtml, formatDate, postDate, readingTime } from "./utils.js";

export const STATUS_LABELS = {
  draft: "Bozza",
  published: "Pubblicato",
  archived: "Archiviato",
};

export function articleUrl(post) {
  return `articolo.html?slug=${encodeURIComponent(post.slug)}`;
}

export function editorUrl(post) {
  return `editor.html?slug=${encodeURIComponent(post.slug)}`;
}

/** "17 settembre 2026 · 7 min" */
export function postMeta(post) {
  return `${formatDate(postDate(post))} · ${readingTime(post.content)} min`;
}

export function badgeList(tags) {
  const items = tags.map((tag) => `<li class="badge">${escapeHtml(tag.name)}</li>`);
  return `<ul class="badge-list">${items.join("")}</ul>`;
}

export function statusBadge(status) {
  return `<span class="status status--${status}">${STATUS_LABELS[status]}</span>`;
}

function coverImage(post, className) {
  if (!post.coverImage) {
    return `<div class="${className} image-placeholder"></div>`;
  }
  return `<img class="${className}" src="${escapeHtml(post.coverImage)}" alt="">`;
}

/** Card di "Articoli recenti" e "Articoli suggeriti" */
export function postCard(post) {
  return `
    <a class="card" href="${articleUrl(post)}">
      ${coverImage(post, "card__image")}
      ${badgeList(post.tags)}
      <h3 class="card__title">${escapeHtml(post.title)}</h3>
      <p class="card__excerpt">${escapeHtml(post.excerpt)}</p>
      <p class="post-meta">${postMeta(post)}</p>
    </a>
  `;
}

/** Il riquadro azzurro "In evidenza" */
export function featuredPost(post) {
  return `
    <a class="featured" href="${articleUrl(post)}">
      ${coverImage(post, "featured__image")}
      <div>
        ${badgeList(post.tags)}
        <h3 class="featured__title">${escapeHtml(post.title)}</h3>
        <p class="featured__excerpt">${escapeHtml(post.excerpt)}</p>
        <p class="post-meta">${postMeta(post)}</p>
      </div>
    </a>
  `;
}

/** Card di "Sfoglia topic": porta all'archivio filtrato per categoria */
export function topicTile(category) {
  const number = String(category.position).padStart(2, "0");
  return `
    <li>
      <a class="tile tile--${category.color}" href="index.html?category=${encodeURIComponent(category.slug)}#archivio">
        <span class="tile__number" aria-hidden="true">${number}</span>
        <span class="tile__name">${escapeHtml(category.name)}</span>
        <span class="tile__description">${escapeHtml(category.description)}</span>
      </a>
    </li>
  `;
}

/** Riga dell'archivio */
export function listTile(post) {
  return `
    <li>
      <a class="list-tile" href="${articleUrl(post)}">
        <div class="list-tile__body">
          <h3 class="list-tile__title">${escapeHtml(post.title)}</h3>
          <p class="list-tile__excerpt">${escapeHtml(post.excerpt)}</p>
          <p class="post-meta">${postMeta(post)}</p>
        </div>
        <span class="list-tile__arrow" aria-hidden="true"></span>
      </a>
    </li>
  `;
}

/** Messaggio da mostrare quando una lista è vuota o qualcosa va storto */
export function message(text, className = "empty-state") {
  return `<p class="${className}">${escapeHtml(text)}</p>`;
}
