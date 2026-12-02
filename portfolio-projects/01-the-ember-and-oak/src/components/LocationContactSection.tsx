"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Compass,
  Loader2,
  MapPin,
  Send,
} from "lucide-react";
import { CAFE_INFO } from "@/lib/cafe-data";
import { RevealBlock } from "./MotionPrimitives";

export function LocationContactSection() {
  const [showDirectionsNote, setShowDirectionsNote] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactError, setContactError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [contactSent, setContactSent] = useState(false);

  async function handleContactSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setContactError(null);

    if (contactName.trim().length < 2) {
      setContactError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contactEmail.trim())) {
      setContactError("Please enter a valid email address.");
      return;
    }
    if (contactMessage.trim().length < 10) {
      setContactError("Please enter a message (at least 10 characters).");
      return;
    }

    setIsSending(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsSending(false);
    setContactSent(true);
  }

  return (
    <section
      id="location"
      className="scroll-mt-20 border-t border-[#F4E9DA]/10 bg-[#17120F] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <RevealBlock className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C68B52]">
            07 · Location &amp; Contact (Demo)
          </p>
          <h2 className="mt-4 font-serif text-[38px] leading-[1.06] tracking-[-0.02em] text-[#F4E9DA] sm:text-[50px]">
            Visit the concept sanctuary
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-[#B9A895]">
            {CAFE_INFO.demoDisclaimer}
          </p>
        </RevealBlock>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Location & Hours Info Card */}
          <div className="space-y-6 rounded-[22px] border border-[#F4E9DA]/14 bg-[#291C16]/45 p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-start gap-3">
              <MapPin
                className="mt-1 h-5 w-5 shrink-0 text-[#C68B52]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C68B52]">
                  Concept Location
                </p>
                <h3 className="mt-1 font-serif text-[26px] text-[#F4E9DA]">
                  {CAFE_INFO.brandName}
                </h3>
                <p className="mt-1 text-[15px] text-[#B9A895]">
                  {CAFE_INFO.location}
                </p>
              </div>
            </div>

            <div className="border-t border-[#F4E9DA]/12 pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C68B52]">
                Opening Hours
              </p>
              <dl className="mt-3 space-y-2 text-[14px]">
                {CAFE_INFO.hours.map((row) => (
                  <div key={row.days} className="flex justify-between">
                    <dt className="text-[#B9A895]">{row.days}</dt>
                    <dd className="font-mono text-[#F4E9DA]">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border-t border-[#F4E9DA]/12 pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C68B52]">
                Demo Contact &amp; Social UI
              </p>
              <p className="mt-2 text-[13px] leading-6 text-[#B9A895]">
                Street address, phone number, and social handles are omitted
                intentionally because this is a fictional concept showcase.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setShowDirectionsNote((prev) => !prev)}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-[#C68B52]/50 bg-[#17120F] px-4 text-[13px] font-medium text-[#F4E9DA] transition-colors hover:border-[#C68B52]"
                >
                  <Compass className="h-4 w-4 text-[#C68B52]" strokeWidth={1.5} aria-hidden="true" />
                  Directions (Demo)
                </button>
                <span className="inline-flex h-10 items-center gap-2 rounded-full border border-[#F4E9DA]/14 bg-[#17120F]/70 px-4 text-[13px] text-[#B9A895]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-[#C68B52]"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  Social UI · Placeholder
                </span>
              </div>

              {showDirectionsNote && (
                <div
                  role="status"
                  className="mt-4 rounded-[12px] border border-[#C68B52]/35 bg-[#17120F] p-4 text-[13px] leading-6 text-[#B9A895]"
                >
                  In a live client deployment for a Siliguri hospitality brand,
                  this button opens your verified Google Maps pin and turn-by-turn
                  navigation link.
                </div>
              )}
            </div>
          </div>

          {/* Demo Contact Form */}
          <div className="lg:col-span-7">
            {contactSent ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col justify-center rounded-[22px] border border-[#C68B52]/40 bg-[#291C16]/45 p-8"
              >
                <CheckCircle2
                  className="h-7 w-7 text-[#C68B52]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-serif text-[30px] text-[#F4E9DA]">
                  Demo message preview sent
                </h3>
                <p className="mt-2 text-[14px] leading-6 text-[#B9A895]">
                  Thank you, {contactName}. This confirms how guest contact
                  messages behave in the interface. For real Losewood website
                  enquiries, visit losewood.store.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setContactSent(false);
                    setContactName("");
                    setContactEmail("");
                    setContactMessage("");
                  }}
                  className="mt-6 w-fit rounded-full border border-[#F4E9DA]/25 px-5 py-2.5 text-[13px] font-medium text-[#F4E9DA] hover:border-[#C68B52]"
                >
                  Reset demo form
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleContactSubmit}
                noValidate
                className="space-y-5 rounded-[22px] border border-[#F4E9DA]/14 bg-[#291C16]/35 p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-[#F4E9DA]/10 pb-4">
                  <span className="font-serif text-[22px] text-[#F4E9DA]">
                    Send a Note (Demo)
                  </span>
                  <span className="font-mono text-[11px] text-[#B9A895]">
                    Private events · Coffee tasting
                  </span>
                </div>

                {contactError && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-[10px] border border-red-400/40 bg-red-950/40 px-4 py-2.5 text-[13px] text-red-300"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{contactError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-contact-name"
                      className="text-[13px] font-medium text-[#F4E9DA]"
                    >
                      Your name *
                    </label>
                    <input
                      id="demo-contact-name"
                      type="text"
                      placeholder="Aarav Ghosh"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="mt-1.5 w-full rounded-[12px] border border-[#F4E9DA]/16 bg-[#17120F] px-4 py-3 text-[14px] text-[#F4E9DA] placeholder:text-[#B9A895]/55 focus:border-[#C68B52] focus:outline-none focus:ring-2 focus:ring-[#C68B52]/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="demo-contact-email"
                      className="text-[13px] font-medium text-[#F4E9DA]"
                    >
                      Email address *
                    </label>
                    <input
                      id="demo-contact-email"
                      type="email"
                      placeholder="aarav@example.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-[12px] border border-[#F4E9DA]/16 bg-[#17120F] px-4 py-3 text-[14px] text-[#F4E9DA] placeholder:text-[#B9A895]/55 focus:border-[#C68B52] focus:outline-none focus:ring-2 focus:ring-[#C68B52]/30"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="demo-contact-msg"
                    className="text-[13px] font-medium text-[#F4E9DA]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="demo-contact-msg"
                    rows={4}
                    placeholder="Ask about evening coffee tastings, private acoustic sessions, or seasonal beans..."
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-[12px] border border-[#F4E9DA]/16 bg-[#17120F] px-4 py-3 text-[14px] text-[#F4E9DA] placeholder:text-[#B9A895]/55 focus:border-[#C68B52] focus:outline-none focus:ring-2 focus:ring-[#C68B52]/30"
                  />
                </div>

                <div className="flex flex-col justify-between gap-3 border-t border-[#F4E9DA]/10 pt-4 sm:flex-row sm:items-center">
                  <span className="font-mono text-[11px] text-[#B9A895]">
                    Demo contact form · No data stored externally
                  </span>
                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#F4E9DA] px-6 text-[13px] font-semibold text-[#17120F] transition-colors hover:bg-[#C68B52] disabled:opacity-60"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending Demo...
                      </>
                    ) : (
                      <>
                        Send Demo Message
                        <Send className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
