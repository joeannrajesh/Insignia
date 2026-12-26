import { services, site, sectors, caseStudies, partnerGroups } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "@/components/icons";
import { CtaBand, SectionHeader } from "@/components/ui";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

const brandCategoryMap: Record<string, string[]> = {
  cctv: ["Surveillance & CCTV"],
  "fire-safety": ["Fire Detection & Life Safety"],
  "access-control": ["Access Control & Intrusion"],
  networking: ["Networking & IT Infrastructure", "Structured Cabling & Racks", "Storage & Data Centre"],
  "atm-monitoring": ["Surveillance & CCTV", "Automation & Special Systems"],
  "intrusion-alarms": ["Access Control & Intrusion"],
  communication: ["Automation & Special Systems"],
  "building-automation": ["Automation & Special Systems"],
};

export function generateMetadata({ params }: Props): Metadata {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `/services/${service.slug}`,
    },
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return null;

  const siteUrl = site.url;
  const cats = brandCategoryMap[service.slug] ?? [];
  const brands = partnerGroups
    .filter((g) => cats.includes(g.category))
    .flatMap((g) => g.partners.map((p) => p.name));
  const sectorList = sectors.filter((s) => service.sectors.includes(s.title));
  const related = caseStudies.find((c) => c.slug === service.relatedCaseStudy);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}/services/${service.slug}#service`,
    name: service.title,
    description: service.description,
    serviceType: service.title,
    provider: { "@type": "LocalBusiness", "@id": `${siteUrl}/#localbusiness`, name: site.name, telephone: site.phone, url: siteUrl },
    areaServed: site.regions.map((r) => ({ "@type": "State", name: r })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.features.map((f) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: f } })),
    },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
      { "@type": "ListItem", position: 3, name: service.title, item: `${siteUrl}/services/${service.slug}` },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="section-pad border-b border-[var(--line)]">
        <div className="container-wrap">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--primary)]">
            ← Back to services
          </Link>
          <div className="mt-8">
            <span className="eyebrow">Service</span>
            <h1 className="heading-xl mt-6 text-balance">{service.h1}</h1>
            <p className="body-lg mt-6 max-w-3xl">{service.summary}</p>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href={`/contact?service=${encodeURIComponent(service.title)}`} className="btn-primary">
              {service.cta.label} <ArrowRight size={16} />
            </Link>
            <Link href="/services" className="btn-secondary">
              All services
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--line)] bg-[var(--bg-elev-2)]/40">
        <div className="container-wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeader title="What this service includes." description="The scope we deliver, tailored to your site." />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {service.features.map((f) => (
              <div key={f} className="card-premium flex items-start gap-3 p-4">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                <span className="text-sm text-[var(--muted)]">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--line)]">
        <div className="container-wrap grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader title="Sectors we serve." description="Built for the environments that rely on this system." />
            <div className="mt-8 flex flex-wrap gap-2">
              {sectorList.map((s) => (
                <span key={s.title} className="rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--muted)]">
                  {s.title}
                </span>
              ))}
            </div>
          </div>
          <div>
            <SectionHeader title="Brands we work with." description="Trusted OEM products, matched to your requirement." />
            <div className="mt-8 flex flex-wrap gap-2">
              {brands.map((b) => (
                <span key={b} className="rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--muted)]">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {related && (
        <section className="section-pad border-b border-[var(--line)] bg-[var(--bg-elev-2)]/40">
          <div className="container-wrap">
            <SectionHeader title="Related scenario." description="An illustrative example of how this service is delivered." />
            <div className="mt-8 card-premium p-7 md:p-8">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">{related.sector}</span>
              <h3 className="mt-3 font-display text-xl tracking-wide text-[var(--text)]">{related.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{related.summary}</p>
              <div className="mt-4 text-xs text-[var(--muted)]">
                <span className="font-medium">Location:</span> {related.location} · <span className="font-medium">Scale:</span> {related.scale}
              </div>
              <div className="mt-3 text-sm text-[var(--muted)]">
                <span className="font-medium text-[var(--text)]">Result:</span> {related.result}
              </div>
              <Link href="/case-studies" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] hover:underline">
                View case studies <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="section-pad border-b border-[var(--line)]">
        <div className="container-wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeader title="Clear answers before we start." description="A few things clients usually ask about this service." />
          </div>
          <div className="space-y-3">
            {service.faqs.map((f) => (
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
        title={service.cta.title}
        description={service.cta.description}
        primary={{ label: service.cta.label, href: `/contact?service=${encodeURIComponent(service.title)}` }}
        secondary={{ label: "WhatsApp us", href: site.whatsapp, external: true }}
      />
    </>
  );
}
