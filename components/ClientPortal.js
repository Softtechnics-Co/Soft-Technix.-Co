"use client";

import { useEffect, useState, useRef } from "react";
import { auth, db } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  RecaptchaVerifier,
  linkWithPhoneNumber,
  sendPasswordResetEmail,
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
  addDoc,
} from "firebase/firestore";
import {
  FiLock,
  FiLogOut,
  FiFolder,
  FiMessageCircle,
  FiStar,
  FiCheckCircle,
} from "react-icons/fi";
import emailjs from "@emailjs/browser";
import Reveal from "./Reveal";
import ProjectFiles from "./ProjectFiles";
import { sendClientNotification } from "@/lib/notify";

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

export default function ClientPortal() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  const [otp, setOtp] = useState("");

  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState([]);

  const [testimonialForm, setTestimonialForm] = useState({ role: "", quote: "", rating: 5 });
  const [testimonialSaving, setTestimonialSaving] = useState(false);
  const [testimonialSent, setTestimonialSent] = useState(false);

  const [profileOpen, setProfileOpen] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [referralCopied, setReferralCopied] = useState(false);

  const [smsCode, setSmsCode] = useState("");
  const [pendingPhone, setPendingPhone] = useState("");
  const [needsPhoneVerification, setNeedsPhoneVerification] = useState(false);
  const confirmationResultRef = useRef(null);
  const recaptchaVerifierRef = useRef(null);
  const newUserRef = useRef(null);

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

  useEffect(() => {
    if (!user?.uid) return;
    const unsub = onSnapshot(doc(db, "clientProfiles", user.uid), (snap) => {
      if (snap.exists()) {
        const d = snap.data();
        setProfileName(d.name || "");
        setProfilePhone(d.phone || "");
      }
    });
    return () => unsub();
  }, [user]);

  const resetFormState = () => {
    setError("");
    setInfo("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    resetFormState();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      console.error(err);
      if (err.code === "auth/user-not-found" || err.code === "auth/invalid-credential") {
        setError("No account found with that email/password. Try Create Account instead.");
      } else if (err.code === "auth/wrong-password") {
        setError("Wrong password.");
      } else if (err.code === "auth/too-many-requests") {
        setError("Too many attempts. Please wait a bit and try again.");
      } else if (err.code === "auth/operation-not-allowed") {
        setError(
          "Email/Password sign-in isn't enabled yet in Firebase Console (Authentication → Sign-in method)."
        );
      } else {
        setError(`Login failed: ${err.code || err.message}`);
      }
    }
    setLoading(false);
  };

  const handleForgotPassword = async () => {
    resetFormState();
    if (!email) {
      setError("Enter your email above first, then tap Forgot password.");
      return;
    }
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setInfo(`Password reset link sent to ${email}. Check your inbox.`);
    } catch (err) {
      console.error(err);
      if (err.code === "auth/user-not-found") {
        setError("No account found with that email.");
      } else {
        setError("Couldn't send reset email. Try again.");
      }
    }
    setLoading(false);
  };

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

      await setDoc(doc(db, "signupOtps", email.toLowerCase()), {
        code,
        password,
        phone: phone || "",
        expiresAt,
        createdAt: Date.now(),
      });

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

      const cred = await createUserWithEmailAndPassword(auth, email, otpData.password);
      newUserRef.current = cred.user;

      if (otpData.phone) {
        await setDoc(doc(db, "clientProfiles", cred.user.uid), {
          email,
          phone: otpData.phone,
          phoneVerified: false,
          createdAt: Date.now(),
        });
      }

      await deleteDoc(otpRef);

      sendClientNotification(
        email,
        email.split("@")[0],
        "Welcome to Softtechnix",
        "Your account is ready. Log in anytime at softtechnix.com/portal to check your project status, chat with us, and download files."
      );

      if (otpData.phone) {
        // Kick off real SMS verification for the phone number they gave.
        await startPhoneVerification(otpData.phone, cred.user);
      }
      // If no phone was given, onAuthStateChanged logs them straight in.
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

  // Formats a phone number to E.164. Assumes Pakistan (+92) if no country
  // code is given — adjust the default country code here if needed.
  function toE164(rawPhone) {
    let p = rawPhone.replace(/[\s-]/g, "");
    if (p.startsWith("+")) return p;
    if (p.startsWith("0")) return "+92" + p.slice(1);
    if (p.startsWith("92")) return "+" + p;
    return "+92" + p;
  }

  const startPhoneVerification = async (rawPhone, firebaseUser) => {
    try {
      const formatted = toE164(rawPhone);
      setPendingPhone(formatted);

      if (!recaptchaVerifierRef.current) {
        recaptchaVerifierRef.current = new RecaptchaVerifier(
          auth,
          "recaptcha-container",
          { size: "invisible" }
        );
      }

      const confirmationResult = await linkWithPhoneNumber(
        firebaseUser,
        formatted,
        recaptchaVerifierRef.current
      );
      confirmationResultRef.current = confirmationResult;
      setInfo(`We've sent a verification code to ${formatted}.`);
      setNeedsPhoneVerification(true);
    } catch (err) {
      console.error(err);
      // Don't block the account — they're still logged in, just unverified.
      setError(
        "Couldn't send phone verification code (phone auth may need to be enabled in Firebase, or requires the Blaze plan). You're logged in, but your phone stays unverified for now."
      );
    }
  };

  const handleVerifyPhoneOtp = async (e) => {
    e.preventDefault();
    resetFormState();
    if (!confirmationResultRef.current) {
      setError("No pending phone verification. Please try signing up again.");
      return;
    }
    setLoading(true);
    try {
      const result = await confirmationResultRef.current.confirm(smsCode);
      await setDoc(
        doc(db, "clientProfiles", result.user.uid),
        { phoneVerified: true, phone: pendingPhone },
        { merge: true }
      );
      setInfo("Phone verified!");
      setNeedsPhoneVerification(false);
      // onAuthStateChanged already has them logged in — nothing else needed.
    } catch (err) {
      console.error(err);
      setError("Incorrect or expired code. Please try again.");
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
              {info && !error && <p className="text-green-600 text-sm text-center">{info}</p>}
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
              {mode === "login" && (
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  disabled={loading || !email}
                  className="w-full text-xs text-violet hover:underline text-center disabled:opacity-50"
                >
                  Forgot password?
                </button>
              )}
              <p className="text-xs opacity-50 text-center">
                Use the same email your project was set up with, so we can match it to
                your account.
              </p>
            </>
          )}
        </form>
        <div id="recaptcha-container" />
      </div>
    );
  }

  const openChat = () => {
    window.dispatchEvent(
      new CustomEvent("softtechnix-open-chat", { detail: { name: user.email } })
    );
  };

  const openProjectChat = (project) => {
    window.dispatchEvent(
      new CustomEvent("softtechnix-open-chat", {
        detail: {
          name: user.email,
          projectId: project.id,
          projectName: project.projectName,
        },
      })
    );
  };

  const referralCode = user?.uid ? user.uid.slice(0, 8).toUpperCase() : "";
  const referralLink =
    typeof window !== "undefined" && referralCode
      ? `${window.location.origin}/quote?ref=${referralCode}`
      : "";

  const handleCopyReferral = () => {
    if (!referralLink) return;
    navigator.clipboard.writeText(referralLink);
    setReferralCopied(true);
    setTimeout(() => setReferralCopied(false), 2000);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setProfileSaving(true);
    try {
      await setDoc(
        doc(db, "clientProfiles", user.uid),
        { name: profileName, phone: profilePhone, email: user.email },
        { merge: true }
      );
      setProfileSaved(true);
      setTimeout(() => setProfileSaved(false), 2500);
    } catch (err) {
      console.error(err);
    }
    setProfileSaving(false);
  };

  const submitTestimonial = async (e) => {
    e.preventDefault();
    if (!testimonialForm.quote.trim()) return;
    setTestimonialSaving(true);
    try {
      await addDoc(collection(db, "testimonials"), {
        name: user.email.split("@")[0],
        role: testimonialForm.role || "Client",
        quote: testimonialForm.quote.trim(),
        rating: Number(testimonialForm.rating),
        approved: false,
        submittedByEmail: user.email,
        createdAt: new Date(),
      });
      setTestimonialSent(true);
      setTestimonialForm({ role: "", quote: "", rating: 5 });
      sendClientNotification(
        user.email,
        user.email.split("@")[0],
        "Thanks for your testimonial",
        "We received your testimonial and it's being reviewed by our team — it'll appear on the site once approved. Thank you for taking the time!"
      );
    } catch (err) {
      console.error(err);
    }
    setTestimonialSaving(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-4">
        <h1 className="font-display text-2xl font-bold">
          Welcome, {profileName || user.email}
        </h1>
        <button
          onClick={() => signOut(auth)}
          className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600"
        >
          <FiLogOut size={14} /> Sign out
        </button>
      </div>

      <button
        onClick={() => setProfileOpen((o) => !o)}
        className="text-xs text-violet hover:underline mb-6"
      >
        {profileOpen ? "Hide profile settings" : "Edit profile"}
      </button>

      {profileOpen && (
        <form
          onSubmit={handleSaveProfile}
          className="border border-violet/15 rounded-2xl p-6 mb-8 space-y-3 bg-white/50 dark:bg-white/5"
        >
          <div>
            <label className="text-xs opacity-60 block mb-1">Name</label>
            <input
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
            />
          </div>
          <div>
            <label className="text-xs opacity-60 block mb-1">Phone</label>
            <input
              value={profilePhone}
              onChange={(e) => setProfilePhone(e.target.value)}
              placeholder="Phone number"
              className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={profileSaving}
              className="bg-violet text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
            >
              {profileSaving ? "Saving..." : "Save Profile"}
            </button>
            {profileSaved && <span className="text-green-600 text-xs">Saved</span>}
          </div>
        </form>
      )}

      <div className="border border-violet/15 rounded-2xl p-6 mb-8 bg-violet/5">
        <h3 className="font-display font-semibold mb-1">Refer & Earn</h3>
        <p className="text-xs opacity-70 mb-3">
          Share your link — when someone you refer starts a project, let us know and
          we'll work out a discount for both of you.
        </p>
        <div className="flex items-center gap-2">
          <input
            readOnly
            value={referralLink}
            className="flex-1 px-3 py-2 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 text-xs truncate"
          />
          <button
            type="button"
            onClick={handleCopyReferral}
            className="text-xs bg-violet text-white px-3 py-2 rounded-lg font-medium hover:bg-violet-dark transition-colors shrink-0"
          >
            {referralCopied ? "Copied!" : "Copy"}
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              `I've been using Soft-Technix for my project — here's my referral link: ${referralLink}`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="text-xs bg-[#25D366] text-white px-3 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity shrink-0"
          >
            Share
          </a>
        </div>
      </div>

      {needsPhoneVerification && (
        <form
          onSubmit={handleVerifyPhoneOtp}
          className="border border-violet/30 bg-violet/5 rounded-2xl p-6 mb-8 space-y-3"
        >
          <p className="text-sm font-semibold">Verify your phone number</p>
          <p className="text-xs opacity-60">
            Enter the code we texted to {pendingPhone}.
          </p>
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={smsCode}
            onChange={(e) => setSmsCode(e.target.value.replace(/\D/g, ""))}
            placeholder="123456"
            className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-center tracking-[0.4em]"
          />
          {error && <p className="text-red-500 text-xs">{error}</p>}
          {info && !error && <p className="text-green-600 text-xs">{info}</p>}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={loading || smsCode.length !== 6}
              className="flex-1 bg-violet text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-violet-dark transition-colors disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Verify Phone"}
            </button>
            <button
              type="button"
              onClick={() => setNeedsPhoneVerification(false)}
              className="text-xs opacity-60 hover:opacity-100 px-3"
            >
              Skip for now
            </button>
          </div>
        </form>
      )}

      <button
        onClick={openChat}
        className="w-full mb-8 flex items-center justify-center gap-2 border border-violet/30 text-violet rounded-xl py-3 font-medium hover:bg-violet/10 transition-colors"
      >
        <FiMessageCircle /> Chat with Softtechnix
      </button>

      {projects.length === 0 ? (
        <p className="text-sm opacity-60 mb-10">
          No projects linked to this email yet — once Softtechnix sets one up for you,
          it'll show up here automatically.
        </p>
      ) : (
        <div className="space-y-4 mb-10">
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

                {p.budget > 0 && (
                  <div className="mt-3 pt-3 border-t border-violet/10 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="text-xs opacity-60">Budget</p>
                      <p className="font-semibold text-sm">
                        Rs. {Number(p.budget).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs opacity-60">Received</p>
                      <p className="font-semibold text-sm text-violet">
                        Rs. {Number(p.paidAmount || 0).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs opacity-60">Remaining</p>
                      <p className="font-semibold text-sm">
                        Rs.{" "}
                        {Math.max(
                          Number(p.budget) - Number(p.paidAmount || 0),
                          0
                        ).toLocaleString()}
                      </p>
                    </div>
                  </div>
                )}

                {p.notes && <p className="text-sm opacity-80 mt-3">{p.notes}</p>}

                <ProjectFiles projectId={p.id} uploaderRole="client" canDelete={false} />

                <button
                  onClick={() => openProjectChat(p)}
                  className="mt-3 w-full flex items-center justify-center gap-2 border border-violet/20 text-violet rounded-lg py-2 text-xs font-medium hover:bg-violet/10 transition-colors"
                >
                  <FiMessageCircle size={12} /> Discuss this project
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      )}

      <div className="border border-violet/15 rounded-2xl p-6 bg-white/50 dark:bg-white/5">
        <h3 className="font-display font-semibold mb-1">Share your experience</h3>
        <p className="text-xs opacity-60 mb-4">
          Your testimonial goes to Softtechnix for review before it appears on the site.
        </p>
        {testimonialSent ? (
          <div className="flex items-center gap-2 text-green-600 text-sm">
            <FiCheckCircle /> Thanks! Your testimonial was submitted for review.
          </div>
        ) : (
          <form onSubmit={submitTestimonial} className="space-y-3">
            <input
              value={testimonialForm.role}
              onChange={(e) =>
                setTestimonialForm({ ...testimonialForm, role: e.target.value })
              }
              placeholder="Your role / company (optional)"
              className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
            />
            <textarea
              value={testimonialForm.quote}
              onChange={(e) =>
                setTestimonialForm({ ...testimonialForm, quote: e.target.value })
              }
              placeholder="How was your experience working with us?"
              rows={3}
              className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
            />
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setTestimonialForm({ ...testimonialForm, rating: n })}
                  aria-label={`${n} stars`}
                >
                  <FiStar
                    size={20}
                    className={
                      n <= testimonialForm.rating ? "fill-violet text-violet" : "text-violet/20"
                    }
                  />
                </button>
              ))}
            </div>
            <button
              type="submit"
              disabled={testimonialSaving}
              className="bg-violet text-white px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-violet-dark transition-colors disabled:opacity-60"
            >
              {testimonialSaving ? "Submitting..." : "Submit Testimonial"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
