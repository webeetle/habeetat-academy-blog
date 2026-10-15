import { STATUS_LABELS } from "../lib/utils.js";

/** Le pillole dei tag */
export function BadgeList({ tags }) {
  return (
    <ul className="badge-list">
      {tags.map((tag) => (
        <li key={tag.slug} className="badge">
          {tag.name}
        </li>
      ))}
    </ul>
  );
}

/** Lo stato di un articolo: Bozza, Pubblicato, Archiviato */
export function StatusBadge({ status }) {
  return <span className={`status status--${status}`}>{STATUS_LABELS[status]}</span>;
}
