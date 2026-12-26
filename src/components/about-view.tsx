"use client";

import { processSteps } from "@/lib/site";
import { PageHero, SectionHeader, CtaBand } from "@/components/ui";
import { Icon, CheckCircle2 } from "@/components/icons";
import { motion } from "framer-motion";
import { Reveal, Stagger, staggerItem } from "@/components/motion";


const values = [
  { icon: "shield-check", title: "Safety first", text: "We design systems that protect people and assets, with clear testing and maintenance in mind." },
  { icon: "zap", title: "Reliable performance", text: "Our solutions are built for uptime. We choose products and methods that hold up in real conditions." },
  { icon: "globe", title: "Scalable design", text: "We plan for growth so your infrastructure can expand without starting over." },
  { icon: "award", title: "Accountable delivery", text: "Clear scope, clean execution, and support you can count on after handover." },
];

const stats = [
  { value: "2016", label: "Year established" },
  { value: "8", label: "Core solution areas" },
  { value: "2", label: "Offices (Kochi, Thrissur)" },
  { value: "39", label: "Technology brand partners" },
];

export function AboutView() {
  return (
    <>
      <PageHero
        eyebrow="About Insignia"
        title={
          <>
            IT and ELV systems that work{" "}
            <span className="text-[var(--accent)]">behind the scenes.</span>
          </>
        }
        description="Insignia Inventive Solutions is a trusted IT infrastructure and ELV solutions provider based in Kochi, Kerala. We design, install, and maintain security, networking, and automation systems for mission-critical environments."
        primaryCta={{ label: "Request a Consultation", href: "/contact" }}
        secondaryCta={{ label: "View services", href: "/services" }}
      />

      <section className="section-pad border-b border-[var(--line)]">
        <div className="container-wrap grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <SectionHeader
              title="Engineering-driven. Customer-first."
              description="Established in 2016 and headquartered in Kochi, Kerala, we serve clients across Kerala, Karnataka, and Tamil Nadu. Our skilled engineering team delivers compliant, reliable, and future-ready technology solutions for mission-critical environments."
            />
            <p className="body-lg mt-6">
              We combine deep engineering expertise with strategic partnerships
              across global security and networking brands. Our turnkey execution
              approach covers everything from site study and system design to
              installation, monitoring, maintenance, and support across Kerala, Karnataka, and Tamil Nadu.
            </p>
            <p className="body-lg mt-4">
              Our operational presence includes Valapad, Thrissur, and our
              corporate office in Kochi, supporting projects across banks,
              enterprises, hospitals, schools, and commercial facilities.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <motion.div key={s.label} variants={staggerItem} className="card-premium p-6">
                <div className="font-display text-3xl tracking-wide text-[var(--accent)] md:text-4xl">
                  {s.value}
                </div>
                <div className="mt-2 text-sm text-[var(--muted)]">{s.label}</div>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--line)] bg-[var(--bg-elev)]/30">
        <div className="container-wrap">
          <Reveal>
            <SectionHeader
              title="Design, integrate, and maintain."
              description="We deliver end-to-end IT infrastructure and ELV systems that enhance security, connectivity, and operational efficiency."
              align="center"
            />
          </Reveal>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              "IT Infrastructure & Enterprise Networking",
              "IP & Analog CCTV Surveillance",
              "Fire Detection & Suppression",
              "Access Control & Biometric Solutions",
              "IP & Non-IP Burglar Alarms",
              "Intelligent ATM Monitoring",
              "EPABX & VoIP Communication",
              "Data Centre & Structured Cabling",
              "Managed Services & AMC Support",
              "Turnkey Project Execution",
              "System Integration",
              "Remote Monitoring & Support",
            ].map((item) => (
              <motion.div key={item} variants={staggerItem} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                <span className="text-sm text-[var(--muted-strong)]">{item}</span>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--line)]">
        <div className="container-wrap">
          <Reveal>
            <SectionHeader
              title="Why businesses trust us."
              description="We combine engineering depth, trusted technology partnerships, and a customer-first execution model."
              align="center"
            />
          </Reveal>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <motion.div key={v.title} variants={staggerItem} className="card-premium p-6">
                <Icon name={v.icon} size={22} className="text-[var(--accent)]" />
                <h3 className="mt-4 font-display text-lg tracking-wide text-[var(--text)]">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {v.text}
                </p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--line)] bg-[var(--bg-elev)]/30">
        <div className="container-wrap">
          <Reveal>
            <SectionHeader
              title="A clear path from requirement to support."
              description="Our process keeps projects predictable and systems reliable."
              align="center"
            />
          </Reveal>
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((p) => (
              <motion.div key={p.step} variants={staggerItem} className="card-premium p-6">
                <span className="font-mono text-xs text-[var(--accent)]">{p.step}</span>
                <h3 className="mt-3 font-display text-lg tracking-wide text-[var(--text)]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {p.description}
                </p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title="Let us design the right solution for your site."
        description="Share your requirements and our engineering team will recommend the right IT and ELV approach."
        primary={{ label: "Request a Consultation", href: "/contact" }}
        secondary={{ label: "View services", href: "/services" }}
      />
    </>
  );
}
