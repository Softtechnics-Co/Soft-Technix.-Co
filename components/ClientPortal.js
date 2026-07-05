"use client";

import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { collection, onSnapshot, orderBy, query, where } from "firebase/firestore";
import { FiLock, FiLogOut, FiFolder } from "react-icons/fi";
import Reveal from "./Reveal";

const STATUS_COLORS = {
  "Not Started": "bg-gray-400",
  "In Progress": "bg-violet",
  "In Review": "bg-cyan",
  Completed: "bg-green-500",
};

export default function ClientPortal() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthChecked(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user?.email) return;
    const q = query(
      collection(db, "clientProjects"),
      where("clientEmail", "==", user.email),
      orderBy("updatedAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setProjects(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      setError(
        mode === "login"
          ? "Invalid email or password."
          : "Couldn't create account — try a different email or a longer password."
      );
    }
    setLoading(false);
  };

  if (!authChecked) return <div className="min-h-[60vh]" />;

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-sm border border-violet/20 rounded-2xl p-8 space-y-4 bg-white/60 dark:bg-white/5"
        >
          <div className="flex items-center gap-2 justify-center text-violet mb-2">
            <FiLock /> <span className="font-semibold">Client Portal</span>
          </div>
          <div className="flex gap-2 justify-center text-xs mb-2">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={mode === "login" ? "text-violet font-semibold" : "opacity-60"}
            >
              Log In
            </button>
            <span className="opacity-30">|</span>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={mode === "signup" ? "text-violet font-semibold" : "opacity-60"}
            >
              Create Account
            </button>
          </div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            className="w-full px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-4 py-3 rounded-lg border border-violet/20 bg-white/70 dark:bg-white/5 outline-none focus:border-violet"
          />
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet text-white py-3 rounded-lg font-semibold hover:bg-violet-dark transition-colors disabled:opacity-60"
          >
            {loading ? "Please wait..." : mode === "login" ? "Log In" : "Create Account"}
          </button>
          <p className="text-xs opacity-50 text-center">
            Use the same email your project was set up with, so we can match it to
            your account.
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl font-bold">Welcome, {user.email}</h1>
        <button
          onClick={() => signOut(auth)}
          className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600"
        >
          <FiLogOut size={14} /> Sign out
        </button>
      </div>

      {projects.length === 0 ? (
        <p className="text-sm opacity-60">
          No projects linked to this email yet — once Softtechnix sets one up for you,
          it'll show up here automatically.
        </p>
      ) : (
        <div className="space-y-4">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <div className="border border-violet/15 rounded-2xl p-6 bg-white/50 dark:bg-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <FiFolder className="text-violet" />
                  <h3 className="font-display font-semibold">{p.projectName}</h3>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className={`h-2 w-2 rounded-full ${STATUS_COLORS[p.status] || "bg-violet"}`}
                  />
                  <span className="text-sm opacity-80">{p.status}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-violet/10 overflow-hidden mb-1">
                  <div
                    className="h-full bg-violet transition-all duration-700"
                    style={{ width: `${p.progress || 0}%` }}
                  />
                </div>
                <p className="text-xs opacity-60 mb-3">{p.progress || 0}% complete</p>
                {p.notes && <p className="text-sm opacity-80">{p.notes}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
