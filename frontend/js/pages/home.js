// Home del blog: in evidenza, articoli recenti, topic e archivio.

import { getCategories, getFeaturedPost, getPosts, getTags } from "../api.js";
import { featuredPost, listTile, message, postCard, topicTile } from "../components.js";
import { debounce, escapeHtml } from "../utils.js";

const PAGE_SIZE = 6;

const featuredBox = document.querySelector("#featured");
const recentGrid = document.querySelector("#recent-posts");
const topicList = document.querySelector("#topics");
const searchInput = document.querySelector("#archive-search");
const sortSelect = document.querySelector("#archive-sort");
const chipList = document.querySelector("#archive-tags");
const activeCategory = document.querySelector("#archive-category");
const archiveList = document.querySelector("#archive-list");
const loadMoreButton = document.querySelector("#load-more");

// I filtri dell'archivio partono da quelli scritti nell'URL (es. index.html?tag=css)
const params = new URLSearchParams(location.search);
const filters = {
  q: params.get("q") ?? "",
  tag: params.get("tag") ?? "",
  category: params.get("category") ?? "",
  sort: params.get("sort") ?? "recent",
};
let offset = 0;
let categories = [];

// ---------------------------------------------------------------------------
// Sezioni in alto
// ---------------------------------------------------------------------------

async function renderHighlights() {
  const [featured, recent] = await Promise.all([getFeaturedPost(), getPosts({ limit: 4 })]);

  featuredBox.innerHTML = featured ? featuredPost(featured) : message("Nessun articolo in evidenza.");

  // L'articolo in evidenza è già mostrato sopra: non lo ripetiamo tra i recenti
  const others = recent.items.filter((post) => post.slug !== featured?.slug).slice(0, 3);
  recentGrid.innerHTML = others.map(postCard).join("");
}

async function renderTopics() {
  categories = await getCategories();
  topicList.innerHTML = categories
    .filter((category) => category.postCount > 0)
    .map(topicTile)
    .join("");
}

// ---------------------------------------------------------------------------
// Archivio
// ---------------------------------------------------------------------------

async function renderTagChips() {
  const tags = await getTags();
  const chips = [{ slug: "", name: "Tutto" }, ...tags].map(
    (tag) => `
      <li>
        <button class="chip ${tag.slug === filters.tag ? "chip--active" : ""}" type="button"
          data-tag="${tag.slug}" aria-pressed="${tag.slug === filters.tag}">${escapeHtml(tag.name)}</button>
      </li>
    `,
  );
  chipList.innerHTML = chips.join("");
}

function renderActiveCategory() {
  const category = categories.find((c) => c.slug === filters.category);
  activeCategory.hidden = !category;
  if (category) {
    activeCategory.innerHTML = `Topic: ${escapeHtml(category.name)} <span aria-hidden="true">✕</span>`;
    activeCategory.setAttribute("aria-label", `Rimuovi il filtro topic ${category.name}`);
  }
}

/** Carica una "pagina" di articoli. append = true per "Carica altri articoli". */
async function loadArchive({ append = false } = {}) {
  offset = append ? offset + PAGE_SIZE : 0;
  const { items, total } = await getPosts({ ...filters, limit: PAGE_SIZE, offset });

  const html = items.map(listTile).join("");
  if (append) {
    archiveList.insertAdjacentHTML("beforeend", html);
  } else {
    archiveList.innerHTML = html || message("Nessun articolo corrisponde alla ricerca.");
  }
  loadMoreButton.hidden = offset + items.length >= total;
}

/** Aggiorna l'URL con i filtri attivi, senza ricaricare la pagina */
function syncUrl() {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value && !(key === "sort" && value === "recent")) query.set(key, value);
  }
  const search = query.toString();
  history.replaceState(null, "", search ? `?${search}#archivio` : location.pathname);
}

function applyFilters() {
  syncUrl();
  renderActiveCategory();
  loadArchive();
}

// ---------------------------------------------------------------------------
// Eventi
// ---------------------------------------------------------------------------

searchInput.addEventListener(
  "input",
  debounce(() => {
    filters.q = searchInput.value;
    applyFilters();
  }),
);

sortSelect.addEventListener("change", () => {
  filters.sort = sortSelect.value;
  applyFilters();
});

// Un solo ascoltatore per tutte le pillole: guardiamo quale è stata cliccata
chipList.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-tag]");
  if (!chip) return;
  filters.tag = chip.dataset.tag;
  for (const button of chipList.querySelectorAll("[data-tag]")) {
    const active = button === chip;
    button.classList.toggle("chip--active", active);
    button.setAttribute("aria-pressed", active);
  }
  applyFilters();
});

activeCategory.addEventListener("click", () => {
  filters.category = "";
  applyFilters();
});

loadMoreButton.addEventListener("click", () => loadArchive({ append: true }));

// ---------------------------------------------------------------------------
// Avvio
// ---------------------------------------------------------------------------

async function init() {
  searchInput.value = filters.q;
  sortSelect.value = filters.sort;
  try {
    await Promise.all([renderHighlights(), renderTopics(), renderTagChips()]);
    renderActiveCategory();
    await loadArchive();
  } catch (error) {
    console.error(error);
    archiveList.innerHTML = message("Non è stato possibile caricare gli articoli.", "error-message");
  }
}

init();
