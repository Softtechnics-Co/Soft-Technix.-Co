import { apiFetch } from "./api";

// Client ko notification email — ab server bhejta hai (SMTP), EmailJS ki zaroorat nahi.
// welcome, status updates, chat replies, file uploads, testimonial received.
export async function sendClientNotification(toEmail, toName, subject, message) {
  if (!toEmail) return;
  try {
    await apiFetch("/api/notify/client", {
      method: "POST",
      body: { toEmail, toName, subject, message },
    });
  } catch (err) {
    console.error("Client notification email failed:", err);
  }
}

// Short audio "ping" played in the admin dashboard when a new unread
// item (chat message, quote request, contact message) comes in.
export function playAdminPing() {
  if (typeof window === "undefined") return;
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
}

// Requests browser Notification permission once (call from a panel's mount effect).
export function requestAdminNotificationPermission() {
  if (typeof window !== "undefined" && "Notification" in window) {
    if (Notification.permission === "default") {
      Notification.requestPermission();
    }
  }
}

// Shows a browser notification if permission was granted.
export function showAdminNotification(title, body) {
  if (
    typeof window !== "undefined" &&
    "Notification" in window &&
    Notification.permission === "granted"
  ) {
    new Notification(title, { body });
  }
}
