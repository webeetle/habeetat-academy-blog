/** "Mostrando 6 di 24 post" e i bottoni delle pagine */
export default function Pagination({ page, pageCount, shown, total, onChange }) {
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);

  return (
    <nav className="pagination" aria-label="Pagine della tabella">
      <p>
        Mostrando {shown} di {total} post
      </p>
      <ul className="pagination__pages">
        <li>
          <button
            className="page-button"
            type="button"
            aria-label="Pagina precedente"
            disabled={page === 1}
            onClick={() => onChange(page - 1)}
          >
            ‹
          </button>
        </li>
        {pages.map((number) => (
          <li key={number}>
            <button
              className="page-button"
              type="button"
              aria-current={number === page ? "page" : undefined}
              onClick={() => onChange(number)}
            >
              {number}
            </button>
          </li>
        ))}
        <li>
          <button
            className="page-button"
            type="button"
            aria-label="Pagina successiva"
            disabled={page === pageCount}
            onClick={() => onChange(page + 1)}
          >
            ›
          </button>
        </li>
      </ul>
    </nav>
  );
}
