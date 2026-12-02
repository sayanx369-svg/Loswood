"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BRAND } from "@/data/restaurant";
import { isValidEmail } from "@/lib/validation";
import { EditorialReveal } from "./EditorialMotion";

interface ContactState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactState, string>>;

export function LocationContactSection() {
  const [form, setForm] = useState<ContactState>({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedPreview, setSubmittedPreview] =
    useState<ContactState | null>(null);

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!isValidEmail(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please enter a short message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmittedPreview(form);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#F1EBDD]/10 bg-[#11100E] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Location & Placeholder Details */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <div className="flex items-center gap-3 text-[12px] font-medium tracking-[0.16em] text-[#C5A46D]">
                <span>07</span>
                <span className="h-px w-8 bg-[#70543B]" aria-hidden="true" />
                <span>LOCATION &amp; CONTACT</span>
              </div>
              <h2
                id="contact-heading"
                className="mt-5 font-display text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-[#F1EBDD] sm:text-[48px]"
              >
                Kolkata Concept Atelier
              </h2>
              <p className="mt-4 text-[14.5px] leading-[1.7] text-[#C7BFB0]">
                Maison Aurelia is conceived for Kolkata, West Bengal, India.
                Because this is a fictional Losewood portfolio showcase, street
                coordinates, phone numbers, and email addresses below are
                explicitly marked as demonstration placeholders.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <div className="mt-8 space-y-5 rounded-[14px] border border-[#F1EBDD]/12 bg-[#1A1815] p-6">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[#C5A46D]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12px] font-medium text-[#C5A46D]">
                      Concept City
                    </p>
                    <p className="mt-0.5 text-[14px] text-[#F1EBDD]">
                      {BRAND.placeholderContact.addressLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#F1EBDD]/8 pt-4">
                  <Clock
                    className="mt-1 h-4 w-4 shrink-0 text-[#C5A46D]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12px] font-medium text-[#C5A46D]">
                      Service Cadence
                    </p>
                    <p className="mt-0.5 text-[14px] text-[#F1EBDD]">
                      {BRAND.hours.days} · {BRAND.hours.lunch} &amp;{" "}
                      {BRAND.hours.dinner}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#989083]">
                      {BRAND.hours.closed}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#F1EBDD]/8 pt-4">
                  <Phone
                    className="mt-1 h-4 w-4 shrink-0 text-[#C5A46D]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12px] font-medium text-[#C5A46D]">
                      Telephone (Placeholder)
                    </p>
                    <p className="mt-0.5 tabular-nums text-[14px] text-[#C7BFB0]">
                      {BRAND.placeholderContact.phoneLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#F1EBDD]/8 pt-4">
                  <Mail
                    className="mt-1 h-4 w-4 shrink-0 text-[#C5A46D]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12px] font-medium text-[#C5A46D]">
                      Concierge Email (Placeholder)
                    </p>
                    <p className="mt-0.5 text-[14px] text-[#C7BFB0]">
                      {BRAND.placeholderContact.emailLabel}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#F1EBDD]/10 pt-5">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Kolkata+West+Bengal+India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[8px] border border-[#C5A46D]/50 bg-[#11100E] px-5 text-[13.5px] font-medium text-[#F1EBDD] transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
                  >
                    <span>Explore Kolkata (Concept City)</span>
                    <ExternalLink
                      className="h-3.5 w-3.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right: Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[16px] border border-[#F1EBDD]/12 bg-[#1A1815] p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#F1EBDD]/10 pb-4">
                <div>
                  <h3 className="font-display text-[28px] font-normal text-[#F1EBDD]">
                    Concierge Correspondence
                  </h3>
                  <p className="mt-1 text-[13px] text-[#989083]">
                    Validated demonstration contact form · Messages are previewed
                    locally only.
                  </p>
                </div>
                <span className="rounded-[6px] border border-[#C5A46D]/40 bg-[#C5A46D]/10 px-2.5 py-1 text-[11px] font-medium text-[#C5A46D]">
                  Demonstration Form
                </span>
              </div>

              {submittedPreview ? (
                <div
                  role="status"
                  className="mt-6 rounded-[12px] border border-[#C5A46D]/40 bg-[#11100E] p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A46D]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-[24px] font-normal text-[#F1EBDD]">
                        Correspondence Preview Recorded
                      </h4>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#C7BFB0]">
                        <strong className="font-medium text-[#C5A46D]">
                          Concept Notice:
                        </strong>{" "}
                        No external email server is linked to this Losewood
                        concept build. Your message passed validation locally and
                        was not sent.
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 rounded-[10px] border border-[#F1EBDD]/10 bg-[#1A1815] p-4 text-[13px] text-[#C7BFB0]">
                    <p className="text-[#F1EBDD]">
                      {submittedPreview.name} · {submittedPreview.subject}
                    </p>
                    <p className="mt-1">{submittedPreview.message}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedPreview(null)}
                    className="mt-5 inline-flex h-10 items-center rounded-[8px] border border-[#F1EBDD]/20 px-4 text-[13px] font-medium text-[#F1EBDD] hover:border-[#C5A46D]"
                  >
                    Write Another Note
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "contact-name-err" : undefined
                        }
                        placeholder="Ananya Roy"
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] px-3.5 text-[14px] text-[#F1EBDD] placeholder:text-[#989083]/60 focus:border-[#C5A46D] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-err"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E58D7D]"
                        >
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "contact-email-err" : undefined
                        }
                        placeholder="ananya@example.com"
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] px-3.5 text-[14px] text-[#F1EBDD] placeholder:text-[#989083]/60 focus:border-[#C5A46D] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-err"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E58D7D]"
                        >
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[12.5px] font-medium text-[#C7BFB0]"
                    >
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(e) =>
                        setForm({ ...form, subject: e.target.value })
                      }
                      className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] px-3.5 text-[14px] text-[#F1EBDD] focus:border-[#C5A46D] focus:outline-none"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Press & Editorial Concept">
                        Press &amp; Editorial Concept
                      </option>
                      <option value="Losewood Portfolio Feedback">
                        Losewood Portfolio Feedback
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[12.5px] font-medium text-[#C7BFB0]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) {
                          setErrors({ ...errors, message: undefined });
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-err" : undefined
                      }
                      placeholder="Share your note or inquiry details"
                      className="mt-2 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] px-3.5 py-2.5 text-[14px] text-[#F1EBDD] placeholder:text-[#989083]/60 focus:border-[#C5A46D] focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-err"
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E58D7D]"
                      >
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-[#F1EBDD]/10 pt-5 sm:flex-row sm:items-center">
                    <p className="text-[12px] text-[#989083]">
                      Demonstration validation only — no external delivery.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex h-11 shrink-0 items-center justify-center rounded-[8px] bg-[#C5A46D] px-6 text-[14px] font-medium text-[#11100E] transition-colors hover:bg-[#D4B47E]"
                    >
                      Preview Contact Note
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
