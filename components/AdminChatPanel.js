"use client";

import { useEffect, useRef, useState } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  doc,
  addDoc,
  setDoc,
  deleteDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { FiSend, FiUser, FiTrash2, FiGlobe } from "react-icons/fi";
import { sendClientNotification } from "@/lib/notify";

export default function AdminChatPanel() {
  const [sessions, setSessions] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState("");
  const knownUnreadIds = useRef(new Set());

  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "default") {
        Notification.requestPermission();
      }
    }
  }, []);

  const playPing = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch {
      // ignore if audio isn't available
    }
  };

  useEffect(() => {
    const q = query(collection(db, "chats"), orderBy("updatedAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setSessions(list);
      if (!activeId && list.length) setActiveId(list[0].id);

      list.forEach((s) => {
        if (s.unreadByAdmin && !knownUnreadIds.current.has(s.id + s.lastMessage)) {
          knownUnreadIds.current.add(s.id + s.lastMessage);
          playPing();
          if (typeof window !== "undefined" && Notification.permission === "granted") {
            new Notification(`New message from ${s.name || "a visitor"}`, {
              body: s.lastMessage,
            });
          }
        }
      });
    });
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!activeId) return;
    const q = query(
      collection(db, "chats", activeId, "messages"),
      orderBy("createdAt", "asc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [activeId]);

  const openSession = async (id) => {
    setActiveId(id);
    await setDoc(doc(db, "chats", id), { unreadByAdmin: false }, { merge: true });
  };

  const sendReply = async (e) => {
    e.preventDefault();
    if (!reply.trim() || !activeId) return;
    const body = reply.trim();
    setReply("");
    await addDoc(collection(db, "chats", activeId, "messages"), {
      sender: "admin",
      text: body,
      createdAt: serverTimestamp(),
    });
    await setDoc(
      doc(db, "chats", activeId),
      { updatedAt: serverTimestamp(), lastMessage: body, unreadByAdmin: false },
      { merge: true }
    );

    // If this chat came from the client portal, its "name" field is the
    // client's email — email them so they know a reply is waiting.
    const chatName = activeSession?.name || "";
    if (chatName.includes("@")) {
      sendClientNotification(
        chatName,
        chatName.split("@")[0],
        "New reply from Softtechnix",
        `We replied to your chat: "${body}". Log in at softtechnix.com/portal to continue the conversation.`
      );
    }
  };

  const activeSession = sessions.find((s) => s.id === activeId);

  const deleteSession = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm("Delete this conversation? This can't be undone.")) return;
    const msgsSnap = await getDocs(collection(db, "chats", id, "messages"));
    await Promise.all(msgsSnap.docs.map((m) => deleteDoc(m.ref)));
    await deleteDoc(doc(db, "chats", id));
    if (activeId === id) setActiveId(null);
  };

  return (
    <div className="grid md:grid-cols-3 gap-4 h-[32rem]">
      <div className="border border-violet/15 rounded-2xl overflow-y-auto">
        {sessions.length === 0 && (
          <p className="text-sm opacity-60 p-4">No conversations yet.</p>
        )}
        {sessions.map((s) => (
          <div
            key={s.id}
            className={`w-full flex items-start gap-2 px-4 py-3 border-b border-violet/10 hover:bg-violet/5 ${
              activeId === s.id ? "bg-violet/10" : ""
            }`}
          >
            <button
              onClick={() => openSession(s.id)}
              className="flex items-start gap-2 flex-1 min-w-0 text-left"
            >
              <FiUser className="text-violet mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{s.name || "Visitor"}</p>
                <p className="text-xs opacity-60 truncate">{s.lastMessage}</p>
                {s.country && (
                  <p className="text-[10px] opacity-50 flex items-center gap-1 mt-0.5">
                    <FiGlobe size={10} /> {s.country}
                  </p>
                )}
              </div>
              {s.unreadByAdmin && (
                <span className="h-2 w-2 rounded-full bg-violet shrink-0 mt-1" />
              )}
            </button>
            <button
              onClick={(e) => deleteSession(s.id, e)}
              aria-label="Delete conversation"
              className="text-red-500/70 hover:text-red-600 shrink-0 mt-0.5"
            >
              <FiTrash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="md:col-span-2 border border-violet/15 rounded-2xl flex flex-col overflow-hidden">
        {!activeSession ? (
          <div className="flex-1 flex items-center justify-center text-sm opacity-50">
            Select a conversation
          </div>
        ) : (
          <>
            <div className="px-4 py-3 border-b border-violet/10">
              <p className="font-semibold text-sm">{activeSession.name || "Visitor"}</p>
              {activeSession.country && (
                <p className="text-xs opacity-60 flex items-center gap-1 mt-0.5">
                  <FiGlobe size={11} /> {activeSession.country}
                  {activeSession.projectName && ` · ${activeSession.projectName}`}
                </p>
              )}
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`max-w-[75%] px-3 py-2 rounded-xl text-sm ${
                    m.sender === "admin"
                      ? "bg-violet text-white ml-auto"
                      : "bg-violet/10 mr-auto"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <form
              onSubmit={sendReply}
              className="flex items-center gap-2 p-3 border-t border-violet/10"
            >
              <input
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Reply as Softtechnix..."
                className="flex-1 px-3 py-2 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
              />
              <button
                type="submit"
                className="h-9 w-9 flex items-center justify-center rounded-full bg-violet text-white hover:bg-violet-dark transition-colors"
              >
                <FiSend size={15} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
