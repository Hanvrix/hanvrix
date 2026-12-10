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
import Button from "@/components/ui/Button";
import ServicesSlider from "@/components/ui/ServicesSlider";
import { FadeIn } from "@/components/ui/FadeIn";
import HeroNav from "@/components/HeroNav";
import { SocialLinks } from "@/components/ui/SocialLinks";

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
    { title: "Garments ERP", icon: <Shirt className="w-5 h-5 shrink-0" /> },
    { title: "Textile ERP", icon: <Layers className="w-5 h-5 shrink-0" /> },
    { title: "Custom ERP Solutions", icon: <Database className="w-5 h-5 shrink-0" /> },
    { title: "Inventory Management", icon: <Box className="w-5 h-5 shrink-0" /> },
    { title: "Billing Automation", icon: <FileText className="w-5 h-5 shrink-0" /> },
    { title: "AI Automation", icon: <Sparkles className="w-5 h-5 shrink-0" /> },
    { title: "Web Application Development", icon: <Code2 className="w-5 h-5 shrink-0" /> },
    { title: "Mobile App Development", icon: <Smartphone className="w-5 h-5 shrink-0" /> },
    { title: "E-Commerce Development", icon: <ShoppingCart className="w-5 h-5 shrink-0" /> },
    { title: "CRM Solutions", icon: <Users className="w-5 h-5 shrink-0" /> },
    { title: "Digital Marketing", icon: <Megaphone className="w-5 h-5 shrink-0" /> },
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
      
      {/* 1. HERO SECTION — Full Width Hero with heroBG.png Background */}
      <section 
        className="relative w-full bg-[#0B0F17] overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/heroBG.png')" }}
      >
        {/* Subtle Dark Overlay for contrast & text legibility */}
        <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>

        {/* Ambient Glow, Animated Tech Grid & Bottom Fade */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-grid-bg absolute inset-0"></div>
          <div className="hero-orb-1 absolute -top-32 -right-32 w-[650px] h-[650px] bg-primary-green/15 blur-[160px] rounded-full"></div>
          <div className="hero-orb-2 absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-[#0F2D5C]/30 blur-[150px] rounded-full"></div>
          <div className="hero-orb-3 absolute top-1/2 left-1/2 w-[420px] h-[420px] bg-primary-green/10 blur-[140px] rounded-full"></div>
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#0B0F17]"></div>
        </div>

        {/* ─── EMBEDDED NAVBAR ─── */}
        <HeroNav />

        {/* ─── HERO CONTENT ─── */}
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pt-6 sm:pt-10 pb-6 md:pb-8 relative z-10 text-center">
          {/* Floating Air Pills around Centered Hero (Desktop) */}
          <div className="hidden lg:block pointer-events-none select-none">
            {[
              {
                label: "Digital Marketing",
                icon: <TrendingUp className="w-3.5 h-3.5 text-[#22C55E]" />,
                pos: "left-[2%] xl:left-[5%] top-[14%]",
                dy: [-8, 8, -8],
                dx: [-4, 4, -4],
                duration: 5.5,
              },
              {
                label: "Web Development",
                icon: <Globe className="w-3.5 h-3.5 text-[#22C55E]" />,
                pos: "right-[3%] xl:right-[6%] top-[18%]",
                dy: [8, -8, 8],
                dx: [4, -4, 4],
                duration: 6,
              },
              {
                label: "Mobile App",
                icon: <Smartphone className="w-3.5 h-3.5 text-[#22C55E]" />,
                pos: "left-[1%] xl:left-[3%] top-[48%]",
                dy: [-10, 6, -10],
                dx: [5, -3, 5],
                duration: 6.5,
              },
              {
                label: "Growth",
                icon: <Rocket className="w-3.5 h-3.5 text-[#22C55E]" />,
                pos: "right-[2%] xl:right-[5%] top-[54%]",
                dy: [-7, 9, -7],
                dx: [-5, 3, -5],
                duration: 5.8,
              },
              {
                label: "Proper Solution",
                icon: <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />,
                pos: "left-[4%] xl:left-[8%] bottom-[14%]",
                dy: [7, -7, 7],
                dx: [-3, 5, -3],
                duration: 6.2,
              },
            ].map((pill) => (
              <motion.div
                key={pill.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: 0.92,
                  scale: 1,
                  y: pill.dy,
                  x: pill.dx,
                }}
                transition={{
                  opacity: { duration: 0.6 },
                  scale: { duration: 0.6 },
                  y: { duration: pill.duration, repeat: Infinity, ease: "easeInOut" },
                  x: { duration: pill.duration * 1.2, repeat: Infinity, ease: "easeInOut" },
                }}
                className={`absolute ${pill.pos} z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-[#22C55E]/30 backdrop-blur-md shadow-[0_8px_28px_rgba(22,163,74,0.14)]`}
              >
                <span className="p-1 rounded-full bg-[#16A34A]/20">{pill.icon}</span>
                <span className="text-xs font-bold text-gray-100 tracking-wide whitespace-nowrap">
                  {pill.label}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto flex flex-col items-center space-y-6 relative z-10">
            {/* Top Badge & Ticker Dots */}
            <FadeIn direction="up">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#0F2419]/80 border border-primary-green/30 backdrop-blur-md">
                <Zap className="w-3.5 h-3.5 text-primary-green fill-primary-green animate-pulse" />
                <span className="text-gray-200 uppercase tracking-widest text-[12px] font-semibold">Every Day Is Yours</span>
                <div className="hidden sm:flex items-center gap-1.5 ml-2 border-l border-white/10 pl-3">
                  {headlines.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentHeadline(idx)}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        currentHeadline === idx ? "w-5 bg-primary-green" : "w-1.5 bg-white/20 hover:bg-white/40"
                      }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Rotating Main Headline */}
            <FadeIn direction="up" delay={0.1} className="w-full">
              <div className="min-h-[120px] sm:min-h-[160px] lg:min-h-[190px] flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={currentHeadline}
                    initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[32px] sm:text-5xl lg:text-[54px] xl:text-[62px] font-black text-white tracking-tight leading-[1.08] text-center"
                  >
                    {headlines[currentHeadline].line1}{" "}
                    <br />
                    <span className="relative inline-block text-[#22C55E] font-handwriting text-[34px] sm:text-5xl lg:text-[56px] xl:text-[64px] font-normal leading-none pb-2">
                      {headlines[currentHeadline].highlight}
                      <svg
                        viewBox="0 0 220 16"
                        fill="none"
                        aria-hidden="true"
                        className="w-full h-3 sm:h-3.5 mt-0.5 block"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M 4 12 Q 110 1 216 11 Q 110 6 4 12 Z"
                          fill="#22C55E"
                        />
                      </svg>
                    </span>
                  </motion.h1>
                </AnimatePresence>
              </div>
            </FadeIn>

            {/* Subtitle Paragraph */}
            <FadeIn direction="up" delay={0.2}>
              <p className="text-gray-300 text-sm sm:text-base lg:text-[17px] max-w-[780px] mx-auto leading-relaxed font-normal text-center">
                Hanvrix helps businesses grow with custom software, websites, mobile apps, ERP solutions, and digital marketing services designed to make everyday business easier.
              </p>
            </FadeIn>

            {/* 4 Core Services Strip */}
            <FadeIn direction="up" delay={0.3} className="w-full">
              <div className="pt-2 mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-0 sm:divide-x sm:divide-white/10 max-w-3xl">
                {[
                  { label: "Web Development", icon: <Globe className="w-4 h-4 text-primary-green shrink-0" /> },
                  { label: "Custom Software", icon: <Code2 className="w-4 h-4 text-primary-green shrink-0" /> },
                  { label: "Digital Marketing", icon: <TrendingUp className="w-4 h-4 text-primary-green shrink-0" /> },
                  { label: "ERP & SaaS Solutions", icon: <Cloud className="w-4 h-4 text-primary-green shrink-0" /> },
                ].map((svc, idx) => (
                  <Link
                    key={idx}
                    href="/services"
                    className="flex items-center justify-center gap-2.5 group px-2 sm:px-3"
                  >
                    <span className="p-2 rounded-full bg-primary-green/10 border border-primary-green/25 group-hover:bg-primary-green/20 transition-colors shrink-0">
                      {svc.icon}
                    </span>
                    <span className="text-xs font-semibold text-gray-200 group-hover:text-white leading-snug transition-colors text-left">
                      {svc.label}
                    </span>
                  </Link>
                ))}
              </div>
            </FadeIn>

            {/* CTA Buttons */}
            <FadeIn direction="up" delay={0.4}>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Link href="/contact">
                  <Button variant="primary" showArrow={true} className="px-7 py-3.5 text-sm sm:text-base font-bold rounded-full shadow-[0_8px_25px_rgba(22,163,74,0.35)]">
                    Book Free Consultation
                  </Button>
                </Link>
                <Link href="/services" className="group flex items-center space-x-2.5 px-7 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/25 text-white font-bold text-sm sm:text-base transition-all backdrop-blur-sm">
                  <span>Our Services</span>
                  <ArrowRight className="w-4 h-4 text-primary-green group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* Bottom Content: Row 1 Social Links, Row 2 Scroll to Explore */}
          <div className="mt-8 pt-4 space-y-6">
            {/* Row 1: Social Links */}
            <FadeIn direction="up" delay={0.5} className="flex items-center justify-center">
              <SocialLinks />
            </FadeIn>

            {/* Row 2: Centered Scroll to Explore Widget */}
            <FadeIn direction="up" delay={0.6} className="flex items-center justify-center pt-2">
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

      {/* 2. OUR PROCESS (WORKING PROCESS ZIGZAG FLOWCHART SECTION) */}
      <section className="py-20 lg:py-28 bg-white relative overflow-hidden border-t border-slate-100 min-h-[900px] flex items-center">
        <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Left Vertical Rotated Title Banner — Centered Vertically */}
          <div className="hidden xl:flex absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 items-center justify-center">
            <h2 className="text-4xl sm:text-5xl lg:text-5xl font-black uppercase tracking-wider [writing-mode:vertical-rl] rotate-180 select-none">
              <span className="text-[#0F2D5C]">OUR </span>
              <span className="text-primary-green">PROCESS</span>
            </h2>
          </div>

          {/* Mobile/Tablet Top Heading */}
          <div className="xl:hidden text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#DCFCE7] text-primary-green-dark font-bold text-xs uppercase tracking-wider mb-3">
              OUR PROCESS
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F2D5C] tracking-tight">
              Seamless 5-Step Development Flow
            </h2>
          </div>

          {/* Zigzag Snake Flowchart Grid */}
          <div className="xl:ml-36 max-w-[1100px] mx-auto space-y-12 lg:space-y-16 relative">
            
            {steps.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div key={idx} className="relative">

                  {/* Step Card — scroll-triggered, slides in from alternating sides */}
                  <FadeIn
                    direction={isEven ? "right" : "left"}
                    delay={0.1}
                  >
                    <div className={`flex flex-col sm:flex-row items-start gap-6 max-w-[540px] ${isEven ? 'mr-auto' : 'ml-auto'}`}>

                      {/* Round Soft-Green Icon Circle */}
                      <div className="relative shrink-0">
                        <div className="w-24 h-24 rounded-full bg-[#EBF7EE] border border-primary-green/20 flex items-center justify-center shadow-xs">
                          {item.icon}
                        </div>
                      </div>

                      {/* Step Content Block */}
                      <div className="space-y-2 text-left">
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-[#EBF7EE] border border-primary-green/40 text-primary-green font-extrabold text-sm flex items-center justify-center shrink-0">
                            {item.num}
                          </span>
                          <h3 className="text-2xl font-extrabold text-[#0F2D5C]">
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed font-normal">
                          {item.desc}
                        </p>
                      </div>

                    </div>
                  </FadeIn>

                  {/* Arrow — draws itself after step appears */}
                  {idx < steps.length - 1 && (
                    <div
                      className="hidden xl:block absolute z-0 pointer-events-none"
                      style={{
                        top: isEven ? "85px" : "45px",
                        left: isEven ? "530px" : "auto",
                        right: isEven ? "auto" : "580px",
                        width: "380px",
                        height: "160px",
                      }}
                    >
                      <svg className="w-full h-full" viewBox="0 0 210 160" fill="none">
                        <defs>
                          <marker id={`arrowhead-green-${idx}`} markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                            <polygon points="0 0, 8 4, 0 8" fill="#16A34A" />
                          </marker>
                          <marker id={`dot-green-${idx}`} markerWidth="6" markerHeight="6" refX="3" refY="3">
                            <circle cx="3" cy="3" r="3" fill="#16A34A" />
                          </marker>
                        </defs>

                        <motion.path
                          d={
                            isEven
                              ? "M 10 10 H 270 A 20 20 0 0 1 280 30 V 100"
                              : "M 280 10 H 20 A 20 20 0 0 0 5 30 V 100"
                          }
                          stroke="#16A34A"
                          strokeWidth="2"
                          strokeDasharray="6 6"
                          fill="none"
                          markerStart={`url(#dot-green-${idx})`}
                          markerEnd={`url(#arrowhead-green-${idx})`}
                          initial={{ strokeDashoffset: 360, opacity: 0 }}
                          whileInView={{ strokeDashoffset: 0, opacity: 1 }}
                          viewport={{ once: true, margin: "-60px" }}
                          transition={{ duration: 0.7, ease: "easeInOut", delay: 0.2 }}
                        />
                      </svg>
                    </div>
                  )}

                </div>
              );
            })}

          </div>

        </div>
      </section>

      
      {/* 3. INFINITE MARQUEE STRIP — High-Tech Emerald Theme */}
      <div 
        className="marquee-container relative border-y border-primary-green/30 py-9 overflow-hidden select-none flex whitespace-nowrap bg-cover bg-center bg-no-repeat shadow-[0_0_30px_rgba(22,163,74,0.1)]"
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
              <div key={idx} className="flex items-center gap-3.5 text-white font-semibold tracking-wider uppercase select-none">
                <span className="p-2.5 rounded-xl bg-gradient-to-br from-primary-green/25 to-primary-green/10 border border-primary-green/40 text-primary-green shadow-xs backdrop-blur-md">
                  {item.icon}
                </span>
                <span className="drop-shadow-sm">{item.title}</span>
                <span className="w-2 h-2 rounded-full bg-primary-green/50 ml-8 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
              </div>
            ))}
          </div>
          <div className="animate-marquee flex gap-12 shrink-0 items-center pr-12" aria-hidden="true">
            {marqueeItems.map((item, idx) => (
              <div key={`dup-${idx}`} className="flex items-center gap-3.5 text-white font-semibold tracking-wider uppercase select-none">
                <span className="p-2.5 rounded-xl bg-gradient-to-br from-primary-green/25 to-primary-green/10 border border-primary-green/40 text-primary-green shadow-xs backdrop-blur-md">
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
        className="pt-4 pb-6 lg:pt-8 lg:pb-10 w-full relative overflow-hidden bg-cover bg-center bg-no-repeat border-y border-slate-200/60 isolate"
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

          <FadeIn direction="up">
            <ServicesSlider />
          </FadeIn>
        </div>
      </section>

      {/* 6. FAQ ACCORDION SECTION */}
      <section className="py-20 lg:py-28 bg-background border-t border-border-light/30">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
            {/* Left: Heading & Call */}
            <FadeIn direction="left" className="lg:col-span-1 lg:sticky lg:top-24">
              <div className="text-left">
                <span className="inline-flex items-center gap-2 text-brand-primary font-bold uppercase tracking-[2px] text-xs mb-3">
                  Our Solutions
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-brand-secondary tracking-tighter leading-tight">
                  Find answers to common questions
                </h2>
                
                <div className="mt-8 pt-6 border-t border-border-light flex flex-wrap items-center gap-6">
                  <a 
                    href="tel:+918838213390" 
                    className="inline-flex items-center gap-3 text-brand-secondary font-black text-xl hover:text-brand-primary transition-colors"
                  >
                    <span className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                      <Phone className="w-5 h-5" />
                    </span>
                    <span>+91 8838213390</span>
                  </a>

                  <a 
                    href="https://wa.me/918838213390" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all duration-300"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </FadeIn>

            {/* Right: Custom Accordion */}
            <div className="lg:col-span-2 space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <FadeIn key={index} direction="up" delay={index * 0.08}>
                    <div 
                      className={`bg-white rounded-[20px] border border-border-light transition-all duration-300 ${
                        isOpen ? "shadow-lg border-brand-primary" : "hover:border-brand-primary/50"
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="flex items-center justify-between w-full p-6 text-left font-bold text-brand-secondary text-lg cursor-pointer"
                      >
                        <span className="pr-4">{faq.q}</span>
                        <ChevronDown className={`w-5 h-5 text-brand-primary transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`} />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="p-6 pt-0 text-text-secondary text-[15px] leading-relaxed font-medium">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA BANNER SECTION — Reduced Padding & Filled Background */}
      <section className="py-10 lg:py-14 bg-[#090D16] relative overflow-hidden text-center border-t border-slate-800/60">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 pointer-events-none"></div>

        {/* Ambient Glowing Orbs */}
        <div className="hero-orb-1 absolute -top-24 -left-24 w-80 h-80 bg-primary-green/20 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="hero-orb-2 absolute -bottom-24 -right-24 w-80 h-80 bg-emerald-500/15 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 space-y-6">
          <FadeIn direction="up">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-primary-green animate-pulse"></span>
              <span className="text-gray-300 uppercase tracking-widest text-[11px] font-bold">24/7 Dedicated Technical Support</span>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Ready to Accelerate Your <span className="text-primary-green font-handwriting text-4xl sm:text-5xl lg:text-6xl font-normal">Digital Growth?</span>
            </h2>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto font-medium">
              Have a project in mind or need expert technical guidance? Our engineering support team is ready to assist you.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.3}>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link href="/contact">
                <Button variant="white" showArrow={true} className="px-8 py-3.5 text-base font-bold rounded-xl shadow-lg">
                  Contact Us Now
                </Button>
              </Link>
              <a href="tel:+918838213390" className="inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-base transition-all backdrop-blur-sm">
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
