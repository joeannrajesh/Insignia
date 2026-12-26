"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setMounted(true);
    try {
      if (sessionStorage.getItem("insignia-intro-seen") === "1") return;
    } catch {
      // ignore
    }
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 300 : 900;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(100, (elapsed / duration) * 100);
      setProgress(p);
      if (p < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          try {
            sessionStorage.setItem("insignia-intro-seen", "1");
          } catch {
            // ignore
          }
        }, reduced ? 100 : 400);
      }
    };
    raf = requestAnimationFrame(tick);
    // lock scroll
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prev;
    };
  }, [visible]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#060b18]"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-6">
            <span className="font-display text-3xl tracking-[0.3em] text-[var(--text)]">
              INSIGNIA
            </span>
            <div className="h-[2px] w-64 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-[var(--accent)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-mono text-xs tracking-[0.3em] text-[var(--muted)]">
              {Math.round(progress)}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}