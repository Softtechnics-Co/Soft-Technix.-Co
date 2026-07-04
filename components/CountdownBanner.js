"use client";

import { useEffect, useState } from "react";

// Countdown target — defaults to the end of the current month. Change freely
// to run a real time-boxed promo.
function getDefaultTarget() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
}

function getTimeLeft(target) {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownBanner({
  message = "Limited-time offer: 10% off any package this month",
  target,
}) {
  const [timeLeft, setTimeLeft] = useState(null);
  const finalTarget = target || getDefaultTarget();

  useEffect(() => {
    setTimeLeft(getTimeLeft(finalTarget));
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(finalTarget));
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!timeLeft) return null;

  return (
    <div className="bg-violet text-white text-sm">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-3 px-4 py-2.5 text-center">
        <span className="font-medium">{message}</span>
        <span className="font-mono font-semibold tracking-wide">
          {timeLeft.days}d {String(timeLeft.hours).padStart(2, "0")}h{" "}
          {String(timeLeft.minutes).padStart(2, "0")}m{" "}
          {String(timeLeft.seconds).padStart(2, "0")}s
        </span>
      </div>
    </div>
  );
}
