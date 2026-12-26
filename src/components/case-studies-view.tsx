"use client";

import Link from "next/link";
import { caseStudies } from "@/lib/site";
import { PageHero, CtaBand } from "@/components/ui";
import { CheckCircle2 } from "@/components/icons";
import { motion } from "framer-motion";
import { Stagger, staggerItem } from "@/components/motion";

const serviceSlugMap: Record<string, string> = {
  "Intelligent ATM Monitoring": "atm-monitoring",
  "Surveillance & CCTV": "cctv",
  "CCTV & Surveillance": "cctv",
  "IT Infrastructure & Networking": "networking",
  "IT Infrastructure": "networking",
  "Access Control": "access-control",
  "Access Control & Biometrics": "access-control",
  "Communication Systems": "communication",
  "Fire Detection & Suppression": "fire-safety",
  "BMS & Automation": "building-automation",
  "Building Management & Automation": "building-automation",
};

export function CaseStudiesView() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title={
          <>
            Real solutions for{" "}
            <span className="text-[var(--accent)]">real operational needs.</span>
          </>
        }
        description="Representative solution scenarios showing how we plan and deliver security, networking, and automation work across sectors. Each scenario is illustrative; real engagements are scoped to your site."
        primaryCta={{ label: "Request a Consultation", href: "/contact" }}
      />

      <section className="section-pad border-b border-[var(--line)]">
        <div className="container-wrap">
          <Stagger className="space-y-8">
            {caseStudies.map((c) => (
              <motion.article
                id={c.slug}
                key={c.slug}
                variants={staggerItem}
                className="card-premium scroll-mt-24 p-7 md:p-10"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                      {c.sector}
                    </span>
                    <span className="ml-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                      {c.location}
                    </span>
                    <h2 className="mt-3 font-display text-2xl tracking-wide text-[var(--text)] md:text-3xl">
                      {c.title}
                    </h2>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">
                      {c.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid gap-8 lg:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                      Challenge
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted-strong)]">
                      {c.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                      Solution
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {c.solution.map((s) => (
                        <li key={s} className="flex items-start gap-2.5 text-sm text-[var(--muted-strong)]">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                      Scale
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted-strong)]">{c.scale}</p>
                  </div>
                </div>

                <div className="mt-8 grid gap-8 lg:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                      Scale
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted-strong)]">{c.scale}</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                      Result
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted-strong)]">{c.result}</p>
                    <ul className="mt-3 space-y-2">
                      {c.outcomes.map((o) => (
                        <li key={o} className="flex items-start gap-2.5 text-sm text-[var(--muted-strong)]">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--tertiary)]" />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[var(--line)] pt-6">
                  <span className="font-mono text-xs text-[var(--muted)]">Services used:</span>
                  {c.servicesUsed.map((s) => {
                    const slug = serviceSlugMap[s];
                    const href = slug ? `/services/${slug}` : "/services";
                    return (
                      <Link
                        key={s}
                        href={href}
                        className="rounded-full border border-[var(--line)] px-3 py-1 text-[11px] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        {s}
                      </Link>
                    );
                  })}
                </div>
              </motion.article>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title="Have a similar requirement?"
        description="Share your site and challenges. We will propose the right IT and ELV approach."
        primary={{ label: "Request a Consultation", href: "/contact" }}
      />
    </>
  );
}
