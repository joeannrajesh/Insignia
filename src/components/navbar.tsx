"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { navLinks } from "@/lib/site";
import { Menu, X, ArrowRight } from "@/components/icons";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-white/80 backdrop-blur-xl shadow-[var(--shadow-sm)]">
      <div className="container-wrap flex h-16 items-center justify-between md:h-18">
        <Link href="/" className="group flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Insignia Inventive Solutions"
            width={36}
            height={36}
            className="h-9 w-9 rounded-md object-contain"
            sizes="36px"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight text-[var(--text)]">
              INSIGNIA
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--muted)]">
              Inventive Solutions
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  active
                    ? "bg-[var(--primary)] text-white shadow-[var(--shadow-sm)]"
                    : "text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--bg-elev-2)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className="btn-primary">
            Request a Consultation <ArrowRight size={16} />
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--line)] text-[var(--text)]"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            id="mobile-menu"
            className="overflow-hidden border-t border-[var(--line)] bg-white lg:hidden"
          >
            <div className="container-wrap flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 text-sm font-medium text-[var(--muted)] hover:bg-[var(--bg-elev-2)] hover:text-[var(--text)]"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-2 justify-center">
                Get a Quote <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
