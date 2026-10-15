// Pagina di un articolo: articolo.html?slug=lean-ux-discovery

import { getPost, getSuggestedPosts } from "../api.js";
import { badgeList, editorUrl, message, postCard, postMeta } from "../components.js";
import { renderMarkdown } from "../markdown.js";
import { escapeHtml } from "../utils.js";

const slug = new URLSearchParams(location.search).get("slug");

const editLink = document.querySelector("#edit-link");
const header = document.querySelector("#article-header");
const summary = document.querySelector("#summary");
const summaryList = document.querySelector("#summary-list");
const content = document.querySelector("#article-content");
const suggested = document.querySelector("#suggested");
const suggestedGrid = document.querySelector("#suggested-posts");

function renderNotFound() {
  document.title = "Articolo non trovato | Habeetat Academy";
  editLink.hidden = true;
  header.innerHTML = `
    <h1 class="article-header__title">Articolo non trovato</h1>
    <p class="article-header__excerpt">Forse è stato spostato o non è ancora pubblicato.
      <a class="text-link" href="index.html">Torna al blog</a>.</p>
  `;
}

function renderArticle(post) {
  document.title = `${post.title} | Habeetat Academy`;
  editLink.href = editorUrl(post);

  const cover = post.coverImage
    ? `<img class="article-header__image" src="${escapeHtml(post.coverImage)}" alt="">`
    : "";
  header.innerHTML = `
    ${cover}
    ${badgeList(post.tags)}
    <h1 class="article-header__title">${escapeHtml(post.title)}</h1>
    <p class="article-header__excerpt">${escapeHtml(post.excerpt)}</p>
    <p class="post-meta">${postMeta(post)}</p>
  `;

  // "L'articolo in un minuto" compare solo se c'è un riassunto
  summary.hidden = post.summary.length === 0;
  summaryList.innerHTML = post.summary.map((point) => `<li>${escapeHtml(point)}</li>`).join("");

  content.hidden = false;
  content.innerHTML = renderMarkdown(post.content);
}

async function init() {
  try {
    const post = slug ? await getPost(slug) : null;
    // Il sito pubblico mostra solo gli articoli pubblicati
    if (!post || post.status !== "published") {
      renderNotFound();
      return;
    }
    renderArticle(post);

    const posts = await getSuggestedPosts(slug);
    suggested.hidden = posts.length === 0;
    suggestedGrid.innerHTML = posts.map(postCard).join("");
  } catch (error) {
    console.error(error);
    header.innerHTML = message("Non è stato possibile caricare l'articolo.", "error-message");
  }
}

init();
