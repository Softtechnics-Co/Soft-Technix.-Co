import PricingCards from "@/components/PricingCards";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import CountdownBanner from "@/components/CountdownBanner";

export const metadata = { title: "Pricing — Soft-Technix" };

export default function PricingPage() {
  return (
    <div>
      <CountdownBanner />
      <div className="px-4 pt-10 pb-16">
        <Reveal className="text-center mb-10">
          <SplitText
            as="h1"
            text="Pricing & Packages"
            className="font-display text-3xl lg:text-4xl font-bold"
          />
          <p className="opacity-70 mt-2">
            Starting prices — final cost depends on scope and requirements.
          </p>
        </Reveal>
        <PricingCards />
      </div>
    </div>
  );
}
