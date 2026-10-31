"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, onSnapshot, setDoc } from "firebase/firestore";

const emptyForm = { projects: "", clients: "", years: "", technologies: "" };

export default function AdminStatsPanel() {
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "settings", "siteStats"), (snap) => {
      if (snap.exists()) {
        const d = snap.data();
        setForm({
          projects: d.projects ?? "",
          clients: d.clients ?? "",
          years: d.years ?? "",
          technologies: d.technologies ?? "",
        });
      }
    });
    return () => unsub();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    await setDoc(doc(db, "settings", "siteStats"), {
      projects: Number(form.projects) || 0,
      clients: Number(form.clients) || 0,
      years: Number(form.years) || 0,
      technologies: Number(form.technologies) || 0,
      updatedAt: new Date(),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-md">
      <div className="mb-6 text-sm border border-violet/15 rounded-xl p-4 opacity-80">
        These numbers show on the homepage exactly as entered — only put real
        figures here. Leave a field at 0 (or blank) to hide that stat entirely
        instead of showing a fake number.
      </div>
      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="text-xs opacity-60 block mb-1">Projects Delivered</label>
          <input
            type="number"
            min="0"
            value={form.projects}
            onChange={(e) => setForm({ ...form, projects: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          />
        </div>
        <div>
          <label className="text-xs opacity-60 block mb-1">Happy Clients</label>
          <input
            type="number"
            min="0"
            value={form.clients}
            onChange={(e) => setForm({ ...form, clients: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          />
        </div>
        <div>
          <label className="text-xs opacity-60 block mb-1">Years Building</label>
          <input
            type="number"
            min="0"
            value={form.years}
            onChange={(e) => setForm({ ...form, years: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          />
        </div>
        <div>
          <label className="text-xs opacity-60 block mb-1">Technologies Used</label>
          <input
            type="number"
            min="0"
            value={form.technologies}
            onChange={(e) => setForm({ ...form, technologies: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="bg-violet text-white px-5 py-2.5 rounded-full font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Stats"}
        </button>
        {saved && <p className="text-green-600 text-sm">Saved — check the homepage.</p>}
      </form>
    </div>
  );
}
