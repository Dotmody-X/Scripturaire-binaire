import { getSortedPostsData } from "../lib/posts";
import { absoluteUrl } from "../lib/site";

const EXPERIMENTS = [
  "bouboule",
  "soundesign",
  "visuelive",
  "visuevolutif",
  "typodance",
  "fractal",
];

function buildSitemap(posts) {
  const urls = [
    absoluteUrl("/"),
    absoluteUrl("/experimentations"),
    ...posts.map((p) => absoluteUrl(`/articles/${p.slug}`)),
    ...EXPERIMENTS.map((id) => absoluteUrl(`/experimentations/${id}`)),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>`;
}

export async function getServerSideProps({ res }) {
  const posts = getSortedPostsData();
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate");
  res.write(buildSitemap(posts));
  res.end();
  return { props: {} };
}

export default function Sitemap() {
  return null;
}
