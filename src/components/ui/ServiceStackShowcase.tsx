"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Globe,
  Smartphone,
  Code2,
  TrendingUp,
  Layers,
  Headphones,
  Phone,
  LucideIcon,
} from "lucide-react";

interface CarouselServiceItem {
  num: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  href: string;
}

const carouselServices: CarouselServiceItem[] = [
  {
    num: "01",
    title: "Website / Interactive",
    description:
      "Responsive, high-converting digital web experiences built to turn visitors into customers.",
    icon: Globe,
    image: "/images/service-modern-web.png",
    href: "/contact",
  },
  {
    num: "02",
    title: "Mobile App Development",
    description:
      "Intuitive, high-performance Android & iOS apps with seamless UX and native speed.",
    icon: Smartphone,
    image: "/images/service-modern-mobile.png",
    href: "/contact",
  },
  {
    num: "03",
    title: "Customized Softwares",
    description:
      "Tailored enterprise software engineered for your exact workflows and scalable growth.",
    icon: Code2,
    image: "/images/service-modern-software.png",
    href: "/contact",
  },
  {
    num: "04",
    title: "Digital Transformation & SEO",
    description:
      "Modernize your business with search engine dominance, lead generation, and automation.",
    icon: TrendingUp,
    image: "/images/service-modern-seo.png",
    href: "/contact",
  },
  {
    num: "05",
    title: "CMS, E-Commerce & ERP",
    description:
      "Streamline inventory, billing, and sales channels with smart unified ERP systems.",
    icon: Layers,
    image: "/images/service-modern-erp.png",
    href: "/products/textile-erp",
  },
  {
    num: "06",
    title: "BPO & 24/7 Support Services",
    description:
      "Dedicated 24/7 customer support and technical maintenance for non-stop reliability.",
    icon: Headphones,
    image: "/images/service-modern-support.png",
    href: "/contact",
  },
];

export default function ServiceStackShowcase() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isPaused, setIsPaused] = useState(false);
  const [viewport, setViewport] = useState<"mobile" | "tablet" | "desktop">("desktop");
  const total = carouselServices.length;

  useEffect(() => {
    const updateViewport = () => {
      const w = window.innerWidth;
      if (w < 640) setViewport("mobile");
      else if (w < 1024) setViewport("tablet");
      else setViewport("desktop");
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(handleNext, 4000);
    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      className="py-14 md:py-20 bg-gradient-to-b from-[#F0FDF4]/60 via-white to-[#F0FDF4]/40 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle Ambient Background Glow */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-primary-green/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-emerald-400/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1540px] mx-auto px-4 sm:px-8 lg:px-10 relative z-10">
        {/* Header matching reference */}
        <div className="text-center max-w-2xl mx-auto mb-4 md:mb-6 space-y-2">
          <div className="flex items-center justify-center gap-3 text-primary-green font-bold text-xs uppercase tracking-[0.2em]">
            <span className="w-8 h-[1.5px] bg-primary-green/60 rounded-full" />
            <span>WHAT WE OFFER</span>
            <span className="w-8 h-[1.5px] bg-primary-green/60 rounded-full" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0F2D5C]">
            Our <span className="text-primary-green">Core Services</span>
          </h2>

          <p className="text-slate-600 font-medium text-sm sm:text-base">
            End-to-end technology solutions tailored to your business needs.
          </p>
        </div>

        {/* Layered Center-Focus Carousel Stage */}
        <div className="relative h-[415px] sm:h-[445px] flex items-center justify-center">
          {/* Left Navigation Arrow */}
          <button
            onClick={handlePrev}
            aria-label="Previous Service"
            className="absolute left-0 sm:left-2 lg:left-4 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-slate-200/80 shadow-[0_8px_24px_rgba(15,23,42,0.10)] flex items-center justify-center text-[#0F2D5C] hover:bg-primary-green hover:text-white hover:border-primary-green transition-all duration-300 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Cards Track */}
          <div className="relative w-full h-full flex items-center justify-center">
            {carouselServices.map((item, idx) => {
              const offset = getRelativeOffset(idx);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const IconComp = item.icon;

              const isVisible =
                viewport === "mobile"
                  ? absOffset === 0
                  : viewport === "tablet"
                  ? absOffset <= 1
                  : absOffset <= 2;

              // Symmetrical horizontal & vertical offsets per viewport
              const translateX =
                viewport === "mobile"
                  ? offset * 280
                  : viewport === "tablet"
                  ? absOffset === 1
                    ? offset * 185
                    : offset * 165
                  : absOffset === 1
                  ? offset * 240
                  : offset * 215;

              const translateY = isCenter ? -10 : absOffset === 1 ? 12 : 26;
              const scale = isCenter ? 1 : absOffset === 1 ? 0.9 : 0.8;
              const rotateY = viewport === "mobile" || isCenter ? 0 : offset * -7;
              const opacity = !isVisible
                ? 0
                : isCenter
                ? 1
                : absOffset === 1
                ? 0.98
                : 0.9;
              const zIndex = 30 - absOffset * 10;

              return (
                <motion.div
                  key={item.num}
                  onClick={() => setActiveIndex(idx)}
                  animate={{
                    x: translateX,
                    y: translateY,
                    scale,
                    rotateY,
                    opacity,
                    zIndex,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 26,
                    mass: 0.9,
                  }}
                  style={{
                    pointerEvents: isVisible ? "auto" : "none",
                    ...(isCenter ? {} : { transformPerspective: 1200 }),
                  }}
                  className={`absolute w-[calc(100vw-88px)] max-w-[300px] sm:w-[285px] lg:w-[295px] h-[395px] sm:h-[420px] rounded-3xl bg-white p-5 sm:p-6 flex flex-col justify-between cursor-pointer select-none transition-shadow duration-300 ${
                    isCenter
                      ? "shadow-[0_24px_60px_-10px_rgba(22,163,74,0.28),0_10px_25px_-6px_rgba(22,163,74,0.16)]"
                      : "shadow-[0_18px_45px_-12px_rgba(22,163,74,0.18),0_6px_16px_-6px_rgba(22,163,74,0.10)]"
                  }`}
                >
                  {/* Top Icon + Text */}
                  <div className="space-y-3 text-left">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center transition-colors duration-300 ${
                          isCenter
                            ? "bg-[#DCFCE7] text-primary-green"
                            : "bg-[#DCFCE7]/80 text-primary-green"
                        }`}
                      >
                        <IconComp className="w-6 h-6 stroke-[2]" />
                      </div>

                      <h3 className="text-lg sm:text-xl font-black text-[#0F2D5C] leading-snug tracking-tight">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-slate-600 text-xs sm:text-[13.5px] font-medium leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Middle Vector Image */}
                  <div className="relative w-full h-28 sm:h-32 my-1 rounded-2xl overflow-hidden flex items-center justify-center">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="295px"
                      className="object-contain object-center"
                    />
                  </div>

                  {/* Bottom Action Buttons */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="pt-2.5 border-t border-slate-100 flex items-center justify-center gap-2.5"
                  >
                    <a
                      href="https://wa.me/918838213390"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 rounded-full bg-primary-green hover:bg-primary-green-dark text-white font-extrabold text-xs tracking-tight shadow-sm flex items-center justify-center gap-1.5 transition-all duration-300 hover:scale-[1.03]"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-white" />
                      <span>Chat Us</span>
                    </a>

                    <a
                      href="tel:+918838213390"
                      className="flex-1 py-2 px-3 rounded-full bg-[#0F2D5C] hover:bg-[#0A1F3F] text-white font-extrabold text-xs tracking-tight shadow-sm flex items-center justify-center gap-1.5 transition-all duration-300 hover:scale-[1.03]"
                    >
                      <Phone className="w-3.5 h-3.5 text-white" />
                      <span>Call Us</span>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Navigation Arrow */}
          <button
            onClick={handleNext}
            aria-label="Next Service"
            className="absolute right-0 sm:right-2 lg:right-4 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-slate-200/80 shadow-[0_8px_24px_rgba(15,23,42,0.10)] flex items-center justify-center text-[#0F2D5C] hover:bg-primary-green hover:text-white hover:border-primary-green transition-all duration-300 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Bottom Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {carouselServices.map((item, idx) => (
            <button
              key={item.num}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to ${item.title}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? "w-7 bg-primary-green"
                  : "w-2 bg-slate-300 hover:bg-primary-green/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
