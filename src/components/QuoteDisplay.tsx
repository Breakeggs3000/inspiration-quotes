"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Quote } from "@/types/quote";

interface QuoteDisplayProps {
  quote: Quote | null;
  isLoading: boolean;
}

export function QuoteDisplay({ quote, isLoading }: QuoteDisplayProps) {
  return (
    <div className="relative z-10 flex min-h-[280px] flex-col items-center justify-center px-6 text-center">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-400/30 border-t-violet-400" />
            <p className="text-sm tracking-widest text-violet-300/60 uppercase">
              Igniting spark...
            </p>
          </motion.div>
        ) : quote ? (
          <motion.div
            key={quote.id}
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            {quote.source === "ai" && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="mb-6 inline-block rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs tracking-wider text-violet-300 uppercase backdrop-blur-sm"
              >
                AI Generated
              </motion.span>
            )}
            <blockquote className="font-[family-name:var(--font-playfair)] text-3xl leading-relaxed font-light tracking-wide text-white/95 sm:text-4xl md:text-5xl">
              &ldquo;{quote.text}&rdquo;
            </blockquote>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-8 text-lg tracking-widest text-violet-300/80 uppercase"
            >
              — {quote.author}
            </motion.p>
            {quote.category && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="mt-3 text-xs tracking-widest text-white/30 uppercase"
              >
                {quote.category}
              </motion.p>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
