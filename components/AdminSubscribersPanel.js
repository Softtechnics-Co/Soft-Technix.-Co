"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { FiDownload } from "react-icons/fi";

export default function AdminSubscribersPanel() {
  const [subscribers, setSubscribers] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "newsletterSubscribers"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setSubscribers(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const exportCsv = () => {
    const rows = [["Email", "Subscribed At"]];
    subscribers.forEach((s) => {
      const date = s.createdAt?.toDate ? s.createdAt.toDate() : new Date(s.createdAt);
      rows.push([s.email, date.toISOString()]);
    });
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "softtechnix-subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold">Newsletter Subscribers — {subscribers.length}</h2>
        <button
          onClick={exportCsv}
          disabled={subscribers.length === 0}
          className="flex items-center gap-2 text-sm bg-violet text-white px-4 py-2 rounded-full hover:bg-violet-dark transition-colors disabled:opacity-50"
        >
          <FiDownload /> Export CSV
        </button>
      </div>
      <div className="border border-violet/15 rounded-2xl divide-y divide-violet/10 max-h-96 overflow-y-auto">
        {subscribers.map((s) => (
          <div key={s.id} className="px-4 py-3 text-sm flex justify-between">
            <span>{s.email}</span>
          </div>
        ))}
        {subscribers.length === 0 && (
          <p className="text-sm opacity-60 p-4">No subscribers yet.</p>
        )}
      </div>
      <p className="text-xs opacity-50 mt-4">
        To actually send a newsletter, import this CSV into an email tool like
        Mailchimp, Brevo, or Resend — sending bulk email needs a dedicated service,
        not just this website.
      </p>
    </div>
  );
}
