import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { streamText } from "ai";

export const maxDuration = 30;

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openrouter("meta-llama/llama-3.1-8b-instruct:free"),
    system: "You are a helpful assistant. Reply in one sentence.",
    messages,
  });

  return result.toUIMessageStreamResponse();
}
