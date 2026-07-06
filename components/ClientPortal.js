"use client";

import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  where,
  doc,
  setDoc,
  getDoc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
import { FiLock, FiLogOut, FiFolder } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import Reveal from "./Reveal";

/**
 * FREE OTP SETUP (no Firebase Blaze plan / Cloud Functions needed):
 *
 * 1. Go to https://www.emailjs.com and create a free account (200 emails/month free)
 * 2. Add an Email Service (e.g. Gmail) under "Email Services" -> copy the Service ID
 * 3. Create an Email Template under "Email Templates" with variables:
 *      {{to_email}}  {{otp_code}}
 *    Example template body: "Your verification code is {{otp_code}}"
 *    Copy the Template ID
 * 4. Go to "Account" -> copy your Public Key
 * 5. Fill in the 3 constants below.
 *
 * OTP is generated in the browser and stored temporarily in Firestore
 * (collection: "signupOtps", doc id = email) with a 5-minute expiry.
 * This is client-side, so it's not bank-grade secure, but it's totally free
 * and fine for a simple signup gate.
 */
const EMAILJS_SERVICE_ID = "service_qohq5mt";
const EMAILJS_TEMPLATE_ID = "template_pwo40vn";
const EMAILJS_PUBLIC_KEY = "uGmq0j4navxBydbVl";

const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes

const STATUS_COLORS = {
  "Not Started": "bg-gray-400",
  "In Progress": "bg-violet",
  "In Review": "bg-cyan",
  Completed: "bg-green-500",
};

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000)); // 6 digits
}

// "login"  -> normal login form
// "signup" -> email + phone + password entry (step 1 of signup)
// "otp"    -> email OTP entry (step 2 of signup)
export default function ClientPortal() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState(""); // stored only, not SMS-verified

  const [otp, setOtp] = useState("");

  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthChecked(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user?.email) return;
    const q = query(
      collection(db, "clientProjects"),
      where("clientEmail", "==", user.email),
      orderBy("updatedAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setProjects(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [user]);

  const resetFormState = () => {
    setError("");
    setInfo("");
  };

  // Step: Login (existing accounts)
  const handleLogin = async (e) => {
    e.preventDefault();
    resetFormState();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError("Invalid email or password.");
    }
    setLoading(false);
  };

  // Step 1 of signup: generate OTP, store in Firestore, email it via EmailJS
  const handleSendOtp = async (e) => {
    e.preventDefault();
    resetFormState();

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (!email) {
      setError("Email is required.");
      return;
    }

    setLoading(true);
    try {
      const code = generateOtp();
      const expiresAt = Date.now() + OTP_TTL_MS;

      // Store OTP + pending signup details in Firestore
      await setDoc(doc(db, "signupOtps", email.toLowerCase()), {
        code,
        password,
        phone: phone || "",
        expiresAt,
        createdAt: Date.now(),
      });

      // Send the code via EmailJS (pure client-side, free)
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { to_email: email, otp_code: code },
        EMAILJS_PUBLIC_KEY
      );

      setInfo(`We've sent a 6-digit code to ${email}.`);
      setMode("otp");
    } catch (err) {
      console.error(err);
      const detail = err?.text || err?.message || "";
      setError(
        detail
          ? `Couldn't send verification code: ${detail}`
          : "Couldn't send verification code. Try again."
      );
    }
    setLoading(false);
  };

  // Step 2 of signup: verify OTP against Firestore, then create the account + login
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    resetFormState();
    setLoading(true);
    try {
      const otpRef = doc(db, "signupOtps", email.toLowerCase());
      const otpSnap = await getDoc(otpRef);

      if (!otpSnap.exists()) {
        setError("No pending verification found. Please request a new code.");
        setLoading(false);
        return;
      }

      const otpData = otpSnap.data();

      if (Date.now() > otpData.expiresAt) {
        await deleteDoc(otpRef);
        setError("This code has expired. Please request a new one.");
        setLoading(false);
        return;
      }

      if (otpData.code !== otp) {
        setError("Incorrect code. Please try again.");
        setLoading(false);
        return;
      }

      // Code is correct — create the real Firebase Auth account
      const cred = await createUserWithEmailAndPassword(auth, email, otpData.password);

      // Save the phone number (unverified) alongside the user's profile data
      if (otpData.phone) {
        await setDoc(doc(db, "clientProfiles", cred.user.uid), {
          email,
          phone: otpData.phone,
          phoneVerified: false,
          createdAt: Date.now(),
        });
      }

      await deleteDoc(otpRef);
      // onAuthStateChanged picks up the new session automatically
    } catch (err) {
      console.error(err);
      if (err.code === "auth/email-already-in-use") {
        setError("An account with this email already exists. Please log in instead.");
      } else {
        setError("Verification failed. Please try again.");
      }
    }
    setLoading(false);
  };

  const handleResendOtp = async () => {
    resetFormState();
    setLoading(true);
    try {
      const code = generateOtp();
      const expiresAt = Date.now() + OTP_TTL_MS;

      await updateDoc(doc(db, "signupOtps", email.toLowerCase()), {
        code,
        expiresAt,
      });

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { to_email: email, otp_code: code },
        EMAILJS_PUBLIC_KEY
      );

      setInfo(`New code sent to ${email}.`);
    } catch (err) {
      console.error(err);
      const detail = err?.text || err?.message || "";
      setError(
        detail ? `Couldn't resend code: ${detail}` : "Couldn't resend code. Try again."
      );
    }
    setLoading(false);
  };

  if (!authChecked) return <div className="min-h-[60vh]" />;

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <form
          onSubmit={
            mode === "login"
              ? handleLogin
              : mode === "signup"
              ? handleSendOtp
              : handleVerifyOtp
          }
          className="w-full max-w-sm border border-violet/20 rounded-2xl p-8 space-y-4 bg-white/60 dark:bg-white/5"
        >
          <div className="flex items-center gap-2 justify-center text-violet mb-2">
            <FiLock /> <span className="font-semibold">Client Portal</span>
          </div>

          {mode !== "otp" && (
            <div className="flex gap-2 justify-center text-xs mb-2">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  resetFormState();
                }}
                className={mode === "login" ? "text-violet font-semibold" : "opacity-60"}
              >
                Log In
              </button>
              <span className="opacity-30">|</span>
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  resetFormState();
                }}
                className={mode === "signup" ? "text-violet font-semibold" : "opacity-60"}
              >
                Create Account
              </button>
            </div>
          )}

          {mode === "otp" ? (
            <>
              <p className="text-sm text-center opacity-70">
                Enter the 6-digit code sent to <strong>{email}</strong>
              </p>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="123456"
                className="w-full px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-center tracking-[0.5em] text-lg"
              />
              {error && <p className="text-red-500 text-sm text-center">{error}</p>}
              {info && !error && (
                <p className="text-green-600 text-sm text-center">{info}</p>
              )}
              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="w-full bg-violet text-white py-3 rounded-lg font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
              >
                {loading ? "Verifying..." : "Verify & Continue"}
              </button>
              <div className="flex justify-between text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setOtp("");
                    resetFormState();
                  }}
                  className="opacity-60 hover:opacity-100"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={loading}
                  className="text-violet hover:underline disabled:opacity-60"
                >
                  Resend code
                </button>
              </div>
            </>
          ) : (
            <>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
              />
              {mode === "signup" && (
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number (optional)"
                  className="w-full px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
                />
              )}
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
              />
              {error && <p className="text-red-500 text-sm text-center">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-violet text-white py-3 rounded-lg font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
              >
                {loading
                  ? "Please wait..."
                  : mode === "login"
                  ? "Log In"
                  : "Send Verification Code"}
              </button>
              <p className="text-xs opacity-50 text-center">
                Use the same email your project was set up with, so we can match it to
                your account.
              </p>
            </>
          )}
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl font-bold">Welcome, {user.email}</h1>
        <button
          onClick={() => signOut(auth)}
          className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600"
        >
          <FiLogOut size={14} /> Sign out
        </button>
      </div>

      {projects.length === 0 ? (
        <p className="text-sm opacity-60">
          No projects linked to this email yet — once Softtechnix sets one up for you,
          it'll show up here automatically.
        </p>
      ) : (
        <div className="space-y-4">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <div className="border border-violet/15 rounded-2xl p-6 bg-white/50 dark:bg-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <FiFolder className="text-violet" />
                  <h3 className="font-display font-semibold">{p.projectName}</h3>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className={`h-2 w-2 rounded-full ${STATUS_COLORS[p.status] || "bg-violet"}`}
                  />
                  <span className="text-sm opacity-80">{p.status}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-violet/10 overflow-hidden mb-1">
                  <div
                    className="h-full bg-violet transition-all duration-700"
                    style={{ width: `${p.progress || 0}%` }}
                  />
                </div>
                <p className="text-xs opacity-60 mb-3">{p.progress || 0}% complete</p>
                {p.notes && <p className="text-sm opacity-80">{p.notes}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}