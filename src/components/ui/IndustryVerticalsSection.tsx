"use client";

import {
  ShoppingCart,
  HeartPulse,
  Building2,
  GraduationCap,
  Car,
  TrendingUp,
  Laptop,
  Plane,
  Factory,
  UtensilsCrossed,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

const INDUSTRY_VERTICALS = [
  { name: "E-commerce & Retail", icon: ShoppingCart },
  { name: "Healthcare & Clinics", icon: HeartPulse },
  { name: "Real Estate & Builders", icon: Building2 },
  { name: "Education & Colleges", icon: GraduationCap },
  { name: "Automotive & Dealerships", icon: Car },
  { name: "Financial Services", icon: TrendingUp },
  { name: "Technology & Software", icon: Laptop },
  { name: "Travel & Hospitality", icon: Plane },
  { name: "Manufacturing & Industrial", icon: Factory },
  { name: "Food & Beverage", icon: UtensilsCrossed },
];

export default function IndustryVerticalsSection() {
  return (
    <section className="py-14 lg:py-20 bg-[#F8FAFC] border-t border-slate-200/70">
      <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <div className="flex items-center justify-center gap-3">
              <span className="w-8 h-px bg-primary-green/40" />
              <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-primary-green">
                Tailored Industry Focus
              </span>
              <span className="w-8 h-px bg-primary-green/40" />
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-black uppercase tracking-tight text-[#0F2D5C] leading-[1.16]">
              Specialized Services Across <br className="hidden sm:block" />
              Diverse Industry Verticals
            </h2>
          </div>
        </FadeIn>

        {/* Intro Banner Box */}
        <FadeIn direction="up" delay={0.05}>
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs px-6 sm:px-8 py-6 text-left mb-7">
            <p className="text-sm sm:text-[15px] text-slate-600 font-normal leading-relaxed">
              We tailor custom digital strategies and web experiences to the exact
              buyer journeys of various industry sectors.
            </p>
          </div>
        </FadeIn>

        {/* 10 Industry Cards Grid (6 in row 1, 4 in row 2 on desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {INDUSTRY_VERTICALS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.name} direction="up" delay={idx * 0.03}>
                <div className="h-full bg-white rounded-xl border border-slate-200/80 px-4 py-4 flex items-center gap-3 shadow-2xs hover:border-primary-green/40 hover:shadow-md transition-all duration-300 text-left group">
                  <Icon className="w-5 h-5 stroke-[1.8] text-primary-green shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-xs sm:text-[13.5px] font-bold text-[#0F2D5C] leading-snug group-hover:text-primary-green transition-colors">
                    {item.name}
                  </span>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
