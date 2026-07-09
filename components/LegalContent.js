"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";
import Reveal from "./Reveal";

export default function LegalContent({ docId, title, children }) {
  const [override, setOverride] = useState(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, "settings", docId),
      (snap) => {
        setOverride(snap.exists() && snap.data().text ? snap.data().text : null);
        setChecked(true);
      },
      () => setChecked(true)
    );
    return () => unsub();
  }, [docId]);

  if (!checked) return <div className="min-h-[40vh]" />;

  return (
    <Reveal className="px-4 pt-10 pb-20 max-w-2xl mx-auto">
      <h1 className="font-display text-3xl font-bold mb-6">{title}</h1>
      {override ? (
        <div className="space-y-4 text-sm leading-relaxed opacity-85 whitespace-pre-line">
          {override}
        </div>
      ) : (
        children
      )}
    </Reveal>
  );
}
