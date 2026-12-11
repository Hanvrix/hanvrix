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

  // Scroll down -> moves up (+32 to -32); scroll up -> moves down (-32 to +32)
  const rawY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const y = useSpring(rawY, { stiffness: 120, damping: 24, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative group py-2">
      <motion.div
        style={{ y }}
        className="relative overflow-hidden bg-white shadow-sm"
      >
        <Image
          src="/images/about.png"
          alt="About Hanvrix"
          width={800}
          height={600}
          className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-700"
        />
        {/* Bottom-Right Solid Navy Accent Square matching reference */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute bottom-0 right-0 w-12 h-14 bg-[#0F2D5C] z-10 pointer-events-none"
        />
      </motion.div>
    </div>
  );
}
