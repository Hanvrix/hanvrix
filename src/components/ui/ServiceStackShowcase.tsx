"use client";

import { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Globe,
  Smartphone,
  Code2,
  TrendingUp,
  Layers,
  Headphones,
  ArrowUpRight,
  Check,
  LucideIcon,
} from "lucide-react";

interface ServiceDetail {
  label: string;
  detail: string;
}

interface ServiceItem {
  num: string;
  title: string;
  description: string;
  idealFor: string;
  details: ServiceDetail[];
  icon: LucideIcon;
  image: string;
  href: string;
}

const CORE_SERVICES: ServiceItem[] = [
  {
    num: "01",
    title: "Website / Interactive",
    description:
      "We design and engineer fast, responsive, and conversion-focused websites tailored to your brand. Every page is structured for clarity, mobile usability, and strong search visibility so visitors turn into real business inquiries.",
    idealFor: "Startups, Growing Businesses & Enterprise Brands",
    details: [
      {
        label: "Custom UI & Brand Architecture",
        detail: "Clean layouts crafted around your brand identity and customer journey.",
      },
      {
        label: "Modern Next.js Performance",
        detail: "Ultra-fast page loads, smooth navigation, and mobile-first responsiveness.",
      },
      {
        label: "SEO & Conversion Readiness",
        detail: "Built-in technical SEO, structured metadata, and clear inquiry funnels.",
      },
      {
        label: "Scalable & Easy to Maintain",
        detail: "Clean codebase ready for future pages, integrations, and product growth.",
      },
    ],
    icon: Globe,
    image: "/images/service_images/Modern Web Development Workspace.png",
    href: "/contact",
  },
  {
    num: "02",
    title: "Digital Marketing & SEO",
    description:
      "We help businesses build a strong online presence, rank higher on search engines, and attract qualified leads consistently. From local SEO to performance campaigns, every strategy is focused on measurable business growth.",
    idealFor: "Local Businesses, D2C Brands & B2B Companies",
    details: [
      {
        label: "Search Engine Optimization",
        detail: "On-page, technical, and local SEO to capture high-intent search traffic.",
      },
      {
        label: "Targeted Lead Generation",
        detail: "Google Ads, social campaigns, and landing pages built for ROI.",
      },
      {
        label: "Social & Brand Positioning",
        detail: "Consistent digital storytelling that builds trust with your audience.",
      },
      {
        label: "Analytics & Conversion Tracking",
        detail: "Transparent reporting on traffic, leads, and campaign performance.",
      },
    ],
    icon: TrendingUp,
    image: "/images/service_images/Digital Marketing SEO Analytics.png",
    href: "/contact",
  },
  {
    num: "03",
    title: "Mobile App Development",
    description:
      "We build intuitive, reliable Android and iOS mobile applications designed for everyday business and customer use. From internal field-team apps to customer platforms, we focus on speed, simplicity, and stability.",
    idealFor: "Service Platforms, Retail Brands & Field Operations",
    details: [
      {
        label: "Android & iOS Delivery",
        detail: "Smooth cross-platform apps with native-grade responsiveness.",
      },
      {
        label: "Offline-Ready Workflows",
        detail: "Reliable data sync and push notifications for teams on the move.",
      },
      {
        label: "Secure Cloud & API Sync",
        detail: "Real-time connection with your existing website, CRM, or ERP backend.",
      },
      {
        label: "Store Launch & Updates",
        detail: "Complete Play Store / App Store deployment and ongoing version support.",
      },
    ],
    icon: Smartphone,
    image: "/images/service_images/Mobile App Development Showcase.png",
    href: "/contact",
  },
  {
    num: "04",
    title: "Customized Softwares",
    description:
      "When off-the-shelf tools don't fit your workflow, we build custom software around how your team actually works. Eliminate manual spreadsheets, reduce errors, and gain real-time visibility across your operations.",
    idealFor: "Manufacturers, Distributors & Growing Enterprises",
    details: [
      {
        label: "Workflow-First Engineering",
        detail: "Built specifically for your approval steps, billing, and daily operations.",
      },
      {
        label: "Role-Based Access Control",
        detail: "Secure permissions for admins, managers, staff, and branch teams.",
      },
      {
        label: "Live Dashboards & Reports",
        detail: "Instant visibility into production, sales, expenses, and team output.",
      },
      {
        label: "Legacy Data Migration",
        detail: "Smooth transition from spreadsheets or older tools without data loss.",
      },
    ],
    icon: Code2,
    image: "/images/service-modern-software.png",
    href: "/contact",
  },
  {
    num: "05",
    title: "CMS, E-Commerce & ERP",
    description:
      "Unify your inventory, billing, online store, and factory floor in one connected system. Our specialized Textile & Garment ERP and E-Commerce platforms help you track every order from raw material to final dispatch.",
    idealFor: "Textile Mills, Garment Factories & Online Retailers",
    details: [
      {
        label: "Textile & Garment ERP",
        detail: "Yarn, weaving, dyeing, cutting, stitching, and dispatch tracking.",
      },
      {
        label: "GST Billing & Accounting",
        detail: "Automated invoicing, purchase orders, and tax-ready financial records.",
      },
      {
        label: "Multi-Warehouse Stock",
        detail: "Real-time inventory levels, batch tracking, and low-stock alerts.",
      },
      {
        label: "Unified E-Commerce Sync",
        detail: "Connect online storefronts directly with stock and order fulfillment.",
      },
    ],
    icon: Layers,
    image: "/images/service_images/HANVRIX Custom ERP Dashboard Ecosystem.png",
    href: "/products/textile-erp",
  },
  {
    num: "06",
    title: "BPO & 24/7 Support Services",
    description:
      "Technology only works when it stays reliable every day. Our dedicated support and maintenance team monitors your systems, handles updates, and resolves issues quickly so your business runs without interruption.",
    idealFor: "Mission-Critical Platforms & Scaling Teams",
    details: [
      {
        label: "24/7 System Monitoring",
        detail: "Proactive uptime checks, server health tracking, and fast incident response.",
      },
      {
        label: "Security & Backups",
        detail: "Regular security patches, SSL management, and automated cloud backups.",
      },
      {
        label: "Performance Tuning",
        detail: "Ongoing database optimization and speed improvements as traffic grows.",
      },
      {
        label: "Dedicated Support Desk",
        detail: "Direct assistance for your team via phone, WhatsApp, and ticket support.",
      },
    ],
    icon: Headphones,
    image: "/images/service-modern-support.png",
    href: "/contact",
  },
];

export default function ServiceStackShowcase() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Drive active service index (0 -> 5) smoothly as user scrolls down/up
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    const total = CORE_SERVICES.length;
    const nextIdx = Math.min(total - 1, Math.max(0, Math.floor(latest * total)));
    setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));
  });

  const handleSelectService = (idx: number) => {
    setActiveIndex(idx);
    if (typeof window !== "undefined" && window.innerWidth >= 1024 && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollableDistance = containerRef.current.offsetHeight - window.innerHeight;
      if (scrollableDistance > 0) {
        const targetProgress = (idx + 0.35) / CORE_SERVICES.length;
        window.scrollTo({
          top: sectionTop + scrollableDistance * targetProgress,
          behavior: "smooth",
        });
      }
    }
  };

  const activeService = CORE_SERVICES[activeIndex];

  return (
    <section
      ref={containerRef}
      className="relative bg-white lg:h-[300vh]"
    >
      <div className="lg:sticky lg:top-14 lg:min-h-[calc(100vh-3.5rem)] flex items-center py-8 md:py-10">
        <div className="max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 lg:mb-8">
            <div className="text-left max-w-3xl">
              <div className="mb-2.5">
                <span className="inline-block text-xs sm:text-[13px] font-semibold text-primary-green tracking-wide">
                  What We Offer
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

              <h2 className="text-[clamp(2rem,1.4rem+2vw,2.875rem)] tracking-[-0.02em] text-[#0F2D5C] leading-[1.08] mb-1.5">
                <span className="font-light">Our Core</span>{" "}
                <span className="font-bold text-primary-green">Services</span>
              </h2>

              <p className="text-slate-600 font-normal text-sm sm:text-[15px] leading-relaxed">
                End-to-end technology solutions tailored to your business needs.
              </p>
            </div>

            {/* Scroll Step Indicator */}
            <div className="hidden lg:flex items-center gap-3 text-xs font-semibold text-slate-400 tracking-wider uppercase pb-1">
              <span className="text-[#0F2D5C] tabular-nums">
                {activeService.num}
              </span>
              <div className="w-24 h-[2px] bg-slate-200 overflow-hidden rounded-full">
                <motion.div
                  className="h-full bg-primary-green origin-left"
                  style={{ scaleX: scrollYProgress }}
                />
              </div>
              <span className="tabular-nums">06</span>
            </div>
          </div>

          {/* Interactive Scroll-Driven Split Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: 6 Hairline-Divided Selector Rows (taller comfortable rhythm) */}
            <div className="lg:col-span-5 divide-y divide-slate-200 border-y border-slate-200 text-left">
              {CORE_SERVICES.map((item, idx) => {
                const IconComp = item.icon;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => handleSelectService(idx)}
                    className={`group relative w-full py-5 sm:py-6 px-3 sm:px-4 text-left flex items-center justify-between gap-4 transition-colors duration-300 cursor-pointer ${
                      isActive ? "bg-slate-50/90" : "hover:bg-slate-50/60"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="coreServiceActiveBar"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-primary-green"
                      />
                    )}

                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`text-xs font-semibold tabular-nums transition-colors ${
                          isActive
                            ? "text-primary-green"
                            : "text-slate-400 group-hover:text-primary-green"
                        }`}
                      >
                        {item.num}
                      </span>

                      <IconComp
                        className={`w-5 h-5 stroke-[1.6] shrink-0 transition-colors ${
                          isActive
                            ? "text-primary-green"
                            : "text-slate-400 group-hover:text-primary-green"
                        }`}
                      />

                      <h3
                        className={`text-lg sm:text-xl font-medium tracking-tight truncate transition-colors ${
                          isActive
                            ? "text-[#0F2D5C]"
                            : "text-slate-600 group-hover:text-[#0F2D5C]"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <ArrowUpRight
                      className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                        isActive
                          ? "text-primary-green opacity-100 translate-x-0"
                          : "text-slate-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Column: Content-First Editorial Showcase with Compact Visual */}
            <div className="lg:col-span-7 lg:pl-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.num}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="text-left space-y-6"
                >
                  {/* Top Row: Detailed Overview + Compact Thumbnail Image */}
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-6 pb-6 border-b border-slate-200/80">
                    <div className="space-y-2.5 flex-1">
                      <span className="inline-block text-xs font-bold text-primary-green tracking-widest uppercase">
                        Service {activeService.num}
                      </span>
                      <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#0F2D5C] tracking-tight leading-tight">
                        {activeService.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed font-normal">
                        {activeService.description}
                      </p>
                    </div>

                    {/* Transparent Illustration — No Card Background or Border */}
                    <div className="relative w-full sm:w-[290px] lg:w-[320px] h-[190px] sm:h-[210px] shrink-0">
                      <Image
                        src={activeService.image}
                        alt={activeService.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 320px"
                        className="object-contain object-center"
                      />
                    </div>
                  </div>

                  {/* Middle: Rich 2x2 Key Capabilities Grid */}
                  <div>
                    <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-widest mb-3.5">
                      Key Capabilities &amp; Deliverables
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                      {activeService.details.map((item) => (
                        <div key={item.label} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 stroke-[2.2] text-primary-green shrink-0 mt-1" />
                          <div>
                            <h4 className="text-sm sm:text-[15px] font-bold text-[#0F2D5C] leading-snug">
                              {item.label}
                            </h4>
                            <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed mt-0.5">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Bar: Ideal For + CTA */}
                  <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs sm:text-[13px] text-slate-500">
                      <span className="font-semibold text-[#0F2D5C]">Ideal for: </span>
                      <span>{activeService.idealFor}</span>
                    </div>

                    <Link
                      href={activeService.href}
                      className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F2D5C] hover:bg-primary-green text-white text-xs sm:text-sm font-semibold transition-colors duration-300 shrink-0 w-fit"
                    >
                      <span>Explore Solution</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
