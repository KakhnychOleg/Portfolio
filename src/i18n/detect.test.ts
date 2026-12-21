import { describe, expect, it } from "vitest";
import { preferredLocale, shouldOpenUkrainian } from "./detect";

describe("preferredLocale", () => {
  it("is Ukrainian only when Ukrainian is the browser's first language", () => {
    expect(preferredLocale("uk-UA,uk;q=0.9,ru;q=0.8,en;q=0.7")).toBe("uk");
    expect(preferredLocale("uk")).toBe("uk");
    expect(preferredLocale("en;q=0.5, uk;q=0.9")).toBe("uk");
  });

  it("is English for Russian and every other language", () => {
    expect(preferredLocale("ru-RU,ru;q=0.9,uk;q=0.8,en;q=0.7")).toBe("en");
    expect(preferredLocale("de-CH,de;q=0.9")).toBe("en");
    expect(preferredLocale("en-US,en;q=0.9,uk;q=0.8")).toBe("en");
  });

  it("is English when the header is missing or broken", () => {
    expect(preferredLocale(null)).toBe("en");
    expect(preferredLocale("")).toBe("en");
    expect(preferredLocale("*")).toBe("en");
    expect(preferredLocale("uk;q=0,en")).toBe("en");
  });
});

describe("shouldOpenUkrainian", () => {
  const first = { acceptLanguage: "uk-UA", saved: undefined, fetchSite: "none" };

  it("applies to a first visit from outside", () => {
    expect(shouldOpenUkrainian(first)).toBe(true);
    expect(shouldOpenUkrainian({ ...first, fetchSite: "cross-site" })).toBe(true);
    expect(shouldOpenUkrainian({ ...first, fetchSite: null })).toBe(true);
  });

  it("never overrides the language the visitor picked", () => {
    expect(shouldOpenUkrainian({ ...first, saved: "en" })).toBe(false);
    expect(shouldOpenUkrainian({ ...first, saved: "uk", acceptLanguage: "ru" })).toBe(true);
  });

  it("leaves clicks inside the site alone", () => {
    expect(shouldOpenUkrainian({ ...first, fetchSite: "same-origin" })).toBe(false);
  });
});
