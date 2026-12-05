import type { Metadata } from "next";
import { AiFoundationConsole } from "@/components/AiFoundationConsole";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "AI Foundation Internal Console",
  description:
    "Internal admin-only test console for Losewood's Gemini function-calling orchestrator, agent modules, INR pricing engine, and permission gates.",
  robots: { index: false, follow: false },
};

export default function InternalAiFoundationPage() {
  return (
    <>
      <PageHeader
        index="AI"
        eyebrow="Internal Admin Console · Gemini + Supabase Foundation"
        title="Losewood AI Orchestrator Test Bench"
        description="Evaluate lead classification, service selection, INR draft pricing, public URL audits, structured research reports, and human-approval guardrails."
        meta="Server-only Keys · Schema-Validated Tools · Cost Tracked"
      />
      <AiFoundationConsole />
    </>
  );
}
