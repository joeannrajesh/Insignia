import { HomeView } from "@/components/home-view";
import type { Metadata } from "next";
import { site, homeFaqs } from "@/lib/site";

const title = "CCTV, Fire Safety & ELV Solutions in Kerala | Insignia";
const description =
  "CCTV, fire safety, access control and networking for banks, hospitals and businesses in Kerala, Karnataka and Tamil Nadu. Based in Kochi.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Insignia Inventive Solutions — CCTV, fire safety and ELV solutions in Kerala" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
};

const siteUrl = site.url;

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#localbusiness`,
  name: site.name,
  description,
  url: siteUrl,
  telephone: "+91-7511134447",
  email: site.email,
  foundingDate: String(site.founded),
  image: `${siteUrl}/logo.png`,
  logo: `${siteUrl}/logo.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Door No. 24/276, Alfas Complex, Near CUSAT, Cochin University Road",
    addressLocality: "Kalamassery, Ernakulam",
    addressRegion: "Kerala",
    postalCode: "682022",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 10.0506, longitude: 76.3215 },
  areaServed: [
    { "@type": "State", name: "Kerala" },
    { "@type": "State", name: "Karnataka" },
    { "@type": "State", name: "Tamil Nadu" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+91-7511134447", contactType: "sales", areaServed: "IN" },
  ],
  sameAs: [site.socials.linkedin],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <HomeView />
    </>
  );
}
