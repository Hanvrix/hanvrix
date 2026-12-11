"use client";

import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
  icon: ReactNode;
}

export default function OurProcessSection({ steps }: { steps: ProcessStep[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex] ?? steps[0];

  return (
    <section className="py-12 lg:py-16 bg-white relative overflow-hidden border-t border-slate-100">
      {/* Blurred Hanvrix Logo Watermark in Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
        <div className="relative w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] lg:w-[480px] lg:h-[480px] opacity-[0.05] blur-[3px]">
          <Image
            src="/logo.png"
            alt=""
            fill
            sizes="480px"
            className="object-contain"
          />
        </div>
      </div>

      <div className="max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clean Editorial Header */}
        {/* <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-8 lg:mb-10 space-y-1.5"
        >
          <span className="inline-block text-primary-green font-bold text-xs uppercase tracking-[0.2em]">
            OUR PROCESS
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F2D5C] tracking-tight">
            Seamless 5-Step Development Flow
          </h2>
        </motion.div> */}

        {/* Minimal Outlined Steps Band (Top & Bottom Hairlines) */}
        <div className="border-y border-slate-200/90 py-8 sm:py-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between gap-6 lg:gap-2">
            {steps.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div key={item.num} className="contents lg:flex lg:items-center lg:flex-1">
                  <motion.button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    initial={{ opacity: 0, x: 48 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex-1 flex flex-col items-center text-center cursor-pointer focus:outline-none py-1"
                  >
                    {/* Large Outlined Number */}
                    <span
                      className="text-5xl sm:text-[56px] font-black leading-none tracking-tight select-none transition-all duration-300 group-hover:-translate-y-1"
                      style={{
                        color: "transparent",
                        WebkitTextStroke: isActive
                          ? "1.5px #16A34A"
                          : "1.5px rgba(15, 45, 92, 0.25)",
                      }}
                    >
                      {item.num}
                    </span>

                    {/* Step Title */}
                    <span
                      className={`mt-2.5 text-sm sm:text-[15px] font-extrabold tracking-tight transition-colors duration-300 ${
                        isActive
                          ? "text-[#16A34A]"
                          : "text-[#0F2D5C] group-hover:text-[#16A34A]"
                      }`}
                    >
                      {item.title}
                    </span>
                  </motion.button>

                  {idx < steps.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.4, delay: idx * 0.12 + 0.1 }}
                      className="hidden lg:flex items-center justify-center shrink-0 px-1"
                    >
                      <ArrowRight className="w-5 h-5 text-[#16A34A]/65" />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Centered Description Below Bottom Hairline */}
        <div className="mt-7 sm:mt-8 max-w-5xl mx-auto text-center min-h-[56px] flex items-center justify-center px-2">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeStep.num}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="text-slate-600 text-sm sm:text-[20px] leading-relaxed font-bold"
            >
              {activeStep.desc}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
