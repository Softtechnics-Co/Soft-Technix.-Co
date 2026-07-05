"use client";

import { useEffect, useState } from "react";
import { caseStudies as staticStudies, projects } from "@/lib/data";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import { notFound, useParams } from "next/navigation";

export default function CaseStudyPage() {
  const params = useParams();
  const [study, setStudy] = useState(() =>
    staticStudies.find((s) => s.slug === params.slug) || null
  );
  const [checked, setChecked] = useState(!!study);

  useEffect(() => {
    if (study) return;
    const load = async () => {
      const q = query(collection(db, "caseStudies"), where("slug", "==", params.slug));
      const snap = await getDocs(q);
      if (!snap.empty) {
        setStudy({ id: snap.docs[0].id, ...snap.docs[0].data() });
      }
      setChecked(true);
    };
    load();
  }, [params.slug, study]);

  if (checked && !study) notFound();
  if (!study) return <div className="min-h-[40vh]" />;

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
