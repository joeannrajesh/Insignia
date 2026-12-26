"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  event?: string;
  params?: Record<string, string>;
};

function defaultEvent(href: string): string | null {
  if (href.startsWith("tel:")) return "call_click";
  if (href.includes("wa.me") || href.includes("whatsapp")) return "whatsapp_click";
  if (href.startsWith("mailto:")) return "email_click";
  return null;
}

export function TrackedLink({ href, children, className, target, rel, ariaLabel, event, params }: Props) {
  const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const eventName = event ?? defaultEvent(href);
  const handleClick = () => {
    if (eventName) trackEvent(eventName, { link_url: href, ...params });
  };

  if (isExternal) {
    return (
      <a
        href={href}
        className={className}
        target={target ?? (href.startsWith("http") ? "_blank" : undefined)}
        rel={rel ?? (href.startsWith("http") ? "noopener noreferrer" : undefined)}
        aria-label={ariaLabel}
        onClick={handleClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} aria-label={ariaLabel} onClick={handleClick}>
      {children}
    </Link>
  );
}
