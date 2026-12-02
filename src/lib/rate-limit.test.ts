import { describe, expect, it } from "vitest";
import { createRateLimiter } from "./rate-limit";

describe("rate limiter", () => {
  it("allows up to the limit per window, then blocks with a retry time", () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(limiter.check("ip", 0).ok).toBe(true);
    expect(limiter.check("ip", 100).ok).toBe(true);
    expect(limiter.check("ip", 200)).toEqual({ ok: false, retryAfter: 1 });
    expect(limiter.check("other", 200).ok).toBe(true);
  });

  it("resets after the window", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000 });
    limiter.check("ip", 0);
    expect(limiter.check("ip", 500).ok).toBe(false);
    expect(limiter.check("ip", 1000).ok).toBe(true);
  });
});
