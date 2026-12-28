# CLAUDE.md — CLAMOA blog workflow

## Task
Write and maintain blog articles as Markdown under `content/blog/<locale>/<slug>.md`. Reuse the existing Insights/Journal design and routes; do not create another blog system.

## Authoring rules
- Read `content/blog/README.md` and `_template.md` before creating a post.
- Use locales `ko`, `en`, `ja`, `zh`, `vi`, `th`. Korean uses `/insights`; other locales use `/<locale>/journal`.
- Write for fashion brand owners and marketers. Be concrete, factual, concise, and useful; do not invent client names, campaign results, prices, quotes, statistics, or sources.
- The title and excerpt come only from frontmatter. Start the body with a direct answer and use at least one `##` section. Never add an H1 in the body.
- Use the site's actual service slugs and existing internal routes. Every visible claim must be supported by supplied material or existing public CLAMOA information.
- Localize terminology and CTA naturally in each language. Do not silently publish a Korean article on a foreign-language route.
- Set `status: draft` for unfinished or unreviewed work. Only validated `published` posts enter public data. Do not change `updatedAt` without a significant content edit.
- Do not edit `src/data/blog/generated.ts` directly. Do not change unrelated design, contact delivery, analytics, UTM tracking, or publishing settings.
- Prioritize original, useful fashion-brand guidance grounded in supplied first-hand experience. Ask for missing case evidence; do not manufacture it or mass-produce query-variation articles.
- AI-assisted drafts require factual and source review before publication. Use headings for readers, not forced chunk sizes, keyword quotas, or AI-only hidden content.
- Google Search does not use llms.txt for visibility or rankings, and no special AI schema is required. Keep accurate existing structured data; do not add FAQs solely for AI search.

## Commands
```bash
bun run blog:new -- --locale ko --slug example-slug --title "실제 제목" --draft
bun run blog:build
bun test scripts/*.test.*
bun run blog:check
oj typecheck -b --noEmit
```

Inspect the affected locale's list and detail in the browser when UI or rendering changes. Confirm SSR HTML contains the article H1 and body. Commit both the Markdown source and generated data when the user asks for a commit. Git push and Lovable Publish are separate operations; never claim the live site changed without an actual publish and production check. Never submit the contact form as a test.
