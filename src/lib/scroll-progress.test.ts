import { describe, expect, it } from "vitest";
import { scrollProgress } from "./scroll-progress";

describe("scrollProgress", () => {
  const at = (top: number) => scrollProgress({ top, height: 400 }, 1000, 0.8, 0.4);

  it("is 0 before the top reaches the first line and 1 after the bottom passes the second", () => {
    expect(at(900)).toBe(0);
    expect(at(800)).toBe(0);
    expect(at(0)).toBe(1);
    expect(at(-500)).toBe(1);
  });

  it("grows evenly in between", () => {
    expect(at(400)).toBeCloseTo(0.5);
  });

  it("does not divide by zero for an element without height", () => {
    expect(scrollProgress({ top: 700, height: 0 }, 1000, 0.6, 0.6)).toBe(0);
    expect(scrollProgress({ top: 500, height: 0 }, 1000, 0.6, 0.6)).toBe(1);
  });
});
