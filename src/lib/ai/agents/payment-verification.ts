import type { ApprovalRequest, PaymentVerificationCheck } from "../types";

export const PAYMENT_VERIFICATION_AGENT_ID = "payment-verification" as const;

export function runPaymentVerificationAgent(params: {
  approvalRequests: ApprovalRequest[];
}): PaymentVerificationCheck {
  const hasPaymentGate = params.approvalRequests.some(
    (r) =>
      r.action === "payment_verification" || r.action === "payment_or_refund"
  );

  return {
    paymentStatus: hasPaymentGate
      ? "pending_owner_verification"
      : "not_connected_manual_verification_required",
    gatewayConnected: false,
    requiresOwnerVerification: true,
    notes:
      "Payment gateways are disconnected in this phase. All invoice settlement checks and milestone confirmations require manual Losewood owner verification.",
  };
}
