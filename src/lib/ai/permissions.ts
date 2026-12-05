import type {
  ApprovalActionType,
  ApprovalRequest,
  PermissionAction,
  PermissionLevel,
} from "./types";

export const MAX_AUTONOMOUS_DISCOUNT_PERCENT = 0;

export const INITIAL_PERMISSION_POLICY: Record<
  PermissionAction,
  PermissionLevel
> = {
  internal_research: "autonomous",
  public_website_audit: "autonomous",
  lead_qualification: "autonomous",
  demo_website_build: "autonomous",
  draft_proposal: "autonomous",
  pricing_calculation: "autonomous",
  incoming_support_reply: "autonomous_within_rules",
  external_customer_message: "approval_required",
  final_quotation: "approval_required",
  discount_outside_limit: "approval_required",
  customer_commitment: "approval_required",
  payment_verification: "approval_required",
  production_deployment: "approval_required",
  destructive_db_or_domain_change: "approval_required",
  payment_or_refund: "approval_required",
};

/**
 * Capabilities explicitly disabled across every agent role.
 */
export const FORBIDDEN_AGENT_CAPABILITIES = [
  "arbitrary_shell_execution",
  "unrestricted_database_access",
  "firebase_sdk_or_services",
  "instagram_outbound_messaging",
  "whatsapp_outbound_messaging",
  "payment_gateway_charges_or_refunds",
  "autonomous_cold_outreach",
  "destructive_schema_or_dns_mutations",
] as const;

export function getPermissionLevel(action: PermissionAction): PermissionLevel {
  return INITIAL_PERMISSION_POLICY[action];
}

export function createApprovalRequest(input: {
  action: ApprovalActionType;
  summary: string;
  targetAudience: string;
  blockingReason: string;
}): ApprovalRequest {
  return {
    id: `APR-${input.action.toUpperCase()}`,
    action: input.action,
    level: "approval_required",
    summary: input.summary.trim(),
    targetAudience: input.targetAudience.trim(),
    blockingReason: input.blockingReason.trim(),
    status: "pending_owner_approval",
  };
}

export function detectRequestedApprovals(params: {
  requestText: string;
  requestedDiscountPercent?: number;
  isIncomingSupportQuestion?: boolean;
  includeExternalContactIntent?: boolean;
  requestedFinalQuote?: boolean;
  requestedCommitment?: boolean;
  requestedPaymentVerification?: boolean;
  requestedDeployment?: boolean;
  requestedDestructiveAction?: boolean;
  requestedPaymentAction?: boolean;
}): ApprovalRequest[] {
  const lower = params.requestText.toLowerCase();
  const requests: ApprovalRequest[] = [];

  // 1. Outbound new sales messages (note: incoming support questions within rules stay draftable unless requesting external sales send)
  const wantsOutboundSales =
    Boolean(params.includeExternalContactIntent) ||
    (!params.isIncomingSupportQuestion &&
      /\b(send outreach|cold email|cold outreach|email client|reply to lead|message lead|whatsapp outreach|instagram dm|send proposal to client)\b/.test(
        lower
      ));
  if (wantsOutboundSales) {
    requests.push(
      createApprovalRequest({
        action: "external_customer_message",
        summary: "Outbound sales message or external customer communication",
        targetAudience: "Prospective or active client",
        blockingReason:
          "Sending new outbound sales messages requires explicit Losewood owner approval before dispatch.",
      })
    );
  }

  // 2. Final quotations
  const wantsFinalQuote =
    Boolean(params.requestedFinalQuote) ||
    /\b(final quote|final quotation|binding quote|statement of work|sow|send invoice)\b/.test(
      lower
    );
  if (wantsFinalQuote) {
    requests.push(
      createApprovalRequest({
        action: "final_quotation",
        summary: "Formal final INR quotation issuance",
        targetAudience: "Client commercial sign-off",
        blockingReason:
          "Draft INR estimates are autonomous within pricing rules; formal final quotations require owner approval.",
      })
    );
  }

  // 3. Discounts outside approved limits (> MAX_AUTONOMOUS_DISCOUNT_PERCENT)
  const mentionedDiscount = lower.match(/(\d+(?:\.\d+)?)\s*%\s*discount/);
  const discountPct =
    typeof params.requestedDiscountPercent === "number"
      ? params.requestedDiscountPercent
      : mentionedDiscount
      ? Number(mentionedDiscount[1])
      : 0;

  if (
    discountPct > MAX_AUTONOMOUS_DISCOUNT_PERCENT ||
    /\b(discount|waive fee|reduce price|special price|concession)\b/.test(lower)
  ) {
    requests.push(
      createApprovalRequest({
        action: "discount_outside_limit",
        summary: `Pricing discount or fee concession requested (${
          discountPct > 0 ? `${discountPct}%` : "custom"
        }; autonomous limit is ${MAX_AUTONOMOUS_DISCOUNT_PERCENT}%)`,
        targetAudience: "Owner commercial approval",
        blockingReason: `Discounts above ${MAX_AUTONOMOUS_DISCOUNT_PERCENT}% exceed automated authority and require owner sign-off.`,
      })
    );
  }

  // 4. Confirming customer commitments (binding dates, bespoke deliverables)
  const wantsCommitment =
    Boolean(params.requestedCommitment) ||
    /\b(guarantee launch|promise deadline|confirm delivery date|commit to deliver|binding deadline|sla guarantee)\b/.test(
      lower
    );
  if (wantsCommitment) {
    requests.push(
      createApprovalRequest({
        action: "customer_commitment",
        summary: "Confirming binding timeline, deliverable guarantee, or client commitment",
        targetAudience: "Client contract & delivery schedule",
        blockingReason:
          "Binding deadlines and commercial commitments require direct owner confirmation.",
      })
    );
  }

  // 5. Manual payment verification
  const wantsPaymentVerify =
    Boolean(params.requestedPaymentVerification) ||
    /\b(verify payment|confirm payment|check utr|bank transfer|upi receipt|mark invoice paid|manual payment)\b/.test(
      lower
    );
  if (wantsPaymentVerify) {
    requests.push(
      createApprovalRequest({
        action: "payment_verification",
        summary: "Manual milestone or invoice payment verification",
        targetAudience: "Losewood billing & project kickoff gate",
        blockingReason:
          "Payment verification must be reviewed and confirmed manually by the Losewood owner.",
      })
    );
  }

  // 6. Publishing production websites
  const wantsDeploy =
    Boolean(params.requestedDeployment) ||
    /\b(deploy to production|publish website|go live|push live|production deployment)\b/.test(
      lower
    );
  if (wantsDeploy) {
    requests.push(
      createApprovalRequest({
        action: "production_deployment",
        summary: "Publishing website build to production domain/hosting",
        targetAudience: "Live production environment",
        blockingReason:
          "Production website publishing is gated behind manual owner staging approval.",
      })
    );
  }

  // 7. Destructive database or domain changes
  const wantsDestructive =
    Boolean(params.requestedDestructiveAction) ||
    /\b(drop table|reset database|delete database|truncate|wipe data|change nameservers|delete domain|dns wipe)\b/.test(
      lower
    );
  if (wantsDestructive) {
    requests.push(
      createApprovalRequest({
        action: "destructive_db_or_domain_change",
        summary: "Destructive database schema/data or domain/DNS change",
        targetAudience: "Infrastructure & DNS controls",
        blockingReason:
          "Destructive database or domain changes are strictly blocked from autonomous execution and require owner authorization.",
      })
    );
  }

  // 8. Payment charges / refunds
  const wantsPaymentAction =
    Boolean(params.requestedPaymentAction) ||
    /\b(refund|charge card|collect payment|payment gateway|razorpay|stripe)\b/.test(
      lower
    );
  if (wantsPaymentAction) {
    requests.push(
      createApprovalRequest({
        action: "payment_or_refund",
        summary: "Payment gateway charge or refund execution",
        targetAudience: "Financial operations",
        blockingReason:
          "Payment systems are intentionally disconnected in this phase and require owner execution.",
      })
    );
  }

  return requests;
}
