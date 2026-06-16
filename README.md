# Scripturaire-Binaire

Blog personnel sur **l'art génératif et la création par le code** : des articles de fond (classés par catégories) et une galerie d'**expérimentations interactives** réalisées en JavaScript / p5.js.

🔗 En ligne : https://scripturaire-binaire.vercel.app

## Stack technique

- [Next.js 15](https://nextjs.org) (Pages Router) en génération statique
- Contenu rédigé en **Markdown** (`/content`), métadonnées via [gray-matter](https://github.com/jonschlinkert/gray-matter)
- Conversion Markdown → HTML avec [remark](https://github.com/remarkjs/remark) (`remark-gfm`, `remark-external-links`, `remark-html`)
- Déploiement sur [Vercel](https://vercel.com)

## Démarrer en local

```bash
npm install
npm run dev
```

Le site est disponible sur http://localhost:3000.

## Scripts

| Commande        | Description                      |
| --------------- | -------------------------------- |
| `npm run dev`   | Serveur de développement         |
| `npm run build` | Build de production              |
| `npm run start` | Sert le build de production      |
| `npm run lint`  | Analyse statique (ESLint / Next) |

## Structure du projet

```
content/                 Articles en Markdown (1 fichier = 1 article)
lib/posts.js             Lecture / tri des articles, rendu Markdown
lib/site.js              Configuration globale (SEO, RSS, sitemap)
pages/index.js           Page d'accueil : liste, recherche, filtres
pages/articles/[slug].js Page d'un article
pages/experimentations/  Galerie + page de détail des expérimentations
pages/rss.xml.js         Flux RSS généré dynamiquement
pages/sitemap.xml.js     Sitemap généré dynamiquement
public/                  Images, polices et démos interactives (p5.js)
styles/                  CSS global + modules
```

## Ajouter un article

Créer un fichier `content/mon-article.md` avec ce frontmatter :

```markdown
---
title: "Titre de l'article"
image: "/images/dossier/cover.jpg"
date: "31-12-2024"        # format JJ-MM-AAAA
excerpt: "Résumé court affiché sur la page d'accueil."
category: "art génératif" # doit correspondre à une catégorie existante
author: "Nathan Gillet"
---

Contenu de l'article en Markdown…
```

L'article apparaît automatiquement sur la page d'accueil, trié par date.
