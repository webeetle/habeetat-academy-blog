import { useParams } from "react-router";
import backIcon from "@frontend/assets/icons/indietro.svg";
import handIcon from "@frontend/assets/icons/mano-bianca.svg";
import robotIcon from "@frontend/assets/icons/robot-ia.svg";
import { BadgeList } from "../components/Badges.jsx";
import Button from "../components/Button.jsx";
import Markdown from "../components/Markdown.jsx";
import Panel from "../components/Panel.jsx";
import PostCard from "../components/PostCard.jsx";
import { Cover, Message, PostMeta } from "../components/PostParts.jsx";
import { useApi } from "../hooks/useApi.js";
import { getPost, getSuggestedPosts } from "../lib/api.js";

export default function ArticlePage() {
  const { slug } = useParams();
  const { data, loading, error } = useApi(
    () => Promise.all([getPost(slug), getSuggestedPosts(slug)]),
    [slug],
  );
  const [post, suggested] = data ?? [];

  // Il sito pubblico mostra solo gli articoli pubblicati
  const notFound = !loading && !error && (!post || post.status !== "published");

  return (
    <>
      <title>{post ? `${post.title} | Habeetat Academy` : "Articolo | Habeetat Academy"}</title>

      <header className="toolbar">
        <Button variant="outline" to="/" icon={backIcon}>
          Indietro
        </Button>
        {post && !notFound && (
          <Button to={`/gestione/${post.slug}`} icon={handIcon}>
            Modifica
          </Button>
        )}
      </header>

      <main className="main">
        {error && <Message error>Non è stato possibile caricare l'articolo.</Message>}

        {notFound && (
          <Panel as="header" compact>
            <h1 className="article-header__title">Articolo non trovato</h1>
            <p className="article-header__excerpt">Forse è stato spostato o non è ancora pubblicato.</p>
          </Panel>
        )}

        {post && !notFound && (
          <>
            <Panel as="header" compact className="article-header">
              {post.coverImage && <Cover className="article-header__image" src={post.coverImage} />}
              <BadgeList tags={post.tags} />
              <h1 className="article-header__title">{post.title}</h1>
              <p className="article-header__excerpt">{post.excerpt}</p>
              <PostMeta post={post} />
            </Panel>

            {post.summary.length > 0 && (
              <section className="summary" aria-labelledby="summary-title">
                <h2 className="summary__title" id="summary-title">
                  L'articolo in un minuto
                </h2>
                <ul className="summary__list">
                  {post.summary.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="summary__note">
                  <img src={robotIcon} alt="" />
                  Riassunto generato con l'IA. Potrebbe non essere accurato.
                </p>
              </section>
            )}

            <Panel as="article" className="prose">
              <Markdown>{post.content}</Markdown>
            </Panel>

            {suggested.length > 0 && (
              <section className="section" aria-labelledby="suggested-title">
                <h2 className="section-title" id="suggested-title">
                  Articoli suggeriti
                </h2>
                <div className="post-grid">
                  {suggested.map((item) => (
                    <PostCard key={item.slug} post={item} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>
    </>
  );
}
