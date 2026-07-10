"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const SPLASH_DURATION = 2600;

/* ---------- background: dot field ---------- */
function DotField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let frameId;
    let w, h, dots;

    const build = () => {
      w = canvas.width = canvas.offsetWidth * devicePixelRatio;
      h = canvas.height = canvas.offsetHeight * devicePixelRatio;
      const gap = 34 * devicePixelRatio;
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
        const flicker = 0.25 + 0.35 * Math.abs(Math.sin(elapsed * 0.8 + d.phase));
        ctx.fillStyle = `rgba(255,255,255,${flicker})`;
        ctx.fillRect(d.x, d.y, 1.6 * devicePixelRatio, 1.6 * devicePixelRatio);
      }
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", build);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}

/* ---------- background: line waves ---------- */
function LineWaves() {
  return (
    <svg
      className="absolute inset-x-0 bottom-0 h-40 w-full opacity-40"
      viewBox="0 0 800 160"
      preserveAspectRatio="none"
    >
      {[0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d="M0,80 C150,40 250,120 400,80 C550,40 650,120 800,80"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="1"
          strokeOpacity={0.5 - i * 0.12}
          animate={{
            d: [
              "M0,80 C150,40 250,120 400,80 C550,40 650,120 800,80",
              "M0,80 C150,120 250,40 400,80 C550,120 650,40 800,80",
              "M0,80 C150,40 250,120 400,80 C550,40 650,120 800,80",
            ],
          }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

/* ---------- foreground: lightfall beam ---------- */
function Lightfall() {
  return (
    <motion.div
      initial={{ y: "-100%", opacity: 0.9 }}
      animate={{ y: "100%", opacity: 0 }}
      transition={{ duration: 0.9, ease: "easeIn" }}
      className="absolute left-1/2 top-0 h-full w-40 -translate-x-1/2 bg-gradient-to-b from-purple-300/60 via-white/30 to-transparent blur-2xl"
    />
  );
}

/* ---------- text: count up loader ---------- */
function CountUp({ duration = 1800 }) {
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
    <span className="font-mono text-[11px] tracking-widest text-white/50">
      {value}%
    </span>
  );
}

/* ---------- text: curved loop marquee ---------- */
function CurvedLoop({ text = "REVOLUTION IS HERE  •  " }) {
  const repeated = text.repeat(4);
  return (
    <svg viewBox="0 0 500 100" className="h-20 w-64 overflow-visible">
      <defs>
        <path id="curve" d="M -20 70 Q 250 10 520 70" fill="none" />
      </defs>
      <motion.text
        fill="#c4b5fd"
        fontSize="12"
        letterSpacing="3"
        animate={{ dx: [0, -320] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        <textPath href="#curve" startOffset="0">
          {repeated}
        </textPath>
      </motion.text>
    </svg>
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
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink overflow-hidden"
        >
          <DotField />
          <LineWaves />
          <Lightfall />

          <motion.div
            initial={{ opacity: 0.8, scale: 0.3 }}
            animate={{ opacity: 0, scale: 2.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute h-72 w-72 rounded-full bg-purple-400/40 blur-3xl"
          />

          <div className="relative flex flex-col items-center gap-3">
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
              animate={{ opacity: 1, letterSpacing: "0.15em" }}
              transition={{ delay: 0.5, duration: 0.35, ease: "easeOut" }}
              className="font-display text-white font-semibold uppercase text-sm"
            >
              Soft-Technix
            </motion.span>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.3 }}
              className="-mt-2 -mb-4"
            >
              <CurvedLoop />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.3 }}
            >
              <CountUp duration={SPLASH_DURATION - 800} />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
