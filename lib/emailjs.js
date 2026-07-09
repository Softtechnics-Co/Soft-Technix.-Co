// Auto-reply email config (https://www.emailjs.com — free tier available).
//
// Your EmailJS account is already connected (same one used for client portal
// OTP emails) — serviceId and publicKey below are filled in for you.
//
// ONE thing still needed: a SEPARATE template for this contact-form auto-reply,
// because the existing OTP template only has {{to_email}} and {{otp_code}} —
// wrong wording for "thanks for contacting us".
//
// To finish:
// 1. Go to https://dashboard.emailjs.com/admin/templates
// 2. Create a new template (e.g. "contact_autoreply") with variables:
//      {{to_name}}  {{to_email}}  {{subject}}  {{message}}
//    Example body: "Hi {{to_name}}, thanks for reaching out about
//    '{{subject}}'. We received: {{message}}. We'll reply within 24 hours."
// 3. Copy that template's ID and paste it below as templateId.

export const EMAILJS_CONFIG = {
  serviceId: "service_qohq5mt",
  templateId: "REPLACE_WITH_CONTACT_TEMPLATE_ID",
  publicKey: "uGmq0j4navxBydbVl",
};

export const isEmailJsConfigured =
  !EMAILJS_CONFIG.serviceId.startsWith("REPLACE") &&
  !EMAILJS_CONFIG.templateId.startsWith("REPLACE") &&
  !EMAILJS_CONFIG.publicKey.startsWith("REPLACE");
