import { describe, expect, it } from "vitest";
import { en } from "@/content/en/dictionary";
import { uk } from "@/content/uk/dictionary";
import { isLocale, localeFromPrefix, localeOfPath, localePath, switchLocale } from "./config";
import { getContent } from "./content";
import { expertiseSlugs } from "@/content/expertise";

describe("locale paths", () => {
  it("keeps English at the root and prefixes Ukrainian", () => {
    expect(localePath("en", "/")).toBe("/");
    expect(localePath("en", "/work")).toBe("/work");
    expect(localePath("uk", "/")).toBe("/ua");
    expect(localePath("uk", "/expertise/headless-cms")).toBe("/ua/expertise/headless-cms");
  });

  it("switches the same page between languages", () => {
    expect(switchLocale("/expertise/headless-cms", "uk")).toBe("/ua/expertise/headless-cms");
    expect(switchLocale("/ua/expertise/headless-cms", "en")).toBe("/expertise/headless-cms");
    expect(switchLocale("/ua", "en")).toBe("/");
    expect(switchLocale("/", "uk")).toBe("/ua");
    // Internal route paths, as the router may report them during prerendering.
    expect(switchLocale("/uk/work", "en")).toBe("/work");
    expect(switchLocale("/en/work", "uk")).toBe("/ua/work");
  });

  it("maps the /ua prefix to the uk language", () => {
    expect(localeFromPrefix("ua")).toBe("uk");
    expect(localeFromPrefix("uk")).toBeUndefined();
    expect(localeOfPath("/ua/about")).toBe("uk");
    expect(localeOfPath("/about")).toBe("en");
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

  it("translate every expertise page with the same structure", () => {
    const en = getContent("en").expertise;
    const uk = getContent("uk").expertise;
    for (const slug of expertiseSlugs) {
      expect(uk[slug].title, slug).not.toBe(en[slug].title);
      expect([...leaves(uk[slug]).keys()].sort(), slug).toEqual(
        [...leaves(en[slug]).keys()].sort(),
      );
    }
  });

  it("keep meta descriptions within 155 characters", () => {
    for (const locale of ["en", "uk"] as const) {
      const { t, expertise } = getContent(locale);
      const metas = [
        t.meta.description,
        ...Object.values(t.pages).flatMap((p) =>
          "metaDescription" in p ? [p.metaDescription] : [],
        ),
        ...Object.values(expertise).map((x) => x.metaDescription),
      ];
      for (const m of metas) expect(m.length, m).toBeLessThanOrEqual(155);
    }
  });
});
