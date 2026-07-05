"use client";

import Reveal from "./Reveal";
import SplitText from "./SplitText";
import { useLanguage } from "./LanguageProvider";

export default function ServicesHeading() {
  const { t } = useLanguage();
  return (
    <Reveal className="text-center mb-10">
      <SplitText
        key={t("services_heading")}
        as="h1"
        text={t("services_heading")}
        className="font-display text-3xl lg:text-4xl font-bold"
      />
    </Reveal>
  );
}
