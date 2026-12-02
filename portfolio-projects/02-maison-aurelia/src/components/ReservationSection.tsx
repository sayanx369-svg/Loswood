"use client";

import { useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  Users,
} from "lucide-react";
import { BRAND } from "@/data/restaurant";
import {
  formatReadableDate,
  getTodayIsoLocal,
  isMondayDate,
  isPastDate,
  isValidEmail,
  isValidPhone,
} from "@/lib/validation";
import { EditorialReveal } from "./EditorialMotion";

interface ReservationFormState {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  specialRequests: string;
}

type ReservationErrors = Partial<Record<keyof ReservationFormState, string>>;

interface ReservationSectionProps {
  occasion: string;
  onOccasionChange: (occasion: string) => void;
}

const OCCASIONS = [
  "Evening Fine Dining",
  "Anniversary",
  "Private Celebration",
  "Executive Dinner",
  "Chef's Table Concept",
] as const;

export function ReservationSection({
  occasion,
  onOccasionChange,
}: ReservationSectionProps) {
  const [form, setForm] = useState<Omit<ReservationFormState, "occasion">>({
    fullName: "",
    email: "",
    phone: "",
    date: "",
    time: "7:30 PM",
    guests: "2",
    specialRequests: "",
  });
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [submittedDemo, setSubmittedDemo] =
    useState<ReservationFormState | null>(null);

  const handleDateChange = (value: string) => {
    setForm((prev) => ({ ...prev, date: value }));
    if (isPastDate(value)) {
      setErrors((prev) => ({
        ...prev,
        date: "Past dates cannot be selected. Please choose today or a future date.",
      }));
    } else if (isMondayDate(value)) {
      setErrors((prev) => ({
        ...prev,
        date: "Maison Aurelia is closed on Mondays. Please select Tuesday through Sunday.",
      }));
    } else {
      setErrors((prev) => ({ ...prev, date: undefined }));
    }
  };

  const validate = (): ReservationErrors => {
    const next: ReservationErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!isValidEmail(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!isValidPhone(form.phone)) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!form.date) {
      next.date = "Please select a reservation date.";
    } else if (isPastDate(form.date)) {
      next.date = "Past dates cannot be selected.";
    } else if (isMondayDate(form.date)) {
      next.date =
        "Maison Aurelia is closed on Mondays. Please select Tuesday through Sunday.";
    }
    if (!form.time) {
      next.time = "Please choose a preferred seating time.";
    }
    const g = Number(form.guests);
    if (!Number.isFinite(g) || g < 1 || g > 12) {
      next.guests = "Party size must be between 1 and 12 guests.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmittedDemo({ ...form, occasion });
  };

  return (
    <section
      id="reservations"
      aria-labelledby="reservations-heading"
      className="border-t border-[#F1EBDD]/10 bg-[#11100E] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Heading, Opening Hours & Honest Concept Disclosure */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <div className="flex items-center gap-3 text-[12px] font-medium tracking-[0.16em] text-[#C5A46D]">
                <span>05</span>
                <span className="h-px w-8 bg-[#70543B]" aria-hidden="true" />
                <span>RESERVATIONS</span>
              </div>
              <h2
                id="reservations-heading"
                className="mt-5 font-display text-[40px] font-normal leading-[1.04] tracking-[-0.02em] text-[#F1EBDD] sm:text-[52px] lg:text-[60px]"
              >
                Your Table Awaits.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#C7BFB0]">
                Experience the reservation interface designed for Maison
                Aurelia—featuring Tuesday–Sunday seating windows, past-date and
                closed-day validation, and structured occasion selection.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <div className="mt-8 rounded-[14px] border border-[#F1EBDD]/12 bg-[#1A1815] p-6">
                <h3 className="text-[12px] font-medium tracking-[0.14em] text-[#C5A46D]">
                  OPENING HOURS
                </h3>
                <dl className="mt-4 space-y-3 text-[14px]">
                  <div className="flex flex-col gap-1.5 border-b border-[#F1EBDD]/8 pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <dt className="text-[#C7BFB0]">Tuesday – Sunday</dt>
                    <dd className="font-medium tabular-nums text-[#F1EBDD] sm:text-right">
                      <span className="block whitespace-nowrap">
                        Lunch: {BRAND.hours.lunch}
                      </span>
                      <span className="block whitespace-nowrap">
                        Dinner: {BRAND.hours.dinner}
                      </span>
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#989083]">Monday</dt>
                    <dd className="text-[#C5A46D]">Closed</dd>
                  </div>
                </dl>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.16}>
              <div className="mt-5 flex items-start gap-3 rounded-[12px] border border-[#C5A46D]/30 bg-[#1A1815]/70 p-4 text-[12.5px] leading-[1.6] text-[#C7BFB0]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p>
                  <strong className="font-medium text-[#F1EBDD]">
                    Portfolio Demonstration Notice:
                  </strong>{" "}
                  This interface validates dates, seating times, and guest inputs
                  for demonstration only. It does not check live restaurant
                  inventory or place an actual booking.
                </p>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Column: Interactive Reservation Interface */}
          <div className="lg:col-span-7">
            <div className="rounded-[16px] border border-[#F1EBDD]/12 bg-[#1A1815] p-6 sm:p-8 lg:p-10">
              {submittedDemo ? (
                <div role="status" className="space-y-6">
                  <div className="flex items-start gap-3.5 border-b border-[#F1EBDD]/10 pb-6">
                    <CheckCircle2
                      className="mt-1 h-6 w-6 shrink-0 text-[#C5A46D]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div>
                      <span className="inline-block rounded-[4px] border border-[#C5A46D]/40 bg-[#C5A46D]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#C5A46D]">
                        CONCEPT DEMONSTRATION PREVIEW
                      </span>
                      <h3 className="mt-2 font-display text-[32px] font-normal text-[#F1EBDD]">
                        Reservation Request Summary
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-[1.6] text-[#C7BFB0]">
                        All reservation fields passed validation. Because no
                        real booking engine is connected to this portfolio build,
                        no table has been reserved.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-5 text-[14px] sm:grid-cols-2">
                    <div className="rounded-[10px] border border-[#F1EBDD]/10 bg-[#11100E] p-4">
                      <dt className="text-[12px] text-[#989083]">Guest Name</dt>
                      <dd className="mt-1 font-medium text-[#F1EBDD]">
                        {submittedDemo.fullName}
                      </dd>
                    </div>
                    <div className="rounded-[10px] border border-[#F1EBDD]/10 bg-[#11100E] p-4">
                      <dt className="text-[12px] text-[#989083]">
                        Selected Occasion
                      </dt>
                      <dd className="mt-1 font-medium text-[#F1EBDD]">
                        {submittedDemo.occasion}
                      </dd>
                    </div>
                    <div className="rounded-[10px] border border-[#F1EBDD]/10 bg-[#11100E] p-4">
                      <dt className="text-[12px] text-[#989083]">Date</dt>
                      <dd className="mt-1 font-medium text-[#F1EBDD]">
                        {formatReadableDate(submittedDemo.date)}
                      </dd>
                    </div>
                    <div className="rounded-[10px] border border-[#F1EBDD]/10 bg-[#11100E] p-4">
                      <dt className="text-[12px] text-[#989083]">
                        Seating &amp; Party
                      </dt>
                      <dd className="mt-1 font-medium tabular-nums text-[#C5A46D]">
                        {submittedDemo.time} · {submittedDemo.guests}{" "}
                        {Number(submittedDemo.guests) === 1 ? "Guest" : "Guests"}
                      </dd>
                    </div>
                  </dl>

                  {submittedDemo.specialRequests.trim() && (
                    <div className="rounded-[10px] border border-[#F1EBDD]/10 bg-[#11100E] p-4 text-[13.5px]">
                      <p className="text-[12px] text-[#989083]">
                        Special Requests
                      </p>
                      <p className="mt-1 text-[#C7BFB0]">
                        {submittedDemo.specialRequests}
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F1EBDD]/10 pt-5">
                    <span className="font-mono text-[12px] text-[#989083]">
                      Ref: CONCEPT-DEMO-ONLY
                    </span>
                    <button
                      type="button"
                      onClick={() => setSubmittedDemo(null)}
                      className="inline-flex h-11 items-center rounded-[8px] bg-[#C5A46D] px-5 text-[14px] font-medium text-[#11100E] transition-colors hover:bg-[#D4B47E]"
                    >
                      Modify Reservation Demo
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        Full Name
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) {
                            setErrors({ ...errors, fullName: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? "res-name-err" : undefined
                        }
                        placeholder="Meera Sen"
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] px-3.5 text-[14px] text-[#F1EBDD] placeholder:text-[#989083]/60 focus:border-[#C5A46D] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p
                          id="res-name-err"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E58D7D]"
                        >
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-email"
                        className="block text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        Email Address
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) {
                            setErrors({ ...errors, email: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "res-email-err" : undefined
                        }
                        placeholder="meera@example.com"
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] px-3.5 text-[14px] text-[#F1EBDD] placeholder:text-[#989083]/60 focus:border-[#C5A46D] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="res-email-err"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E58D7D]"
                        >
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) {
                            setErrors({ ...errors, phone: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "res-phone-err" : undefined
                        }
                        placeholder="+91 98000 00000"
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] px-3.5 text-[14px] text-[#F1EBDD] placeholder:text-[#989083]/60 focus:border-[#C5A46D] focus:outline-none"
                      />
                      {errors.phone && (
                        <p
                          id="res-phone-err"
                          className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#E58D7D]"
                        >
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-date"
                        className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                        <span>Reservation Date</span>
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        min={getTodayIsoLocal()}
                        value={form.date}
                        onChange={(e) => handleDateChange(e.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? "res-date-err" : undefined}
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] px-3.5 text-[14px] text-[#F1EBDD] [color-scheme:dark] focus:border-[#C5A46D] focus:outline-none"
                      />
                      {errors.date && (
                        <p
                          id="res-date-err"
                          className="mt-1.5 flex items-start gap-1.5 text-[12px] text-[#E58D7D]"
                        >
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        <Users className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                        <span>Number of Guests</span>
                      </label>
                      <select
                        id="res-guests"
                        value={form.guests}
                        onChange={(e) =>
                          setForm({ ...form, guests: e.target.value })
                        }
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] px-3.5 text-[14px] tabular-nums text-[#F1EBDD] focus:border-[#C5A46D] focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12].map((count) => (
                          <option key={count} value={String(count)}>
                            {count} {count === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Seating Time Pill Grid */}
                  <div>
                    <span className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#C7BFB0]">
                      <Clock className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                      <span>Preferred Seating Time</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Preferred seating time"
                      className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                    >
                      {BRAND.seatingTimes.map((slot) => {
                        const active = form.time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setForm({ ...form, time: slot })}
                            className={`h-10 rounded-[8px] border text-[13px] font-medium tabular-nums transition-colors duration-150 ${
                              active
                                ? "border-[#C5A46D] bg-[#C5A46D] text-[#11100E]"
                                : "border-[#F1EBDD]/15 bg-[#11100E] text-[#C7BFB0] hover:border-[#C5A46D]/50 hover:text-[#F1EBDD]"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-occasion"
                        className="block text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        Occasion
                      </label>
                      <select
                        id="res-occasion"
                        value={occasion}
                        onChange={(e) => onOccasionChange(e.target.value)}
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] px-3.5 text-[14px] text-[#F1EBDD] focus:border-[#C5A46D] focus:outline-none"
                      >
                        {OCCASIONS.map((occ) => (
                          <option key={occ} value={occ}>
                            {occ}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="res-requests"
                        className="block text-[12.5px] font-medium text-[#C7BFB0]"
                      >
                        Special Requests (Optional)
                      </label>
                      <input
                        id="res-requests"
                        type="text"
                        value={form.specialRequests}
                        onChange={(e) =>
                          setForm({ ...form, specialRequests: e.target.value })
                        }
                        placeholder="Quiet alcove, pacing preferences"
                        className="mt-2 h-11 w-full rounded-[8px] border border-[#F1EBDD]/15 bg-[#11100E] px-3.5 text-[14px] text-[#F1EBDD] placeholder:text-[#989083]/60 focus:border-[#C5A46D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-[#F1EBDD]/10 pt-6 sm:flex-row sm:items-center">
                    <p className="text-[12px] text-[#989083]">
                      Demonstration interface only · No live booking is created.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex h-12 w-full shrink-0 items-center justify-center rounded-[8px] bg-[#C5A46D] px-7 text-[14px] font-medium text-[#11100E] transition-colors hover:bg-[#D4B47E] sm:w-auto"
                    >
                      Preview Reservation Request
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
