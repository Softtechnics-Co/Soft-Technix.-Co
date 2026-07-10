"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";

export default function SplashScreen() {
  const [show, setShow] = useState(false);
  const canvasRef = useRef(null);

  // session gate
  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("softtechnix-splash-shown");
    if (alreadyShown) return;

    setShow(true);
    sessionStorage.setItem("softtechnix-splash-shown", "1");
    const timer = setTimeout(() => setShow(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // three.js particle field
  useEffect(() => {
    if (!show || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 30;

    const count = 400;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 60;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xb794f6,
      size: 0.16,
      transparent: true,
      opacity: 0.4,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let frameId;
    const animate = () => {
      points.rotation.y += 0.0025;
      points.rotation.x += 0.0012;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink overflow-hidden"
        >
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

          {/* quick radial flash on entry */}
          <motion.div
            initial={{ opacity: 0.8, scale: 0.3 }}
            animate={{ opacity: 0, scale: 2.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute h-72 w-72 rounded-full bg-purple-400/40 blur-3xl"
          />

          <div className="relative flex flex-col items-center gap-4">
            {/* logo: snappy overshoot zoom-in */}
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

              {/* light sweep across the logo */}
              <motion.div
                initial={{ x: "-120%" }}
                animate={{ x: "120%" }}
                transition={{ delay: 0.45, duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent mix-blend-overlay"
                style={{ clipPath: "inset(0)" }}
              />
            </motion.div>

            {/* brand name: quick snap in right after the sweep */}
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.15em" }}
              transition={{ delay: 0.5, duration: 0.35, ease: "easeOut" }}
              className="font-display text-white font-semibold uppercase text-sm"
            >
              Soft-Technix
            </motion.span>

            {/* slogan, fast fade */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.3 }}
              className="text-purple-300/80 tracking-[0.25em] uppercase text-xs"
            >
              Revolution is here
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
