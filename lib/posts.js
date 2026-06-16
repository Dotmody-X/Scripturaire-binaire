import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";
import externalLinks from "remark-external-links";


const contentDirectory = path.join(process.cwd(), "content");

// Convertit une date "DD-MM-YYYY" en objet Date (tri / formatage)
function parseDate(value) {
  if (typeof value !== "string") return new Date(0);
  const [day, month, year] = value.split("-");
  return new Date(`${year}-${month}-${day}`);
}

// Récupère les données triées des articles
export function getSortedPostsData() {
  const fileNames = fs.readdirSync(contentDirectory);

  const allPostsData = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, "");
    const fullPath = path.join(contentDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");

    const { data, content } = matter(fileContents);

    return {
      slug,
      ...data,
      content,
    };
  });

  // Trier les articles par date décroissante (du plus récent au plus ancien)
  return allPostsData.sort((a, b) => parseDate(b.date) - parseDate(a.date));
}


// Récupère tous les slugs des articles
export function getAllPostSlugs() {
  const fileNames = fs.readdirSync(contentDirectory);
  return fileNames.map((fileName) => ({
    params: {
      slug: fileName.replace(/\.md$/, ""),
    },
  }));
}

// Récupère les données complètes d’un article spécifique
export async function getPostData(slug) {
  const fullPath = path.join(contentDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");

  // Utilise gray-matter pour parser les métadonnées et le contenu
  const { data, content } = matter(fileContents);

  // Convertit le contenu Markdown en HTML :
  // - gfm : tableaux, listes de tâches, liens automatiques…
  // - externalLinks : ouvre les liens externes dans un nouvel onglet, en sécurité
  const processedContent = await remark()
    .use(gfm)
    .use(externalLinks, { target: "_blank", rel: ["noopener", "noreferrer"] })
    .use(html, { sanitize: false })
    .process(content);

  const contentHtml = processedContent.toString();

  return {
    slug,
    ...data,
    contentHtml,
  };
}
