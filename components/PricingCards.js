"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiCheck } from "react-icons/fi";
import { pricingPlans as staticPlans } from "@/lib/pricing";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import Reveal from "./Reveal";
import MotionCard from "./MotionCard";
import { useCurrency } from "./CurrencyProvider";

export default function PricingCards({ filterIds = null }) {
  const { formatPrice, currency, toggleCurrency } = useCurrency();
  const [dynamicPlans, setDynamicPlans] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "pricingPlans"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => setDynamicPlans(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      () => setDynamicPlans([])
    );
    return () => unsub();
  }, []);

  let pricingPlans = [...staticPlans, ...dynamicPlans];
  if (filterIds) {
    pricingPlans = pricingPlans.filter((p) => filterIds.includes(p.id));
  }

  return (
    <>
      <div className="flex justify-center mb-8">
        <button
          onClick={toggleCurrency}
          className="text-xs font-medium border border-violet/30 rounded-full px-4 py-1.5 hover:bg-violet/10 transition-colors"
        >
          Showing prices in {currency} — switch to {currency === "PKR" ? "USD" : "PKR"}
        </button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
        {pricingPlans.map((plan, i) => (
          <Reveal key={plan.id} delay={i * 100}>
            <MotionCard
              className={`relative rounded-2xl border p-8 h-full flex flex-col backdrop-blur-sm ${
                plan.highlight
                  ? "border-violet bg-violet/10"
                  : "border-violet/15 bg-white/60 dark:bg-white/5"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-8 bg-violet text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Most Requested
                </span>
              )}
              <h3 className="font-display text-xl font-semibold mb-1">{plan.name}</h3>
              <p className="text-sm opacity-70 mb-5">{plan.tagline}</p>
              <p className="mb-6">
                <span className="font-display text-3xl font-bold text-violet">
                  {formatPrice(plan.price)}
                </span>
                <span className="text-sm opacity-70"> starting</span>
              </p>
              <ul className="space-y-2 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm opacity-85">
                    <FiCheck className="text-violet shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-violet text-white px-5 py-3 rounded-full font-medium hover:bg-violet-dark transition-colors"
              >
                Get Started
              </Link>
              {plan.stripeLink && (
                <a
                  href={plan.stripeLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center border border-violet/40 px-5 py-3 rounded-full font-medium hover:bg-violet/10 transition-colors mt-2"
                >
                  Pay Deposit Online
                </a>
              )}
            </MotionCard>
          </Reveal>
        ))}
      </div>

      <div className="text-center mt-12 max-w-md mx-auto">
        <p className="text-sm opacity-70">
          Need a custom marketing package not listed here?
        </p>
        <div className="flex items-center justify-center gap-4 mt-3">
          <a
            href="https://wa.me/923151133634"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-violet hover:underline"
          >
            WhatsApp us
          </a>
          <span className="opacity-30">|</span>
          <a
            href="mailto:softtechnics.co@gmail.com"
            className="text-sm font-medium text-violet hover:underline"
          >
            Email us
          </a>
        </div>
      </div>
    </>
  );
}
