import {
  FunctionCallingConfigMode,
  GoogleGenAI,
  type Content,
  type FunctionCall,
  type FunctionDeclaration,
  type Part,
} from "@google/genai";
import { getGeminiApiKey } from "../env.server";
import type { AiRuntimeConfig } from "./config";

export interface GeminiUsageCounts {
  promptTokens: number;
  candidatesTokens: number;
  totalTokens: number;
}

export interface GeminiGenerateResponseLike {
  text?: string;
  functionCalls?: FunctionCall[];
  usageMetadata?: {
    promptTokenCount?: number;
    candidatesTokenCount?: number;
    totalTokenCount?: number;
  };
}

export interface GeminiModelAdapter {
  generateContent(params: {
    model: string;
    contents: Content[];
    config: Record<string, unknown>;
  }): Promise<GeminiGenerateResponseLike>;
}

function assertServerOnly() {
  if (typeof window !== "undefined") {
    throw new Error("Losewood Gemini client cannot run in browser environments.");
  }
}

function isRetryableError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  const msg = err.message.toLowerCase();
  if (
    msg.includes("429") ||
    msg.includes("500") ||
    msg.includes("502") ||
    msg.includes("503") ||
    msg.includes("504") ||
    msg.includes("timeout") ||
    msg.includes("aborted") ||
    msg.includes("rate limit") ||
    msg.includes("temporarily unavailable") ||
    msg.includes("econnreset")
  ) {
    return true;
  }
  const status = (err as { status?: number }).status;
  return status === 429 || status === 500 || status === 502 || status === 503 || status === 504;
}

async function sleep(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export function createOfficialGeminiAdapter(apiKey: string): GeminiModelAdapter {
  assertServerOnly();
  const ai = new GoogleGenAI({ apiKey });
  return {
    async generateContent(params) {
      const response = await ai.models.generateContent({
        model: params.model,
        contents: params.contents,
        config: params.config,
      });
      return response;
    },
  };
}

export async function runWithTimeoutAndRetry<T>(
  operation: (signal: AbortSignal) => Promise<T>,
  options: { timeoutMs: number; maxRetries: number }
): Promise<T> {
  let attempt = 0;
  let lastError: unknown;

  while (attempt <= options.maxRetries) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(new Error("Gemini request timeout")), options.timeoutMs);

    try {
      const result = await operation(controller.signal);
      clearTimeout(timer);
      return result;
    } catch (error) {
      clearTimeout(timer);
      lastError = error;
      if (attempt >= options.maxRetries || !isRetryableError(error)) {
        throw error;
      }
      const backoffMs = Math.min(2500, 350 * Math.pow(2, attempt));
      await sleep(backoffMs);
      attempt += 1;
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("Gemini operation failed after retries.");
}

export interface FunctionLoopResult {
  finalText: string;
  usage: GeminiUsageCounts;
}

export async function runGeminiFunctionLoop(params: {
  config: AiRuntimeConfig;
  systemInstruction: string;
  userPrompt: string;
  declarations: FunctionDeclaration[];
  onFunctionCall: (call: FunctionCall) => Promise<Record<string, unknown>>;
  adapterOverride?: GeminiModelAdapter;
}): Promise<FunctionLoopResult> {
  assertServerOnly();

  let adapter = params.adapterOverride;
  if (!adapter) {
    const apiKey = getGeminiApiKey();
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured.");
    }
    adapter = createOfficialGeminiAdapter(apiKey);
  }

  const contents: Content[] = [
    {
      role: "user",
      parts: [{ text: params.userPrompt }],
    },
  ];

  const totalUsage: GeminiUsageCounts = {
    promptTokens: 0,
    candidatesTokens: 0,
    totalTokens: 0,
  };

  let finalText = "";

  for (let turn = 0; turn < params.config.maxToolTurns; turn += 1) {
    const response = await runWithTimeoutAndRetry(
      (signal) =>
        adapter.generateContent({
          model: params.config.model,
          contents,
          config: {
            systemInstruction: params.systemInstruction,
            temperature: params.config.temperature,
            maxOutputTokens: params.config.maxOutputTokens,
            abortSignal: signal,
            httpOptions: { timeout: params.config.timeoutMs },
            tools:
              params.declarations.length > 0
                ? [{ functionDeclarations: params.declarations }]
                : undefined,
            toolConfig:
              params.declarations.length > 0
                ? {
                    functionCallingConfig: {
                      mode: FunctionCallingConfigMode.AUTO,
                    },
                  }
                : undefined,
          },
        }),
      {
        timeoutMs: params.config.timeoutMs,
        maxRetries: params.config.maxRetries,
      }
    );

    const meta = response.usageMetadata;
    if (meta) {
      totalUsage.promptTokens += meta.promptTokenCount ?? 0;
      totalUsage.candidatesTokens += meta.candidatesTokenCount ?? 0;
      totalUsage.totalTokens +=
        meta.totalTokenCount ??
        (meta.promptTokenCount ?? 0) + (meta.candidatesTokenCount ?? 0);
    }

    const calls = response.functionCalls ?? [];
    if (calls.length === 0) {
      finalText = response.text?.trim() ?? "";
      break;
    }

    // Record the model's function call turn in conversation history.
    const modelCallParts: Part[] = calls.map((c) => ({
      functionCall: {
        name: c.name,
        args: c.args ?? {},
      },
    }));
    contents.push({ role: "model", parts: modelCallParts });

    // Execute every requested tool safely on the server and append structured FunctionResponses.
    const responseParts: Part[] = [];
    for (const call of calls) {
      const toolOutput = await params.onFunctionCall(call);
      responseParts.push({
        functionResponse: {
          name: call.name ?? "unknown_tool",
          response: toolOutput,
        },
      });
    }
    contents.push({ role: "user", parts: responseParts });
  }

  return {
    finalText,
    usage: totalUsage,
  };
}
