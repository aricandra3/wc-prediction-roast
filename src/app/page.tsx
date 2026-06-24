"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState, useRef } from "react";
import { getUpcoming, type Match } from "@/lib/wc-data";

export default function Home() {
  const { messages, sendMessage, status, stop } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const [tab, setTab] = useState<"chat" | "predict" | "memory">("chat");
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage({ text: input });
    setInput("");
  };

  const isLoading = status === "submitted" || status === "streaming";
  const upcoming = getUpcoming();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">⚽ The Prediction Roast</h1>
            <p className="text-sm text-white/50">
              World Cup 2026 • Powered by Walrus Memory
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-white/40">Memory Active</span>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="border-b border-white/10 px-6">
        <div className="max-w-4xl mx-auto flex gap-6">
          {(["chat", "predict", "memory"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`py-3 text-sm font-medium capitalize border-b-2 transition-colors ${
                tab === t
                  ? "border-blue-400 text-blue-400"
                  : "border-transparent text-white/40 hover:text-white/60"
              }`}
            >
              {t === "chat" ? "💬 Chat" : t === "predict" ? "📝 Predict" : "🧠 Memory"}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {tab === "chat" && (
          <ChatTab
            messages={messages}
            input={input}
            setInput={setInput}
            handleSubmit={handleSubmit}
            isLoading={isLoading}
            stop={stop}
            inputRef={inputRef}
          />
        )}
        {tab === "predict" && <PredictTab upcoming={upcoming} />}
        {tab === "memory" && <MemoryTab />}
      </main>
    </div>
  );
}

function ChatTab({
  messages,
  input,
  setInput,
  handleSubmit,
  isLoading,
  stop,
  inputRef,
}: {
  messages: ReturnType<typeof useChat>["messages"];
  input: string;
  setInput: (v: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  stop: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}) {
  return (
    <div className="flex flex-col h-[calc(100vh-200px)]">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.length === 0 && (
          <div className="text-center text-white/30 py-20">
            <p className="text-4xl mb-4">{"⚽🔥"}</p>
            <p className="text-lg">Make a prediction to get roasted!</p>
            <p className="text-sm mt-2">
              Try: &quot;I think Brazil will beat Serbia 3-0&quot;
            </p>
          </div>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                m.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white/10 text-white/90"
              }`}
            >
              {m.parts.map((part, i) => {
                if (part.type === "text") {
                  return <span key={i}>{part.text}</span>;
                }
                return null;
              })}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/10 rounded-2xl px-4 py-3 text-sm text-white/50 flex items-center gap-2">
              Thinking...
              <button
                onClick={stop}
                className="text-xs text-red-400 hover:text-red-300"
              >
                Stop
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Make a prediction or ask about your history..."
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-blue-400"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-xl px-6 py-3 text-sm font-medium transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  );
}

function PredictTab({ upcoming }: { upcoming: Match[] }) {
  const [predictions, setPredictions] = useState<
    Record<string, { home: string; away: string }>
  >({});

  const handlePredict = (matchId: string, field: "home" | "away", value: string) => {
    setPredictions((prev) => ({
      ...prev,
      [matchId]: { ...prev[matchId], [field]: value },
    }));
  };

  const submitPrediction = async (match: Match) => {
    const pred = predictions[match.id];
    if (!pred?.home || !pred?.away) return;
    const msg = `My prediction: ${match.home} ${pred.home}-${pred.away} ${match.away} (Matchday ${match.matchday}, Group ${match.group})`;
    await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [{ role: "user", content: msg }],
      }),
    });
    alert("Prediction stored in Walrus Memory! 🧠");
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold mb-4">📝 Upcoming Matches</h2>
      {upcoming.length === 0 ? (
        <p className="text-white/40">No upcoming matches</p>
      ) : (
        upcoming.map((m) => (
          <div
            key={m.id}
            className="bg-white/5 border border-white/10 rounded-xl p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-white/40">
                Group {m.group} • Matchday {m.matchday}
              </span>
              <span className="text-xs text-white/40">{m.date}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex-1 text-right font-medium">{m.home}</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="0"
                  max="20"
                  placeholder="0"
                  className="w-12 bg-white/10 border border-white/20 rounded-lg text-center py-1 text-sm"
                  onChange={(e) => handlePredict(m.id, "home", e.target.value)}
                />
                <span className="text-white/40">-</span>
                <input
                  type="number"
                  min="0"
                  max="20"
                  placeholder="0"
                  className="w-12 bg-white/10 border border-white/20 rounded-lg text-center py-1 text-sm"
                  onChange={(e) => handlePredict(m.id, "away", e.target.value)}
                />
              </div>
              <span className="flex-1 font-medium">{m.away}</span>
            </div>
            <button
              onClick={() => submitPrediction(m)}
              className="mt-3 w-full bg-green-600/20 hover:bg-green-600/30 border border-green-600/30 text-green-400 rounded-lg py-2 text-sm transition-colors"
            >
              🧠 Store Prediction
            </button>
          </div>
        ))
      )}
    </div>
  );
}

function MemoryTab() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const searchMemory = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/memory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      setResults(JSON.stringify(data, null, 2));
    } catch {
      setResults("Error searching memory");
    }
    setLoading(false);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold mb-4">🧠 Walrus Memory Explorer</h2>
      <p className="text-sm text-white/50 mb-4">
        Search your prediction history stored in Walrus Memory.
      </p>
      <div className="flex gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search: 'my Brazil predictions' or 'who will win Group A'"
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-blue-400"
        />
        <button
          onClick={searchMemory}
          disabled={loading}
          className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 rounded-xl px-6 py-3 text-sm font-medium transition-colors"
        >
          {loading ? "..." : "Search"}
        </button>
      </div>
      {results && (
        <pre className="bg-white/5 border border-white/10 rounded-xl p-4 text-xs text-white/70 overflow-auto max-h-96">
          {results}
        </pre>
      )}
    </div>
  );
}
