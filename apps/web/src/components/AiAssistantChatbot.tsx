"use client";

import { useEffect, useRef, useState } from "react";

export type AssistantOption = {
  label: string;
  value: string;
  entityType?: string;
  kind?: string;
};

export type AssistantStatus = "answer" | "no_data" | "clarification" | "error";

type AssistantTable = {
  columns: string[];
  rows: Array<Array<string | number | null>>;
} | null;

type AssistantMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  status?: AssistantStatus;
  options?: AssistantOption[];
  table?: AssistantTable;
};

export type AssistantResult = {
  status: AssistantStatus;
  answer: string;
  highlightedNodeIds: string[];
  highlightedEdgeIds: string[];
  sources?: unknown[];
  options?: AssistantOption[];
  context?: Record<string, unknown>;
  table?: AssistantTable;
};

type AiAssistantChatbotProps = {
  onAssistantResult?: (result: AssistantResult) => void;
};

const INITIAL_MESSAGES: AssistantMessage[] = [
  {
    id: "assistant-intro",
    role: "assistant",
    content:
      "Привет. Я AI-ассистент исследовательского графа. Задайте вопрос про материалы, режимы, свойства, лаборатории или оборудование.",
  },
];

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function AiAssistantChatbot({
  onAssistantResult,
}: AiAssistantChatbotProps) {
  const [messages, setMessages] =
    useState<AssistantMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = messagesRef.current;

    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, isLoading]);

  async function sendQuestion(text: string) {
    const question = text.trim();

    if (!question || isLoading) {
      return;
    }

    setDraft("");
    setIsLoading(true);

    setMessages((current) => [
      ...current,
      {
        id: createId("user"),
        role: "user",
        content: question,
      },
    ]);

    try {
      const response = await fetch("/api/assistant/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      if (!response.ok) {
        throw new Error("Запрос к AI-ассистенту не удался.");
      }

      const result = (await response.json()) as AssistantResult;

      setMessages((current) => [
        ...current,
        {
          id: createId("assistant"),
          role: "assistant",
          status: result.status,
          content: result.answer || "Не удалось получить ответ от агента.",
          options: result.options,
          table: result.table,
        },
      ]);

      onAssistantResult?.({
        ...result,
        highlightedNodeIds: result.highlightedNodeIds ?? [],
        highlightedEdgeIds: result.highlightedEdgeIds ?? [],
      });
    } catch (error: unknown) {
      onAssistantResult?.({
        status: "error",
        answer:
          error instanceof Error
            ? error.message
            : "РћС€РёР±РєР° РїРѕРґРєР»СЋС‡РµРЅРёСЏ Рє AI-Р°СЃСЃРёСЃС‚РµРЅС‚Сѓ.",
        highlightedNodeIds: [],
        highlightedEdgeIds: [],
        sources: [],
      });

      setMessages((current) => [
        ...current,
        {
          id: createId("assistant-error"),
          role: "assistant",
          status: "error",
          content:
            error instanceof Error
              ? error.message
              : "Ошибка подключения к AI-ассистенту.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await sendQuestion(draft);
  }

  function handleDraftKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey) {
      return;
    }

    event.preventDefault();
    void sendQuestion(draft);
  }

  return (
    <section className="flex h-[calc(100vh-2.5rem)] min-h-[360px] max-h-[760px] flex-col rounded-lg border border-white/10 bg-white/[0.03]">
      <div className="shrink-0 border-b border-white/10 px-4 py-3">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
          AI-ассистент
        </p>
      </div>

      <div
        ref={messagesRef}
        className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={
              message.role === "user"
                ? "ml-6 rounded-md bg-cyan-400 px-3 py-2 text-sm text-slate-950"
                : `mr-6 rounded-md px-3 py-2 text-sm leading-6 ${
                    message.status === "error"
                      ? "bg-red-500/10 text-red-200"
                      : message.status === "clarification"
                        ? "bg-amber-400/10 text-amber-100"
                        : message.status === "no_data"
                          ? "bg-white/[0.04] text-slate-400"
                          : "bg-white/[0.06] text-slate-300"
                  }`
            }
          >
            <p className="whitespace-pre-line">{message.content}</p>

            {message.table ? (
              <div className="mt-3 max-w-full overflow-x-auto rounded-md border border-white/10">
                <table className="w-full min-w-max border-collapse text-left text-xs">
                  <thead className="bg-white/[0.06] text-slate-200">
                    <tr>
                      {message.table.columns.map((column) => (
                        <th
                          key={column}
                          className="border-b border-white/10 px-2 py-1.5 font-medium"
                        >
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {message.table.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="odd:bg-white/[0.03]">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={`${rowIndex}:${cellIndex}`}
                            className="border-b border-white/5 px-2 py-1.5 align-top text-slate-300 last:border-b-0"
                          >
                            {cell ?? ""}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            {message.options && message.options.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {message.options.map((option) => (
                  <button
                    key={`${option.entityType ?? "option"}:${option.value}`}
                    type="button"
                    className="rounded border border-white/10 px-2 py-1 text-xs text-slate-200 transition hover:bg-white/10"
                    onClick={() => sendQuestion(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ))}

        {isLoading ? (
          <div className="mr-6 rounded-md bg-white/[0.06] px-3 py-2 text-sm text-slate-400">
            Думаю...
          </div>
        ) : null}
      </div>

      <form
        className="shrink-0 border-t border-white/10 p-3"
        onSubmit={handleSubmit}
      >
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleDraftKeyDown}
          placeholder="Спросите про материалы, режимы или свойства..."
          rows={3}
          disabled={isLoading}
          className="w-full resize-none rounded-md border border-white/10 bg-[#080b12] px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="mt-2 w-full rounded-md bg-white px-3 py-2 text-sm font-medium text-slate-950 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Думаю..." : "Отправить"}
        </button>
      </form>
    </section>
  );
}
