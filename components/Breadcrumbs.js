import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";

const SITE_URL = "https://www.softtechnix.com";

// items: [{ label: "Home", href: "/" }, { label: "Portfolio" }]
// last item has no href (current page).
export default function Breadcrumbs({ items }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: item.href ? `${SITE_URL}${item.href}` : undefined,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="max-w-5xl mx-auto px-4 mb-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ol className="flex flex-wrap items-center gap-1.5 text-xs opacity-60">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {item.href ? (
              <Link href={item.href} className="hover:text-violet hover:underline">
                {item.label}
              </Link>
            ) : (
              <span className="text-violet">{item.label}</span>
            )}
            {i < items.length - 1 && <FiChevronRight size={11} />}
          </li>
        ))}
      </ol>
    </nav>
  );
}
