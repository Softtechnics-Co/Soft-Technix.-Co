"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiPlay, FiX } from "react-icons/fi";
import { useLanguage } from "./LanguageProvider";

// Replace with a real YouTube video ID once you have an intro/demo reel.
const YOUTUBE_ID = "REPLACE_WITH_YOUTUBE_ID";

export default function VideoIntroModal() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const hasVideo = YOUTUBE_ID !== "REPLACE_WITH_YOUTUBE_ID";

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 text-sm font-medium border border-violet/40 px-4 py-2 rounded-full hover:bg-violet/10 transition-colors"
      >
        <FiPlay className="text-violet" /> {t("hero_watch_intro")}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[70] bg-black/80 flex items-center justify-center px-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl aspect-video bg-black rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(false)}
                aria-label="Close video"
                className="absolute top-3 right-3 z-10 text-white bg-black/50 rounded-full p-1.5"
              >
                <FiX />
              </button>
              {hasVideo ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1`}
                  title="Softtechnix intro"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-center text-white/70 text-sm px-6">
                  Add your intro video: set YOUTUBE_ID in components/VideoIntroModal.js
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
