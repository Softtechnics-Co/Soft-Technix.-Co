"use client";

import { motion } from "framer-motion";

// Generic scroll-triggered reveal (fade + slide-up), now powered by framer-motion
// so every section/card animates in smoothly alongside the three.js background/hero.
export default function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
