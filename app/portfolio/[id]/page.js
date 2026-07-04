import { projects } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiExternalLink } from "react-icons/fi";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }) {
  const project = projects.find((p) => p.id === params.id);
  return { title: project ? `${project.name} — Case Study — Soft-Technix` : "Portfolio — Soft-Technix" };
}

export default function CaseStudyPage({ params }) {
  const project = projects.find((p) => p.id === params.id);
  if (!project) notFound();

  return (
    <div className="px-4 pt-10 pb-20 max-w-3xl mx-auto">
      <Link
        href="/portfolio"
        className="inline-flex items-center gap-1 text-sm text-violet mb-8 hover:underline"
      >
        <FiArrowLeft /> Back to portfolio
      </Link>

      <Reveal>
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-2.5 py-1 rounded-full border border-violet/30 text-violet"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="font-display text-3xl lg:text-4xl font-bold mb-6">{project.name}</h1>
      </Reveal>

      <Reveal delay={100} className="relative w-full aspect-video rounded-2xl overflow-hidden mb-10 border border-violet/15">
        <Image src={project.image} alt={project.name} fill className="object-cover" sizes="768px" />
      </Reveal>

      <Reveal delay={150} className="grid gap-8 md:grid-cols-3">
        <div>
          <p className="eyebrow mb-2">The Brief</p>
          <p className="text-sm opacity-85 leading-relaxed">{project.about}</p>
        </div>
        <div>
          <p className="eyebrow mb-2">Our Approach</p>
          <p className="text-sm opacity-85 leading-relaxed">
            We scoped the build around {project.tags?.join(", ") || "the client's stack"}, prioritizing
            a fast first release and iterating with the client after real user feedback.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-2">Outcome</p>
          <p className="text-sm opacity-85 leading-relaxed">
            Shipped to production with a clean, maintainable codebase the client's team (or ours) can
            keep extending.
          </p>
        </div>
      </Reveal>

      <Reveal delay={200} className="flex gap-3 mt-10">
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium bg-violet text-white px-5 py-3 rounded-full hover:bg-violet-dark transition-colors"
          >
            View Live <FiExternalLink />
          </a>
        )}
        {project.code && (
          <a
            href={project.code}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium border border-violet/40 px-5 py-3 rounded-full hover:bg-violet/10 transition-colors"
          >
            View Code
          </a>
        )}
        <Link
          href="/quote"
          className="inline-flex items-center gap-1 text-sm font-medium border border-violet/40 px-5 py-3 rounded-full hover:bg-violet/10 transition-colors"
        >
          Start a similar project
        </Link>
      </Reveal>
    </div>
  );
}
