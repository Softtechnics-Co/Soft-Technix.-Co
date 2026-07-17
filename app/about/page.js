import WhoIM from "@/components/WhoIM";
import { Suspense } from "react";
import PortfolioFilter from "@/components/PortfolioFilter";
import AboutProjectsHeading from "@/components/AboutProjectsHeading";

export const metadata = {
  alternates: { canonical: "https://www.softtechnix.com/about" },
  title: "About Us",
  description:
    "Learn about Soft-Technix, a Karachi-based software agency building web, mobile, and design projects for local and international clients.",
  keywords: ["about softtechnix", "software agency Karachi", "web development team Pakistan"],
};

export default function AboutPage() {
  return (
    <div className="px-4 pb-16">
      <WhoIM />
      <AboutProjectsHeading />
      <Suspense fallback={null}>
        <PortfolioFilter />
      </Suspense>
    </div>
  );
}
