import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Breadcrumbs from "@/components/breadcrumbs";
import Footer from "@/components/footer";
import ScrollProgress from "@/components/scroll-progress";
import WhatsAppFloat from "@/components/whatsapp-float";
import { ThemeProvider } from "@/components/theme-provider";
import dynamic from "next/dynamic";
const ThreeBackground = dynamic(() => import("@/components/three-background"), { ssr: false });

import { site } from "@/lib/site";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = site.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "IT infrastructure Kerala",
    "ELV systems Kochi",
    "CCTV installation Kerala",
    "fire detection suppression Kerala",
    "access control biometrics Kochi",
    "networking cabling Kerala",
    "ATM monitoring solutions",
    "building management automation Kerala",
    "turnkey ELV projects India",
    "Insignia Inventive Solutions",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Insignia Inventive Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: ["/og-image.jpg"],
  },
  icons: { icon: "/favicon.ico" },
  category: "technology",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  foundingDate: String(site.founded),
  email: site.email,
  telephone: "+91-7511134447",
  sameAs: [site.socials.linkedin],
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#localbusiness`,
  name: site.name,
  description: site.description,
  url: siteUrl,
  telephone: "+91-7511134447",
  email: site.email,
  foundingDate: String(site.founded),
  priceRange: "$$",
  image: `${siteUrl}/logo.png`,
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
    { "@type": "ContactPoint", telephone: "+91-7511134447", contactType: "sales", areaServed: "IN", availableLanguage: ["English", "Malayalam", "Hindi"] },
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: siteUrl,
  inLanguage: "en-IN",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg)]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <ThemeProvider>
          <ThreeBackground />
          <div className="relative z-10">
            <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-white">
              Skip to content
            </a>
            <ScrollProgress />
            <Navbar />
            <Breadcrumbs />
            <main id="main-content">{children}</main>
            <Footer />
            <WhatsAppFloat />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
