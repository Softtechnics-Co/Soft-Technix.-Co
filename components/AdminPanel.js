"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { FiTrash2, FiLock } from "react-icons/fi";
import AdminChatPanel from "./AdminChatPanel";
import AdminBlogPanel from "./AdminBlogPanel";
import AdminQuotePanel from "./AdminQuotePanel";
import AdminSubscribersPanel from "./AdminSubscribersPanel";

// Simple client-side gate — fine for a low-stakes internal tool, but note this
// is NOT real authentication. For anything sensitive, wire up Firebase Auth instead.
const ADMIN_PASSWORD = "softtechnix2026";

export default function AdminPanel() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [testimonials, setTestimonials] = useState([]);
  const [form, setForm] = useState({ name: "", role: "", quote: "", rating: 5 });
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState("chat");

  useEffect(() => {
    if (!authed) return;
    const q = query(collection(db, "testimonials"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setTestimonials(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [authed]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      setError("");
    } else {
      setError("Wrong password");
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name || !form.quote) return;
    setSaving(true);
    await addDoc(collection(db, "testimonials"), { ...form, createdAt: new Date() });
    setForm({ name: "", role: "", quote: "", rating: 5 });
    setSaving(false);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "testimonials", id));
  };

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
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            className="w-full px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          />
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button
            type="submit"
            className="w-full bg-violet text-white py-3 rounded-lg font-semibold hover:bg-violet-dark transition-colors"
          >
            Enter
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-display text-3xl font-bold mb-6">Admin Dashboard</h1>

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
      </div>

      {tab === "chat" && <AdminChatPanel />}
      {tab === "blog" && <AdminBlogPanel />}
      {tab === "quote" && <AdminQuotePanel />}
      {tab === "subscribers" && <AdminSubscribersPanel />}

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
              <p className="text-sm opacity-85">&ldquo;{t.quote}&rdquo;</p>
              <p className="text-xs font-semibold mt-2">
                {t.name} {t.role && `— ${t.role}`}
              </p>
            </div>
            <button
              onClick={() => handleDelete(t.id)}
              aria-label="Delete"
              className="text-red-500 hover:text-red-600 shrink-0"
            >
              <FiTrash2 />
            </button>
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
