// Firestore jaisa chhota API, lekin Express + MongoDB server par chalta hai.
// Is wajah se baaki components mein sirf import badla hai (firebase/firestore -> @/lib/db).
// "Live" updates (onSnapshot) polling se hote hain: chat har 3s, baaki har 8s,
// aur apni likhi hui cheez foran refresh hoti hai.
import { apiFetch } from "./api";

export class Timestamp extends Date {
  toDate() {
    return new Date(this.getTime());
  }
  toMillis() {
    return this.getTime();
  }
  get seconds() {
    return Math.floor(this.getTime() / 1000);
  }
}

const DATE_KEYS = ["createdAt", "updatedAt"];
function revive(data) {
  const out = { ...data };
  for (const k of DATE_KEYS) {
    if (typeof out[k] === "string") {
      const d = new Timestamp(out[k]);
      if (!isNaN(d.getTime())) out[k] = d;
    }
  }
  return out;
}

export const serverTimestamp = () => ({ __sv: "timestamp" });

export const collection = (_db, ...segs) => ({ type: "collection", path: segs.join("/"), constraints: [] });
export const doc = (base, ...segs) =>
  base && base.type === "collection"
    ? { type: "doc", path: `${base.path}/${segs[0]}` }
    : { type: "doc", path: segs.join("/") };
export const where = (field, op, value) => ({ kind: "where", field, op, value });
export const orderBy = (field, dir = "asc") => ({ kind: "orderBy", field, dir });
export const limit = (n) => ({ kind: "limit", n });
export const query = (ref, ...constraints) => ({ ...ref, constraints: [...(ref.constraints || []), ...constraints] });

class DocumentSnapshot {
  constructor(id, data) {
    this.id = id;
    this._data = data;
  }
  exists() {
    return this._data != null;
  }
  data() {
    return this._data ? revive(this._data) : undefined;
  }
}
class QuerySnapshot {
  constructor(docs, changes) {
    this.docs = docs;
    this._changes = changes || [];
  }
  get size() {
    return this.docs.length;
  }
  get empty() {
    return this.docs.length === 0;
  }
  forEach(fn) {
    this.docs.forEach(fn);
  }
  docChanges() {
    return this._changes;
  }
}

function queryParams(ref) {
  const cs = ref.constraints || [];
  const q = {};
  const w = cs.filter((c) => c.kind === "where").map(({ field, op, value }) => ({ field, op, value }));
  const o = cs.filter((c) => c.kind === "orderBy").map(({ field, dir }) => ({ field, dir }));
  const l = cs.find((c) => c.kind === "limit");
  if (w.length) q.where = JSON.stringify(w);
  if (o.length) q.orderBy = JSON.stringify(o);
  if (l) q.limit = l.n;
  return q;
}

const enc = (path) => path.split("/").map(encodeURIComponent).join("/");

export async function getDocs(ref) {
  const { docs } = await apiFetch(`/api/db/${enc(ref.path)}`, { query: queryParams(ref) });
  return new QuerySnapshot(docs.map((d) => new DocumentSnapshot(d.id, d.data)));
}

export async function getDoc(ref) {
  try {
    const d = await apiFetch(`/api/db/${enc(ref.path)}`);
    return new DocumentSnapshot(d.id, d.data);
  } catch (e) {
    if (e.status === 404) return new DocumentSnapshot(ref.path.split("/").pop(), null);
    throw e;
  }
}

// ---- live listeners (polling) ----
const listeners = new Set();
let refreshTimer = null;
export function refreshListeners() {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => listeners.forEach((l) => l.poll()), 150);
}

export function onSnapshot(ref, onNext, onError) {
  const isDoc = ref.type === "doc";
  const interval = ref.path.startsWith("chats") ? 3000 : 8000;
  let lastSig = null;
  let prevIds = new Map();
  let stopped = false;
  let timer = null;
  let inFlight = false;

  const poll = async () => {
    if (stopped || inFlight) return;
    if (typeof document !== "undefined" && document.hidden && lastSig !== null) return; // tab chhupa ho to skip
    inFlight = true;
    try {
      if (isDoc) {
        const snap = await getDoc(ref);
        const sig = JSON.stringify(snap._data);
        if (sig !== lastSig) {
          lastSig = sig;
          onNext(snap);
        }
      } else {
        const snap = await getDocs(ref);
        const sig = JSON.stringify(snap.docs.map((d) => [d.id, d._data]));
        if (sig !== lastSig) {
          const changes = [];
          const first = lastSig === null;
          const nowIds = new Map(snap.docs.map((d) => [d.id, JSON.stringify(d._data)]));
          snap.docs.forEach((d, i) => {
            if (!prevIds.has(d.id)) changes.push({ type: "added", doc: d, newIndex: i });
            else if (prevIds.get(d.id) !== nowIds.get(d.id)) changes.push({ type: "modified", doc: d, newIndex: i });
          });
          prevIds.forEach((_v, id) => {
            if (!nowIds.has(id)) changes.push({ type: "removed", doc: new DocumentSnapshot(id, null) });
          });
          prevIds = nowIds;
          lastSig = sig;
          snap._changes = first ? snap.docs.map((d, i) => ({ type: "added", doc: d, newIndex: i })) : changes;
          onNext(snap);
        }
      }
    } catch (err) {
      if (onError) onError(err);
    } finally {
      inFlight = false;
    }
  };

  const entry = { poll };
  listeners.add(entry);
  poll();
  timer = setInterval(poll, interval);
  return () => {
    stopped = true;
    clearInterval(timer);
    listeners.delete(entry);
  };
}

// ---- writes ----
export async function addDoc(colRef, data) {
  const r = await apiFetch(`/api/db/${enc(colRef.path)}`, { method: "POST", body: { data } });
  refreshListeners();
  return { id: r.id, path: `${colRef.path}/${r.id}` };
}
export async function setDoc(ref, data, options) {
  await apiFetch(`/api/db/${enc(ref.path)}`, { method: "PUT", body: { data, merge: !!(options && options.merge) } });
  refreshListeners();
}
export async function updateDoc(ref, data) {
  await apiFetch(`/api/db/${enc(ref.path)}`, { method: "PATCH", body: { data } });
  refreshListeners();
}
export async function deleteDoc(ref) {
  await apiFetch(`/api/db/${enc(ref.path)}`, { method: "DELETE" });
  refreshListeners();
}
export function writeBatch() {
  const ops = [];
  return {
    set(ref, data, options) { ops.push(() => setDoc(ref, data, options)); return this; },
    update(ref, data) { ops.push(() => updateDoc(ref, data)); return this; },
    delete(ref) { ops.push(() => deleteDoc(ref)); return this; },
    async commit() { for (const op of ops) await op(); },
  };
}
