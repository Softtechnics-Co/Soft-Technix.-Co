"use client";

import CountUp from "./CountUp";
import Reveal from "./Reveal";
import { useLanguage } from "./LanguageProvider";

const stats = [
  { end: 60, suffix: "+", key: "stats_projects" },
  { end: 25, suffix: "+", key: "stats_clients" },
  { end: 5, suffix: "+", key: "stats_years" },
  { end: 10, suffix: "+", key: "stats_tech" },
];

export default function Stats() {
  const { t } = useLanguage();
  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {stats.map((s, i) => (
          <Reveal key={s.key} delay={i * 100}>
            <CountUp end={s.end} suffix={s.suffix} />
            <p className="text-sm opacity-70 mt-2">{t(s.key)}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
