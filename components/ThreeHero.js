"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// Signature hero piece: a wireframe icosahedron built from the site's own
// service icons metaphor — a faceted "core" that tilts toward the cursor,
// standing in for software architecture assembled from many small parts.
export default function ThreeHero() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const coreGeo = new THREE.IcosahedronGeometry(1.7, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xad50eb,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    const innerGeo = new THREE.IcosahedronGeometry(1.15, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x4fd8c8,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    group.add(inner);

    // Orbiting nodes = the disciplines Softtechnix works across
    const nodeCount = 6;
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      const nodeGeo = new THREE.SphereGeometry(0.06, 12, 12);
      const nodeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      const angle = (i / nodeCount) * Math.PI * 2;
      node.userData.angle = angle;
      node.userData.radius = 2.6;
      node.userData.speed = 0.004 + i * 0.0006;
      group.add(node);
      nodes.push(node);
    }

    let targetX = 0;
    let targetY = 0;
    const handlePointerMove = (e) => {
      const rect = mount.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = x * 0.6;
      targetY = y * 0.6;
    };
    window.addEventListener("pointermove", handlePointerMove);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frameId;
    const animate = () => {
      core.rotation.y += 0.0025;
      core.rotation.x += 0.0012;
      inner.rotation.y -= 0.003;
      inner.rotation.x -= 0.0015;

      nodes.forEach((node) => {
        node.userData.angle += node.userData.speed;
        node.position.x = Math.cos(node.userData.angle) * node.userData.radius;
        node.position.z = Math.sin(node.userData.angle) * node.userData.radius;
        node.position.y = Math.sin(node.userData.angle * 1.5) * 0.6;
      });

      group.rotation.y += (targetX - group.rotation.y) * 0.03;
      group.rotation.x += (-targetY - group.rotation.x) * 0.03;

      renderer.render(scene, camera);
      if (!reduceMotion) frameId = requestAnimationFrame(animate);
    };
    animate();
    if (reduceMotion) renderer.render(scene, camera);

    const handleResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      coreGeo.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="w-full h-[320px] lg:h-[480px]" />;
}
