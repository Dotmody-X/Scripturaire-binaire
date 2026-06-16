import { getAllPostSlugs, getPostData } from "../../lib/posts";
import { siteConfig, absoluteUrl } from "../../lib/site";
import Head from "next/head";
import Link from "next/link";
import styles from "../../styles/Article.module.css";

export async function getStaticPaths() {
  const paths = getAllPostSlugs();
  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const postData = await getPostData(params.slug);
  return {
    props: {
      postData,
    },
  };
}

export default function Article({ postData }) {
  // Les liens externes sont déjà gérés côté Markdown (remark-external-links).
  const pageTitle = `${postData.title} — ${siteConfig.name}`;
  const description = postData.excerpt || siteConfig.description;
  const pageUrl = absoluteUrl(`/articles/${postData.slug}`);
  const imageUrl = postData.image ? absoluteUrl(postData.image) : undefined;

  return (
    <div>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={pageUrl} />

        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={postData.title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:locale" content={siteConfig.locale} />
        {imageUrl && <meta property="og:image" content={imageUrl} />}

        {/* Twitter Card */}
        <meta name="twitter:card" content={imageUrl ? "summary_large_image" : "summary"} />
        <meta name="twitter:title" content={postData.title} />
        <meta name="twitter:description" content={description} />
        {imageUrl && <meta name="twitter:image" content={imageUrl} />}
      </Head>

      {/* Conteneur pour le titre et le fil d'Ariane */}
      <div className={styles.titleContainer}>
        <nav className={styles.breadcrumb}>
          <Link href="/">Accueil</Link>
          {" / "}
          <span>{postData.category}</span>
        </nav>
        <h1 className={styles.articleTitle}>{postData.title}</h1>
      </div>

      {/* Contenu de l'article */}
      <article className={styles.article}>
        {postData.image && (
          <img
            src={postData.image}
            alt={`Illustration pour ${postData.title}`}
            className={styles.articleImage}
          />
        )}

        {/* Conteneur pour la date et l'auteur */}
        <div className={styles.articleInfo}>
          <p className={styles.articleDate}>
            <strong>Fait le </strong> {postData.date}
          </p>
          <p className={styles.articleAuthor}>
            <strong>Par </strong> {postData.author}
          </p>
        </div>

        <div dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
      </article>
    </div>
  );
}
