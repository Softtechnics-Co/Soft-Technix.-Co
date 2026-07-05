"use client";

import Image from "next/image";
import Type from "./Type";
import ThreeHero from "./ThreeHero";
import Reveal from "./Reveal";
import ShinyText from "./ShinyText";
import VideoIntroModal from "./VideoIntroModal";
import { useLanguage } from "./LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <div className="grid-backdrop relative flex flex-wrap items-center justify-center flex-col lg:flex-row pt-10 lg:pt-16 pb-10 overflow-hidden">
      <Reveal className="w-full lg:w-1/2 flex items-center justify-center flex-col mt-6">
        <div className="flex gap-5 items-center lg:items-start justify-center flex-col">
          <h3 className="flex text-3xl lg:text-4xl gap-2 items-center">
            {t("hero_greeting")}
            <Image
              src="https://media.tenor.com/SNL9_xhZl9oAAAAi/waving-hand-joypixels.gif"
              alt="hand"
              width={40}
              height={40}
              unoptimized
            />
          </h3>
          <span className="eyebrow">{t("hero_tagline")}</span>
          <span className="text-4xl lg:text-5xl font-display font-bold">
            <ShinyText text="softtechnix" />
          </span>
          <span className="flex text-violet text-xl lg:text-2xl font-semibold bg-ink/90 dark:bg-white/5 border border-violet/30 h-20 lg:h-24 w-72 lg:w-80 items-center justify-center px-5 rounded-xl shadow-xl capitalize text-center">
            <Type />
          </span>
          <VideoIntroModal />
        </div>
      </Reveal>

      <div className="w-full lg:w-1/2 flex items-center justify-center">
        <ThreeHero />
      </div>
    </div>
  );
}
