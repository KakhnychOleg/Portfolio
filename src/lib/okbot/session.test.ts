import { describe, expect, it } from "vitest";
import { KEYS, type Store, isGone, markGone, markSeen, shouldAppear } from "./session";

const memory = (): Store & { data: Map<string, string> } => {
  const data = new Map<string, string>();
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) };
};

describe("shouldAppear", () => {
  it("draws the session once and remembers the draw", () => {
    const store = memory();
    expect(shouldAppear(store, () => 0.9)).toBe(false);
    expect(store.data.get(KEYS.roll)).toBe("0");
    // A lucky number later does not redraw the session.
    expect(shouldAppear(store, () => 0)).toBe(false);
  });

  it("appears on the first or the second eligible page of a drawn session", () => {
    const store = memory();
    const rands = [0.1, 0.8]; // drawn, then "not on this page"
    expect(shouldAppear(store, () => rands.shift() ?? 0.8)).toBe(false);
    expect(shouldAppear(store, () => 0.8)).toBe(true); // second page: always
  });

  it("never appears again after he was seen or thrown away", () => {
    const seen = memory();
    markSeen(seen);
    expect(shouldAppear(seen, () => 0)).toBe(false);
    const gone = memory();
    markGone(gone);
    expect(isGone(gone)).toBe(true);
    expect(shouldAppear(gone, () => 0)).toBe(false);
  });

  it("stays quiet without storage and never throws when it is blocked", () => {
    expect(shouldAppear(null, () => 0)).toBe(false);
    const broken: Store = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    expect(() => shouldAppear(broken, () => 0)).not.toThrow();
    expect(() => markGone(broken)).not.toThrow();
  });
});
