import { describe, expect, it } from "vitest";
import { en } from "@/content/en/dictionary";
import { uk } from "@/content/uk/dictionary";
import { isLocale, localeFromPrefix, localeOfPath, localePath, switchLocale } from "./config";
import { getContent } from "./content";
import { serviceSlugs } from "@/content/catalog";

describe("locale paths", () => {
  it("keeps English at the root and prefixes Ukrainian", () => {
    expect(localePath("en", "/")).toBe("/");
    expect(localePath("en", "/services")).toBe("/services");
    expect(localePath("uk", "/")).toBe("/ua");
    expect(localePath("uk", "/services/bug-fixing")).toBe("/ua/services/bug-fixing");
  });

  it("switches the same page between languages", () => {
    expect(switchLocale("/services/bug-fixing", "uk")).toBe("/ua/services/bug-fixing");
    expect(switchLocale("/ua/services/bug-fixing", "en")).toBe("/services/bug-fixing");
    expect(switchLocale("/ua", "en")).toBe("/");
    expect(switchLocale("/", "uk")).toBe("/ua");
    // Internal route paths, as the router may report them during prerendering.
    expect(switchLocale("/uk/services", "en")).toBe("/services");
    expect(switchLocale("/en/services", "uk")).toBe("/ua/services");
  });

  it("maps the /ua prefix to the uk language", () => {
    expect(localeFromPrefix("ua")).toBe("uk");
    expect(localeFromPrefix("uk")).toBeUndefined();
    expect(localeOfPath("/ua/blog")).toBe("uk");
    expect(localeOfPath("/blog")).toBe("en");
  });

  it("recognises locales", () => {
    expect(isLocale("uk")).toBe(true);
    expect(isLocale("de")).toBe(false);
  });
});

/** Every string leaf, by path, so missing or untranslated keys show up by name. */
function leaves(value: unknown, path = ""): Map<string, string> {
  const out = new Map<string, string>();
  if (typeof value === "string") out.set(path, value);
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value))
      for (const e of leaves(v, `${path}.${k}`)) out.set(...e);
  return out;
}

describe("dictionaries", () => {
  it("have the same keys and placeholders in both languages", () => {
    const a = leaves(en);
    const b = leaves(uk);
    expect([...b.keys()].sort()).toEqual([...a.keys()].sort());
    for (const [key, text] of a) {
      const ph = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort();
      expect(ph(b.get(key)!), key).toEqual(ph(text));
    }
  });

  it("translate every service page", () => {
    for (const slug of serviceSlugs) {
      expect(getContent("uk").services[slug].title).not.toBe(getContent("en").services[slug].title);
    }
  });
});
