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
  writeBatch,
} from "firebase/firestore";
import { FiTrash2, FiGift, FiChevronDown, FiGlobe, FiPhone, FiAlertTriangle } from "react-icons/fi";
import {
  playAdminPing,
  requestAdminNotificationPermission,
  showAdminNotification,
  sendClientNotification,
} from "@/lib/notify";
import { isSuspiciousEmail } from "@/lib/spamGuard";

const STATUS_OPTIONS = ["Pending", "In Progress", "Completed"];

export default function AdminQuoteRequestsPanel() {
  const [requests, setRequests] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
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

  // Clicking a row opens/closes its full detail (name, email, phone, budget,
  // timeline, country, details) and marks it read the first time it's opened.
  const toggleExpand = (r) => {
    setExpandedId((prev) => (prev === r.id ? null : r.id));
    if (r.unreadByAdmin) markRead(r.id);
  };

  const markAllRead = async () => {
    const unread = requests.filter((r) => r.unreadByAdmin);
    if (unread.length === 0) return;
    const batch = writeBatch(db);
    unread.forEach((r) => batch.update(doc(db, "quoteRequests", r.id), { unreadByAdmin: false }));
    await batch.commit();
  };

  const handleStatusChange = async (r, newStatus) => {
    await updateDoc(doc(db, "quoteRequests", r.id), { status: newStatus });

    if (newStatus === "Completed" && r.status !== "Completed") {
      await sendClientNotification(
        r.email,
        r.name,
        "Your project is complete — we'd love your feedback!",
        `Hi ${r.name || "there"}, your ${r.projectType || "project"} is now marked complete. If you have a minute, we'd really appreciate a short review: https://www.softtechnix.com/leave-a-review`
      );
    }
  };

  const referredCount = requests.filter((r) => r.referredBy).length;
  const unreadCount = requests.filter((r) => r.unreadByAdmin).length;

  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-6 text-sm flex-wrap">
        <span className="flex items-center gap-2">
          <FiGift className="text-violet" />
          {referredCount} of {requests.length} quote requests came from a referral link
          {unreadCount > 0 && ` · ${unreadCount} unread`}
        </span>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="text-xs font-semibold text-violet hover:underline shrink-0"
          >
            Mark all read
          </button>
        )}
      </div>
      <div className="space-y-3">
        {requests.map((r) => {
          const isOpen = expandedId === r.id;
          return (
            <div
              key={r.id}
              onClick={() => toggleExpand(r)}
              className={`border rounded-xl p-4 transition-colors cursor-pointer ${
                r.unreadByAdmin ? "border-violet bg-violet/5" : "border-violet/15"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-semibold text-sm flex items-center gap-2">
                    {r.name} — {r.projectType}
                    {r.unreadByAdmin && (
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-wide text-white bg-violet px-2 py-0.5 rounded-full">
                        New
                      </span>
                    )}
                    {isSuspiciousEmail(r.email) && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-red-500 bg-red-500/10 px-2 py-0.5 rounded-full">
                        <FiAlertTriangle size={10} /> Likely spam
                      </span>
                    )}
                  </p>
                  <p className="text-xs opacity-60">
                    {r.email} {r.phone && `· ${r.phone}`} {r.country && `· ${r.country}`}
                  </p>
                  <p className="text-xs opacity-60 mt-1">
                    Budget: {r.budget || "—"} | Timeline: {r.timeline || "—"}
                  </p>
                  {r.referredBy && (
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-wide text-violet bg-violet/10 px-2 py-0.5 rounded-full mt-2">
                      Referral code: {r.referredBy}
                    </span>
                  )}
                  {!isOpen && (
                    <p className="text-sm opacity-80 mt-2 truncate">{r.details}</p>
                  )}
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <FiChevronDown
                    className={`text-violet/60 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(r.id);
                    }}
                    className="text-red-500 hover:text-red-600"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>

              {isOpen && (
                <div
                  className="mt-3 pt-3 border-t border-violet/10 space-y-2 text-sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  <p><span className="font-semibold">Name:</span> {r.name || "—"}</p>
                  <p><span className="font-semibold">Email:</span> {r.email || "—"}</p>
                  <p className="flex items-center gap-1">
                    <FiPhone className="text-violet/60" />
                    <span className="font-semibold">Phone:</span> {r.phone || "—"}
                  </p>
                  <p className="flex items-center gap-1">
                    <FiGlobe className="text-violet/60" />
                    <span className="font-semibold">Country:</span> {r.country || "Unknown"}
                  </p>
                  <p><span className="font-semibold">Budget:</span> {r.budget || "—"}</p>
                  <p><span className="font-semibold">Timeline:</span> {r.timeline || "—"}</p>
                  <p><span className="font-semibold">Project Type:</span> {r.projectType || "—"}</p>
                  <p className="opacity-80"><span className="font-semibold">Details:</span> {r.details || "—"}</p>

                  <div className="pt-1">
                    <select
                      value={r.status || "Pending"}
                      onChange={(e) => handleStatusChange(r, e.target.value)}
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full border outline-none cursor-pointer ${
                        r.status === "Completed"
                          ? "bg-green-500/10 text-green-600 border-green-500/30"
                          : r.status === "In Progress"
                          ? "bg-amber-500/10 text-amber-600 border-amber-500/30"
                          : "bg-violet/10 text-violet border-violet/30"
                      }`}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {requests.length === 0 && <p className="text-sm opacity-60">No quote requests yet.</p>}
      </div>
    </div>
  );
}
