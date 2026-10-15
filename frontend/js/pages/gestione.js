// Gestione post: tabella di tutti gli articoli, con filtri, azioni e paginazione.

import { deletePost, getCategories, getPosts, setPostStatus } from "../api.js";
import { editorUrl, statusBadge } from "../components.js";
import { debounce, escapeHtml, formatShortDate, postDate } from "../utils.js";

const PAGE_SIZE = 6;

const searchInput = document.querySelector("#admin-search");
const categorySelect = document.querySelector("#admin-category");
const statusSelect = document.querySelector("#admin-status");
const sortSelect = document.querySelector("#admin-sort");
const tableBody = document.querySelector("#posts-table");
const summary = document.querySelector("#pagination-summary");
const pages = document.querySelector("#pagination-pages");

const filters = { q: "", category: "", status: "all", sort: "recent" };
let currentPage = 1;

// ---------------------------------------------------------------------------
// Disegno della tabella
// ---------------------------------------------------------------------------

/** Le azioni disponibili dipendono dallo stato dell'articolo */
function actions(post) {
  const statusAction = {
    published: `<button class="action" type="button" data-action="archive">Archivia</button>`,
    draft: `<button class="action" type="button" data-action="publish">Pubblica</button>`,
    archived: "",
  };
  return `
    <div class="actions" data-slug="${escapeHtml(post.slug)}" data-title="${escapeHtml(post.title)}">
      <a class="action" href="${editorUrl(post)}">Modifica</a>
      ${statusAction[post.status]}
      <button class="action action--danger" type="button" data-action="delete">Elimina</button>
    </div>
  `;
}

function row(post) {
  return `
    <tr>
      <td>
        <div class="table__title">${escapeHtml(post.title)}</div>
        <div class="table__category">${escapeHtml(post.category.name)}</div>
      </td>
      <td>${statusBadge(post.status)}</td>
      <td class="table__date">${formatShortDate(postDate(post))}</td>
      <td>${actions(post)}</td>
    </tr>
  `;
}

function renderPagination(shown, total) {
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  summary.textContent = `Mostrando ${shown} di ${total} post`;

  const buttons = [
    `<li><button class="page-button" type="button" data-page="${currentPage - 1}"
      aria-label="Pagina precedente" ${currentPage === 1 ? "disabled" : ""}>‹</button></li>`,
  ];
  for (let page = 1; page <= pageCount; page++) {
    const current = page === currentPage ? 'aria-current="page"' : "";
    buttons.push(`<li><button class="page-button" type="button" data-page="${page}" ${current}>${page}</button></li>`);
  }
  buttons.push(
    `<li><button class="page-button" type="button" data-page="${currentPage + 1}"
      aria-label="Pagina successiva" ${currentPage === pageCount ? "disabled" : ""}>›</button></li>`,
  );
  pages.innerHTML = buttons.join("");
}

async function loadTable() {
  try {
    const { items, total } = await getPosts({
      ...filters,
      limit: PAGE_SIZE,
      offset: (currentPage - 1) * PAGE_SIZE,
    });

    // Se abbiamo eliminato l'ultimo articolo di una pagina, torniamo indietro di una
    if (items.length === 0 && currentPage > 1) {
      currentPage--;
      return loadTable();
    }

    tableBody.innerHTML = items.length
      ? items.map(row).join("")
      : `<tr><td colspan="4" class="empty-state">Nessun post trovato.</td></tr>`;
    renderPagination(items.length, total);
  } catch (error) {
    console.error(error);
    tableBody.innerHTML = `<tr><td colspan="4" class="error-message">Non è stato possibile caricare i post.</td></tr>`;
  }
}

async function fillCategories() {
  const categories = await getCategories();
  for (const category of categories) {
    categorySelect.add(new Option(category.name, category.slug));
  }
}

// ---------------------------------------------------------------------------
// Eventi
// ---------------------------------------------------------------------------

function onFilterChange() {
  filters.q = searchInput.value;
  filters.category = categorySelect.value;
  filters.status = statusSelect.value;
  filters.sort = sortSelect.value;
  currentPage = 1;
  loadTable();
}

searchInput.addEventListener("input", debounce(onFilterChange));
categorySelect.addEventListener("change", onFilterChange);
statusSelect.addEventListener("change", onFilterChange);
sortSelect.addEventListener("change", onFilterChange);

tableBody.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { slug, title } = button.closest(".actions").dataset;

  try {
    if (button.dataset.action === "publish") await setPostStatus(slug, "published");
    if (button.dataset.action === "archive") await setPostStatus(slug, "archived");
    if (button.dataset.action === "delete") {
      if (!confirm(`Vuoi eliminare "${title}"? Non si può annullare.`)) return;
      await deletePost(slug);
    }
    await loadTable();
  } catch (error) {
    alert(error.message);
  }
});

pages.addEventListener("click", (event) => {
  const button = event.target.closest("[data-page]");
  if (!button || button.disabled) return;
  currentPage = Number(button.dataset.page);
  loadTable();
});

fillCategories();
loadTable();
