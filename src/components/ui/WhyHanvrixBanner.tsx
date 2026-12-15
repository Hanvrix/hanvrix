"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const highlights = [
  "Business-Focused Solutions",
  "Scalable & Secure Technology",
  "On-Time Delivery & Dedicated Support",
];

export default function WhyHanvrixBanner() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useSpring(useTransform(scrollYProgress, [0, 1], [28, -28]), {
    stiffness: 110,
    damping: 24,
  });

  return (
    <section
      ref={sectionRef}
      className="relative py-8 lg:py-12 bg-[#060807] text-white overflow-hidden"
    >
      {/* Subtle Architectural Grid Lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 text-left space-y-6"
          >
            <div>
              <span className="inline-block text-xs sm:text-[13px] font-semibold text-primary-green tracking-wide">
                Why Hanvrix
              </span>
              <div
                aria-hidden="true"
                className="h-[2.5px] w-24 rounded-full mt-1.5"
                style={{
                  background:
                    "linear-gradient(90deg, #15803D 0%, #16A34A 45%, transparent 100%)",
                  boxShadow: "0 0 8px rgba(22, 163, 74, 0.35)",
                }}
              />
            </div>

            <h2 className="text-[clamp(2rem,1.4rem+2vw,2.875rem)] text-white leading-[1.08] tracking-[-0.02em]">
              <span className="font-light">A Technology Partner</span>{" "}
              <span className="font-bold text-primary-green block sm:inline">
                for Your Growth
              </span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-[15px] font-normal leading-relaxed max-w-lg">
              We don&apos;t just build software — we understand your business,
              solve real operational challenges, and deliver solutions built to
              last.
            </p>

            {/* Hairline-Divided Highlights */}
            <ul className="divide-y divide-white/10 border-y border-white/10 max-w-lg">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3.5 py-3.5 text-sm sm:text-[15px] font-medium text-white/95"
                >
                  <Check className="w-4 h-4 stroke-[2] text-primary-green shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-primary-green hover:bg-primary-green-dark text-white font-semibold text-sm transition-all duration-300"
              >
                <span>Let&apos;s Grow Together</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </motion.div>

          {/* Right Sharp Editorial Photo with Scroll Parallax */}
          <div className="lg:col-span-6">
            <motion.div
              style={{ y: imageY }}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="/images/why-hanvrix-hero.png"
                  alt="Hanvrix Technology Partner"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                {/* Bottom-Right Solid Green Architectural Accent Square */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute bottom-0 right-0 w-10 h-12 bg-primary-green z-10 pointer-events-none"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
