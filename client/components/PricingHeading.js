"use client";

import Reveal from "./Reveal";
import SplitText from "./SplitText";
import { useLanguage } from "./LanguageProvider";

export default function PricingHeading() {
  const { t } = useLanguage();
  return (
    <Reveal className="text-center mb-10">
      <SplitText
        key={t("pricing_heading")}
        as="h1"
        text={t("pricing_heading")}
        className="font-display text-3xl lg:text-4xl font-bold"
      />
      <p className="opacity-70 mt-2">{t("pricing_subheading")}</p>
    </Reveal>
  );
}
