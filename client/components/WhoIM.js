"use client";

import Reveal from "./Reveal";
import RevealImage from "./RevealImage";
import { useLanguage } from "./LanguageProvider";

export default function WhoIM() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-wrap items-center justify-center flex-col lg:flex-row">
      <Reveal className="w-full lg:w-1/2 flex items-center justify-center flex-col my-10 lg:gap-10">
        <div className="flex items-center m-auto justify-center w-11/12 lg:w-4/5">
          <p className="leading-relaxed text-base lg:text-lg opacity-85">
            {t("about_body")}
          </p>
        </div>
      </Reveal>
      <Reveal className="w-full lg:w-1/2 flex items-center justify-center" delay={150}>
        <RevealImage
          src="/about.png"
          alt="About Softtechnix"
          width={420}
          height={520}
          className="lg:p-10 lg:w-3/4 w-full rounded-xl"
        />
      </Reveal>
    </div>
  );
}
