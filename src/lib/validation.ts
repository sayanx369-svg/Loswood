export interface ContactPayload {
  name: string;
  email: string;
  topic: string;
  message: string;
  honeypot?: string;
  formStartedAt?: number;
}

export interface QuotePayload {
  name: string;
  email: string;
  company?: string;
  websiteUrl?: string;
  services: string[];
  selectedPackage?: string;
  requestedPages?: number;
  desiredFeatures?: string[];
  addOns?: string[];
  domainOption?: string;
  hostingOption?: string;
  maintenancePlan?: string;
  estimatedRangeInr?: string;
  budget: string;
  timeline: string;
  summary: string;
  honeypot?: string;
  formStartedAt?: number;
}

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export function isValidOptionalUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    return parsed.hostname.includes(".");
  } catch {
    return false;
  }
}

export function checkSpamSignals(
  honeypot: string | undefined,
  formStartedAt: number | undefined
): string | null {
  if (honeypot && honeypot.trim().length > 0) {
    return "Submission flagged as automated spam.";
  }

  if (typeof formStartedAt === "number" && Number.isFinite(formStartedAt)) {
    const elapsedMs = Date.now() - formStartedAt;
    if (elapsedMs < 800) {
      return "Please take a moment to review your details before submitting.";
    }
    if (elapsedMs > 24 * 60 * 60 * 1000) {
      return "Your form session expired. Please refresh and try again.";
    }
  }

  return null;
}

export function validateContactPayload(
  input: ContactPayload
): FieldErrors<"name" | "email" | "topic" | "message"> {
  const errors: FieldErrors<"name" | "email" | "topic" | "message"> = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (input.name.trim().length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!input.email || !isValidEmail(input.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!input.topic || input.topic.trim().length < 2) {
    errors.topic = "Please choose a topic for your message.";
  }

  if (!input.message || input.message.trim().length < 15) {
    errors.message = "Please share a brief message (at least 15 characters).";
  } else if (input.message.trim().length > 4000) {
    errors.message = "Message must be 4,000 characters or fewer.";
  }

  return errors;
}

export function validateQuotePayload(
  input: QuotePayload
): FieldErrors<
  "name" | "email" | "websiteUrl" | "services" | "budget" | "timeline" | "summary"
> {
  const errors: FieldErrors<
    "name" | "email" | "websiteUrl" | "services" | "budget" | "timeline" | "summary"
  > = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!input.email || !isValidEmail(input.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (input.websiteUrl && !isValidOptionalUrl(input.websiteUrl)) {
    errors.websiteUrl = "Please enter a valid website URL (e.g. losewood.store).";
  }

  if (!Array.isArray(input.services) || input.services.length === 0) {
    errors.services = "Select at least one package or discipline to scope.";
  }

  if (!input.budget || input.budget.trim().length === 0) {
    errors.budget = "Please select an estimated budget range.";
  }

  if (!input.timeline || input.timeline.trim().length === 0) {
    errors.timeline = "Please select your preferred timeline.";
  }

  if (!input.summary || input.summary.trim().length < 20) {
    errors.summary =
      "Please describe your goals and what needs to be built (at least 20 characters).";
  } else if (input.summary.trim().length > 5000) {
    errors.summary = "Project brief must be 5,000 characters or fewer.";
  }

  return errors;
}

export function createReferenceId(prefix: "C" | "Q"): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  const timePart = (Date.now() % 1000).toString().padStart(3, "0");
  return `LW-${prefix}-${randomPart}${timePart}`;
}
