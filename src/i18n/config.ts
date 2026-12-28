export const LOCALES = ["ko", "en", "ja", "zh", "vi", "th"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ko";

export const SITE_URL = "https://clamoa.com";

export interface LocaleEntry {
  /** internal code */
  code: Locale;
  /** BCP47 tag used for html[lang] and hreflang */
  bcp47: string;
  /** URL prefix; empty string for the default locale */
  prefix: string;
  /** text direction */
  dir: "ltr" | "rtl";
  /** label shown in the language switcher */
  label: string;
  /** short label (nav chip) */
  short: string;
  /** Open Graph locale */
  ogLocale: string;
  /** flag emoji shown in the language switcher */
  flag: string;
  /** country name in English */
  country: string;
}

export const LOCALE_REGISTRY: Record<Locale, LocaleEntry> = {
  ko: {
    code: "ko",
    bcp47: "ko-KR",
    prefix: "",
    dir: "ltr",
    label: "한국어",
    short: "KO",
    ogLocale: "ko_KR",
    flag: "🇰🇷",
    country: "Korea",
  },
  en: {
    code: "en",
    bcp47: "en",
    prefix: "/en",
    dir: "ltr",
    label: "English",
    short: "EN",
    ogLocale: "en_US",
    flag: "🇺🇸",
    country: "USA",
  },
  ja: {
    code: "ja",
    bcp47: "ja-JP",
    prefix: "/ja",
    dir: "ltr",
    label: "日本語",
    short: "JA",
    ogLocale: "ja_JP",
    flag: "🇯🇵",
    country: "Japan",
  },
  zh: {
    code: "zh",
    bcp47: "zh-Hans",
    prefix: "/zh",
    dir: "ltr",
    label: "简体中文",
    short: "ZH",
    ogLocale: "zh_CN",
    flag: "🇨🇳",
    country: "China",
  },
  vi: {
    code: "vi",
    bcp47: "vi-VN",
    prefix: "/vi",
    dir: "ltr",
    label: "Tiếng Việt",
    short: "VI",
    ogLocale: "vi_VN",
    flag: "🇻🇳",
    country: "Vietnam",
  },
  th: {
    code: "th",
    bcp47: "th-TH",
    prefix: "/th",
    dir: "ltr",
    label: "ไทย",
    short: "TH",
    ogLocale: "th_TH",
    flag: "🇹🇭",
    country: "Thailand",
  },
};

/** Absolute URL of the home page for a locale. */
export function localeHomeUrl(locale: Locale): string {
  const prefix = LOCALE_REGISTRY[locale].prefix;
  return `${SITE_URL}${prefix || "/"}`;
}

/** Path (relative) of the home page for a locale. */
export function localeHomePath(locale: Locale): string {
  return LOCALE_REGISTRY[locale].prefix || "/";
}

/**
 * Reciprocal hreflang link tags for the home page cluster, including x-default.
 * Only emit for indexable pages.
 */
export function homeAlternateLinks() {
  return [
    ...LOCALES.map((l) => ({
      rel: "alternate" as const,
      hreflang: LOCALE_REGISTRY[l].bcp47,
      href: localeHomeUrl(l),
    })),
    { rel: "alternate" as const, hreflang: "x-default", href: localeHomeUrl(DEFAULT_LOCALE) },
  ];
}

export function ogLocaleAlternates(current: Locale, within: readonly Locale[] = LOCALES) {
  return within
    .filter((l) => l !== current)
    .map((l) => ({
      property: "og:locale:alternate",
      content: LOCALE_REGISTRY[l].ogLocale,
    }));
}

/** Absolute social preview image; dimensions match the existing image bytes. */
export const OG_IMAGE_URL =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/d0eb9144-01b3-4e9b-9a42-32d0d432ffc0";

/** Localized alt text for the shared social preview image. */
const OG_IMAGE_ALT: Record<Locale, string> = {
  ko: "CLAMOA — 패션 PR 에이전시",
  en: "CLAMOA — Korean fashion PR agency",
  ja: "CLAMOA — 韓国ファッションPRエージェンシー",
  zh: "CLAMOA — 韩国时尚公关公司",
  vi: "CLAMOA — Agency PR thời trang Hàn Quốc",
  th: "CLAMOA — เอเจนซี PR แฟชั่นเกาหลี",
};

/** og/twitter image tags with locale-specific alt text. */
export function socialImageMeta(locale: Locale) {
  return [
    { property: "og:image", content: OG_IMAGE_URL },
    { property: "og:image:width", content: "1344" },
    { property: "og:image:height", content: "768" },
    { property: "og:image:alt", content: OG_IMAGE_ALT[locale] },
    { property: "og:site_name", content: "CLAMOA" },
    { name: "twitter:image", content: OG_IMAGE_URL },
    { name: "twitter:image:alt", content: OG_IMAGE_ALT[locale] },
  ];
}


/** Detect the locale from a pathname (used by the root layout for html[lang]). */
export function localeFromPathname(pathname: string): Locale {
  const seg = pathname.split("/").filter(Boolean)[0];
  return (LOCALES as readonly string[]).includes(seg ?? "") ? (seg as Locale) : DEFAULT_LOCALE;
}
