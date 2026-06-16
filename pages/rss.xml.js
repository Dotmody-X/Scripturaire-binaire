import { getSortedPostsData } from "../lib/posts";
import { siteConfig, absoluteUrl } from "../lib/site";

function escapeXml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(dateStr) {
  const [day, month, year] = (dateStr || "").split("-");
  const date = new Date(`${year}-${month}-${day}`);
  return isNaN(date) ? new Date().toUTCString() : date.toUTCString();
}

function buildRss(posts) {
  const items = posts
    .map((post) => {
      const link = absoluteUrl(`/articles/${post.slug}`);
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${toRfc822(post.date)}</pubDate>
      <description>${escapeXml(post.excerpt || "")}</description>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(siteConfig.name)}</title>
    <link>${siteConfig.url}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>fr</language>
${items}
  </channel>
</rss>`;
}

export async function getServerSideProps({ res }) {
  const posts = getSortedPostsData();
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate");
  res.write(buildRss(posts));
  res.end();
  return { props: {} };
}

export default function Rss() {
  return null;
}
