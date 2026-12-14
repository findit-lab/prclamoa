import { describe, expect, test } from "bun:test";
import { compileMarkdownPosts, parseMarkdownPost, type MarkdownInput } from "./blog-compiler";

function input(overrides: Partial<MarkdownInput> = {}): MarkdownInput {
  return {
    locale: "ko",
    slug: "showroom-checklist",
    file: "content/blog/ko/showroom-checklist.md",
    source: `---
title: "쇼룸 준비 사항"
excerpt: "브랜드가 확인할 준비 사항입니다."
category: "BRAND GUIDE"
status: published
publishedAt: 2026-12-14
updatedAt: 2026-12-14
serviceSlug: celebrity-seeding
serviceLabel: "셀럽 협찬"
---

브랜드가 먼저 확인할 내용을 설명합니다.

## 준비 사항

- 제품 정보
- [서비스 보기](/services/celebrity-seeding)
`,
    ...overrides,
  };
}

describe("Markdown blog compiler", () => {
  test("accepts a complete published post and preserves its exact body", () => {
    const result = parseMarkdownPost(input());
    expect(result.errors).toEqual([]);
    expect(result.post?.title).toBe("쇼룸 준비 사항");
    expect(result.post?.body).toContain("## 준비 사항");
    expect(result.post?.published).toBe("2026-12-14");
  });

  test("preserves a safe thumbnail and rejects an unsafe thumbnail URL", () => {
    const accepted = parseMarkdownPost(input({ source: input().source.replace("updatedAt: 2026-12-14\n", 'updatedAt: 2026-12-14\nthumbnail: "/images/blog/showroom/cover.jpg"\n') }));
    expect(accepted.errors).toEqual([]);
    expect(accepted.post?.thumbnail).toBe("/images/blog/showroom/cover.jpg");

    const rejected = parseMarkdownPost(input({ source: input().source.replace("updatedAt: 2026-12-14\n", 'updatedAt: 2026-12-14\nthumbnail: "javascript:alert(1)"\n') }));
    expect(rejected.errors.some((error) => error.includes("thumbnail must use"))).toBe(true);
  });

  test("excludes a valid draft from all generated public posts", () => {
    const draft = input({ source: input().source.replace("status: published", "status: draft") });
    const result = compileMarkdownPosts([draft]);
    expect(result.errors).toEqual([]);
    expect(result.drafts).toBe(1);
    expect(result.posts.ko).toEqual([]);
  });

  test("rejects a published post without an excerpt", () => {
    const result = parseMarkdownPost(input({ source: input().source.replace('excerpt: "브랜드가 확인할 준비 사항입니다."\n', "") }));
    expect(result.errors).toContain("content/blog/ko/showroom-checklist.md: required field 'excerpt' is missing.");
  });

  test("rejects a slug that collides with an existing article", () => {
    const result = compileMarkdownPosts([input()], { ko: new Set(["showroom-checklist"]) });
    expect(result.errors).toContain("content/blog/ko/showroom-checklist.md: slug 'showroom-checklist' already exists in the legacy ko blog.");
  });

  test("rejects javascript links and active HTML", () => {
    const source = input().source.replace("- 제품 정보", "[잘못된 링크](javascript:alert(1))\n<script>alert(1)</script>");
    const result = parseMarkdownPost(input({ source }));
    expect(result.errors.some((error) => error.includes("raw active HTML"))).toBe(true);
    expect(result.errors.some((error) => error.includes("is unsafe. Use https"))).toBe(true);
  });

  test("requires a real H2 section and valid dates for publication", () => {
    const source = input().source.replace("## 준비 사항", "준비 사항").replace("updatedAt: 2026-12-14", "updatedAt: 2026-02-31");
    const result = parseMarkdownPost(input({ source }));
    expect(result.errors.some((error) => error.includes("at least one H2"))).toBe(true);
    expect(result.errors).toContain("content/blog/ko/showroom-checklist.md: updatedAt must be a real YYYY-MM-DD date.");
  });
});
