import { validateAndAuditWebsite } from "../tools";
import type { OrchestratorInput, WebsiteAuditFinding } from "../types";

export const WEBSITE_AUDIT_AGENT_ID = "website-audit" as const;

export async function runWebsiteAuditAgent(params: {
  input: OrchestratorInput;
  modelAuditFinding?: WebsiteAuditFinding;
}): Promise<WebsiteAuditFinding | undefined> {
  if (params.modelAuditFinding) {
    return params.modelAuditFinding;
  }

  const targetUrl = params.input.targetWebsiteUrl?.trim();
  if (!targetUrl) {
    return undefined;
  }

  const outcome = await validateAndAuditWebsite(
    { targetUrl },
    { skipLiveFetch: params.input.dryRunWithoutModel }
  );
  return outcome.ok ? outcome.data : undefined;
}
