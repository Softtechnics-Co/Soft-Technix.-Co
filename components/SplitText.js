"use client";

import { motion } from "framer-motion";

// Inspired by React Bits' SplitText effect: each word fades and rises in with
// a stagger, rebuilt here with framer-motion (no external animation package required).
export default function SplitText({ text, className = "", delay = 0, as: Tag = "div" }) {
  const words = text.split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.06, delayChildren: delay / 1000 },
    },
  };

  const child = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const MotionTag = motion[Tag] || motion.div;

  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={child}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </MotionTag>
  );
}
