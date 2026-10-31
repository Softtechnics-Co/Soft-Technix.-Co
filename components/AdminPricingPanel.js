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

const emptyForm = { name: "", price: "", tagline: "", features: "" };

export default function AdminPricingPanel() {
  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "pricingPlans"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setPlans(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;
    setSaving(true);
    await addDoc(collection(db, "pricingPlans"), {
      name: form.name,
      price: Number(form.price),
      tagline: form.tagline,
      features: form.features.split(",").map((f) => f.trim()).filter(Boolean),
      stripeLink: null,
      createdAt: new Date(),
    });
    setForm(emptyForm);
    setSaving(false);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "pricingPlans", id));
  };

  return (
    <div>
      <form onSubmit={handleAdd} className="space-y-4 mb-12 border border-violet/15 rounded-2xl p-6">
        <h2 className="font-semibold mb-2">Add Pricing Package</h2>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Package name"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <input
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          placeholder="Price in PKR (e.g. 50000)"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <input
          value={form.tagline}
          onChange={(e) => setForm({ ...form, tagline: e.target.value })}
          placeholder="Short tagline"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <input
          value={form.features}
          onChange={(e) => setForm({ ...form, features: e.target.value })}
          placeholder="Features, comma separated"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <button
          type="submit"
          disabled={saving}
          className="bg-violet text-white px-5 py-2.5 rounded-full font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
        >
          {saving ? "Adding..." : "Add Package"}
        </button>
      </form>

      <h2 className="font-semibold mb-4">Admin-added Packages — {plans.length}</h2>
      <div className="space-y-3">
        {plans.map((p) => (
          <div key={p.id} className="flex items-start justify-between gap-4 border border-violet/15 rounded-xl p-4">
            <div>
              <p className="font-semibold text-sm">{p.name}</p>
              <p className="text-xs opacity-60">Rs. {Number(p.price).toLocaleString()}</p>
            </div>
            <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:text-red-600 shrink-0">
              <FiTrash2 />
            </button>
          </div>
        ))}
        {plans.length === 0 && <p className="text-sm opacity-60">No admin-added packages yet.</p>}
      </div>
      <p className="text-xs opacity-50 mt-8">
        The 4 default packages on /pricing live in code (lib/pricing.js) — these show
        up alongside them automatically.
      </p>
    </div>
  );
}
