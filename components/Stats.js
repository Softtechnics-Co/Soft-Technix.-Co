"use client";

import { useEffect, useState } from "react";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import { useLanguage } from "./LanguageProvider";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";

// Real numbers only — set these from /admin (Site Stats tab) once you have
// actual figures. Nothing renders here until an admin sets real data, so the
// site never shows made-up project/client counts.
export default function Stats() {
  const { t } = useLanguage();
  const [siteStats, setSiteStats] = useState(null);

  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, "settings", "siteStats"),
      (snap) => setSiteStats(snap.exists() ? snap.data() : null),
      () => setSiteStats(null)
    );
    return () => unsub();
  }, []);

  if (!siteStats) return null;

  const stats = [
    { end: siteStats.projects, suffix: "+", key: "stats_projects" },
    { end: siteStats.clients, suffix: "+", key: "stats_clients" },
    { end: siteStats.years, suffix: "+", key: "stats_years" },
    { end: siteStats.technologies, suffix: "+", key: "stats_tech" },
  ].filter((s) => Number(s.end) > 0);

  if (stats.length === 0) return null;

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {stats.map((s, i) => (
          <Reveal key={s.key} delay={i * 100}>
            <CountUp end={Number(s.end)} suffix={s.suffix} />
            <p className="text-sm opacity-70 mt-2">{t(s.key)}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
