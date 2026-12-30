// Fires a Meta Pixel + GA4 event, safely no-op'ing if either isn't configured
// (e.g. during local development, or before you've added your Pixel/GA IDs).
export function trackEvent(pixelEventName, gaEventName = pixelEventName, params = {}) {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.fbq === "function") {
      window.fbq("track", pixelEventName, params);
    }
  } catch {
    // ignore
  }

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", gaEventName, params);
    }
  } catch {
    // ignore
  }
}
