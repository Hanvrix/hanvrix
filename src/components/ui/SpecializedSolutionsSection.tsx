"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Shirt,
  ScrollText,
  Megaphone,
  Store,
  LucideIcon,
} from "lucide-react";

interface SolutionItem {
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
  href: string;
}

const solutionsData: SolutionItem[] = [
  {
    title: "Garments ERP",
    description: "End-to-end ERP for garment manufacturers.",
    image: "/images/solution-garments-factory.png",
    icon: Shirt,
    href: "/products/garments-erp",
  },
  {
    title: "Textiles ERP",
    description: "Production to sales for textile businesses.",
    image: "/images/solution-textiles.png",
    icon: ScrollText,
    href: "/products/textile-erp",
  },
  {
    title: "Lead Management CRM",
    description: "Manage leads, tasks, and client relationships.",
    image: "/images/solution-crm.png",
    icon: Megaphone,
    href: "/products/lead-management-crm",
  },
  {
    title: "E-commerce Solutions",
    description: "Build and grow your online business.",
    image: "/images/solution-ecommerce.png",
    icon: Store,
    href: "/services",
  },
];

export default function SpecializedSolutionsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const total = solutionsData.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const visibleItems = Array.from({ length: total }, (_, i) => {
    const idx = (startIndex + i) % total;
    return { ...solutionsData[idx], originalIdx: idx };
  });

  return (
    <section className="pt-10 pb-5 md:pt-12 md:pb-7 bg-gradient-to-b from-white via-[#F9FBFA] to-white relative">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
          <div className="space-y-2.5 text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-[11px] uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
              <span>BY INDUSTRY &amp; NEED</span>
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-tight text-[#0F2D5C]">
              Specialized <span className="text-[#16A34A]">Solutions</span>
            </h2>

            <p className="text-slate-600 font-medium text-sm sm:text-[15px] max-w-md leading-relaxed">
              Industry-focused products and solutions for your business operations.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#16A34A]/50 text-[#15803D] hover:bg-[#16A34A] hover:text-white hover:border-[#16A34A] font-bold text-xs sm:text-sm transition-all duration-300 w-fit shrink-0"
          >
            <span>View All Products</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4-Card Carousel Wrapper */}
        <div className="relative flex items-center">
          {/* Left Circular White Arrow */}
          <button
            onClick={handlePrev}
            aria-label="Previous Solution"
            className="hidden lg:flex absolute -left-5 z-20 w-10 h-10 rounded-full bg-white border border-slate-200/80 shadow-[0_6px_18px_rgba(15,23,42,0.08)] items-center justify-center text-[#0F2D5C] hover:border-[#16A34A] hover:text-[#16A34A] transition-all duration-300 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          {/* Cards Grid */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleItems.map((item) => {
                const IconComp = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      className="group h-full bg-white rounded-2xl border border-slate-200/70 shadow-[0_12px_32px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_40px_rgba(22,163,74,0.12)] transition-all duration-300 overflow-hidden flex flex-col"
                    >
                      {/* Top Banner Image */}
                      <div className="relative w-full h-36 sm:h-40 overflow-hidden bg-slate-100">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      {/* Overlapping Icon Badge */}
                      <div className="relative px-5 -mt-6 z-10">
                        <div className="w-12 h-12 rounded-2xl bg-white p-1 shadow-[0_4px_14px_rgba(15,23,42,0.10)] inline-flex">
                          <div className="w-full h-full rounded-xl bg-[#E7F8ED] text-[#16A34A] flex items-center justify-center">
                            <IconComp className="w-5 h-5 stroke-[1.8]" />
                          </div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="px-5 pt-3 pb-5 flex-1 flex flex-col justify-between text-left">
                        <h3 className="text-[17px] font-extrabold text-[#0F2D5C] tracking-tight mb-1.5 group-hover:text-[#16A34A] transition-colors">
                          {item.title}
                        </h3>

                        <div className="flex items-end justify-between gap-3">
                          <p className="text-[13px] text-slate-500 font-medium leading-snug">
                            {item.description}
                          </p>

                          <span className="w-8 h-8 rounded-full bg-[#E7F8ED] group-hover:bg-[#16A34A] text-[#16A34A] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300">
                            <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Right Circular Solid Green Arrow */}
          <button
            onClick={handleNext}
            aria-label="Next Solution"
            className="hidden lg:flex absolute -right-5 z-20 w-10 h-10 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-[0_6px_18px_rgba(22,163,74,0.35)] items-center justify-center transition-all duration-300 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Pagination Dots & Mobile/Tablet Arrows */}
        <div className="flex items-center justify-center gap-4 mt-7">
          <button
            onClick={handlePrev}
            aria-label="Previous Solution"
            className="flex lg:hidden w-9 h-9 rounded-full bg-white border border-slate-200/80 shadow-sm items-center justify-center text-[#0F2D5C] hover:border-[#16A34A] hover:text-[#16A34A] transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center justify-center gap-2">
            {solutionsData.map((item, idx) => (
              <button
                key={item.title}
                onClick={() => setStartIndex(idx)}
                aria-label={`Select ${item.title}`}
                className={`rounded-full transition-all duration-300 cursor-pointer ${
                  startIndex === idx
                    ? "w-2.5 h-2.5 bg-[#16A34A]"
                    : "w-2 h-2 bg-slate-300 hover:bg-[#16A34A]/50"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            aria-label="Next Solution"
            className="flex lg:hidden w-9 h-9 rounded-full bg-[#16A34A] text-white shadow-sm items-center justify-center hover:bg-[#15803D] transition-all cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
