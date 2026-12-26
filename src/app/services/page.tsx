import { ServicesView } from "@/components/services-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "IT infrastructure and ELV services in Kerala: CCTV surveillance, fire detection and suppression, access control, networking, ATM monitoring, intrusion alarms, communication systems, and building automation.",
  keywords: [
    "CCTV installation Kerala",
    "fire detection suppression Kochi",
    "access control biometrics Kerala",
    "IT networking cabling Kochi",
    "ATM monitoring solutions India",
    "building management automation Kerala",
  ],
  alternates: { canonical: "/services" },
  openGraph: { title: "Services | Insignia Inventive Solutions", url: "/services" },
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "IT Infrastructure and ELV Services",
  itemListElement: [
    { "@type": "Service", name: "Surveillance & CCTV", areaServed: "Kerala, India" },
    { "@type": "Service", name: "Fire Detection & Suppression", areaServed: "Kerala, India" },
    { "@type": "Service", name: "Access Control & Biometrics", areaServed: "Kerala, India" },
    { "@type": "Service", name: "IT Infrastructure & Networking", areaServed: "Kerala, India" },
    { "@type": "Service", name: "Intelligent ATM Monitoring", areaServed: "Kerala, India" },
    { "@type": "Service", name: "Intrusion & Burglar Alarms", areaServed: "Kerala, India" },
    { "@type": "Service", name: "Communication Systems", areaServed: "Kerala, India" },
    { "@type": "Service", name: "Building Management & Automation", areaServed: "Kerala, India" },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }} />
      <ServicesView />
    </>
  );
}
