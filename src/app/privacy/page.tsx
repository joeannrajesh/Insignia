import type { Metadata } from "next";
import { site } from "@/lib/site";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Insignia Inventive Solutions website and contact form.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" description="How we collect, use, and protect information submitted through this website." />
      <div className="container-wrap pt-8">
        <p className="text-xs text-[var(--muted)]">Draft for owner review. Contact details and data-handling terms to be confirmed by the business owner.</p>
      </div>
      <section className="section-pad">
        <div className="container-wrap max-w-3xl space-y-6 text-sm leading-relaxed text-[var(--muted)]">
          <p>
            Insignia Inventive Solutions collects only the information you submit through our contact form: name, email, phone, company, and message. We use this information to respond to your enquiry.
          </p>
          <p>
            We do not sell or share your information with third parties. We may store enquiry data for follow-up and record keeping. Contact data is retained only as long as needed to serve you.
          </p>
          <p>
            This website may use basic analytics and security logs. Cookies, if used, are limited to essential site functions.
          </p>
          <p>
            To request deletion of your data, email {site.email}. We will respond within a reasonable time.
          </p>
          <p>Last updated: December 2026.</p>
        </div>
      </section>
    </>
  );
}
