"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroShowcaseVisual() {
  return (
    <div className="relative w-full max-w-[580px] mx-auto lg:ml-auto py-2 sm:py-4 group">
      {/* Ambient Emerald & Navy Aura */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#16A34A]/25 via-[#0F2D5C]/25 to-[#22C55E]/20 blur-3xl rounded-full pointer-events-none" />

      {/* Animated Main Visual Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="animate-float-slow relative z-10 rounded-3xl overflow-hidden border border-[#22C55E]/25 bg-[#08130E] shadow-[0_28px_70px_rgba(0,0,0,0.6)]"
      >
        <div className="relative w-full aspect-[693/540] overflow-hidden">
          <Image
            src="/images/hero-hanvrix-laptop.png"
            alt="Hanvrix Smart Solutions & Business Growth Dashboard"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 580px"
            className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
          />
          {/* Soft Edge Blend Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#08130E]/40 via-transparent to-transparent pointer-events-none" />
        </div>
      </motion.div>
    </div>
  );
}
