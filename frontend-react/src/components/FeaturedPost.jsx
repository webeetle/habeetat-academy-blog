import { Link } from "react-router";
import { BadgeList } from "./Badges.jsx";
import { Cover, PostMeta } from "./PostParts.jsx";

/** Il riquadro azzurro "In evidenza" */
export default function FeaturedPost({ post }) {
  return (
    <Link className="featured" to={`/articoli/${post.slug}`}>
      <Cover className="featured__image" src={post.coverImage} />
      <div>
        <BadgeList tags={post.tags} />
        <h3 className="featured__title">{post.title}</h3>
        <p className="featured__excerpt">{post.excerpt}</p>
        <PostMeta post={post} />
      </div>
    </Link>
  );
}
