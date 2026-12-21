"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { Lens } from "@/data/portfolio";

function drawFieldFallback(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = (canvas.width = canvas.parentElement?.clientWidth || 1200);
  const h = (canvas.height = canvas.parentElement?.clientHeight || 720);
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(16, 185, 129, 0.22)";
  ctx.lineWidth = 1;
  for (let y = h * 0.3; y < h * 0.9; y += 26) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 40) {
      const wave = Math.sin(x * 0.008 + y * 0.02) * 14;
      if (x === 0) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
}

export function HeroField3D({ lens }: { lens: Lens }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lensRef = useRef<Lens>(lens);
  lensRef.current = lens;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;
    let disposed = false;

    try {
      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 720 ? 1.5 : 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
      camera.position.set(0, 2.4, 9.5);

      const cols = 38;
      const rows = 24;
      const spacing = 0.55;
      const count = cols * rows;
      const positions = new Float32Array(count * 3);
      let idx = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          positions[idx * 3] = (c - cols / 2) * spacing;
          positions[idx * 3 + 1] = 0;
          positions[idx * 3 + 2] = (r - rows / 2) * spacing;
          idx++;
        }
      }

      const fieldGeo = new THREE.BufferGeometry();
      fieldGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const fieldMat = new THREE.PointsMaterial({
        color: 0x10b981,
        size: 0.065,
        transparent: true,
        opacity: 0.55
      });
      const fieldPoints = new THREE.Points(fieldGeo, fieldMat);
      fieldPoints.position.set(0, -1.1, -1.2);
      scene.add(fieldPoints);

      const gridGeo = new THREE.PlaneGeometry(20, 12, 26, 16);
      gridGeo.rotateX(-Math.PI / 2.25);
      const gridMat = new THREE.MeshBasicMaterial({
        color: 0x10b981,
        wireframe: true,
        transparent: true,
        opacity: 0.11
      });
      const gridMesh = new THREE.Mesh(gridGeo, gridMat);
      gridMesh.position.set(0, -1.35, -1.8);
      scene.add(gridMesh);

      let targetX = 0;
      let targetY = 0;

      const resize = () => {
        const parent = canvas.parentElement;
        const w = parent ? parent.clientWidth : window.innerWidth;
        const h = parent ? parent.clientHeight : window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / Math.max(h, 1);
        camera.updateProjectionMatrix();
      };

      const onPointerMove = (e: PointerEvent) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 0.9;
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.45;
      };

      resize();
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onPointerMove);

      let t = 0;
      const renderLoop = () => {
        if (disposed) return;
        const isClient = lensRef.current === "client";
        fieldMat.color.setHex(isClient ? 0xf59e0b : 0x10b981);
        gridMat.color.setHex(isClient ? 0xf59e0b : 0x10b981);

        if (!reducedMotion) {
          t += 0.018;
          const posAttr = fieldGeo.getAttribute("position") as THREE.BufferAttribute;
          const arr = posAttr.array as Float32Array;
          for (let i = 0; i < count; i++) {
            const x = arr[i * 3];
            const z = arr[i * 3 + 2];
            arr[i * 3 + 1] =
              Math.sin(x * 0.55 + t) * 0.28 + Math.cos(z * 0.5 + t * 0.8) * 0.24;
          }
          posAttr.needsUpdate = true;
          gridMesh.rotation.z = Math.sin(t * 0.2) * 0.04;
        }

        camera.position.x += (targetX - camera.position.x) * 0.05;
        camera.position.y += (2.4 - targetY - camera.position.y) * 0.05;
        camera.lookAt(0, -0.4, -1.5);
        if (!document.hidden) renderer.render(scene, camera);

        if (!reducedMotion) {
          frameId = requestAnimationFrame(renderLoop);
        }
      };

      renderLoop();

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
        fieldGeo.dispose();
        fieldMat.dispose();
        gridGeo.dispose();
        gridMat.dispose();
        renderer.dispose();
      };
    } catch {
      drawFieldFallback(canvas);
      return undefined;
    }
  }, []);

  return <canvas ref={canvasRef} className="hero-field-canvas" aria-hidden="true" />;
}
