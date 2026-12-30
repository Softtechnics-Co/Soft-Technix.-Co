"use client";

import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import MotionCard from "./MotionCard";
import { useLanguage } from "./LanguageProvider";

export default function BlogCard({ post }) {
  const { lang } = useLanguage();
  const title = lang === "ur" && post.title_ur ? post.title_ur : post.title;
  const excerpt = lang === "ur" && post.excerpt_ur ? post.excerpt_ur : post.excerpt;

  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <MotionCard className="rounded-2xl border border-violet/15 bg-white/60 dark:bg-white/5 backdrop-blur-sm p-6 hover:border-violet/40 transition-colors">
        <p className="font-mono text-xs tracking-wider uppercase text-violet mb-3">
          {new Date(post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </p>
        <h3 className="font-display text-xl font-semibold mb-2 flex items-start justify-between gap-2">
          {title}
          <FiArrowUpRight className="shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
        </h3>
        <p className="text-sm opacity-75 leading-relaxed">{excerpt}</p>
      </MotionCard>
    </Link>
  );
}
