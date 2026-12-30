// Client ko notification email (status update, file added, chat reply...).
// Admin kisi ko bhi bhej sakta hai; client sirf apne aap ko.
const express = require("express");
const rateLimit = require("express-rate-limit");
const mail = require("../services/mail");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
const limiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 60, skip: (r) => r.user?.role === "admin" });
const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

router.post("/client", requireAuth, limiter, async (req, res) => {
  const to = String(req.body?.toEmail || "").trim().toLowerCase();
  const subject = String(req.body?.subject || "").slice(0, 200);
  const message = String(req.body?.message || "").slice(0, 3000);
  const name = String(req.body?.toName || to.split("@")[0]).slice(0, 100);
  if (!emailRe.test(to) || !subject || !message) return res.status(400).json({ error: "Bad request" });
  if (req.user.role !== "admin" && to !== req.user.email) return res.status(403).json({ error: "Not allowed" });
  await mail.sendMail({ to, subject, text: `Hi ${name},\n\n${message}\n\n— Softtechnix\nhttps://www.softtechnix.com` });
  res.json({ ok: true });
});

module.exports = router;
