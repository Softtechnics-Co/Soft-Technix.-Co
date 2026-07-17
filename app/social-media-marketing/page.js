import Link from "next/link";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import MotionCard from "@/components/MotionCard";
import MarketingInquiryForm from "@/components/MarketingInquiryForm";
import PricingCards from "@/components/PricingCards";
import LightfallBackground from "@/components/backgrounds/LightfallBackground";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  FiTarget,
  FiTrendingUp,
  FiBarChart2,
  FiUsers,
  FiCheckCircle,
} from "react-icons/fi";

export const metadata = {
  alternates: { canonical: "https://www.softtechnix.com/social-media-marketing" },
  title: "Social Media Marketing — Ad Campaigns & Growth",
  description:
    "Meta ad campaign management, LinkedIn company page management, and organic social growth strategy from Soft-Technix in Karachi.",
  keywords: [
    "social media marketing Karachi",
    "Meta ads management Pakistan",
    "LinkedIn management agency",
    "social media agency Karachi",
  ],
};

const services = [
  {
    icon: FiTarget,
    title: "Meta Ad Campaign Management",
    desc: "We plan, launch, and manage Facebook & Instagram ad campaigns using your own ad account and budget — targeting, creative guidance, Pixel setup, and optimization.",
    price: "Rs. 25,000",
    href: "/pricing",
  },
  {
    icon: FiUsers,
    title: "LinkedIn Page Management",
    desc: "Company page setup, monthly content posting, and basic engagement to build a real professional presence for your brand.",
    price: "Rs. 15,000/mo",
    href: "/pricing",
  },
  {
    icon: FiTrendingUp,
    title: "Organic Growth Strategy",
    desc: "Content calendars, hashtag strategy, and posting cadence to grow your real, engaged audience — no shortcuts, no bots.",
    price: "Included with retainer",
    href: "/contact",
  },
  {
    icon: FiBarChart2,
    title: "SEO & Analytics Setup",
    desc: "Google Business Profile guidance, Search Console setup, and conversion tracking so you can see what's actually working.",
    price: "Add-on",
    href: "/contact",
  },
];

const noList = [
  "No fake followers or bot engagement — ever",
  "No purchased likes, views, or comments",
  "No guaranteed overnight virality",
];

export default function SocialMediaMarketingPage() {
  return (
    <div className="relative px-4 pt-10 pb-16">
      <LightfallBackground />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Social Media Marketing" }]} />
      <Reveal className="text-center mb-4 max-w-2xl mx-auto">
        <p className="eyebrow mb-3">Marketing Services</p>
        <SplitText
          as="h1"
          text="Social Media Marketing"
          className="font-display text-3xl lg:text-4xl font-bold"
        />
        <p className="opacity-70 mt-3">
          Real campaigns, real audiences, run through your own ad accounts — we handle
          the setup and management, you keep full ownership and control.
        </p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto mt-12">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 100}>
            <MotionCard className="rounded-2xl border border-violet/15 bg-white/60 dark:bg-white/5 backdrop-blur-sm p-6 h-full flex flex-col">
              <s.icon className="text-violet mb-3" size={26} />
              <h3 className="font-display text-lg font-semibold mb-2">{s.title}</h3>
              <p className="text-sm opacity-75 leading-relaxed flex-1">{s.desc}</p>
            </MotionCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="text-center mt-16 mb-8">
        <h2 className="font-display text-2xl lg:text-3xl font-bold">
          Marketing <span className="text-violet">Packages</span>
        </h2>
      </Reveal>
      <PricingCards
        filterIds={["ad-campaign", "linkedin-management", "social-media-full", "seo-starter"]}
      />

      <Reveal className="max-w-2xl mx-auto mt-16 border border-violet/15 rounded-2xl p-6 bg-violet/5">
        <h2 className="font-display text-lg font-semibold mb-3">Where we draw the line</h2>
        <ul className="space-y-2">
          {noList.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm opacity-85">
              <FiCheckCircle className="text-violet shrink-0 mt-0.5" />
              {item}
            </li>
          ))}
        </ul>
        <p className="text-xs opacity-60 mt-4">
          Purchased followers and engagement are against every platform's terms of
          service and tend to hurt real reach — we only grow accounts the way that
          actually works long-term.
        </p>
      </Reveal>

      <Reveal className="mt-14">
        <MarketingInquiryForm />
      </Reveal>
    </div>
  );
}
