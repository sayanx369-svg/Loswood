"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, RotateCcw, Send, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { SITE } from "@/lib/site";

interface SuggestedAction {
  label: string;
  href: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestedAction?: SuggestedAction | null;
  isError?: boolean;
}

const STARTER_PROMPTS: readonly string[] = [
  "Which website package fits my business?",
  "How much for e-commerce + AI automation?",
  "Show me The Ember & Oak showcase",
  "Talk in Bengali or Hinglish",
];

const INITIAL_GREETING: ChatMessage = {
  id: "lw-greeting",
  role: "assistant",
  content:
    "Welcome to Losewood. Ask me about custom Next.js websites (from ₹999), e-commerce, AI automations, timelines, or our portfolio showcases.",
  suggestedAction: {
    label: "Explore INR Pricing",
    href: "/pricing",
  },
};

function SparkleGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z" />
    </svg>
  );
}

function OrbitalCore3D({
  active = false,
  size = "md",
}: {
  active?: boolean;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const glyphSize = size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5";

  return (
    <span
      className={`relative grid shrink-0 place-items-center ${dim}`}
      style={{ perspective: "420px" }}
      aria-hidden="true"
    >
      <span
        className="relative grid h-full w-full place-items-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        <span
          className="lw-ai-orbit-slow pointer-events-none absolute inset-0 rounded-full border border-[#dfc498]/70 shadow-[0_0_12px_rgba(223,196,152,0.22)]"
          style={{
            animationDuration: active ? "3.2s" : "9s",
          }}
        />
        <span
          className="lw-ai-orbit-rev pointer-events-none absolute inset-[2px] rounded-full border border-[#a23f1c]/70"
          style={{
            animationDuration: active ? "4.4s" : "12s",
          }}
        />
        <span
          className="lw-ai-core-pulse grid h-[62%] w-[62%] place-items-center rounded-full bg-gradient-to-br from-[#f2dcba] via-[#dfc498] to-[#9b7140] text-[#17120d] shadow-[0_0_16px_rgba(223,196,152,0.5),inset_0_1px_1px_rgba(255,255,255,0.7)]"
        >
          <SparkleGlyph className={glyphSize} />
        </span>
      </span>
    </span>
  );
}

export function LosewoodAiConcierge() {
  const pathname = usePathname() || "/";
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const msgCounterRef = useRef(0);

  const nextMessageId = (prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  };

  const canUseFinePointerMotion = useCallback(() => {
    if (typeof window === "undefined") return false;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return fine && !reduced;
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
      const timer = window.setTimeout(() => textareaRef.current?.focus(), 140);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, messages.length, isSending]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        window.setTimeout(() => launcherRef.current?.focus(), 60);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleLauncherMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!canUseFinePointerMotion()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width;
    const yPct = (event.clientY - rect.top) / rect.height;
    const ry = (xPct - 0.5) * 16;
    const rx = -(yPct - 0.5) * 14;
    setTilt({
      rx: Number(rx.toFixed(2)),
      ry: Number(ry.toFixed(2)),
      mx: Math.round(xPct * 100),
      my: Math.round(yPct * 100),
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  const sendMessage = async (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || isSending) return;

    const userMsg: ChatMessage = {
      id: nextMessageId("u"),
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!textOverride) setInput("");
    setIsSending(true);

    try {
      const apiPayload = nextMessages
        .filter((m) => !m.isError)
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: apiPayload,
          currentPath: pathname,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        reply?: string;
        message?: string;
        suggestedAction?: SuggestedAction | null;
      };

      if (!response.ok || !data.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: nextMessageId("err"),
            role: "assistant",
            isError: true,
            content:
              data.message ||
              `I ran into a temporary connection issue. You can continue via our quote estimator or email ${SITE.email}.`,
            suggestedAction: {
              label: "Contact Studio",
              href: "/contact",
            },
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: nextMessageId("a"),
          role: "assistant",
          content: data.reply!,
          suggestedAction: data.suggestedAction ?? null,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextMessageId("err"),
          role: "assistant",
          isError: true,
          content: `Unable to connect right now. You can scope your project directly or reach ${SITE.email}.`,
          suggestedAction: {
            label: "Open Quote Estimator",
            href: "/quote",
          },
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage();
    }
  };

  const handleReset = () => {
    setMessages([INITIAL_GREETING]);
    setInput("");
    textareaRef.current?.focus();
  };

  const handleClose = () => {
    setIsOpen(false);
    window.setTimeout(() => launcherRef.current?.focus(), 60);
  };

  return (
    <div
      className="fixed bottom-4 right-4 z-50 max-w-[calc(100vw-2rem)] sm:bottom-6 sm:right-6"
      data-testid="losewood-ai-concierge"
    >
      {!isOpen ? (
        <div style={{ perspective: "820px" }}>
          <button
            ref={launcherRef}
            type="button"
            onClick={() => setIsOpen(true)}
            onPointerMove={handleLauncherMove}
            onPointerLeave={resetTilt}
            aria-label="Open Losewood AI Studio Concierge"
            aria-expanded={isOpen}
            className="lw-ai-glass-rim lw-ai-shine group relative flex items-center gap-3 rounded-full bg-[#14110d] py-2 pl-2.5 pr-4 text-left text-[#f7f4ee] shadow-[0_18px_42px_rgba(14,11,9,0.34),0_2px_10px_rgba(162,63,28,0.16)] backdrop-blur-xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_22px_52px_rgba(14,11,9,0.44),0_0_24px_rgba(223,196,152,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a23f1c] active:scale-[0.97]"
            style={{
              backgroundColor: "#14110d",
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
              backgroundImage: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(223,196,152,0.2), transparent 56%), linear-gradient(135deg, rgba(28,23,17,0.98) 0%, rgba(15,12,10,0.99) 55%, rgba(35,28,20,0.98) 100%)`,
            }}
          >
            <OrbitalCore3D active={false} size="md" />

            <span className="flex flex-col leading-tight">
              <span className="flex items-center gap-1.5 font-sans text-[13px] font-medium tracking-[-0.01em] text-[#f7f4ee]">
                <span>Ask Losewood AI</span>
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                  aria-hidden="true"
                />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#dfc498]/90">
                3D Studio Guide
              </span>
            </span>
          </button>
        </div>
      ) : (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="Losewood AI Studio Concierge"
          className="lw-ai-glass-rim animate-studio-enter flex h-[min(560px,calc(100dvh-2.5rem))] w-[min(410px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[22px] bg-[#120f0c]/95 text-[#f7f4ee] shadow-[0_28px_72px_rgba(10,8,6,0.52),0_0_32px_rgba(223,196,152,0.12)] backdrop-blur-2xl"
        >
          {/* 3D Smoked-Glass Cinematic Header */}
          <header className="relative flex items-center justify-between gap-3 border-b border-white/10 bg-[radial-gradient(120%_100%_at_15%_0%,rgba(223,196,152,0.16),transparent_60%),linear-gradient(180deg,#1d1812_0%,#13100d_100%)] px-4 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <OrbitalCore3D active={isSending} size="sm" />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="truncate font-serif text-[20px] leading-none tracking-[-0.01em] text-[#f7f4ee]">
                    Losewood{" "}
                    <span className="italic text-[#dfc498]">AI</span>
                  </h2>
                  <div
                    className="flex h-3 items-center gap-[2.5px]"
                    aria-hidden="true"
                  >
                    {[0, 1, 2, 3].map((idx) => (
                      <span
                        key={idx}
                        className="lw-ai-wave-bar w-[2px] rounded-full bg-[#dfc498]/85"
                        style={{
                          height: idx === 1 || idx === 2 ? "11px" : "7px",
                          animationDelay: `${idx * 140}ms`,
                          animationDuration: isSending ? "520ms" : "1300ms",
                        }}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-1 truncate font-mono text-[10px] uppercase tracking-[0.14em] text-[#b9ae9e]">
                  {isSending
                    ? "Thinking with Gemini..."
                    : `Live Concierge · ${pathname === "/" ? "Home" : pathname}`}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#d6cbb9] transition-colors hover:border-[#dfc498]/40 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-[#dfc498]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleClose}
                title="Close Losewood AI"
                aria-label="Close AI assistant"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#d6cbb9] transition-colors hover:border-[#dfc498]/40 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-[#dfc498]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Scrollable Message Thread */}
          <div
            className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4"
            aria-live="polite"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-[16px] px-3.5 py-2.5 text-[13.5px] leading-[1.55] ${
                    msg.role === "user"
                      ? "rounded-br-[5px] border border-[#dfc498]/30 bg-gradient-to-br from-[#30271e] to-[#241d17] text-[#f7f4ee]"
                      : msg.isError
                        ? "rounded-bl-[5px] border border-[#a23f1c]/45 bg-[#291712]/80 text-[#f5ddd3]"
                        : "rounded-bl-[5px] border border-white/10 bg-white/[0.04] text-[#ebe4d8]"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#dfc498]/85">
                      <SparkleGlyph className="h-2.5 w-2.5" />
                      <span>Losewood Studio</span>
                    </div>
                  )}
                  <p className="whitespace-pre-wrap break-words">{msg.content}</p>

                  {msg.suggestedAction && (
                    <div className="mt-2.5">
                      <Link
                        href={msg.suggestedAction.href}
                        onClick={() => setIsOpen(false)}
                        className="lw-ai-shine inline-flex items-center gap-1.5 rounded-full border border-[#dfc498]/40 bg-[#dfc498]/12 px-3 py-1.5 text-[12px] font-medium text-[#f2dcba] transition-colors hover:border-[#dfc498]/70 hover:bg-[#dfc498]/22"
                      >
                        <span>{msg.suggestedAction.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {messages.length === 1 && !isSending && (
              <div className="pt-1">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9b9080]">
                  Quick topics
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-left text-[12px] text-[#e5ddd0] transition-colors hover:border-[#dfc498]/50 hover:bg-[#dfc498]/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#dfc498]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isSending && (
              <div className="flex items-start">
                <div className="rounded-[16px] rounded-bl-[5px] border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[12.5px] text-[#c9beae]">
                  <div className="flex items-center gap-2">
                    <span className="flex h-3 items-center gap-1" aria-hidden="true">
                      <span className="lw-ai-wave-bar h-2.5 w-[2px] rounded-full bg-[#dfc498]" />
                      <span
                        className="lw-ai-wave-bar h-3 w-[2px] rounded-full bg-[#dfc498]"
                        style={{ animationDelay: "120ms" }}
                      />
                      <span
                        className="lw-ai-wave-bar h-2 w-[2px] rounded-full bg-[#dfc498]"
                        style={{ animationDelay: "240ms" }}
                      />
                    </span>
                    <span>Composing reply...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Composer Bar */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void sendMessage();
            }}
            className="border-t border-white/10 bg-[#0e0c0a]/90 p-3"
          >
            <div className="flex items-end gap-2 rounded-[14px] border border-white/12 bg-white/[0.04] p-1.5 pl-3 focus-within:border-[#dfc498]/55">
              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                maxLength={1500}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask Losewood AI anything..."
                aria-label="Message Losewood AI"
                className="max-h-24 min-h-[34px] flex-1 resize-none bg-transparent py-1.5 text-[13.5px] text-[#f7f4ee] placeholder:text-[#8f8577] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isSending || !input.trim()}
                aria-label="Send message"
                className="lw-ai-shine flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-b from-[#f4e2c6] via-[#dfc498] to-[#b9935c] text-[#17120d] shadow-[0_4px_14px_rgba(223,196,152,0.28)] transition-transform hover:scale-[1.03] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-1.5 flex items-center justify-between px-1 font-mono text-[10px] text-[#8f8577]">
              <span>Powered by Gemini · Losewood Studio</span>
              <span>Esc to close</span>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
