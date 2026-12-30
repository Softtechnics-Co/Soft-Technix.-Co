"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BiLinkExternal } from "react-icons/bi";
import Tilt from "./Tilt";
import { useLanguage } from "./LanguageProvider";

export default function ProjectCard({ id, name, about, image, demo, code, tags }) {
  const { t } = useLanguage();
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: "0 20px 40px -12px rgba(173,80,235,0.35)" }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="rounded-2xl border border-violet/15 bg-white/60 dark:bg-white/5 backdrop-blur-sm p-5 flex flex-col md:flex-row gap-6 items-center"
    >
      <div className="w-full md:w-1/2">
        <Tilt className="rounded-xl overflow-hidden">
          <div className="relative w-full aspect-[4/3]">
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover rounded-xl"
              sizes="(max-width: 768px) 100vw, 400px"
            />
          </div>
        </Tilt>
      </div>
      <div className="w-full md:w-1/2 flex flex-col gap-3">
        <h3 className="font-display text-2xl font-semibold">{name}</h3>
        {tags && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono px-2 py-0.5 rounded-full border border-violet/25 text-violet"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        {about && <p className="text-sm opacity-80 leading-relaxed">{about}</p>}
        <div className="flex flex-wrap gap-3 pt-2">
          {demo && (
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium bg-violet text-white px-4 py-2 rounded-full hover:bg-violet-dark transition-colors"
            >
              {t("cta_live_demo")} <BiLinkExternal />
            </motion.a>
          )}
          {code && (
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href={code}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium border border-violet/40 px-4 py-2 rounded-full hover:bg-violet/10 transition-colors"
            >
              {t("cta_code")}
            </motion.a>
          )}
          {id && (
            <Link
              href={`/portfolio/${id}`}
              className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-2 opacity-80 hover:opacity-100"
            >
              {t("cta_case_study")}
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}
