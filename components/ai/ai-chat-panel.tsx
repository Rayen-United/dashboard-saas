"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

export function AiChatPanel() {
  const formId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text:
        "Hi — I’m your workspace copilot, powered by Groq (Llama 3.1 8B Instant). Ask about your dashboard, metrics, or how to use the product.",
    },
  ]);

  const scrollEnd = useCallback(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    scrollEnd();
  }, [messages, pending, scrollEnd]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || pending) return;

    const userMsg: ChatMessage = {
      id: `u-${crypto.randomUUID()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setPending(true);

    const history = [...messages, userMsg].map((m) => ({
      role: m.role,
      content: m.text,
    }));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      let data: { message?: string; error?: string } = {};
      try {
        data = (await res.json()) as typeof data;
      } catch {
        data = { error: "Could not read response." };
      }

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${crypto.randomUUID()}`,
            role: "assistant",
            text:
              typeof data.error === "string" && data.error
                ? data.error
                : "Something went wrong. Please try again.",
          },
        ]);
        return;
      }

      const reply =
        typeof data.message === "string" && data.message.trim()
          ? data.message.trim()
          : "No reply content returned.";

      setMessages((prev) => [
        ...prev,
        { id: `a-${crypto.randomUUID()}`, role: "assistant", text: reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${crypto.randomUUID()}`,
          role: "assistant",
          text: "Network error — check your connection and try again.",
        },
      ]);
    } finally {
      setPending(false);
      queueMicrotask(() => inputRef.current?.focus());
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl animate-page-in">
      <div
        className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.04] shadow-[0_40px_120px_-50px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/[0.05] backdrop-blur-2xl"
        style={{ minHeight: "min(72vh, 640px)" }}
      >
        <div className="border-b border-white/[0.06] bg-gradient-to-r from-violet-500/10 via-transparent to-cyan-500/10 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.1] bg-black/25 text-violet-200 shadow-[0_0_32px_-8px_rgba(139,92,246,0.55)]">
              <SparklesIcon />
            </span>
            <div>
              <h2 className="text-sm font-semibold tracking-tight text-white">AI Assistant</h2>
              <p className="text-xs text-zinc-500">Groq · llama-3.1-8b-instant</p>
            </div>
          </div>
        </div>

        <div
          ref={listRef}
          className="custom-scrollbar flex max-h-[min(52vh,480px)] flex-col gap-3 overflow-y-auto px-4 py-5 sm:px-6"
          role="log"
          aria-live="polite"
          aria-relevant="additions"
        >
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} motion-safe:animate-page-in`}
            >
              <div
                className={`max-w-[min(92%,420px)] rounded-2xl border px-3.5 py-2.5 text-sm leading-relaxed shadow-lg transition-[transform,box-shadow] duration-200 ${
                  m.role === "user"
                    ? "border-violet-500/25 bg-gradient-to-br from-violet-600/35 to-indigo-600/25 text-white shadow-violet-500/10"
                    : "border-white/[0.08] bg-black/35 text-zinc-100 shadow-black/40 backdrop-blur-md"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {pending ? (
            <div className="flex justify-start motion-safe:animate-page-in">
              <div
                className="flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-black/35 px-4 py-3 text-sm text-zinc-400 backdrop-blur-md"
                role="status"
                aria-label="Assistant is typing"
              >
                <span className="flex gap-1" aria-hidden>
                  <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400 [animation-delay:0ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400 [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400 [animation-delay:300ms]" />
                </span>
                <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Thinking…
                </span>
              </div>
            </div>
          ) : null}
        </div>

        <form
          id={formId}
          onSubmit={handleSend}
          className="border-t border-white/[0.06] bg-black/20 p-4 backdrop-blur-xl sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <label className="sr-only" htmlFor={`${formId}-input`}>
              Message
            </label>
            <input
              ref={inputRef}
              id={`${formId}-input`}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your workspace data…"
              autoComplete="off"
              className="min-h-11 flex-1 rounded-2xl border border-white/[0.1] bg-black/40 px-4 py-2.5 text-sm text-white outline-none ring-violet-500/20 transition-[border-color,box-shadow] duration-200 placeholder:text-zinc-600 focus:border-violet-500/35 focus:ring-2 disabled:pointer-events-none disabled:opacity-50"
              disabled={pending}
            />
            <button
              type="submit"
              disabled={pending || !input.trim()}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_18px_50px_-20px_rgba(139,92,246,0.75)] transition-[transform,box-shadow,opacity,filter] duration-200 ease-out hover:brightness-110 hover:shadow-[0_22px_60px_-18px_rgba(139,92,246,0.85)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none"
            >
              <SendIcon />
              Send
            </button>
          </div>
          <p className="mt-3 text-[11px] text-zinc-600">
            Messages route through /api/chat to Groq. Do not paste secrets.
          </p>
        </form>
      </div>
    </div>
  );
}

function SparklesIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
      />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
    </svg>
  );
}
