"use client";

import { useEffect, useRef } from "react";

// Inspired by "Radar" style backgrounds: concentric rings with a rotating
// sweep line, like a radar scanner. Built from scratch with canvas.
export default function RadarBackground({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    let width, height, cx, cy, maxR;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      width = canvas.width = parent.clientWidth;
      height = canvas.height = parent.clientHeight;
      cx = width / 2;
      cy = height * 0.4;
      maxR = Math.max(width, height) * 0.6;
    };
    resize();
    window.addEventListener("resize", resize);

    let angle = 0;
    let frameId;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // concentric rings
      for (let r = maxR / 5; r <= maxR; r += maxR / 5) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(173,80,235,0.12)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // sweep gradient
      const grad = ctx.createConicGradient
        ? ctx.createConicGradient(angle, cx, cy)
        : null;
      if (grad) {
        grad.addColorStop(0, "rgba(173,80,235,0.35)");
        grad.addColorStop(0.06, "rgba(173,80,235,0.08)");
        grad.addColorStop(0.15, "rgba(173,80,235,0)");
        grad.addColorStop(1, "rgba(173,80,235,0)");
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      angle += 0.012;
      if (!reduceMotion) frameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className={`absolute inset-0 -z-10 overflow-hidden pointer-events-none ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
