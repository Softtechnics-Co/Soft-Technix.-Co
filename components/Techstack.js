"use client";

import { useState } from "react";
import {
  SiHtml5, SiSass, SiJavascript, SiTypescript, SiReact,
  SiWordpress, SiTailwindcss, SiFirebase, SiRedux, SiExpress,
  SiMongodb, SiFlask, SiDotnet, SiDjango, SiNodedotjs, SiPhp,
  SiLaravel, SiMysql, SiPython, SiFlutter, SiDart, SiSupabase,
  SiFigma,
} from "react-icons/si";
import { FaAngular, FaPaintBrush, FaCss3Alt, FaImage, FaPalette } from "react-icons/fa";
import Link from "next/link";
import Reveal from "./Reveal";
import { useLanguage } from "./LanguageProvider";

const groups = [
  {
    titleKey: "services_frontend_backend",
    href: "/portfolio?category=web",
    items: [
      { icon: SiHtml5, name: "HTML5" }, { icon: SiSass, name: "Sass" },
      { icon: FaCss3Alt, name: "CSS3" }, { icon: SiReact, name: "React" },
      { icon: SiWordpress, name: "WordPress" }, { icon: SiJavascript, name: "JavaScript" },
      { icon: SiTypescript, name: "TypeScript" }, { icon: FaAngular, name: "Angular" },
      { icon: SiTailwindcss, name: "Tailwind CSS" }, { icon: SiFirebase, name: "Firebase" },
      { icon: SiRedux, name: "Redux" }, { icon: SiExpress, name: "Express" },
      { icon: SiMongodb, name: "MongoDB" }, { icon: SiFlask, name: "Flask" },
      { icon: SiDotnet, name: ".NET" }, { icon: SiDjango, name: "Django" },
      { icon: SiNodedotjs, name: "Node.js" }, { icon: SiPhp, name: "PHP" },
      { icon: SiLaravel, name: "Laravel" }, { icon: SiMysql, name: "MySQL" },
      { icon: SiPython, name: "Python" },
    ],
  },
  {
    titleKey: "services_software_dev",
    href: "/portfolio?category=mobile",
    items: [
      { icon: SiFirebase, name: "Firebase" }, { icon: SiRedux, name: "Redux" },
      { icon: SiExpress, name: "Express" }, { icon: SiMongodb, name: "MongoDB" },
      { icon: SiFlask, name: "Flask" }, { icon: SiDjango, name: "Django" },
      { icon: SiNodedotjs, name: "Node.js" }, { icon: SiLaravel, name: "Laravel" },
      { icon: SiMysql, name: "MySQL" }, { icon: SiFlutter, name: "Flutter" },
      { icon: SiDart, name: "Dart" }, { icon: SiSupabase, name: "Supabase" },
      { icon: SiReact, name: "React Native" },
    ],
  },
  {
    titleKey: "services_graphic_design",
    href: "/portfolio?category=design",
    items: [
      { icon: FaImage, name: "Photoshop" },
      { icon: FaPalette, name: "Illustrator" },
      { icon: SiFigma, name: "Figma" },
      { icon: FaPaintBrush, name: "Brand & Print" },
    ],
  },
];

function TechCard({ icon: Icon, name, href, delay }) {
  const [active, setActive] = useState(false);
  const { t } = useLanguage();

  return (
    <Reveal delay={delay}>
      <div
        className="w-28 md:w-36 h-28 md:h-36 [perspective:800px] cursor-pointer"
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onClick={() => setActive((a) => !a)}
      >
        <div
          className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] ${
            active ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          {/* front */}
          <div className="absolute inset-0 flex items-center justify-center border border-violet/25 bg-white/40 dark:bg-white/5 rounded-lg [backface-visibility:hidden]">
            <Icon size={56} className="text-violet" />
          </div>
          {/* back */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-violet bg-violet text-white rounded-lg [backface-visibility:hidden] [transform:rotateY(180deg)] px-2 text-center">
            <span className="font-semibold text-sm">{name}</span>
            <Link
              href={href}
              onClick={(e) => e.stopPropagation()}
              className="text-xs underline underline-offset-2 hover:opacity-80"
            >
              {t("cta_view_projects")}
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Techstack() {
  const { t } = useLanguage();
  return (
    <>
      {groups.map((group) => (
        <div key={group.titleKey} className="mb-16">
          <Reveal className="text-center mb-6">
            <h2 className="font-display text-3xl lg:text-4xl font-bold italic">
              {t(group.titleKey)}
            </h2>
          </Reveal>
          <p className="text-center text-xs opacity-50 mb-6 lg:hidden">
            {t("services_tap_hint")}
          </p>
          <div className="relative w-full lg:w-4/5 mx-auto flex items-center justify-center flex-wrap gap-3">
            {group.items.map((item, i) => (
              <TechCard
                key={item.name + i}
                icon={item.icon}
                name={item.name}
                href={group.href}
                delay={(i % 8) * 60}
              />
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
