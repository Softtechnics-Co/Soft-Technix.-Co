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
import { FiTrash2, FiMail } from "react-icons/fi";
import {
  playAdminPing,
  requestAdminNotificationPermission,
  showAdminNotification,
} from "@/lib/notify";

export default function AdminContactsPanel() {
  const [contacts, setContacts] = useState([]);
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
        {contacts.map((c) => (
          <div
            key={c.id}
            onClick={() => c.unreadByAdmin && markRead(c.id)}
            className={`border rounded-xl p-4 transition-colors ${
              c.unreadByAdmin
                ? "border-violet bg-violet/5 cursor-pointer"
                : "border-violet/15"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-sm flex items-center gap-2">
                  {c.name} {c.subject && `— ${c.subject}`}
                  {c.unreadByAdmin && (
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-wide text-white bg-violet px-2 py-0.5 rounded-full">
                      New
                    </span>
                  )}
                </p>
                <p className="text-xs opacity-60">{c.email} {c.phone && `· ${c.phone}`}</p>
                <p className="text-sm opacity-80 mt-2">{c.message}</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(c.id);
                }}
                className="text-red-500 hover:text-red-600 shrink-0"
              >
                <FiTrash2 />
              </button>
            </div>
          </div>
        ))}
        {contacts.length === 0 && <p className="text-sm opacity-60">No contact messages yet.</p>}
      </div>
    </div>
  );
}
