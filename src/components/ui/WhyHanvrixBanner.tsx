"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FadeIn } from "./FadeIn";

const highlights = [
  "Business-Focused Solutions",
  "Scalable & Secure Technology",
  "On-Time Delivery & Dedicated Support",
];

export default function WhyHanvrixBanner() {
  return (
    <section className="pt-4 pb-10 md:pt-6 md:pb-12 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <FadeIn direction="up">
          <div className="relative rounded-[28px] bg-gradient-to-br from-[#F0FDF4] via-[#F7FEFA] to-white border border-emerald-100/70 shadow-[0_20px_50px_rgba(15,23,42,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4">
              {/* Left Content */}
              <div className="lg:col-span-6 p-5 sm:p-10 lg:p-12 text-left space-y-4 sm:space-y-5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-[11px] uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                  <span>WHY HANVRIX?</span>
                </span>

                <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-black text-[#0F2D5C] leading-[1.15] tracking-tight">
                  A Technology Partner <br className="hidden sm:block" />
                  for Your Growth
                </h2>

                <p className="text-slate-600 text-sm sm:text-[15px] font-medium leading-relaxed max-w-md">
                  We don&apos;t just build software — we understand your business,
                  solve real problems, and deliver solutions that create value.
                </p>

                <ul className="space-y-3 pt-1">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span className="text-[#0F2D5C] font-bold text-sm sm:text-[15px]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm shadow-[0_10px_25px_rgba(22,163,74,0.28)] transition-all duration-300 hover:scale-[1.03]"
                  >
                    <span>Let&apos;s Grow Together</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Photo with Floating Green Accents */}
              <div className="lg:col-span-6 p-4 sm:p-6 lg:py-6 lg:pr-6">
                <div className="relative">
                  {/* Top-Right Solid Green Rounded Square */}
                  <div className="hidden sm:block absolute -top-3 -right-3 w-10 h-10 rounded-xl bg-[#16A34A] shadow-md z-20 pointer-events-none" />

                  {/* Bottom-Left Frosted Mint-Green Rounded Square */}
                  <div className="hidden sm:block absolute bottom-4 -left-4 w-11 h-11 rounded-xl bg-[#34D399]/70 backdrop-blur-xs shadow-sm z-20 pointer-events-none" />

                  <div className="relative w-full aspect-[16/10] rounded-[22px] overflow-hidden shadow-sm">
                    <Image
                      src="/images/why-hanvrix-hero.png"
                      alt="Hanvrix Technology Partner"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
