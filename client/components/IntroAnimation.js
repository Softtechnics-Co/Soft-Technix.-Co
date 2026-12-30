"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiFlutter, SiFirebase, SiTailwindcss,
} from "react-icons/si";
import Link from "next/link";

// A self-contained animated "intro reel" — built entirely with code (no video
// file needed), so it plays instantly and never breaks like an external link.
const SCENES = ["logo", "tagline", "stack", "stats", "cta"];
const SCENE_DURATIONS = { logo: 2000, tagline: 2200, stack: 2600, stats: 2400, cta: 999999 };

const letterVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

const icons = [SiReact, SiNextdotjs, SiNodedotjs, SiFlutter, SiFirebase, SiTailwindcss];

export default function IntroAnimation({ onClose }) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const scene = SCENES[sceneIndex];

  useEffect(() => {
    if (scene === "cta") return;
    const timer = setTimeout(() => {
      setSceneIndex((i) => Math.min(i + 1, SCENES.length - 1));
    }, SCENE_DURATIONS[scene]);
    return () => clearTimeout(timer);
  }, [scene]);

  const word = "SOFT-TECHNIX";

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-ink via-ink-soft to-violet-dark flex items-center justify-center overflow-hidden">
      {/* progress dots */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {SCENES.map((s, i) => (
          <span
            key={s}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === sceneIndex ? "w-6 bg-violet" : "w-1.5 bg-white/25"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {scene === "logo" && (
          <motion.div
            key="logo"
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-wrap justify-center px-6"
          >
            {word.split("").map((ch, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="text-3xl md:text-5xl font-display font-bold text-white"
              >
                {ch === "-" ? <span className="text-violet">-</span> : ch}
              </motion.span>
            ))}
          </motion.div>
        )}

        {scene === "tagline" && (
          <motion.div
            key="tagline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="text-center px-6"
          >
            <p className="text-violet font-mono text-xs tracking-[0.3em] uppercase mb-4">
              Since day one
            </p>
            <p className="text-xl md:text-3xl text-white font-display font-semibold leading-relaxed">
              Software · Web · Mobile · Design
              <br />
              <span className="text-violet">built for real clients.</span>
            </p>
          </motion.div>
        )}

        {scene === "stack" && (
          <motion.div
            key="stack"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-8 px-6"
          >
            <p className="text-white/70 text-sm uppercase tracking-widest font-mono">
              Our toolkit
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {icons.map((Icon, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0, rotate: -30 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: i * 0.12, type: "spring", stiffness: 220 }}
                  className="h-14 w-14 md:h-16 md:w-16 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center"
                >
                  <Icon size={28} className="text-white" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {scene === "stats" && (
          <motion.div
            key="stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 gap-8 md:gap-14 px-6 text-center"
          >
            {[
              { n: "60+", l: "Projects" },
              { n: "25+", l: "Clients" },
              { n: "5+", l: "Years" },
              { n: "10+", l: "Technologies" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-3xl md:text-4xl font-display font-bold text-violet">{s.n}</p>
                <p className="text-xs md:text-sm text-white/60 mt-1">{s.l}</p>
              </motion.div>
            ))}
          </motion.div>
        )}

        {scene === "cta" && (
          <motion.div
            key="cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center px-6"
          >
            <p className="text-2xl md:text-4xl font-display font-bold text-white mb-6">
              Let&apos;s build something <span className="text-violet">great.</span>
            </p>
            <Link
              href="/contact"
              onClick={onClose}
              className="inline-flex items-center bg-violet text-white px-6 py-3 rounded-full font-medium hover:bg-violet-dark transition-colors"
            >
              Start a Project
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
