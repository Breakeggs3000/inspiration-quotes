"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ActionBar } from "@/components/ActionBar";
import { GradientBackground } from "@/components/GradientBackground";
import { Header } from "@/components/Header";
import { ParticleBackground } from "@/components/ParticleBackground";
import { PremiumModal } from "@/components/PremiumModal";
import { QuoteDisplay } from "@/components/QuoteDisplay";
import { useFavorites } from "@/hooks/useFavorites";
import type { Quote } from "@/types/quote";

export function SparkApp() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [bgVariant, setBgVariant] = useState(0);
  const [premiumOpen, setPremiumOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [telegramStatus, setTelegramStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  const { isFavorite, toggleFavorite } = useFavorites();

  const fetchRandomQuote = useCallback(async (excludeId?: string) => {
    setIsLoading(true);
    try {
      const params = excludeId ? `?exclude=${excludeId}` : "";
      const res = await fetch(`/api/quotes/random${params}`);
      const data = (await res.json()) as Quote;
      setQuote(data);
      setBgVariant((v) => v + 1);
    } catch {
      // keep current quote on error
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRandomQuote();
  }, [fetchRandomQuote]);

  const handleNewQuote = () => {
    setTelegramStatus("idle");
    fetchRandomQuote(quote?.id);
  };

  const handleGenerate = async (theme: string, mood: string) => {
    setIsGenerating(true);
    setPremiumOpen(false);
    setIsLoading(true);
    setTelegramStatus("idle");
    try {
      const res = await fetch("/api/quotes/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: theme || undefined, mood: mood || undefined }),
      });
      const data = (await res.json()) as Quote;
      setQuote(data);
      setBgVariant((v) => v + 1);
    } catch {
      // ignore
    } finally {
      setIsGenerating(false);
      setIsLoading(false);
    }
  };

  const handleShareTelegram = async () => {
    if (!quote) return;
    setTelegramStatus("sending");
    try {
      const res = await fetch("/api/telegram/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: quote.text, author: quote.author }),
      });
      const data = await res.json();
      setTelegramStatus(data.placeholder ? "sent" : data.ok ? "sent" : "error");
      setTimeout(() => setTelegramStatus("idle"), 3000);
    } catch {
      setTelegramStatus("error");
      setTimeout(() => setTelegramStatus("idle"), 3000);
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <AnimatePresence mode="wait">
        <GradientBackground key={bgVariant} variant={bgVariant} />
      </AnimatePresence>
      <ParticleBackground />
      <Header />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-12 pb-16">
        <QuoteDisplay quote={quote} isLoading={isLoading} />
        <ActionBar
          quote={quote}
          isFavorite={quote ? isFavorite(quote.id) : false}
          onNewQuote={handleNewQuote}
          onToggleFavorite={() => quote && toggleFavorite(quote)}
          onShareTelegram={handleShareTelegram}
          onOpenPremium={() => setPremiumOpen(true)}
          isLoading={isLoading}
          telegramStatus={telegramStatus}
        />
      </div>

      <footer className="relative z-10 pb-6 text-center text-xs tracking-widest text-white/20 uppercase">
        Spark — ignite your day
      </footer>

      <PremiumModal
        open={premiumOpen}
        onClose={() => setPremiumOpen(false)}
        onGenerate={handleGenerate}
        isGenerating={isGenerating}
      />
    </main>
  );
}
