import { useEffect } from "react";
import { useLocation } from "react-router";
import handIcon from "@frontend/assets/icons/mano-bianca.svg";
import Archive from "../components/Archive.jsx";
import Button from "../components/Button.jsx";
import FeaturedPost from "../components/FeaturedPost.jsx";
import Panel from "../components/Panel.jsx";
import PostCard from "../components/PostCard.jsx";
import { Message } from "../components/PostParts.jsx";
import TopicTile from "../components/TopicTile.jsx";
import { useApi } from "../hooks/useApi.js";
import { getCategories, getFeaturedPost, getPosts, getTags } from "../lib/api.js";

/** Tutto ciò che serve alla home, caricato in parallelo */
async function loadHome() {
  const [featured, recent, categories, tags] = await Promise.all([
    getFeaturedPost(),
    getPosts({ limit: 4 }),
    getCategories(),
    getTags(),
  ]);
  // L'articolo in evidenza è già mostrato sopra: non lo ripetiamo tra i recenti
  const recentPosts = recent.items.filter((post) => post.slug !== featured?.slug).slice(0, 3);
  return { featured, recentPosts, categories, tags };
}

export default function HomePage() {
  const { data, error } = useApi(loadHome, []);
  const { hash } = useLocation();

  // Dalle card dei topic si arriva a /?category=…#archivio: scorriamo fino all'archivio
  useEffect(() => {
    if (hash && data) document.querySelector(hash)?.scrollIntoView();
  }, [hash, data]);

  return (
    <>
      <title>Blog | Habeetat Academy</title>

      <header className="toolbar">
        <div className="toolbar__group toolbar__group--end">
          <Button variant="outline" to="/gestione">
            Gestisci articoli
          </Button>
          <Button to="/gestione/nuovo" icon={handIcon}>
            Scrivi
          </Button>
        </div>
      </header>

      <main className="main">
        <Panel>
          <h1 className="page-title">Blog</h1>
          <hr className="separator" />
          <p className="lead">
            Impara le basi, scopri quali competenze ti servono e vivi dall'interno il lavoro quotidiano di chi
            sviluppa software.
          </p>
        </Panel>

        {error && <Message error>Non è stato possibile caricare il blog. Il backend è acceso?</Message>}

        {data && (
          <>
            <section className="section" aria-labelledby="featured-title">
              <h2 className="section-title" id="featured-title">
                In evidenza
              </h2>
              {data.featured && <FeaturedPost post={data.featured} />}
            </section>

            <section className="section" aria-labelledby="recent-title">
              <h2 className="section-title" id="recent-title">
                Articoli recenti
              </h2>
              <div className="post-grid">
                {data.recentPosts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            </section>

            <section className="section" aria-labelledby="topics-title">
              <h2 className="section-title" id="topics-title">
                Sfoglia topic
              </h2>
              <ul className="topic-list">
                {data.categories
                  .filter((category) => category.postCount > 0)
                  .map((category) => (
                    <TopicTile key={category.slug} category={category} />
                  ))}
              </ul>
            </section>

            <Archive tags={data.tags} categories={data.categories} />
          </>
        )}
      </main>
    </>
  );
}
