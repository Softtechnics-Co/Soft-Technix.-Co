"use client";

import { useEffect, useRef } from "react";

// Inspired by "Dot Field" style backgrounds: a grid of dots that gently
// brighten near the cursor. Built from scratch with canvas — no external code.
export default function DotFieldBackground({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;

    let width, height, dots = [];
    const spacing = 34;
    const mouse = { x: -9999, y: -9999 };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      width = canvas.width = parent.clientWidth;
      height = canvas.height = parent.clientHeight;
      dots = [];
      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          dots.push({ x, y, baseR: 1.1 });
        }
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    parent.addEventListener("mousemove", handleMove);
    parent.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    let frameId;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const d of dots) {
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - dist / 160);
        const r = d.baseR + influence * 2.2;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(173, 80, 235, ${0.15 + influence * 0.55})`;
        ctx.fill();
      }
      if (!reduceMotion) frameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      parent.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <div className={`absolute inset-0 -z-10 overflow-hidden pointer-events-none ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full pointer-events-auto" />
    </div>
  );
}
