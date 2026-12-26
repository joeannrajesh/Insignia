"use client";

import { useEffect, useRef, useState } from "react";

export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    const container = containerRef.current;
    if (!container) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 900;
    if (isMobile) return;

    let disposed = false;
    let raf = 0;
    let renderer: import("three").WebGLRenderer | undefined;
    let scene: import("three").Scene | undefined;
    let camera: import("three").PerspectiveCamera | undefined;
    let onResize: (() => void) | undefined;
    let onVis: (() => void) | undefined;
    let io: IntersectionObserver | undefined;

    (async () => {
      const THREE = await import("three");
      if (disposed || !container) return;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 0, 18);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      const primary = 0x4f46e5;
      const secondary = 0x14b8a6;
      const tertiary = 0xa78bfa;

      // Soft central ring
      const ringGeo = new THREE.TorusGeometry(5.5, 0.035, 16, 120);
      const ringMat = new THREE.MeshBasicMaterial({ color: primary, transparent: true, opacity: 0.18 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2.6;
      ring.position.set(4, 0, -2);
      group.add(ring);

      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(3.8, 0.02, 16, 100),
        new THREE.MeshBasicMaterial({ color: secondary, transparent: true, opacity: 0.14 })
      );
      ring2.rotation.x = Math.PI / 2.2;
      ring2.rotation.y = 0.4;
      ring2.position.set(4, 0.2, -2);
      group.add(ring2);

      // Floating orbs
      const orbs: { mesh: import("three").Mesh; base: [number, number, number]; phase: number; amp: number }[] = [];
      const orbDefs = [
        { pos: [6, 2.5, -1], r: 0.9, color: primary, op: 0.08 },
        { pos: [2.5, -2.5, -3], r: 1.4, color: secondary, op: 0.06 },
        { pos: [-6, 1.5, -4], r: 1.8, color: tertiary, op: 0.05 },
        { pos: [-3, -3, -2], r: 0.7, color: primary, op: 0.07 },
        { pos: [7.5, -1.5, -5], r: 2.2, color: secondary, op: 0.04 },
      ];
      for (const d of orbDefs) {
        const m = new THREE.Mesh(
          new THREE.SphereGeometry(d.r, 32, 32),
          new THREE.MeshBasicMaterial({ color: d.color, transparent: true, opacity: d.op })
        );
        m.position.set(d.pos[0], d.pos[1], d.pos[2]);
        group.add(m);
        orbs.push({ mesh: m, base: [d.pos[0], d.pos[1], d.pos[2]], phase: Math.random() * Math.PI * 2, amp: 0.25 + Math.random() * 0.25 });
      }

      // Small particles
      const count = 80;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 36;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 18 - 6;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const pMat = new THREE.PointsMaterial({ color: primary, size: 0.04, transparent: true, opacity: 0.35, sizeAttenuation: true });
      const points = new THREE.Points(pGeo, pMat);
      group.add(points);

      let targetX = 0; let targetY = 0; let cx = 0; let cy = 0;
      const onPointer = (e: PointerEvent) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetY = nx * 0.08; targetX = ny * 0.05;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      onResize = () => {
        if (!camera || !renderer) return;
        const w = window.innerWidth, h = window.innerHeight;
        camera.aspect = w / h; camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      let visible = true;
      const start = performance.now();
      const renderFrame = () => {
        if (!renderer || !scene || !camera) return;
        const t = (performance.now() - start) / 1000;
        cx += (targetX - cx) * 0.02;
        cy += (targetY - cy) * 0.02;
        group.rotation.x = cx + 0.05;
        group.rotation.y = cy - 0.1;
        if (!reduced) {
          ring.rotation.z = t * 0.04;
          ring2.rotation.z = -t * 0.03;
          for (const o of orbs) {
            o.mesh.position.y = o.base[1] + Math.sin(t * 0.35 + o.phase) * o.amp;
            o.mesh.position.x = o.base[0] + Math.cos(t * 0.2 + o.phase) * o.amp * 0.4;
          }
          points.rotation.y = t * 0.01;
        }
        renderer.render(scene, camera);
      };

      const frame = () => {
        if (disposed) return;
        renderFrame();
        if (!reduced && visible && !document.hidden) raf = requestAnimationFrame(frame);
      };

      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (disposed) return;
        if (visible && !reduced && !document.hidden) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
        else { cancelAnimationFrame(raf); raf = 0; renderFrame(); }
      }, { threshold: 0 });
      io.observe(container);

      onVis = () => {
        if (disposed) return;
        if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
        else if (visible && !reduced) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
      };
      document.addEventListener("visibilitychange", onVis);

      renderFrame();
      if (!reduced) raf = requestAnimationFrame(frame);
      (container as HTMLDivElement & { __cleanup?: () => void }).__cleanup = () => window.removeEventListener("pointermove", onPointer);
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      if (onResize) window.removeEventListener("resize", onResize);
      if (onVis) document.removeEventListener("visibilitychange", onVis);
      if (io) io.disconnect();
      const c = container as HTMLDivElement & { __cleanup?: () => void };
      if (c.__cleanup) { c.__cleanup(); delete c.__cleanup; }
      if (renderer) {
        renderer.dispose();
        const dom = renderer.domElement;
        if (dom && dom.parentNode) dom.parentNode.removeChild(dom);
      }
      if (scene) {
        scene.traverse((obj) => {
          const mesh = obj as import("three").Mesh;
          if (mesh.geometry) mesh.geometry.dispose();
          const mat = mesh.material as import("three").Material | import("three").Material[] | undefined;
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose()); else if (mat) mat.dispose();
        });
      }
    };
  }, [mounted]);

  if (!mounted) return null;
  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
      style={{ opacity: 0.9 }}
    />
  );
}
