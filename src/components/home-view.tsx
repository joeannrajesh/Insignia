"use client";

import Link from "next/link";
import { site, services, sectors, processSteps } from "@/lib/site";
import { CtaBand, SectionHeader } from "@/components/ui";
import { Icon, ArrowRight, ArrowUpRight, ShieldCheck, CheckCircle2 } from "@/components/icons";
import { motion } from "framer-motion";
import { Reveal, Stagger, staggerItem, HoverLift } from "@/components/motion";

const highlights = ["CCTV & Surveillance", "Fire Detection & Suppression", "Access Control", "Enterprise Networking", "Intelligent ATM Monitoring"];
const stats = [
  { value: "10+", label: "Years of experience" },
  { value: "8", label: "Core solution areas" },
  { value: "39", label: "Technology brand partners" },
  { value: "3", label: "Core regions served" },
];
const faqs = [
  { q: "How much does a CCTV installation cost?", a: "Cost depends on camera count, resolution, storage days, and site conditions. We provide a free site assessment and a clear quote before work starts." },
  { q: "How long does installation take?", a: "Small sites take 1 to 3 days. Larger projects are scheduled in phases, usually 1 to 4 weeks depending on scope." },
  { q: "Which areas do you serve?", a: "We are based in Kochi and Thrissur. We serve projects across Kerala, Karnataka, and Tamil Nadu. Contact us to confirm your location." },
  { q: "Can I view cameras on my phone?", a: "Yes. We set up secure remote viewing on mobile and desktop, with user-level access control." },
  { q: "Do the cameras work at night?", a: "Yes. We install IR and low-light cameras for clear night vision." },
  { q: "How many days of recording will I get?", a: "Typically 30 to 45 days, depending on camera count, resolution, and your retention needs. We size storage to your requirement." },
  { q: "Do you provide warranty and AMC support?", a: "Yes. Products carry manufacturer warranty. We provide installation warranty and optional AMC for ongoing support." },
  { q: "Which brands do you install?", a: "We install and support trusted brands such as Hikvision, Dahua, Bosch, Axis, Honeywell, and Cisco, based on your budget and requirement." },
];

export function HomeView() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <div className="dot-bg absolute inset-0 opacity-50" />
        <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[var(--primary)]/12 blur-[160px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[var(--accent)]/10 blur-[140px]" />

        <div className="container-wrap relative grid gap-12 py-24 md:py-32 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <span className="eyebrow">IT Infrastructure & ELV Systems</span>
            <h1 className="heading-xl mt-7 text-balance">
              Build secure, connected{" "}
              <span className="gradient-text">operations.</span>
            </h1>
            <p className="body-lg mt-7 max-w-2xl">
              Insignia Inventive Solutions designs, installs, and maintains IT
              infrastructure and ELV systems for banks, enterprises, hospitals,
              and institutions across Kerala, Karnataka, and Tamil Nadu. From CCTV to fire safety to
              intelligent ATM monitoring — we make your critical systems work
              together.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn-primary">
                Request a Consultation <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="btn-secondary">Explore Services</Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2">
              {highlights.map((h) => (
                <span key={h} className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  {h}
                </span>
              ))}
            </div>
          </div>

          <Reveal>
            <div className="glass-strong rounded-3xl p-7 md:p-9">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                <ShieldCheck size={16} className="text-[var(--primary)]" />
                Trusted delivery
              </div>
              <div className="mt-7 space-y-5">
                {[
                  { title: "End-to-end execution", text: "Design, installation, integration, monitoring, and AMC support under one team." },
                  { title: "Mission-critical focus", text: "Built for environments where uptime, safety, and compliance matter every day." },
                  { title: "Regional delivery", text: "Projects delivered across Kerala, Karnataka, and Tamil Nadu." },
                  { title: "CCTV ready for real sites", text: "HD/IP cameras, night vision, 30–45 day storage, mobile viewing, and AMC." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 border-t border-[var(--line)] pt-5 first:border-0 first:pt-0">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                    <div>
                      <p className="text-sm font-semibold text-[var(--text)]">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--bg)]/60 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Talk to our team</p>
                <a href={site.phoneHref} className="mt-1 block font-display text-2xl font-bold tracking-tight text-[var(--text)] transition-colors hover:text-[var(--primary)]">
                  {site.phone}
                </a>
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm text-[var(--primary)] hover:underline">
                  WhatsApp us <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-[var(--line)] bg-[var(--bg-elev-2)]/60">
        <div className="container-wrap grid grid-cols-2 gap-px bg-[var(--line)] md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white px-6 py-12 md:px-8">
              <div className="font-display text-4xl font-bold tracking-tight text-[var(--primary)] md:text-5xl">{s.value}</div>
              <div className="mt-2 text-sm text-[var(--muted)]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-pad border-b border-[var(--line)]">
        <div className="container-wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader eyebrow="What we do" title="Systems that protect, connect, and perform." description="We deliver integrated IT infrastructure and ELV solutions — designed for your site, installed with care, and supported for the long run." />
            <Link href="/services" className="btn-secondary shrink-0">All services <ArrowRight size={16} /></Link>
          </div>

          <Stagger className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((s, i) => (
              <motion.div key={s.slug} variants={staggerItem} custom={i}>
                <HoverLift>
                  <Link href={`/services/${s.slug}`} className="card-premium group block p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-white">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--primary-soft)] to-[var(--accent-soft)] text-[var(--primary)] transition-transform duration-300 group-hover:scale-110">
                      <Icon name={s.icon} size={22} />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[var(--text)]">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{s.short}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] transition-transform duration-200 group-hover:translate-x-1">
                      Learn more <ArrowUpRight size={14} />
                    </span>
                  </Link>
                </HoverLift>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CCTV PACKAGE */}
      <section className="section-pad border-b border-[var(--line)] bg-gradient-to-b from-white to-[var(--bg-elev-2)]">
        <div className="container-wrap">
          <SectionHeader title="CCTV that works day and night." description="For homes, shops, offices, banks, and campuses. We plan camera points, install cleanly, and set up viewing on your phone." />
          <Stagger className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              { title: "HD & IP cameras", text: "Clear video in day and low light. Indoor and outdoor options." },
              { title: "30–45 day recording", text: "Storage sized for your camera count and retention need." },
              { title: "Mobile viewing", text: "Secure remote view on phone and desktop with user access control." },
              { title: "Install + AMC", text: "Clean installation, handover, and optional yearly maintenance." },
            ].map((item) => (
              <motion.div key={item.title} variants={staggerItem}>
                <div className="card-premium p-6">
                  <h3 className="font-display text-lg font-bold tracking-tight text-[var(--text)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </Stagger>
          <Reveal delay={0.1} className="mt-9">
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Request a Consultation <ArrowRight size={16} /></Link>
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn-secondary">WhatsApp for CCTV quote <ArrowUpRight size={16} /></a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ABOUT / WHY + TIMELINE */}
      <section className="section-pad border-b border-[var(--line)]">
        <div className="container-wrap grid gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <Reveal>
            <SectionHeader title="Engineering-first. Reliable by design." description="Since 2016, Insignia Inventive Solutions has delivered security, networking, and automation systems for mission-critical environments. We combine practical engineering with trusted OEM products and dependable support." />
            <div className="mt-8 space-y-3">
              {["Turnkey delivery from site study to handover", "Certified engineers and proven OEM partnerships", "Customized solutions for your site and operations", "Responsive AMC and post-installation support"].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                  <span className="text-sm text-[var(--muted)]">{point}</span>
                </div>
              ))}
            </div>
            <Link href="/about" className="btn-secondary mt-9">About Insignia <ArrowRight size={16} /></Link>
          </Reveal>

          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted)] mb-7">How we work</p>
            <div className="space-y-6">
              {processSteps.map((p) => (
                <div key={p.step} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] font-mono text-xs font-bold text-white shadow-[var(--shadow-sm)]">
                    {p.step}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold tracking-tight text-[var(--text)]">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{p.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="section-pad border-b border-[var(--line)] bg-[var(--bg-elev-2)]/50">
        <div className="container-wrap">
          <SectionHeader title="Built for the environments that cannot fail." description="We deliver IT and ELV systems for sectors where safety, uptime, and control are non-negotiable." />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((s) => (
              <motion.div key={s.title} variants={staggerItem}>
                <div className="card-premium p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                    <Icon name={s.icon} size={20} />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold tracking-tight text-[var(--text)]">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{s.description}</p>
                </div>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="section-pad border-b border-[var(--line)] bg-[var(--bg-elev-2)]/50">
        <div className="container-wrap">
          <SectionHeader title="Powered by trusted global technology brands." description="We work with leading OEMs in surveillance, fire safety, networking, access control, and automation to deliver systems you can depend on." align="center" />
          <Stagger className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {["Hikvision", "Dahua", "Cisco", "Honeywell", "Dell", "Bosch", "Axis", "Ruckus", "NetApp", "Sophos", "CommScope", "Crestron"].map((name) => (
              <motion.div key={name} variants={staggerItem}>
                <div className="flex h-20 items-center justify-center rounded-2xl border border-[var(--line)] bg-white px-4 text-center transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]">
                  <span className="font-display text-base font-semibold tracking-tight text-[var(--muted)]">{name}</span>
                </div>
              </motion.div>
            ))}
          </Stagger>
          <div className="mt-9 text-center">
            <Link href="/partners" className="btn-secondary">View all partners <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad border-b border-[var(--line)]">
        <div className="container-wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeader title="Clear answers before we start." description="A few things clients usually ask before a site assessment or project discussion." />
          </div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="card-premium group overflow-hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left">
                  <span className="font-display text-base font-bold tracking-tight text-[var(--text)]">{f.q}</span>
                  <span className="shrink-0 text-[var(--primary)] transition-transform group-open:rotate-90">›</span>
                </summary>
                <p className="px-6 pb-5 text-sm leading-relaxed text-[var(--muted)]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to secure and connect your facility?"
        description="Tell us about your site. We will recommend the right IT and ELV solution for your needs. We reply fast on call and WhatsApp."
        primary={{ label: "Request a Consultation", href: "/contact" }}
        secondary={{ label: "WhatsApp us", href: site.whatsapp, external: true }}
      />
    </>
  );
}
