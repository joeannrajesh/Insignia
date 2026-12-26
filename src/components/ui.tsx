import { ArrowRight } from "@/components/icons";
import { TrackedLink } from "@/components/tracked-link";

export function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--line)]">
      <div className="dot-bg absolute inset-0 opacity-60" />
      <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[var(--primary)]/10 blur-[140px]" />
      <div className="absolute -bottom-40 right-0 h-[400px] w-[400px] rounded-full bg-[var(--accent)]/10 blur-[120px]" />
      <div className="container-wrap relative py-24 md:py-32">
        <div className="max-w-4xl">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="heading-xl mt-6 text-balance">{title}</h1>
          <p className="body-lg mt-7 max-w-2xl">{description}</p>
          {(primaryCta || secondaryCta) && (
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {primaryCta && (
                <ActionLink href={primaryCta.href} className="btn-primary">
                  {primaryCta.label} <ArrowRight size={16} />
                </ActionLink>
              )}
              {secondaryCta && (
                <ActionLink href={secondaryCta.href} className="btn-secondary">
                  {secondaryCta.label}
                </ActionLink>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="heading-lg mt-4 text-balance">{title}</h2>
      {description && <p className="body-lg mt-5">{description}</p>}
    </div>
  );
}

function ActionLink({
  href,
  className,
  children,
  external,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const isExternal = external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  return (
    <TrackedLink
      href={href}
      className={className}
      target={isExternal && href.startsWith("http") ? "_blank" : undefined}
      rel={isExternal && href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </TrackedLink>
  );
}

export function CtaBand({
  title,
  description,
  primary,
  secondary,
}: {
  title: string;
  description: string;
  primary: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href: string; external?: boolean };
}) {
  return (
    <section className="section-pad">
      <div className="container-wrap">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-gradient-to-br from-white via-[var(--bg-elev-2)] to-white px-6 py-14 md:px-14 md:py-20 shadow-[var(--shadow-md)]">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[var(--primary)]/10 blur-[90px]" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[var(--accent)]/10 blur-[90px]" />
          <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <h2 className="heading-lg text-balance">{title}</h2>
              <p className="body-lg mt-4">{description}</p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <ActionLink href={primary.href} external={primary.external} className="btn-primary">
                {primary.label} <ArrowRight size={16} />
              </ActionLink>
              {secondary && (
                <ActionLink href={secondary.href} external={secondary.external} className="btn-secondary">
                  {secondary.label}
                </ActionLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
