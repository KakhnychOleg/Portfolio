// Fixed-window rate limiter kept in memory. On serverless each instance has its own memory, so this
// stops bursts from one client, not a distributed attack. Swap for a shared store (e.g. Redis) if needed.

export interface RateLimiter {
  check(key: string, now?: number): { ok: boolean; retryAfter: number };
}

export function createRateLimiter({
  limit,
  windowMs,
}: {
  limit: number;
  windowMs: number;
}): RateLimiter {
  const hits = new Map<string, { count: number; reset: number }>();
  return {
    check(key, now = Date.now()) {
      // Drop expired entries so the map can't grow without bound.
      if (hits.size > 5000) for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
      const entry = hits.get(key);
      if (!entry || entry.reset <= now) {
        hits.set(key, { count: 1, reset: now + windowMs });
        return { ok: true, retryAfter: 0 };
      }
      entry.count += 1;
      if (entry.count > limit)
        return { ok: false, retryAfter: Math.ceil((entry.reset - now) / 1000) };
      return { ok: true, retryAfter: 0 };
    },
  };
}
