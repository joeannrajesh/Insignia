"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { navLinks } from "@/lib/site";

export default function Breadcrumbs() {
  const pathname = usePathname();
  if (!pathname || pathname === "/") return null;

  const crumbs: { href: string; label: string }[] = [{ href: "/", label: "Home" }];
  const match = navLinks.find((n) => n.href === pathname);
  if (match) {
    crumbs.push({ href: match.href, label: match.label });
  } else {
    const label = pathname
      .split("/")
      .filter(Boolean)
      .map((s) => s.replace(/-/g, " "))
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(" / ");
    crumbs.push({ href: pathname, label });
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `https://insigniaonline.in${c.href}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <nav
        aria-label="Breadcrumb"
        className="border-b border-[var(--line)] bg-white/90"
      >
        <div className="container-wrap flex items-center gap-1.5 py-3 text-xs text-[var(--muted)]">
          <ol className="flex flex-wrap items-center gap-1.5">
            {crumbs.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={12} className="shrink-0" />}
                {i === crumbs.length - 1 ? (
                  <span className="text-[var(--text)]">{c.label}</span>
                ) : (
                  <Link href={c.href} className="transition-colors hover:text-[var(--text)]">
                    {c.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </nav>
    </>
  );
}
