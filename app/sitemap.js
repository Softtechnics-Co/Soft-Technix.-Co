import { blogPosts as staticPosts, caseStudies as staticStudies, projects } from "@/lib/data";

const SITE_URL = "https://www.softtechnix.com";
const FIRESTORE_PROJECT_ID = "softtechnix-1cce1";

// Re-generate at most once an hour — keeps the sitemap current with new
// blog posts / case studies added from the admin panel without needing a
// full redeploy every time.
export const revalidate = 3600;

export default async function sitemap() {
  const staticRoutes = [
    { route: "", priority: 1, changeFrequency: "weekly" },
    { route: "/about", priority: 0.8, changeFrequency: "monthly" },
    { route: "/services", priority: 0.9, changeFrequency: "monthly" },
    { route: "/portfolio", priority: 0.8, changeFrequency: "weekly" },
    { route: "/case-studies", priority: 0.7, changeFrequency: "weekly" },
    { route: "/pricing", priority: 0.8, changeFrequency: "monthly" },
    { route: "/blog", priority: 0.7, changeFrequency: "daily" },
    { route: "/careers", priority: 0.5, changeFrequency: "weekly" },
    { route: "/social-media-marketing", priority: 0.7, changeFrequency: "monthly" },
    { route: "/ai-marketing", priority: 0.7, changeFrequency: "monthly" },
    { route: "/seo", priority: 0.7, changeFrequency: "monthly" },
    { route: "/quote", priority: 0.6, changeFrequency: "monthly" },
    { route: "/leave-a-review", priority: 0.3, changeFrequency: "yearly" },
    { route: "/contact", priority: 0.6, changeFrequency: "monthly" },
    { route: "/terms", priority: 0.2, changeFrequency: "yearly" },
    { route: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  ].map(({ route, priority, changeFrequency }) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));

  // Portfolio case-study pages are static (generateStaticParams from lib/data.js).
  const portfolioRoutes = projects.map((p) => ({
    url: `${SITE_URL}/portfolio/${p.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Blog posts & case studies the admin added through Firestore, merged with
  // whatever's hardcoded in lib/data.js. Read via the plain Firestore REST
  // API (one-shot fetch, no persistent gRPC connection) — the browser-oriented
  // firebase/firestore SDK isn't a good fit for a build-time/server route
  // like this one. Wrapped in try/catch so a slow/unreachable Firestore never
  // breaks the whole sitemap.
  const [dynamicBlogDocs, dynamicCaseStudyDocs] = await Promise.all([
    fetchFirestoreCollection("posts"),
    fetchFirestoreCollection("caseStudies"),
  ]);

  const allBlogPosts = dedupeBySlug([...dynamicBlogDocs, ...staticPosts]);
  const allCaseStudies = dedupeBySlug([...dynamicCaseStudyDocs, ...staticStudies]);

  const blogRoutes = allBlogPosts
    .filter((post) => post.slug)
    .map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: toDate(post.date),
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  const caseStudyRoutes = allCaseStudies
    .filter((study) => study.slug)
    .map((study) => ({
      url: `${SITE_URL}/case-studies/${study.slug}`,
      lastModified: toDate(study.createdAt),
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  return [...staticRoutes, ...portfolioRoutes, ...blogRoutes, ...caseStudyRoutes];
}

// Reads a whole Firestore collection via the REST API and converts Firestore's
// typed-value document format into plain JS objects. No SDK, no persistent
// connection — just a single GET request with a short timeout.
async function fetchFirestoreCollection(name) {
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT_ID}/databases/(default)/documents/${name}?pageSize=300`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(url, { signal: controller.signal, next: { revalidate: 3600 } });
    clearTimeout(timeout);
    if (!res.ok) throw new Error(`Firestore REST ${name} returned ${res.status}`);
    const data = await res.json();
    return (data.documents || []).map((doc) => firestoreDocToPlainObject(doc));
  } catch (err) {
    console.error(`sitemap: couldn't fetch Firestore collection "${name}"`, err);
    return [];
  }
}

function firestoreDocToPlainObject(doc) {
  const fields = doc.fields || {};
  const obj = {};
  for (const key of Object.keys(fields)) {
    obj[key] = firestoreValueToPlain(fields[key]);
  }
  return obj;
}

function firestoreValueToPlain(value) {
  if (value.stringValue !== undefined) return value.stringValue;
  if (value.integerValue !== undefined) return Number(value.integerValue);
  if (value.doubleValue !== undefined) return value.doubleValue;
  if (value.booleanValue !== undefined) return value.booleanValue;
  if (value.timestampValue !== undefined) return value.timestampValue;
  if (value.nullValue !== undefined) return null;
  if (value.mapValue !== undefined) {
    const result = {};
    const mapFields = value.mapValue.fields || {};
    for (const key of Object.keys(mapFields)) {
      result[key] = firestoreValueToPlain(mapFields[key]);
    }
    return result;
  }
  if (value.arrayValue !== undefined) {
    return (value.arrayValue.values || []).map(firestoreValueToPlain);
  }
  return null;
}

function dedupeBySlug(items) {
  const seen = new Set();
  return items.filter((item) => {
    if (!item.slug || seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  });
}

function toDate(value) {
  if (!value) return new Date();
  const d = new Date(value);
  return isNaN(d) ? new Date() : d;
}
