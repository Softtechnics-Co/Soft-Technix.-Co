"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import Reveal from "./Reveal";
import MotionCard from "./MotionCard";
import { FiArrowRight } from "react-icons/fi";

const staticRoles = [
  {
    id: "s1",
    title: "Frontend Developer (React / Next.js)",
    type: "Full-time / Remote",
    desc: "Build client-facing web apps with React, Next.js and Tailwind CSS.",
  },
  {
    id: "s2",
    title: "Flutter Developer",
    type: "Full-time / Remote",
    desc: "Build and ship cross-platform mobile apps for our clients.",
  },
  {
    id: "s3",
    title: "Graphic Designer",
    type: "Part-time / Remote",
    desc: "Design logos, social media creative, and UI mockups in Figma.",
  },
];

export default function CareersRoles() {
  const [dynamicRoles, setDynamicRoles] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "careers"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => setDynamicRoles(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      () => setDynamicRoles([])
    );
    return () => unsub();
  }, []);

  const roles = [...dynamicRoles, ...staticRoles];

  return (
    <div className="grid gap-5 max-w-2xl mx-auto">
      {roles.map((role, i) => (
        <Reveal key={role.id} delay={i * 100}>
          <MotionCard className="border border-violet/15 rounded-2xl p-6 bg-white/50 dark:bg-white/5 flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display font-semibold text-lg">{role.title}</h3>
              <p className="text-xs text-violet font-medium mb-2">{role.type}</p>
              <p className="text-sm opacity-75">{role.desc}</p>
            </div>
            <a
              href={`mailto:softtechnics.co@gmail.com?subject=${encodeURIComponent(
                "Application: " + role.title
              )}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-violet shrink-0 hover:underline"
            >
              Apply <FiArrowRight />
            </a>
          </MotionCard>
        </Reveal>
      ))}
    </div>
  );
}
