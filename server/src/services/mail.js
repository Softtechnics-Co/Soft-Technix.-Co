const nodemailer = require("nodemailer");
const config = require("../config");

let transporter = null;
if (config.smtp.host && config.smtp.user && config.smtp.pass) {
  transporter = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.port === 465,
    auth: { user: config.smtp.user, pass: config.smtp.pass },
  });
}

const mailConfigured = () => !!transporter;

async function sendMail({ to, subject, text }) {
  if (!transporter || !to) {
    console.log(`[mail] SMTP set nahi hai — email skip: "${subject}" -> ${to}`);
    return false;
  }
  try {
    await transporter.sendMail({ from: config.smtp.from, to, subject, text });
    return true;
  } catch (err) {
    console.error("[mail] send failed:", err.message);
    return false;
  }
}

async function sendWhatsAppAlert(text) {
  const { phone, apikey } = config.callmebot;
  if (!phone || !apikey) return;
  try {
    await fetch(
      `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}&text=${encodeURIComponent(
        text
      )}&apikey=${encodeURIComponent(apikey)}`
    );
  } catch (err) {
    console.error("[whatsapp] CallMeBot failed:", err.message);
  }
}

const adminLink = `${config.siteUrl}/admin`;
const toAdmin = (subject, text) => sendMail({ to: config.adminNotifyEmail, subject, text });

// Naya document banne par admin ko email + WhatsApp (pehle Firebase Cloud Functions karte the).
async function onCreated(coll, data, parent) {
  try {
    if (coll === "contacts") {
      await toAdmin(
        `New contact form message from ${data.name || "a visitor"}`,
        [
          `Name: ${data.name || "-"}`,
          `Email: ${data.email || "-"}`,
          `Phone: ${data.phone || "-"}`,
          `Country: ${data.country || "-"}`,
          `Subject: ${data.subject || "-"}`,
          "",
          `Message:\n${data.message || "-"}`,
          "",
          `View in admin dashboard: ${adminLink}`,
        ].join("\n")
      );
      await sendWhatsAppAlert(`✉️ New contact message from ${data.name || "a visitor"} (${data.subject || "-"})\n"${data.message || "-"}"`);
      // visitor ko auto-reply
      await sendMail({
        to: data.email,
        subject: "We received your message — Softtechnix",
        text: `Hi ${data.name || "there"},\n\nThanks for contacting Softtechnix. We received your message and will reply within 24 hours.\n\n— Softtechnix\n${config.siteUrl}`,
      });
    } else if (coll === "quoteRequests") {
      await toAdmin(
        `New quote request from ${data.name || "a visitor"}`,
        [
          `Name: ${data.name || "-"}`,
          `Email: ${data.email || "-"}`,
          `Phone: ${data.phone || "-"}`,
          `Country: ${data.country || "-"}`,
          `Project type: ${data.projectType || "-"}`,
          `Budget: ${data.budget || "-"}`,
          `Timeline: ${data.timeline || "-"}`,
          data.referredBy ? `Referred by: ${data.referredBy}` : null,
          "",
          `Details:\n${data.details || "-"}`,
          "",
          `View in admin dashboard: ${adminLink}`,
        ]
          .filter((x) => x !== null)
          .join("\n")
      );
      await sendWhatsAppAlert(
        `📩 New quote request from ${data.name || "a visitor"} (${data.projectType || "-"})\nBudget: ${data.budget || "-"} | Timeline: ${data.timeline || "-"}\nPhone: ${data.phone || "-"}`
      );
    } else if (coll === "chats__messages" && data.sender === "visitor") {
      const name = parent?.name || "a visitor";
      await toAdmin(
        `New chat message from ${name}`,
        `${name} says:\n\n"${data.text}"\n\nReply from the admin dashboard: ${adminLink}`
      );
      await sendWhatsAppAlert(`💬 New chat message from ${name}:\n"${data.text}"`);
    }
  } catch (err) {
    console.error("[notify] failed:", err.message);
  }
}

module.exports = { sendMail, sendWhatsAppAlert, onCreated, mailConfigured };
