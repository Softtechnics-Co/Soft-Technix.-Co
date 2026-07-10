"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";

const BRAND_WORDS = ["Soft", "-", "Technix"];

export default function SplashScreen() {
  const [show, setShow] = useState(false);
  const canvasRef = useRef(null);

  // session gate
  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("softtechnix-splash-shown");
    if (alreadyShown) return;

    setShow(true);
    sessionStorage.setItem("softtechnix-splash-shown", "1");
    const timer = setTimeout(() => setShow(false), 3200);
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

    const count = 500;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 60;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.18,
      transparent: true,
      opacity: 0.5,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let frameId;
    const animate = () => {
      points.rotation.y += 0.0009;
      points.rotation.x += 0.0004;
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
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink overflow-hidden"
        >
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.35, 0.15], scale: [0.6, 1.4, 1.2] }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="absolute h-64 w-64 rounded-full bg-white/20 blur-3xl"
          />

          <div className="relative flex flex-col items-center gap-5">
            {/* step 1: logo zoom in */}
            <motion.div
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
              >
                <Image
                  src="/logo.svg"
                  alt="Soft-Technix"
                  width={80}
                  height={110}
                  className="h-20 w-auto"
                  priority
                />
              </motion.div>
            </motion.div>

            {/* step 2: brand name, word by word */}
            <div className="flex items-baseline gap-1">
              {BRAND_WORDS.map((word, i) => (
                <motion.span
                  key={word + i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.18, duration: 0.4 }}
                  className="font-display text-white font-semibold tracking-wide uppercase text-sm"
                >
                  {word}
                </motion.span>
              ))}
            </div>

            {/* step 3: slogan */}
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.6 }}
              className="text-white/70 tracking-[0.2em] uppercase text-xs"
            >
              Revolution is here
            </motion.span>

            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 48, opacity: 1 }}
              transition={{ delay: 2.2, duration: 0.5, ease: "easeOut" }}
              className="h-[2px] bg-white/40 rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
