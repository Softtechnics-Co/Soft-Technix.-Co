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

function slugify(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function AdminBlogPanel() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ title: "", excerpt: "", content: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("date", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setPosts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return;
    setSaving(true);
    await addDoc(collection(db, "posts"), {
      title: form.title,
      slug: slugify(form.title),
      excerpt: form.excerpt || form.content.slice(0, 140),
      content: form.content,
      date: new Date().toISOString(),
    });
    setForm({ title: "", excerpt: "", content: "" });
    setSaving(false);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "posts", id));
  };

  return (
    <div>
      <form onSubmit={handleAdd} className="space-y-4 mb-12 border border-violet/15 rounded-2xl p-6">
        <h2 className="font-semibold mb-2">Write New Post</h2>
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Post title"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <input
          value={form.excerpt}
          onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          placeholder="Short excerpt (optional — auto-generated if left blank)"
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <textarea
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          placeholder="Full post content"
          rows={6}
          className="w-full px-4 py-2.5 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
        />
        <button
          type="submit"
          disabled={saving}
          className="bg-violet text-white px-5 py-2.5 rounded-full font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
        >
          {saving ? "Publishing..." : "Publish Post"}
        </button>
      </form>

      <h2 className="font-semibold mb-4">Published Posts (Firestore) — {posts.length}</h2>
      <div className="space-y-3">
        {posts.map((p) => (
          <div
            key={p.id}
            className="flex items-start justify-between gap-4 border border-violet/15 rounded-xl p-4"
          >
            <div>
              <p className="font-semibold text-sm">{p.title}</p>
              <p className="text-xs opacity-60 mt-1">/blog/{p.slug}</p>
            </div>
            <button
              onClick={() => handleDelete(p.id)}
              aria-label="Delete"
              className="text-red-500 hover:text-red-600 shrink-0"
            >
              <FiTrash2 />
            </button>
          </div>
        ))}
        {posts.length === 0 && (
          <p className="text-sm opacity-60">No admin-published posts yet.</p>
        )}
      </div>
      <p className="text-xs opacity-50 mt-8">
        The sample posts already on /blog live in code (lib/data.js) — these Firestore
        posts show up alongside them automatically.
      </p>
    </div>
  );
}
