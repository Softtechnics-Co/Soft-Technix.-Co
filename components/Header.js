"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
} from "react-icons/ai";
import { FiUser, FiFileText, FiBriefcase, FiEdit3, FiMenu, FiX, FiTag } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "/", label: "Home", icon: AiOutlineHome },
  { href: "/about", label: "About", icon: FiUser },
  { href: "/services", label: "Services", icon: AiOutlineFundProjectionScreen },
  { href: "/portfolio", label: "Portfolio", icon: FiBriefcase },
  { href: "/pricing", label: "Pricing", icon: FiTag },
  { href: "/blog", label: "Blog", icon: FiEdit3 },
  { href: "/contact", label: "Contact", icon: FiFileText },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setShowNav(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled
          ? "backdrop-blur-lg bg-paper/70 dark:bg-ink/70 shadow-sm border-b border-violet/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="font-display text-xl lg:text-2xl font-bold bg-gradient-to-r from-violet to-cyan bg-clip-text text-transparent uppercase tracking-tight"
        >
          Soft-Technix
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {LINKS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`relative flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                pathname === href ? "text-violet" : "hover:text-violet"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/quote"
            className="text-sm font-semibold bg-violet text-white px-4 py-2 rounded-full hover:bg-violet-dark transition-colors"
          >
            Get a Quote
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            aria-label="Toggle menu"
            onClick={() => setShowNav((s) => !s)}
            className="p-2"
          >
            {showNav ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {showNav && (
        <nav className="lg:hidden border-t border-violet/10 bg-paper/95 dark:bg-ink/95 backdrop-blur-lg px-4 py-4 flex flex-col gap-4">
          {LINKS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 text-sm font-semibold ${
                pathname === href ? "text-violet" : ""
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
          <Link
            href="/quote"
            className="text-center bg-violet text-white px-4 py-2.5 rounded-full text-sm font-semibold"
          >
            Get a Quote
          </Link>
        </nav>
      )}
    </header>
  );
}
