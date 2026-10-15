import { Link } from "react-router";
import { PostMeta } from "./PostParts.jsx";

/** Riga dell'archivio */
export default function ListTile({ post }) {
  return (
    <li>
      <Link className="list-tile" to={`/articoli/${post.slug}`}>
        <div className="list-tile__body">
          <h3 className="list-tile__title">{post.title}</h3>
          <p className="list-tile__excerpt">{post.excerpt}</p>
          <PostMeta post={post} />
        </div>
        <span className="list-tile__arrow" aria-hidden="true" />
      </Link>
    </li>
  );
}
