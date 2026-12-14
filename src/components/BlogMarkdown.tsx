import Markdown from "markdown-to-jsx";
import type { ComponentProps, ReactNode } from "react";

function safeHref(href = ""): string | undefined {
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  if (/^https:\/\//.test(href) || href.startsWith("#") || href.startsWith("mailto:")) return href;
  return undefined;
}

function ArticleLink({ href, children, ...props }: ComponentProps<"a">): ReactNode {
  const safe = safeHref(href);
  return (
    <a
      {...props}
      href={safe}
      {...(safe?.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="text-neon-signal underline decoration-neon-signal decoration-2 underline-offset-4 hover:bg-neon-signal hover:text-deep-ink"
    >
      {children}
    </a>
  );
}

function ArticleImage({ src, alt, ...props }: ComponentProps<"img">): ReactNode {
  const safe = safeHref(src);
  if (!safe || !alt?.trim()) return null;
  return (
    <img
      {...props}
      src={safe}
      alt={alt}
      loading="lazy"
      className="my-8 h-auto w-full border border-surface/20 object-cover"
    />
  );
}

export function BlogMarkdown({ content }: { content: string }) {
  return (
    <div className="blog-markdown min-w-0">
      <Markdown
        options={{
          disableParsingRawHTML: true,
          forceBlock: true,
          overrides: {
            h2: { props: { className: "mb-5 mt-14 break-words font-display text-headline-md first:mt-0 md:mb-4" } },
            h3: { props: { className: "mb-4 mt-10 break-words font-sans text-[20px] font-bold leading-[1.3] md:text-headline-sm md:font-normal" } },
            p: { props: { className: "my-5 text-[17px] leading-[1.75] text-surface/70 first:mt-0 md:text-body-md md:leading-relaxed" } },
            ul: { props: { className: "my-6 list-disc space-y-3 pl-6 text-[17px] leading-[1.7] text-surface/70 md:text-body-md" } },
            ol: { props: { className: "my-6 list-decimal space-y-3 pl-6 text-[17px] leading-[1.7] text-surface/70 md:text-body-md" } },
            li: { props: { className: "pl-1" } },
            blockquote: { props: { className: "my-10 border-l-4 border-neon-signal bg-surface/5 px-5 py-5 text-[17px] font-medium leading-[1.7] md:px-7 md:py-6 md:text-body-lg" } },
            a: { component: ArticleLink },
            img: { component: ArticleImage },
            hr: { props: { className: "my-12 border-surface/20" } },
            strong: { props: { className: "font-semibold text-surface" } },
          },
        }}
      >
        {content}
      </Markdown>
    </div>
  );
}
