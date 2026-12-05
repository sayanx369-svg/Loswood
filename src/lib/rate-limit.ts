interface RateEntry {
  timestamps: number[];
}

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

const store = new Map<string, RateEntry>();

export function checkConfigurableRateLimit(
  clientKey: string,
  maxRequests: number,
  windowMs: number
): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const existing = store.get(clientKey);
  const validTimestamps = existing
    ? existing.timestamps.filter((ts) => now - ts < windowMs)
    : [];

  if (validTimestamps.length >= maxRequests) {
    const oldest = validTimestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((windowMs - (now - oldest)) / 1000)
    );
    store.set(clientKey, { timestamps: validTimestamps });
    return { allowed: false, retryAfterSeconds };
  }

  validTimestamps.push(now);
  store.set(clientKey, { timestamps: validTimestamps });

  if (store.size > 1000) {
    for (const [key, entry] of store.entries()) {
      const active = entry.timestamps.filter((ts) => now - ts < windowMs);
      if (active.length === 0) {
        store.delete(key);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function checkRateLimit(clientKey: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  return checkConfigurableRateLimit(clientKey, MAX_REQUESTS, WINDOW_MS);
}

export function resetRateLimitsForTest(): void {
  store.clear();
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
