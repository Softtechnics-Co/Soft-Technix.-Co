// Server (Express + MongoDB) se baat karne ka chhota helper.
// Server ka URL: .env.local mein NEXT_PUBLIC_API_URL (example: https://api.softtechnix.com)

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "soft-technix-backend.duckdns.org").replace(/\/$/, "");

const TOKEN_KEY = "st_token";
const USER_KEY = "st_user";

export function getToken() {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function getStoredUser() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function storeSession(token, user) {
  try {
    window.localStorage.setItem(TOKEN_KEY, token);
    window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    // private mode etc. — session sirf is tab ke liye memory mein nahi rahegi
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(USER_KEY);
  } catch {}
}

export class ApiError extends Error {
  constructor(message, status, code) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const sessionListeners = new Set();
export const onSessionChange = (fn) => {
  sessionListeners.add(fn);
  return () => sessionListeners.delete(fn);
};
export const emitSessionChange = () => sessionListeners.forEach((fn) => fn(getStoredUser()));

export async function apiFetch(path, { method = "GET", body, query, formData } = {}) {
  const url = new URL(API_URL + path);
  if (query) Object.entries(query).forEach(([k, v]) => v !== undefined && url.searchParams.set(k, v));
  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  let payload;
  if (formData) {
    payload = formData;
  } else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }
  let res;
  try {
    res = await fetch(url.toString(), { method, headers, body: payload });
  } catch {
    throw new ApiError("Cannot reach the server. Check your internet connection.", 0, "network/error");
  }
  let json = null;
  try {
    json = await res.json();
  } catch {}
  if (!res.ok) {
    // Token expire / invalid ho gaya — session saaf karo taake UI login par aa jaye
    if (res.status === 401 && token && json?.code === "auth/unauthenticated") {
      clearSession();
      emitSessionChange();
    }
    throw new ApiError(json?.error || `Request failed (${res.status})`, res.status, json?.code);
  }
  return json;
}
