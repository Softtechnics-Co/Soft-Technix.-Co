"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, onSnapshot, setDoc, deleteDoc } from "firebase/firestore";

function LegalEditor({ docId, label }) {
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "settings", docId), (snap) => {
      setText(snap.exists() ? snap.data().text || "" : "");
    });
    return () => unsub();
  }, [docId]);

  const handleSave = async () => {
    setSaving(true);
    if (text.trim()) {
      await setDoc(doc(db, "settings", docId), { text, updatedAt: new Date() });
    } else {
      await deleteDoc(doc(db, "settings", docId));
    }
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="border border-violet/15 rounded-2xl p-6 mb-8">
      <h3 className="font-semibold mb-1">{label}</h3>
      <p className="text-xs opacity-60 mb-3">
        Leave blank to use the site's default text. Fill this in to fully replace it
        with your own — plain text, one paragraph per line.
      </p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={10}
        placeholder="Leave blank to keep using the default text..."
        className="w-full px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet text-sm font-mono"
      />
      <div className="flex items-center gap-3 mt-3">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-violet text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save"}
        </button>
        {saved && <span className="text-green-600 text-sm">Saved</span>}
      </div>
    </div>
  );
}

export default function AdminLegalPanel() {
  return (
    <div className="max-w-2xl">
      <LegalEditor docId="termsContent" label="Terms of Service" />
      <LegalEditor docId="privacyContent" label="Privacy Policy" />
    </div>
  );
}
