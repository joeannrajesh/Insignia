"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

export default function MotionBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (resolvedTheme !== "dark") return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();
    let visible = true;

    const folds = 6;
    const hues = ["79, 140, 255", "45, 212, 191", "245, 158, 11"];
    const state = Array.from({ length: folds }, (_, i) => ({
      phase: Math.random() * Math.PI * 2,
      speed: 0.05 + Math.random() * 0.08,
      x: (i + 0.5) / folds,
      width: 0.08 + Math.random() * 0.12,
      hue: hues[i % hues.length],
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const base = ctx.createLinearGradient(0, 0, 0, height);
      base.addColorStop(0, "rgba(6,11,24,1)");
      base.addColorStop(1, "rgba(10,16,32,1)");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "screen";
      for (const f of state) {
        const x = f.x * width;
        const w = f.width * width;
        const g = ctx.createLinearGradient(x - w, 0, x + w, 0);
        g.addColorStop(0, "rgba(0,0,0,0)");
        g.addColorStop(0.5, `rgba(${f.hue},0.12)`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.globalAlpha = 0.6;
        ctx.fillRect(x - w, 0, w * 2, height);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      const glow = ctx.createRadialGradient(width * 0.85, height * 0.9, 0, width * 0.85, height * 0.9, width * 0.6);
      glow.addColorStop(0, "rgba(79,140,255,0.18)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
    };

    const draw = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      ctx.clearRect(0, 0, width, height);

      const base = ctx.createLinearGradient(0, 0, 0, height);
      base.addColorStop(0, "#060b18");
      base.addColorStop(1, "#0a1020");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "screen";
      for (const f of state) {
        if (!reduced) f.phase += f.speed * dt;
        const sway = Math.sin(f.phase) * 0.06;
        const x = (f.x + sway) * width;
        const w = f.width * width;
        const g = ctx.createLinearGradient(x - w, 0, x + w, 0);
        g.addColorStop(0, "rgba(0,0,0,0)");
        g.addColorStop(0.5, `rgba(${f.hue},0.16)`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.globalAlpha = 0.7;
        ctx.fillRect(x - w, 0, w * 2, height);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      const fade = ctx.createLinearGradient(0, 0, 0, height);
      fade.addColorStop(0, "rgba(6,11,24,0.55)");
      fade.addColorStop(0.5, "rgba(6,11,24,0.15)");
      fade.addColorStop(1, "rgba(6,11,24,0)");
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(width * 0.85, height * 0.9, 0, width * 0.85, height * 0.9, width * 0.7);
      glow.addColorStop(0, "rgba(79,140,255,0.22)");
      glow.addColorStop(0.5, "rgba(79,140,255,0.06)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const glow2 = ctx.createRadialGradient(width * 0.15, height * 0.85, 0, width * 0.15, height * 0.85, width * 0.5);
      glow2.addColorStop(0, "rgba(45,212,191,0.10)");
      glow2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, width, height);

      const glow3 = ctx.createRadialGradient(width * 0.5, height * 0.15, 0, width * 0.5, height * 0.15, width * 0.35);
      glow3.addColorStop(0, "rgba(245,158,11,0.06)");
      glow3.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow3;
      ctx.fillRect(0, 0, width, height);

      if (!reduced && visible && !document.hidden) {
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !reduced) {
          last = performance.now();
          raf = requestAnimationFrame(draw);
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
          if (!visible) drawStatic();
        }
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    const onVis = () => {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else if (visible && !reduced) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", onVis);

    if (reduced) {
      drawStatic();
    } else {
      last = performance.now();
      raf = requestAnimationFrame(draw);
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, [mounted, resolvedTheme]);

  if (!mounted || resolvedTheme !== "dark") return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}