import { PartnersView } from "@/components/partners-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Technology partners of Insignia Inventive Solutions: Hikvision, Dahua, Cisco, Honeywell, Dell, Bosch, Axis, Ruckus and more across surveillance, fire safety, networking, and automation.",
  alternates: { canonical: "/partners" },
  openGraph: { title: "Partners | Insignia Inventive Solutions", url: "/partners" },
};

export default function PartnersPage() {
  return <PartnersView />;
}
