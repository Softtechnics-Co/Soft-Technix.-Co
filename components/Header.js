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
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "./LanguageProvider";

const LINKS = [
  { href: "/", key: "nav_home", icon: AiOutlineHome },
  { href: "/about", key: "nav_about", icon: FiUser },
  { href: "/services", key: "nav_services", icon: AiOutlineFundProjectionScreen },
  { href: "/portfolio", key: "nav_portfolio", icon: FiBriefcase },
  { href: "/pricing", key: "nav_pricing", icon: FiTag },
  { href: "/blog", key: "nav_blog", icon: FiEdit3 },
  { href: "/contact", key: "nav_contact", icon: FiFileText },
];

export default function Header() {
  const pathname = usePathname();
  const { t } = useLanguage();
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
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-4 py-4">
        <Link
          href="/"
          className="font-display text-xl lg:text-2xl font-bold bg-gradient-to-r from-violet to-cyan bg-clip-text text-transparent uppercase tracking-tight whitespace-nowrap shrink-0"
        >
          Soft-Technix
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 flex-1 justify-center min-w-0">
          {LINKS.map(({ href, key, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`relative flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                pathname === href ? "text-violet" : "hover:text-violet"
              }`}
            >
              <Icon size={16} />
              {t(key)}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
          <Link
            href="/quote"
            className="text-sm font-semibold bg-violet text-white px-4 py-2 rounded-full hover:bg-violet-dark transition-colors whitespace-nowrap shrink-0"
          >
            {t("cta_get_quote")}
          </Link>
          <LanguageSwitcher />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 lg:hidden shrink-0">
          <LanguageSwitcher compact />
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
          {LINKS.map(({ href, key, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 text-sm font-semibold ${
                pathname === href ? "text-violet" : ""
              }`}
            >
              <Icon size={18} />
              {t(key)}
            </Link>
          ))}
          <Link
            href="/quote"
            className="text-center bg-violet text-white px-4 py-2.5 rounded-full text-sm font-semibold"
          >
            {t("cta_get_quote")}
          </Link>
        </nav>
      )}
    </header>
  );
}