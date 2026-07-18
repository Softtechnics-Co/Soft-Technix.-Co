"use client";

import { useEffect, useRef, useState } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { FiTrash2, FiGift } from "react-icons/fi";
import {
  playAdminPing,
  requestAdminNotificationPermission,
  showAdminNotification,
} from "@/lib/notify";

export default function AdminQuoteRequestsPanel() {
  const [requests, setRequests] = useState([]);
  const knownIds = useRef(new Set());
  const isFirstLoad = useRef(true);

  useEffect(() => {
    requestAdminNotificationPermission();
  }, []);

  useEffect(() => {
    const q = query(collection(db, "quoteRequests"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setRequests(list);

      if (!isFirstLoad.current) {
        list.forEach((r) => {
          if (r.unreadByAdmin && !knownIds.current.has(r.id)) {
            playAdminPing();
            showAdminNotification(
              `New quote request from ${r.name || "a visitor"}`,
              r.projectType || "New quote request"
            );
          }
        });
      }
      list.forEach((r) => knownIds.current.add(r.id));
      isFirstLoad.current = false;
    });
    return () => unsub();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "quoteRequests", id));
  };

  const markRead = async (id) => {
    await updateDoc(doc(db, "quoteRequests", id), { unreadByAdmin: false });
  };

  const referredCount = requests.filter((r) => r.referredBy).length;
  const unreadCount = requests.filter((r) => r.unreadByAdmin).length;

  return (
    <div>
      <div className="flex items-center gap-2 mb-6 text-sm">
        <FiGift className="text-violet" />
        <span>
          {referredCount} of {requests.length} quote requests came from a referral link
          {unreadCount > 0 && ` · ${unreadCount} unread`}
        </span>
      </div>
      <div className="space-y-3">
        {requests.map((r) => (
          <div
            key={r.id}
            onClick={() => r.unreadByAdmin && markRead(r.id)}
            className={`border rounded-xl p-4 transition-colors ${
              r.unreadByAdmin
                ? "border-violet bg-violet/5 cursor-pointer"
                : "border-violet/15"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-sm flex items-center gap-2">
                  {r.name} — {r.projectType}
                  {r.unreadByAdmin && (
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-wide text-white bg-violet px-2 py-0.5 rounded-full">
                      New
                    </span>
                  )}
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
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(r.id);
                }}
                className="text-red-500 hover:text-red-600 shrink-0"
              >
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
