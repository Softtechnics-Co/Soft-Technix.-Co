import CountUp from "./CountUp";
import Reveal from "./Reveal";

const stats = [
  { end: 60, suffix: "+", label: "Projects Delivered" },
  { end: 25, suffix: "+", label: "Happy Clients" },
  { end: 5, suffix: "+", label: "Years Building" },
  { end: 10, suffix: "+", label: "Technologies Used" },
];

export default function Stats() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 100}>
            <CountUp end={s.end} suffix={s.suffix} />
            <p className="text-sm opacity-70 mt-2">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
