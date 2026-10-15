import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { useDebouncedValue } from "../hooks/useDebouncedValue.js";
import { getPosts } from "../lib/api.js";
import Button from "./Button.jsx";
import ListTile from "./ListTile.jsx";
import Panel from "./Panel.jsx";
import { Message } from "./PostParts.jsx";

const PAGE_SIZE = 6;

/** L'archivio della home: ricerca, ordinamento, filtri e "Carica altri articoli" */
export default function Archive({ tags, categories }) {
  // I filtri vivono nell'URL (/?tag=css&sort=title): un link riapre la stessa ricerca
  const [searchParams, setSearchParams] = useSearchParams();
  const tag = searchParams.get("tag") ?? "";
  const category = searchParams.get("category") ?? "";
  const sort = searchParams.get("sort") ?? "recent";

  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const q = useDebouncedValue(search);

  const [posts, setPosts] = useState([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState(null);

  function setFilter(name, value) {
    // Partiamo dall'URL attuale del browser e non da searchParams: se due filtri cambiano
    // uno subito dopo l'altro, searchParams potrebbe non contenere ancora il primo.
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(name, value);
    else next.delete(name);
    setSearchParams(next, { replace: true });
  }

  // La ricerca entra nell'URL solo quando si smette di scrivere
  useEffect(() => {
    setFilter("q", q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  // Ogni volta che cambia un filtro si riparte dalla prima pagina
  useEffect(() => {
    let ignore = false;
    getPosts({ q, tag, category, sort, limit: PAGE_SIZE, offset: 0 })
      .then((result) => {
        if (ignore) return;
        setPosts(result.items);
        setTotal(result.total);
        setError(null);
      })
      .catch((err) => !ignore && setError(err));
    return () => {
      ignore = true;
    };
  }, [q, tag, category, sort]);

  async function loadMore() {
    try {
      const result = await getPosts({ q, tag, category, sort, limit: PAGE_SIZE, offset: posts.length });
      setPosts((previous) => [...previous, ...result.items]);
      setTotal(result.total);
    } catch (err) {
      setError(err);
    }
  }

  const activeCategory = categories.find((c) => c.slug === category);
  const chips = [{ slug: "", name: "Tutto" }, ...tags];

  return (
    <Panel className="archive" id="archivio" aria-labelledby="archive-title">
      <h2 className="page-title page-title--md" id="archive-title">
        Archivio
      </h2>

      <div className="archive-controls">
        <div className="archive-search" role="search">
          <label className="visually-hidden" htmlFor="archive-search">
            Cerca articolo
          </label>
          <input
            className="field field--search"
            id="archive-search"
            type="search"
            placeholder="Cerca articolo..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <label className="visually-hidden" htmlFor="archive-sort">
            Ordina
          </label>
          <select
            className="field"
            id="archive-sort"
            value={sort}
            onChange={(event) => setFilter("sort", event.target.value === "recent" ? "" : event.target.value)}
          >
            <option value="recent">Più recenti</option>
            <option value="oldest">Meno recenti</option>
            <option value="title">Titolo A–Z</option>
          </select>
        </div>

        <div className="filters">
          <span className="filters__label">Filtra</span>
          {activeCategory && (
            <button
              className="chip chip--active"
              type="button"
              aria-label={`Rimuovi il filtro topic ${activeCategory.name}`}
              onClick={() => setFilter("category", "")}
            >
              Topic: {activeCategory.name} <span aria-hidden="true">✕</span>
            </button>
          )}
          <ul className="chip-list">
            {chips.map((chip) => (
              <li key={chip.slug}>
                <button
                  className={chip.slug === tag ? "chip chip--active" : "chip"}
                  type="button"
                  aria-pressed={chip.slug === tag}
                  onClick={() => setFilter("tag", chip.slug)}
                >
                  {chip.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ul className="archive-list">
        {error && <Message error>Non è stato possibile caricare gli articoli.</Message>}
        {!error && posts.length === 0 && <Message>Nessun articolo corrisponde alla ricerca.</Message>}
        {posts.map((post) => (
          <ListTile key={post.slug} post={post} />
        ))}
      </ul>

      {posts.length < total && (
        <Button variant="outline" className="load-more" onClick={loadMore}>
          Carica altri articoli
        </Button>
      )}
    </Panel>
  );
}
