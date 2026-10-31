"use client";

import { useEffect, useState } from "react";
import { testimonials as staticTestimonials } from "@/lib/data";
import { FiMessageSquare, FiStar } from "react-icons/fi";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import { useLanguage } from "./LanguageProvider";
import MotionCard from "./MotionCard";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";

export default function Testimonials() {
  const { t } = useLanguage();
  const [dynamicTestimonials, setDynamicTestimonials] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "testimonials"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => setDynamicTestimonials(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      () => setDynamicTestimonials([])
    );
    return () => unsub();
  }, []);

  const all = [
    ...dynamicTestimonials.filter((t) => t.approved !== false),
    ...staticTestimonials,
  ];

  if (all.length === 0) return null;

  return (
    <section className="py-20 px-4">
      <Reveal className="max-w-5xl mx-auto text-center mb-12">
        <p className="eyebrow mb-3">{t("testimonials_eyebrow")}</p>
        <SplitText
          key={t("testimonials_heading")}
          as="h2"
          text={t("testimonials_heading")}
          className="font-display text-3xl lg:text-4xl font-bold"
        />
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
        {all.map((item, i) => (
          <Reveal key={item.id} delay={i * 100}>
            <MotionCard className="rounded-2xl border border-violet/15 bg-white/60 dark:bg-white/5 backdrop-blur-sm p-6 flex flex-col gap-4 h-full">
              <FiMessageSquare className="text-violet" size={22} />
              {typeof item.rating === "number" && (
                <div className="flex gap-0.5 -mt-2">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <FiStar
                      key={idx}
                      size={14}
                      className={idx < item.rating ? "fill-violet text-violet" : "text-violet/20"}
                    />
                  ))}
                </div>
              )}
              <p className="leading-relaxed opacity-90">&ldquo;{item.quote}&rdquo;</p>
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm opacity-60">{item.role}</p>
              </div>
            </MotionCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
