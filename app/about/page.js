import WhoIM from "@/components/WhoIM";
import { Suspense } from "react";
import PortfolioFilter from "@/components/PortfolioFilter";
import Reveal from "@/components/Reveal";

export const metadata = { title: "About — Soft-Technix" };

export default function AboutPage() {
  return (
    <div className="px-4 pb-16">
      <WhoIM />
      <Reveal className="text-center my-10">
        <h2 className="font-display text-3xl lg:text-4xl font-bold">
          Our <span className="text-violet">Projects</span>
        </h2>
      </Reveal>
      <Suspense fallback={null}>
        <PortfolioFilter />
      </Suspense>
    </div>
  );
}
