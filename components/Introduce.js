"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Tilt from "./Tilt";
import Reveal from "./Reveal";
import RevealImage from "./RevealImage";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { useLanguage } from "./LanguageProvider";

const defaultAvatar =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKQgw3xZTxibPt2d0cJpoCdpCHCE9slMel8g&s";

const founder = { name: "Muhammad Owais", role: "Co-Founder & Software Engineer" };

// Until real names are added, each group is topped up to its "target" with
// generic "Team Member" cards so the layout is visible. As soon as you add a
// real person to a group (staticTeam below, or Admin panel -> Team) one
// placeholder in that group disappears automatically. Set to false to hide
// all placeholders.
const SHOW_PLACEHOLDERS = true;

// Team groups, in display order. "target" is how many people each group should
// have; it is only a reminder for you (shown nowhere on the site). Groups with
// nobody in them are hidden automatically, so nothing looks empty.
// To add someone permanently, add a line to staticTeam below:
//   { name: "Full Name", role: "Their Role", group: "frontend" },
// or add them from Admin panel -> Team (pick the group in the dropdown).
export const TEAM_GROUPS = [
  { key: "frontend", role: "Frontend Developer", label: "Frontend Development", target: 4 },
  { key: "backend", role: "Backend Developer", label: "Backend Development", target: 4 },
  { key: "mobile", role: "Mobile App Developer", label: "Mobile Application Development", target: 4 },
  { key: "software", role: "Software Developer", label: "Software Development", target: 4 },
  { key: "design", role: "Graphic Designer", label: "Graphic Design", target: 4 },
  { key: "video", role: "Video Editor", label: "Video Editing", target: 3 },
  { key: "marketing", role: "Digital Marketer", label: "Digital Marketing", target: 5 },
  { key: "seo", role: "SEO Specialist", label: "SEO", target: 3 },
];

const staticTeam = [
  { name: "Mubbshir", role: "Frontend Developer", group: "frontend" },
  { name: "Muhammad Umar Jafar", role: "Laravel PHP Developer", group: "backend" },
  { name: "Muhammad Amin Motiwala", role: "Graphic Design & Figma", group: "design" },
  { name: "Muhammad Junaid Ali", role: "SEO and Digital Marketing", group: "marketing" },
  // Added from the names list. Groups/roles were assigned in order to fill the
  // slots; change "role"/"group" on any line if someone belongs elsewhere.
  { name: "Abdul", role: "Frontend Developer", group: "frontend" },
  { name: "Bilal", role: "Frontend Developer", group: "frontend" },
  { name: "Hannan", role: "Frontend Developer", group: "frontend" },
  { name: "Hassan", role: "Backend Developer", group: "backend" },
  { name: "Ibrahim", role: "Backend Developer", group: "backend" },
  { name: "Saad", role: "Backend Developer", group: "backend" },
  { name: "Sohaib", role: "Mobile App Developer", group: "mobile" },
  { name: "Rehman", role: "Mobile App Developer", group: "mobile" },
  { name: "Rehan", role: "Mobile App Developer", group: "mobile" },
  { name: "Zeshan", role: "Mobile App Developer", group: "mobile" },
  { name: "Faheem", role: "Software Developer", group: "software" },
  { name: "Umar", role: "Software Developer", group: "software" },
  { name: "Usman", role: "Software Developer", group: "software" },
  { name: "Zed", role: "Software Developer", group: "software" },
  { name: "Akib", role: "Graphic Designer", group: "design" },
  { name: "Aiza", role: "Graphic Designer", group: "design" },
  { name: "Anabia", role: "Graphic Designer", group: "design" },
  { name: "Areeba", role: "Video Editor", group: "video" },
  { name: "Hafsa", role: "Video Editor", group: "video" },
  { name: "Zoya", role: "Video Editor", group: "video" },
  { name: "Mariam", role: "Digital Marketer", group: "marketing" },
  { name: "Sana", role: "Digital Marketer", group: "marketing" },
  { name: "Rida", role: "Digital Marketer", group: "marketing" },
  { name: "Afiya", role: "Digital Marketer", group: "marketing" },
  { name: "Tuba", role: "SEO Specialist", group: "seo" },
  { name: "Rabia", role: "SEO Specialist", group: "seo" },
  { name: "Ramzan", role: "SEO Specialist", group: "seo" },
];

export default function Introduce() {
  const { t } = useLanguage();
  const [dynamicTeam, setDynamicTeam] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "team"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => setDynamicTeam(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      () => setDynamicTeam([])
    );
    return () => unsub();
  }, []);

  const team = [...staticTeam, ...dynamicTeam];
  const validKeys = TEAM_GROUPS.map((g) => g.key);
  const placeholdersFor = (g) =>
    !SHOW_PLACEHOLDERS
      ? []
      : Array.from(
          { length: Math.max(0, g.target - team.filter((m) => m.group === g.key).length) },
          (_, i) => ({ name: "Team Member", role: g.role, group: g.key, id: `ph-${g.key}-${i}` })
        );
  const groups = [...TEAM_GROUPS, { key: "other", label: "Team" }]
    .map((g) => ({
      ...g,
      members: [
        ...team.filter((m) =>
          g.key === "other" ? !validKeys.includes(m.group) : m.group === g.key
        ),
        ...(g.key === "other" ? [] : placeholdersFor(g)),
      ],
    }))
    .filter((g) => g.members.length > 0);

  return (
    <div className="relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-center flex-col lg:flex-row">
        <Reveal className="w-full lg:w-1/2 flex items-center justify-center flex-col my-10 lg:gap-10">
          <h1 className="flex text-2xl lg:text-4xl gap-2 my-6 font-display font-bold">
            <span className="text-violet">{t("intro_heading_1")}</span> {t("intro_heading_2")}
          </h1>
          <div className="flex items-center m-auto justify-center w-11/12 lg:w-3/4 lg:mr-10">
            <p className="leading-relaxed text-base lg:text-lg opacity-85">
              {t("intro_body")}
            </p>
          </div>
        </Reveal>

        <Reveal className="w-full lg:w-1/2 flex items-center justify-center p-10" delay={150}>
          <Tilt>
            <RevealImage src="/man.png" alt="Softtechnix illustration" width={420} height={520} className="rounded-xl" />
          </Tilt>
        </Reveal>
      </div>

      <div className="w-full mt-10">
        <Reveal className="text-center mb-14">
          <h2 className="text-4xl lg:text-5xl font-display font-bold tracking-tight">
            {t("intro_meet_team")} <span className="bg-violet text-white px-2">{t("intro_team_word")}</span>
          </h2>
        </Reveal>

        {/* Co-founder highlight */}
        <Reveal className="flex justify-center mb-12">
          <div className="text-center space-y-3 px-8 py-6 rounded-2xl border border-violet/30 bg-violet/5">
            <div className="mx-auto w-28 h-28 lg:w-36 lg:h-36 rounded-full overflow-hidden border-4 border-violet shadow-lg bg-white hover:scale-105 transition-transform duration-300">
              <Image
                src={defaultAvatar}
                alt={founder.name}
                width={144}
                height={144}
                className="w-full h-full object-contain p-2"
              />
            </div>
            <h3 className="font-bold text-base lg:text-lg">{founder.name}</h3>
            <p className="text-xs lg:text-sm text-violet font-semibold uppercase tracking-wide">
              {founder.role}
            </p>
          </div>
        </Reveal>

        {groups.map((g) => (
          <div key={g.key} className="max-w-5xl mx-auto px-4 mb-12">
            <Reveal className="text-center mb-8">
              <h3 className="text-xl lg:text-2xl font-display font-bold">
                <span className="text-violet">{g.label}</span>
              </h3>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {g.members.map((member, i) => (
                <Reveal key={member.id || member.name} delay={i * 100} className="text-center space-y-3">
                  <div className="mx-auto w-24 h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 border-violet/40 shadow-lg bg-white hover:scale-105 transition-transform duration-300">
                    <Image
                      src={defaultAvatar}
                      alt={member.name}
                      width={128}
                      height={128}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                  <h3 className="font-bold text-sm lg:text-base">{member.name}</h3>
                  <p className="text-xs lg:text-sm opacity-70">{member.role}</p>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
