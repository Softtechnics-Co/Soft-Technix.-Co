"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG, isEmailJsConfigured } from "@/lib/emailjs";
import { trackEvent } from "@/lib/tracking";
import { detectVisitorCountry } from "@/lib/geo";
import { honeypotFieldProps, isLikelyBot, HONEYPOT_FIELD } from "@/lib/spamGuard";

const DEFAULT_SERVICES = [
  "Meta Ad Campaign Management",
  "LinkedIn Page Management",
  "Organic Growth Strategy",
  "SEO & Analytics Setup",
  "Not sure yet",
];

export default function MarketingInquiryForm({
  services = DEFAULT_SERVICES,
  title = "Ask about marketing",
  subtitle = "Tell us a bit about your business and we'll suggest what makes sense.",
  category = "Marketing",
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: services[0],
    details: "",
  });
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [error, setError] = useState("");
  const mountedAt = useState(() => Date.now())[0];

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLikelyBot(formData, mountedAt)) {
      setSuccessMessage("Got it — we'll get back to you within 24 hours.");
      setFormData({ name: "", email: "", phone: "", service: services[0], details: "" });
      return;
    }
    if (!formData.name || !formData.email) {
      setError("Name and email are required.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const country = await detectVisitorCountry();
      await addDoc(collection(db, "quoteRequests"), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        projectType: `${category} — ${formData.service}`,
        budget: "",
        timeline: "",
        details: formData.details,
        country,
        referredBy: null,
        createdAt: new Date(),
        unreadByAdmin: true,
      });

      if (isEmailJsConfigured) {
        try {
          await emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.templateId,
            {
              to_name: formData.name,
              to_email: formData.email,
              subject: `Your ${category} inquiry to Softtechnix`,
              message: `Thanks for reaching out about ${formData.service}. We'll get back to you within 24 hours.`,
            },
            EMAILJS_CONFIG.publicKey
          );
        } catch (emailError) {
          console.error("Auto-reply email failed:", emailError);
        }
      }

      trackEvent("Lead", "generate_lead", { content_name: "Marketing Inquiry" });
      setSuccessMessage("Got it — we'll get back to you within 24 hours.");
      setFormData({ name: "", email: "", phone: "", service: services[0], details: "" });
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again or WhatsApp us instead.");
    }
    setLoading(false);
  };

  return (
    <div className="border border-violet/15 rounded-2xl p-6 bg-white/60 dark:bg-white/5 backdrop-blur-sm max-w-lg mx-auto">
      <h2 className="font-display text-xl font-semibold mb-1">{title}</h2>
      <p className="text-sm opacity-70 mb-5">{subtitle}</p>

      {successMessage ? (
        <p className="text-green-600 text-sm">{successMessage}</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <input {...honeypotFieldProps()} value={formData[HONEYPOT_FIELD] || ""} onChange={handleChange} />
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
          />
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
          />
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone (optional)"
            className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
          />
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
          >
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <textarea
            name="details"
            value={formData.details}
            onChange={handleChange}
            placeholder="What are you trying to achieve? (optional)"
            rows={3}
            className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
          />
          {error && <p className="text-red-500 text-xs">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet text-white py-2.5 rounded-full font-semibold text-sm hover:bg-violet-dark transition-colors disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Inquiry"}
          </button>
        </form>
      )}
    </div>
  );
}
