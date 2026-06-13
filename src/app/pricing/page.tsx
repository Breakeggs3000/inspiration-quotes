"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { GradientBackground } from "@/components/GradientBackground";
import { Header } from "@/components/Header";
import { ParticleBackground } from "@/components/ParticleBackground";

function PricingContent() {
  const searchParams = useSearchParams();
  const isPlaceholder = searchParams.get("status") === "placeholder";
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(
    isPlaceholder ? "Stripe checkout is in placeholder mode — configure STRIPE_SECRET_KEY to enable real payments." : null
  );

  const handleCheckout = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/stripe/checkout", { method: "POST" });
      const data = await res.json();
      if (data.placeholder) {
        setMessage(
          "Checkout placeholder active. Add STRIPE_SECRET_KEY and STRIPE_PRICE_ID to enable real payments."
        );
      } else if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <GradientBackground variant={2} />
      <ParticleBackground />
      <Header />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-16">
        <h1 className="mb-4 text-center text-4xl font-light tracking-wide text-white">
          Spark Premium
        </h1>
        <p className="mb-16 text-center text-white/50">
          Unlock AI-generated quotes, exclusive themes, and more.
        </p>

        <div className="mx-auto max-w-sm rounded-2xl border border-violet-400/20 bg-white/5 p-8 backdrop-blur-xl">
          <div className="mb-6 text-center">
            <p className="text-5xl font-light text-white">
              $4<span className="text-xl text-white/50">/mo</span>
            </p>
            <p className="mt-2 text-sm text-white/40">Cancel anytime</p>
          </div>

          <ul className="mb-8 space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <span className="text-violet-400">✦</span> Unlimited AI quote generation
            </li>
            <li className="flex items-center gap-2">
              <span className="text-violet-400">✦</span> Custom themes & moods
            </li>
            <li className="flex items-center gap-2">
              <span className="text-violet-400">✦</span> Telegram daily delivery
            </li>
            <li className="flex items-center gap-2">
              <span className="text-violet-400">✦</span> Ad-free experience
            </li>
          </ul>

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3 text-sm font-medium text-white transition-all hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50"
          >
            {loading ? "Processing..." : "Subscribe with Stripe"}
          </button>

          {message && (
            <p className="mt-4 text-center text-xs text-amber-300/80">{message}</p>
          )}
        </div>

        <p className="mt-8 text-center">
          <Link href="/" className="text-sm text-white/40 hover:text-white/70">
            ← Back to quotes
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function PricingPage() {
  return (
    <Suspense>
      <PricingContent />
    </Suspense>
  );
}
