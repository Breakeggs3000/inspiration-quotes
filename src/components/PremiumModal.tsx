"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface PremiumModalProps {
  open: boolean;
  onClose: () => void;
  onGenerate: (theme: string, mood: string) => void;
  isGenerating: boolean;
}

const MOODS = ["hopeful", "bold", "calm", "fierce", "gentle"];
const THEMES = ["courage", "growth", "dreams", "resilience", "love", "purpose"];

export function PremiumModal({
  open,
  onClose,
  onGenerate,
  isGenerating,
}: PremiumModalProps) {
  const [theme, setTheme] = useState("");
  const [mood, setMood] = useState("");

  const handleGenerate = () => {
    onGenerate(theme, mood);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-violet-400/20 bg-[#0d0b1a]/95 p-8 shadow-2xl shadow-violet-900/40 backdrop-blur-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-light tracking-wide text-white">
                AI Quote Generator
              </h2>
              <button
                onClick={onClose}
                className="text-white/40 transition-colors hover:text-white/80"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <p className="mb-6 text-sm leading-relaxed text-white/50">
              Craft a unique quote tailored to your theme and mood. Premium
              feature — currently using mock AI until an API key is configured.
            </p>

            <div className="mb-4">
              <label className="mb-2 block text-xs tracking-widest text-violet-300/60 uppercase">
                Theme
              </label>
              <div className="flex flex-wrap gap-2">
                {THEMES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(theme === t ? "" : t)}
                    className={`rounded-full px-3 py-1 text-xs capitalize transition-all ${
                      theme === t
                        ? "bg-violet-500/30 text-violet-200 ring-1 ring-violet-400/50"
                        : "bg-white/5 text-white/50 hover:bg-white/10"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <label className="mb-2 block text-xs tracking-widest text-violet-300/60 uppercase">
                Mood
              </label>
              <div className="flex flex-wrap gap-2">
                {MOODS.map((m) => (
                  <button
                    key={m}
                    onClick={() => setMood(mood === m ? "" : m)}
                    className={`rounded-full px-3 py-1 text-xs capitalize transition-all ${
                      mood === m
                        ? "bg-fuchsia-500/30 text-fuchsia-200 ring-1 ring-fuchsia-400/50"
                        : "bg-white/5 text-white/50 hover:bg-white/10"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3 text-sm font-medium tracking-wide text-white transition-all hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50"
            >
              {isGenerating ? "Generating..." : "Generate Quote ✨"}
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
