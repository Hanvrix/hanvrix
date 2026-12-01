"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function GetQuoteBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="fixed right-0 top-1/2 z-[999] -translate-y-1/2"
    >
      <Link
        href="/contact"
        className="bg-brand-primary text-white font-bold tracking-widest py-2.5 px-2.5 sm:py-3 sm:px-3.5 rounded-r-xl shadow-2xl transition-all duration-300 hover:translate-x-1 flex items-center justify-center text-[11px] sm:text-xs md:text-sm select-none cursor-pointer border-l border-white/10"
        style={{
          writingMode: "vertical-rl",
          transform: "rotate(180deg)",
        }}
      >
        Get Quote
      </Link>
    </motion.div>
  );
}
