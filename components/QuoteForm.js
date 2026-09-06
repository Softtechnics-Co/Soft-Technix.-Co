"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG, isEmailJsConfigured } from "@/lib/emailjs";
import { trackEvent } from "@/lib/tracking";
import { detectVisitorCountry } from "@/lib/geo";
import { honeypotFieldProps, isLikelyBot, HONEYPOT_FIELD } from "@/lib/spamGuard";
import Reveal from "./Reveal";

const initialState = {
  name: "",
  email: "",
  phone: "",
  projectType: "Website Development",
  budget: "",
  timeline: "",
  details: "",
};

export default function QuoteForm() {
  const searchParams = useSearchParams();
  const referralCode = searchParams.get("ref") || null;

  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errors, setErrors] = useState({});
  const mountedAt = useState(() => Date.now())[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLikelyBot(formData, mountedAt)) {
      // Pretend it worked so the bot moves on; nothing is actually saved.
      setSuccessMessage("Quote request received! We'll get back to you shortly.");
      setFormData(initialState);
      setTimeout(() => setSuccessMessage(""), 5000);
      return;
    }
    if (!formData.name || !formData.email || !formData.details) {
      setErrors({
        name: !formData.name,
        email: !formData.email,
        details: !formData.details,
      });
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const country = await detectVisitorCountry();
      const { [HONEYPOT_FIELD]: _honeypot, ...cleanData } = formData;
      await addDoc(collection(db, "quoteRequests"), {
        ...cleanData,
        country,
        referredBy: referralCode,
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
              subject: "Your quote request to Softtechnix",
              message: `Thanks for your quote request (${formData.projectType}). We'll get back to you within 24 hours with a scoped estimate.`,
            },
            EMAILJS_CONFIG.publicKey
          );
        } catch (emailError) {
          console.error("Auto-reply email failed:", emailError);
        }
      }

      setSuccessMessage("Quote request received! We'll get back to you shortly.");
      trackEvent("Lead", "generate_lead", { content_name: "Quote Request" });
      setFormData(initialState);
      setTimeout(() => setSuccessMessage(""), 5000);
    } catch (error) {
      console.error("Error submitting quote request:", error);
    }
    setLoading(false);
  };

  return (
    <Reveal className="flex flex-col items-center justify-center py-16 px-4">
      <h1 className="text-3xl lg:text-4xl font-display font-bold mb-3 text-center">
        Get a <span className="text-violet">Project Quote</span>
      </h1>
      <p className="opacity-70 text-center max-w-md mb-8">
        Tell us about your project and we'll get back with a scoped estimate within 24 hours.
      </p>
      {referralCode && (
        <p className="text-xs text-violet bg-violet/10 px-4 py-2 rounded-full mb-6">
          Referred by code: {referralCode}
        </p>
      )}
      <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-5">
        <input {...honeypotFieldProps()} value={formData[HONEYPOT_FIELD] || ""} onChange={handleChange} />
        <div>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className={`w-full px-4 py-3 rounded-lg border bg-white/70 dark:bg-white/5 focus:border-violet outline-none transition-colors ${
              errors.name ? "border-red-500" : "border-violet/20"
            }`}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">Name is required</p>}
        </div>
        <div>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className={`w-full px-4 py-3 rounded-lg border bg-white/70 dark:bg-white/5 focus:border-violet outline-none transition-colors ${
              errors.email ? "border-red-500" : "border-violet/20"
            }`}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">Email is required</p>}
        </div>
        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone (optional)"
          className="w-full px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 focus:border-violet outline-none transition-colors"
        />
        <div className="grid grid-cols-2 gap-4">
          <select
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            className="px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 focus:border-violet outline-none transition-colors"
          >
            <option>Website Development</option>
            <option>Mobile Application</option>
            <option>Software Development</option>
            <option>Logo & Figma Design</option>
            <option>Social Media Ad Campaign</option>
            <option>Custom Coding Website</option>
            <option>WordPress / Shopify Plugin</option>
            <option>Other</option>
          </select>
          <input
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            placeholder="Budget (PKR)"
            className="px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 focus:border-violet outline-none transition-colors"
          />
        </div>
        <input
          name="timeline"
          value={formData.timeline}
          onChange={handleChange}
          placeholder="Desired timeline (e.g. 3 weeks)"
          className="w-full px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 focus:border-violet outline-none transition-colors"
        />
        <div>
          <textarea
            name="details"
            rows={4}
            value={formData.details}
            onChange={handleChange}
            placeholder="Tell us about your project"
            className={`w-full px-4 py-3 rounded-lg border bg-white/70 dark:bg-white/5 focus:border-violet outline-none transition-colors ${
              errors.details ? "border-red-500" : "border-violet/20"
            }`}
          />
          {errors.details && <p className="text-red-500 text-xs mt-1">Details are required</p>}
        </div>
        <button
          type="submit"
          disabled={loading}
          className={`w-full px-6 py-3 rounded-lg text-white font-semibold transition-colors ${
            loading ? "bg-gray-400" : "bg-violet hover:bg-violet-dark"
          }`}
        >
          {loading ? "Submitting..." : "Request Quote"}
        </button>
      </form>

      {successMessage && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 px-4">
          <div className="bg-white text-ink p-6 md:p-8 rounded-xl shadow-md text-center">
            <p className="text-green-600 text-lg font-semibold">{successMessage}</p>
          </div>
        </div>
      )}
    </Reveal>
  );
}
