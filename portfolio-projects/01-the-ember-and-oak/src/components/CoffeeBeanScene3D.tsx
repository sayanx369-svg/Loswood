"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive 3D roasted coffee bean medallion rendered with Three.js.
 * Renders an architectural SVG emblem initially and during reduced motion,
 * replacing it with a live WebGL canvas when available.
 */
export function CoffeeBeanScene3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 180;
    const height = container.clientHeight || 180;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, 4.4);

    // Warm studio espresso lighting
    const ambientLight = new THREE.AmbientLight(0xf4e9da, 0.55);
    scene.add(ambientLight);

    const amberKey = new THREE.DirectionalLight(0xc68b52, 2.4);
    amberKey.position.set(3, 3, 4);
    scene.add(amberKey);

    const rimLight = new THREE.PointLight(0xf4e9da, 1.4, 12);
    rimLight.position.set(-3, -1, 2);
    scene.add(rimLight);

    // Sculpted 3D roasted coffee bean group
    const beanGroup = new THREE.Group();

    const beanGeo = new THREE.SphereGeometry(1, 48, 36);
    beanGeo.scale(0.84, 1.18, 0.68);
    // Subtle crease indentation along front Z face
    const pos = beanGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      if (vz > 0) {
        const sCurve = Math.sin(vy * 2.1) * 0.08;
        const distToSeam = Math.abs(vx - sCurve);
        if (distToSeam < 0.22) {
          const depth = (1 - distToSeam / 0.22) * 0.24;
          pos.setZ(i, vz - depth);
        }
      }
    }
    beanGeo.computeVertexNormals();

    const beanMaterial = new THREE.MeshStandardMaterial({
      color: 0x3b2419,
      roughness: 0.42,
      metalness: 0.14,
    });
    const beanMesh = new THREE.Mesh(beanGeo, beanMaterial);
    beanGroup.add(beanMesh);

    // Burnished amber orbital ring framing the sculpted bean
    const ringGeo = new THREE.TorusGeometry(1.48, 0.015, 16, 96);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xc68b52,
      roughness: 0.3,
      metalness: 0.85,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.34;
    ringMesh.rotation.y = Math.PI * 0.16;
    beanGroup.add(ringMesh);

    scene.add(beanGroup);

    // Floating warm aroma dust motes
    const moteCount = 26;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const angle = (i / moteCount) * Math.PI * 2;
      const radius = 1.55 + (i % 3) * 0.24;
      motePositions[i * 3] = Math.cos(angle) * radius;
      motePositions[i * 3 + 1] = ((i % 7) - 3) * 0.45;
      motePositions[i * 3 + 2] = Math.sin(angle) * radius * 0.6;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(motePositions, 3)
    );
    const moteMat = new THREE.PointsMaterial({
      color: 0xc68b52,
      size: 0.045,
      transparent: true,
      opacity: 0.85,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    let targetRotX = 0.18;
    let targetRotY = -0.35;
    let frameId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotY = nx * 0.85;
      targetRotX = ny * 0.55;
    };

    container.addEventListener("pointermove", handlePointerMove);

    let tick = 0;
    const animate = () => {
      tick += 0.012;
      beanGroup.rotation.y += (targetRotY + tick * 0.45 - beanGroup.rotation.y) * 0.06;
      beanGroup.rotation.x += (targetRotX - beanGroup.rotation.x) * 0.06;
      beanGroup.position.y = Math.sin(tick * 1.3) * 0.05;
      motes.rotation.y = -tick * 0.25;
      renderer?.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };
    frameId = window.requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 180;
      const h = container.clientHeight || 180;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointermove", handlePointerMove);
      beanGeo.dispose();
      beanMaterial.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center">
      <div
        ref={mountRef}
        aria-label="Interactive 3D roasted specialty coffee bean"
        className="flex h-40 w-40 cursor-grab items-center justify-center rounded-full border border-[#C68B52]/30 bg-[#17120F]/70 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-sm active:cursor-grabbing sm:h-44 sm:w-44"
      >
        {
          <svg
            width="84"
            height="84"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M32 10C20 17 14 27 14 37C14 47 22 54 32 54C42 54 50 47 50 37C50 27 44 17 32 10Z"
              fill="#291C16"
              stroke="#C68B52"
              strokeWidth="2"
            />
            <path
              d="M32 14C28 24 36 39 32 50"
              stroke="#C68B52"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        }
      </div>
      <span className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#B9A895]">
        Interactive 3D Roast
      </span>
    </div>
  );
}
