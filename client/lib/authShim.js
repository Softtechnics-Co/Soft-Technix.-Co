// Firebase Auth jaisa chhota API — lekin server ke JWT login par.
import {
  apiFetch,
  clearSession,
  emitSessionChange,
  getStoredUser,
  getToken,
  onSessionChange,
  storeSession,
} from "./api";

export const auth = {
  get currentUser() {
    return getStoredUser();
  },
};

function toAuthError(err) {
  const e = new Error(err.message);
  e.code = err.code || "auth/unknown";
  return e;
}

export async function signInWithEmailAndPassword(_auth, email, password) {
  try {
    const r = await apiFetch("/api/auth/login", { method: "POST", body: { email, password } });
    storeSession(r.token, r.user);
    emitSessionChange();
    return { user: r.user };
  } catch (err) {
    throw toAuthError(err);
  }
}

export async function signOut() {
  clearSession();
  emitSessionChange();
}

export function onAuthStateChanged(_auth, cb) {
  let active = true;
  cb(getStoredUser());
  // Token abhi bhi valid hai ya nahi — ek baar server se confirm
  if (getToken()) {
    apiFetch("/api/auth/me")
      .then((r) => {
        if (!active) return;
        const prev = getStoredUser();
        if (!prev || prev.role !== r.user.role) {
          storeSession(getToken(), r.user);
          cb(r.user);
        }
      })
      .catch(() => {});
  }
  const off = onSessionChange((u) => active && cb(u));
  const onStorage = (e) => {
    if (e.key === "st_user" || e.key === "st_token") cb(getStoredUser());
  };
  if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
  return () => {
    active = false;
    off();
    if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
  };
}
