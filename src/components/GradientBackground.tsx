"use client";

import { motion } from "framer-motion";

interface GradientBackgroundProps {
  variant?: number;
}

const GRADIENTS = [
  "from-[#0a0015] via-[#1a0a3e] to-[#0d0520]",
  "from-[#050a1a] via-[#0f2040] to-[#1a0a30]",
  "from-[#100820] via-[#201040] to-[#0a1530]",
  "from-[#0a1020] via-[#1a1040] to-[#200830]",
  "from-[#080818] via-[#180830] to-[#102040]",
];

export function GradientBackground({ variant = 0 }: GradientBackgroundProps) {
  const gradient = GRADIENTS[variant % GRADIENTS.length];

  return (
    <motion.div
      key={variant}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
      className={`fixed inset-0 z-0 bg-gradient-to-br ${gradient}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(139,92,246,0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,rgba(236,72,153,0.1),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(59,130,246,0.05),transparent_70%)]" />
    </motion.div>
  );
}
