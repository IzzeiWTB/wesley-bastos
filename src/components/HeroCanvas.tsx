"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function drawHeroFallback(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = (canvas.width = canvas.parentElement?.clientWidth || 1200);
  const h = (canvas.height = canvas.parentElement?.clientHeight || 760);
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(0, 240, 255, 0.3)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(w * 0.72, h * 0.48, 170, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255, 77, 26, 0.35)";
  ctx.beginPath();
  ctx.ellipse(w * 0.72, h * 0.48, 240, 88, 0.45, 0, Math.PI * 2);
  ctx.stroke();
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
      camera.position.set(0, 0, 11);

      const group = new THREE.Group();
      group.position.set(2.4, 0.1, 0);
      scene.add(group);

      const outerGeo = new THREE.IcosahedronGeometry(2.35, 1);
      const outerMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        wireframe: true,
        transparent: true,
        opacity: 0.38
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      group.add(outerMesh);

      const innerGeo = new THREE.OctahedronGeometry(1.22, 0);
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0xff4d1a,
        wireframe: true,
        transparent: true,
        opacity: 0.72
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      group.add(innerMesh);

      const ringGeo1 = new THREE.TorusGeometry(3.25, 0.025, 12, 96);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.48
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.set(Math.PI * 0.36, 0.4, 0);
      group.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(3.85, 0.018, 12, 96);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xff4d1a,
        transparent: true,
        opacity: 0.38
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.set(-Math.PI * 0.28, -0.5, 0.2);
      group.add(ring2);

      const count = 550;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 24;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 2;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const starMat = new THREE.PointsMaterial({
        color: 0x8be9fd,
        size: 0.055,
        transparent: true,
        opacity: 0.65
      });
      const stars = new THREE.Points(starGeo, starMat);
      scene.add(stars);

      let targetX = 0;
      let targetY = 0;
      let scrollFactor = 0;

      const resize = () => {
        const parent = canvas.parentElement;
        const w = parent ? parent.clientWidth : window.innerWidth;
        const h = parent ? parent.clientHeight : window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / Math.max(h, 1);
        camera.updateProjectionMatrix();
        group.position.x = w < 900 ? 0 : 2.3;
      };

      const onPointerMove = (e: PointerEvent) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 0.65;
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.45;
      };

      const onScroll = () => {
        scrollFactor = Math.min(window.scrollY / 900, 1);
      };

      resize();
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("scroll", onScroll, { passive: true });

      const renderLoop = () => {
        if (disposed) return;
        if (!reducedMotion) {
          outerMesh.rotation.y += 0.0032;
          outerMesh.rotation.x += 0.0014;
          innerMesh.rotation.y -= 0.0052;
          ring1.rotation.z += 0.0022;
          ring2.rotation.z -= 0.0018;
          stars.rotation.y += 0.0005;
        }
        camera.position.x += (targetX - camera.position.x) * 0.05;
        camera.position.y += (-targetY - camera.position.y) * 0.05;
        camera.position.z = 11 - scrollFactor * 1.4;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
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
        window.removeEventListener("scroll", onScroll);
        outerGeo.dispose();
        outerMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
        ringGeo1.dispose();
        ringMat1.dispose();
        ringGeo2.dispose();
        ringMat2.dispose();
        starGeo.dispose();
        starMat.dispose();
        renderer.dispose();
      };
    } catch {
      drawHeroFallback(canvas);
      return undefined;
    }
  }, []);

  return <canvas ref={canvasRef} id="hero-canvas" aria-hidden="true" />;
}
