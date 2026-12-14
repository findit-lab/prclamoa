import { GENERATED_MARKDOWN_POSTS } from "./blog/generated";

export type Insight = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** Slug under /services/<slug> this insight is tied to, if any. */
  serviceSlug?: string;
  serviceLabel?: string;
  /** Complete Markdown body. */
  body?: string;
  published?: string;
  updated?: string;
  thumbnail?: string;
};

export const insights: Insight[] = GENERATED_MARKDOWN_POSTS.ko;

export function getInsightsForService(serviceSlug: string | undefined): Insight[] {
  if (!serviceSlug) return [];
  return insights.filter((i) => i.serviceSlug === serviceSlug);
}

export function getInsightBySlug(slug: string): Insight | undefined {
  return insights.find((i) => i.slug === slug);
}
