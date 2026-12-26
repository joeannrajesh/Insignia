"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { site } from "@/lib/site";
import { PageHero } from "@/components/ui";
import { Phone, Mail, MapPin, ArrowRight, CheckCircle2, ArrowUpRight } from "@/components/icons";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion";
import { TrackedLink } from "@/components/tracked-link";
import { trackEvent } from "@/lib/analytics";

const serviceOptions = [
  "Surveillance & CCTV",
  "Fire Detection & Suppression",
  "Access Control & Biometrics",
  "IT Infrastructure & Networking",
  "Intelligent ATM Monitoring",
  "Intrusion & Burglar Alarms",
  "Communication Systems",
  "Building Management & Automation",
  "Turnkey Project",
];

export function ContactView() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    siteType: "",
    cameraCount: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  useEffect(() => {
    const q = searchParams.get("service");
    if (!q) return;
    const match =
      serviceOptions.find((o) => o.toLowerCase() === q.toLowerCase()) ||
      serviceOptions.find(
        (o) =>
          o.toLowerCase().includes(q.toLowerCase()) ||
          q.toLowerCase().includes(o.toLowerCase())
      );
    if (match) setForm((prev) => ({ ...prev, service: match }));
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website: "" }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        trackEvent("form_submit", { form: "contact", service: form.service || "general" });
        setStatus("success");
        return;
      }
      // Fall back to mailto if the server cannot deliver.
      if (res.status === 503) {
        const subject = encodeURIComponent(
          `Enquiry from ${form.name || "website"} - ${form.service || "General"}`
        );
        const body = encodeURIComponent(
          `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nPhone: ${form.phone}\nService interest: ${form.service}\nSite type: ${form.siteType}\nCameras/points (approx.): ${form.cameraCount}\n\nMessage:\n${form.message}`
        );
        trackEvent("form_submit_fallback", { form: "contact", service: form.service || "general" });
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
        setStatus("success");
        return;
      }
      setStatus("error");
      setErrorMessage(data.error || "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again or email us directly.");
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={
          <>
            Let us build your{" "}
            <span className="text-[var(--accent)]">next system.</span>
          </>
        }
        description="Share your site requirements and our engineering team will get back to you with the right IT and ELV solution."
        primaryCta={{ label: "Call us", href: site.phoneHref }}
      />

      <section className="section-pad border-b border-[var(--line)]">
        <div className="container-wrap grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--accent)]">
                Reach us
              </div>
              <h2 className="heading-lg mt-5">We are here to help.</h2>
              <p className="body-lg mt-5">
                Call, email, or WhatsApp us. We usually reply within one business day.
              </p>
            </div>
            <div className="mt-8 space-y-5">
              <div className="card-premium flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--bg)] text-[var(--accent)]">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">Phone / WhatsApp</p>
                  <TrackedLink href={site.phoneHref} className="mt-1 block text-base font-semibold text-[var(--text)] hover:text-[var(--accent)]">
                    {site.phone}
                  </TrackedLink>
                  <TrackedLink href={site.whatsapp} params={{ location: "contact" }} className="mt-2 inline-flex items-center gap-1.5 text-sm text-[var(--accent)] hover:underline">
                    Chat on WhatsApp <ArrowUpRight size={14} />
                  </TrackedLink>
                </div>
              </div>
              <div className="card-premium flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--bg)] text-[var(--accent)]">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">Email</p>
                  <a href={site.emailHref} className="mt-1 block text-base font-semibold text-[var(--text)] hover:text-[var(--accent)]">
                    {site.email}
                  </a>
                </div>
              </div>
              <div className="card-premium flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--bg)] text-[var(--accent)]">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                    {site.address.corporate.label}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text)]">
                    {site.address.corporate.line1}
                    <br />
                    {site.address.corporate.line2}
                    <br />
                    {site.address.corporate.line3}
                  </p>
                  <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                    {site.address.branch.label}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text)]">
                    {site.address.branch.line1}, {site.address.branch.line2}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              {[site.address.corporate, site.address.branch].map((addr) => (
                <div key={addr.label} className="overflow-hidden rounded-xl border border-[var(--line)]">
                  <iframe
                    title={`${site.name} ${addr.label}`}
                    src={addr.mapUrl}
                    width="100%"
                    height="220"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block"
                  />
                  <div className="flex items-center justify-between gap-3 border-t border-[var(--line)] bg-[var(--bg-elev)] px-4 py-3">
                    <span className="text-xs font-medium text-[var(--text)]">{addr.label}</span>
                    <a
                      href={addr.directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-[var(--accent)] hover:underline"
                    >
                      Get directions
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.2, 0, 0, 1], delay: 0.1 }}
            className="card-premium p-7 md:p-8"
          >
            <h2 className="font-display text-xl tracking-wide text-[var(--text)]">
              Request a consultation
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Fill in the details and we will respond with the right solution approach.
            </p>

            {status === "success" ? (
              <div role="status" aria-live="polite" className="mt-8 flex flex-col items-center gap-3 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent)]/5 p-8 text-center">
                <CheckCircle2 size={32} className="text-[var(--accent)]" />
                <p className="text-base font-semibold text-[var(--text)]">
                  Thank you. Your enquiry has been sent.
                </p>
                <p className="text-sm text-[var(--muted)]">
                  We will reply within one business day. If you do not hear back, email us directly at {site.email}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="label" htmlFor="name">Name *</label>
                    <input id="name" name="name" required value={form.name} onChange={handleChange} className="input-field" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="label" htmlFor="company">Company</label>
                    <input id="company" name="company" value={form.company} onChange={handleChange} className="input-field" placeholder="Your company" />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="label" htmlFor="email">Email *</label>
                    <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} className="input-field" placeholder="you@company.com" />
                  </div>
                  <div>
                    <label className="label" htmlFor="phone">Phone</label>
                    <input id="phone" name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="+91 ..." />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="label" htmlFor="service">Service interest</label>
                    <select id="service" name="service" value={form.service} onChange={handleChange} className="input-field">
                      <option value="">Select a service</option>
                      {serviceOptions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor="siteType">Site type</label>
                    <select id="siteType" name="siteType" value={form.siteType} onChange={handleChange} className="input-field">
                      <option value="">Select site type</option>
                      <option>Home / Villa</option>
                      <option>Apartment / Building</option>
                      <option>Office / IT Park</option>
                      <option>Retail / Showroom</option>
                      <option>Bank / ATM</option>
                      <option>Hospital / Clinic</option>
                      <option>School / Campus</option>
                      <option>Factory / Warehouse</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="label" htmlFor="cameraCount">Cameras / points (approx.)</label>
                  <input id="cameraCount" name="cameraCount" value={form.cameraCount} onChange={handleChange} className="input-field" placeholder="e.g. 8 cameras, 2 doors" />
                </div>
                <div>
                  <label className="label" htmlFor="message">Message *</label>
                  <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange} className="input-field resize-none" placeholder="Tell us about your site and requirements..." />
                </div>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <button type="submit" disabled={status === "sending"} className="btn-primary w-full justify-center disabled:opacity-60">
                  {status === "sending" ? "Sending…" : "Send Enquiry"} <ArrowRight size={16} />
                </button>
                {status === "error" && (
                  <p role="alert" className="text-xs text-red-600">{errorMessage}</p>
                )}
                <p className="text-xs text-[var(--muted)]">
                  Your enquiry is sent securely to {site.email}. We reply within one business day.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
