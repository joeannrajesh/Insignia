import { ServicesView } from "@/components/services-view";
import type { Metadata } from "next";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "IT infrastructure and ELV services in Kerala: CCTV surveillance, fire detection and suppression, access control, networking, ATM monitoring, intrusion alarms, communication systems, and building automation.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Services | Insignia Inventive Solutions", url: "/services" },
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "IT Infrastructure and ELV Services",
  itemListElement: services.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.title,
      description: s.description,
      url: `https://insigniaonline.in/services/${s.slug}`,
      areaServed: [
        { "@type": "State", name: "Kerala" },
        { "@type": "State", name: "Karnataka" },
        { "@type": "State", name: "Tamil Nadu" },
      ],
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }} />
      <ServicesView />
    </>
  );
}
