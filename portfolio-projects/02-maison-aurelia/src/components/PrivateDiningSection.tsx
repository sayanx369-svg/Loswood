"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, CheckCircle2, Users, Clock, AlertCircle } from "lucide-react";
import { EXPERIENCES } from "@/data/restaurant";
import { RESTAURANT_IMAGES } from "@/data/images";
import {
  formatReadableDate,
  getTodayIsoLocal,
  isPastDate,
  isValidEmail,
  isValidPhone,
} from "@/lib/validation";
import { EditorialReveal } from "./EditorialMotion";

interface InquiryFormState {
  name: string;
  email: string;
  phone: string;
  experienceType: string;
  preferredDate: string;
  guestCount: string;
  details: string;
}

type InquiryErrors = Partial<Record<keyof InquiryFormState, string>>;

export function PrivateDiningSection() {
  const [selectedExpId, setSelectedExpId] = useState<string>(
    EXPERIENCES[0].id
  );
  const [form, setForm] = useState<InquiryFormState>({
    name: "",
    email: "",
    phone: "",
    experienceType: EXPERIENCES[0].title,
    preferredDate: "",
    guestCount: "6",
    details: "",
  });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submittedPreview, setSubmittedPreview] =
    useState<InquiryFormState | null>(null);

  const activeExperience =
    EXPERIENCES.find((e) => e.id === selectedExpId) ?? EXPERIENCES[0];

  const handleSelectExperience = (id: string, title: string) => {
    setSelectedExpId(id);
    setForm((prev) => ({ ...prev, experienceType: title }));
  };

  const validate = (): InquiryErrors => {
    const next: InquiryErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!isValidEmail(form.email)) {
      next.email = "Please provide a valid email address.";
    }
    if (!isValidPhone(form.phone)) {
      next.phone = "Please provide a valid contact telephone number.";
    }
    if (!form.experienceType) {
      next.experienceType = "Please select an experience type.";
    }
    if (!form.preferredDate) {
      next.preferredDate = "Please choose a preferred date.";
    } else if (isPastDate(form.preferredDate)) {
      next.preferredDate = "Please select today or a future date.";
    }
    const guests = Number(form.guestCount);
    if (!Number.isFinite(guests) || guests < 2 || guests > 24) {
      next.guestCount = "Guest count must be between 2 and 24.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmittedPreview(form);
  };

  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="border-t border-[#F1EBDD]/10 bg-[#1A1815] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <EditorialReveal>
              <div className="flex items-center gap-3 text-[12px] font-medium tracking-[0.16em] text-[#C5A46D]">
                <span>04</span>
                <span className="h-px w-8 bg-[#70543B]" aria-hidden="true" />
                <span>PRIVATE DINING &amp; EXPERIENCES</span>
              </div>
              <h2
                id="experiences-heading"
                className="mt-5 font-display text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-[#F1EBDD] sm:text-[48px] lg:text-[56px]"
              >
                Bespoke Gatherings &amp; Private Salons
              </h2>
            </EditorialReveal>
          </div>
          <div className="lg:col-span-5">
            <EditorialReveal delay={0.08}>
              <p className="text-[14px] leading-[1.7] text-[#C7BFB0] sm:text-[15px]">
                Four curated hospitality concepts crafted for quiet celebrations,
                milestones, and executive evenings. Select an experience below
                to prepare a demonstration inquiry.
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* 4 Curated Experience Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCES.map((exp) => {
            const isSelected = exp.id === selectedExpId;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => handleSelectExperience(exp.id, exp.title)}
                aria-pressed={isSelected}
                className={`flex h-full flex-col justify-between rounded-[14px] border p-6 text-left transition-[background-color,border-color] duration-200 ${
                  isSelected
                    ? "border-[#C5A46D]/70 bg-[#24211C]"
                    : "border-[#F1EBDD]/10 bg-[#11100E]/70 hover:border-[#F1EBDD]/25 hover:bg-[#11100E]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[12px] tabular-nums text-[#C5A46D]">
                      {exp.index}
                    </span>
                    <span className="text-[11px] text-[#989083]">
                      {exp.guestCapacity}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[25px] font-normal leading-snug text-[#F1EBDD]">
                    {exp.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.65] text-[#C7BFB0]">
                    {exp.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#F1EBDD]/10 pt-4">
                  {exp.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-[12.5px] text-[#989083]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A46D]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {/* Lower Split: Private Salon Photography + Functional Inquiry Form */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[14px] border border-[#F1EBDD]/12 bg-[#11100E]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={RESTAURANT_IMAGES.privateSalon.src}
                  alt={RESTAURANT_IMAGES.privateSalon.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <span className="text-[11.5px] font-medium tracking-[0.14em] text-[#C5A46D]">
                  SELECTED EXPERIENCE
                </span>
                <h3 className="mt-2 font-display text-[28px] font-normal text-[#F1EBDD]">
                  {activeExperience.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#C7BFB0]">
                  {activeExperience.summary}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#F1EBDD]/10 pt-5">
                  <div className="flex items-center gap-2.5 text-[13px] text-[#C7BFB0]">
                    <Users
                      className="h-4 w-4 text-[#C5A46D]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{activeExperience.guestCapacity}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[13px] text-[#C7BFB0]">
                    <Clock
                      className="h-4 w-4 text-[#C5A46D]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{activeExperience.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[14px] border border-[#F1EBDD]/12 bg-[#11100E] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#F1EBDD]/10 pb-4">
                <div>
                  <h3 className="font-display text-[26px] font-normal text-[#F1EBDD]">
                    Private Dining Inquiry
                  </h3>
                  <p className="mt-1 text-[13px] text-[#989083]">
                    Portfolio demonstration interface · No live email or CRM
                    backend is connected.
                  </p>
                </div>
                <span className="rounded-[6px] border border-[#C5A46D]/40 bg-[#C5A46D]/10 px-2.5 py-1 text-[11px] font-medium text-[#C5A46D]">
                  Concept Preview Form
                </span>
              </div>

              {submittedPreview ? (
                <div
                  role="status"
                  className="mt-6 rounded-[12px] border border-[#C5A46D]/40 bg-[#1A1815] p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A46D]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-[24px] font-normal text-[#F1EBDD]">
                        Private Dining Inquiry Preview Prepared
                      </h4>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#C7BFB0]">
                        <strong className="font-medium text-[#C5A46D]">
                          Demonstration Notice:
                        </strong>{" "}
                        Because this is a Losewood portfolio concept website with
                        no live hospitality backend, this inquiry was validated
                        locally and was not transmitted to a restaurant team.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#F1EBDD]/10 pt-5 text-[13px] sm:grid-cols-2">
                    <div>
                      <dt className="text-[#989083]">Guest Name</dt>
                      <dd className="mt-0.5 text-[#F1EBDD]">
                        {submittedPreview.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#989083]">Experience Type</dt>
                      <dd className="mt-0.5 text-[#F1EBDD]">
                        {submittedPreview.experienceType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#989083]">Preferred Date</dt>
                      <dd className="mt-0.5 text-[#F1EBDD]">
                        {formatReadableDate(submittedPreview.preferredDate)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#989083]">Estimated Guests</dt>
                      <dd className="mt-0.5 tabular-nums text-[#F1EBDD]">
                        {submittedPreview.guestCount} Guests
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => setSubmittedPreview(null)}
                    className="mt-6 inline-flex h-10 items-center rounded-[8px] border border-[#F1EBDD]/20 px-4 text-[13px] font-medium text-[#F1EBDD] transition-colors hover:border-[#C5A46D]"
                  >
                    Edit Inquiry Details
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
                        htmlFor="exp-name"
                        className="block text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        Full Name
                      </label>
                      <input
                        id="exp-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "exp-name-err" : undefined}
                        placeholder="Aarav Chatterjee"
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#1A1815] px-3.5 text-[14px] text-[#F1EBDD] placeholder:text-[#989083]/60 focus:border-[#C5A46D] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="exp-name-err"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E58D7D]"
                        >
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="exp-email"
                        className="block text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        Email Address
                      </label>
                      <input
                        id="exp-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "exp-email-err" : undefined}
                        placeholder="guest@example.com"
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#1A1815] px-3.5 text-[14px] text-[#F1EBDD] placeholder:text-[#989083]/60 focus:border-[#C5A46D] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="exp-email-err"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E58D7D]"
                        >
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="exp-phone"
                        className="block text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="exp-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "exp-phone-err" : undefined}
                        placeholder="+91 98000 00000"
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#1A1815] px-3.5 text-[14px] text-[#F1EBDD] placeholder:text-[#989083]/60 focus:border-[#C5A46D] focus:outline-none"
                      />
                      {errors.phone && (
                        <p
                          id="exp-phone-err"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E58D7D]"
                        >
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="exp-type"
                        className="block text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        Experience Type
                      </label>
                      <select
                        id="exp-type"
                        value={form.experienceType}
                        onChange={(e) =>
                          setForm({ ...form, experienceType: e.target.value })
                        }
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#1A1815] px-3.5 text-[14px] text-[#F1EBDD] focus:border-[#C5A46D] focus:outline-none"
                      >
                        {EXPERIENCES.map((exp) => (
                          <option key={exp.id} value={exp.title}>
                            {exp.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="exp-date"
                        className="block text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="exp-date"
                        type="date"
                        min={getTodayIsoLocal()}
                        value={form.preferredDate}
                        onChange={(e) => {
                          setForm({ ...form, preferredDate: e.target.value });
                          if (errors.preferredDate) {
                            setErrors({ ...errors, preferredDate: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={
                          errors.preferredDate ? "exp-date-err" : undefined
                        }
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#1A1815] px-3.5 text-[14px] text-[#F1EBDD] [color-scheme:dark] focus:border-[#C5A46D] focus:outline-none"
                      />
                      {errors.preferredDate && (
                        <p
                          id="exp-date-err"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E58D7D]"
                        >
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="exp-guests"
                        className="block text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        Guest Count
                      </label>
                      <input
                        id="exp-guests"
                        type="number"
                        min={2}
                        max={24}
                        value={form.guestCount}
                        onChange={(e) => {
                          setForm({ ...form, guestCount: e.target.value });
                          if (errors.guestCount) {
                            setErrors({ ...errors, guestCount: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.guestCount)}
                        aria-describedby={
                          errors.guestCount ? "exp-guests-err" : undefined
                        }
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#1A1815] px-3.5 text-[14px] tabular-nums text-[#F1EBDD] focus:border-[#C5A46D] focus:outline-none"
                      />
                      {errors.guestCount && (
                        <p
                          id="exp-guests-err"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E58D7D]"
                        >
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.guestCount}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="exp-details"
                      className="block text-[12.5px] font-medium text-[#C7BFB0]"
                    >
                      Additional Details (Optional)
                    </label>
                    <textarea
                      id="exp-details"
                      rows={3}
                      value={form.details}
                      onChange={(e) =>
                        setForm({ ...form, details: e.target.value })
                      }
                      placeholder="Menu preferences, seating cadence, or floral styling notes"
                      className="mt-2 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#1A1815] px-3.5 py-2.5 text-[14px] text-[#F1EBDD] placeholder:text-[#989083]/60 focus:border-[#C5A46D] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-[#F1EBDD]/10 pt-5 sm:flex-row sm:items-center">
                    <p className="text-[12px] text-[#989083]">
                      Demonstration validation only — inquiries are not delivered
                      to an external inbox.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex h-11 shrink-0 items-center justify-center rounded-[8px] bg-[#C5A46D] px-6 text-[14px] font-medium text-[#11100E] transition-colors hover:bg-[#D4B47E]"
                    >
                      Preview Private Inquiry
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
