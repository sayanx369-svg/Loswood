interface RateEntry {
  timestamps: number[];
}

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

const store = new Map<string, RateEntry>();

export function checkRateLimit(clientKey: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const existing = store.get(clientKey);
  const validTimestamps = existing
    ? existing.timestamps.filter((ts) => now - ts < WINDOW_MS)
    : [];

  if (validTimestamps.length >= MAX_REQUESTS) {
    const oldest = validTimestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((WINDOW_MS - (now - oldest)) / 1000)
    );
    store.set(clientKey, { timestamps: validTimestamps });
    return { allowed: false, retryAfterSeconds };
  }

  validTimestamps.push(now);
  store.set(clientKey, { timestamps: validTimestamps });

  // Prevent unbounded map growth across long-lived server instances
  if (store.size > 1000) {
    for (const [key, entry] of store.entries()) {
      const active = entry.timestamps.filter((ts) => now - ts < WINDOW_MS);
      if (active.length === 0) {
        store.delete(key);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "local";
}
