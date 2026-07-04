import { caseStudies } from "@/lib/data";
import CaseStudyCard from "@/components/CaseStudyCard";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";

export const metadata = { title: "Case Studies — Soft-Technix" };

export default function CaseStudiesPage() {
  return (
    <div className="px-4 pt-10 pb-16">
      <Reveal className="text-center mb-10">
        <SplitText
          as="h1"
          text="Case Studies"
          className="font-display text-3xl lg:text-4xl font-bold"
        />
        <p className="opacity-70 mt-2">A closer look at how a few of our projects actually shipped.</p>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
        {caseStudies.map((study, i) => (
          <Reveal key={study.slug} delay={i * 100}>
            <CaseStudyCard study={study} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
