"use client";

import { FaWhatsapp } from "react-icons/fa";
import { trackEvent } from "@/lib/tracking";

// Softtechnix WhatsApp contact number
const WHATSAPP_NUMBER = "923151133634";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hi Softtechnix, I'd like to discuss a project."
      )}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      onClick={() => trackEvent("Contact", "contact", { content_name: "WhatsApp Button" })}
      className="fixed bottom-5 right-5 z-50 h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform animate-pulse-slow"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}
