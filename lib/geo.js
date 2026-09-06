"use client";

// Best-effort client-side country detection for form submissions & chat.
// Uses ipapi.co's free tier (no API key/signup needed). Always fails silently —
// country is a nice-to-have for the admin panel, it should never block a
// visitor from submitting a form if the lookup is slow/blocked/offline.

let cached; // undefined = not tried yet, null = tried & failed, string = country name

export async function detectVisitorCountry() {
  if (typeof window === "undefined") return null;
  if (cached !== undefined) return cached;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);
    const res = await fetch("https://ipapi.co/json/", { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) throw new Error("geo lookup failed");
    const data = await res.json();
    cached = data.country_name || null;
  } catch {
    cached = null;
  }
  return cached;
}
