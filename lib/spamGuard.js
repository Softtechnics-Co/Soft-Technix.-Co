"use client";

// Lightweight, dependency-free spam filtering for public forms.
//
// 1) Honeypot: a field that's invisible to real visitors (off-screen, not
//    tab-reachable) but that dumb bots fill in anyway because they see it
//    in the HTML. If it has a value, we know it's a bot.
// 2) Time-trap: bots usually fill + submit a form in well under a second.
//    We record when the form mounted and reject submissions that come in
//    faster than a human reasonably could.
//
// Both checks fail OPEN for real users — they never block or show an error,
// they just make the submission silently do nothing (so a bot thinks it
// worked) while real people are unaffected.

export const HONEYPOT_FIELD = "company_website"; // innocuous-looking name bots like to fill

export function honeypotFieldProps() {
  return {
    name: HONEYPOT_FIELD,
    tabIndex: -1,
    autoComplete: "off",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      left: "-9999px",
      width: "1px",
      height: "1px",
      opacity: 0,
      pointerEvents: "none",
    },
  };
}

const MIN_FILL_SECONDS = 3;

export function isLikelyBot(formData, mountedAt) {
  if (formData[HONEYPOT_FIELD]) return true;
  if (mountedAt && Date.now() - mountedAt < MIN_FILL_SECONDS * 1000) return true;
  return false;
}
