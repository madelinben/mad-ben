// shortcut: per-isolate token bucket. Isolates are not shared, so the real limit is approximate.
// Upgrade path: a Cloudflare rate-limiting rule applied from the deploy workflow (token with that scope).
const buckets = new Map<string, { tokens: number; at: number }>();
const MAX_KEYS = 5000;

export function allow(key: string, limit = 60, windowMs = 60_000, now = Date.now()): boolean {
  const b = buckets.get(key) ?? { tokens: limit, at: now };
  b.tokens = Math.min(limit, b.tokens + ((now - b.at) / windowMs) * limit);
  b.at = now;
  const ok = b.tokens >= 1;
  if (ok) b.tokens -= 1;
  if (buckets.size >= MAX_KEYS) buckets.clear();
  buckets.set(key, b);
  return ok;
}
