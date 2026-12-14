import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { BlogMarkdown } from "../src/components/BlogMarkdown";

describe("BlogMarkdown", () => {
  test("renders headings, lists, and safe internal links", () => {
    const html = renderToStaticMarkup(<BlogMarkdown content={"첫 문단입니다.\n\n## 준비 사항\n\n- 제품 정보\n- [서비스](/services/celebrity-seeding)"} />);
    expect(html).toContain("<h2");
    expect(html).toContain("<li");
    expect(html).toContain('href="/services/celebrity-seeding"');
  });

  test("does not execute raw script HTML or expose unsafe link destinations", () => {
    const html = renderToStaticMarkup(<BlogMarkdown content={"<script>alert(1)</script>\n\n[클릭](javascript:alert(1))"} />);
    expect(html).not.toContain("<script");
    expect(html).not.toContain('href="javascript:');
  });

  test("requires image alt text and only renders safe image URLs", () => {
    const safe = renderToStaticMarkup(<BlogMarkdown content={"![쇼룸 내부](/showroom.jpg)"} />);
    const unsafe = renderToStaticMarkup(<BlogMarkdown content={"![](javascript:alert(1))"} />);
    expect(safe).toContain('alt="쇼룸 내부"');
    expect(unsafe).not.toContain("<img");
  });
});
