import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG, isEmailJsConfigured } from "./emailjs";

// Sends a notification email to a client using the SAME generic EmailJS
// template as the contact-form auto-reply (subject + message variables),
// so you only need to set up ONE template for all of these notifications:
// welcome, status updates, chat replies, file uploads, testimonial received.
export async function sendClientNotification(toEmail, toName, subject, message) {
  if (!isEmailJsConfigured || !toEmail) return;
  try {
    await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      {
        to_email: toEmail,
        to_name: toName || toEmail.split("@")[0],
        subject,
        message,
      },
      EMAILJS_CONFIG.publicKey
    );
  } catch (err) {
    console.error("Client notification email failed:", err);
  }
}
