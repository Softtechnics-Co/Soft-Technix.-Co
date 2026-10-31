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
import { FiTrash2, FiMail, FiChevronDown, FiGlobe, FiPhone, FiAlertTriangle } from "react-icons/fi";
import {
  playAdminPing,
  requestAdminNotificationPermission,
  showAdminNotification,
} from "@/lib/notify";
import { isSuspiciousEmail } from "@/lib/spamGuard";

export default function AdminContactsPanel() {
  const [contacts, setContacts] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const knownIds = useRef(new Set());
  const isFirstLoad = useRef(true);

  useEffect(() => {
    requestAdminNotificationPermission();
  }, []);

  useEffect(() => {
    const q = query(collection(db, "contacts"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setContacts(list);

      if (!isFirstLoad.current) {
        list.forEach((c) => {
          if (c.unreadByAdmin && !knownIds.current.has(c.id)) {
            playAdminPing();
            showAdminNotification(
              `New contact message from ${c.name || "a visitor"}`,
              c.subject || c.message || "New contact form submission"
            );
          }
        });
      }
      list.forEach((c) => knownIds.current.add(c.id));
      isFirstLoad.current = false;
    });
    return () => unsub();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "contacts", id));
  };

  const markRead = async (id) => {
    await updateDoc(doc(db, "contacts", id), { unreadByAdmin: false });
  };

  // Clicking a row opens/closes its full detail (name, email, phone, country,
  // message) and marks it read the first time it's opened.
  const toggleExpand = (c) => {
    setExpandedId((prev) => (prev === c.id ? null : c.id));
    if (c.unreadByAdmin) markRead(c.id);
  };

  const markAllRead = async () => {
    const unread = contacts.filter((c) => c.unreadByAdmin);
    if (unread.length === 0) return;
    const batch = writeBatch(db);
    unread.forEach((c) => batch.update(doc(db, "contacts", c.id), { unreadByAdmin: false }));
    await batch.commit();
  };

  const unreadCount = contacts.filter((c) => c.unreadByAdmin).length;

  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-6 text-sm flex-wrap">
        <span className="flex items-center gap-2">
          <FiMail className="text-violet" />
          {contacts.length} contact message{contacts.length === 1 ? "" : "s"}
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
        {contacts.map((c) => {
          const isOpen = expandedId === c.id;
          return (
            <div
              key={c.id}
              onClick={() => toggleExpand(c)}
              className={`border rounded-xl p-4 transition-colors cursor-pointer ${
                c.unreadByAdmin ? "border-violet bg-violet/5" : "border-violet/15"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-semibold text-sm flex items-center gap-2">
                    {c.name} {c.subject && `— ${c.subject}`}
                    {c.unreadByAdmin && (
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-wide text-white bg-violet px-2 py-0.5 rounded-full">
                        New
                      </span>
                    )}
                    {isSuspiciousEmail(c.email) && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-red-500 bg-red-500/10 px-2 py-0.5 rounded-full">
                        <FiAlertTriangle size={10} /> Likely spam
                      </span>
                    )}
                  </p>
                  <p className="text-xs opacity-60">
                    {c.email} {c.phone && `· ${c.phone}`} {c.country && `· ${c.country}`}
                  </p>
                  {!isOpen && (
                    <p className="text-sm opacity-80 mt-2 truncate">{c.message}</p>
                  )}
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <FiChevronDown
                    className={`text-violet/60 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(c.id);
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
                  <p><span className="font-semibold">Name:</span> {c.name || "—"}</p>
                  <p><span className="font-semibold">Email:</span> {c.email || "—"}</p>
                  <p className="flex items-center gap-1">
                    <FiPhone className="text-violet/60" />
                    <span className="font-semibold">Phone:</span> {c.phone || "—"}
                  </p>
                  <p className="flex items-center gap-1">
                    <FiGlobe className="text-violet/60" />
                    <span className="font-semibold">Country:</span> {c.country || "Unknown"}
                  </p>
                  {c.subject && <p><span className="font-semibold">Subject:</span> {c.subject}</p>}
                  <p className="opacity-80"><span className="font-semibold">Message:</span> {c.message}</p>
                </div>
              )}
            </div>
          );
        })}
        {contacts.length === 0 && <p className="text-sm opacity-60">No contact messages yet.</p>}
      </div>
    </div>
  );
}
