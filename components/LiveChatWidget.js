"use client";

import { useEffect, useRef, useState } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  doc,
  setDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { FiMessageCircle, FiX, FiSend } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { detectVisitorCountry } from "@/lib/geo";

function getVisitorId() {
  if (typeof window === "undefined") return null;
  let id = localStorage.getItem("softtechnix-visitor-id");
  if (!id) {
    id = "v_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    localStorage.setItem("softtechnix-visitor-id", id);
  }
  return id;
}

export default function LiveChatWidget() {
  const [open, setOpen] = useState(false);
  const [visitorId, setVisitorId] = useState(null);
  const [name, setName] = useState("");
  const [nameSet, setNameSet] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [projectContext, setProjectContext] = useState(null); // { id, name } | null
  const bottomRef = useRef(null);

  // The actual Firestore chat document id — a separate thread per project
  // when opened from a specific project card, otherwise one general thread.
  const chatId = projectContext ? `${visitorId}_${projectContext.id}` : visitorId;

  useEffect(() => {
    const id = getVisitorId();
    setVisitorId(id);
    const storedName = localStorage.getItem("softtechnix-visitor-name");
    if (storedName) {
      setName(storedName);
      setNameSet(true);
    }
  }, []);

  useEffect(() => {
    const handler = (e) => {
      setOpen(true);
      if (e.detail?.name && !nameSet) {
        setName(e.detail.name);
      }
      if (e.detail?.projectId) {
        setProjectContext({ id: e.detail.projectId, name: e.detail.projectName || "" });
      } else {
        setProjectContext(null);
      }
    };
    window.addEventListener("softtechnix-open-chat", handler);
    return () => window.removeEventListener("softtechnix-open-chat", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nameSet]);

  useEffect(() => {
    if (!open || !chatId || !nameSet) return;
    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("createdAt", "asc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [open, chatId, nameSet]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const startChat = async (e) => {
    e.preventDefault();
    if (!name.trim() || !chatId) return;
    localStorage.setItem("softtechnix-visitor-name", name.trim());
    setNameSet(true);
    const country = await detectVisitorCountry();
    await setDoc(
      doc(db, "chats", chatId),
      {
        name: name.trim(),
        country,
        projectName: projectContext?.name || null,
        updatedAt: serverTimestamp(),
        lastMessage: "Started a conversation",
        unreadByAdmin: true,
      },
      { merge: true }
    );
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() || !chatId) return;
    const body = text.trim();
    setText("");
    await addDoc(collection(db, "chats", chatId, "messages"), {
      sender: "visitor",
      text: body,
      createdAt: serverTimestamp(),
    });
    await setDoc(
      doc(db, "chats", chatId),
      {
        name,
        projectName: projectContext?.name || null,
        updatedAt: serverTimestamp(),
        lastMessage: body,
        unreadByAdmin: true,
      },
      { merge: true }
    );
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open live chat"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-24 right-5 z-40 h-14 w-14 rounded-full bg-violet text-white flex items-center justify-center shadow-lg shadow-black/20"
      >
        {open ? <FiX size={24} /> : <FiMessageCircle size={24} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-40 right-5 z-40 w-[90vw] max-w-sm h-[28rem] rounded-2xl border border-violet/20 bg-paper dark:bg-ink shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="bg-violet text-white px-4 py-3 font-semibold">
              {projectContext?.name ? `Chat — ${projectContext.name}` : "Chat with Softtechnix"}
            </div>

            {!nameSet ? (
              <form
                onSubmit={startChat}
                className="flex-1 flex flex-col items-center justify-center gap-3 p-6"
              >
                <p className="text-sm opacity-70 text-center">
                  What&apos;s your name? We&apos;ll pass it to a real person on our team.
                </p>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-2 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
                />
                <button
                  type="submit"
                  className="w-full bg-violet text-white py-2 rounded-lg font-medium hover:bg-violet-dark transition-colors"
                >
                  Start Chat
                </button>
              </form>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
                  {messages.length === 0 && (
                    <p className="text-xs text-center opacity-50 mt-6">
                      Send a message — our team replies as soon as they&apos;re online.
                    </p>
                  )}
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${
                        m.sender === "admin"
                          ? "bg-violet/15 self-start mr-auto"
                          : "bg-violet text-white self-end ml-auto"
                      }`}
                    >
                      {m.text}
                    </div>
                  ))}
                  <div ref={bottomRef} />
                </div>
                <form
                  onSubmit={sendMessage}
                  className="flex items-center gap-2 p-3 border-t border-violet/10"
                >
                  <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-2 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="h-9 w-9 flex items-center justify-center rounded-full bg-violet text-white hover:bg-violet-dark transition-colors"
                  >
                    <FiSend size={15} />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
