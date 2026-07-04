import { caseStudies, projects } from "@/lib/data";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return caseStudies.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const study = caseStudies.find((s) => s.slug === params.slug);
  return { title: study ? `${study.title} — Soft-Technix` : "Case Study — Soft-Technix" };
}

export default function CaseStudyPage({ params }) {
  const study = caseStudies.find((s) => s.slug === params.slug);
  if (!study) notFound();
  const project = projects.find((p) => p.id === study.projectId);

  return (
    <div className="px-4 pt-10 pb-20 max-w-2xl mx-auto">
      <Link
        href="/case-studies"
        className="inline-flex items-center gap-1 text-sm text-violet mb-8 hover:underline"
      >
        <FiArrowLeft /> Back to case studies
      </Link>
      <Reveal>
        <h1 className="font-display text-3xl lg:text-4xl font-bold mb-6">{study.title}</h1>
        {project?.image && (
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-8">
            <Image src={project.image} alt={study.title} fill className="object-cover" />
          </div>
        )}
        <div className="space-y-8">
          <div>
            <h2 className="font-display text-xl font-semibold text-violet mb-2">The Problem</h2>
            <p className="leading-relaxed opacity-90">{study.problem}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-violet mb-2">The Solution</h2>
            <p className="leading-relaxed opacity-90">{study.solution}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-violet mb-2">The Result</h2>
            <p className="leading-relaxed opacity-90">{study.result}</p>
          </div>
        </div>
        {project?.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 mt-10 bg-violet text-white px-5 py-3 rounded-full font-medium hover:bg-violet-dark transition-colors"
          >
            View Live Project
          </a>
        )}
      </Reveal>
    </div>
  );
}
