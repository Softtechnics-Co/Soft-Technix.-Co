import Reveal from "./Reveal";
import { FiClock, FiMapPin } from "react-icons/fi";

const hours = [
  { day: "Monday – Friday", time: "10:00 AM – 7:00 PM" },
  { day: "Saturday", time: "11:00 AM – 5:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export default function ContactInfo() {
  return (
    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto px-4 pb-16">
      <Reveal>
        <div className="border border-violet/15 rounded-2xl p-6 h-full bg-white/50 dark:bg-white/5">
          <div className="flex items-center gap-2 mb-4 text-violet font-semibold">
            <FiClock /> Business Hours
          </div>
          <ul className="space-y-2 text-sm">
            {hours.map((h) => (
              <li key={h.day} className="flex justify-between opacity-85">
                <span>{h.day}</span>
                <span className="font-medium">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="border border-violet/15 rounded-2xl overflow-hidden h-full min-h-[220px] bg-white/50 dark:bg-white/5">
          <div className="flex items-center gap-2 px-6 pt-6 mb-2 text-violet font-semibold">
            <FiMapPin /> Karachi, Pakistan
          </div>
          <iframe
            title="Softtechnix location"
            src="https://www.google.com/maps?q=Karachi,Pakistan&output=embed"
            width="100%"
            height="180"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-2"
          />
        </div>
      </Reveal>
    </div>
  );
}
