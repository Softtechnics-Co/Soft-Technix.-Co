import PricingCards from "@/components/PricingCards";
import PricingHeading from "@/components/PricingHeading";
import CountdownBanner from "@/components/CountdownBanner";

export const metadata = { title: "Pricing — Soft-Technix" };

export default function PricingPage() {
  return (
    <div>
      <CountdownBanner />
      <div className="px-4 pt-10 pb-16">
        <PricingHeading />
        <PricingCards />
      </div>
    </div>
  );
}
