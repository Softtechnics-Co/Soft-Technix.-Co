"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import Link from "next/link";

export default function ExitIntentPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("softtechnix-exit-shown")) return;

    const handleMouseLeave = (e) => {
      if (e.clientY <= 0) {
        setShow(true);
        sessionStorage.setItem("softtechnix-exit-shown", "1");
      }
    };

    // Small delay so it doesn't fire instantly on page load
    const timer = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 20000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center px-4"
          onClick={() => setShow(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-paper dark:bg-ink border border-violet/20 rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl"
          >
            <button
              onClick={() => setShow(false)}
              aria-label="Close"
              className="absolute top-4 right-4 opacity-60 hover:opacity-100"
            >
              <FiX />
            </button>
            <p className="eyebrow mb-3">Before you go</p>
            <h3 className="font-display text-2xl font-bold mb-3">
              Get a <span className="text-violet">free consultation</span>
            </h3>
            <p className="text-sm opacity-75 mb-6">
              Tell us about your project — we'll get back to you with a clear plan and
              a real starting price, no obligation.
            </p>
            <Link
              href="/quote"
              onClick={() => setShow(false)}
              className="inline-flex items-center justify-center w-full bg-violet text-white px-5 py-3 rounded-full font-medium hover:bg-violet-dark transition-colors"
            >
              Get My Free Consultation
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
