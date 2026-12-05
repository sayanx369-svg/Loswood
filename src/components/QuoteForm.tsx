"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, CheckCircle2, Loader2, ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { getPortfolioBySlug } from "@/lib/portfolio";
import {
  AGENCY_PACKAGES,
  DESIRED_FEATURES,
  DOMAIN_OPTIONS,
  HOSTING_OPTIONS,
  MAINTENANCE_PLANS,
  OPTIONAL_ADDONS,
  calculateProjectEstimate,
  formatInr,
  type PackageId,
} from "@/lib/pricing";
import { validateQuotePayload, type FieldErrors } from "@/lib/validation";
import {
  FormErrorBanner,
  FormField,
  getInputClasses,
} from "./FormPrimitives";

const TIMELINE_OPTIONS = [
  { id: "urgent-2w", label: "Standard sprint (1–3 weeks)" },
  { id: "standard-4-6w", label: "Balanced schedule (3–6 weeks)" },
  { id: "flexible", label: "Flexible — planning ahead" },
] as const;

const VALID_PACKAGE_IDS = new Set<string>(AGENCY_PACKAGES.map((p) => p.id));

function resolveInitialPackage(
  packageParam: string | null,
  serviceParam: string | null
): PackageId {
  if (packageParam && VALID_PACKAGE_IDS.has(packageParam)) {
    return packageParam as PackageId;
  }
  if (serviceParam === "ecommerce-development") return "ecommerce-website";
  if (serviceParam === "ai-automation") return "custom-ai-automation";
  return "professional-business";
}

interface QuoteSuccessState {
  referenceId: string;
  name: string;
  email: string;
  packageName: string;
  estimatedRangeInr: string;
  timeline: string;
}

export function QuoteForm() {
  const searchParams = useSearchParams();
  const initialPackageParam = searchParams.get("package");
  const initialServiceParam = searchParams.get("service");
  const initialAddonParam = searchParams.get("addon");
  const initialMaintParam = searchParams.get("maintenance");
  const initialRefParam = searchParams.get("ref");
  const referencedProject = initialRefParam
    ? getPortfolioBySlug(initialRefParam)
    : undefined;

  const startPackageId = resolveInitialPackage(
    initialPackageParam,
    initialServiceParam
  );
  const startPkg =
    AGENCY_PACKAGES.find((p) => p.id === startPackageId) ?? AGENCY_PACKAGES[1];

  const [selectedPackageId, setSelectedPackageId] =
    useState<PackageId>(startPackageId);
  const [requestedPages, setRequestedPages] = useState<number>(
    startPkg.basePageCount
  );
  const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>([
    "whatsapp",
    "google-maps",
  ]);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>(() =>
    initialAddonParam &&
    OPTIONAL_ADDONS.some((a) => a.id === initialAddonParam)
      ? [initialAddonParam]
      : []
  );
  const [domainOption, setDomainOption] = useState<string>(DOMAIN_OPTIONS[0].label);
  const [hostingOption, setHostingOption] = useState<string>(
    HOSTING_OPTIONS[0].label
  );
  const [maintenanceId, setMaintenanceId] = useState<
    "none" | "essential" | "growth"
  >(
    initialMaintParam === "essential" || initialMaintParam === "growth"
      ? initialMaintParam
      : initialServiceParam === "website-maintenance"
      ? "essential"
      : "none"
  );
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1].label);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [summary, setSummary] = useState(() =>
    referencedProject
      ? `Looking to build a custom website inspired by ${referencedProject.title} (${referencedProject.displayCategory}) tailored to our brand, content, and customer workflow.`
      : ""
  );
  const [honeypot, setHoneypot] = useState("");
  const formStartedAtRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const [fieldErrors, setFieldErrors] = useState<
    FieldErrors<
      | "name"
      | "email"
      | "websiteUrl"
      | "services"
      | "budget"
      | "timeline"
      | "summary"
    >
  >({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<QuoteSuccessState | null>(null);

  const activePackage =
    AGENCY_PACKAGES.find((p) => p.id === selectedPackageId) ?? AGENCY_PACKAGES[1];

  const estimate = useMemo(
    () =>
      calculateProjectEstimate({
        packageId: selectedPackageId,
        requestedPages,
        selectedFeatureIds,
        selectedAddOnIds,
        maintenanceId,
      }),
    [
      selectedPackageId,
      requestedPages,
      selectedFeatureIds,
      selectedAddOnIds,
      maintenanceId,
    ]
  );

  const estimatedRangeText = `${formatInr(estimate.oneTimeLowInr)} – ${formatInr(
    estimate.oneTimeHighInr
  )}${
    estimate.monthlyRetainerInr > 0
      ? ` + ${formatInr(estimate.monthlyRetainerInr)}/mo maintenance`
      : ""
  }`;

  function handlePackageSelect(pkgId: PackageId) {
    setSelectedPackageId(pkgId);
    const nextPkg = AGENCY_PACKAGES.find((p) => p.id === pkgId);
    if (nextPkg) {
      setRequestedPages(nextPkg.basePageCount);
    }
  }

  function toggleSelection(
    list: string[],
    setter: (next: string[]) => void,
    id: string
  ) {
    setter(
      list.includes(id) ? list.filter((item) => item !== id) : [...list, id]
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const payload = {
      name,
      email,
      company,
      websiteUrl,
      services: [activePackage.name],
      selectedPackage: activePackage.id,
      requestedPages,
      desiredFeatures: DESIRED_FEATURES.filter((f) =>
        selectedFeatureIds.includes(f.id)
      ).map((f) => f.label),
      addOns: OPTIONAL_ADDONS.filter((a) => selectedAddOnIds.includes(a.id)).map(
        (a) => a.name
      ),
      domainOption,
      hostingOption,
      maintenancePlan:
        maintenanceId === "none"
          ? "No monthly plan"
          : maintenanceId === "essential"
          ? "Essential Care (₹2,999/mo)"
          : "Growth Partner (₹5,999/mo)",
      estimatedRangeInr: estimatedRangeText,
      budget: estimatedRangeText,
      timeline,
      summary,
      honeypot,
      formStartedAt: formStartedAtRef.current,
    };

    const clientErrors = validateQuotePayload(payload);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setServerError("Please complete the highlighted fields before submitting.");
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        ok: boolean;
        referenceId?: string;
        message?: string;
        fieldErrors?: typeof fieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data.message || "Unable to submit your enquiry right now."
        );
        return;
      }

      setSubmitted({
        referenceId: data.referenceId ?? "LW-Q-LOGGED",
        name: name.trim(),
        email: email.trim(),
        packageName: activePackage.name,
        estimatedRangeInr: estimatedRangeText,
        timeline,
      });
    } catch {
      setServerError(
        "Network error while submitting your enquiry. Please try again or email hellolosewood@gmail.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setName("");
    setEmail("");
    setCompany("");
    setWebsiteUrl("");
    setSummary("");
    setFieldErrors({});
    setServerError(null);
    setSubmitted(null);
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[16px] border border-[var(--positive)]/30 bg-[var(--bg-card)] p-6 sm:p-10"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[var(--positive)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <div className="w-full max-w-2xl">
            <p className="font-mono text-[12px] font-medium text-[var(--positive)]">
              Enquiry recorded · Reference {submitted.referenceId}
            </p>
            <h2 className="mt-2 font-serif text-[32px] leading-tight text-[var(--text-primary)]">
              Thank you, {submitted.name}
            </h2>
            <p className="mt-2 text-[15px] leading-7 text-[var(--text-secondary)]">
              Your project scope has been received. We will email an
              acknowledgement and follow-up questions to{" "}
              <span className="font-medium text-[var(--text-primary)]">
                {submitted.email}
              </span>{" "}
              within 1 business day (Mon–Sat, IST), followed by an itemized
              written proposal once requirements are confirmed.
            </p>

            <dl className="mt-6 divide-y divide-[var(--border-hairline)] rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-5">
              <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
                <dt className="font-mono text-[12px] text-[var(--text-muted)]">
                  Selected package
                </dt>
                <dd className="text-[14px] font-medium text-[var(--text-primary)] sm:text-right">
                  {submitted.packageName}
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
                <dt className="font-mono text-[12px] text-[var(--text-muted)]">
                  Estimated INR range
                </dt>
                <dd className="font-mono text-[13px] font-medium tabular-nums text-[var(--text-primary)] sm:text-right">
                  {submitted.estimatedRangeInr}
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
                <dt className="font-mono text-[12px] text-[var(--text-muted)]">
                  Preferred schedule
                </dt>
                <dd className="text-[14px] font-medium text-[var(--text-primary)] sm:text-right">
                  {submitted.timeline}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex h-10 items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
            >
              Start another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-8 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8 lg:col-span-8"
      >
        {serverError && <FormErrorBanner message={serverError} />}

        {referencedProject && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-3 text-[13px] text-[var(--text-primary)]">
            <div className="flex items-center gap-2.5">
              <Sparkles
                className="h-4 w-4 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <span>
                Scoping a build inspired by{" "}
                <strong className="font-semibold">
                  {referencedProject.title}
                </strong>{" "}
                ({referencedProject.displayCategory})
              </span>
            </div>
            <Link
              href={`/portfolio/${referencedProject.slug}`}
              className="font-mono text-[12px] font-medium text-[var(--accent)] underline underline-offset-4 hover:text-[var(--accent-hover)]"
            >
              Inspect reference
            </Link>
          </div>
        )}

        {/* Honeypot spam trap */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="quote-website-trap">Leave this field empty</label>
          <input
            id="quote-website-trap"
            name="websiteTrap"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* 1. Website Type */}
        <fieldset>
          <legend className="text-[16px] font-semibold text-[var(--text-primary)]">
            01 · Select website or project package
            <span className="ml-1 text-[var(--accent)]" aria-hidden="true">
              *
            </span>
          </legend>
          <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
            Choose the starting package closest to your business goal.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {AGENCY_PACKAGES.map((pkg) => {
              const selected = selectedPackageId === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handlePackageSelect(pkg.id)}
                  className={`flex items-start justify-between gap-3 rounded-[10px] border p-4 text-left transition-[background-color,border-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    selected
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-page)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div>
                    <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                      {pkg.code} · From {pkg.priceLabel}
                    </span>
                    <p className="mt-1 text-[15px] font-medium text-[var(--text-primary)]">
                      {pkg.name}
                    </p>
                    <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
                      {pkg.deliveryTime}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg-page)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-card)]"
                    }`}
                  >
                    {selected && <Check className="h-3 w-3" strokeWidth={2.5} />}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 2. Required Pages */}
        {activePackage.id !== "custom-ai-automation" && (
          <div className="border-t border-[var(--border-hairline)] pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="quote-pages-range"
                className="text-[15px] font-semibold text-[var(--text-primary)]"
              >
                02 · Estimated number of pages
              </label>
              <span className="font-mono text-[14px] font-medium tabular-nums text-[var(--accent)]">
                {requestedPages} {requestedPages === 1 ? "page" : "pages"}
                {estimate.extraPagesCount > 0
                  ? ` (+${estimate.extraPagesCount} extra @ ₹2,000)`
                  : " (within base package)"}
              </span>
            </div>
            <input
              id="quote-pages-range"
              type="range"
              min={1}
              max={25}
              value={requestedPages}
              onChange={(e) => setRequestedPages(Number(e.target.value))}
              className="mt-3 w-full accent-[var(--accent)]"
            />
            <div className="mt-1 flex justify-between font-mono text-[11px] text-[var(--text-muted)]">
              <span>1 page</span>
              <span>Base: {activePackage.basePageCount} pages</span>
              <span>25 pages</span>
            </div>
          </div>
        )}

        {/* 3. Desired Features */}
        <fieldset className="border-t border-[var(--border-hairline)] pt-6">
          <legend className="text-[15px] font-semibold text-[var(--text-primary)]">
            03 · Desired core features
          </legend>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {DESIRED_FEATURES.map((feat) => {
              const checked = selectedFeatureIds.includes(feat.id);
              return (
                <button
                  key={feat.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() =>
                    toggleSelection(
                      selectedFeatureIds,
                      setSelectedFeatureIds,
                      feat.id
                    )
                  }
                  className={`flex items-center justify-between gap-3 rounded-[8px] border px-3.5 py-2.5 text-left text-[13px] transition-colors duration-150 ${
                    checked
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <span className="font-medium">{feat.label}</span>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                    {feat.note}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 4. Additional Services / Add-ons */}
        <fieldset className="border-t border-[var(--border-hairline)] pt-6">
          <legend className="text-[15px] font-semibold text-[var(--text-primary)]">
            04 · Optional add-on services
          </legend>
          <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
            Include specialized systems such as booking, ordering, advanced SEO,
            or AI enquiry tools.
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {OPTIONAL_ADDONS.filter(
              (a) => a.id !== "monthly-maintenance" && a.id !== "extra-pages"
            ).map((addon) => {
              const checked = selectedAddOnIds.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() =>
                    toggleSelection(
                      selectedAddOnIds,
                      setSelectedAddOnIds,
                      addon.id
                    )
                  }
                  className={`flex items-start justify-between gap-3 rounded-[8px] border px-3.5 py-2.5 text-left text-[13px] transition-colors duration-150 ${
                    checked
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">
                      {addon.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                      {addon.description}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] font-medium tabular-nums text-[var(--accent)]">
                    +{addon.priceLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 5, 6, 7. Domain, Hosting, Maintenance */}
        <div className="grid grid-cols-1 gap-5 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-2">
          <FormField id="quote-domain" label="05 · Domain requirement">
            <select
              id="quote-domain"
              value={domainOption}
              onChange={(e) => setDomainOption(e.target.value)}
              className={getInputClasses(false)}
            >
              {DOMAIN_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.label}>
                  {opt.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField id="quote-hosting" label="06 · Hosting arrangement">
            <select
              id="quote-hosting"
              value={hostingOption}
              onChange={(e) => setHostingOption(e.target.value)}
              className={getInputClasses(false)}
            >
              {HOSTING_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.label}>
                  {opt.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField id="quote-maintenance" label="07 · Maintenance plan">
            <select
              id="quote-maintenance"
              value={maintenanceId}
              onChange={(e) =>
                setMaintenanceId(
                  e.target.value as "none" | "essential" | "growth"
                )
              }
              className={getInputClasses(false)}
            >
              <option value="none">No monthly plan (ad-hoc support only)</option>
              {MAINTENANCE_PLANS.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {plan.name} ({plan.priceLabel}/mo · {plan.hoursIncluded})
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="quote-timeline"
            label="Preferred timeline"
            required
            error={fieldErrors.timeline}
          >
            <select
              id="quote-timeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className={getInputClasses(Boolean(fieldErrors.timeline))}
            >
              {TIMELINE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.label}>
                  {opt.label}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        {/* 8. Contact & Special Requirements */}
        <div className="space-y-5 border-t border-[var(--border-hairline)] pt-6">
          <p className="text-[15px] font-semibold text-[var(--text-primary)]">
            08 · Your contact details &amp; special requirements
          </p>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              id="quote-name"
              label="Full name"
              required
              error={fieldErrors.name}
            >
              <input
                id="quote-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Ananya Sharma"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (fieldErrors.name) {
                    setFieldErrors((prev) => ({ ...prev, name: undefined }));
                  }
                }}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "quote-name-error" : undefined}
                className={getInputClasses(Boolean(fieldErrors.name))}
              />
            </FormField>

            <FormField
              id="quote-email"
              label="Email address"
              required
              error={fieldErrors.email}
            >
              <input
                id="quote-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="ananya@business.in"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) {
                    setFieldErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "quote-email-error" : undefined}
                className={getInputClasses(Boolean(fieldErrors.email))}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField id="quote-company" label="Business / brand name" hint="Optional">
              <input
                id="quote-company"
                name="company"
                type="text"
                autoComplete="organization"
                placeholder="Kesar Kitchen & Roastery"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className={getInputClasses(false)}
              />
            </FormField>

            <FormField
              id="quote-website"
              label="Existing website or social link"
              hint="Optional"
              error={fieldErrors.websiteUrl}
            >
              <input
                id="quote-website"
                name="websiteUrl"
                type="url"
                placeholder="https://yourbusiness.in"
                value={websiteUrl}
                onChange={(e) => {
                  setWebsiteUrl(e.target.value);
                  if (fieldErrors.websiteUrl) {
                    setFieldErrors((prev) => ({ ...prev, websiteUrl: undefined }));
                  }
                }}
                aria-invalid={Boolean(fieldErrors.websiteUrl)}
                aria-describedby={
                  fieldErrors.websiteUrl ? "quote-website-error" : undefined
                }
                className={getInputClasses(Boolean(fieldErrors.websiteUrl))}
              />
            </FormField>
          </div>

          <FormField
            id="quote-summary"
            label="Special requirements & project goals"
            required
            hint="Min 20 characters"
            error={fieldErrors.summary}
          >
            <textarea
              id="quote-summary"
              name="summary"
              rows={4}
              required
              placeholder="Tell us about your business, what customers should do on the site, or any WhatsApp, menu, booking, or automation needs."
              value={summary}
              onChange={(e) => {
                setSummary(e.target.value);
                if (fieldErrors.summary) {
                  setFieldErrors((prev) => ({ ...prev, summary: undefined }));
                }
              }}
              aria-invalid={Boolean(fieldErrors.summary)}
              aria-describedby={
                fieldErrors.summary ? "quote-summary-error" : undefined
              }
              className={getInputClasses(Boolean(fieldErrors.summary))}
            />
          </FormField>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2 text-[12px] text-[var(--text-muted)]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
            <span>
              No payment is collected now. Submitted details are used solely to
              prepare your proposal per our Privacy Policy.
            </span>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[var(--bg-dark)] px-5 text-[14px] font-medium text-[var(--bg-page)] transition-[background-color,transform,opacity] duration-150 hover:bg-[#312b24] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
                Submitting...
              </>
            ) : (
              <>
                Request Custom Proposal
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Live INR Scope Estimator Sidebar */}
      <aside className="lg:col-span-4">
        <div className="sticky top-24 space-y-5 rounded-[16px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-6">
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <h2 className="font-mono text-[12px] font-medium text-[var(--text-primary)]">
                Live INR scope estimate
              </h2>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {activePackage.code}
            </span>
          </div>

          <div>
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              Estimated one-time project range
            </p>
            <p className="mt-1 font-mono text-[26px] font-medium leading-tight tabular-nums text-[var(--text-primary)]">
              {formatInr(estimate.oneTimeLowInr)} –{" "}
              {formatInr(estimate.oneTimeHighInr)}
            </p>
            {estimate.monthlyRetainerInr > 0 && (
              <p className="mt-1 font-mono text-[13px] font-medium tabular-nums text-[var(--accent)]">
                + {formatInr(estimate.monthlyRetainerInr)} / month maintenance
              </p>
            )}
          </div>

          <dl className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] text-[13px]">
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-[var(--text-secondary)]">
                {activePackage.name}
              </dt>
              <dd className="font-mono font-medium tabular-nums text-[var(--text-primary)]">
                {formatInr(estimate.packageBaseInr)}
              </dd>
            </div>
            {estimate.extraPagesCostInr > 0 && (
              <div className="flex items-center justify-between gap-3 py-2.5">
                <dt className="text-[var(--text-secondary)]">
                  Extra pages ({estimate.extraPagesCount})
                </dt>
                <dd className="font-mono font-medium tabular-nums text-[var(--text-primary)]">
                  +{formatInr(estimate.extraPagesCostInr)}
                </dd>
              </div>
            )}
            {estimate.featuresCostInr > 0 && (
              <div className="flex items-center justify-between gap-3 py-2.5">
                <dt className="text-[var(--text-secondary)]">Core features</dt>
                <dd className="font-mono font-medium tabular-nums text-[var(--text-primary)]">
                  +{formatInr(estimate.featuresCostInr)}
                </dd>
              </div>
            )}
            {estimate.addOnsCostInr > 0 && (
              <div className="flex items-center justify-between gap-3 py-2.5">
                <dt className="text-[var(--text-secondary)]">
                  Selected add-ons ({selectedAddOnIds.length})
                </dt>
                <dd className="font-mono font-medium tabular-nums text-[var(--text-primary)]">
                  +{formatInr(estimate.addOnsCostInr)}
                </dd>
              </div>
            )}
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="text-[var(--text-muted)]">Typical delivery</dt>
              <dd className="text-right font-medium text-[var(--text-primary)]">
                {activePackage.deliveryTime}
              </dd>
            </div>
          </dl>

          <div className="rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3.5 text-[12px] leading-5 text-[var(--text-secondary)]">
            Estimates exclude domain registrar fees, direct AI API token
            charges, and applicable taxes. Final fixed pricing is confirmed in
            writing after review.
          </div>
        </div>
      </aside>
    </div>
  );
}
