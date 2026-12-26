import { CaseStudiesView } from "@/components/case-studies-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Representative IT and ELV solution scenarios across banking, education, commercial buildings, and corporate sites by Insignia Inventive Solutions.",
  alternates: { canonical: "/case-studies" },
  openGraph: { title: "Case Studies | Insignia Inventive Solutions", url: "/case-studies" },
};

export default function CaseStudiesPage() {
  return <CaseStudiesView />;
}
