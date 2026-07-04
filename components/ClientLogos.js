import { clientLogos } from "@/lib/data";
import Reveal from "./Reveal";

export default function ClientLogos() {
  return (
    <section className="py-12 px-4 border-y border-violet/10">
      <Reveal className="text-center mb-6">
        <p className="eyebrow">Trusted by teams building in Pakistan &amp; abroad</p>
      </Reveal>
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {clientLogos.map((name) => (
          <span
            key={name}
            className="font-display font-semibold text-lg opacity-50 hover:opacity-90 transition-opacity"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
