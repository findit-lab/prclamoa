# Project decisions
- Share CLAMO.AI FAQ copy between visible native disclosures and head JSON-LD through src/data/clamo-ai.ts to prevent answer drift.
- Emit WebSite JSON-LD through the shared home head helper, with a stable domain-level ID and publisher reference, so locale homes describe one website.
- Keep AI discovery summaries factual and limited to public content; llms files are optional discovery aids, not ranking guarantees.
- Keep the SEO HTTP audit in scripts and read-only: it never submits forms, writes live data, or equates HTTP reachability with Google indexing.
- Serve the favicon as a small square PNG in public/ and declare it in the root head, so browser icons load directly without CDN indirection.
- Compile Markdown posts from content/blog into src/data/blog/generated.ts with scripts/build-blog.ts; only validated published posts enter the six locale blogs, and generated data must not be edited directly.
