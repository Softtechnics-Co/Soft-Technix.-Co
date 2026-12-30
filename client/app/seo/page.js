import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import MotionCard from "@/components/MotionCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import RadarBackground from "@/components/backgrounds/RadarBackground";
import MarketingInquiryForm from "@/components/MarketingInquiryForm";
import PricingCards from "@/components/PricingCards";
import FAQ from "@/components/FAQ";
import { FiCheckCircle } from "react-icons/fi";

export const metadata = {
  title: "SEO Services — On-Page, Technical & Off-Page",
  description:
    "Full-scope SEO services from Soft-Technix: on-page optimization, technical SEO audits, and off-page link building for websites in Pakistan and abroad.",
  keywords: [
    "SEO services Karachi",
    "technical SEO agency Pakistan",
    "on-page SEO Karachi",
    "off-page SEO services",
    "local SEO Pakistan",
  ],
  alternates: { canonical: "https://www.softtechnix.com/seo" },
};

const categories = [
  {
    title: "On-Page SEO",
    items: [
      "Comprehensive keyword research",
      "Competitor keyword analysis",
      "Website content optimization",
      "Title tag optimization",
      "Meta description optimization",
      "Heading tag optimization (H1–H6)",
      "SEO-friendly URL structure",
      "Image optimization (alt tags & file names)",
      "Internal linking optimization",
      "Anchor text optimization",
      "Content gap analysis",
      "Page-level optimization",
      "Blog content optimization",
      "Duplicate content resolution",
      "Readability & UX improvements",
      "Breadcrumb optimization",
      "FAQ schema optimization",
    ],
  },
  {
    title: "Technical SEO",
    items: [
      "Complete technical SEO audit",
      "XML sitemap creation & submission",
      "Robots.txt optimization",
      "Canonical tag implementation",
      "301/302 redirect management",
      "Broken link (404) fixes",
      "Crawlability optimization",
      "Indexability optimization",
      "Google Search Console setup",
      "Google Analytics setup",
      "Core Web Vitals optimization",
      "Website speed optimization",
      "Mobile responsiveness optimization",
      "HTTPS/SSL implementation",
      "Structured data (schema markup)",
      "Open Graph setup",
      "JavaScript SEO optimization",
      "URL structure optimization",
      "Pagination optimization",
      "Breadcrumb schema implementation",
      "Crawl error monitoring & fixes",
      "URL indexing management",
      "Hreflang implementation (multilingual sites)",
      "Server performance optimization",
      "Ongoing technical monitoring",
    ],
  },
  {
    title: "Off-Page SEO",
    items: [
      "Competitor backlink analysis",
      "High-quality backlink building",
      "Guest posting outreach",
      "Business directory submissions",
      "Local citation building",
      "Google Business Profile optimization",
      "Social bookmarking",
      "Profile creation",
      "Forum participation",
      "Q&A platform engagement",
      "Press release submissions",
      "Influencer outreach",
      "Brand mention building",
      "Broken link building",
      "Link reclamation",
      "Toxic backlink analysis & disavow",
      "Online reputation management",
      "Review management",
      "Social media promotion",
      "Backlink profile monitoring",
    ],
  },
];

const provenOnThisSite = [
  "XML sitemap & robots.txt",
  "Schema markup (LocalBusiness, FAQ, Breadcrumb)",
  "Open Graph & Twitter Card tags",
  "Per-page title & meta descriptions",
  "Mobile-responsive, fast-loading pages",
];

export default function SeoPage() {
  return (
    <div className="relative px-4 pt-10 pb-16">
      <RadarBackground />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "SEO" }]} />

      <Reveal className="text-center mb-4 max-w-2xl mx-auto">
        <p className="eyebrow mb-3">Search Engine Optimization</p>
        <SplitText
          as="h1"
          text="SEO Services"
          className="font-display text-3xl lg:text-4xl font-bold"
        />
        <p className="opacity-70 mt-3">
          On-page, technical, and off-page SEO — scoped to what your site actually
          needs, not a one-size-fits-all checklist.
        </p>
      </Reveal>

      <Reveal className="max-w-xl mx-auto mt-8 border border-violet/15 rounded-2xl p-5 bg-violet/5">
        <p className="text-xs font-semibold uppercase tracking-wide text-violet mb-2">
          Already running on this site
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
          {provenOnThisSite.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs opacity-80">
              <FiCheckCircle className="text-violet shrink-0 mt-0.5" size={13} />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-3 max-w-6xl mx-auto mt-14">
        {categories.map((cat, i) => (
          <Reveal key={cat.title} delay={i * 100}>
            <MotionCard className="rounded-2xl border border-violet/15 bg-white/60 dark:bg-white/5 backdrop-blur-sm p-6 h-full">
              <h2 className="font-display text-lg font-semibold mb-4 text-violet">
                {cat.title}
              </h2>
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs opacity-80">
                    <FiCheckCircle className="text-violet/70 shrink-0 mt-0.5" size={12} />
                    {item}
                  </li>
                ))}
              </ul>
            </MotionCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="max-w-2xl mx-auto mt-14 text-center">
        <p className="text-sm opacity-80">
          Not every site needs every item on this list. We start with an audit,
          then scope a plan around what will actually move the needle for you —
          here's a fixed starting point.
        </p>
      </Reveal>

      <Reveal className="text-center mt-10 mb-8">
        <h2 className="font-display text-2xl lg:text-3xl font-bold">
          SEO <span className="text-violet">Packages</span>
        </h2>
      </Reveal>
      <PricingCards filterIds={["seo-starter", "seo-growth"]} />

      <FAQ category="seo" />

      <Reveal className="mt-14">
        <MarketingInquiryForm
          title="Ask about SEO"
          subtitle="Tell us about your site and goals — we'll scope a plan that fits."
          category="SEO"
          services={[
            "On-Page SEO",
            "Technical SEO Audit",
            "Off-Page / Link Building",
            "Local SEO / Google Business Profile",
            "Not sure yet",
          ]}
        />
      </Reveal>
    </div>
  );
}
