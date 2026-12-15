"use client";

import { useState, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, CheckCircle2, Phone } from "lucide-react";
import BreadcrumbHeader from "@/components/ui/BreadcrumbHeader";
import { FadeIn } from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import type { ServicePageData } from "@/data/servicesData";

export default function ServiceDetailTemplate({
  service,
  extraSection,
}: {
  service: ServicePageData;
  extraSection?: ReactNode;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Dark Grid Breadcrumb Hero */}
      <BreadcrumbHeader
        title={service.title}
        pageName={service.breadcrumbName}
        parentLink={{ name: "Services", href: "/services" }}
      />

      {/* 2. Overview Split — Layered Visual Collage + Editorial Typography */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left: Layered Collage + Circular Progress Badge */}
            <div className="lg:col-span-5">
              <FadeIn direction="up">
                <div className="relative pr-[clamp(2.5rem,6vw,4.5rem)] pb-[clamp(3rem,6vw,4.5rem)] max-sm:pr-0 max-sm:pb-12 max-w-[540px] mx-auto lg:mx-0">
                  <div className="relative w-full aspect-[5/4] rounded-xl overflow-hidden shadow-md bg-slate-100">
                    <Image
                      src={service.primaryImage}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="absolute right-0 bottom-0 w-[44%] aspect-[4/5] rounded-xl overflow-hidden ring-8 ring-white shadow-xl bg-slate-100 max-sm:hidden z-10">
                    <Image
                      src={service.secondaryImage}
                      alt={`${service.title} workspace`}
                      fill
                      sizes="240px"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Circular Ring Stat Card */}
                  <div className="absolute left-0 sm:-left-3 bottom-3 sm:bottom-6 z-20 flex items-center gap-3.5 py-3.5 pl-4 pr-5 rounded-xl bg-white shadow-[0_14px_35px_rgba(15,45,92,0.14)] border border-slate-200/80">
                    <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                      <svg
                        className="w-full h-full -rotate-90"
                        viewBox="0 0 120 120"
                        aria-hidden="true"
                      >
                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="none"
                          stroke="#DCFCE7"
                          strokeWidth="10"
                        />
                        <motion.circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="none"
                          stroke="#16A34A"
                          strokeWidth="10"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: service.ringPercent / 100 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.1, ease: "easeOut" }}
                        />
                      </svg>
                      <span className="absolute text-xs font-extrabold text-[#0F2D5C] tabular-nums">
                        {service.ringPercent}%
                      </span>
                    </div>

                    <p className="m-0 grid gap-0.5 leading-snug text-left">
                      <strong className="text-[15px] font-bold text-[#0F2D5C]">
                        {service.ringTitle}
                      </strong>
                      <span className="text-xs text-slate-500 font-normal">
                        {service.ringSubtitle}
                      </span>
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right: Editorial Heading & Overview */}
            <div className="lg:col-span-7 text-left space-y-5">
              <FadeIn direction="up" delay={0.08}>
                <div>
                  <span className="inline-block font-mono text-xs font-semibold text-primary-green tracking-wider uppercase">
                    {service.eyebrow}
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

                <h2 className="mt-4 text-[clamp(2rem,1.4rem+2.2vw,3.125rem)] text-[#0F2D5C] leading-[1.08] tracking-[-0.02em]">
                  <span className="block font-light">{service.heroLight}</span>
                  <span className="block font-bold text-primary-green">
                    {service.heroBold}
                  </span>
                </h2>

                <div className="mt-5 space-y-4 text-slate-600 text-[15px] sm:text-base leading-[1.7] max-w-2xl">
                  {service.overview.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <div className="pt-6 flex flex-wrap items-center gap-4">
                  <Link href="/contact">
                    <Button variant="primary" showArrow={true}>
                      Get a Free Quote
                    </Button>
                  </Link>
                  <a
                    href="tel:+918838213390"
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-slate-200 hover:border-primary-green text-[#0F2D5C] font-semibold text-sm transition-colors"
                  >
                    <Phone className="w-4 h-4 text-primary-green" />
                    <span>+91 88382 13390</span>
                  </a>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Five-Pillar Deliverables (Soft Tinted Surface) */}
      <section className="py-12 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/70">
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-10">
          <FadeIn direction="up">
            <div className="text-left max-w-3xl mb-10 lg:mb-12">
              <span className="inline-block font-mono text-xs font-semibold text-primary-green tracking-wider uppercase mb-3">
                {service.deliverablesEyebrow}
              </span>
              <h2 className="text-[clamp(1.875rem,1.3rem+2vw,2.875rem)] text-[#0F2D5C] leading-[1.08] tracking-[-0.02em]">
                <span className="block font-light">
                  {service.deliverablesLight}
                </span>
                <span className="block font-bold">
                  {service.deliverablesBold}
                </span>
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 text-left">
            {service.deliverables.map((item, idx) => (
              <FadeIn key={item.num} direction="up" delay={idx * 0.06}>
                <div className="h-full bg-white rounded-xl border border-slate-200/80 p-6 flex flex-col justify-between shadow-2xs hover:border-primary-green/40 hover:shadow-md transition-all duration-300">
                  <div>
                    <span className="block font-mono text-3xl font-extrabold text-primary-green/85 tracking-tight mb-4">
                      {item.num}
                    </span>
                    <h3 className="text-lg font-bold text-[#0F2D5C] tracking-tight mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Dark Contrast Outcomes Section */}
      <section className="py-12 lg:py-20 bg-[#060807] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"
        />

        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-12">
            <div className="lg:col-span-6 text-left">
              <FadeIn direction="up">
                <span className="inline-block font-mono text-xs font-semibold text-primary-green tracking-wider uppercase mb-3">
                  {service.caseEyebrow}
                </span>
                <h2 className="text-[clamp(1.875rem,1.35rem+2vw,2.875rem)] text-white leading-[1.08] tracking-[-0.02em]">
                  <span className="block font-light">{service.caseLight}</span>
                  <span className="block font-bold text-primary-green">
                    {service.caseBold}
                  </span>
                </h2>
              </FadeIn>
            </div>

            <div className="lg:col-span-6 text-left lg:pt-6">
              <FadeIn direction="up" delay={0.08}>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
                  {service.caseSummary}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary-green hover:text-white transition-colors"
                >
                  <span>Discuss your project with our team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </FadeIn>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/15 pt-10 text-left">
            {service.outcomes.map((o, idx) => (
              <FadeIn key={o.label} direction="up" delay={idx * 0.08}>
                <div className="space-y-2 pr-4">
                  <div className="font-mono text-3xl sm:text-4xl font-extrabold text-primary-green tracking-tight">
                    {o.metric}
                  </div>
                  <h3 className="text-lg font-bold text-white">{o.label}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {o.detail}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Extra Section (e.g. Tailored Industry Verticals) */}
      {extraSection}

      {/* 5. Service FAQs + CTA */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 text-left">
              <FadeIn direction="up">
                <span className="inline-block font-mono text-xs font-semibold text-primary-green tracking-wider uppercase mb-3">
                  Common Questions
                </span>
                <h2 className="text-[clamp(1.875rem,1.35rem+2vw,2.75rem)] text-[#0F2D5C] leading-[1.08] tracking-[-0.02em] mb-4">
                  <span className="font-light">{service.title},</span>{" "}
                  <span className="font-bold">asked often.</span>
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                  Have a specific requirement in mind? Reach out and we will
                  walk you through the best approach for your business.
                </p>
                <div className="flex items-center gap-3 text-sm font-semibold text-[#0F2D5C]">
                  <CheckCircle2 className="w-4 h-4 text-primary-green shrink-0" />
                  <span>Free 30-minute consultation included</span>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200 text-left">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-base sm:text-[17px] font-bold text-[#0F2D5C]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-primary-green shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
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
        </div>
      </section>
    </div>
  );
}
