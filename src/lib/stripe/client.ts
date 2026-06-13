/**
 * Stripe integration placeholder.
 * Wire up real Checkout Sessions when STRIPE_SECRET_KEY is configured.
 */

export interface CheckoutSessionResult {
  url: string;
  sessionId: string;
  placeholder: boolean;
}

export async function createCheckoutSession(): Promise<CheckoutSessionResult> {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    return {
      url: "/pricing?status=placeholder",
      sessionId: `placeholder_${Date.now()}`,
      placeholder: true,
    };
  }

  // Real Stripe integration — uncomment when keys are configured:
  //
  // const stripe = new Stripe(secretKey, { apiVersion: "2026-05-27.dahlia" });
  // const session = await stripe.checkout.sessions.create({
  //   mode: "subscription",
  //   line_items: [{ price: process.env.STRIPE_PRICE_ID!, quantity: 1 }],
  //   success_url: `${process.env.NEXT_PUBLIC_APP_URL}/?upgraded=true`,
  //   cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
  // });
  // return { url: session.url!, sessionId: session.id, placeholder: false };

  return {
    url: "/pricing?status=placeholder",
    sessionId: `placeholder_${Date.now()}`,
    placeholder: true,
  };
}

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}
