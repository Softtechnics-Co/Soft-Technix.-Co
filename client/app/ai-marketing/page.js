import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import MotionCard from "@/components/MotionCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import StrandsBackground from "@/components/backgrounds/StrandsBackground";
import MarketingInquiryForm from "@/components/MarketingInquiryForm";
import PricingCards from "@/components/PricingCards";
import FAQ from "@/components/FAQ";
import { FiCheckCircle } from "react-icons/fi";

export const metadata = {
  title: "AI Marketing & Automation Services",
  description:
    "AI-powered chatbots, content generation, and marketing automation from Soft-Technix — built for your business, reviewed by real people before anything ships.",
  keywords: [
    "AI marketing agency Pakistan",
    "AI chatbot development Karachi",
    "AI marketing automation",
    "AI content generation services",
    "AI powered ads Pakistan",
  ],
  alternates: { canonical: "https://www.softtechnix.com/ai-marketing" },
};

const categories = [
  {
    title: "AI Chatbots",
    items: [
      "Trained on your business info & FAQs",
      "Lead capture built into every conversation",
      "Website widget, styled to match your brand",
      "Handles off-hours enquiries around the clock",
      "Escalates to a human when it should",
      "Continuous tuning based on real conversations",
    ],
  },
  {
    title: "AI Content & Ad Copy",
    items: [
      "Ad copy variations for testing",
      "Social captions & content calendar drafts",
      "Blog post first drafts, edited by a writer",
      "Product descriptions at scale",
      "Brand-voice guidelines baked into every prompt",
      "Human review before anything goes live",
    ],
  },
  {
    title: "Marketing Automation",
    items: [
      "Campaign performance analysis",
      "AI-assisted audience & keyword suggestions",
      "Automated reporting, sent on a schedule",
      "A/B test tracking across ad variations",
      "Lead scoring & follow-up sequencing",
      "Monthly strategy review with a real person",
    ],
  },
];

const howWeUseIt = [
  "The live chat widget on this site uses the same chatbot approach we build for clients",
  "AI drafts the first pass — a person edits every piece before it's published",
  "No client data is used to train shared models",
];

export default function AiMarketingPage() {
  return (
    <div className="relative px-4 pt-10 pb-16">
      <StrandsBackground />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "AI Marketing" }]} />

      <Reveal className="text-center mb-4 max-w-2xl mx-auto">
        <p className="eyebrow mb-3">AI-Powered Marketing</p>
        <SplitText
          as="h1"
          text="AI Marketing & Automation"
          className="font-display text-3xl lg:text-4xl font-bold"
        />
        <p className="opacity-70 mt-3">
          Chatbots, content, and campaign automation powered by AI — always reviewed
          by a real person before it reaches your customers.
        </p>
      </Reveal>

      <Reveal className="max-w-xl mx-auto mt-8 border border-violet/15 rounded-2xl p-5 bg-violet/5">
        <p className="text-xs font-semibold uppercase tracking-wide text-violet mb-2">
          How we actually use it
        </p>
        <ul className="space-y-1.5">
          {howWeUseIt.map((item) => (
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
          AI speeds up the first draft — chatbot replies, ad copy, content calendars.
          A real person on our team still reviews everything before it goes live.
        </p>
      </Reveal>

      <Reveal className="text-center mt-10 mb-8">
        <h2 className="font-display text-2xl lg:text-3xl font-bold">
          AI <span className="text-violet">Packages</span>
        </h2>
      </Reveal>
      <PricingCards filterIds={["ai-chatbot", "ai-marketing-automation"]} />

      <FAQ category="ai" />

      <Reveal className="mt-14">
        <MarketingInquiryForm
          title="Ask about AI marketing"
          subtitle="Tell us what you're trying to automate — we'll suggest what actually makes sense."
          category="AI Marketing"
          services={[
            "AI Chatbot Setup",
            "AI-Assisted Content & Ad Copy",
            "Marketing Automation",
            "Not sure yet",
          ]}
        />
      </Reveal>
    </div>
  );
}
