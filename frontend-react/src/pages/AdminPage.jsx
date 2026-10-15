import { useState } from "react";
import { Link } from "react-router";
import backIcon from "@frontend/assets/icons/indietro.svg";
import { StatusBadge } from "../components/Badges.jsx";
import Button from "../components/Button.jsx";
import Pagination from "../components/Pagination.jsx";
import { useApi } from "../hooks/useApi.js";
import { useDebouncedValue } from "../hooks/useDebouncedValue.js";
import { deletePost, getCategories, getPosts, setPostStatus } from "../lib/api.js";
import { formatShortDate, postDate } from "../lib/utils.js";

const PAGE_SIZE = 6;

/** Una riga della tabella: le azioni dipendono dallo stato dell'articolo */
function PostRow({ post, onAction }) {
  return (
    <tr>
      <td>
        <div className="table__title">{post.title}</div>
        <div className="table__category">{post.category.name}</div>
      </td>
      <td>
        <StatusBadge status={post.status} />
      </td>
      <td className="table__date">{formatShortDate(postDate(post))}</td>
      <td>
        <div className="actions">
          <Link className="action" to={`/gestione/${post.slug}`}>
            Modifica
          </Link>
          {post.status === "published" && (
            <button className="action" type="button" onClick={() => onAction("archive", post)}>
              Archivia
            </button>
          )}
          {post.status === "draft" && (
            <button className="action" type="button" onClick={() => onAction("publish", post)}>
              Pubblica
            </button>
          )}
          <button className="action action--danger" type="button" onClick={() => onAction("delete", post)}>
            Elimina
          </button>
        </div>
      </td>
    </tr>
  );
}

export default function AdminPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("recent");
  const [page, setPage] = useState(1);
  const q = useDebouncedValue(search);

  const categories = useApi(getCategories, []);
  const posts = useApi(
    () => getPosts({ q, category, status, sort, limit: PAGE_SIZE, offset: (page - 1) * PAGE_SIZE }),
    [q, category, status, sort, page],
  );

  /** Cambiare un filtro riporta alla prima pagina */
  const changeFilter = (setter) => (event) => {
    setter(event.target.value);
    setPage(1);
  };

  async function handleAction(action, post) {
    try {
      if (action === "publish") await setPostStatus(post.slug, "published");
      if (action === "archive") await setPostStatus(post.slug, "archived");
      if (action === "delete") {
        if (!confirm(`Vuoi eliminare "${post.title}"? Non si può annullare.`)) return;
        await deletePost(post.slug);
        // Se era l'ultimo articolo della pagina, torniamo alla pagina precedente
        if (posts.data.items.length === 1 && page > 1) return setPage(page - 1);
      }
      posts.reload();
    } catch (error) {
      alert(error.message);
    }
  }

  const items = posts.data?.items ?? [];
  const total = posts.data?.total ?? 0;

  return (
    <>
      <title>Gestione post | Habeetat Academy</title>

      <header className="toolbar">
        <Button variant="outline" to="/" icon={backIcon}>
          Indietro
        </Button>
        <Button to="/gestione/nuovo">+ Nuovo post</Button>
      </header>

      <main className="main">
        <div>
          <h1 className="page-title page-title--md">Gestione post</h1>
          <p className="admin-subtitle">
            Crea, modifica, pubblica, archivia o elimina i post del blog, indipendentemente dal loro stato.
          </p>

          <div className="admin-filters" role="search">
            <input
              className="field field--search"
              type="search"
              placeholder="Cerca per titolo..."
              aria-label="Cerca per titolo"
              value={search}
              onChange={changeFilter(setSearch)}
            />
            <select className="field" aria-label="Categoria" value={category} onChange={changeFilter(setCategory)}>
              <option value="">Tutte le categorie</option>
              {categories.data?.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
            <select className="field" aria-label="Stato" value={status} onChange={changeFilter(setStatus)}>
              <option value="all">Tutti gli stati</option>
              <option value="published">Pubblicato</option>
              <option value="draft">Bozza</option>
              <option value="archived">Archiviato</option>
            </select>
            <select className="field" aria-label="Ordina" value={sort} onChange={changeFilter(setSort)}>
              <option value="recent">Più recenti</option>
              <option value="oldest">Meno recenti</option>
              <option value="title">Titolo A–Z</option>
            </select>
          </div>
        </div>

        <div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th className="table__col-title" scope="col">Titolo</th>
                  <th className="table__col-status" scope="col">Stato</th>
                  <th className="table__col-date" scope="col">Data</th>
                  <th scope="col">Azioni</th>
                </tr>
              </thead>
              <tbody>
                {posts.error && (
                  <tr>
                    <td colSpan={4} className="error-message">Non è stato possibile caricare i post.</td>
                  </tr>
                )}
                {!posts.loading && !posts.error && items.length === 0 && (
                  <tr>
                    <td colSpan={4} className="empty-state">Nessun post trovato.</td>
                  </tr>
                )}
                {items.map((post) => (
                  <PostRow key={post.slug} post={post} onAction={handleAction} />
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            page={page}
            pageCount={Math.max(1, Math.ceil(total / PAGE_SIZE))}
            shown={items.length}
            total={total}
            onChange={setPage}
          />
        </div>
      </main>
    </>
  );
}
