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
import { FiTrash2 } from "react-icons/fi";

export default function AdminFaqPanel() {
  const [faqs, setFaqs] = useState([]);
  const [form, setForm] = useState({ q: "", a: "", category: "general" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "faqs"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setFaqs(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.q || !form.a) return;
    setSaving(true);
    await addDoc(collection(db, "faqs"), { ...form, createdAt: new Date() });
    setForm({ q: "", a: "", category: "general" });
    setSaving(false);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "faqs", id));
  };

  return (
    <div>
      <form onSubmit={handleAdd} className="space-y-4 mb-12 border border-violet/15 rounded-2xl p-6">
        <h2 className="font-semibold mb-2">Add FAQ</h2>
        <input
          value={form.q}
          onChange={(e) => setForm({ ...form, q: e.target.value })}
          placeholder="Question"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <textarea
          value={form.a}
          onChange={(e) => setForm({ ...form, a: e.target.value })}
          placeholder="Answer"
          rows={3}
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        >
          <option value="general">General (homepage FAQ)</option>
          <option value="seo">SEO page</option>
          <option value="ai">AI Marketing page</option>
        </select>
        <button
          type="submit"
          disabled={saving}
          className="bg-violet text-white px-5 py-2.5 rounded-full font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
        >
          {saving ? "Adding..." : "Add FAQ"}
        </button>
      </form>

      <h2 className="font-semibold mb-4">Admin-added FAQs — {faqs.length}</h2>
      <div className="space-y-3">
        {faqs.map((f) => (
          <div key={f.id} className="flex items-start justify-between gap-4 border border-violet/15 rounded-xl p-4">
            <div>
              <p className="font-semibold text-sm">{f.q}</p>
              <span className="inline-block text-[10px] font-semibold uppercase tracking-wide text-violet bg-violet/10 px-2 py-0.5 rounded-full mt-1">
                {f.category || "general"}
              </span>
            </div>
            <button onClick={() => handleDelete(f.id)} className="text-red-500 hover:text-red-600 shrink-0">
              <FiTrash2 />
            </button>
          </div>
        ))}
        {faqs.length === 0 && <p className="text-sm opacity-60">No admin-added FAQs yet.</p>}
      </div>
    </div>
  );
}
