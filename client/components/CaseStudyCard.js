import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import MotionCard from "./MotionCard";

export default function CaseStudyCard({ study }) {
  return (
    <Link href={`/case-studies/${study.slug}`} className="group block">
      <MotionCard className="rounded-2xl border border-violet/15 bg-white/60 dark:bg-white/5 backdrop-blur-sm p-6 h-full">
        <h3 className="font-display text-xl font-semibold mb-2 flex items-start justify-between gap-2">
          {study.title}
          <FiArrowUpRight className="shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
        </h3>
        <p className="text-sm opacity-75 leading-relaxed">{study.summary}</p>
      </MotionCard>
    </Link>
  );
}
