import Reveal from "@/components/Reveal";

export const metadata = { title: "Privacy Policy — Soft-Technix" };

export default function PrivacyPage() {
  return (
    <Reveal className="px-4 pt-10 pb-20 max-w-2xl mx-auto">
      <h1 className="font-display text-3xl font-bold mb-6">Privacy Policy</h1>
      <div className="space-y-5 text-sm leading-relaxed opacity-85">
        <p>Last updated: {new Date().getFullYear()}</p>

        <p>
          This policy explains what information Softtechnix collects through this
          website and how it is used.
        </p>

        <h2 className="font-display text-lg font-semibold text-violet">
          1. Information We Collect
        </h2>
        <p>
          When you use our contact form, live chat, or newsletter signup, we collect
          the details you provide directly — such as your name, email, phone number,
          and message content.
        </p>

        <h2 className="font-display text-lg font-semibold text-violet">
          2. How We Use It
        </h2>
        <p>
          We use this information only to respond to your inquiry, discuss potential
          projects, and — if you subscribe — to occasionally send project write-ups or
          updates. We do not sell your information to third parties.
        </p>

        <h2 className="font-display text-lg font-semibold text-violet">3. Storage</h2>
        <p>
          Form submissions and chat messages are stored securely in our database
          (Firebase/Google Cloud infrastructure) and are only accessible to our team.
        </p>

        <h2 className="font-display text-lg font-semibold text-violet">4. Cookies</h2>
        <p>
          This site may use minimal local storage (not third-party tracking cookies)
          to remember basic preferences like dark/light mode and your chat session.
        </p>

        <h2 className="font-display text-lg font-semibold text-violet">
          5. Your Choices
        </h2>
        <p>
          You can request that we delete any information you've submitted by emailing{" "}
          <a href="mailto:softtechnics.co@gmail.com" className="text-violet hover:underline">
            softtechnics.co@gmail.com
          </a>
          .
        </p>

        <p className="text-xs opacity-50 pt-6">
          This is a general template, not legal advice — consider having a lawyer
          review it, especially if you serve clients in regions with specific data
          protection laws (e.g. GDPR).
        </p>
      </div>
    </Reveal>
  );
}
