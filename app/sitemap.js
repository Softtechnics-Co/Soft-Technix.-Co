import { blogPosts, caseStudies } from "@/lib/data";

const SITE_URL = "https://www.softtechnix.com";

export default function sitemap() {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/case-studies",
    "/pricing",
    "/blog",
    "/careers",
    "/social-media-marketing",
    "/ai-marketing",
    "/seo",
    "/quote",
    "/leave-a-review",
    "/contact",
    "/terms",
    "/privacy",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.date,
  }));

  const caseStudyRoutes = caseStudies.map((study) => ({
    url: `${SITE_URL}/case-studies/${study.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...blogRoutes, ...caseStudyRoutes];
}
