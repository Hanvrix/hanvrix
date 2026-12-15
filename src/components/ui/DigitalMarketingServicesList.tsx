"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/ui/FadeIn";

export interface DarkGridServiceItem {
  num: string;
  title: string;
  desc: string;
}

export function ServiceCapabilitiesDarkGrid({
  eyebrow,
  titleLight,
  titleBold,
  items,
}: {
  eyebrow: string;
  titleLight: string;
  titleBold: string;
  items: DarkGridServiceItem[];
}) {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section className="py-14 lg:py-20 bg-[#060807] text-white relative overflow-hidden border-t border-white/10">
      {/* Subtle Grid Lines matching Hanvrix Dark Theme */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Centered Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-12 space-y-3">
            <span className="inline-block font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-primary-green">
              {eyebrow}
            </span>
            <h2 className="text-[clamp(1.875rem,1.35rem+2vw,2.875rem)] tracking-[-0.02em] leading-[1.1] text-white">
              <span className="font-light">{titleLight}</span>{" "}
              <span className="font-bold text-primary-green">{titleBold}</span>
            </h2>
          </div>
        </FadeIn>

        {/* 6 Interactive Vertical Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, idx) => {
            const isActive = activeIdx === idx;
            return (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`group rounded-xl p-6 sm:p-7 transition-all duration-300 cursor-pointer border text-left flex flex-col justify-between gap-4 ${
                  isActive
                    ? "border-primary-green bg-white/[0.05] shadow-[0_0_28px_rgba(22,163,74,0.14)]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.04]"
                }`}
              >
                <div className="space-y-3">
                  <span
                    className={`block font-mono text-sm font-semibold tabular-nums transition-colors ${
                      isActive
                        ? "text-primary-green"
                        : "text-slate-500 group-hover:text-primary-green"
                    }`}
                  >
                    {item.num}
                  </span>

                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[14px] text-slate-300 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const MARKETING_SERVICES: DarkGridServiceItem[] = [
  {
    num: "01",
    title: "Paid Search",
    desc: "Get instant visibility and high-intent leads through Google Ads, managed by a team that prioritizes cost control and measurable ROI.",
  },
  {
    num: "02",
    title: "SEO",
    desc: "As a leading digital marketing partner in Salem and Tamil Nadu, we help you rank locally and organically, driving long-term traffic and consistent growth.",
  },
  {
    num: "03",
    title: "Content Marketing",
    desc: "We create clear, purposeful content that connects with your audience, solves real questions, and builds trust — essential for brand authority and conversions.",
  },
  {
    num: "04",
    title: "Email Marketing",
    desc: "Stay connected with your customers using targeted email campaigns that increase repeat business, engagement, and conversions.",
  },
  {
    num: "05",
    title: "Social Media Marketing",
    desc: "We grow your brand's engagement, credibility, and qualified leads across Instagram, Facebook, and LinkedIn with consistent creative strategy.",
  },
  {
    num: "06",
    title: "Marketing Automation",
    desc: "Simplify follow-ups, lead nurturing, and campaign tracking with smart automation that saves time and boosts conversion efficiency.",
  },
];

export default function DigitalMarketingServicesList() {
  return (
    <ServiceCapabilitiesDarkGrid
      eyebrow="Our Digital Marketing Services"
      titleLight="Digital Marketing Services"
      titleBold="in Salem & Tamil Nadu"
      items={MARKETING_SERVICES}
    />
  );
}
