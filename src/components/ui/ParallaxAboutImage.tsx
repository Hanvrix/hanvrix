"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";

export default function ParallaxAboutImage() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useSpring(useTransform(scrollYProgress, [0, 1], [24, -24]), {
    stiffness: 110,
    damping: 22,
    restDelta: 0.001,
  });

  const secondaryY = useSpring(useTransform(scrollYProgress, [0, 1], [36, -36]), {
    stiffness: 120,
    damping: 22,
    restDelta: 0.001,
  });

  const cardY = useSpring(useTransform(scrollYProgress, [0, 1], [18, -18]), {
    stiffness: 120,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} className="relative py-2 w-full max-w-[540px] mx-auto lg:mx-0">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative pr-[clamp(2.5rem,7vw,5.5rem)] pb-[clamp(3rem,6vw,4.5rem)] max-sm:pr-0 max-sm:pb-12"
      >
        {/* Main Primary Image (aspect 5:4) */}
        <motion.div
          style={{ y: imageY }}
          className="relative w-full aspect-[5/4] rounded-xl overflow-hidden shadow-md bg-slate-100"
        >
          <Image
            src="/images/about.png"
            alt="Hanvrix modern office and workspace"
            fill
            sizes="(max-width: 1024px) 100vw, 480px"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Secondary Overlapping Portrait Image (bottom-right) */}
        <motion.div
          style={{ y: secondaryY }}
          className="absolute right-0 bottom-0 w-[46%] aspect-[4/5] rounded-xl overflow-hidden ring-8 ring-white shadow-xl bg-slate-100 max-sm:hidden z-10"
        >
          <Image
            src="/images/why-hanvrix-hero.png"
            alt="Hanvrix engineering and client collaboration"
            fill
            sizes="(max-width: 1024px) 0px, 240px"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Floating Circular Ring Counter Card (bottom-left) */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 sm:-left-3 bottom-3 sm:bottom-6 z-20 flex items-center gap-3.5 py-3.5 pl-4 pr-5 rounded-xl bg-white shadow-[0_14px_35px_rgba(15,45,92,0.14)] border border-slate-200/80"
        >
          {/* SVG Circular Progress Ring */}
          <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="#DCFCE7"
                strokeWidth="10"
              />
              <motion.circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="#16A34A"
                strokeWidth="10"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 0.96 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.25, ease: "easeOut" }}
              />
            </svg>
            <span className="absolute text-xs font-extrabold text-[#0F2D5C] tabular-nums">
              96%
            </span>
          </div>

          <p className="m-0 grid gap-0.5 leading-snug text-left">
            <strong className="text-[15px] font-bold text-[#0F2D5C]">
              Client Retention
            </strong>
            <span className="text-xs text-slate-500 font-normal">
              Clients who stay, year after year
            </span>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
