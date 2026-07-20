"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { sendClientNotification } from "@/lib/notify";
import { FiStar, FiCheckCircle } from "react-icons/fi";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function LeaveAReviewPage() {
  const [form, setForm] = useState({ name: "", email: "", role: "", quote: "", rating: 5 });
  const [saving, setSaving] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.quote.trim()) return;
    setSaving(true);
    try {
      await addDoc(collection(db, "testimonials"), {
        name: form.name.trim(),
        role: form.role || "Client",
        quote: form.quote.trim(),
        rating: Number(form.rating),
        approved: false,
        submittedByEmail: form.email || null,
        createdAt: new Date(),
      });
      setSent(true);
      if (form.email) {
        sendClientNotification(
          form.email,
          form.name,
          "Thanks for your review!",
          "We received your review and it's being looked over by our team — it'll appear on the site once approved. Thanks for taking the time!"
        );
      }
    } catch (err) {
      console.error("Testimonial submit error:", err);
    }
    setSaving(false);
  };

  return (
    <div className="relative px-4 pt-10 pb-16">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Leave a Review" }]} />

      <Reveal className="text-center mb-8 max-w-xl mx-auto">
        <p className="eyebrow mb-3">Your Feedback</p>
        <SplitText
          as="h1"
          text="Leave a Review"
          className="font-display text-3xl lg:text-4xl font-bold"
        />
        <p className="opacity-70 mt-3">
          Worked with us on a project? We'd love to hear how it went — it means a lot
          and helps other clients find us.
        </p>
      </Reveal>

      <div className="max-w-lg mx-auto border border-violet/15 rounded-2xl p-6 bg-white/60 dark:bg-white/5">
        {sent ? (
          <p className="flex items-center gap-2 text-violet font-medium">
            <FiCheckCircle /> Thanks! Your review was submitted and is being reviewed.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
            />
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Email (optional — so we can confirm it's you)"
              className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
            />
            <input
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              placeholder="Your role / company (optional)"
              className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
            />
            <textarea
              required
              value={form.quote}
              onChange={(e) => setForm({ ...form, quote: e.target.value })}
              placeholder="How was your experience working with us?"
              rows={4}
              className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
            />
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setForm({ ...form, rating: n })}
                  aria-label={`${n} star${n === 1 ? "" : "s"}`}
                >
                  <FiStar
                    size={22}
                    className={n <= form.rating ? "fill-violet text-violet" : "text-violet/20"}
                  />
                </button>
              ))}
            </div>
            <button
              type="submit"
              disabled={saving}
              className="w-full bg-violet text-white px-5 py-2.5 rounded-full font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
            >
              {saving ? "Submitting..." : "Submit Review"}
            </button>
            <p className="text-xs opacity-50 text-center">
              Your review goes to our team for a quick look before it appears on the site.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
