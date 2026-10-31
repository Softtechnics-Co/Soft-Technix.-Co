"use client";

import { useState } from "react";
import { FiMail, FiPhone } from "react-icons/fi";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG, isEmailJsConfigured } from "@/lib/emailjs";
import { trackEvent } from "@/lib/tracking";
import { detectVisitorCountry } from "@/lib/geo";
import { honeypotFieldProps, isLikelyBot, HONEYPOT_FIELD } from "@/lib/spamGuard";
import Reveal from "./Reveal";

const initialState = { name: "", email: "", phone: "", subject: "", message: "" };

export default function ContactForm() {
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
      setSuccessMessage("Form submitted successfully!");
      setFormData(initialState);
      setTimeout(() => setSuccessMessage(""), 5000);
      return;
    }

    if (!formData.name || !formData.email || !formData.message) {
      setErrors({
        name: !formData.name,
        email: !formData.email,
        message: !formData.message,
      });
      return;
    }
    setErrors({});
    setLoading(true);

    try {
      const country = await detectVisitorCountry();
      const { [HONEYPOT_FIELD]: _honeypot, ...cleanData } = formData;
      await addDoc(collection(db, "contacts"), {
        ...cleanData,
        country,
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
              subject: formData.subject || "Your message to Softtechnix",
              message: formData.message,
            },
            EMAILJS_CONFIG.publicKey
          );
        } catch (emailError) {
          // Don't block the form success if the auto-reply email fails
          console.error("Auto-reply email failed:", emailError);
        }
      }

      setSuccessMessage("Form submitted successfully!");
      trackEvent("Lead", "generate_lead", { content_name: "Contact Form" });
      setFormData(initialState);
      setTimeout(() => setSuccessMessage(""), 5000);
    } catch (error) {
      console.error("Error submitting form to Firestore:", error);
    }
    setLoading(false);
  };

  const fields = [
    { name: "name", type: "text", placeholder: "Name" },
    { name: "email", type: "email", placeholder: "Email" },
    { name: "phone", type: "text", placeholder: "Phone" },
    { name: "subject", type: "text", placeholder: "Subject" },
  ];

  return (
    <Reveal className="flex flex-col items-center justify-center py-16 px-4">
      <h1 className="text-3xl lg:text-4xl font-display font-bold mb-4">
        Contact <span className="text-violet">Us</span>
      </h1>
      <div className="flex flex-wrap items-center justify-center gap-6 mb-8 text-sm">
        <a href="tel:+923151133634" className="flex items-center gap-2 hover:text-violet">
          <FiPhone className="text-violet" /> 0315-1133634
        </a>
        <a
          href="mailto:softtechnics.co@gmail.com"
          className="flex items-center gap-2 hover:text-violet"
        >
          <FiMail className="text-violet" /> softtechnics.co@gmail.com
        </a>
      </div>
      <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-5">
        <input {...honeypotFieldProps()} value={formData[HONEYPOT_FIELD] || ""} onChange={handleChange} />
        {fields.map((f) => (
          <div key={f.name}>
            <input
              type={f.type}
              name={f.name}
              value={formData[f.name]}
              onChange={handleChange}
              placeholder={f.placeholder}
              className={`w-full px-4 py-3 rounded-lg border bg-white/70 dark:bg-white/5 focus:border-violet outline-none transition-colors ${
                errors[f.name] ? "border-red-500" : "border-violet/20"
              }`}
            />
            {errors[f.name] && (
              <p className="text-red-500 text-xs mt-1">
                {f.placeholder} is required
              </p>
            )}
          </div>
        ))}
        <div>
          <textarea
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            className={`w-full px-4 py-3 rounded-lg border bg-white/70 dark:bg-white/5 focus:border-violet outline-none transition-colors ${
              errors.message ? "border-red-500" : "border-violet/20"
            }`}
          />
          {errors.message && (
            <p className="text-red-500 text-xs mt-1">Message is required</p>
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          className={`w-full px-6 py-3 rounded-lg text-white font-semibold transition-colors ${
            loading ? "bg-gray-400" : "bg-violet hover:bg-violet-dark"
          }`}
        >
          {loading ? "Submitting..." : "Submit"}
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
