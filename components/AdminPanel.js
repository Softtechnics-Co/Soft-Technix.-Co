"use client";

import { useEffect, useState } from "react";
import { db, auth } from "@/lib/firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { FiTrash2, FiLock, FiLogOut } from "react-icons/fi";
import AdminChatPanel from "./AdminChatPanel";
import AdminBlogPanel from "./AdminBlogPanel";
import AdminQuotePanel from "./AdminQuotePanel";
import AdminSubscribersPanel from "./AdminSubscribersPanel";
import AdminPortfolioPanel from "./AdminPortfolioPanel";
import AdminFaqPanel from "./AdminFaqPanel";
import AdminTeamPanel from "./AdminTeamPanel";
import AdminCaseStudyPanel from "./AdminCaseStudyPanel";
import AdminPricingPanel from "./AdminPricingPanel";
import AdminClientsPanel from "./AdminClientsPanel";
import AdminStatsPanel from "./AdminStatsPanel";
import AdminCareersPanel from "./AdminCareersPanel";
import AdminLegalPanel from "./AdminLegalPanel";
import AdminQuoteRequestsPanel from "./AdminQuoteRequestsPanel";
import AdminContactsPanel from "./AdminContactsPanel";

// Real Firebase Authentication (email/password). Create the admin account once
// in Firebase Console → Authentication → Sign-in method → Email/Password → Add user.

export default function AdminPanel() {
  const [authed, setAuthed] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setAuthed(!!user);
      setAuthChecked(true);
    });
    return () => unsub();
  }, []);

  const [testimonials, setTestimonials] = useState([]);
  const [form, setForm] = useState({ name: "", role: "", quote: "", rating: 5 });
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState("chat");
  const [unreadQuoteCount, setUnreadQuoteCount] = useState(0);
  const [unreadContactCount, setUnreadContactCount] = useState(0);

  useEffect(() => {
    if (!authed) return;
    const q = query(collection(db, "quoteRequests"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setUnreadQuoteCount(snap.docs.filter((d) => d.data().unreadByAdmin).length);
    });
    return () => unsub();
  }, [authed]);

  useEffect(() => {
    if (!authed) return;
    const q = query(collection(db, "contacts"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setUnreadContactCount(snap.docs.filter((d) => d.data().unreadByAdmin).length);
    });
    return () => unsub();
  }, [authed]);

  useEffect(() => {
    if (!authed) return;
    const q = query(collection(db, "testimonials"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setTestimonials(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [authed]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoggingIn(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      console.error(err);
      if (err.code === "auth/user-not-found" || err.code === "auth/invalid-credential") {
        setError("No admin account exists with that email yet — create one in Firebase Console → Authentication → Users → Add user.");
      } else if (err.code === "auth/wrong-password") {
        setError("Wrong password.");
      } else if (err.code === "auth/operation-not-allowed") {
        setError("Email/Password sign-in isn't enabled yet in Firebase Console (Authentication → Sign-in method).");
      } else {
        setError(`Login failed: ${err.code || err.message}`);
      }
    }
    setLoggingIn(false);
  };

  const handleLogout = () => signOut(auth);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name || !form.quote) return;
    setSaving(true);
    await addDoc(collection(db, "testimonials"), { ...form, approved: true, createdAt: new Date() });
    setForm({ name: "", role: "", quote: "", rating: 5 });
    setSaving(false);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "testimonials", id));
  };

  const handleApprove = async (id) => {
    await updateDoc(doc(db, "testimonials", id), { approved: true });
  };

  if (!authChecked) {
    return <div className="min-h-[60vh]" />;
  }

  if (!authed) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm border border-violet/20 rounded-2xl p-8 space-y-4 bg-white/60 dark:bg-white/5"
        >
          <div className="flex items-center gap-2 justify-center text-violet mb-2">
            <FiLock /> <span className="font-semibold">Admin Access</span>
          </div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Admin email"
            className="w-full px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            className="w-full px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          />
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button
            type="submit"
            disabled={loggingIn}
            className="w-full bg-violet text-white py-3 rounded-lg font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
          >
            {loggingIn ? "Signing in..." : "Sign In"}
          </button>
          <p className="text-xs opacity-50 text-center">
            Set up the admin account in Firebase Console → Authentication.
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600"
        >
          <FiLogOut size={14} /> Sign out
        </button>
      </div>

      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setTab("chat")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "chat" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Live Chat
        </button>
        <button
          onClick={() => setTab("testimonials")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "testimonials" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Testimonials
        </button>
        <button
          onClick={() => setTab("blog")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "blog" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Blog
        </button>
        <button
          onClick={() => setTab("quote")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "quote" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Invoicing
        </button>
        <button
          onClick={() => setTab("subscribers")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "subscribers" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Subscribers
        </button>
        <button
          onClick={() => setTab("portfolio")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "portfolio" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Portfolio
        </button>
        <button
          onClick={() => setTab("faq")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "faq" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          FAQ
        </button>
        <button
          onClick={() => setTab("team")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "team" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Team
        </button>
        <button
          onClick={() => setTab("casestudies")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "casestudies" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Case Studies
        </button>
        <button
          onClick={() => setTab("pricing")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "pricing" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Pricing
        </button>
        <button
          onClick={() => setTab("clients")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "clients" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Clients
        </button>
        <button
          onClick={() => setTab("stats")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "stats" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Site Stats
        </button>
        <button
          onClick={() => setTab("careers")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "careers" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Careers
        </button>
        <button
          onClick={() => setTab("legal")}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "legal" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Legal
        </button>
        <button
          onClick={() => setTab("quoterequests")}
          className={`relative px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "quoterequests" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Quote Requests
          {unreadQuoteCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
              {unreadQuoteCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setTab("contacts")}
          className={`relative px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            tab === "contacts" ? "bg-violet text-white border-violet" : "border-violet/30 hover:bg-violet/10"
          }`}
        >
          Contacts
          {unreadContactCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
              {unreadContactCount}
            </span>
          )}
        </button>
      </div>

      {tab === "chat" && <AdminChatPanel />}
      {tab === "blog" && <AdminBlogPanel />}
      {tab === "quote" && <AdminQuotePanel />}
      {tab === "subscribers" && <AdminSubscribersPanel />}
      {tab === "portfolio" && <AdminPortfolioPanel />}
      {tab === "faq" && <AdminFaqPanel />}
      {tab === "team" && <AdminTeamPanel />}
      {tab === "casestudies" && <AdminCaseStudyPanel />}
      {tab === "pricing" && <AdminPricingPanel />}
      {tab === "clients" && <AdminClientsPanel />}
      {tab === "stats" && <AdminStatsPanel />}
      {tab === "careers" && <AdminCareersPanel />}
      {tab === "legal" && <AdminLegalPanel />}
      {tab === "quoterequests" && <AdminQuoteRequestsPanel />}
      {tab === "contacts" && <AdminContactsPanel />}

      {tab === "testimonials" && (
        <>
      <form onSubmit={handleAdd} className="space-y-4 mb-12 border border-violet/15 rounded-2xl p-6">
        <h2 className="font-semibold mb-2">Add New Testimonial</h2>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Client name"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <input
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          placeholder="Role / Company"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <textarea
          value={form.quote}
          onChange={(e) => setForm({ ...form, quote: e.target.value })}
          placeholder="Testimonial quote"
          rows={3}
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <label className="flex items-center gap-3 text-sm">
          Rating:
          <select
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
            className="px-3 py-2 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n} star{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          disabled={saving}
          className="bg-violet text-white px-5 py-2.5 rounded-full font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
        >
          {saving ? "Saving..." : "Add Testimonial"}
        </button>
      </form>

      <h2 className="font-semibold mb-4">
        Live Testimonials (Firestore) — {testimonials.length}
      </h2>
      <div className="space-y-3">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="flex items-start justify-between gap-4 border border-violet/15 rounded-xl p-4"
          >
            <div>
              {t.approved === false && (
                <span className="inline-block text-[10px] font-semibold uppercase tracking-wide text-amber-600 bg-amber-100 dark:bg-amber-900/30 px-2 py-0.5 rounded-full mb-2">
                  Pending review — submitted by client
                </span>
              )}
              <p className="text-sm opacity-85">&ldquo;{t.quote}&rdquo;</p>
              <p className="text-xs font-semibold mt-2">
                {t.name} {t.role && `— ${t.role}`}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {t.approved === false && (
                <button
                  onClick={() => handleApprove(t.id)}
                  className="text-green-600 hover:text-green-700 text-xs font-semibold"
                >
                  Approve
                </button>
              )}
              <button
                onClick={() => handleDelete(t.id)}
                aria-label="Delete"
                className="text-red-500 hover:text-red-600"
              >
                <FiTrash2 />
              </button>
            </div>
          </div>
        ))}
        {testimonials.length === 0 && (
          <p className="text-sm opacity-60">No admin-added testimonials yet.</p>
        )}
      </div>
      <p className="text-xs opacity-50 mt-8">
        Note: the testimonials shown on the homepage are static (in lib/data.js) plus
        whatever you add here. Blog posts stay static/code-edited for now — hook up a
        real CMS if you want no-code blog editing too.
      </p>
        </>
      )}
    </div>
  );
}
