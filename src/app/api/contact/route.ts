import { NextRequest, NextResponse } from "next/server";

type ContactPayload = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  siteType: string;
  cameraCount: string;
  message: string;
  website: string; // honeypot
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// NOTE: In-memory rate limiting is best-effort on a single instance. For
// serverless/multi-instance deployments, replace this with a shared store
// (e.g. Upstash Redis) keyed by IP. The structure below keeps that swap simple.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitBuckets = new Map<string, { start: number; count: number }>();

function getClientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0].trim();
    if (first) return first;
  }
  const real = req.headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateLimitBuckets.get(ip);
  if (!bucket || now - bucket.start > RATE_LIMIT_WINDOW_MS) {
    rateLimitBuckets.set(ip, { start: now, count: 1 });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX;
}

function clean(value: unknown, max = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const body = (raw ?? {}) as Record<string, unknown>;
  const payload: ContactPayload = {
    name: clean(body.name, 120),
    company: clean(body.company, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 60),
    service: clean(body.service, 120),
    siteType: clean(body.siteType, 80),
    cameraCount: clean(body.cameraCount, 120),
    message: clean(body.message, 4000),
    website: clean(body.website, 120),
  };

  // Honeypot: silently drop bot submissions without revealing detection.
  if (payload.website) {
    return NextResponse.json(
      { ok: true, message: "Enquiry sent. We will reply within one business day." },
      { status: 200 }
    );
  }

  const errors: string[] = [];
  if (!payload.name) errors.push("Name is required.");
  if (!payload.email || !EMAIL_RE.test(payload.email)) errors.push("A valid email is required.");
  if (!payload.message) errors.push("Message is required.");

  if (errors.length) {
    return NextResponse.json({ ok: false, error: errors.join(" ") }, { status: 422 });
  }

  const resendKey = process.env.RESEND_API_KEY;
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const to = process.env.CONTACT_TO_EMAIL || "sales@insigniaonline.in";

  const subject = `Enquiry from ${payload.name} - ${payload.service || "General"}`;
  const text = [
    `Name: ${payload.name}`,
    `Company: ${payload.company}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Service interest: ${payload.service}`,
    `Site type: ${payload.siteType}`,
    `Cameras/points (approx.): ${payload.cameraCount}`,
    ``,
    `Message:`,
    payload.message,
  ].join("\n");

  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Insignia Website <onboarding@resend.dev>",
          to: [to],
          reply_to: payload.email,
          subject,
          text,
        }),
      });
      if (!res.ok) {
        const detail = await res.text();
        console.error("Resend delivery failed:", detail);
        return NextResponse.json(
          { ok: false, error: "Email delivery failed. Please try again or email us directly." },
          { status: 502 }
        );
      }
    } catch (err) {
      console.error("Resend delivery error:", err);
      return NextResponse.json(
        { ok: false, error: "Email delivery failed. Please try again or email us directly." },
        { status: 502 }
      );
    }
  } else if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, text, ...payload }),
      });
      if (!res.ok) {
        return NextResponse.json(
          { ok: false, error: "Delivery failed. Please try again or email us directly." },
          { status: 502 }
        );
      }
    } catch (err) {
      console.error("Webhook delivery error:", err);
      return NextResponse.json(
        { ok: false, error: "Delivery failed. Please try again or email us directly." },
        { status: 502 }
      );
    }
  } else {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Enquiry received but email delivery is not configured on the server. Please email us directly at sales@insigniaonline.in.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true, message: "Enquiry sent. We will reply within one business day." });
}