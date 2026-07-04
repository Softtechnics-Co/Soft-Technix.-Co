import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import MotionCard from "@/components/MotionCard";
import { FiArrowRight } from "react-icons/fi";

export const metadata = { title: "Careers — Soft-Technix" };

const roles = [
  {
    title: "Frontend Developer (React / Next.js)",
    type: "Full-time / Remote",
    desc: "Build client-facing web apps with React, Next.js and Tailwind CSS.",
  },
  {
    title: "Flutter Developer",
    type: "Full-time / Remote",
    desc: "Build and ship cross-platform mobile apps for our clients.",
  },
  {
    title: "Graphic Designer",
    type: "Part-time / Remote",
    desc: "Design logos, social media creative, and UI mockups in Figma.",
  },
];

export default function CareersPage() {
  return (
    <div className="px-4 pt-10 pb-16">
      <Reveal className="text-center mb-10">
        <SplitText
          as="h1"
          text="Join Our Team"
          className="font-display text-3xl lg:text-4xl font-bold"
        />
        <p className="opacity-70 mt-2 max-w-xl mx-auto">
          We're a small, remote-friendly team building real projects for real clients.
          If one of these sounds like you, send your resume our way.
        </p>
      </Reveal>
      <div className="grid gap-5 max-w-2xl mx-auto">
        {roles.map((role, i) => (
          <Reveal key={role.title} delay={i * 100}>
            <MotionCard className="border border-violet/15 rounded-2xl p-6 bg-white/50 dark:bg-white/5 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display font-semibold text-lg">{role.title}</h3>
                <p className="text-xs text-violet font-medium mb-2">{role.type}</p>
                <p className="text-sm opacity-75">{role.desc}</p>
              </div>
              <a
                href={`mailto:softtechnics.co@gmail.com?subject=${encodeURIComponent(
                  "Application: " + role.title
                )}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-violet shrink-0 hover:underline"
              >
                Apply <FiArrowRight />
              </a>
            </MotionCard>
          </Reveal>
        ))}
      </div>
      <p className="text-center text-sm opacity-60 mt-10">
        Don't see a fit but think you'd be a good addition?{" "}
        <a href="mailto:softtechnics.co@gmail.com" className="text-violet hover:underline">
          Email us anyway
        </a>
        .
      </p>
    </div>
  );
}
