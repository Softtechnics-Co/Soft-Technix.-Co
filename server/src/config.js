require("dotenv").config();

const list = (s) => (s || "").split(",").map((x) => x.trim()).filter(Boolean);
const isProd = process.env.NODE_ENV === "production";

const jwtSecret = process.env.JWT_SECRET || "";
if (isProd && (jwtSecret.length < 32 || jwtSecret.startsWith("CHANGE_ME"))) {
  console.error("FATAL: JWT_SECRET must be set to a long random string (32+ chars) in production.");
  process.exit(1);
}

module.exports = {
  isProd,
  port: Number(process.env.PORT) || 5000,
  dbDriver: process.env.DB_DRIVER || "mongo", // "mongo" | "memory" (memory sirf testing ke liye)
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017",
  dbName: process.env.MONGODB_DB || "softtechnix",
  jwtSecret: jwtSecret || "dev-only-secret-change-me",
  jwtExpires: "7d",
  clientUrls: list(process.env.CLIENT_URL).length
    ? list(process.env.CLIENT_URL)
    : ["http://localhost:3000"],
  publicServerUrl: (process.env.PUBLIC_SERVER_URL || `http://localhost:${process.env.PORT || 5000}`).replace(/\/$/, ""),
  adminEmails: list(process.env.ADMIN_EMAIL).map((e) => e.toLowerCase()),
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 465,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
  },
  adminNotifyEmail: process.env.ADMIN_NOTIFY_EMAIL || process.env.ADMIN_EMAIL,
  callmebot: { phone: process.env.CALLMEBOT_PHONE, apikey: process.env.CALLMEBOT_APIKEY },
  uploadDir: process.env.UPLOAD_DIR || "./uploads",
  siteUrl: "https://www.softtechnix.com",
};
