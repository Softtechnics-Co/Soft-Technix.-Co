import { Suspense } from "react";
import PortfolioFilter from "@/components/PortfolioFilter";
import PortfolioHeading from "@/components/PortfolioHeading";

export const metadata = { title: "Portfolio — Soft-Technix" };

export default function PortfolioPage() {
  return (
    <div className="px-4 pt-10 pb-16">
      <PortfolioHeading />
      <Suspense fallback={null}>
        <PortfolioFilter />
      </Suspense>
    </div>
  );
}
