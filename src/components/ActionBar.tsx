"use client";

import { motion } from "framer-motion";
import type { Quote } from "@/types/quote";

interface ActionBarProps {
  quote: Quote | null;
  isFavorite: boolean;
  onNewQuote: () => void;
  onToggleFavorite: () => void;
  onShareTelegram: () => void;
  onOpenPremium: () => void;
  isLoading: boolean;
  telegramStatus: "idle" | "sending" | "sent" | "error";
}

const btnClass =
  "group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-white/80 backdrop-blur-md transition-all hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed";

export function ActionBar({
  quote,
  isFavorite,
  onNewQuote,
  onToggleFavorite,
  onShareTelegram,
  onOpenPremium,
  isLoading,
  telegramStatus,
}: ActionBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      className="relative z-10 flex flex-wrap items-center justify-center gap-3 px-4"
    >
      <button onClick={onNewQuote} disabled={isLoading} className={btnClass}>
        <SparkIcon />
        New Quote
      </button>

      <button
        onClick={onToggleFavorite}
        disabled={!quote || isLoading}
        className={btnClass}
      >
        <HeartIcon filled={isFavorite} />
        {isFavorite ? "Saved" : "Save"}
      </button>

      <button
        onClick={onShareTelegram}
        disabled={!quote || isLoading || telegramStatus === "sending"}
        className={btnClass}
      >
        <TelegramIcon />
        {telegramStatus === "sent"
          ? "Sent!"
          : telegramStatus === "sending"
            ? "Sending..."
            : "Telegram"}
      </button>

      <button
        onClick={onOpenPremium}
        disabled={isLoading}
        className="group flex items-center gap-2 rounded-full border border-violet-400/30 bg-gradient-to-r from-violet-600/30 to-fuchsia-600/30 px-5 py-2.5 text-sm text-white backdrop-blur-md transition-all hover:border-violet-400/60 hover:from-violet-600/50 hover:to-fuchsia-600/50"
      >
        <StarIcon />
        AI Generate
      </button>
    </motion.div>
  );
}

function SparkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-violet-400">
      <path d="M8 1L9.5 6.5L15 8L9.5 9.5L8 15L6.5 9.5L1 8L6.5 6.5L8 1Z" fill="currentColor" />
    </svg>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill={filled ? "currentColor" : "none"} className={filled ? "text-rose-400" : "text-white/60"}>
      <path d="M8 13.5L1.5 7.5C0.5 6.5 0.5 4.8 1.5 3.8C2.5 2.8 4.2 2.8 5.2 3.8L8 6.5L10.8 3.8C11.8 2.8 13.5 2.8 14.5 3.8C15.5 4.8 15.5 6.5 14.5 7.5L8 13.5Z" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-sky-400">
      <path d="M1.5 7.5L14 2L11.5 14L7.5 10L5 12.5L5.5 9.5L1.5 7.5Z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="text-amber-300">
      <path d="M8 1.5L9.8 5.8L14.5 6.3L11 9.5L12 14L8 11.8L4 14L5 9.5L1.5 6.3L6.2 5.8L8 1.5Z" />
    </svg>
  );
}
