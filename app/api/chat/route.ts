import { NextResponse } from "next/server";

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.1-8b-instant";

type GroqChatMessage = { role: "user" | "assistant" | "system"; content: string };

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Server missing GROQ_API_KEY. Add it to .env.local." },
        { status: 500 },
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const raw =
      typeof body === "object" &&
      body !== null &&
      "messages" in body &&
      Array.isArray((body as { messages: unknown }).messages)
        ? (body as { messages: unknown[] }).messages
        : [];

    const sanitized: GroqChatMessage[] = [];
    for (const m of raw) {
      if (
        typeof m === "object" &&
        m !== null &&
        "role" in m &&
        "content" in m &&
        typeof (m as { content: unknown }).content === "string" &&
        ((m as { role: string }).role === "user" ||
          (m as { role: string }).role === "assistant")
      ) {
        const content = ((m as { content: string }).content || "").trim();
        if (!content || content.length > 12000) continue;
        sanitized.push({
          role: (m as { role: string }).role as "user" | "assistant",
          content,
        });
      }
    }

    if (sanitized.length === 0) {
      return NextResponse.json(
        { error: "At least one user message is required." },
        { status: 400 },
      );
    }

    const maxTurns = 30;
    const turns = sanitized.length > maxTurns ? sanitized.slice(-maxTurns) : sanitized;

    const groqPayload: GroqChatMessage[] = [
      {
        role: "system",
        content:
          "You are a helpful assistant embedded in DataSuite, a dark-themed SaaS admin dashboard. Reply concisely by default. You can discuss metrics, users, orders, and settings in general product terms; you do not have live access to private tenant data unless the user pastes it.",
      },
      ...turns,
    ];

    const res = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: groqPayload,
        temperature: 0.65,
      }),
    });

    const rawText = await res.text();
    let data: {
      choices?: Array<{ message?: { content?: string } }>;
      error?: { message?: string };
    };
    try {
      data = JSON.parse(rawText) as typeof data;
    } catch {
      return NextResponse.json(
        { error: "Unexpected response from AI provider." },
        { status: 502 },
      );
    }

    if (!res.ok) {
      const msg =
        data.error?.message ||
        (rawText.slice(0, 200) || "Upstream request failed.");
      return NextResponse.json(
        { error: msg },
        { status: res.status >= 400 && res.status < 600 ? res.status : 502 },
      );
    }

    const text = data.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) {
      return NextResponse.json(
        { error: "Empty response from the model." },
        { status: 502 },
      );
    }

    return NextResponse.json({ message: text });
  } catch (e) {
    console.error("[api/chat]", e);
    return NextResponse.json(
      { error: "Failed to process chat request." },
      { status: 500 },
    );
  }
}
