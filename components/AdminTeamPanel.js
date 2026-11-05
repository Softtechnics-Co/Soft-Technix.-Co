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
import { TEAM_GROUPS } from "./Introduce";

export default function AdminTeamPanel() {
  const [team, setTeam] = useState([]);
  const [form, setForm] = useState({ name: "", role: "", group: TEAM_GROUPS[0].key });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "team"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setTeam(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name || !form.role) return;
    setSaving(true);
    await addDoc(collection(db, "team"), { ...form, createdAt: new Date() });
    setForm({ name: "", role: "", group: form.group });
    setSaving(false);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "team", id));
  };

  return (
    <div>
      <form onSubmit={handleAdd} className="space-y-4 mb-12 border border-violet/15 rounded-2xl p-6">
        <h2 className="font-semibold mb-2">Add Team Member</h2>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Name"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <input
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          placeholder="Role"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <select
          value={form.group}
          onChange={(e) => setForm({ ...form, group: e.target.value })}
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        >
          {TEAM_GROUPS.map((g) => (
            <option key={g.key} value={g.key}>{g.label}</option>
          ))}
        </select>
        <button
          type="submit"
          disabled={saving}
          className="bg-violet text-white px-5 py-2.5 rounded-full font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
        >
          {saving ? "Adding..." : "Add Member"}
        </button>
      </form>

      <h2 className="font-semibold mb-4">Admin-added Members — {team.length}</h2>
      <div className="space-y-3">
        {team.map((m) => (
          <div key={m.id} className="flex items-start justify-between gap-4 border border-violet/15 rounded-xl p-4">
            <div>
              <p className="font-semibold text-sm">{m.name}</p>
              <p className="text-xs opacity-60">{m.role} · {TEAM_GROUPS.find((g) => g.key === m.group)?.label || "Team"}</p>
            </div>
            <button onClick={() => handleDelete(m.id)} className="text-red-500 hover:text-red-600 shrink-0">
              <FiTrash2 />
            </button>
          </div>
        ))}
        {team.length === 0 && <p className="text-sm opacity-60">No admin-added members yet.</p>}
      </div>
    </div>
  );
}
