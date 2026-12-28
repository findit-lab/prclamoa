import { expect, test } from "bun:test";

test("SEO audit detects Google indexing and snippet restrictions without network requests", () => {
  const result = Bun.spawnSync(["python3", "-B", "scripts/test-seo-audit.py"], {
    stdout: "pipe",
    stderr: "pipe",
  });
  expect(new TextDecoder().decode(result.stderr)).toContain("OK");
  expect(result.exitCode).toBe(0);
});