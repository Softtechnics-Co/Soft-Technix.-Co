export default function manifest() {
  return {
    name: "Soft-Technix — Software, Web, Mobile & Design Agency",
    short_name: "Soft-Technix",
    description:
      "Karachi-based software agency delivering web development, mobile apps, and graphic design for local and international clients.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0710",
    theme_color: "#AD50EB",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
