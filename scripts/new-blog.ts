import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { MARKDOWN_LOCALES, type MarkdownLocale } from "./blog-compiler";

function argument(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

const locale = argument("locale");
const slug = argument("slug");
const title = argument("title");
if (!locale || !MARKDOWN_LOCALES.includes(locale as MarkdownLocale) || !slug || !title) {
  console.error('Usage: bun run blog:new -- --locale ko --slug my-post --title "글 제목" [--draft]');
  process.exit(1);
}
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error("Slug must contain lowercase letters, numbers, and single hyphens only.");
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const status = process.argv.includes("--draft") ? "draft" : "published";
const directory = path.join(process.cwd(), "content", "blog", locale);
const filePath = path.join(directory, `${slug}.md`);
await mkdir(directory, { recursive: true });
try {
  await writeFile(filePath, `---
title: ${JSON.stringify(title)}
excerpt: "여기에 핵심 요약을 한 문단으로 작성하세요."
category: "BRAND GUIDE"
status: ${status}
publishedAt: ${today}
updatedAt: ${today}
---

여기에 본문 첫 문단을 작성하세요. 독자의 질문에 바로 답합니다.

## 여기에 첫 번째 소제목을 작성하세요

여기에 본문 내용을 작성하세요. 확인되지 않은 실적이나 수치는 쓰지 마세요.
`, { flag: "wx" });
} catch (error) {
  if ((error as NodeJS.ErrnoException).code === "EEXIST") {
    console.error(`Refusing to overwrite existing post: ${path.relative(process.cwd(), filePath)}`);
    process.exit(1);
  }
  throw error;
}

console.log(`Created ${path.relative(process.cwd(), filePath)}`);
console.log("Replace every placeholder, then run `bun run blog:build` and `bun test scripts/*.test.*`.");
