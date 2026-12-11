"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Target, Eye, Shield } from "lucide-react";

const PRINCIPLES = [
  {
    tag: "01 — Mission",
    title: "Engineering with Precision",
    icon: Target,
    description:
      "To provide businesses with reliable, maintainable systems and clear digital execution required to lead in a digital-first economy.",
  },
  {
    tag: "02 — Vision",
    title: "Built to Scale Globally",
    icon: Eye,
    description:
      "To set the standard for practical software architecture—where thoughtful automation and human craft converge for sustainable growth.",
  },
  {
    tag: "03 — Core Values",
    title: "Long-Term Business Value",
    icon: Shield,
    description:
      "We bridge the gap between technical capability and real-world outcomes. Every system we build is engineered to last and deliver measurable ROI.",
  },
];

export default function AboutValuesCards() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "center 55%"],
  });

  const lineScaleX = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={sectionRef} className="relative">
      {/* Scroll-Driven Architectural Top Rule */}
      <div className="relative h-px w-full bg-slate-200 overflow-hidden">
        <motion.div
          style={{ scaleX: lineScaleX, transformOrigin: "left" }}
          className="h-full w-full bg-[#0F2D5C]"
        />
      </div>

      {/* 3-Column Structural Grid with Crisp Vertical Dividers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 border-b border-slate-200">
        {PRINCIPLES.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.tag}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="py-8 lg:py-10 lg:px-10 first:lg:pl-0 last:lg:pr-0 text-left"
            >
              <div className="flex items-center gap-2 mb-3">
                <Icon className="w-4 h-4 stroke-[1.7] text-primary-green shrink-0" />
                <span className="text-xs font-semibold tracking-wider uppercase text-primary-green">
                  {item.tag}
                </span>
              </div>

              <h3 className="text-2xl sm:text-[26px] font-semibold text-[#0F2D5C] tracking-tight leading-snug mb-3">
                {item.title}
              </h3>

              <p className="text-[14.5px] text-slate-600 leading-[1.7] font-normal">
                {item.description}
              </p>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
