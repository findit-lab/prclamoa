export type BlogSection = {
  heading: string;
  paragraphs: string[];
};

type BlogPostBase = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date of last significant content change. */
  updated: string;
  /** Slug under /services/<slug> this post is tied to, if any. */
  serviceSlug?: string;
  serviceLabel?: string;
  /** Optional list thumbnail; root-relative or absolute HTTPS image URL. */
  thumbnail?: string;
};

export type BlogPost = BlogPostBase & (
  | {
      intro: string;
      sections: BlogSection[];
      takeaway: string;
      body?: never;
      published?: string;
    }
  | {
      body: string;
      published: string;
      intro?: never;
      sections?: never;
      takeaway?: never;
    }
);
