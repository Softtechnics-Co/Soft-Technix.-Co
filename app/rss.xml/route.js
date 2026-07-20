import { blogPosts as staticPosts } from "@/lib/data";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

const SITE_URL = "https://www.softtechnix.com";

function escapeXml(str = "") {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  let dynamicPosts = [];
  try {
    const snap = await getDocs(collection(db, "posts"));
    dynamicPosts = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch {
    dynamicPosts = [];
  }

  const all = [...dynamicPosts, ...staticPosts]
    .filter((p) => p.slug && p.title)
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

  const items = all
    .map(
      (post) => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <guid>${SITE_URL}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.date || Date.now()).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt || "")}</description>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Soft-Technix Blog</title>
    <link>${SITE_URL}/blog</link>
    <description>Project write-ups and updates from Soft-Technix.</description>
    <language>en</language>${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
