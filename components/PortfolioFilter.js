"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { categories, projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function PortfolioFilter() {
  const searchParams = useSearchParams();
  const [active, setActive] = useState("all");
  const [tag, setTag] = useState(null);

  useEffect(() => {
    const fromUrl = searchParams.get("category");
    if (fromUrl && categories.some((c) => c.id === fromUrl)) {
      setActive(fromUrl);
    }
  }, [searchParams]);

  const categoryFiltered =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  const availableTags = useMemo(() => {
    const set = new Set();
    categoryFiltered.forEach((p) => p.tags?.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [categoryFiltered]);

  const filtered = tag
    ? categoryFiltered.filter((p) => p.tags?.includes(tag))
    : categoryFiltered;

  const handleCategoryClick = (id) => {
    setActive(id);
    setTag(null);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              active === cat.id
                ? "bg-violet text-white border-violet"
                : "border-violet/30 hover:bg-violet/10"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {availableTags.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {availableTags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(tag === t ? null : t)}
              className={`text-xs font-mono px-2.5 py-1 rounded-full border transition-colors ${
                tag === t
                  ? "bg-cyan/80 border-cyan text-ink"
                  : "border-violet/20 opacity-70 hover:opacity-100"
              }`}
            >
              #{t}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
        {filtered.map((project, i) => (
          <Reveal key={project.id} delay={(i % 4) * 90}>
            <ProjectCard {...project} />
          </Reveal>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-center opacity-60 mt-10">No projects match this filter yet.</p>
      )}
    </div>
  );
}
