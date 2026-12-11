/**
 * JSON-LD schema generators for CLAMOA.
 * Values in [BRACKETS] are placeholders to be replaced by the brand owner.
 */

export const SITE_URL = "https://clamoa.com";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "CLAMOA",
  alternateName: "클라모아",
  url: SITE_URL,
  logo: `${SITE_URL}/__l5e/assets-v1/085b2230-7ab0-414e-abd3-c2dcbc1ed4a5/clamoa-logo.png`,
  sameAs: ["https://www.instagram.com/celeb_style_moa"],
  areaServed: ["KR", "JP", "TW", "CN"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "선릉로155길 23-3, 3층",
    addressLocality: "Gangnam-gu",
    addressRegion: "Seoul",
    addressCountry: "KR",
  },
  telephone: "+82-507-1322-0092",
};

/** One domain-level website identity shared by all locale home pages. */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "CLAMOA",
  alternateName: "클라모아",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#localbusiness`,
  parentOrganization: { "@id": `${SITE_URL}/#organization` },
  name: "CLAMOA",
  url: SITE_URL,
  image: `${SITE_URL}/__l5e/assets-v1/085b2230-7ab0-414e-abd3-c2dcbc1ed4a5/clamoa-logo.png`,
  telephone: "+82-507-1322-0092",
  address: {
    "@type": "PostalAddress",
    streetAddress: "선릉로155길 23-3, 3층",
    addressLocality: "Gangnam-gu",
    addressRegion: "Seoul",
    addressCountry: "KR",
  },
  areaServed: ["KR", "JP", "TW", "CN"],
};

export function serviceSchema(opts: {
  serviceType: string;
  name: string;
  description: string;
  url: string;
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: opts.serviceType,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    areaServed: opts.areaServed ?? ["KR"],
    provider: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "CLAMOA",
      url: SITE_URL,
    },
  };
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function jsonLdScriptProps(schema: unknown) {
  return {
    type: "application/ld+json" as const,
    dangerouslySetInnerHTML: { __html: JSON.stringify(schema) },
  };
}

export function faqJsonLdScripts(faqs: ReadonlyArray<{ q: string; a: string }>) {
  if (faqs.length === 0) return [];
  return [{
    type: "application/ld+json" as const,
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    }),
  }];
}
