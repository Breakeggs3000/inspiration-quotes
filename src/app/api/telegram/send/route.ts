import { NextRequest, NextResponse } from "next/server";
import { sendQuoteToTelegram } from "@/lib/telegram/client";

export async function POST(request: NextRequest) {
  try {
    const { text, author } = (await request.json()) as {
      text: string;
      author: string;
    };

    if (!text || !author) {
      return NextResponse.json(
        { error: "text and author are required" },
        { status: 400 }
      );
    }

    const result = await sendQuoteToTelegram(text, author);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Failed to send to Telegram" },
      { status: 500 }
    );
  }
}
