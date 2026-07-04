import Reveal from "@/components/Reveal";

export const metadata = { title: "Terms of Service — Soft-Technix" };

export default function TermsPage() {
  return (
    <Reveal className="px-4 pt-10 pb-20 max-w-2xl mx-auto prose-sm">
      <h1 className="font-display text-3xl font-bold mb-6">Terms of Service</h1>
      <div className="space-y-5 text-sm leading-relaxed opacity-85">
        <p>Last updated: {new Date().getFullYear()}</p>

        <p>
          These terms govern any project, service, or engagement between Softtechnix
          (&quot;we&quot;, &quot;us&quot;) and a client (&quot;you&quot;). By engaging our services,
          you agree to the terms below.
        </p>

        <h2 className="font-display text-lg font-semibold text-violet">1. Project Scope</h2>
        <p>
          Every project begins with an agreed scope, timeline, and price, shared over
          WhatsApp, email, or a written proposal. Work outside that scope is treated as
          an additional request and quoted separately.
        </p>

        <h2 className="font-display text-lg font-semibold text-violet">2. Payment</h2>
        <p>
          Unless otherwise agreed, projects require an advance payment before work
          begins, with the remaining balance due on delivery or per agreed milestones.
          Prices listed on our Pricing page are starting estimates — final cost
          depends on the specific requirements discussed with you.
        </p>

        <h2 className="font-display text-lg font-semibold text-violet">3. Revisions</h2>
        <p>
          Each package includes a limited number of revision rounds as described at
          the time of quoting. Additional revisions beyond that are billed separately.
        </p>

        <h2 className="font-display text-lg font-semibold text-violet">4. Ownership</h2>
        <p>
          Once a project is paid in full, ownership of the final delivered code,
          designs, and assets transfers to you. Softtechnix retains the right to
          showcase completed work in its portfolio unless you request otherwise.
        </p>

        <h2 className="font-display text-lg font-semibold text-violet">5. Support</h2>
        <p>
          Free support windows are limited to bug fixes related to work we delivered,
          not new features. Ongoing maintenance beyond the free window is available as
          a separate arrangement.
        </p>

        <h2 className="font-display text-lg font-semibold text-violet">6. Liability</h2>
        <p>
          We aim for reliable, well-tested delivery, but we are not liable for losses
          arising from third-party services (hosting providers, payment gateways,
          APIs) that we integrate but do not operate.
        </p>

        <h2 className="font-display text-lg font-semibold text-violet">7. Contact</h2>
        <p>
          Questions about these terms can be sent to{" "}
          <a href="mailto:softtechnics.co@gmail.com" className="text-violet hover:underline">
            softtechnics.co@gmail.com
          </a>
          .
        </p>

        <p className="text-xs opacity-50 pt-6">
          This is a general template, not legal advice — consider having a lawyer
          review it before relying on it for real client contracts.
        </p>
      </div>
    </Reveal>
  );
}
