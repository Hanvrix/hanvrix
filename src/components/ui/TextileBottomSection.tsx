"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Plus, Minus, Send, ArrowRight } from "lucide-react";
import { FadeIn } from "./FadeIn";

const testimonials = [
  {
    quote:
      "Hanvrix Textile ERP has transformed our production and inventory management. It's simple, powerful and reliable.",
    name: "Ramesh Kumar",
    company: "Sri Murugan Silks",
    initials: "RK",
  },
  {
    quote:
      "Tracking weaver job-work allocations and yarn stock across our looms is now effortless with real-time reports.",
    name: "Senthil Nathan",
    company: "Kaveri Handlooms",
    initials: "SN",
  },
  {
    quote:
      "GST billing, shade tracking, and dispatch planning all work seamlessly in one place. Highly recommended!",
    name: "Karthik Raja",
    company: "Salem Weavers Hub",
    initials: "KR",
  },
];

const textileFaqs = [
  {
    q: "Is Hanvrix Textile ERP suitable for small businesses?",
    a: "Yes! Our modular ERP scales effortlessly for small weaving units, boutique saree manufacturers, and large multi-branch textile mills alike.",
  },
  {
    q: "Can I customize modules as per my business needs?",
    a: "Absolutely. Every workflow—from yarn procurement and dyeing batches to custom GST invoicing—can be tailored to match your exact operations.",
  },
  {
    q: "Do you provide training and support?",
    a: "Yes, we provide complete onboarding, staff training, and dedicated 24/7 technical support to ensure smooth daily operations.",
  },
];

export default function TextileBottomSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handlePrev = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const current = testimonials[activeTestimonial];

  return (
    <section className="pt-2 pb-5 md:pt-3 md:pb-6 bg-white">
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="w-full">
          <div className="max-w-[1360px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Card: What Our Clients Say */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex-1 bg-white rounded-3xl border border-slate-200/80 shadow-[0_12px_36px_rgba(15,23,42,0.04)] p-6 sm:p-7 flex flex-col justify-between text-left">
                <div>
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                    <span>Trusted by Textile Businesses</span>
                  </span>

                  <h2 className="text-xl sm:text-2xl font-black text-[#0F2D5C] tracking-tight mt-2.5 mb-4">
                    What Our Clients Say
                  </h2>
                </div>

                <div className="bg-[#F8FAFC] rounded-2xl border border-slate-100 p-5 space-y-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTestimonial}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="text-3xl font-black text-[#16A34A] leading-none select-none shrink-0">
                          &ldquo;
                        </span>
                        <p className="text-sm sm:text-[15px] font-medium text-[#0F2D5C]/85 leading-relaxed">
                          {current.quote}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-1">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-full bg-[#0F2D5C] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                            {current.initials}
                          </div>
                          <div>
                            <div className="text-sm font-extrabold text-[#0F2D5C]">
                              {current.name}
                            </div>
                            <div className="text-xs text-slate-500 font-medium">
                              {current.company}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={handlePrev}
                            aria-label="Previous testimonial"
                            className="w-8 h-8 rounded-full bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-[#0F2D5C] hover:border-[#16A34A] hover:text-[#16A34A] transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            onClick={handleNext}
                            aria-label="Next testimonial"
                            className="w-8 h-8 rounded-full bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-[#0F2D5C] hover:border-[#16A34A] hover:text-[#16A34A] transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Bottom Pagination Dots */}
              <div className="flex items-center justify-center gap-2 mt-3.5">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonial(idx)}
                    aria-label={`Testimonial ${idx + 1}`}
                    className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                      activeTestimonial === idx ? "bg-[#0F2D5C]" : "bg-slate-300"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Middle Card: FAQs */}
            <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 shadow-[0_12px_36px_rgba(15,23,42,0.04)] p-6 sm:p-7 flex flex-col justify-start text-left">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-xs w-fit">
                FAQs
              </span>

              <h2 className="text-xl sm:text-2xl font-black text-[#0F2D5C] tracking-tight mt-2.5 mb-4">
                Frequently Asked Questions
              </h2>

              <div className="space-y-3">
                {textileFaqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-xl border transition-all duration-200 ${
                        isOpen
                          ? "border-[#16A34A]/50 bg-[#F0FDF4]/40"
                          : "border-slate-200/80 bg-[#F8FAFC]/80 hover:border-[#16A34A]/40"
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <span className="text-xs sm:text-[13px] font-bold text-[#0F2D5C] leading-snug">
                          {faq.q}
                        </span>
                        <span className="text-[#0F2D5C] shrink-0">
                          {isOpen ? (
                            <Minus className="w-4 h-4 text-[#16A34A]" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <p className="px-4 pb-3.5 text-xs text-slate-600 font-medium leading-relaxed">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Card: Let's Grow Together */}
            <div
              className="lg:col-span-3 rounded-3xl border border-emerald-100/80 shadow-[0_12px_36px_rgba(22,163,74,0.06)] p-6 sm:p-7 flex flex-col items-center justify-center text-center relative overflow-hidden"
              style={{
                background: "linear-gradient(145deg, #EDFDF3 0%, #E7F9EE 55%, #DCFCE7 100%)",
              }}
            >
              <div className="relative z-10 flex flex-col items-center">
                <Send className="w-10 h-10 text-[#16A34A] mb-3" />

                <h2 className="text-xl font-black text-[#0F2D5C] tracking-tight mb-2">
                  Let&apos;s Grow Together
                </h2>

                <p className="text-xs sm:text-[13px] text-slate-600 font-medium leading-relaxed mb-5 max-w-[210px]">
                  Have any questions? Our team is here to help you.
                </p>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs sm:text-sm shadow-[0_8px_20px_rgba(22,163,74,0.3)] transition-all duration-300 hover:scale-[1.03]"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
