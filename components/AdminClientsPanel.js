"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { FiTrash2, FiEdit2, FiX } from "react-icons/fi";
import ProjectFiles from "./ProjectFiles";
import { sendClientNotification } from "@/lib/notify";

const emptyForm = {
  clientEmail: "",
  projectName: "",
  status: "In Progress",
  progress: 50,
  budget: "",
  paidAmount: "",
  notes: "",
};

const STATUSES = ["Not Started", "In Progress", "In Review", "Completed"];

export default function AdminClientsPanel() {
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const q = query(collection(db, "clientProjects"), orderBy("updatedAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setEntries(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const handleEditClick = (entry) => {
    setEditingId(entry.id);
    setForm({
      clientEmail: entry.clientEmail || "",
      projectName: entry.projectName || "",
      status: entry.status || "In Progress",
      progress: entry.progress ?? 50,
      budget: entry.budget || "",
      paidAmount: entry.paidAmount || "",
      notes: entry.notes || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.clientEmail || !form.projectName) return;
    setSaving(true);

    const payload = {
      ...form,
      progress: Number(form.progress),
      budget: Number(form.budget) || 0,
      paidAmount: Number(form.paidAmount) || 0,
      updatedAt: new Date(),
    };

    if (editingId) {
      const previous = entries.find((en) => en.id === editingId);
      await updateDoc(doc(db, "clientProjects", editingId), payload);

      // Notify the client only when something meaningful actually changed.
      const statusChanged = previous?.status !== payload.status;
      const progressChanged = previous?.progress !== payload.progress;
      if (statusChanged || progressChanged) {
        sendClientNotification(
          payload.clientEmail,
          payload.clientEmail.split("@")[0],
          `Update on "${payload.projectName}"`,
          `Your project status is now "${payload.status}" (${payload.progress}% complete). Log in at softtechnix.com/portal to see details.`
        );
      }
      setEditingId(null);
    } else {
      await addDoc(collection(db, "clientProjects"), payload);
    }

    setForm(emptyForm);
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (editingId === id) handleCancelEdit();
    await deleteDoc(doc(db, "clientProjects", id));
  };

  return (
    <div>
      <form onSubmit={handleSave} className="space-y-4 mb-12 border border-violet/15 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">
            {editingId ? "Update Client Project" : "Add Client Project"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="flex items-center gap-1 text-xs text-red-500 hover:text-red-600"
            >
              <FiX size={12} /> Cancel edit
            </button>
          )}
        </div>
        <input
          type="email"
          value={form.clientEmail}
          onChange={(e) => setForm({ ...form, clientEmail: e.target.value })}
          placeholder="Client email (must match their portal login)"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <input
          value={form.projectName}
          onChange={(e) => setForm({ ...form, projectName: e.target.value })}
          placeholder="Project name"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <div className="grid grid-cols-2 gap-4">
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            type="number"
            min="0"
            max="100"
            value={form.progress}
            onChange={(e) => setForm({ ...form, progress: e.target.value })}
            placeholder="Progress %"
            className="px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            min="0"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            placeholder="Total budget (PKR)"
            className="px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          />
          <input
            type="number"
            min="0"
            value={form.paidAmount}
            onChange={(e) => setForm({ ...form, paidAmount: e.target.value })}
            placeholder="Amount received so far (PKR)"
            className="px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          />
        </div>
        <textarea
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Notes for the client (optional)"
          rows={2}
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <button
          type="submit"
          disabled={saving}
          className="bg-violet text-white px-5 py-2.5 rounded-full font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
        >
          {saving ? "Saving..." : editingId ? "Update Entry" : "Save Entry"}
        </button>
        {editingId && (
          <p className="text-xs opacity-50">
            Client gets an email if status or progress changes (once EmailJS is configured).
          </p>
        )}
      </form>

      <h2 className="font-semibold mb-4">Client Projects — {entries.length}</h2>
      <div className="space-y-3">
        {entries.map((e) => (
          <div
            key={e.id}
            className={`border rounded-xl p-4 ${
              editingId === e.id ? "border-violet" : "border-violet/15"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-sm">{e.projectName}</p>
                <p className="text-xs opacity-60">{e.clientEmail}</p>
                <p className="text-xs text-violet mt-1">{e.status} — {e.progress}%</p>
                {e.budget > 0 && (
                  <p className="text-xs opacity-60 mt-0.5">
                    Rs. {Number(e.paidAmount || 0).toLocaleString()} / {Number(e.budget).toLocaleString()} received
                  </p>
                )}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button onClick={() => handleEditClick(e)} aria-label="Edit" className="text-violet hover:opacity-70">
                  <FiEdit2 size={15} />
                </button>
                <button onClick={() => handleDelete(e.id)} aria-label="Delete" className="text-red-500 hover:text-red-600">
                  <FiTrash2 size={15} />
                </button>
              </div>
            </div>
            <ProjectFiles projectId={e.id} uploaderRole="admin" canDelete={true} clientEmail={e.clientEmail} />
          </div>
        ))}
        {entries.length === 0 && <p className="text-sm opacity-60">No client projects added yet.</p>}
      </div>
      <p className="text-xs opacity-50 mt-8">
        Clients log in at /portal with their own email/password (they create this
        themselves) and see any project here that matches their email.
      </p>
    </div>
  );
}
