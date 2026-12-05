import { timingSafeEqual } from "node:crypto";

export interface AdminAuthResult {
  authorized: boolean;
  reason?: string;
  mode: "secret_verified" | "explicit_dev_opt_in" | "denied";
}

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

/**
 * Verifies admin authorization for internal AI testing endpoints.
 * Security policy:
 * - Never trusts HTTP `Host` headers to infer localhost.
 * - Requires `LOSEWOOD_ADMIN_SECRET` via `x-losewood-admin-secret` header using
 *   constant-time comparison across production, test, and default development.
 * - Only permits unauthenticated dev usage if BOTH `NODE_ENV === "development"`
 *   AND `LOSEWOOD_ALLOW_LOCAL_DEV_ADMIN === "true"` AND no reverse-proxy
 *   `x-forwarded-host` / `x-forwarded-for` headers are present.
 */
export function verifyAdminRequest(request: Request): AdminAuthResult {
  const configuredSecret = process.env.LOSEWOOD_ADMIN_SECRET?.trim() ?? "";
  const suppliedSecret =
    request.headers.get("x-losewood-admin-secret")?.trim() ?? "";

  if (configuredSecret.length > 0) {
    if (suppliedSecret.length > 0 && safeCompare(configuredSecret, suppliedSecret)) {
      return { authorized: true, mode: "secret_verified" };
    }
    return {
      authorized: false,
      mode: "denied",
      reason: "Valid admin secret header required.",
    };
  }

  const hasProxyForwarding =
    Boolean(request.headers.get("x-forwarded-host")) ||
    Boolean(request.headers.get("x-forwarded-for"));

  if (
    process.env.NODE_ENV === "development" &&
    process.env.LOSEWOOD_ALLOW_LOCAL_DEV_ADMIN === "true" &&
    !hasProxyForwarding
  ) {
    return { authorized: true, mode: "explicit_dev_opt_in" };
  }

  return {
    authorized: false,
    mode: "denied",
    reason:
      "LOSEWOOD_ADMIN_SECRET is not configured on the server.",
  };
}
