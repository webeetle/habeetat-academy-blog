import { Link } from "react-router";
import { BadgeList } from "./Badges.jsx";
import { Cover, PostMeta } from "./PostParts.jsx";

/** Card di "Articoli recenti" e "Articoli suggeriti" */
export default function PostCard({ post }) {
  return (
    <Link className="card" to={`/articoli/${post.slug}`}>
      <Cover className="card__image" src={post.coverImage} />
      <BadgeList tags={post.tags} />
      <h3 className="card__title">{post.title}</h3>
      <p className="card__excerpt">{post.excerpt}</p>
      <PostMeta post={post} />
    </Link>
  );
}
