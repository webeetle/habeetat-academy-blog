// Editor: nuovo articolo (editor.html) o modifica (editor.html?slug=…).

import {
  createPost,
  deletePost,
  getCategories,
  getPost,
  getTags,
  updatePost,
  uploadImage,
} from "../api.js";
import { STATUS_LABELS } from "../components.js";
import { escapeHtml, formatDate, postDate } from "../utils.js";

const form = document.querySelector("#editor-form");
const saveStatus = document.querySelector("#save-status");
const statusButton = document.querySelector("#status-button");
const deleteButton = document.querySelector("#delete-button");
const errorBox = document.querySelector("#form-error");
const categorySelect = form.elements.category;
const statusSelect = form.elements.status;
const coverInput = form.elements.cover;
const dropzone = document.querySelector("#dropzone");
const coverPreview = document.querySelector("#cover-preview");
const tagList = document.querySelector("#tag-list");
const addTagButton = document.querySelector("#add-tag");
const tagInput = document.querySelector("#tag-input");
const dateLabel = document.querySelector("#post-date");

// Lo stato dell'editor
let slug = new URLSearchParams(location.search).get("slug");
let savedStatus = null; // lo stato salvato dell'articolo (null = mai salvato)
let cover = null;
let tags = [];
let dirty = false; // ci sono modifiche non salvate?

// ---------------------------------------------------------------------------
// Disegno
// ---------------------------------------------------------------------------

function renderSaveStatus() {
  if (!savedStatus) {
    saveStatus.textContent = dirty ? "Nuovo articolo · Non salvato" : "Nuovo articolo";
    saveStatus.className = "save-status";
  } else {
    saveStatus.textContent = `${STATUS_LABELS[savedStatus]} · ${dirty ? "Modifiche non salvate" : "Salvato"}`;
    saveStatus.className = `save-status ${dirty ? "save-status--unsaved" : "save-status--saved"}`;
  }
  // Il secondo bottone cambia: un articolo pubblicato si archivia, gli altri si pubblicano
  statusButton.textContent = savedStatus === "published" ? "Archivia" : "Pubblica";
}

function renderCover() {
  dropzone.hidden = Boolean(cover);
  coverPreview.hidden = !cover;
  coverPreview.innerHTML = cover
    ? `
      <img class="article-header__image" src="${escapeHtml(cover)}" alt="Immagine di copertina">
      <label class="cover-preview__change" for="cover-input">
        <img src="assets/icons/modifica-bianca.svg" alt="" width="12" height="12">
        Cambia immagine
      </label>
    `
    : "";
}

function renderTags() {
  tagList.innerHTML = tags
    .map(
      (name, index) => `
        <li>
          <button class="badge badge--button" type="button" data-index="${index}"
            aria-label="Rimuovi il tag ${escapeHtml(name)}">${escapeHtml(name)} ✕</button>
        </li>
      `,
    )
    .join("");
}

function showError(text = "") {
  errorBox.textContent = text;
  errorBox.hidden = !text;
}

function markDirty() {
  dirty = true;
  renderSaveStatus();
}

// I campi di testo crescono insieme al contenuto
function autoResize(textarea) {
  textarea.style.height = "auto";
  textarea.style.height = `${textarea.scrollHeight}px`;
}

// ---------------------------------------------------------------------------
// Caricamento
// ---------------------------------------------------------------------------

async function fillOptions() {
  const [categories, existingTags] = await Promise.all([getCategories(), getTags()]);
  categorySelect.innerHTML = categories
    .map((c) => `<option value="${c.slug}">${escapeHtml(c.name)}${c.slug === "generale" ? " (default)" : ""}</option>`)
    .join("");
  categorySelect.value = "generale";
  document.querySelector("#tag-suggestions").innerHTML = existingTags
    .map((tag) => `<option value="${escapeHtml(tag.name)}"></option>`)
    .join("");
}

function fillForm(post) {
  document.title = `Modifica: ${post.title} | Habeetat Academy`;
  form.elements.title.value = post.title;
  form.elements.excerpt.value = post.excerpt;
  form.elements.content.value = post.content;
  categorySelect.value = post.category.slug;
  statusSelect.value = post.status;
  cover = post.coverImage;
  tags = post.tags.map((tag) => tag.name);
  savedStatus = post.status;
  dateLabel.textContent = formatDate(postDate(post));
  deleteButton.textContent = "Elimina";
}

async function init() {
  dateLabel.textContent = formatDate(new Date().toISOString());
  await fillOptions();

  if (slug) {
    const post = await getPost(slug);
    if (!post) {
      showError("Articolo non trovato: puoi crearne uno nuovo.");
      slug = null;
    } else {
      fillForm(post);
    }
  }
  renderCover();
  renderTags();
  renderSaveStatus();
  autoResize(form.elements.excerpt);
  autoResize(form.elements.content);
}

// ---------------------------------------------------------------------------
// Salvataggio
// ---------------------------------------------------------------------------

function formData() {
  return {
    title: form.elements.title.value,
    excerpt: form.elements.excerpt.value,
    content: form.elements.content.value,
    category: categorySelect.value,
    status: statusSelect.value,
    coverImage: cover,
    tags,
  };
}

async function save(status = statusSelect.value) {
  showError();
  try {
    const data = { ...formData(), status };
    const post = slug ? await updatePost(slug, data) : await createPost(data);

    // Dopo il primo salvataggio l'URL diventa quello della modifica
    if (!slug) history.replaceState(null, "", `editor.html?slug=${encodeURIComponent(post.slug)}`);
    slug = post.slug;
    savedStatus = post.status;
    statusSelect.value = post.status;
    dateLabel.textContent = formatDate(postDate(post));
    dirty = false;
    renderSaveStatus();
  } catch (error) {
    showError(error.message);
  }
}

// ---------------------------------------------------------------------------
// Eventi
// ---------------------------------------------------------------------------

form.addEventListener("submit", (event) => {
  event.preventDefault(); // niente ricaricamento della pagina: salviamo noi
  save();
});

statusButton.addEventListener("click", () => {
  save(savedStatus === "published" ? "archived" : "published");
});

deleteButton.addEventListener("click", async () => {
  if (!slug) {
    if (!dirty || confirm("Vuoi buttare via questo articolo?")) {
      dirty = false;
      location.href = "gestione.html";
    }
    return;
  }
  if (!confirm("Vuoi eliminare questo articolo? Non si può annullare.")) return;
  try {
    await deletePost(slug);
    dirty = false;
    location.href = "gestione.html";
  } catch (error) {
    showError(error.message);
  }
});

form.addEventListener("input", (event) => {
  if (event.target.tagName === "TEXTAREA") autoResize(event.target);
  if (event.target !== tagInput) markDirty();
});
form.addEventListener("change", (event) => {
  if (event.target === categorySelect || event.target === statusSelect) markDirty();
});

coverInput.addEventListener("change", async () => {
  const [file] = coverInput.files;
  if (!file) return;
  showError();
  try {
    cover = await uploadImage(file);
    renderCover();
    markDirty();
  } catch (error) {
    showError(error.message);
  }
  coverInput.value = ""; // così si può scegliere di nuovo lo stesso file
});

// Tag: "+" mostra il campo, Invio aggiunge, ✕ rimuove
addTagButton.addEventListener("click", () => {
  tagInput.hidden = false;
  tagInput.focus();
});

function addTag() {
  const name = tagInput.value.trim();
  if (name && !tags.some((tag) => tag.toLowerCase() === name.toLowerCase())) {
    tags.push(name);
    renderTags();
    markDirty();
  }
  tagInput.value = "";
  tagInput.hidden = true;
}

tagInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault(); // altrimenti Invio salverebbe tutto il form
    addTag();
  }
  if (event.key === "Escape") {
    tagInput.value = "";
    tagInput.hidden = true;
  }
});
tagInput.addEventListener("blur", addTag);

tagList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-index]");
  if (!button) return;
  tags.splice(Number(button.dataset.index), 1);
  renderTags();
  markDirty();
});

// Se si prova a uscire con modifiche non salvate, il browser chiede conferma
window.addEventListener("beforeunload", (event) => {
  if (dirty) event.preventDefault();
});

init().catch((error) => {
  console.error(error);
  showError("Non è stato possibile caricare l'editor.");
});
