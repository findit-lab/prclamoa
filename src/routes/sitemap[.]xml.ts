import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { LOCALES, LOCALE_REGISTRY, DEFAULT_LOCALE } from "@/i18n/config";
import { BLOG_LOCALES, getPosts } from "@/data/blog";
import { SERVICE_LOCALES, SERVICE_SLUGS } from "@/data/services";
import { ARCHIVE_LOCALES, ARCHIVE_SLUGS, archivePath } from "@/data/archive";
import { getInsightBySlug, insights } from "@/data/insights";

const SERVICE_CLUSTER_LOCALES = ["ko", ...SERVICE_LOCALES] as const;
const ARCHIVE_CLUSTER_LOCALES = ["ko", ...ARCHIVE_LOCALES] as const;

const BASE_URL = "https://clamoa.com";

function blogCluster(slug: string) {
  return [
    ...BLOG_LOCALES.filter((locale) => getPosts(locale).some((post) => post.slug === slug)).map((locale) => ({
      hreflang: LOCALE_REGISTRY[locale].bcp47,
      path: `/${locale}/journal/${slug}`,
    })),
    ...(getInsightBySlug(slug)?.body ? [{ hreflang: "ko", path: `/insights/${slug}` }] : []),
  ];
}

interface SitemapEntry {
  path: string;
  lastmod?: string;
  /** hreflang cluster: locale -> path */
  cluster?: { hreflang: string; path: string }[];
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const ENTRIES: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  ...LOCALES.filter((l) => l !== DEFAULT_LOCALE).map((l) => ({
    path: LOCALE_REGISTRY[l].prefix,
    changefreq: "weekly" as const,
    priority: "0.9",
  })),
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/clamo-ai", changefreq: "monthly", priority: "0.8" },
  {
    path: "/services",
    changefreq: "monthly",
    priority: "0.9",
    cluster: SERVICE_CLUSTER_LOCALES.map((x) => ({
      hreflang: LOCALE_REGISTRY[x].bcp47,
      path: x === "ko" ? "/services" : `/${x}/services`,
    })),
  },
  ...SERVICE_SLUGS.map((slug) => ({
    path: `/services/${slug}`,
    changefreq: "monthly" as const,
    priority: "0.8",
    cluster: SERVICE_CLUSTER_LOCALES.map((x) => ({
      hreflang: LOCALE_REGISTRY[x].bcp47,
      path: x === "ko" ? `/services/${slug}` : `/${x}/services/${slug}`,
    })),
  })),
  ...SERVICE_LOCALES.flatMap((l) => [
    {
      path: `/${l}/services`,
      changefreq: "monthly" as const,
      priority: "0.8",
      cluster: SERVICE_CLUSTER_LOCALES.map((x) => ({
        hreflang: LOCALE_REGISTRY[x].bcp47,
        path: x === "ko" ? "/services" : `/${x}/services`,
      })),
    },
    ...SERVICE_SLUGS.map((slug) => ({
      path: `/${l}/services/${slug}`,
      changefreq: "monthly" as const,
      priority: "0.7",
      cluster: SERVICE_CLUSTER_LOCALES.map((x) => ({
        hreflang: LOCALE_REGISTRY[x].bcp47,
        path: x === "ko" ? `/services/${slug}` : `/${x}/services/${slug}`,
      })),
    })),
  ]),

  { path: "/case-studies", changefreq: "weekly", priority: "0.9" },
  ...ARCHIVE_CLUSTER_LOCALES.flatMap((l) =>
    ARCHIVE_SLUGS.map((slug) => ({
      path: archivePath(l, slug),
      changefreq: "monthly" as const,
      priority: l === "ko" ? "0.7" : "0.6",
      cluster: ARCHIVE_CLUSTER_LOCALES.map((x) => ({
        hreflang: LOCALE_REGISTRY[x].bcp47,
        path: archivePath(x, slug),
      })),
    })),
  ),
  { path: "/process", changefreq: "monthly", priority: "0.7" },
  { path: "/faq", changefreq: "monthly", priority: "0.6" },
  { path: "/insights", changefreq: "weekly", priority: "0.7" },
  { path: "/contact", changefreq: "yearly", priority: "0.7" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
  ...BLOG_LOCALES.map((l) => ({
    path: `/${l}/journal`,
    changefreq: "weekly" as const,
    priority: "0.8",
    cluster: BLOG_LOCALES.map((x) => ({
      hreflang: LOCALE_REGISTRY[x].bcp47,
      path: `/${x}/journal`,
    })),
  })),
  ...insights.filter((post) => post.body).map((post) => ({
    path: `/insights/${post.slug}`,
    lastmod: post.updated,
    changefreq: "monthly" as const,
    priority: "0.7",
    cluster: blogCluster(post.slug),
  })),
  ...BLOG_LOCALES.flatMap((l) =>
    getPosts(l).map((post) => ({
      path: `/${l}/journal/${post.slug}`,
      lastmod: post.updated,
      changefreq: "monthly" as const,
      priority: "0.7",
      cluster: blogCluster(post.slug),
    })),
  ),
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const homeCluster = new Set<string>([
          "/",
          ...LOCALES.filter((l) => l !== DEFAULT_LOCALE).map((l) => LOCALE_REGISTRY[l].prefix),
        ]);
        const alternates = (e: SitemapEntry) =>
          e.cluster
            ? [
                ...e.cluster.map(
                  (c) =>
                    `    <xhtml:link rel="alternate" hreflang="${c.hreflang}" href="${BASE_URL}${c.path}" />`,
                ),
                `    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${e.cluster[0].path}" />`,
              ]
            : homeCluster.has(e.path)
            ? [
                ...LOCALES.map(
                  (l) =>
                    `    <xhtml:link rel="alternate" hreflang="${LOCALE_REGISTRY[l].bcp47}" href="${BASE_URL}${LOCALE_REGISTRY[l].prefix || "/"}" />`,
                ),
                `    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}/" />`,
              ]
            : [];
        const urls = ENTRIES.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            ...alternates(e),
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
          ...urls,
          `</urlset>`,
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
