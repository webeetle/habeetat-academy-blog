import { formatDate, imageUrl, postDate, readingTime } from "../lib/utils.js";

/** "17 settembre 2026 · 7 min" */
export function PostMeta({ post }) {
  return (
    <p className="post-meta">
      {formatDate(postDate(post))} · {readingTime(post.content)} min
    </p>
  );
}

/** L'immagine di copertina, o un riquadro grigio se manca */
export function Cover({ src, className, alt = "" }) {
  if (!src) return <div className={`${className} image-placeholder`} />;
  return <img className={className} src={imageUrl(src)} alt={alt} />;
}

/** Messaggio per liste vuote ed errori */
export function Message({ error = false, children }) {
  return <p className={error ? "error-message" : "empty-state"}>{children}</p>;
}
