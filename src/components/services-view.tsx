"use client";

import { services } from "@/lib/site";
import { PageHero, SectionHeader, CtaBand } from "@/components/ui";
import { Icon, CheckCircle2, ArrowRight } from "@/components/icons";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal, Stagger, staggerItem } from "@/components/motion";

export function ServicesView() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={
          <>
            One partner for{" "}
            <span className="text-[var(--accent)]">every critical system.</span>
          </>
        }
        description="We design, deploy, and maintain IT infrastructure and ELV solutions that protect people, connect teams, and keep operations running smoothly."
        primaryCta={{ label: "Request a Consultation", href: "/contact" }}
      />

      <section className="section-pad border-b border-[var(--line)]">
        <div className="container-wrap">
          <Reveal>
            <SectionHeader
              title="Built for security, performance, and uptime."
              description="Each solution is designed for your site and integrated with the rest of your infrastructure."
            />
          </Reveal>
          <Stagger className="mt-14 grid gap-6 lg:grid-cols-2">
            {services.map((s) => (
              <motion.article
                id={s.slug}
                key={s.slug}
                variants={staggerItem}
                className="card-premium p-7 md:p-8 scroll-mt-24"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--bg)] text-[var(--accent)]">
                      <Icon name={s.icon} size={20} />
                    </div>
                    <h2 className="mt-5 font-display text-xl tracking-wide text-[var(--text)]">
                      {s.title}
                    </h2>
                  </div>
                  <span className="hidden font-mono text-xs text-[var(--muted)] md:block">
                    /{s.slug}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  {s.description}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                      <span className="text-sm text-[var(--muted-strong)]">{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--line)] pt-5">
                  <Link
                    href={`/contact?service=${encodeURIComponent(s.title)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] rounded-sm"
                  >
                    Get a quote for this <ArrowRight size={14} />
                  </Link>
                  <Link
                    href="/case-studies"
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                  >
                    Related case studies <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--line)] bg-[var(--bg-elev)]/30">
        <div className="container-wrap">
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <SectionHeader
                title="From one system to a full turnkey project."
                description="We support single-site deployments and multi-site rollouts, with design, integration, and long-term maintenance."
              />
            </Reveal>
            <Stagger className="grid gap-4 sm:grid-cols-2">
              {[
                { title: "New installations", text: "End-to-end system design and deployment for new sites and facilities." },
                { title: "Upgrades & migration", text: "Modernize legacy CCTV, fire, or network systems with minimal disruption." },
                { title: "Turnkey ELV projects", text: "Integrated multi-system delivery with one accountable team." },
                { title: "AMC & managed support", text: "Preventive maintenance and responsive support after handover." },
              ].map((m) => (
                <motion.div key={m.title} variants={staggerItem} className="card-premium p-5">
                  <h3 className="text-sm font-semibold text-[var(--text)]">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{m.text}</p>
                </motion.div>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure which solution fits your site?"
        description="Tell us about your environment. We will assess your needs and recommend the right systems."
        primary={{ label: "Request a Consultation", href: "/contact" }}
      />
    </>
  );
}
