"use client";

import { useState } from "react";
import { partnerGroups } from "@/lib/site";
import { PageHero, SectionHeader, CtaBand } from "@/components/ui";
import { Reveal, Stagger, staggerItem } from "@/components/motion";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight } from "@/components/icons";
import Link from "next/link";

export function PartnersView() {
  const [active, setActive] = useState<string>(partnerGroups[0].category);
  const group = partnerGroups.find((g) => g.category === active) ?? partnerGroups[0];

  return (
    <>
      <PageHero
        eyebrow="Our partners"
        title={
          <>
            Trusted global brands.{" "}
            <span className="text-[var(--accent)]">Delivered locally.</span>
          </>
        }
        description="We work with leading OEMs across surveillance, fire safety, networking, access control, storage, and automation to deliver systems you can depend on."
        primaryCta={{ label: "Request a Consultation", href: "/contact" }}
      />

      {/* BRAND WALL */}
      <section className="border-b border-[var(--line)] py-12">
        <div className="container-wrap">
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {partnerGroups
              .flatMap((g) => g.partners)
              .map((p) => (
                <div
                  key={p.name}
                  className="flex h-16 items-center justify-center rounded-lg border border-[var(--line)] bg-white px-5"
                >
                  <span className="font-display text-sm tracking-wide text-[var(--muted)]">
                    {p.name}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER + TILES */}
      <section className="section-pad border-b border-[var(--line)]">
        <div className="container-wrap">
          <Reveal>
            <SectionHeader
              title="Technology partners across every solution area."
              description="Our partnerships let us source the right product for your requirement, backed by manufacturer support and warranty."
            />
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-2">
            {partnerGroups.map((g) => (
              <button
                key={g.category}
                type="button"
                onClick={() => setActive(g.category)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  active === g.category
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : "border-[var(--line)] bg-[var(--bg-elev)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]"
                }`}
              >
                {g.category}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
              className="mt-8"
            >
              <p className="mb-6 text-sm text-[var(--muted)]">{group.description}</p>
              <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.partners.map((p) => (
                  <motion.div
                    key={p.name}
                    variants={staggerItem}
                    className="card group relative overflow-hidden p-6"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] font-display text-base tracking-wide text-[var(--accent)]">
                        {p.name
                          .split(" ")
                          .map((w) => w[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-lg tracking-wide text-[var(--text)]">
                          {p.name}
                        </p>
                        <p className="mt-1 text-xs text-[var(--muted)]">{p.note}</p>
                      </div>
                    </div>
                    <div className="mt-5 flex items-center gap-2 text-xs text-[var(--accent)] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <CheckCircle2 size={14} />
                      <span>Manufacturer-backed support</span>
                    </div>
                  </motion.div>
                ))}
              </Stagger>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* WHY PARTNERS MATTER */}
      <section className="section-pad border-b border-[var(--line)] bg-[var(--bg-elev)]/30">
        <div className="container-wrap grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeader
              title="The right OEM makes the difference."
              description="We do not push one brand. We match the product to your site, budget, and support needs, then back it with manufacturer warranty and our own AMC."
            />
            <ul className="mt-8 space-y-3">
              {[
                "Manufacturer warranty on every product",
                "Genuine parts and firmware support",
                "Multi-brand flexibility to fit your budget",
                "One accountable team for supply and service",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <span className="text-sm text-[var(--muted-strong)]">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card-premium p-8">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
                Need a specific brand?
              </p>
              <h3 className="mt-3 font-display text-2xl tracking-wide text-[var(--text)]">
                We can source and integrate it.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                Tell us the brand or product you prefer. We will check availability, compatibility, and support terms, then propose the right approach.
              </p>
              <Link href="/contact" className="btn-primary mt-6">
                Request a Consultation <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Need a specific brand or product?"
        description="We can source and integrate the right technology for your site requirement."
        primary={{ label: "Request a Consultation", href: "/contact" }}
      />
    </>
  );
}