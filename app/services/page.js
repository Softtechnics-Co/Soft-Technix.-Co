import Techstack from "@/components/Techstack";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";

export const metadata = { title: "Services — Soft-Technix" };

export default function ServicesPage() {
  return (
    <div className="px-4 pt-10 pb-16">
      <Reveal className="text-center mb-10">
        <SplitText
          as="h1"
          text="We Offer"
          className="font-display text-3xl lg:text-4xl font-bold"
        />
      </Reveal>
      <Techstack />
    </div>
  );
}
