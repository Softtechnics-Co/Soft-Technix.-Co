"use client";

import { useEffect, useRef } from "react";

// Inspired by "Strands" style backgrounds: soft flowing wavy lines drifting
// across the section, like loose threads. Built from scratch with canvas.
export default function StrandsBackground({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    let width, height, strands = [];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const STRAND_COUNT = 6;

    const resize = () => {
      width = canvas.width = parent.clientWidth;
      height = canvas.height = parent.clientHeight;
      strands = Array.from({ length: STRAND_COUNT }, (_, i) => ({
        offsetY: (height / (STRAND_COUNT + 1)) * (i + 1),
        amplitude: 18 + Math.random() * 26,
        freq: 0.004 + Math.random() * 0.004,
        speed: 0.4 + Math.random() * 0.5,
        phase: Math.random() * 1000,
        hue: i % 2 === 0 ? "173,80,235" : "79,216,200",
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    let frameId;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      strands.forEach((s) => {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 6) {
          const y =
            s.offsetY +
            Math.sin(x * s.freq + t * s.speed + s.phase) * s.amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${s.hue}, 0.18)`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });
      t += 1;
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
