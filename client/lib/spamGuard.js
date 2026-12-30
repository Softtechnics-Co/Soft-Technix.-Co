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

// Bot signature: fake-unique Gmail addresses built by sprinkling dots into
// the local part (Gmail ignores dots, so "a.vit.i.ca.p.ad.79.2@gmail.com" and
// "avitica.pad792@gmail.com" land in the same inbox). Real people essentially
// never type an address like this themselves. We only apply this check to
// gmail.com since the dot-insensitivity trick is Gmail-specific.
export function isSuspiciousEmail(email) {
  if (!email || typeof email !== "string") return false;
  const [local, domain] = email.trim().toLowerCase().split("@");
  if (!local || !domain || domain !== "gmail.com") return false;
  const segments = local.split(".").filter(Boolean);
  if (segments.length < 5) return false; // a normal "first.last@gmail.com" is fine
  const shortSegments = segments.filter((s) => s.length <= 2).length;
  return shortSegments / segments.length >= 0.6;
}

export function isLikelyBot(formData, mountedAt) {
  if (formData[HONEYPOT_FIELD]) return true;
  if (mountedAt && Date.now() - mountedAt < MIN_FILL_SECONDS * 1000) return true;
  if (isSuspiciousEmail(formData.email)) return true;
  return false;
}
