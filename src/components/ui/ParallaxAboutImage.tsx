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

  // Image scroll parallax & subtle zoom
  const rawImageY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const imageY = useSpring(rawImageY, { stiffness: 110, damping: 22, restDelta: 0.001 });

  const rawImageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.04, 1]);
  const imageScale = useSpring(rawImageScale, { stiffness: 110, damping: 24, restDelta: 0.001 });

  // Quote card independent scroll parallax (faster depth + subtle horizontal drift)
  const rawQuoteY = useTransform(scrollYProgress, [0, 1], [56, -56]);
  const quoteY = useSpring(rawQuoteY, { stiffness: 120, damping: 20, restDelta: 0.001 });

  const rawQuoteX = useTransform(scrollYProgress, [0, 1], [-10, 14]);
  const quoteX = useSpring(rawQuoteX, { stiffness: 120, damping: 22, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative group py-4 max-w-[440px] mx-auto lg:mx-0">
      <motion.div
        style={{ y: imageY }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-visible bg-white shadow-sm"
      >
        <div className="relative overflow-hidden">
          <motion.div style={{ scale: imageScale }}>
            <Image
              src="/images/about.png"
              alt="About Hanvrix"
              width={800}
              height={600}
              className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-700"
            />
          </motion.div>
          {/* Bottom-Right Solid Navy Accent Square matching reference */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute bottom-0 right-0 w-10 h-12 bg-[#0F2D5C] z-10 pointer-events-none"
          />
        </div>

        {/* Floating Quote Card with Scroll Parallax + Ambient Float */}
        <motion.div
          style={{ y: quoteY, x: quoteX }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -bottom-4 left-4 sm:-left-4 z-20"
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="bg-[#0F2D5C] text-white px-4 py-2.5 rounded-xl shadow-lg border border-white/15 flex items-center gap-2.5"
          >
            <span className="w-2 h-2 rounded-full bg-primary-green shrink-0" />
            <p className="text-xs sm:text-sm font-semibold tracking-wide italic">
              &ldquo;Everyday is yours&rdquo;
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
