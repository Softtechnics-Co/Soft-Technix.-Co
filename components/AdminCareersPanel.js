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

const emptyForm = { title: "", type: "Full-time / Remote", desc: "" };

export default function AdminCareersPanel() {
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "careers"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setRoles(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.title) return;
    setSaving(true);
    await addDoc(collection(db, "careers"), { ...form, createdAt: new Date() });
    setForm(emptyForm);
    setSaving(false);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "careers", id));
  };

  return (
    <div>
      <form onSubmit={handleAdd} className="space-y-4 mb-12 border border-violet/15 rounded-2xl p-6">
        <h2 className="font-semibold mb-2">Add Job Role</h2>
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Role title (e.g. Backend Developer)"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        >
          <option>Full-time / Remote</option>
          <option>Part-time / Remote</option>
          <option>Full-time / On-site</option>
          <option>Contract</option>
          <option>Internship</option>
        </select>
        <textarea
          value={form.desc}
          onChange={(e) => setForm({ ...form, desc: e.target.value })}
          placeholder="Short description"
          rows={2}
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <button
          type="submit"
          disabled={saving}
          className="bg-violet text-white px-5 py-2.5 rounded-full font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
        >
          {saving ? "Adding..." : "Add Role"}
        </button>
      </form>

      <h2 className="font-semibold mb-4">Admin-added Roles — {roles.length}</h2>
      <div className="space-y-3">
        {roles.map((r) => (
          <div key={r.id} className="flex items-start justify-between gap-4 border border-violet/15 rounded-xl p-4">
            <div>
              <p className="font-semibold text-sm">{r.title}</p>
              <p className="text-xs opacity-60">{r.type}</p>
            </div>
            <button onClick={() => handleDelete(r.id)} className="text-red-500 hover:text-red-600 shrink-0">
              <FiTrash2 />
            </button>
          </div>
        ))}
        {roles.length === 0 && <p className="text-sm opacity-60">No admin-added roles yet.</p>}
      </div>
      <p className="text-xs opacity-50 mt-8">
        The 3 default roles on /careers live in code — these Firestore roles show
        up alongside them automatically.
      </p>
    </div>
  );
}
