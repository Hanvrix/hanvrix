"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2, Code2, Layers, Zap, Shield, Smartphone, 
  ArrowRight, ArrowDown, Cpu, ChevronDown, Phone,
  Shirt, Database, Box, FileText, Sparkles, ShoppingCart, Users, Megaphone, Target,
  Coffee, ClipboardCheck, SearchCheck, Rocket, Globe, TrendingUp, Cloud
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import ServicesSlider from "@/components/ui/ServicesSlider";
import { FadeIn } from "@/components/ui/FadeIn";
import HeroNav from "@/components/HeroNav";
import { SocialLinks } from "@/components/ui/SocialLinks";
import HeroPhoneShowcase from "@/components/ui/HeroPhoneShowcase";
import HeroGridBg from "@/components/ui/HeroGridBg";
import OurProcessSection from "@/components/ui/OurProcessSection";
import ParallaxAboutImage from "@/components/ui/ParallaxAboutImage";
import ScrollTextReveal from "@/components/ui/ScrollTextReveal";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const headlines = [
    {
      line1: "Turn Your Dreams into",
      highlight: "Digital Reality."
    },
    {
      line1: "Run Your Business",
      highlight: "from Anywhere."
    },
    {
      line1: "Wake Up. It's Time to",
      highlight: "Take Your Business Online."
    }
  ];

  const [currentHeadline, setCurrentHeadline] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeadline((prev) => (prev + 1) % headlines.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [headlines.length]);

  const chooseCards = [
    {
      title: "Unique",
      desc: "Every business is different, so we create solutions tailored to your needs instead of using one-size-fits-all templates.",
      icon: <Layers className="w-5 h-5 text-primary-green" />
    },
    {
      title: "Different",
      desc: "We focus on understanding your business first, then build software that solves real problems and supports long-term growth.",
      icon: <Cpu className="w-5 h-5 text-primary-green" />
    },
    {
      title: "Fast Delivery",
      desc: "Our streamlined development process helps us deliver high-quality solutions quickly without compromising on performance or reliability.",
      icon: <Zap className="w-5 h-5 text-primary-green" />
    },
    {
      title: "Dedicated Support",
      desc: "We're always here when you need us. From implementation to ongoing support, our team is committed to your success.",
      icon: <Shield className="w-5 h-5 text-primary-green" />
    }
  ];

  const marqueeItems = [
    { title: "Web Application Development", icon: <Code2 className="w-5 h-5 shrink-0" /> },
    { title: "Mobile App Development", icon: <Smartphone className="w-5 h-5 shrink-0" /> },
    { title: "Digital Marketing", icon: <Megaphone className="w-5 h-5 shrink-0" /> },
    { title: "Garments ERP", icon: <Shirt className="w-5 h-5 shrink-0" /> },
    { title: "Textile ERP", icon: <Layers className="w-5 h-5 shrink-0" /> },
    { title: "Custom ERP Solutions", icon: <Database className="w-5 h-5 shrink-0" /> },
    { title: "Inventory Management", icon: <Box className="w-5 h-5 shrink-0" /> },
    { title: "Billing Automation", icon: <FileText className="w-5 h-5 shrink-0" /> },
    { title: "AI Automation", icon: <Sparkles className="w-5 h-5 shrink-0" /> },    
    { title: "E-Commerce Development", icon: <ShoppingCart className="w-5 h-5 shrink-0" /> },
    { title: "CRM Solutions", icon: <Users className="w-5 h-5 shrink-0" /> },   
    { title: "Google & Meta Ads", icon: <Target className="w-5 h-5 shrink-0" /> },
  ];

  const steps = [
    {
      num: "01",
      title: "Meet Up",
      desc: "Every successful project starts with a conversation. We take the time to understand your business, your goals, and the challenges you face. This helps us create the right strategy and build a solution that truly fits your needs.",
      icon: <Coffee className="w-9 h-9 text-primary-green" />
    },
    {
      num: "02",
      title: "Plan",
      desc: "We carefully understand your requirements and create a clear plan for your project. Whether it's a website, mobile app, ERP system, e-commerce platform, or digital marketing solution, every detail is planned before development begins.",
      icon: <ClipboardCheck className="w-9 h-9 text-primary-green" />
    },
    {
      num: "03",
      title: "Development",
      desc: "Once the plan is finalized, our development team starts building your solution using the latest technologies. Every feature is carefully developed, tested, and optimized to ensure high performance, security, and reliability.",
      icon: <Code2 className="w-9 h-9 text-primary-green" />
    },
    {
      num: "04",
      title: "Testing",
      desc: "Before delivery, every feature is carefully tested to ensure everything works smoothly. We check performance, security, and usability to deliver a reliable, high-quality solution.",
      icon: <SearchCheck className="w-9 h-9 text-primary-green" />
    },
    {
      num: "05",
      title: "Launch",
      desc: "Once everything is approved, we launch your project with confidence. We ensure a smooth deployment and provide the support you need to help your business succeed from day one.",
      icon: <Rocket className="w-9 h-9 text-primary-green" />
    }
  ];

  const faqs = [
    {
      q: "How can AI and software solutions improve my business operations?",
      a: "AI and modern software solutions can automate repetitive tasks, streamline workflows, and provide valuable insights from your business data. This helps reduce manual work, improve productivity, and support smarter decision-making for long-term growth."
    },
    {
      q: "What types of businesses do you work with?",
      a: "We work with textile mills, retail brands, agriculture distributors, and startups looking to implement cloud ERP systems, custom web dashboards, or mobile applications."
    },
    {
      q: "Can you build a complete digital solution for my business?",
      a: "Yes, we provide end-to-end digital solutions including web development, mobile app development, custom software, AI integration, digital marketing, and branding to support your entire business ecosystem."
    },
    {
      q: "How do you ensure the quality of your software solutions?",
      a: "Our development process includes detailed planning, modern development practices, continuous testing, and post-deployment reviews to deliver high-fidelity platforms."
    },
    {
      q: "What support do you provide after the project is completed?",
      a: "We offer ongoing technical support, system maintenance, updates, and improvements to ensure your digital platforms continue to run smoothly and adapt to future business needs."
    }
  ];

  return (
    <div className="bg-background overflow-hidden">
      
      {/* 1. HERO SECTION — Sleek Dark Vertical-Rectangle Grid Background */}
      <section className="relative w-full bg-[#060807] overflow-hidden">
        {/* Separate Vertical-Rectangle Grid & Organic Fade Background */}
        <HeroGridBg />

        {/* ─── EMBEDDED NAVBAR ─── */}
        <HeroNav />

        {/* ─── HERO CONTENT ─── */}
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pt-6 sm:pt-10 pb-8 md:pb-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column (Content Maintained + Reference UI) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Top Badge & Ticker Dots */}
              <FadeIn direction="up">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/[0.04] border border-primary-green/30 backdrop-blur-md">
                  <Zap className="w-3.5 h-3.5 text-[#22C55E] fill-[#22C55E] animate-pulse" />
                  <span className="text-gray-200 uppercase tracking-widest text-[11px] font-semibold">
                    Every Day Is Yours
                  </span>
                  <div className="hidden sm:flex items-center gap-1.5 ml-2 border-l border-white/10 pl-3">
                    {headlines.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentHeadline(idx)}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          currentHeadline === idx
                            ? "w-5 bg-[#22C55E]"
                            : "w-1.5 bg-white/20 hover:bg-white/40"
                        }`}
                        aria-label={`Slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Rotating Main Headline with Clockwise Pen-Drawn Circle */}
              <FadeIn direction="up" delay={0.1}>
                <div className="min-h-[140px] sm:min-h-[175px] lg:min-h-[195px] flex items-center overflow-visible">
                  <AnimatePresence mode="wait">
                    <motion.h1
                      key={currentHeadline}
                      initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="text-[32px] sm:text-5xl lg:text-[52px] xl:text-[58px] font-black text-white tracking-tight leading-[1.12]"
                    >
                      {headlines[currentHeadline].line1}{" "}
                      <br />
                      <span className="relative inline-block text-[#22C55E] pb-2">
                        {headlines[currentHeadline].highlight}
                        <svg
                          viewBox="0 0 240 16"
                          fill="none"
                          aria-hidden="true"
                          className="w-full h-3 sm:h-3.5 mt-0.5 block overflow-visible"
                          preserveAspectRatio="none"
                        >
                          <motion.path
                            d="M 4 12 Q 120 1 236 11"
                            stroke="#22C55E"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            fill="none"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{
                              pathLength: { duration: 0.65, delay: 0.35, ease: "easeInOut" },
                              opacity: { duration: 0.15, delay: 0.35 },
                            }}
                          />
                        </svg>
                      </span>
                    </motion.h1>
                  </AnimatePresence>
                </div>
              </FadeIn>

              {/* Subtitle Paragraph */}
              <FadeIn direction="up" delay={0.2}>
                <p className="text-gray-400 text-sm sm:text-base lg:text-[17px] max-w-xl leading-relaxed font-normal">
                  Hanvrix helps businesses grow with custom software, websites, mobile apps, ERP solutions, and digital marketing services designed to make everyday business easier.
                </p>
              </FadeIn>

              {/* 4 Core Services Clean Divided Strip */}
              <FadeIn direction="up" delay={0.3}>
                <div className="pt-2 grid grid-cols-2 sm:inline-grid sm:grid-cols-4 gap-4 sm:gap-0 sm:divide-x sm:divide-white/15">
                  {[
                    { line1: "Web", line2: "Development", icon: <Globe className="w-7 h-7 text-[#22C55E] stroke-[1.7]" /> },
                    { line1: "Custom", line2: "Software", icon: <Code2 className="w-7 h-7 text-[#22C55E] stroke-[1.7]" /> },
                    { line1: "Digital", line2: "Marketing", icon: <TrendingUp className="w-7 h-7 text-[#22C55E] stroke-[1.7]" /> },
                    { line1: "ERP & SaaS", line2: "Solutions", icon: <Cloud className="w-7 h-7 text-[#22C55E] stroke-[1.7]" /> },
                  ].map((svc, idx) => (
                    <Link
                      key={idx}
                      href="/services"
                      className={`flex items-center gap-3 group ${idx > 0 ? "sm:pl-5" : ""} ${idx < 3 ? "sm:pr-5" : ""}`}
                    >
                      <span className="shrink-0 group-hover:scale-110 transition-transform duration-300">
                        {svc.icon}
                      </span>
                      <span className="text-xs sm:text-[13px] font-medium text-gray-200 group-hover:text-white leading-tight transition-colors">
                        {svc.line1} <br />
                        {svc.line2}
                      </span>
                    </Link>
                  ))}
                </div>
              </FadeIn>

              {/* CTA Buttons */}
              <FadeIn direction="up" delay={0.4}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#060807] font-extrabold text-xs sm:text-sm shadow-[0_8px_24px_rgba(34,197,94,0.28)] transition-all duration-300 hover:scale-[1.02]"
                  >
                    <span>Book Free Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-white font-bold text-xs sm:text-sm transition-all"
                  >
                    <span>Our Services</span>
                  </Link>
                </div>
              </FadeIn>

              {/* Trust Info + Social Links */}
              <FadeIn direction="up" delay={0.5}>
                <div className="pt-2 space-y-4">
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                    <span>
                      <span className="text-[#22C55E] font-bold">Complete Business Solutions</span> for smarter work & faster growth
                    </span>
                  </div>
                  <SocialLinks />
                </div>
              </FadeIn>
            </div>

            {/* Right Column: Separate Phone Service Showcase */}
            <div className="lg:col-span-5">
              <FadeIn direction="left" delay={0.25}>
                <HeroPhoneShowcase />
              </FadeIn>
            </div>
          </div>

          {/* Centered Scroll to Explore Widget */}
          <div className="mt-8 pt-2">
            <FadeIn direction="up" delay={0.6} className="flex items-center justify-center">
              <button
                onClick={() => {
                  window.scrollTo({
                    top: window.innerHeight * 0.88,
                    behavior: "smooth"
                  });
                }}
                className="group flex items-center gap-3 cursor-pointer opacity-90 hover:opacity-100 transition-opacity"
              >
                <div className="flex flex-col items-center">
                  {/* Animated Mouse Pill Icon */}
                  <div className="w-5 h-8 border-2 border-white/40 group-hover:border-primary-green rounded-full flex justify-center p-1 transition-colors">
                    <motion.div
                      animate={{ y: [0, 8, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="w-1 h-1.5 bg-primary-green rounded-full"
                    />
                  </div>
                  {/* Bouncing Arrow Down */}
                  <motion.div
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                    className="mt-0.5 text-white/60 group-hover:text-primary-green transition-colors"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </motion.div>
                </div>

                <span className="text-xs font-semibold text-gray-300 group-hover:text-white uppercase tracking-wider transition-colors">
                  Scroll to <span className="text-primary-green font-bold">Explore</span>
                </span>
              </button>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ABOUT HANVRIX SECTION */}
      <section className="py-8 lg:py-12 bg-white relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 lg:space-y-10">
          {/* Full-Width Editorial Heading */}
          <FadeIn direction="up" delay={0.05}>
            <div className="w-full text-left space-y-3">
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

              <h2 className="w-full text-3xl sm:text-5xl lg:text-[54px] xl:text-[60px] text-[#0F2D5C] tracking-tight leading-[1.12]">
                <span className="font-black">Making Your Business Better,</span>{" "}
                <span className="font-normal text-primary-green">Every Day.</span>
              </h2>

              <p className="w-full text-base sm:text-lg lg:text-xl font-bold text-[#0F2D5C] leading-snug">
                Our goal is simple — understand your business, solve your problems, save your time, and help you grow.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: Smaller Editorial Image with Scroll Parallax & Floating Quote */}
            <div className="lg:col-span-4 relative">
              <ParallaxAboutImage />
            </div>

            {/* Right: Clean Editorial About Content */}
            <div className="lg:col-span-8 text-left">
              <FadeIn direction="left" delay={0.1}>
                <div className="space-y-4 max-w-3xl">
                  <div className="space-y-3.5 text-slate-600 text-sm sm:text-[18px] leading-relaxed font-normal">
                    <p>
                      Hanvrix is a technology and digital solutions company based in Salem, Tamil Nadu, India. We started with a simple idea — to help businesses solve their problems, improve their daily work, and grow with the right technology.
                    </p>
                    <p>
                      We believe that every business, whether small or large, deserves simple and useful technology. Many businesses still spend too much time on manual work, managing daily operations, and finding new customers. Our goal is to make these things easier through practical technology solutions.
                    </p>
                    <p>
                      At Hanvrix, we see every business challenge as an opportunity to create something better. We are here to support businesses at every stage of their growth — from getting started online to managing and improving their entire business.
                    </p>
                    <p className="font-bold text-[#0F2D5C]">Your Business. Our Technology. A Better Future.</p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR PROCESS (SCROLL-DRIVEN MOTION TIMELINE) */}
      <OurProcessSection steps={steps} />

      
      {/* 3. INFINITE MARQUEE STRIP — High-Tech Emerald Theme */}
      <div 
        className="marquee-container relative border-y border-primary-green/30 py-4 sm:py-5 overflow-hidden select-none flex whitespace-nowrap bg-cover bg-center bg-no-repeat shadow-[0_0_30px_rgba(22,163,74,0.1)]"
        style={{ backgroundImage: "url('/images/heroBG.png')" }}
      >
        {/* Dark Emerald Glow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061A14]/95 via-[#0B2E23]/85 to-[#061A14]/95 pointer-events-none"></div>

        {/* Cyber Tech Dot Matrix Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:20px_20px] opacity-15 pointer-events-none"></div>

        {/* Ambient Pulsing Glow Orbs */}
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary-green/25 blur-3xl rounded-full pointer-events-none animate-pulse"></div>
        <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-primary-green/25 blur-3xl rounded-full pointer-events-none"></div>

        {/* Marquee Content */}
        <div className="relative z-10 flex w-full">
          <div className="animate-marquee flex gap-12 shrink-0 items-center pr-12">
            {marqueeItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 text-white text-sm font-semibold tracking-wider uppercase select-none">
                <span className="p-2 rounded-lg bg-gradient-to-br from-primary-green/25 to-primary-green/10 border border-primary-green/40 text-primary-green shadow-xs backdrop-blur-md">
                  {item.icon}
                </span>
                <span className="drop-shadow-sm">{item.title}</span>
                <span className="w-2 h-2 rounded-full bg-primary-green/50 ml-8 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
              </div>
            ))}
          </div>
          <div className="animate-marquee flex gap-12 shrink-0 items-center pr-12" aria-hidden="true">
            {marqueeItems.map((item, idx) => (
              <div key={`dup-${idx}`} className="flex items-center gap-3 text-white text-sm font-semibold tracking-wider uppercase select-none">
                <span className="p-2 rounded-lg bg-gradient-to-br from-primary-green/25 to-primary-green/10 border border-primary-green/40 text-primary-green shadow-xs backdrop-blur-md">
                  {item.icon}
                </span>
                <span className="drop-shadow-sm">{item.title}</span>
                <span className="w-2 h-2 rounded-full bg-primary-green/50 ml-8 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. SERVICES (WHAT WE DO — FULL WIDTH WARM PARCHMENT PAPER SECTION) */}
      <section 
        className="py-12 lg:py-16 w-full relative overflow-hidden bg-cover bg-center bg-no-repeat border-y border-slate-200/60 isolate"
        style={{ backgroundImage: "url('/images/paper-texture.png')" }}
      >
        <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Left Vertical Rotated Title Banner — Exact Straight-Line Alignment with OUR PROCESS */}
          <div className="hidden xl:flex absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 items-center justify-center">
            <h2 className="text-4xl sm:text-5xl lg:text-5xl font-black uppercase tracking-wider [writing-mode:vertical-rl] rotate-180 select-none">
              <span className="text-[#0F2D5C]">WHAT WE </span>
              <span className="text-primary-green">DO</span>
            </h2>
          </div>

          {/* Intro Content Above Services Grid — Scroll Gray-to-Navy Reveal */}
          <div className="max-w-[1240px] xl:ml-32 mx-auto px-4 sm:px-8 pb-10 text-left">
            <ScrollTextReveal
              text="At Hanvrix, we help businesses across Salem and Tamil Nadu build a strong foundation with the right technology, smart software solutions, and effective digital marketing. From simplifying daily operations to reaching more customers, we help businesses work better and grow faster."
              className="w-full text-xl sm:text-2xl lg:text-[26px] xl:text-[28px] leading-[1.45] font-semibold tracking-tight"
            />
          </div>

          <FadeIn direction="up">
            <ServicesSlider />
          </FadeIn>
        </div>
      </section>

      {/* 6. INDUSTRIES WE SERVE SECTION */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="up">
            <div className="text-left max-w-5xl mb-10 lg:mb-12">
              <div className="mb-3">
                <span className="inline-block text-xs sm:text-[13px] font-semibold text-primary-blue tracking-wide">
                  Industries We Serve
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
              <h2 className="text-2xl sm:text-3xl lg:text-[38px] xl:text-[42px] font-normal text-[#0F2D5C] tracking-tight leading-[1.24]">
                Empowering businesses across industries with website and software development &amp; digital marketing solutions
              </h2>
            </div>
          </FadeIn>

          {/* Horizontal Hairline + 4-Column Editorial Grid */}
          <div className="relative border-t border-slate-200/90 pt-8 lg:pt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 text-left">
              {[
                {
                  title: "Textiles & Apparel",
                  icon: <Layers className="w-5 h-5 stroke-[1.7] text-primary-green shrink-0" />,
                  desc: "Custom Textile ERP, yarn-to-fabric production tracking, loom monitoring, and digital solutions built for spinning, weaving, and dyeing units.",
                },
                {
                  title: "Garments",
                  icon: <Shirt className="w-5 h-5 stroke-[1.7] text-primary-green shrink-0" />,
                  desc: "End-to-end garment manufacturing software covering cutting, stitching, finishing, order management, and real-time factory floor tracking.",
                },
                {
                  title: "Startups & Small Businesses",
                  icon: <Rocket className="w-5 h-5 stroke-[1.7] text-primary-green shrink-0" />,
                  desc: "Helping startups and small businesses build strong online foundations with scalable websites, software, and growth-focused digital marketing.",
                },
                {
                  title: "E-Commerce & Retail Brands",
                  icon: <ShoppingCart className="w-5 h-5 stroke-[1.7] text-primary-green shrink-0" />,
                  desc: "High-converting e-commerce websites, SEO, and paid marketing solutions designed to increase traffic, sales, and customer retention.",
                },
              ].map((item, idx) => (
                <FadeIn key={idx} direction="up" delay={idx * 0.08}>
                  <div className="relative">
                    {/* Small Dot Seated on the Top Hairline */}
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute -top-[43px] left-0 w-1.5 h-1.5 rounded-full bg-[#0F2D5C]"
                    />
                    <div className="flex items-center gap-2.5 mb-3">
                      {item.icon}
                      <h3 className="text-xl sm:text-[21px] font-medium text-[#0F2D5C] leading-[1.3] tracking-tight">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-[13.5px] text-slate-500 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA BANNER SECTION */}
      <section className="py-8 lg:py-10 bg-[#090D16] relative overflow-hidden text-center border-t border-slate-800/60">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 pointer-events-none"></div>

        {/* Ambient Glowing Orbs */}
        <div className="hero-orb-1 absolute -top-24 -left-24 w-80 h-80 bg-primary-green/20 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="hero-orb-2 absolute -bottom-24 -right-24 w-80 h-80 bg-emerald-500/15 blur-[100px] rounded-full pointer-events-none"></div>

        {/* Left Side Handwriting Accent */}
        <div
          aria-hidden="true"
          className="hidden lg:flex flex-col items-start absolute left-8 xl:left-16 top-1/2 -translate-y-1/2 -rotate-6 select-none pointer-events-none z-10 text-left"
        >
          <span className="font-handwriting text-xl xl:text-2xl text-white/85 leading-tight">
            Better Websites,
          </span>
          <span className="font-handwriting text-xl xl:text-2xl text-primary-green leading-tight pl-3">
            Strong Business.
          </span>
        </div>

        {/* Left Side Handwriting Accent */}
        <div
          aria-hidden="true"
          className="hidden lg:flex flex-col items-start absolute left-8 xl:left-16 top-1/2 -translate-y-1/2 -rotate-6 select-none pointer-events-none z-10 text-left"
        >
          <span className="font-handwriting text-xl xl:text-2xl text-white/85 leading-tight">
            Better Websites,
          </span>
          <span className="font-handwriting text-xl xl:text-2xl text-primary-green leading-tight pl-3">
            Strong Business.
          </span>
        </div>
        
        <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10 space-y-3">
          <FadeIn direction="up">
            {/* Top Eyebrow */}
            <span className="inline-block text-xs font-semibold text-primary-green tracking-widest uppercase">
              24/7 Dedicated Technical Support
            </span>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] text-white tracking-tight leading-[1.15]">
              <span className="font-black">Ready to Accelerate Your</span>{" "}
              <span className="text-primary-green font-normal">Digital Growth?</span>
            </h2>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto font-normal leading-relaxed">
              Have a project in mind or need expert technical guidance? Our engineering support team is ready to assist you.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.3}>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
              <Link href="/contact">
                <Button variant="white" showArrow={true} className="!h-[44px] !py-0.5 !pl-5 !pr-1 text-sm font-bold rounded-xl shadow-lg">
                  Contact Us Now
                </Button>
              </Link>
              <a href="tel:+918838213390" className="inline-flex items-center space-x-2 h-[44px] px-5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-sm transition-all backdrop-blur-sm">
                <Phone className="w-4 h-4 text-primary-green" />
                <span>+91 88382 13390</span>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
