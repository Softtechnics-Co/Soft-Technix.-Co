import { BsGithub, BsFacebook } from "react-icons/bs";
import { AiFillInstagram } from "react-icons/ai";
import { FiMail, FiPhone } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";
import Newsletter from "./Newsletter";

const SOCIALS = [
  {
    href: "https://www.facebook.com/profile.php?id=61553570960175",
    icon: BsFacebook,
    label: "Facebook",
  },
  {
    href: "https://www.instagram.com/softtechnics.co/",
    icon: AiFillInstagram,
    label: "Instagram",
  },
  { href: "https://github.com/Softtechnics-Co", icon: BsGithub, label: "GitHub" },
  { href: "mailto:softtechnics.co@gmail.com", icon: FiMail, label: "Email" },
];

const QUICK_LINKS = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/social-media-marketing", label: "Marketing" },
  { href: "/ai-marketing", label: "AI Marketing" },
  { href: "/seo", label: "SEO Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Careers" },
  { href: "/quote", label: "Get a Quote" },
  { href: "/leave-a-review", label: "Leave a Review" },
  { href: "/portal", label: "Client Portal" },
];

const LEGAL_LINKS = [
  { href: "/terms", label: "Terms of Service" },
  { href: "/privacy", label: "Privacy Policy" },
];

export default function Footer() {
  return (
    <footer className="border-t border-violet/10 bg-ink-soft/5">
      <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-3 px-4 py-12">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Image src="/logo.svg" alt="Soft-Technix logo" width={24} height={33} className="h-7 w-auto" />
            <p className="font-display text-xl font-bold">Soft-Technix</p>
          </div>
          <p className="text-sm opacity-70 leading-relaxed max-w-xs mb-3">
            Software, web, mobile and design projects for local and international clients.
          </p>
          <a
            href="mailto:softtechnics.co@gmail.com"
            className="text-sm text-violet hover:underline block"
          >
            softtechnics.co@gmail.com
          </a>
          <a
            href="tel:+923151133634"
            className="text-sm text-violet hover:underline flex items-center gap-1 mt-1"
          >
            <FiPhone size={13} /> 0315-1133634
          </a>
        </div>
        <div>
          <p className="font-semibold mb-3 text-sm uppercase tracking-wide opacity-70">
            Quick Links
          </p>
          <ul className="space-y-2 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="opacity-80 hover:text-violet hover:opacity-100">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Newsletter />
      </div>

      <div className="border-t border-violet/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between flex-wrap gap-4 px-4 py-6">
          <p className="text-sm font-medium opacity-70">
            © {new Date().getFullYear()} Soft-Technix. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="opacity-60 hover:text-violet hover:opacity-100">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-5">
            {SOCIALS.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="h-9 w-9 flex items-center justify-center rounded-full border border-violet/25 hover:bg-violet hover:text-white hover:-translate-y-0.5 transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
