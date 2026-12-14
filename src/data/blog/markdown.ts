export const MARKDOWN_LOCALES = ["ko", "en", "ja", "zh", "vi", "th"] as const;
export type MarkdownLocale = (typeof MARKDOWN_LOCALES)[number];

export type MarkdownPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  published: string;
  updated: string;
  serviceSlug?: string;
  serviceLabel?: string;
  thumbnail?: string;
  body: string;
};
