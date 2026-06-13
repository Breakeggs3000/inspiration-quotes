import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    return NextResponse.json(
      {
        received: true,
        placeholder: true,
        message: "Webhook placeholder — configure STRIPE_WEBHOOK_SECRET to enable",
      },
      { status: 200 }
    );
  }

  // Real webhook handling — wire up when Stripe is configured:
  //
  // const body = await request.text();
  // const sig = request.headers.get("stripe-signature")!;
  // const event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  // switch (event.type) {
  //   case "checkout.session.completed":
  //     // Grant premium access
  //     break;
  // }

  await request.text();
  return NextResponse.json({ received: true });
}
