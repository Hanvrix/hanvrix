import Section, { SectionHeader } from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import {
  Target, Eye, Shield, Users2, CheckCircle2, ArrowRight, Layers, TrendingUp
} from "lucide-react";
import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import BreadcrumbHeader from "@/components/ui/BreadcrumbHeader";
import ParallaxAboutImage from "@/components/ui/ParallaxAboutImage";
import AboutValuesCards from "@/components/ui/AboutValuesCards";
import WhyPartnerSection from "@/components/ui/WhyPartnerSection";

export const metadata: Metadata = {
  title: "About Hanvrix | Top IT Company in Salem & Software Experts",
  description: "Learn about Hanvrix, the best software company in Salem. We provide specialized textile software and Salem IT services for global businesses in Tamil Nadu.",
};

export default function AboutPage() {
  const aboutCards = [
    {
      title: "Our Mission",
      description: "To provide businesses with the technical precision required to lead their industries in a digital-first economy, creating sustainable success.",
      icon: Target,
    },
    {
      title: "Our Vision",
      description: "To become the global benchmark for technical excellence, where business automation and human creativity converge for limitless scale.",
      icon: Eye,
    },
    {
      title: "Core Values",
      description: "We bridge the gap between technical features and business value. Every project is an ROI-driven infrastructure that is built to last.",
      icon: Shield,
    }
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* 1. Header / Intro */}
      <BreadcrumbHeader title="About Hanvrix" pageName="About Us" />

      {/* 2. Philosophy Section */}
      <Section light={true} className="!pt-6 md:!pt-8 lg:!pt-10 pb-12 lg:pb-16">
        <FadeIn>
          <div className="max-w-[1360px] mx-auto space-y-5 lg:space-y-6">
            {/* Full-Width Top Heading */}
            <div className="w-full text-left space-y-2.5">
              <div>
                <span className="inline-block text-xs sm:text-sm font-semibold text-primary-green tracking-wide">
                  About <span className="text-[#0F2D5C]">Hanvrix<span className="text-primary-green">.</span></span>
                </span>
                <div
                  aria-hidden="true"
                  className="h-[2.5px] w-24 rounded-full mt-1.5"
                  style={{
                    background: "linear-gradient(90deg, #15803D 0%, #16A34A 45%, transparent 100%)",
                    boxShadow: "0 0 8px rgba(22, 163, 74, 0.28)",
                  }}
                />
              </div>

              <h2 className="w-full text-[clamp(2.125rem,1.4rem+2.4vw,3.375rem)] text-[#0F2D5C] tracking-[-0.02em] leading-[1.08]">
                <span className="font-light">Crafting digital futures,</span>{" "}
                <span className="font-bold text-primary-green">
                  one project at a time.
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

              {/* Left Column: Editorial Typography & Value Points */}
              <div className="lg:col-span-7 text-left space-y-4">
                <p className="text-slate-600 text-[15px] sm:text-base font-normal leading-relaxed">
                  Hanvrix is a company based in Salem, Tamil Nadu, India, started with a vision to make business easier. We believe every business deserves the right support and solutions to grow.
                </p>
                <p className="text-slate-600 text-[15px] sm:text-base font-normal leading-relaxed">
                  We provide websites, software, business management solutions, and digital marketing to help businesses manage their work better, save time, and reach more customers.
                </p>
                <p className="text-slate-600 text-[15px] sm:text-base font-normal leading-relaxed">
                  Our goal is to understand business needs, create meaningful solutions, and build long-term relationships. We aim to become a trusted global company that helps businesses move forward.
                </p>

                {/* Key Highlights */}
                <div className="space-y-3.5 pt-2">
                  {[
                    {
                      text: "Solutions Designed Around Your Business Needs",
                      icon: <Target className="w-4 h-4 stroke-[1.8] text-primary-green" />,
                    },
                    {
                      text: "Simple Solutions for Better Business Management",
                      icon: <Layers className="w-4 h-4 stroke-[1.8] text-primary-green" />,
                    },
                    {
                      text: "Helping Businesses Save Time and Grow Better",
                      icon: <TrendingUp className="w-4 h-4 stroke-[1.8] text-primary-green" />,
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-primary-green/10 border border-primary-green/20 flex items-center justify-center shrink-0">
                        {item.icon}
                      </div>
                      <span className="text-slate-700 font-bold text-sm sm:text-base">{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* Editorial Core Pillars Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 mt-2 border-t border-slate-200/80">
                  {[
                    { num: "01", label: "Business Focused" },
                    { num: "02", label: "Practical Solutions" },
                    { num: "03", label: "Growth Driven" },
                  ].map((item) => (
                    <div
                      key={item.num}
                      className="group flex items-start gap-2.5 border-l-2 border-primary-green/40 hover:border-primary-green pl-3 py-1 transition-colors duration-300 cursor-default"
                    >
                      <span className="text-[11px] font-bold text-primary-green tracking-wider mt-0.5">
                        {item.num}
                      </span>
                      <span className="text-xs sm:text-[13px] font-bold text-[#0F2D5C] leading-snug group-hover:text-primary-green transition-colors duration-300">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Compact Editorial Image with Floating Quote */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <ParallaxAboutImage />
              </div>

            </div>
          </div>
        </FadeIn>

        {/* 3. Mission, Vision, Values — Architectural Scroll-Driven Grid */}
        <div className="mt-14 max-w-[1360px] mx-auto">
          <AboutValuesCards />
        </div>

        {/* 4. Why Partner With Us — Sticky Left + 6 Scrolling Editorial Items */}
        <WhyPartnerSection />

        {/* 5. What We Do — Hairline 3-Column Editorial Section */}
        <div className="mt-16 lg:mt-20 pt-6 max-w-[1360px] mx-auto">
          <FadeIn direction="up">
            <div className="text-left max-w-5xl mb-10 lg:mb-12">
              <div className="mb-3">
                <span className="inline-block text-xs sm:text-[13px] font-semibold text-primary-green tracking-wide">
                  What We Do
                </span>
                <div
                  aria-hidden="true"
                  className="h-[2.5px] w-24 rounded-full mt-1.5"
                  style={{
                    background: "linear-gradient(90deg, #15803D 0%, #16A34A 45%, transparent 100%)",
                    boxShadow: "0 0 8px rgba(22, 163, 74, 0.28)",
                  }}
                />
              </div>
              <h2 className="text-[clamp(1.75rem,1.25rem+1.6vw,2.625rem)] font-light text-[#0F2D5C] tracking-[-0.02em] leading-[1.16]">
                We help businesses work better,{" "}
                <span className="font-bold">reach more customers, and grow with confidence.</span>
              </h2>
            </div>
          </FadeIn>

          <div className="relative border-t border-slate-200/90 pt-8 lg:pt-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 text-left">
              {[
                {
                  title: "01. Build websites & business solutions",
                  desc: "We create professional websites, applications, and business software that make everyday work easier and help businesses serve their customers better.",
                },
                {
                  title: "02. Simplify business operations & management",
                  desc: "From managing daily activities to handling sales, stock, and other business needs, we provide simple solutions that help businesses stay organised and save time.",
                },
                {
                  title: "03. Help businesses grow online",
                  desc: "Through digital marketing, social media, and online strategies, we help businesses build their presence, connect with more customers, and discover new opportunities.",
                },
              ].map((item, idx) => (
                <FadeIn key={idx} direction="up" delay={idx * 0.08}>
                  <div className="relative">
                    {/* Small Dot Seated on the Top Hairline */}
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute -top-[35px] lg:-top-[43px] left-0 w-1.5 h-1.5 rounded-full bg-[#0F2D5C]"
                    />
                    <h3 className="text-xl sm:text-[22px] font-medium text-[#0F2D5C] leading-[1.3] tracking-tight mb-3">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13.5px] text-slate-500 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
