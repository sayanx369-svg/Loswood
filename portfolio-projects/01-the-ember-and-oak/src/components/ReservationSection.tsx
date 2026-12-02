"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CalendarCheck2,
  Clock,
  Info,
  Loader2,
  Users,
} from "lucide-react";
import { CAFE_INFO } from "@/lib/cafe-data";
import { MagneticButton, RevealBlock } from "./MotionPrimitives";

const WEEKDAY_TIMES = [
  "08:30 AM",
  "10:00 AM",
  "12:00 PM",
  "02:00 PM",
  "04:30 PM",
  "06:30 PM",
  "08:00 PM",
  "09:15 PM",
] as const;

const WEEKEND_TIMES = [...WEEKDAY_TIMES, "10:15 PM"] as const;

interface ReservationErrors {
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
}

interface DemoConfirmation {
  demoRef: string;
  name: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

function isWeekendDate(dateStr: string): boolean {
  if (!dateStr) return false;
  const parsed = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return false;
  const day = parsed.getDay();
  return day === 0 || day === 6;
}

function getInputClass(hasError: boolean): string {
  return `w-full rounded-[12px] border bg-[#17120F] px-4 py-3 text-[14px] text-[#F4E9DA] placeholder:text-[#B9A895]/55 transition-colors focus:outline-none focus:ring-2 focus:ring-[#C68B52]/35 ${
    hasError
      ? "border-red-400 focus:border-red-400"
      : "border-[#F4E9DA]/16 focus:border-[#C68B52]"
  }`;
}

export function ReservationSection() {
  const [minDate, setMinDate] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState<string>(WEEKDAY_TIMES[5]);
  const [guests, setGuests] = useState("2 Guests");
  const [requests, setRequests] = useState("");

  const [errors, setErrors] = useState<ReservationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<DemoConfirmation | null>(null);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      const isoToday = `${yyyy}-${mm}-${dd}`;
      setMinDate(isoToday);
      setDate((prev) => prev || isoToday);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const weekend = isWeekendDate(date);
  const availableTimes = weekend ? WEEKEND_TIMES : WEEKDAY_TIMES;

  function validate(): ReservationErrors {
    const next: ReservationErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      next.phone = "Please enter at least 10 phone digits (demo format).";
    }
    if (!date) {
      next.date = "Please choose a reservation date.";
    } else if (minDate && date < minDate) {
      next.date = "Past dates cannot be reserved.";
    }
    if (!time) {
      next.time = "Please select a time slot.";
    }
    if (!guests) {
      next.guests = "Please select guest count.";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 650));

    const code = Math.floor(1000 + Math.random() * 9000);
    setConfirmed({
      demoRef: `EO-DEMO-${code}`,
      name: name.trim(),
      email: email.trim(),
      date,
      time,
      guests,
      requests: requests.trim(),
    });
    setIsSubmitting(false);
  }

  function handleReset() {
    setConfirmed(null);
    setName("");
    setEmail("");
    setPhone("");
    setRequests("");
    setErrors({});
  }

  return (
    <section
      id="reserve"
      className="scroll-mt-20 border-t border-[#F4E9DA]/10 bg-[#291C16]/35 py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left Column: Opening Hours & Demo Notice */}
        <RevealBlock className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C68B52]">
            06 · Table Reservations
          </p>
          <h2 className="mt-4 font-serif text-[40px] leading-[1.06] tracking-[-0.02em] text-[#F4E9DA] sm:text-[50px]">
            Reserve your corner in{" "}
            <span className="italic text-[#C68B52]">amber light.</span>
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-[#B9A895]">
            Choose a morning pour-over table, afternoon communal seat, or
            evening coffee tasting session.
          </p>

          <div className="mt-8 rounded-[16px] border border-[#F4E9DA]/14 bg-[#17120F]/80 p-6">
            <div className="flex items-center gap-2.5 text-[#C68B52]">
              <Clock className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                Opening Hours
              </span>
            </div>
            <dl className="mt-4 space-y-3 border-t border-[#F4E9DA]/10 pt-4 text-[14px]">
              {CAFE_INFO.hours.map((row) => (
                <div key={row.days} className="flex justify-between gap-4">
                  <dt className="text-[#B9A895]">{row.days}</dt>
                  <dd className="font-mono text-[#F4E9DA]">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-[14px] border border-[#C68B52]/30 bg-[#17120F]/90 p-4 text-[13px] leading-6 text-[#B9A895]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#C68B52]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p>
              <strong className="font-medium text-[#F4E9DA]">
                Portfolio demonstration:
              </strong>{" "}
              This reservation system demonstrates validation, date constraints,
              and confirmation UX. No real table booking is transmitted or
              confirmed.
            </p>
          </div>
        </RevealBlock>

        {/* Right Column: Interactive Reservation Form */}
        <div className="lg:col-span-7">
          {confirmed ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-[22px] border border-[#C68B52]/45 bg-[#17120F] p-6 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-start gap-3.5">
                <CalendarCheck2
                  className="mt-1 h-6 w-6 shrink-0 text-[#C68B52]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="w-full">
                  <span className="inline-block rounded-full border border-[#C68B52]/40 bg-[#291C16] px-3 py-1 font-mono text-[11px] text-[#C68B52]">
                    Demo Confirmation · {confirmed.demoRef}
                  </span>
                  <h3 className="mt-3 font-serif text-[32px] leading-tight text-[#F4E9DA]">
                    Sample reservation preview for {confirmed.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-6 text-[#B9A895]">
                    This screen previews the guest confirmation experience. Because
                    The Ember &amp; Oak is a Losewood portfolio demonstration, no
                    live restaurant booking was placed.
                  </p>

                  <dl className="mt-6 divide-y divide-[#F4E9DA]/10 rounded-[14px] border border-[#F4E9DA]/12 bg-[#291C16]/45 px-5 text-[14px]">
                    <div className="flex justify-between py-3">
                      <dt className="text-[#B9A895]">Date &amp; time</dt>
                      <dd className="font-mono text-[#F4E9DA]">
                        {confirmed.date} at {confirmed.time}
                      </dd>
                    </div>
                    <div className="flex justify-between py-3">
                      <dt className="text-[#B9A895]">Party size</dt>
                      <dd className="text-[#F4E9DA]">{confirmed.guests}</dd>
                    </div>
                    <div className="flex justify-between py-3">
                      <dt className="text-[#B9A895]">Demo email</dt>
                      <dd className="text-[#F4E9DA]">{confirmed.email}</dd>
                    </div>
                    {confirmed.requests && (
                      <div className="flex justify-between gap-4 py-3">
                        <dt className="text-[#B9A895]">Special note</dt>
                        <dd className="text-right text-[#F4E9DA]">
                          {confirmed.requests}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex h-11 items-center rounded-full border border-[#F4E9DA]/25 px-6 text-[13px] font-medium text-[#F4E9DA] transition-colors hover:border-[#C68B52] hover:text-[#C68B52]"
                  >
                    Test another demo booking
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-[22px] border border-[#F4E9DA]/14 bg-[#17120F]/95 p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
            >
              <div className="flex items-center justify-between border-b border-[#F4E9DA]/10 pb-4">
                <span className="font-serif text-[22px] text-[#F4E9DA]">
                  Table Request Form (Demo)
                </span>
                <span className="font-mono text-[11px] text-[#C68B52]">
                  {weekend ? "Weekend hours: 8 AM – 11 PM" : "Weekday hours: 8 AM – 10 PM"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-name"
                    className="text-[13px] font-medium text-[#F4E9DA]"
                  >
                    Customer name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    placeholder="Priya Sen"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-1.5 ${getInputClass(Boolean(errors.name))}`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-email"
                    className="text-[13px] font-medium text-[#F4E9DA]"
                  >
                    Email *
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    placeholder="priya@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-1.5 ${getInputClass(Boolean(errors.email))}`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-phone"
                    className="text-[13px] font-medium text-[#F4E9DA]"
                  >
                    Phone number (Demo) *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    placeholder="9800000000"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    className={`mt-1.5 ${getInputClass(Boolean(errors.phone))}`}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-guests"
                    className="text-[13px] font-medium text-[#F4E9DA]"
                  >
                    Number of guests *
                  </label>
                  <div className="relative mt-1.5">
                    <Users
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B9A895]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className={`${getInputClass(Boolean(errors.guests))} pl-10`}
                    >
                      {[
                        "1 Guest",
                        "2 Guests",
                        "3 Guests",
                        "4 Guests",
                        "5 Guests",
                        "6 Guests",
                        "7–8 Guests (Communal Table)",
                      ].map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-date"
                    className="text-[13px] font-medium text-[#F4E9DA]"
                  >
                    Reservation date *
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    min={minDate || undefined}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (errors.date) setErrors((p) => ({ ...p, date: undefined }));
                    }}
                    aria-invalid={Boolean(errors.date)}
                    className={`mt-1.5 ${getInputClass(Boolean(errors.date))}`}
                  />
                  {errors.date && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.date}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-time"
                    className="text-[13px] font-medium text-[#F4E9DA]"
                  >
                    Reservation time *
                  </label>
                  <select
                    id="res-time"
                    value={
                      availableTimes.includes(time as never)
                        ? time
                        : availableTimes[0]
                    }
                    onChange={(e) => setTime(e.target.value)}
                    className={`mt-1.5 ${getInputClass(Boolean(errors.time))}`}
                  >
                    {availableTimes.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-requests"
                  className="text-[13px] font-medium text-[#F4E9DA]"
                >
                  Special requests (optional)
                </label>
                <textarea
                  id="res-requests"
                  rows={3}
                  placeholder="Quiet window corner, pour-over flight tasting, dairy-free pairing notes..."
                  value={requests}
                  onChange={(e) => setRequests(e.target.value)}
                  className={`mt-1.5 ${getInputClass(false)}`}
                />
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-[#F4E9DA]/10 pt-5 sm:flex-row sm:items-center">
                <p className="font-mono text-[11px] text-[#B9A895]">
                  Simulated demo submission · No real booking sent
                </p>
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#C68B52] px-7 text-[14px] font-semibold text-[#17120F] transition-colors hover:bg-[#dba26b] disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Confirming Demo...
                      </>
                    ) : (
                      "Confirm Demo Reservation"
                    )}
                  </button>
                </MagneticButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
