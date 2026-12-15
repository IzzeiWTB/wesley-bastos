"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { TechNode } from "@/data/portfolio";

interface TechGlobe3DProps {
  items: TechNode[];
  selectedName: string;
  onSelect: (tech: TechNode) => void;
}

export function TechGlobe3D({ items, selectedName, onSelect }: TechGlobe3DProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const sphereVectors = useMemo(() => {
    const n = items.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return items.map((_, idx) => {
      const y = 1 - (idx / Math.max(1, n - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * idx;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;
      return new THREE.Vector3(x, y, z).multiplyScalar(2.35);
    });
  }, [items]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let useWebGL = true;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let globeGroup: THREE.Group | null = null;
    let sphereGeo: THREE.SphereGeometry | null = null;
    let sphereMat: THREE.MeshBasicMaterial | null = null;
    let eqGeo: THREE.TorusGeometry | null = null;
    let eqMat: THREE.MeshBasicMaterial | null = null;
    let dotGeo: THREE.BufferGeometry | null = null;
    let dotMat: THREE.PointsMaterial | null = null;

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
      camera.position.set(0, 0, 7.2);

      globeGroup = new THREE.Group();
      scene.add(globeGroup);

      sphereGeo = new THREE.SphereGeometry(2.15, 22, 16);
      sphereMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        wireframe: true,
        transparent: true,
        opacity: 0.22
      });
      globeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

      eqGeo = new THREE.TorusGeometry(2.38, 0.015, 8, 96);
      eqMat = new THREE.MeshBasicMaterial({
        color: 0xff4d1a,
        transparent: true,
        opacity: 0.45
      });
      const eqRing = new THREE.Mesh(eqGeo, eqMat);
      eqRing.rotation.x = Math.PI / 2;
      globeGroup.add(eqRing);

      const nodePositions = new Float32Array(sphereVectors.length * 3);
      sphereVectors.forEach((vec, i) => {
        nodePositions[i * 3] = vec.x;
        nodePositions[i * 3 + 1] = vec.y;
        nodePositions[i * 3 + 2] = vec.z;
      });
      dotGeo = new THREE.BufferGeometry();
      dotGeo.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
      dotMat = new THREE.PointsMaterial({ color: 0x00f0ff, size: 0.14 });
      globeGroup.add(new THREE.Points(dotGeo, dotMat));
    } catch {
      useWebGL = false;
    }

    let rotX = 0.22;
    let rotY = 0.35;
    let velX = 0;
    let velY = 0.0038;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let frameId = 0;
    let disposed = false;

    const resizeGlobe = () => {
      const w = stage.clientWidth || 520;
      const h = stage.clientHeight || 490;
      if (useWebGL && renderer && camera) {
        renderer.setSize(w, h, false);
        camera.aspect = w / Math.max(h, 1);
        camera.updateProjectionMatrix();
      } else {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("button")) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.006;
      velX = dy * 0.006;
      rotY += velY;
      rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
    };

    const onPointerUp = () => {
      dragging = false;
    };

    resizeGlobe();
    window.addEventListener("resize", resizeGlobe);
    stage.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const tempVec = new THREE.Vector3();
    const euler = new THREE.Euler();

    const tick = () => {
      if (disposed) return;
      if (!dragging && !reducedMotion) {
        rotY += velY;
        rotX += velX;
        velX *= 0.94;
        velY = velY * 0.96 + 0.0032 * 0.04;
      }

      const w = stage.clientWidth || 520;
      const h = stage.clientHeight || 490;

      if (useWebGL && renderer && scene && camera && globeGroup) {
        globeGroup.rotation.set(rotX, rotY, 0);
        renderer.render(scene, camera);

        sphereVectors.forEach((vec, idx) => {
          const btn = buttonRefs.current[idx];
          if (!btn || !camera || !globeGroup) return;
          tempVec.copy(vec).applyEuler(globeGroup.rotation).project(camera);
          const sx = (tempVec.x * 0.5 + 0.5) * w;
          const sy = (-tempVec.y * 0.5 + 0.5) * h;
          const depthNorm = Math.max(0.35, Math.min(1, 1 - (tempVec.z + 0.3) * 0.45));
          btn.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(0.78 + depthNorm * 0.24).toFixed(2)})`;
          btn.style.opacity = depthNorm.toFixed(2);
          btn.style.zIndex = String(Math.round(depthNorm * 20));
        });
      } else {
        euler.set(rotX, rotY, 0);
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, w, h);
          ctx.strokeStyle = "rgba(0, 240, 255, 0.25)";
          ctx.beginPath();
          ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.34, 0, Math.PI * 2);
          ctx.stroke();
        }
        sphereVectors.forEach((vec, idx) => {
          const btn = buttonRefs.current[idx];
          if (!btn) return;
          tempVec.copy(vec).applyEuler(euler);
          const scale = 200 / (6.8 - tempVec.z);
          const sx = w / 2 + tempVec.x * scale;
          const sy = h / 2 - tempVec.y * scale;
          const depthNorm = Math.max(0.38, Math.min(1, (tempVec.z + 2.5) / 5));
          btn.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
          btn.style.opacity = depthNorm.toFixed(2);
        });
      }

      if (!reducedMotion) {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resizeGlobe);
      stage.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      sphereGeo?.dispose();
      sphereMat?.dispose();
      eqGeo?.dispose();
      eqMat?.dispose();
      dotGeo?.dispose();
      dotMat?.dispose();
      renderer?.dispose();
    };
  }, [sphereVectors]);

  return (
    <div className="globe-stage" ref={stageRef}>
      <canvas ref={canvasRef} id="globe-canvas" aria-label="Globo 3D interativo de tecnologias" />
      <div className="globe-labels">
        {items.map((item, idx) => (
          <button
            key={item.name}
            ref={(el) => {
              buttonRefs.current[idx] = el;
            }}
            type="button"
            className={`globe-node-btn ${selectedName === item.name ? "is-selected" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(item);
            }}
          >
            {item.name}
          </button>
        ))}
      </div>
      <p className="globe-hint">Arraste para girar e clique em uma tecnologia</p>
    </div>
  );
}
