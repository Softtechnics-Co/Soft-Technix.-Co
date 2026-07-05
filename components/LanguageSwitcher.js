"use client";

import { useState, useRef, useEffect } from "react";
import { FiGlobe, FiChevronDown } from "react-icons/fi";
import { useLanguage, LANGUAGES } from "./LanguageProvider";

export default function LanguageSwitcher({ compact = false }) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Change language"
        className={`h-9 flex items-center gap-1 rounded-full border border-violet/40 text-violet text-xs font-semibold hover:bg-violet/10 transition-colors ${
          compact ? "px-2.5" : "px-3"
        }`}
      >
        <FiGlobe size={14} />
        {!compact && <span>{current.label}</span>}
        <FiChevronDown size={12} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 max-h-72 overflow-y-auto rounded-xl border border-violet/15 bg-paper dark:bg-ink shadow-xl z-50 py-1">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLang(l.code);
                setOpen(false);
              }}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-violet/10 transition-colors ${
                l.code === lang ? "text-violet font-semibold" : ""
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
