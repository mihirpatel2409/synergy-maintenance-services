import type { MetadataRoute } from "next";

import { industries } from "@/lib/content/industries";
import { services } from "@/lib/content/services";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

const STATIC_ROUTES = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/industries", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/request-a-quote", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/careers", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/sustainability", priority: 0.6, changeFrequency: "yearly" as const },
  { path: "/resources", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/resources/blog", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/resources/case-studies", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/resources/downloads", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    ...STATIC_ROUTES.map((route) => ({
      url: `${siteConfig.url}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...services.map((service) => ({
      url: `${siteConfig.url}/services/${service.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...industries.map((industry) => ({
      url: `${siteConfig.url}/industries/${industry.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
