"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BiLinkExternal } from "react-icons/bi";
import Reveal from "./Reveal";

// Software products we build. `demo` = live link; products without one show a
// "Coming Soon" badge instead of a button. Images live in /public/software.
// Replace any PNG there with a real screenshot (same file name) to update it.
const products = [
  {
    name: "Accounting Software",
    about:
      "Vouchers, ledgers, parties and financial reports in one place — built for Pakistani businesses.",
    tags: ["React", "Node.js", "MongoDB"],
    image: "/software/accounting.png",
    demo: "https://debug-henna.vercel.app",
  },
  {
    name: "Restaurant Management System",
    about:
      "Orders, tables, kitchen queue and menu management with a fast, simple login for staff.",
    tags: ["Next.js", "Node.js", "MongoDB"],
    image: "/software/restaurant.png",
    demo: "https://united-food-center-py19.vercel.app/login",
  },
  {
    name: "Stock Management Software",
    about:
      "Track inventory, purchases, sales and suppliers, with low-stock alerts and clear reports.",
    tags: ["React", "Node.js", "MongoDB"],
    image: "/software/stock.png",
    demo: "https://stock-management-system-sccp.vercel.app",
  },
  {
    name: "Hospital Management System",
    about:
      "Patients, appointments, IPD, pharmacy, lab and billing — one connected system for clinics and hospitals.",
    tags: ["Node.js", "MongoDB", "Express"],
    image: "/software/hospital.png",
    comingSoon: true,
  },
  {
    name: "School Management System (LMS)",
    about:
      "Students, classes, attendance, fees and exams, with a learning portal for teachers and parents.",
    tags: ["Next.js", "Node.js", "MongoDB"],
    image: "/software/school.png",
    comingSoon: true,
  },
  {
    name: "FBR Digital Invoices",
    about:
      "Create and manage sales-tax invoices for your business, with customers, items and clear invoice reports.",
    tags: ["Next.js", "MongoDB", "PDF Export"],
    image: "/software/fbr-invoice.png",
    demo: "https://dight-invoice.vercel.app",
  },
];

export default function SoftwareProducts() {
  return (
    <section className="max-w-6xl mx-auto mt-16">
      <Reveal className="text-center mb-10">
        <h2 className="font-display text-3xl lg:text-4xl font-bold">
          Our <span className="text-violet">Software Products</span>
        </h2>
        <p className="opacity-70 mt-3 max-w-xl mx-auto text-sm lg:text-base">
          Ready-to-use business software we have built — try the live demos.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p, i) => (
          <Reveal key={p.name} delay={i * 80}>
            <motion.div
              whileHover={{ y: -6, boxShadow: "0 20px 40px -12px rgba(173,80,235,0.35)" }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="h-full rounded-2xl border border-violet/15 bg-white/60 dark:bg-white/5 backdrop-blur-sm p-4 flex flex-col gap-4"
            >
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
                <Image
                  src={p.image}
                  alt={`${p.name} preview`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                />
              </div>
              <div className="flex flex-col gap-3 flex-1">
                <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-full border border-violet/25 text-violet"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-sm opacity-80 leading-relaxed flex-1">{p.about}</p>
                {p.demo ? (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1 text-sm font-medium bg-violet text-white px-4 py-2 rounded-full hover:bg-violet-dark transition-colors"
                  >
                    Live Demo <BiLinkExternal />
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center text-sm font-semibold px-4 py-2 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-500">
                    Coming Soon
                  </span>
                )}
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
