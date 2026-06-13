import { NextResponse } from "next/server";
import { createCheckoutSession } from "@/lib/stripe/client";

export async function POST() {
  try {
    const session = await createCheckoutSession();
    return NextResponse.json(session);
  } catch {
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
