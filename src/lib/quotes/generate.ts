import type { GenerateQuoteRequest, Quote } from "@/types/quote";

const MOCK_QUOTES: Record<string, string[]> = {
  default: [
    "Every sunrise is a reminder that you still have time to become who you were meant to be.",
    "The universe bends toward those who dare to dream with open eyes.",
    "Your potential is a flame — protect it, feed it, and let it light the way for others.",
  ],
  courage: [
    "Courage is not the absence of fear, but the decision that something else is more important.",
    "Step into the unknown — that's where every great story begins.",
    "Fear whispers limits; courage writes legends.",
  ],
  hope: [
    "Even the darkest night will end and the sun will rise.",
    "Hope is the anchor that keeps us steady when the seas grow wild.",
    "Tomorrow holds a version of you that today's struggles are building.",
  ],
  growth: [
    "Growth begins at the edge of your comfort zone — stay there often.",
    "Every challenge is a chisel shaping the masterpiece you are becoming.",
    "You are not behind; you are on your own timeline, and it is unfolding perfectly.",
  ],
};

function pickMockQuote(theme?: string, mood?: string): string {
  const key = theme?.toLowerCase() || mood?.toLowerCase() || "default";
  const pool = MOCK_QUOTES[key] ?? MOCK_QUOTES.default;
  return pool[Math.floor(Math.random() * pool.length)];
}

export async function generateQuote(
  request: GenerateQuoteRequest
): Promise<Quote> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    const text = pickMockQuote(request.theme, request.mood);
    return {
      id: `ai-mock-${Date.now()}`,
      text,
      author: "Spark AI",
      category: request.theme || request.mood || "inspiration",
      source: "ai",
    };
  }

  // Real OpenAI integration — ready when OPENAI_API_KEY is set
  const prompt = `Generate a single original inspirational quote${
    request.theme ? ` about ${request.theme}` : ""
  }${request.mood ? ` with a ${request.mood} tone` : ""}. 
Return JSON only: {"text": "...", "author": "Spark AI"}`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.9,
      max_tokens: 150,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate quote from AI provider");
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content ?? "";
  const parsed = JSON.parse(content) as { text: string; author: string };

  return {
    id: `ai-${Date.now()}`,
    text: parsed.text,
    author: parsed.author || "Spark AI",
    category: request.theme || request.mood || "inspiration",
    source: "ai",
  };
}
