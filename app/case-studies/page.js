"use client";

import { useEffect, useState } from "react";
import { caseStudies as staticStudies } from "@/lib/data";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import CaseStudyCard from "@/components/CaseStudyCard";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function CaseStudiesPage() {
  const [caseStudies, setCaseStudies] = useState(staticStudies);

  useEffect(() => {
    const q = query(collection(db, "caseStudies"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const dynamic = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setCaseStudies([...dynamic, ...staticStudies]);
      },
      () => setCaseStudies(staticStudies)
    );
    return () => unsub();
  }, []);

  return (
    <div className="px-4 pt-10 pb-16">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Case Studies" }]} />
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
        {caseStudies.length === 0 && (
          <p className="col-span-2 text-center opacity-60 text-sm">
            No case studies published yet — check back soon.
          </p>
        )}
      </div>
    </div>
  );
}
