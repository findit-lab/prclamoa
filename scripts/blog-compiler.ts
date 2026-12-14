import { SERVICE_SLUGS } from "../src/data/services/types";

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

export type MarkdownInput = {
  locale: MarkdownLocale;
  slug: string;
  file: string;
  source: string;
};

const REQUIRED_FIELDS = ["title", "excerpt", "category", "status", "publishedAt", "updatedAt"] as const;
const ALLOWED_FIELDS = new Set([
  ...REQUIRED_FIELDS,
  "serviceSlug",
  "serviceLabel",
  "thumbnail",
]);
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parseScalar(value: string): string {
  const trimmed = value.trim();
  if (trimmed.startsWith('"')) {
    try {
      const parsed: unknown = JSON.parse(trimmed);
      return typeof parsed === "string" ? parsed.trim() : "";
    } catch {
      return "";
    }
  }
  if (trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1).replace(/''/g, "'").trim();
  }
  return trimmed;
}

function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function safeMarkdownDestination(destination: string, image = false): boolean {
  if (destination.startsWith("/")) return !destination.startsWith("//");
  if (destination.startsWith("https://")) return true;
  return !image && (destination.startsWith("#") || destination.startsWith("mailto:"));
}

export function parseMarkdownPost(input: MarkdownInput): {
  post?: MarkdownPost;
  status?: "draft" | "published";
  errors: string[];
} {
  const errors: string[] = [];
  const { locale, slug, file } = input;
  const source = input.source.replace(/\r\n/g, "\n");
  const match = source.match(/^---\n([\s\S]*?)\n---\n?/);

  if (!MARKDOWN_LOCALES.includes(locale)) errors.push(`${file}: unsupported locale '${locale}'.`);
  if (!SLUG_PATTERN.test(slug)) errors.push(`${file}: slug must be lowercase letters, numbers, and hyphens.`);
  if (!match) return { errors: [...errors, `${file}: frontmatter must start and end with ---.`] };

  const data: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const separator = line.indexOf(":");
    if (separator < 1) {
      errors.push(`${file}: invalid frontmatter line '${line}'. Use key: value.`);
      continue;
    }
    const key = line.slice(0, separator).trim();
    if (!ALLOWED_FIELDS.has(key)) errors.push(`${file}: unsupported frontmatter field '${key}'.`);
    if (Object.hasOwn(data, key)) errors.push(`${file}: duplicate frontmatter field '${key}'.`);
    data[key] = parseScalar(line.slice(separator + 1));
  }

  for (const field of REQUIRED_FIELDS) {
    if (!data[field]) errors.push(`${file}: required field '${field}' is missing.`);
  }
  if (data.status && data.status !== "draft" && data.status !== "published") {
    errors.push(`${file}: status must be 'draft' or 'published'.`);
  }
  if (data.publishedAt && !validDate(data.publishedAt)) {
    errors.push(`${file}: publishedAt must be a real YYYY-MM-DD date.`);
  }
  if (data.updatedAt && !validDate(data.updatedAt)) {
    errors.push(`${file}: updatedAt must be a real YYYY-MM-DD date.`);
  }
  if (data.publishedAt && data.updatedAt && validDate(data.publishedAt) && validDate(data.updatedAt) && data.updatedAt < data.publishedAt) {
    errors.push(`${file}: updatedAt cannot be earlier than publishedAt.`);
  }
  if (data.serviceSlug && !(SERVICE_SLUGS as readonly string[]).includes(data.serviceSlug)) {
    errors.push(`${file}: unknown serviceSlug '${data.serviceSlug}'.`);
  }
  if (data.serviceSlug && !data.serviceLabel) {
    errors.push(`${file}: serviceLabel is required when serviceSlug is set.`);
  }
  if (!data.serviceSlug && data.serviceLabel) {
    errors.push(`${file}: serviceLabel requires serviceSlug.`);
  }
  if (data.thumbnail && !safeMarkdownDestination(data.thumbnail, true)) {
    errors.push(`${file}: thumbnail must use an absolute https URL or a root-relative path.`);
  }

  const body = source.slice(match[0].length).trim();
  const status = data.status === "published" ? "published" : "draft";
  if (status === "published") {
    if (!body) errors.push(`${file}: a published post needs a Markdown body.`);
    if (!/^##\s+\S/m.test(body)) errors.push(`${file}: a published post needs at least one H2 (##) section.`);
    if (/^#\s+/m.test(body)) errors.push(`${file}: do not use H1 in the body; the page title supplies the only H1.`);
    if (/\b(?:TODO|TBD)\b|\[작성 필요\]|여기에 (?:핵심|본문)/.test(`${data.excerpt ?? ""}\n${body}`)) {
      errors.push(`${file}: replace template placeholders before publishing.`);
    }
  }

  if (/<\s*(?:script|iframe|object|embed|form)\b|\son\w+\s*=/i.test(body)) {
    errors.push(`${file}: raw active HTML and inline event handlers are not allowed.`);
  }
  for (const image of body.matchAll(/!\[([^\]]*)\]\(\s*([^\s)]+)(?:\s+[^)]*)?\)/g)) {
    if (!image[1]?.trim()) errors.push(`${file}: every image needs descriptive alt text.`);
    if (image[2] && !safeMarkdownDestination(image[2], true)) {
      errors.push(`${file}: image '${image[2]}' must use an absolute https URL or a root-relative path.`);
    }
  }
  for (const link of body.matchAll(/(?<!!)\[[^\]]+\]\(\s*([^\s)]+)(?:\s+[^)]*)?\)/g)) {
    if (link[1] && !safeMarkdownDestination(link[1])) {
      errors.push(`${file}: link '${link[1]}' is unsafe. Use https, /, #, or mailto.`);
    }
  }

  if (errors.length > 0) return { status, errors };
  const post: MarkdownPost = {
    slug,
    title: data.title!,
    excerpt: data.excerpt!,
    category: data.category!,
    published: data.publishedAt!,
    updated: data.updatedAt!,
    ...(data.serviceSlug ? { serviceSlug: data.serviceSlug, serviceLabel: data.serviceLabel! } : {}),
    ...(data.thumbnail ? { thumbnail: data.thumbnail } : {}),
    body,
  };
  return { post, status, errors };
}

export function compileMarkdownPosts(
  inputs: MarkdownInput[],
  reservedSlugs: Partial<Record<MarkdownLocale, ReadonlySet<string>>> = {},
): { posts: Record<MarkdownLocale, MarkdownPost[]>; drafts: number; errors: string[] } {
  const posts: Record<MarkdownLocale, MarkdownPost[]> = { ko: [], en: [], ja: [], zh: [], vi: [], th: [] };
  const seen: Record<MarkdownLocale, Set<string>> = {
    ko: new Set(), en: new Set(), ja: new Set(), zh: new Set(), vi: new Set(), th: new Set(),
  };
  const errors: string[] = [];
  let drafts = 0;

  for (const input of inputs) {
    if (reservedSlugs[input.locale]?.has(input.slug)) {
      errors.push(`${input.file}: slug '${input.slug}' already exists in the legacy ${input.locale} blog.`);
    }
    if (seen[input.locale].has(input.slug)) {
      errors.push(`${input.file}: duplicate Markdown slug '${input.slug}' in ${input.locale}.`);
    }
    seen[input.locale].add(input.slug);
    const parsed = parseMarkdownPost(input);
    errors.push(...parsed.errors);
    if (parsed.status === "draft") drafts += 1;
    if (parsed.status === "published" && parsed.post) posts[input.locale].push(parsed.post);
  }

  for (const locale of MARKDOWN_LOCALES) {
    posts[locale].sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title));
  }
  return { posts, drafts, errors };
}
