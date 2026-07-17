import { Suspense } from "react";
import PortfolioFilter from "@/components/PortfolioFilter";
import PortfolioHeading from "@/components/PortfolioHeading";
import DotFieldBackground from "@/components/backgrounds/DotFieldBackground";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  alternates: { canonical: "https://www.softtechnix.com/portfolio" },
  title: "Portfolio — Our Web, Mobile & Design Projects",
  description:
    "Explore Soft-Technix's portfolio of websites, e-commerce stores, mobile apps, and design work built for clients in Pakistan and abroad.",
  keywords: ["software agency portfolio", "web development projects Karachi", "Pakistani software house portfolio"],
};

export default function PortfolioPage() {
  return (
    <div className="relative px-4 pt-10 pb-16">
      <DotFieldBackground />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Portfolio" }]} />
      <PortfolioHeading />
      <Suspense fallback={null}>
        <PortfolioFilter />
      </Suspense>
    </div>
  );
}
