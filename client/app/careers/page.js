import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import CareersRoles from "@/components/CareersRoles";

export const metadata = {
  alternates: { canonical: "https://www.softtechnix.com/careers" },
  title: "Careers — Join Our Team",
  description:
    "Explore open roles at Soft-Technix, a remote-friendly software agency in Karachi hiring developers and designers.",
  keywords: ["software developer jobs Karachi", "remote developer jobs Pakistan"],
};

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
      <CareersRoles />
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
