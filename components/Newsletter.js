"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG, isEmailJsConfigured } from "@/lib/emailjs";
import { FiSend } from "react-icons/fi";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      await addDoc(collection(db, "newsletterSubscribers"), {
        email,
        createdAt: new Date(),
      });

      if (isEmailJsConfigured) {
        try {
          await emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.templateId,
            {
              to_email: email,
              to_name: email.split("@")[0],
              subject: "You're subscribed to Soft-Technix",
              message:
                "Thanks for subscribing! You'll get our project write-ups and updates straight to your inbox — no spam, unsubscribe anytime.",
            },
            EMAILJS_CONFIG.publicKey
          );
        } catch (emailError) {
          console.error("Newsletter welcome email failed:", emailError);
        }
      }

      setStatus("done");
      setEmail("");
    } catch (error) {
      console.error("Newsletter signup error:", error);
      setStatus("error");
    }
  };

  return (
    <div className="max-w-md mx-auto lg:mx-0">
      <p className="font-semibold mb-2">Get project write-ups in your inbox</p>
      {status === "done" ? (
        <p className="text-sm text-violet">Subscribed! Thanks for joining.</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="flex-1 px-4 py-2.5 rounded-full border border-violet/25 bg-white/70 dark:bg-white/5 text-sm outline-none focus:border-violet"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            aria-label="Subscribe"
            className="h-10 w-10 shrink-0 rounded-full bg-violet text-white flex items-center justify-center hover:bg-violet-dark transition-colors disabled:opacity-60"
          >
            <FiSend size={15} />
          </button>
        </form>
      )}
      {status === "error" && (
        <p className="text-xs text-red-500 mt-1">Something went wrong, try again.</p>
      )}
    </div>
  );
}
