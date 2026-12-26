import Link from "next/link";
import Image from "next/image";
import { site, navLinks, services } from "@/lib/site";
import { Phone, Mail, MapPin, ArrowUpRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/motion";
import { TrackedLink } from "@/components/tracked-link";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg-elev-2)]">
      <Reveal>
        <div className="container-wrap py-16">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt="Insignia Inventive Solutions"
                  width={40}
                  height={40}
                  sizes="40px"
                  className="h-10 w-10 rounded-md object-contain"
                />
                <span className="flex flex-col leading-none">
                  <span className="font-display text-base font-bold tracking-tight text-[var(--text)]">INSIGNIA</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--muted)]">
                    Inventive Solutions
                  </span>
                </span>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">
                IT infrastructure, security, and ELV turnkey solutions for banks,
                enterprises, hospitals, and institutions across Kerala, Karnataka,
                and Tamil Nadu.
              </p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Established 2016 · Kochi, Kerala
              </p>
              <p className="mt-2 text-xs text-[var(--muted)]">
                Working hours: {site.hours}
              </p>
              <p className="mt-3 text-xs text-[var(--muted)]">
                Serving Kochi, Kalamassery, Ernakulam, Thrissur, Valapad and projects across Kerala, Karnataka, and Tamil Nadu.
              </p>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
              >
                LinkedIn <ArrowUpRight size={14} />
              </a>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">Company</h4>
              <ul className="mt-5 space-y-3">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--text)]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">Services</h4>
              <ul className="mt-5 space-y-3">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--text)]">{s.title}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">Contact</h4>
              <ul className="mt-5 space-y-4">
                <li className="flex items-start gap-3 text-sm text-[var(--muted)]">
                  <Phone size={16} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                  <TrackedLink href={site.phoneHref} className="hover:text-[var(--text)]">{site.phone}</TrackedLink>
                </li>
                <li className="flex items-start gap-3 text-sm text-[var(--muted)]">
                  <MessageCircle size={16} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                  <TrackedLink href={site.whatsapp} params={{ location: "footer" }} className="hover:text-[var(--text)]">WhatsApp</TrackedLink>
                </li>
                <li className="flex items-start gap-3 text-sm text-[var(--muted)]">
                  <Mail size={16} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                  <a href={site.emailHref} className="hover:text-[var(--text)]">{site.email}</a>
                </li>
                <li className="flex items-start gap-3 text-sm text-[var(--muted)]">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                  <span>
                    <span className="block text-[var(--text)]">{site.address.corporate.label}</span>
                    {site.address.corporate.line1}, {site.address.corporate.line2}
                    <br />
                    {site.address.corporate.line3}
                    <br />
                    <a href={site.address.corporate.directionsUrl} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs text-[var(--primary)] hover:underline">
                      Get directions
                    </a>
                    <br />
                    <span className="mt-2 block text-[var(--text)]">{site.address.branch.label}</span>
                    {site.address.branch.line1}, {site.address.branch.line2}
                    <br />
                    <a href={site.address.branch.directionsUrl} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs text-[var(--primary)] hover:underline">
                      Get directions
                    </a>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] pt-8 md:flex-row md:items-center">
            <p className="text-xs text-[var(--muted)]">© {new Date().getFullYear()} Insignia Inventive Solutions. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/privacy" className="text-xs text-[var(--muted)] hover:text-[var(--text)]">Privacy Policy</Link>
              <p className="font-mono text-xs text-[var(--muted)]">IT Infrastructure · ELV · Security · Networking</p>
            </div>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
