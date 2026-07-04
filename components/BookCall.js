import Reveal from "./Reveal";

// Replace with your real Calendly link: https://calendly.com/your-handle/intro-call
const CALENDLY_URL = "https://calendly.com/softtechnics-co/intro-call";

export default function BookCall() {
  return (
    <Reveal className="max-w-4xl mx-auto px-4 pb-16">
      <div className="border border-violet/15 rounded-2xl overflow-hidden bg-white/50 dark:bg-white/5">
        <div className="p-6 pb-0">
          <h3 className="font-display text-xl font-semibold mb-1">Prefer to talk it through?</h3>
          <p className="text-sm opacity-70">
            Book a free 20-minute call directly on our calendar.
          </p>
        </div>
        <iframe
          title="Book a call with Softtechnix"
          src={`${CALENDLY_URL}?hide_gdpr_banner=1`}
          width="100%"
          height="500"
          style={{ border: 0 }}
          loading="lazy"
        />
      </div>
      <p className="text-xs opacity-40 text-center mt-3">
        Calendar not loading? Set up a free account at calendly.com and update
        CALENDLY_URL in components/BookCall.js.
      </p>
    </Reveal>
  );
}
