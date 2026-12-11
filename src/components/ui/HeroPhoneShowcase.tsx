"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Layers,
  TrendingUp,
  Code2,
  Cloud,
  Wifi,
  BatteryFull,
  Signal,
  ChevronLeft,
  CheckCircle2,
  Clock,
  Rocket,
} from "lucide-react";

const phoneServices = [
  {
    title: "Web & SaaS Development",
    desc: "Custom Next.js platforms & scalable web apps.",
    icon: Globe,
    marginClass: "-mx-10 sm:-mx-14",
    textScale: "text-[13px] sm:text-[15px]",
    subScale: "text-[11px] sm:text-xs",
    floatY: [0, -3, 0],
    glassClass:
      "bg-black/35 border-white/20 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.28),0_24px_52px_rgba(0,0,0,0.85)]",
  },
  {
    title: "Mobile App Development",
    desc: "High-performance iOS & Android solutions.",
    icon: Smartphone,
    marginClass: "-mx-5 sm:-mx-8",
    textScale: "text-[13px] sm:text-[14px]",
    subScale: "text-[11px] sm:text-xs",
    floatY: [0, -2, 0],
    glassClass:
      "bg-black/35 border-white/22 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.25),0_18px_40px_rgba(0,0,0,0.75)]",
  },
  {
    title: "Textile & Garments ERP",
    desc: "End-to-end looms, inventory & GST billing.",
    icon: Layers,
    marginClass: "-mx-2 sm:-mx-3",
    textScale: "text-xs sm:text-[13.5px]",
    subScale: "text-[10.5px] sm:text-[11.5px]",
    floatY: null,
    glassClass:
      "bg-black/30 border-white/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_12px_28px_rgba(0,0,0,0.55)]",
  },
  {
    title: "Digital Marketing & SEO",
    desc: "Lead generation, Google & Meta Ads growth.",
    icon: TrendingUp,
    marginClass: "mx-3 sm:mx-4",
    textScale: "text-xs sm:text-[13px]",
    subScale: "text-[10px] sm:text-[11px]",
    floatY: null,
    glassClass:
      "bg-black/25 border-white/12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]",
  },
  {
    title: "Custom Software & AI",
    desc: "Automated workflows tailored for your business.",
    icon: Code2,
    marginClass: "mx-3 sm:mx-4",
    textScale: "text-xs sm:text-[13px]",
    subScale: "text-[10px] sm:text-[11px]",
    floatY: null,
    glassClass:
      "bg-black/20 border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]",
  },
  {
    title: "Cloud & 24/7 Support",
    desc: "99.9% uptime SLA with dedicated tech desk.",
    icon: Cloud,
    marginClass: "mx-3 sm:mx-4",
    textScale: "text-xs sm:text-[13px]",
    subScale: "text-[10px] sm:text-[11px]",
    floatY: null,
    glassClass: "bg-black/15 border-white/5",
  },
];

export default function HeroPhoneShowcase() {
  return (
    <div className="relative w-full max-w-[460px] mx-auto pt-8 sm:pt-12 lg:pt-14 pb-2 select-none">
      {/* Ambient Emerald Glow Behind Phone */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#16A34A]/20 blur-[100px] rounded-full pointer-events-none" />

      {/* 3 Floating Air Pills Around the Phone */}
      <div className="hidden sm:block pointer-events-none select-none">
        {[
          {
            label: "Solve Business Problems",
            icon: <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />,
            pos: "top-1 left-0 lg:-left-6",
            dy: [-6, 6, -6],
            dx: [-3, 3, -3],
            duration: 5.2,
          },
          {
            label: "Save Time & Reduce Work",
            icon: <Clock className="w-3.5 h-3.5 text-[#22C55E]" />,
            pos: "top-8 right-0 lg:-right-8",
            dy: [6, -6, 6],
            dx: [3, -3, 3],
            duration: 5.8,
          },
          {
            label: "Grow Your Business Faster",
            icon: <Rocket className="w-3.5 h-3.5 text-[#22C55E]" />,
            pos: "bottom-24 right-0 lg:-right-8",
            dy: [-5, 7, -5],
            dx: [-3, 4, -3],
            duration: 6.2,
          },
        ].map((pill, idx) => (
          <motion.div
            key={pill.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: 0.96,
              scale: 1,
              y: pill.dy,
              x: pill.dx,
            }}
            transition={{
              opacity: { duration: 0.5, delay: 0.2 + idx * 0.12 },
              scale: { duration: 0.5, delay: 0.2 + idx * 0.12 },
              y: { duration: pill.duration, repeat: Infinity, ease: "easeInOut" },
              x: { duration: pill.duration * 1.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className={`absolute ${pill.pos} z-30 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0A1610]/85 border border-[#22C55E]/35 backdrop-blur-xl shadow-[0_10px_28px_rgba(0,0,0,0.55)]`}
          >
            <span className="p-1 rounded-full bg-[#16A34A]/20 shrink-0">{pill.icon}</span>
            <span className="text-[11px] font-bold text-gray-100 tracking-wide whitespace-nowrap">
              {pill.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Smooth Bottom Melt Mask on Wide Outer Container (allows cards to overflow phone edges cleanly) */}
      <div
        className="relative w-full px-6 sm:px-12 overflow-visible"
        style={{
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 45%, rgba(0,0,0,0.72) 68%, rgba(0,0,0,0.2) 86%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, #000 45%, rgba(0,0,0,0.72) 68%, rgba(0,0,0,0.2) 86%, transparent 100%)",
        }}
      >
        {/* Phone Frame */}
        <div className="relative mx-auto w-[265px] sm:w-[305px] lg:w-[320px] overflow-visible">
        {/* Side Hardware Buttons */}
        <div className="hidden sm:block absolute -left-[3px] top-24 w-[3px] h-7 rounded-l-sm bg-white/30" />
        <div className="hidden sm:block absolute -left-[3px] top-36 w-[3px] h-12 rounded-l-sm bg-white/30" />
        <div className="hidden sm:block absolute -left-[3px] top-52 w-[3px] h-12 rounded-l-sm bg-white/30" />
        <div className="hidden sm:block absolute -right-[3px] top-40 w-[3px] h-16 rounded-r-sm bg-white/30" />

        {/* Outer Realistic Metallic Titanium Frame */}
        <div className="relative rounded-t-[50px] p-[2.5px] bg-gradient-to-b from-white/40 via-white/15 to-transparent shadow-[0_0_60px_rgba(22,163,74,0.14)]">
          {/* Inner OLED Black Bezel */}
          <div className="relative rounded-t-[48px] border-[6px] border-b-0 border-[#040605] bg-[#060907]">
            {/* Subtle Dark-Emerald Wallpaper Screen */}
            <div
              className="relative rounded-t-[42px] pt-3 pb-20 overflow-visible"
              style={{
                background:
                  "linear-gradient(135deg, #112615 0%, #1B3B1E 24%, #070C08 50%, #152D18 74%, #050706 100%)",
              }}
            >
              {/* Subtle Organic Diagonal Shadow / Light Depth on Wallpaper */}
              <div
                className="absolute inset-0 rounded-t-[42px] pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 28% 18%, rgba(34, 197, 94, 0.14) 0%, transparent 45%), radial-gradient(circle at 75% 65%, rgba(22, 163, 74, 0.12) 0%, transparent 48%)",
                }}
              />

              {/* Status Bar + Realistic Dynamic Island */}
              <div className="relative z-10 flex items-center justify-between px-6 pt-1 pb-2 text-[11px] font-semibold text-white/95">
                <span className="tracking-tight">10:10</span>
                <div className="w-24 h-6 rounded-full bg-black border border-white/10 flex items-center justify-end pr-2 shadow-inner">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0F2D5C] border border-white/15" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Signal className="w-3.5 h-3.5" />
                  <Wifi className="w-3.5 h-3.5" />
                  <BatteryFull className="w-4 h-4" />
                </div>
              </div>

              {/* Mini App Header Bar (like < TapRefer) */}
              <div className="relative z-10 flex items-center gap-1.5 px-4 pb-3 text-[11px] font-bold text-white/90">
                <ChevronLeft className="w-3.5 h-3.5 text-white/80" />
                <span className="w-4 h-4 rounded-md bg-[#16A34A] text-white font-black text-[9px] flex items-center justify-center">
                  H
                </span>
                <span>Hanvrix</span>
              </div>

              {/* Cascading Transparent Frosted-Glass Service Notifications */}
              <div className="relative z-20 space-y-2.5">
                {phoneServices.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 18 }}
                      animate={
                        item.floatY
                          ? { opacity: 1, y: item.floatY }
                          : { opacity: 1, y: 0 }
                      }
                      transition={
                        item.floatY
                          ? {
                              opacity: { duration: 0.45, delay: 0.15 + idx * 0.08 },
                              y: {
                                duration: 3.8 + idx * 0.6,
                                repeat: Infinity,
                                ease: "easeInOut",
                              },
                            }
                          : {
                              duration: 0.45,
                              delay: 0.15 + idx * 0.08,
                              ease: [0.16, 1, 0.3, 1],
                            }
                      }
                      className={`${item.marginClass} flex items-center gap-3 px-4 py-3 rounded-2xl border backdrop-blur-xl transition-transform duration-300 hover:scale-[1.02] ${item.glassClass}`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#22C55E]/20 border border-[#22C55E]/40 flex items-center justify-center text-[#4ADE80] shrink-0">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div className="text-left min-w-0">
                        <div className={`${item.textScale} font-extrabold text-white truncate`}>
                          {item.title}
                        </div>
                        <div className={`${item.subScale} text-white/75 font-medium truncate`}>
                          {item.desc}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
