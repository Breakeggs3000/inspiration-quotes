import { NextRequest, NextResponse } from "next/server";
import { getRandomQuote } from "@/lib/quotes/curated";

export async function GET(request: NextRequest) {
  const excludeId = request.nextUrl.searchParams.get("exclude");
  const quote = getRandomQuote(excludeId ?? undefined);
  return NextResponse.json(quote);
}
