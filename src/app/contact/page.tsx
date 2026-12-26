import { Suspense } from "react";
import { ContactView } from "@/components/contact-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Insignia Inventive Solutions for CCTV, fire safety, access control, networking, and turnkey ELV projects across Kerala, Karnataka, and Tamil Nadu. Offices in Kochi and Thrissur.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | Insignia Inventive Solutions", url: "/contact" },
};

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactView />
    </Suspense>
  );
}
