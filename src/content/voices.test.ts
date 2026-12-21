import { describe, expect, it } from "vitest";
import { en } from "./en/dictionary";
import { reviews } from "./sections";
import { uk } from "./uk/dictionary";

describe("recommendation excerpts", () => {
  it("quote the real LinkedIn text word for word", () => {
    expect(en.home.voices.items).toHaveLength(reviews.length);
    en.home.voices.items.forEach(({ quote, role }, i) => {
      expect(reviews[i].text).toContain(quote);
      expect(reviews[i].role).toContain(role);
    });
  });

  it("say that the Ukrainian ones are translated", () => {
    expect(uk.home.voices.items).toHaveLength(reviews.length);
    expect(uk.home.voices.note).not.toBe("");
  });
});
