import { NextRequest, NextResponse } from "next/server";
import { buildTopicSystemPrompt } from "@/lib/ai-context";
import { labTopicsLocalized } from "@/lib/lab-data-localized";
import type { Locale } from "@/lib/translations";

// gemini-2.0-flash often has limit:0 on free tier; try others in order
const GEMINI_MODELS = [
  process.env.GEMINI_MODEL,
  "gemini-2.5-flash",
  "gemini-2.0-flash-lite",
  "gemini-1.5-flash",
].filter((m): m is string => Boolean(m));

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function isLocale(value: unknown): value is Locale {
  return value === "kz" || value === "ru" || value === "en";
}

function parseGeminiError(body: string): { code?: number; message?: string } {
  try {
    const parsed = JSON.parse(body);
    return {
      code: parsed.error?.code,
      message: parsed.error?.message,
    };
  } catch {
    return {};
  }
}

function userFacingError(code?: number, geminiMessage?: string): string {
  if (code === 429) {
    return "API quota exceeded. Wait a minute and try again, or enable billing in Google AI Studio.";
  }
  if (code === 403) {
    return "API key invalid or lacks permission. Check GEMINI_API_KEY in .env.local.";
  }
  if (code === 400 && geminiMessage?.includes("API key")) {
    return "Invalid API key. Update GEMINI_API_KEY in .env.local.";
  }
  return "AI request failed. Please try again.";
}

async function callGemini(
  apiKey: string,
  model: string,
  systemPrompt: string,
  contents: { role: "user" | "model"; parts: { text: string }[] }[]
) {
  return fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
        },
      }),
    }
  );
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const { topicId, locale, currentStep, message, history } = body;

    if (!topicId || typeof topicId !== "string") {
      return NextResponse.json({ error: "Invalid topic" }, { status: 400 });
    }

    if (!isLocale(locale)) {
      return NextResponse.json({ error: "Invalid locale" }, { status: 400 });
    }

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const topic =
      labTopicsLocalized[topicId]?.[locale] ??
      labTopicsLocalized[topicId]?.kz;

    if (!topic) {
      return NextResponse.json({ error: "Topic not found" }, { status: 404 });
    }

    const stepIndex =
      typeof currentStep === "number" && currentStep >= 0
        ? Math.min(currentStep, topic.steps.length - 1)
        : 0;

    const systemPrompt = buildTopicSystemPrompt(topic, locale, stepIndex);

    const priorMessages: ChatMessage[] = Array.isArray(history)
      ? history.filter(
          (m): m is ChatMessage =>
            m &&
            typeof m === "object" &&
            (m.role === "user" || m.role === "assistant") &&
            typeof m.content === "string"
        )
      : [];

    const contents = [
      ...priorMessages.map((m) => ({
        role: m.role === "user" ? ("user" as const) : ("model" as const),
        parts: [{ text: m.content }],
      })),
      {
        role: "user" as const,
        parts: [{ text: message.trim() }],
      },
    ];

    let lastError: { code?: number; message?: string; model?: string } = {};

    for (const model of GEMINI_MODELS) {
      const geminiRes = await callGemini(apiKey, model, systemPrompt, contents);

      if (geminiRes.ok) {
        const data = await geminiRes.json();
        const reply =
          data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
          "Sorry, I could not generate a response.";
        return NextResponse.json({ reply });
      }

      const errText = await geminiRes.text();
      const parsed = parseGeminiError(errText);
      lastError = { ...parsed, model };
      console.error(`Gemini API error (${model}):`, errText);

      // Only try next model on quota / model-unavailable errors
      if (geminiRes.status !== 429 && geminiRes.status !== 404) {
        break;
      }
    }

    return NextResponse.json(
      {
        error: userFacingError(lastError.code, lastError.message),
      },
      { status: lastError.code === 429 ? 429 : 502 }
    );
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
