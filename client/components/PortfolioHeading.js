"use client";

import Reveal from "./Reveal";
import SplitText from "./SplitText";
import { useLanguage } from "./LanguageProvider";

export default function PortfolioHeading() {
  const { t } = useLanguage();
  return (
    <Reveal className="text-center mb-10">
      <SplitText
        key={t("portfolio_heading")}
        as="h1"
        text={t("portfolio_heading")}
        className="font-display text-3xl lg:text-4xl font-bold"
      />
      <p className="opacity-70 mt-2">{t("portfolio_subheading")}</p>
    </Reveal>
  );
}
