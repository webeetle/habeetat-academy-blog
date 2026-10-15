import { useCallback, useEffect, useState } from "react";
import { useBeforeUnload, useNavigate, useParams } from "react-router";
import editIcon from "@frontend/assets/icons/modifica-bianca.svg";
import backIcon from "@frontend/assets/icons/indietro.svg";
import AutoTextarea from "../components/AutoTextarea.jsx";
import Button from "../components/Button.jsx";
import Panel from "../components/Panel.jsx";
import { Cover } from "../components/PostParts.jsx";
import TagEditor from "../components/TagEditor.jsx";
import { useApi } from "../hooks/useApi.js";
import { createPost, deletePost, getCategories, getPost, getTags, updatePost, uploadImage } from "../lib/api.js";
import { formatDate, postDate, STATUS_LABELS } from "../lib/utils.js";

const EMPTY_FORM = {
  title: "",
  excerpt: "",
  content: "",
  category: "generale",
  status: "draft",
  coverImage: null,
  tags: [],
};

/** Da articolo (forma delle API) a dati del form */
function toForm(post) {
  return {
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    category: post.category.slug,
    status: post.status,
    coverImage: post.coverImage,
    tags: post.tags.map((tag) => tag.name),
  };
}

function saveStatusLabel(saved, dirty) {
  if (!saved) return dirty ? "Nuovo articolo · Non salvato" : "Nuovo articolo";
  return `${STATUS_LABELS[saved.status]} · ${dirty ? "Modifiche non salvate" : "Salvato"}`;
}

export default function EditorPage() {
  const { slug } = useParams(); // undefined per /gestione/nuovo
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM); // ciò che c'è nel form
  const [saved, setSaved] = useState(null); // l'articolo come è salvato sul server (null = nuovo)
  const [dirty, setDirty] = useState(false); // ci sono modifiche non salvate?
  const [error, setError] = useState("");
  const [today] = useState(() => new Date().toISOString()); // la data di un articolo nuovo

  const categories = useApi(getCategories, []);
  const tags = useApi(getTags, []);

  // Modifica: carichiamo l'articolo e riempiamo il form
  useEffect(() => {
    if (!slug) return;
    let ignore = false;
    getPost(slug)
      .then((post) => {
        if (ignore) return;
        if (!post) return setError("Articolo non trovato: puoi crearne uno nuovo.");
        setSaved(post);
        setForm(toForm(post));
        setDirty(false);
      })
      .catch(() => !ignore && setError("Non è stato possibile caricare l'articolo."));
    return () => {
      ignore = true;
    };
  }, [slug]);

  // Se si prova a chiudere la scheda con modifiche non salvate, il browser chiede conferma
  useBeforeUnload(
    useCallback(
      (event) => {
        if (dirty) event.preventDefault();
      },
      [dirty],
    ),
  );

  function update(field, value) {
    setForm((previous) => ({ ...previous, [field]: value }));
    setDirty(true);
  }

  async function save(status = form.status) {
    setError("");
    try {
      const data = { ...form, status };
      const post = saved ? await updatePost(saved.slug, data) : await createPost(data);
      setSaved(post);
      setForm(toForm(post));
      setDirty(false);
      // Dopo il primo salvataggio l'indirizzo diventa quello della modifica
      if (!saved) navigate(`/gestione/${post.slug}`, { replace: true });
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove() {
    if (!saved) {
      if (!dirty || confirm("Vuoi buttare via questo articolo?")) navigate("/gestione");
      return;
    }
    if (!confirm("Vuoi eliminare questo articolo? Non si può annullare.")) return;
    try {
      await deletePost(saved.slug);
      navigate("/gestione");
    } catch (err) {
      setError(err.message);
    }
  }

  async function changeCover(event) {
    const [file] = event.target.files;
    event.target.value = ""; // così si può scegliere di nuovo lo stesso file
    if (!file) return;
    try {
      update("coverImage", await uploadImage(file));
    } catch (err) {
      setError(err.message);
    }
  }

  function handleSubmit(event) {
    event.preventDefault(); // niente ricaricamento della pagina: salviamo noi
    save();
  }

  const date = saved ? postDate(saved) : today;
  const isPublished = saved?.status === "published";
  const statusClass = saved ? (dirty ? "save-status--unsaved" : "save-status--saved") : "";

  return (
    <>
      <title>{saved ? `Modifica: ${saved.title} | Habeetat Academy` : "Nuovo articolo | Habeetat Academy"}</title>

      <header className="toolbar">
        <Button variant="outline" to="/gestione" icon={backIcon}>
          Indietro
        </Button>
        <p className={`save-status ${statusClass}`} role="status">
          {saveStatusLabel(saved, dirty)}
        </p>
        <div className="toolbar__group">
          <Button type="submit" form="editor-form" icon={editIcon}>
            Salva
          </Button>
          <Button variant="outline" onClick={() => save(isPublished ? "archived" : "published")}>
            {isPublished ? "Archivia" : "Pubblica"}
          </Button>
          <Button variant="danger" onClick={remove}>
            Elimina
          </Button>
        </div>
      </header>

      <main className="main">
        <form className="editor" id="editor-form" noValidate onSubmit={handleSubmit}>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="editor-meta">
            <label className="form-field">
              Categoria
              <select className="field" value={form.category} onChange={(e) => update("category", e.target.value)}>
                {categories.data?.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                    {c.slug === "generale" ? " (default)" : ""}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-field">
              Stato
              <select className="field" value={form.status} onChange={(e) => update("status", e.target.value)}>
                <option value="draft">Bozza</option>
                <option value="published">Pubblicato</option>
                <option value="archived">Archiviato</option>
              </select>
            </label>
          </div>

          <Panel compact aria-label="Copertina e titolo">
            <input
              className="visually-hidden"
              id="cover-input"
              type="file"
              accept="image/jpeg, image/png, image/webp"
              onChange={changeCover}
            />
            {form.coverImage ? (
              <div className="cover-preview">
                <Cover className="article-header__image" src={form.coverImage} alt="Immagine di copertina" />
                <label className="cover-preview__change" htmlFor="cover-input">
                  <img src={editIcon} alt="" width="12" height="12" />
                  Cambia immagine
                </label>
              </div>
            ) : (
              <label className="dropzone" htmlFor="cover-input">
                + Inserisci immagine
              </label>
            )}

            <TagEditor tags={form.tags} suggestions={tags.data ?? []} onChange={(value) => update("tags", value)} />

            <input
              className="editor-title"
              type="text"
              placeholder="Inserisci titolo"
              aria-label="Titolo"
              maxLength={120}
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
            />
            <AutoTextarea
              className="editor-excerpt"
              rows={1}
              placeholder="Scrivi in una o due frasi di cosa parla l'articolo"
              aria-label="Estratto"
              value={form.excerpt}
              onChange={(e) => update("excerpt", e.target.value)}
            />
            <p className="post-meta">{formatDate(date)}</p>
          </Panel>

          <Panel aria-label="Testo dell'articolo">
            <AutoTextarea
              className="editor-content"
              placeholder="Scrivi qui il testo dell'articolo. Puoi usare il Markdown: ## per i titoli, - per gli elenchi, > per le citazioni."
              aria-label="Testo dell'articolo, in Markdown"
              value={form.content}
              onChange={(e) => update("content", e.target.value)}
            />
          </Panel>
        </form>
      </main>
    </>
  );
}
