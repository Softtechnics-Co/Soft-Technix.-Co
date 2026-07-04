// Auto-reply email config (https://www.emailjs.com — free tier available).
//
// Setup:
// 1. Create a free account at emailjs.com
// 2. Add an Email Service (e.g. Gmail) — copy its Service ID below
// 3. Create an Email Template with an auto-reply message. Use variables
//    like {{to_name}}, {{to_email}}, {{subject}} in the template body.
// 4. Copy your Public Key from Account > General
//
// Until these are filled in, ContactForm.js will just skip sending the
// auto-reply email (the contact form itself still saves to Firestore fine).

export const EMAILJS_CONFIG = {
  serviceId: "REPLACE_WITH_SERVICE_ID",
  templateId: "REPLACE_WITH_TEMPLATE_ID",
  publicKey: "REPLACE_WITH_PUBLIC_KEY",
};

export const isEmailJsConfigured =
  !EMAILJS_CONFIG.serviceId.startsWith("REPLACE") &&
  !EMAILJS_CONFIG.templateId.startsWith("REPLACE") &&
  !EMAILJS_CONFIG.publicKey.startsWith("REPLACE");
