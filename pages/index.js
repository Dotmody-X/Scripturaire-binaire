import Link from "next/link";
import { useState } from "react";
import Head from "next/head";
import styles from "@/styles/Home.module.css";
import { getSortedPostsData } from "../lib/posts";
import { siteConfig, absoluteUrl } from "../lib/site";

const CATEGORIES = [
  "all",
  "algorithmes créatifs",
  "art génératif",
  "audio-visuel & génératif",
  "code & esthétique",
  "créations interactives",
  "données & visualisation",
  "expositions & évènements",
  "IA & art",
  "outils & technologies",
  "portraits d'artistes",
  "ressources & inspirations",
];

// Fonction pour récupérer les données des articles
export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}

// Composant principal de la page d'accueil
export default function Home({ allPostsData }) {
  const [selectedCategory, setSelectedCategory] = useState("all"); // Catégorie sélectionnée
  const [searchQuery, setSearchQuery] = useState(""); // Texte de recherche

  // Gestion du filtrage par catégorie et par recherche (champs facultatifs sécurisés)
  const query = searchQuery.trim().toLowerCase();
  const filteredPosts = allPostsData.filter((post) => {
    const matchesCategory =
      selectedCategory === "all" || post.category === selectedCategory;
    const haystack = `${post.title || ""} ${post.excerpt || ""}`.toLowerCase();
    const matchesSearch = query === "" || haystack.includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className={styles.container}>
      <Head>
        <title>{siteConfig.name}</title>
        <meta name="description" content={siteConfig.description} />
        <link rel="canonical" href={siteConfig.url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={siteConfig.name} />
        <meta property="og:description" content={siteConfig.description} />
        <meta property="og:url" content={siteConfig.url} />
        <meta property="og:locale" content={siteConfig.locale} />
        <meta property="og:image" content={absoluteUrl("/images/AG/couv1.png")} />
        <meta name="twitter:card" content="summary_large_image" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${siteConfig.name} — flux RSS`}
          href="/rss.xml"
        />
      </Head>

      {/* Header avec le logo et la barre de recherche */}
      <header className={styles.header}>
        <h1 className={styles.title}>Scripturaire-Binaire</h1>
        <div className={styles.searchContainer}>
          <label htmlFor="search" className={styles.srOnly}>
            Rechercher un article
          </label>
          <input
            id="search"
            type="search"
            placeholder="Rechercher..."
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.contentWrapper}>
          {/* Section Catégories */}
          <aside className={styles.categories}>
            <h3>Catégories</h3>
            <div className={styles.underline}></div>
            <ul>
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    className={`${styles.categoryButton} ${
                      selectedCategory === category ? styles.activeCategory : ""
                    }`}
                    aria-pressed={selectedCategory === category}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                </li>
              ))}
              {/* Ajoute le lien pour Expérimentations */}
              <li>
                <Link href="/experimentations">Visuel des expérimentations</Link>
              </li>
            </ul>
          </aside>

          {/* Section Articles */}
          <section className={styles.articlesSection}>
            <h2>Articles récents</h2>
            <div className={styles.underline}></div>
            <ul className={styles.articlesList}>
              {filteredPosts.map(({ slug, title, date, excerpt, image }) => (
                <li key={slug} className={styles.article}>
                  <Link href={`/articles/${slug}`}>
                    {image && (
                      <img
                        src={image}
                        alt={`Image de ${title}`}
                        className={styles.articleImage}
                        loading="lazy"
                      />
                    )}
                    <h3>{title}</h3>
                    <small>{date}</small>
                    <p>{excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
