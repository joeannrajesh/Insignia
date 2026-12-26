import { HomeView } from "@/components/home-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IT Infrastructure & ELV Solutions",
  description:
    "Insignia Inventive Solutions designs, installs, and maintains IT infrastructure and ELV systems for banks, enterprises, hospitals, and institutions across Kerala and India. CCTV, fire safety, access control, networking, ATM monitoring.",
  keywords: [
    "IT infrastructure Kerala",
    "ELV systems Kochi",
    "CCTV installation Kerala",
    "fire safety systems Kochi",
    "access control Kerala",
    "networking cabling Kochi",
    "ATM monitoring solutions",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Insignia Inventive Solutions | IT Infrastructure & ELV Solutions",
    description:
      "Design, installation, and maintenance of IT infrastructure and ELV systems across Kerala and India.",
    url: "/",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does a CCTV installation cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Cost depends on camera count, resolution, storage days, and site conditions. We provide a free site assessment and a clear quote before work starts.",
      },
    },
    {
      "@type": "Question",
      name: "How long does installation take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Small sites take 1 to 3 days. Larger projects are scheduled in phases, usually 1 to 4 weeks depending on scope.",
      },
    },
    {
      "@type": "Question",
      name: "Which areas do you serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We are based in Kochi and Thrissur. We serve projects across Kerala, Karnataka, and Tamil Nadu. Contact us to confirm your location.",
      },
    },
    {
      "@type": "Question",
      name: "Can I view cameras on my phone?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We set up secure remote viewing on mobile and desktop, with user-level access control.",
      },
    },
    {
      "@type": "Question",
      name: "Do the cameras work at night?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We install IR and low-light cameras for clear night vision.",
      },
    },
    {
      "@type": "Question",
      name: "How many days of recording will I get?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Typically 30 to 45 days, depending on camera count, resolution, and your retention needs. We size storage to your requirement.",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide warranty and AMC support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Products carry manufacturer warranty. We provide installation warranty and optional AMC for ongoing support.",
      },
    },
    {
      "@type": "Question",
      name: "Which brands do you install?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We install and support trusted brands such as Hikvision, Dahua, Bosch, Axis, Honeywell, and Cisco, based on your budget and requirement.",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <HomeView />
    </>
  );
}
