import type { MetadataRoute } from "next";
import { services } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://insigniaonline.in";
  const routes = ["", "/about", "/services", "/partners", "/case-studies", "/contact", "/privacy"];
  const serviceRoutes = services.map((s) => `/services/${s.slug}`);
  return [...routes, ...serviceRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
