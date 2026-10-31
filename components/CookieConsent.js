"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("softtechnix-cookie-consent")) {
      setShow(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("softtechnix-cookie-consent", "accepted");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-[60] p-4 bg-ink/95 dark:bg-ink/95 text-white border-t border-violet/20 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-3 text-sm">
        <p className="opacity-80 text-center sm:text-left">
          We use cookies for analytics and to improve your experience. See our{" "}
          <Link href="/privacy" className="text-violet hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          onClick={accept}
          className="bg-violet text-white px-5 py-2 rounded-full font-semibold hover:bg-violet-dark transition-colors shrink-0 whitespace-nowrap"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
