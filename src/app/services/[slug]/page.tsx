import { services, site } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "@/components/icons";
import { CtaBand, SectionHeader } from "@/components/ui";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  const title = `${service.title} in Kerala`;
  const description = `${service.description} Insignia Inventive Solutions delivers ${service.title.toLowerCase()} across Kerala, Karnataka, and Tamil Nadu.`;
  return {
    title,
    description,
    keywords: [service.title, `${service.title} Kerala`, `${service.title} Kochi`, "Insignia Inventive Solutions"],
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: `${title} | Insignia Inventive Solutions`, description, url: `/services/${service.slug}` },
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: { "@type": "LocalBusiness", name: site.name, telephone: site.phone, address: site.address.corporate.line3 },
    areaServed: site.regions,
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
      { "@type": "ListItem", position: 3, name: service.title, item: `/services/${service.slug}` },
    ],
  };

  const faqs = [
    { q: `What does ${service.title.toLowerCase()} include?`, a: service.description },
    { q: "Do you provide installation and support?", a: "Yes. We design, install, test, hand over, and provide AMC and support after installation." },
    { q: "Which areas do you serve?", a: "We are based in Kochi and Thrissur and serve projects across Kerala, Karnataka, and Tamil Nadu." },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <section className="section-pad border-b border-[var(--line)]">
        <div className="container-wrap">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--primary)]">
            ← Back to services
          </Link>
          <div className="mt-8">
            <span className="eyebrow">Service</span>
            <h1 className="heading-xl mt-6 text-balance">{service.title} in Kerala</h1>
            <p className="body-lg mt-6 max-w-3xl">{service.description}</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {service.features.map((f) => (
              <div key={f} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[var(--primary)]" />
                <span className="text-sm text-[var(--muted)]">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--line)] bg-[var(--bg-elev-2)]/40">
        <div className="container-wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeader title="Clear answers before we start." description="A few things clients usually ask about this service." />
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
        title={`Ready to plan your ${service.title.toLowerCase()} project?`}
        description="Tell us about your site. We will recommend the right solution and provide a clear quote."
        primary={{ label: "Request a Consultation", href: "/contact" }}
        secondary={{ label: "WhatsApp us", href: site.whatsapp, external: true }}
      />
    </>
  );
}
