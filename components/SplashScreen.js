"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const SPLASH_DURATION = 2800;

/* ---------- background: dot field (subtle ambience, never competes with hero) ---------- */
function DotField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let frameId;
    let w, h, dots;

    const build = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      w = canvas.width = canvas.offsetWidth * dpr;
      h = canvas.height = canvas.offsetHeight * dpr;
      const gap = 42 * dpr;
      dots = [];
      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          dots.push({ x, y, phase: Math.random() * Math.PI * 2 });
        }
      }
    };
    build();
    window.addEventListener("resize", build);

    const start = performance.now();
    const tick = (t) => {
      const elapsed = (t - start) / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const flicker = 0.08 + 0.14 * Math.abs(Math.sin(elapsed * 0.6 + d.phase));
        ctx.fillStyle = `rgba(255,255,255,${flicker})`;
        ctx.fillRect(d.x, d.y, 1.4, 1.4);
      }
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", build);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-60" />;
}

/* ---------- background: line waves (footer accent only, low opacity) ---------- */
function LineWaves() {
  return (
    <svg
      className="absolute inset-x-0 bottom-0 h-24 w-full"
      viewBox="0 0 800 100"
      preserveAspectRatio="none"
    >
      {[0, 1].map((i) => (
        <motion.path
          key={i}
          d="M0,60 C150,30 250,90 400,60 C550,30 650,90 800,60"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="1"
          strokeOpacity={0.22 - i * 0.08}
          animate={{
            d: [
              "M0,60 C150,30 250,90 400,60 C550,30 650,90 800,60",
              "M0,60 C150,90 250,30 400,60 C550,90 650,30 800,60",
              "M0,60 C150,30 250,90 400,60 C550,30 650,90 800,60",
            ],
          }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

/* ---------- entrance: lightfall beam, fires once behind the logo ---------- */
function Lightfall() {
  return (
    <motion.div
      initial={{ y: "-100%", opacity: 0.8 }}
      animate={{ y: "100%", opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeIn" }}
      className="absolute left-1/2 top-0 h-full w-36 -translate-x-1/2 bg-gradient-to-b from-purple-300/50 via-white/25 to-transparent blur-2xl"
    />
  );
}

/* ---------- accent: curved loop, a thin rotating text ring under the logo ---------- */
function CurvedLoop() {
  return (
    <svg viewBox="0 0 320 80" className="h-16 w-80 overflow-visible">
      <defs>
        <path id="curve" d="M -10 44 Q 160 4 330 44" fill="none" />
      </defs>
      <text fill="#c4b5fd" fontSize="13" letterSpacing="3" opacity="0.7">
        <textPath href="#curve" startOffset="0%">
          REVOLUTION IS HERE &#8226; REVOLUTION IS HERE &#8226;
          <animate
            attributeName="startOffset"
            from="0%"
            to="-50%"
            dur="7s"
            repeatCount="indefinite"
          />
        </textPath>
      </text>
    </svg>
  );
}

/* ---------- corner: count up loader, small and understated ---------- */
function CountUp({ duration }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let frameId;
    const tick = (t) => {
      const progress = Math.min((t - start) / duration, 1);
      setValue(Math.round(progress * 100));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [duration]);

  return (
    <span className="font-mono text-[11px] tabular-nums tracking-widest text-white/40">
      {String(value).padStart(3, "0")}
    </span>
  );
}

/* ---------- main splash screen ---------- */
export default function SplashScreen() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("softtechnix-splash-shown");
    if (alreadyShown) return;

    setShow(true);
    sessionStorage.setItem("softtechnix-splash-shown", "1");
    const timer = setTimeout(() => setShow(false), SPLASH_DURATION);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink overflow-hidden"
        >
          <DotField />
          <LineWaves />
          <Lightfall />

          {/* entry flash, dies quickly so it never fights the hero */}
          <motion.div
            initial={{ opacity: 0.7, scale: 0.3 }}
            animate={{ opacity: 0, scale: 2.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute h-72 w-72 rounded-full bg-purple-400/40 blur-3xl"
          />

          {/* corner readout */}
          <div className="absolute bottom-6 right-6">
            <CountUp duration={SPLASH_DURATION - 700} />
          </div>

          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0, opacity: 0, rotate: -15 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative"
            >
              <Image
                src="/logo.svg"
                alt="Soft-Technix"
                width={80}
                height={110}
                className="h-20 w-auto"
                priority
              />
              <motion.div
                initial={{ x: "-120%" }}
                animate={{ x: "120%" }}
                transition={{ delay: 0.45, duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent mix-blend-overlay"
              />
            </motion.div>

            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.12em" }}
              transition={{ delay: 0.5, duration: 0.35, ease: "easeOut" }}
              className="mt-4 font-display text-white font-semibold uppercase text-2xl md:text-3xl"
            >
              Soft-Technix
            </motion.span>

            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.4 }}
              className="mt-0"
            >
              <CurvedLoop />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}