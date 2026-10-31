"use client";

import Reveal from "./Reveal";
import { useLanguage } from "./LanguageProvider";

export default function AboutProjectsHeading() {
  const { t } = useLanguage();
  return (
    <Reveal className="text-center my-10">
      <h2 className="font-display text-3xl lg:text-4xl font-bold">
        {t("about_our_projects")}
      </h2>
    </Reveal>
  );
}
