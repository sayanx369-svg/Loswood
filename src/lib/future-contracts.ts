/**
 * Future-ready typed domain contracts for Phase 2+ integrations.
 * No database, authentication, or payment SDKs are active in Phase 1.
 */

export type EnquiryStatus =
  | "new"
  | "reviewing"
  | "proposal_sent"
  | "approved"
  | "archived";

export type UserRole = "admin" | "client";

export interface CrmLeadRecord {
  id: string;
  referenceId: string;
  source: "contact_form" | "quote_estimator" | "whatsapp_webhook";
  status: EnquiryStatus;
  name: string;
  email: string;
  company?: string;
  packageId?: string;
  estimatedLowInr?: number;
  estimatedHighInr?: number;
  createdAt: string;
}

export interface ClientProjectRecord {
  id: string;
  leadId: string;
  clientId: string;
  title: string;
  packageId: string;
  currentJourneyStep: number; // 1..14 matching CUSTOMER_JOURNEY
  stagingUrl?: string;
  productionDomain?: string;
  status: "scoping" | "in_progress" | "staging_review" | "launched" | "maintenance";
}

export interface RazorpayOrderIntent {
  projectId: string;
  milestoneLabel: "kickoff_50" | "delivery_50" | "maintenance_monthly";
  amountPaise: number;
  currency: "INR";
  receiptRef: string;
}

export interface N8nAutomationWebhookPayload {
  event: "enquiry.created" | "proposal.approved" | "maintenance.ticket";
  referenceId: string;
  submittedAt: string;
  summary: string;
  metadata: Record<string, string | number | boolean | undefined>;
}
