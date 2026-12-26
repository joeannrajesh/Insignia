import { AboutView } from "@/components/about-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Insignia Inventive Solutions: IT infrastructure and ELV systems provider since 2016, with offices in Kochi and Thrissur, serving Kerala, Karnataka, and Tamil Nadu.",
  keywords: [
    "Insignia Inventive Solutions about",
    "IT infrastructure company Kerala",
    "ELV provider Kochi",
    "CCTV fire safety partner Kerala",
  ],
  alternates: { canonical: "/about" },
  openGraph: { title: "About | Insignia Inventive Solutions", url: "/about" },
};

export default function AboutPage() {
  return <AboutView />;
}
