import { connection, NextResponse } from "next/server";
import { getEmailProviderStatus } from "@/lib/email";
import { getIntegrationReadiness } from "@/lib/env.server";

/**
 * Non-secret integration readiness check.
 * Returns boolean presence flags only; never echoes environment variable values.
 */
export async function GET() {
  await connection();
  const integrations = getIntegrationReadiness();
  const email = getEmailProviderStatus();
  return NextResponse.json(
    {
      ok: true,
      integrations,
      email,
    },
    { status: 200 }
  );
}
