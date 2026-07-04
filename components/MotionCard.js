"use client";

import { motion } from "framer-motion";

// Reusable animated card shell, inspired by Animate UI's hover-lift card pattern.
export default function MotionCard({ children, className = "" }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01, boxShadow: "0 20px 40px -14px rgba(173,80,235,0.35)" }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
