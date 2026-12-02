import { describe, expect, it } from "vitest";
import { fmt } from "./format";

describe("fmt", () => {
  it("fills placeholders and leaves unknown ones", () => {
    expect(fmt("Show {n} more ({rest} left)", { n: 6, rest: 10 })).toBe("Show 6 more (10 left)");
    expect(fmt("Hi {who}", {})).toBe("Hi {who}");
  });
});
