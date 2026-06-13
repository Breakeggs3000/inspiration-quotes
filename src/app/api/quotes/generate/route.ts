import { NextRequest, NextResponse } from "next/server";
import { generateQuote } from "@/lib/quotes/generate";
import type { GenerateQuoteRequest } from "@/types/quote";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as GenerateQuoteRequest;
    const quote = await generateQuote(body);
    return NextResponse.json(quote);
  } catch {
    return NextResponse.json(
      { error: "Failed to generate quote" },
      { status: 500 }
    );
  }
}
