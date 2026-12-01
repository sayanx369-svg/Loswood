"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Send, ShieldCheck } from "lucide-react";
import {
  validateContactPayload,
  type FieldErrors,
} from "@/lib/validation";
import {
  FormErrorBanner,
  FormField,
  getInputClasses,
} from "./FormPrimitives";

const TOPICS = [
  "General agency enquiry",
  "Basic or Professional Website (₹14,999 – ₹29,999)",
  "Premium or E-commerce Storefront (₹54,999 – ₹64,999+)",
  "AI Business Automation",
  "Website Maintenance Plan",
  "Domain, hosting, or technical question",
] as const;

interface SubmissionSuccess {
  referenceId: string;
  name: string;
  email: string;
  topic: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const formStartedAtRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const [fieldErrors, setFieldErrors] = useState<
    FieldErrors<"name" | "email" | "topic" | "message">
  >({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmissionSuccess | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const payload = {
      name,
      email,
      topic,
      message,
      honeypot,
      formStartedAt: formStartedAtRef.current,
    };

    const clientErrors = validateContactPayload(payload);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setServerError("Please fix the highlighted fields before sending.");
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        ok: boolean;
        referenceId?: string;
        message?: string;
        fieldErrors?: FieldErrors<"name" | "email" | "topic" | "message">;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data.message || "Unable to submit your message right now."
        );
        return;
      }

      setSubmitted({
        referenceId: data.referenceId ?? "LW-C-LOGGED",
        name: name.trim(),
        email: email.trim(),
        topic,
      });
    } catch {
      setServerError(
        "Network error while sending your message. Please try again or email hello@losewood.store."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setName("");
    setEmail("");
    setTopic(TOPICS[0]);
    setMessage("");
    setFieldErrors({});
    setServerError(null);
    setSubmitted(null);
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[16px] border border-[var(--positive)]/30 bg-[var(--bg-card)] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--positive)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-[12px] font-medium text-[var(--positive)]">
              Message received · Reference {submitted.referenceId}
            </p>
            <h2 className="mt-2 font-serif text-[28px] leading-tight text-[var(--text-primary)]">
              Thanks, {submitted.name}
            </h2>
            <p className="mt-2 text-[15px] leading-6 text-[var(--text-secondary)]">
              Your note regarding{" "}
              <span className="font-medium text-[var(--text-primary)]">
                {submitted.topic}
              </span>{" "}
              has been logged. We respond to{" "}
              <span className="font-medium text-[var(--text-primary)]">
                {submitted.email}
              </span>{" "}
              within 1 business day (Mon–Sat, IST).
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex h-10 items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8"
    >
      {serverError && <FormErrorBanner message={serverError} />}

      {/* Honeypot spam trap — hidden from users and assistive tech */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-company-fax">Leave this field empty</label>
        <input
          id="contact-company-fax"
          name="companyFax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id="contact-name"
          label="Full name"
          required
          error={fieldErrors.name}
        >
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Rohan Kulkarni"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) {
                setFieldErrors((prev) => ({ ...prev, name: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            className={getInputClasses(Boolean(fieldErrors.name))}
          />
        </FormField>

        <FormField
          id="contact-email"
          label="Email address"
          required
          error={fieldErrors.email}
        >
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="rohan@company.in"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
            className={getInputClasses(Boolean(fieldErrors.email))}
          />
        </FormField>
      </div>

      <FormField
        id="contact-topic"
        label="Topic"
        required
        error={fieldErrors.topic}
      >
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          aria-invalid={Boolean(fieldErrors.topic)}
          aria-describedby={fieldErrors.topic ? "contact-topic-error" : undefined}
          className={getInputClasses(Boolean(fieldErrors.topic))}
        >
          {TOPICS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        id="contact-message"
        label="Message"
        required
        hint="Min 15 characters"
        error={fieldErrors.message}
      >
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about your business, what you want to build or improve, and any timelines or existing links."
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (fieldErrors.message) {
              setFieldErrors((prev) => ({ ...prev, message: undefined }));
            }
          }}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
          className={getInputClasses(Boolean(fieldErrors.message))}
        />
      </FormField>

      <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2 text-[12px] text-[var(--text-muted)]">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>
            Protected against spam. Details are handled per our{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-4 hover:text-[var(--text-primary)]"
            >
              Privacy Policy
            </Link>
            .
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
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
