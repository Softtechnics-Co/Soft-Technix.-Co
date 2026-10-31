"use client";

import { useEffect, useRef } from "react";

// Inspired by "Lightfall" style backgrounds: soft light streaks falling
// down the section like gentle rain of light. Built from scratch with canvas.
export default function LightfallBackground({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    let width, height, streaks = [];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const COUNT = 45;

    const makeStreak = () => ({
      x: Math.random() * width,
      y: Math.random() * -height,
      len: 30 + Math.random() * 70,
      speed: 2 + Math.random() * 4,
      opacity: 0.08 + Math.random() * 0.25,
    });

    const resize = () => {
      width = canvas.width = parent.clientWidth;
      height = canvas.height = parent.clientHeight;
      streaks = Array.from({ length: COUNT }, makeStreak);
    };
    resize();
    window.addEventListener("resize", resize);

    let frameId;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      streaks.forEach((s) => {
        const grad = ctx.createLinearGradient(s.x, s.y, s.x, s.y + s.len);
        grad.addColorStop(0, `rgba(173,80,235,0)`);
        grad.addColorStop(1, `rgba(173,80,235,${s.opacity})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x, s.y + s.len);
        ctx.stroke();

        s.y += s.speed;
        if (s.y > height) {
          s.y = -s.len;
          s.x = Math.random() * width;
        }
      });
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
