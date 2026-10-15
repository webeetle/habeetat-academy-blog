import { Link } from "react-router";

/** Card di "Sfoglia topic": filtra l'archivio per categoria */
export default function TopicTile({ category }) {
  const number = String(category.position).padStart(2, "0");
  return (
    <li>
      <Link className={`tile tile--${category.color}`} to={`/?category=${category.slug}#archivio`}>
        <span className="tile__number" aria-hidden="true">
          {number}
        </span>
        <span className="tile__name">{category.name}</span>
        <span className="tile__description">{category.description}</span>
      </Link>
    </li>
  );
}
