// Login / signup (email OTP) / password reset — Firebase Auth ki jagah.
const express = require("express");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const rateLimit = require("express-rate-limit");
const db = require("../db");
const config = require("../config");
const mail = require("../services/mail");
const { signToken, requireAuth, publicUser } = require("../middleware/auth");

const router = express.Router();

const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const OTP_TTL_MS = 5 * 60 * 1000;
const RESET_TTL_MS = 60 * 60 * 1000;
const sha = (s) => crypto.createHash("sha256").update(`${s}|${config.jwtSecret}`).digest("hex");
const norm = (e) => String(e || "").trim().toLowerCase();
const fail = (res, status, code, error) => res.status(status).json({ code, error });
const clientBase =
  config.clientUrls.find((u) => u.startsWith("https://www.")) ||
  config.clientUrls.find((u) => u.startsWith("https://")) ||
  config.clientUrls[0];

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => fail(res, 429, "auth/too-many-requests", "Too many attempts. Please wait a bit and try again."),
});
const otpLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 12,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => fail(res, 429, "auth/too-many-requests", "Too many requests. Please try again later."),
});

const newOtp = () => String(crypto.randomInt(100000, 1000000));

// ---------- login (admin + client, ek hi endpoint) ----------
router.post("/login", loginLimiter, async (req, res) => {
  try {
    const email = norm(req.body?.email);
    const password = String(req.body?.password || "");
    const user = email && (await db.findOne("users", [{ field: "email", op: "==", value: email }]));
    const ok = user && (await bcrypt.compare(password, user.passwordHash));
    if (!ok) return fail(res, 401, "auth/invalid-credential", "Invalid email or password");
    res.json({ token: signToken(user), user: publicUser(user) });
  } catch (e) {
    console.error(e);
    fail(res, 500, "server/error", "Server error");
  }
});

router.get("/me", requireAuth, async (req, res) => {
  const user = await db.get("users", req.user.id);
  if (!user) return fail(res, 401, "auth/unauthenticated", "Account not found");
  res.json({ user: publicUser(user) });
});

// ---------- signup step 1: validate + email OTP ----------
router.post("/register/start", otpLimiter, async (req, res) => {
  try {
    const email = norm(req.body?.email);
    const password = String(req.body?.password || "");
    const phone = String(req.body?.phone || "").slice(0, 30);
    if (!emailRe.test(email)) return fail(res, 400, "auth/invalid-email", "Enter a valid email.");
    if (password.length < 6) return fail(res, 400, "auth/weak-password", "Password must be at least 6 characters.");
    if (config.adminEmails.includes(email) || (await db.findOne("users", [{ field: "email", op: "==", value: email }]))) {
      return fail(res, 409, "auth/email-already-in-use", "An account with this email already exists. Please log in instead.");
    }
    const code = newOtp();
    const expiresAt = Date.now() + OTP_TTL_MS;
    await db.set("pendingSignups", email, {
      otpHash: sha(code),
      passwordHash: await bcrypt.hash(password, 10),
      phone,
      attempts: 0,
      expiresAt,
      expiresAtDate: new Date(expiresAt),
    });
    const sent = await mail.sendMail({
      to: email,
      subject: "Your Softtechnix verification code",
      text: `Your verification code is ${code}\n\nIt expires in 5 minutes. If you didn't request it, ignore this email.`,
    });
    if (!sent) return fail(res, 502, "mail/not-sent", "Couldn't send the verification email. Please try again later.");
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    fail(res, 500, "server/error", "Server error");
  }
});

// ---------- signup step 2: verify OTP, create account, login ----------
router.post("/register/verify", otpLimiter, async (req, res) => {
  try {
    const email = norm(req.body?.email);
    const code = String(req.body?.code || "").trim();
    const pending = await db.get("pendingSignups", email);
    if (!pending) return fail(res, 400, "otp/missing", "No pending verification found. Please request a new code.");
    if (Date.now() > pending.expiresAt) {
      await db.remove("pendingSignups", email);
      return fail(res, 400, "otp/expired", "This code has expired. Please request a new one.");
    }
    if ((pending.attempts || 0) >= 5) {
      await db.remove("pendingSignups", email);
      return fail(res, 429, "otp/too-many", "Too many wrong attempts. Please request a new code.");
    }
    if (sha(code) !== pending.otpHash) {
      await db.update("pendingSignups", email, { attempts: (pending.attempts || 0) + 1 });
      return fail(res, 400, "otp/incorrect", "Incorrect code. Please try again.");
    }
    if (await db.findOne("users", [{ field: "email", op: "==", value: email }])) {
      await db.remove("pendingSignups", email);
      return fail(res, 409, "auth/email-already-in-use", "An account with this email already exists. Please log in instead.");
    }
    const id = await db.create("users", null, {
      email,
      passwordHash: pending.passwordHash,
      role: "client",
      createdAt: new Date().toISOString(),
    });
    if (pending.phone) {
      await db.set("clientProfiles", id, {
        email,
        phone: pending.phone,
        phoneVerified: false,
        createdAt: new Date().toISOString(),
      }, true);
    }
    await db.remove("pendingSignups", email);
    mail.sendMail({
      to: email,
      subject: "Welcome to Softtechnix",
      text: `Your account is ready. Log in anytime at ${config.siteUrl}/portal to check your project status, chat with us, and download files.`,
    });
    const user = await db.get("users", id);
    res.json({ token: signToken(user), user: publicUser(user) });
  } catch (e) {
    console.error(e);
    fail(res, 500, "server/error", "Server error");
  }
});

router.post("/register/resend", otpLimiter, async (req, res) => {
  try {
    const email = norm(req.body?.email);
    const pending = await db.get("pendingSignups", email);
    if (!pending) return fail(res, 400, "otp/missing", "No pending verification found. Please sign up again.");
    const code = newOtp();
    const expiresAt = Date.now() + OTP_TTL_MS;
    await db.update("pendingSignups", email, {
      otpHash: sha(code), attempts: 0, expiresAt, expiresAtDate: new Date(expiresAt),
    });
    await mail.sendMail({
      to: email,
      subject: "Your Softtechnix verification code",
      text: `Your new verification code is ${code}\n\nIt expires in 5 minutes.`,
    });
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    fail(res, 500, "server/error", "Server error");
  }
});

// ---------- forgot / reset password ----------
router.post("/forgot", otpLimiter, async (req, res) => {
  try {
    const email = norm(req.body?.email);
    const user = emailRe.test(email) && (await db.findOne("users", [{ field: "email", op: "==", value: email }]));
    if (user) {
      const token = crypto.randomBytes(32).toString("hex");
      const expiresAt = Date.now() + RESET_TTL_MS;
      await db.set("passwordResets", sha(token), { email, expiresAt, expiresAtDate: new Date(expiresAt) });
      await mail.sendMail({
        to: email,
        subject: "Reset your Softtechnix password",
        text: `Reset your password using this link (valid for 1 hour):\n\n${clientBase}/portal?reset=${token}\n\nIf you didn't request this, ignore this email.`,
      });
    }
    // Hamesha same jawab — taake koi email check na kar sake
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    fail(res, 500, "server/error", "Server error");
  }
});

router.post("/reset", otpLimiter, async (req, res) => {
  try {
    const token = String(req.body?.token || "");
    const password = String(req.body?.password || "");
    if (password.length < 6) return fail(res, 400, "auth/weak-password", "Password must be at least 6 characters.");
    const rec = token && (await db.get("passwordResets", sha(token)));
    if (!rec || Date.now() > rec.expiresAt) return fail(res, 400, "reset/invalid", "This reset link is invalid or has expired.");
    const user = await db.findOne("users", [{ field: "email", op: "==", value: rec.email }]);
    if (!user) return fail(res, 400, "reset/invalid", "This reset link is invalid or has expired.");
    await db.update("users", user._id, { passwordHash: await bcrypt.hash(password, 10) });
    await db.remove("passwordResets", sha(token));
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    fail(res, 500, "server/error", "Server error");
  }
});

module.exports = router;
