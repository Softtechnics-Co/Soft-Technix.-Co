"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, deleteDoc, doc, onSnapshot, orderBy, query } from "firebase/firestore";
import { FiTrash2, FiGift } from "react-icons/fi";

export default function AdminQuoteRequestsPanel() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "quoteRequests"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setRequests(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "quoteRequests", id));
  };

  const referredCount = requests.filter((r) => r.referredBy).length;

  return (
    <div>
      <div className="flex items-center gap-2 mb-6 text-sm">
        <FiGift className="text-violet" />
        <span>
          {referredCount} of {requests.length} quote requests came from a referral link
        </span>
      </div>
      <div className="space-y-3">
        {requests.map((r) => (
          <div key={r.id} className="border border-violet/15 rounded-xl p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-sm">
                  {r.name} — {r.projectType}
                </p>
                <p className="text-xs opacity-60">{r.email} {r.phone && `· ${r.phone}`}</p>
                <p className="text-xs opacity-60 mt-1">
                  Budget: {r.budget || "—"} | Timeline: {r.timeline || "—"}
                </p>
                {r.referredBy && (
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-wide text-violet bg-violet/10 px-2 py-0.5 rounded-full mt-2">
                    Referral code: {r.referredBy}
                  </span>
                )}
                <p className="text-sm opacity-80 mt-2">{r.details}</p>
              </div>
              <button onClick={() => handleDelete(r.id)} className="text-red-500 hover:text-red-600 shrink-0">
                <FiTrash2 />
              </button>
            </div>
          </div>
        ))}
        {requests.length === 0 && <p className="text-sm opacity-60">No quote requests yet.</p>}
      </div>
    </div>
  );
}
