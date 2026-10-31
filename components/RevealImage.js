"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// Inspired by Animate UI's reveal-image treatment: a panel wipes away to reveal the image.
export default function RevealImage({ src, alt, width, height, className = "" }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 1 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative"
      >
        <Image src={src} alt={alt} width={width} height={height} className="w-full h-auto object-cover" />
        <motion.div
          initial={{ scaleX: 1 }}
          whileInView={{ scaleX: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.83, 0, 0.17, 1] }}
          style={{ originX: 0 }}
          className="absolute inset-0 bg-violet"
        />
      </motion.div>
    </div>
  );
}
