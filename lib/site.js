// Configuration globale du site, réutilisée pour le SEO, le RSS et le sitemap.
export const siteConfig = {
  name: "Scripturaire-Binaire",
  description: "Un blog sur l'art génératif et la création par le code.",
  url: "https://scripturaire-binaire.vercel.app",
  author: "Nathan Gillet",
  locale: "fr_FR",
};

// Construit une URL absolue à partir d'un chemin relatif.
export function absoluteUrl(pathname = "/") {
  return new URL(pathname, siteConfig.url).toString();
}
