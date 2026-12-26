"use client";

import { track } from "@vercel/analytics";

type EventParams = Record<string, string | number | boolean | undefined>;

/**
 * Sends a custom analytics event.
 * Uses Vercel Web Analytics when deployed on Vercel, and also pushes to
 * Google Tag Manager / GA4 (dataLayer + gtag) if they are present on the page.
 */
export function trackEvent(name: string, params: EventParams = {}) {
  try {
    track(name, params);
  } catch {
    // analytics must never break the UI
  }
  try {
    const w = window as unknown as {
      dataLayer?: unknown[];
      gtag?: (...args: unknown[]) => void;
    };
    if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event: name, ...params });
    if (typeof w.gtag === "function") w.gtag("event", name, params);
  } catch {
    // ignore
  }
}
