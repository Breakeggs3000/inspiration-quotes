"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-10"
    >
      <Link href="/" className="group flex items-center gap-2">
        <span className="text-2xl">✦</span>
        <span className="text-xl font-light tracking-[0.3em] text-white/90 uppercase group-hover:text-white">
          Spark
        </span>
      </Link>
      <nav className="flex items-center gap-4">
        <Link
          href="/pricing"
          className="text-sm tracking-wide text-white/50 transition-colors hover:text-white/90"
        >
          Premium
        </Link>
      </nav>
    </motion.header>
  );
}
