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
import { categories } from "@/lib/data";

const emptyForm = { name: "", category: "web", about: "", image: "", demo: "" };

export default function AdminPortfolioPanel() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setProjects(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name || !form.image) return;
    setSaving(true);
    await addDoc(collection(db, "projects"), { ...form, createdAt: new Date() });
    setForm(emptyForm);
    setSaving(false);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "projects", id));
  };

  return (
    <div>
      <form onSubmit={handleAdd} className="space-y-4 mb-12 border border-violet/15 rounded-2xl p-6">
        <h2 className="font-semibold mb-2">Add New Project</h2>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Project name"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        >
          {categories
            .filter((c) => c.id !== "all")
            .map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
        </select>
        <input
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          placeholder="Image URL (e.g. https://... or /project/img1.png)"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <textarea
          value={form.about}
          onChange={(e) => setForm({ ...form, about: e.target.value })}
          placeholder="Short description"
          rows={2}
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <input
          value={form.demo}
          onChange={(e) => setForm({ ...form, demo: e.target.value })}
          placeholder="Live demo URL (optional)"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <button
          type="submit"
          disabled={saving}
          className="bg-violet text-white px-5 py-2.5 rounded-full font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
        >
          {saving ? "Adding..." : "Add Project"}
        </button>
      </form>

      <h2 className="font-semibold mb-4">Admin-added Projects — {projects.length}</h2>
      <div className="space-y-3">
        {projects.map((p) => (
          <div
            key={p.id}
            className="flex items-start justify-between gap-4 border border-violet/15 rounded-xl p-4"
          >
            <div>
              <p className="font-semibold text-sm">{p.name}</p>
              <p className="text-xs opacity-60 mt-1">{p.category}</p>
            </div>
            <button
              onClick={() => handleDelete(p.id)}
              aria-label="Delete"
              className="text-red-500 hover:text-red-600 shrink-0"
            >
              <FiTrash2 />
            </button>
          </div>
        ))}
        {projects.length === 0 && (
          <p className="text-sm opacity-60">No admin-added projects yet.</p>
        )}
      </div>
      <p className="text-xs opacity-50 mt-8">
        The sample projects already on /portfolio live in code (lib/data.js) — these
        Firestore projects show up alongside them automatically.
      </p>
    </div>
  );
}
