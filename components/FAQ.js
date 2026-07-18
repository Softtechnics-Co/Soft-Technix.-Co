"use client";

import { useEffect, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { faqs as staticFaqs } from "@/lib/data";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import Reveal from "./Reveal";

export default function FAQ({ category = null }) {
  const [open, setOpen] = useState(0);
  const [dynamicFaqs, setDynamicFaqs] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "faqs"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => setDynamicFaqs(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      () => setDynamicFaqs([])
    );
    return () => unsub();
  }, []);

  let faqs = [...dynamicFaqs, ...staticFaqs];
  if (category) {
    faqs = faqs.filter((f) => (f.category || "general") === category);
  }

  if (faqs.length === 0) return null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="py-16 px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Reveal className="max-w-3xl mx-auto text-center mb-10">
        <p className="eyebrow mb-3">FAQ</p>
        <h2 className="font-display text-3xl lg:text-4xl font-bold">
          Frequently Asked <span className="text-violet">Questions</span>
        </h2>
      </Reveal>
      <div className="max-w-2xl mx-auto space-y-3">
        {faqs.map((item, i) => (
          <Reveal key={item.q} delay={i * 80}>
            <div className="rounded-xl border border-violet/15 bg-white/60 dark:bg-white/5 overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-medium"
              >
                {item.q}
                <FiChevronDown
                  className={`shrink-0 text-violet transition-transform duration-300 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-out ${
                  open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden px-5">
                  <p className="pb-4 text-sm opacity-75 leading-relaxed">{item.a}</p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
