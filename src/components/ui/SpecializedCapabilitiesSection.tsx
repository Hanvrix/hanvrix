"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Target,
  Share2,
  Palette,
  BarChart3,
  Megaphone,
  Users,
  Zap,
  Server,
  Wrench,
  Cloud,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const CAPABILITIES = [
  {
    num: "01",
    title: "Lead Generation",
    description:
      "High-intent B2B & B2C lead acquisition strategies that scale your sales pipeline.",
    icon: Target,
  },
  {
    num: "02",
    title: "Social Media Management",
    description:
      "Comprehensive brand presence, content curation, and community growth across all platforms.",
    icon: Share2,
  },
  {
    num: "03",
    title: "Graphic Design & Branding",
    description:
      "High-impact visual identity, UI assets, and corporate brand design systems.",
    icon: Palette,
  },
  {
    num: "04",
    title: "Programmatic Advertising",
    description:
      "Data-driven automated ad placements for maximum ROI and precision audience targeting.",
    icon: BarChart3,
  },
  {
    num: "05",
    title: "Google Ads & PPC Campaigns",
    description:
      "Targeted pay-per-click campaigns engineered for high conversion rates and measurable ROI.",
    icon: Megaphone,
  },
  {
    num: "06",
    title: "CRM Solutions",
    description:
      "Custom customer relationship management systems for seamless client tracking and sales automation.",
    icon: Users,
  },
  {
    num: "07",
    title: "Business Process Automation",
    description:
      "Automated business workflows that eliminate repetitive tasks and increase operational speed.",
    icon: Zap,
  },
  {
    num: "08",
    title: "IT Backend Support",
    description:
      "Robust server architecture, database management, and backend infrastructure reliability.",
    icon: Server,
  },
  {
    num: "09",
    title: "Website Maintenance & Support",
    description:
      "Continuous website updates, security patches, backups, and speed performance optimizations.",
    icon: Wrench,
  },
  {
    num: "10",
    title: "Cloud & Hosting Support",
    description:
      "Scalable cloud infrastructure management, seamless migration, and 24/7 uptime monitoring.",
    icon: Cloud,
  },
];

export default function SpecializedCapabilitiesSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start text-left">
            <div className="mb-3">
              <span className="inline-block text-xs sm:text-[13px] font-semibold text-primary-green tracking-wide">
                More Capabilities
              </span>
              <div
                aria-hidden="true"
                className="h-[2.5px] w-24 rounded-full mt-1.5"
                style={{
                  background:
                    "linear-gradient(90deg, #15803D 0%, #16A34A 45%, transparent 100%)",
                  boxShadow: "0 0 8px rgba(22, 163, 74, 0.28)",
                }}
              />
            </div>

            <h2 className="text-[clamp(2rem,1.4rem+2vw,2.75rem)] text-[#0F2D5C] tracking-[-0.02em] leading-[1.08] mb-4">
              <span className="font-light">Specialized Tech &amp;</span>{" "}
              <span className="font-bold text-primary-green">Growth Services</span>
            </h2>

            <p className="text-slate-600 font-normal text-sm sm:text-[15px] leading-relaxed mb-6">
              End-to-end digital expertise tailored to streamline operations,
              strengthen your brand, and accelerate measurable growth.
            </p>

            {/* Live Active Indicator */}
            <div className="hidden lg:flex items-center gap-3 pt-4 border-t border-slate-200/80 text-xs font-semibold text-slate-500 tracking-wider uppercase">
              <span className="text-[#0F2D5C]">
                {hoveredIdx !== null
                  ? CAPABILITIES[hoveredIdx].num
                  : "01"}
              </span>
              <span className="w-8 h-px bg-primary-green/60" />
              <span>10 Capabilities</span>
            </div>
          </div>

          {/* Right Animated Hairline Capability Rows */}
          <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200 text-left">
            {CAPABILITIES.map((item, idx) => {
              const IconComp = item.icon;
              const isHovered = hoveredIdx === idx;
              return (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.4,
                    delay: (idx % 5) * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="group relative py-5 sm:py-6 px-3 sm:px-4 transition-colors duration-300 hover:bg-slate-50/80"
                >
                  {/* Animated Left Green Accent Line on Hover */}
                  {isHovered && (
                    <motion.div
                      layoutId="capabilityActiveBar"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                      className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-primary-green"
                    />
                  )}

                  <Link
                    href="/contact"
                    className="flex items-start sm:items-center justify-between gap-4 sm:gap-6"
                  >
                    <div className="flex items-start sm:items-center gap-4 sm:gap-5 min-w-0">
                      <span className="text-xs font-semibold text-slate-400 group-hover:text-primary-green transition-colors tabular-nums pt-1 sm:pt-0">
                        {item.num}
                      </span>

                      <IconComp className="w-5 h-5 stroke-[1.6] text-primary-green shrink-0 mt-0.5 sm:mt-0 group-hover:scale-110 transition-transform duration-300" />

                      <div className="min-w-0">
                        <h3 className="text-xl sm:text-[22px] font-medium text-[#0F2D5C] tracking-tight leading-snug group-hover:text-primary-green transition-colors duration-300">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight className="w-4 h-4 text-primary-green shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 mt-1 sm:mt-0" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
