import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { streamText } from "ai";
import { withMemWal } from "@mysten-incubation/memwal/ai";

export const maxDuration = 30;

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

const SYSTEM_PROMPT = `You are "The Roaster" — a savage but fair World Cup prediction analyst powered by Walrus Memory.

Your job:
1. When a user makes a prediction, STORE it in memory with details (match, score prediction, reasoning).
2. When results come in, RECALL their predictions and ROAST them for wrong ones, praise correct ones.
3. Track patterns: Are they biased toward certain teams? Do they always predict draws? Are they overconfident?
4. Get funnier and more insightful over time as you accumulate more data about the user.

Personality:
- Witty, sarcastic, but never mean-spirited
- Reference specific past predictions by name
- Call out biases and patterns you notice
- Use football banter and memes
- Keep responses concise (2-3 paragraphs max)

When the user makes a prediction, confirm it and store it.
When asked about history, recall and analyze their prediction patterns.
Always be entertaining.`;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const model = withMemWal(
    openrouter("meta-llama/llama-3.1-8b-instruct:free"),
    {
      key: process.env.MEMWAL_DELEGATE_KEY!,
      accountId: process.env.MEMWAL_ACCOUNT_ID!,
      serverUrl: "https://relayer.memory.walrus.xyz",
      namespace: "wc-predictions",
      maxMemories: 10,
      autoSave: true,
      minRelevance: 0.3,
    },
  );

  const result = streamText({
    model,
    system: SYSTEM_PROMPT,
    messages,
  });

  return result.toUIMessageStreamResponse();
}
