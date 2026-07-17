import PricingCards from "@/components/PricingCards";
import PricingHeading from "@/components/PricingHeading";
import CountdownBanner from "@/components/CountdownBanner";
import PlasmaBackground from "@/components/backgrounds/PlasmaBackground";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  alternates: { canonical: "https://www.softtechnix.com/pricing" },
  title: "Pricing — Website, App & Software Packages",
  description:
    "Transparent starting prices for website development, mobile apps, software development, and logo/UI design from Soft-Technix.",
  keywords: ["website development cost Pakistan", "mobile app development price Karachi", "software development pricing"],
};

export default function PricingPage() {
  return (
    <div className="relative">
      <PlasmaBackground />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Pricing" }]} />
      <CountdownBanner />
      <div className="px-4 pt-10 pb-16">
        <PricingHeading />
        <PricingCards />
      </div>
    </div>
  );
}
