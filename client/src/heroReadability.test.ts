import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("Dallas skyline", () => {
  const css = readFileSync(new URL("./index.css", import.meta.url), "utf8");
  const home = readFileSync(new URL("./pages/Home.tsx", import.meta.url), "utf8");

  it("keeps the strong shadow on the heading without filtering the skyline", () => {
    expect(home).toContain("0 2px 12px rgba(0,0,0,0.75)");
    expect(css.match(/\.parallax-hero\s*\{[^}]+\}/g)?.join(" ")).not.toContain("filter:");
    expect(css).toContain("rgba(3,14,28,.10)");
    expect(css).toContain("rgba(3,14,28,.04)");
  });

  it("retains desktop parallax and the mobile fallback", () => {
    expect(css).toContain("background-attachment: fixed");
    expect(css).toContain("background-attachment: scroll");
  });
});
