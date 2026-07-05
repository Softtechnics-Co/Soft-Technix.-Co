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

function slugify(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const emptyForm = { title: "", summary: "", problem: "", solution: "", result: "" };

export default function AdminCaseStudyPanel() {
  const [studies, setStudies] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "caseStudies"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setStudies(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.title || !form.problem) return;
    setSaving(true);
    await addDoc(collection(db, "caseStudies"), {
      ...form,
      slug: slugify(form.title),
      createdAt: new Date(),
    });
    setForm(emptyForm);
    setSaving(false);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "caseStudies", id));
  };

  return (
    <div>
      <form onSubmit={handleAdd} className="space-y-4 mb-12 border border-violet/15 rounded-2xl p-6">
        <h2 className="font-semibold mb-2">Add Case Study</h2>
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Title"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <input
          value={form.summary}
          onChange={(e) => setForm({ ...form, summary: e.target.value })}
          placeholder="One-line summary"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <textarea
          value={form.problem}
          onChange={(e) => setForm({ ...form, problem: e.target.value })}
          placeholder="The Problem"
          rows={2}
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <textarea
          value={form.solution}
          onChange={(e) => setForm({ ...form, solution: e.target.value })}
          placeholder="The Solution"
          rows={2}
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <textarea
          value={form.result}
          onChange={(e) => setForm({ ...form, result: e.target.value })}
          placeholder="The Result"
          rows={2}
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <button
          type="submit"
          disabled={saving}
          className="bg-violet text-white px-5 py-2.5 rounded-full font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
        >
          {saving ? "Adding..." : "Add Case Study"}
        </button>
      </form>

      <h2 className="font-semibold mb-4">Admin-added Case Studies — {studies.length}</h2>
      <div className="space-y-3">
        {studies.map((s) => (
          <div key={s.id} className="flex items-start justify-between gap-4 border border-violet/15 rounded-xl p-4">
            <p className="font-semibold text-sm">{s.title}</p>
            <button onClick={() => handleDelete(s.id)} className="text-red-500 hover:text-red-600 shrink-0">
              <FiTrash2 />
            </button>
          </div>
        ))}
        {studies.length === 0 && <p className="text-sm opacity-60">No admin-added case studies yet.</p>}
      </div>
    </div>
  );
}
