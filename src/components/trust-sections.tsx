"use client";

import { certifications, testimonials, projectPhotos } from "@/lib/site";
import { SectionHeader } from "@/components/ui";
import { Stagger } from "@/components/motion";

export function TrustSections() {
  const hasCertifications = certifications.length > 0;
  const hasTestimonials = testimonials.length > 0;
  const hasPhotos = projectPhotos.length > 0;

  if (!hasCertifications && !hasTestimonials && !hasPhotos) return null;

  return (
    <>
      {hasCertifications && (
        <section className="section-pad border-b border-[var(--line)] bg-[var(--bg-elev-2)]/50">
          <div className="container-wrap">
            <SectionHeader
              eyebrow="Certifications"
              title="Standards we work to."
              description="Verified certifications and compliance credentials."
              align="center"
            />
            <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {certifications.map((c) => (
                <div key={c.name} className="card-premium p-6 text-center">
                  <p className="font-display text-base font-bold tracking-tight text-[var(--text)]">{c.name}</p>
                  <p className="mt-1 text-xs text-[var(--muted)]">{c.issuer}{c.year ? ` · ${c.year}` : ""}</p>
                </div>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {hasTestimonials && (
        <section className="section-pad border-b border-[var(--line)]">
          <div className="container-wrap">
            <SectionHeader
              eyebrow="Testimonials"
              title="What our clients say."
              description="Feedback from real clients, used with their permission."
              align="center"
            />
            <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <div key={t.name} className="card-premium p-7">
                  <p className="text-sm leading-relaxed text-[var(--muted)]">“{t.quote}”</p>
                  <div className="mt-5 border-t border-[var(--line)] pt-4">
                    <p className="text-sm font-semibold text-[var(--text)]">{t.name}</p>
                    <p className="text-xs text-[var(--muted)]">{t.role} · {t.company}</p>
                  </div>
                </div>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {hasPhotos && (
        <section className="section-pad border-b border-[var(--line)] bg-[var(--bg-elev-2)]/50">
          <div className="container-wrap">
            <SectionHeader
              eyebrow="Project photos"
              title="Our work on site."
              description="Real installation photos from completed projects."
              align="center"
            />
            <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {projectPhotos.map((p) => (
                <figure key={p.src} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <figcaption className="px-4 py-3 text-xs text-[var(--muted)]">{p.caption}</figcaption>
                </figure>
              ))}
            </Stagger>
          </div>
        </section>
      )}
    </>
  );
}
