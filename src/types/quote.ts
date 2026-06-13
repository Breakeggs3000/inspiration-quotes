export type QuoteSource = "curated" | "ai";

export interface Quote {
  id: string;
  text: string;
  author: string;
  category?: string;
  source: QuoteSource;
}

export interface GenerateQuoteRequest {
  theme?: string;
  mood?: string;
}
