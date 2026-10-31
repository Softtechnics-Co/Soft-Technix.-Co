export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin", // internal dashboard — not public content
        "/portal", // signed-in client portal — private, per-client data
      ],
    },
    sitemap: "https://www.softtechnix.com/sitemap.xml",
    host: "https://www.softtechnix.com",
  };
}
