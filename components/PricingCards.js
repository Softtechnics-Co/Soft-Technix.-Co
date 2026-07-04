import Link from "next/link";
import { FiCheck } from "react-icons/fi";
import { pricingPlans } from "@/lib/pricing";
import Reveal from "./Reveal";
import MotionCard from "./MotionCard";

export default function PricingCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
      {pricingPlans.map((plan, i) => (
        <Reveal key={plan.id} delay={i * 100}>
          <MotionCard
            className={`relative rounded-2xl border p-8 h-full flex flex-col backdrop-blur-sm ${
              plan.highlight
                ? "border-violet bg-violet/10"
                : "border-violet/15 bg-white/60 dark:bg-white/5"
            }`}
          >
            {plan.highlight && (
              <span className="absolute -top-3 left-8 bg-violet text-white text-xs font-semibold px-3 py-1 rounded-full">
                Most Requested
              </span>
            )}
            <h3 className="font-display text-xl font-semibold mb-1">{plan.name}</h3>
            <p className="text-sm opacity-70 mb-5">{plan.tagline}</p>
            <p className="mb-6">
              <span className="font-display text-3xl font-bold text-violet">
                {plan.price.toLocaleString("en-PK")}
              </span>
              <span className="text-sm opacity-70"> {plan.unit} starting</span>
            </p>
            <ul className="space-y-2 mb-8 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm opacity-85">
                  <FiCheck className="text-violet shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-violet text-white px-5 py-3 rounded-full font-medium hover:bg-violet-dark transition-colors"
            >
              Get Started
            </Link>
          </MotionCard>
        </Reveal>
      ))}
    </div>
  );
}
