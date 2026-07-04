import { Suspense } from "react";
import PortfolioFilter from "@/components/PortfolioFilter";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";

export const metadata = { title: "Portfolio — Soft-Technix" };

export default function PortfolioPage() {
  return (
    <div className="px-4 pt-10 pb-16">
      <Reveal className="text-center mb-10">
        <SplitText
          as="h1"
          text="Our Portfolio"
          className="font-display text-3xl lg:text-4xl font-bold"
        />
        <p className="opacity-70 mt-2">Filter by category to see relevant work.</p>
      </Reveal>
      <Suspense fallback={null}>
        <PortfolioFilter />
      </Suspense>
    </div>
  );
}
