import BreadcrumbHeader from "@/components/ui/BreadcrumbHeader";
import { 
  BarChart3, 
  Box, 
  ClipboardCheck, 
  Coins, 
  Cpu, 
  Globe2, 
  LayoutGrid, 
  LineChart, 
  Rocket, 
  Settings2, 
  ShieldCheck, 
  Users2,
  Zap,
  Scissors,
  FileText,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  PlayCircle,
  Settings,
  Layers,
  Sparkles,
  Palette,
  Workflow,
  ClipboardList,
  MonitorCheck,
  Clock,
  FileCheck2,
  ShoppingCart,
  Factory,
  BarChart2,
  Briefcase,
  Calculator,
  Plus,
  Check,
  TrendingUp,
  Headphones
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Section, { SectionHeader } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import TextileBottomSection from "@/components/ui/TextileBottomSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Textiles ERP (Silks) | Hanvrix Salem",
  description: "Specialized Textile & Silk Saree ERP Software. Streamline yarn stock, weaver loom allocations, Jacquard saree catalogs, dyeing batches, and GST billing.",
};

export default function TextileERP() {
  const highlights = [
    { label: "Loom Efficiency", value: "35%+", icon: <Zap className="h-5 w-5" /> },
    { label: "Yarn Waste Saved", value: "12%", icon: <Box className="h-5 w-5" /> },
    { label: "GST Compliance", value: "100%", icon: <ShieldCheck className="h-5 w-5" /> },
    { label: "Batch Tracking", value: "Realtime", icon: <Globe2 className="h-5 w-5" /> },
  ];

  const features = [
    {
      title: "Yarn Stock & Raw Silk Inventory",
      description: "Track raw silk, twisted yarn, zari reels, and cotton blends down to grams. Auto-calculate wastage and reorder levels.",
      icon: <Box className="h-8 w-8 text-primary-green" />,
    },
    {
      title: "Weaver & Loom Job Work Allocation",
      description: "Manage weaver contracts, loom assignment, per-piece wage rates, warp/weft issuances, and damaged cloth deductions.",
      icon: <Layers className="h-8 w-8 text-primary-green" />,
    },
    {
      title: "Silk Saree & Jacquard Design Catalog",
      description: "Digitize Jacquard punch card designs, saree border specs, weight measurements, and color variant stock effortlessly.",
      icon: <Sparkles className="h-8 w-8 text-primary-green" />,
    },
    {
      title: "Color Dyeing & Processing Batches",
      description: "Monitor dye-house chemical recipes, color fastness quality checks, wet-processing schedules, and lot-wise shrinkage.",
      icon: <Palette className="h-8 w-8 text-primary-green" />,
    },
    {
      title: "Wholesale & Retail GST Invoicing",
      description: "Instant GST invoice generation for saree wholesalers and showrooms, multi-godown stock transfers, and automated balance sheets.",
      icon: <Coins className="h-8 w-8 text-primary-green" />,
    },
    {
      title: "Quality & Damage Control",
      description: "In-house weaving defect inspection (mending, stain, pull), piece ranking, and weaver scorecards for high export quality.",
      icon: <ClipboardCheck className="h-8 w-8 text-primary-green" />,
    },
  ];

  const modules = [
    { name: "Yarn & Raw Silk", icon: <Box className="h-5 w-5" /> },
    { name: "Weaver Job Work", icon: <Layers className="h-5 w-5" /> },
    { name: "Design Catalog", icon: <Sparkles className="h-5 w-5" /> },
    { name: "Color Dyeing", icon: <Palette className="h-5 w-5" /> },
    { name: "GST & Billing", icon: <Coins className="h-5 w-5" /> },
    { name: "Showroom POS", icon: <BarChart3 className="h-5 w-5" /> },
  ];

  const timeline = [
    { title: "Requirement Mapping", desc: "Understanding loom counts, yarn types, & weaver terms.", icon: <FileText className="h-5 w-5" /> },
    { title: "ERP Customization", desc: "Configuring Jacquard designs & GST tax brackets.", icon: <Settings2 className="h-5 w-5" /> },
    { title: "Weaver & Staff Training", desc: "Hands-on regional language training for floor staff.", icon: <Users2 className="h-5 w-5" /> },
    { title: "Factory Go Live", desc: "Seamless launch with 24/7 dedicated local support.", icon: <Rocket className="h-5 w-5" /> },
  ];

  return (
    <div className="bg-background min-h-screen">
      <BreadcrumbHeader 
        title="Textiles ERP (Silks & Weaving)" 
        pageName="Textiles ERP (Silks)" 
        parentLink={{ name: "Products", href: "/products" }} 
      />

      {/* Hero Showcase Section */}
      <section
        className="pt-10 pb-8 md:pt-14 md:pb-10 bg-cover bg-right bg-no-repeat relative"
        style={{ backgroundImage: "url('/images/textile-erp-hero-bg.png')" }}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center max-w-[1360px] mx-auto">
          <div className="lg:col-span-5 space-y-5 text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-xs tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
              <span>Hanvrix Textile ERP</span>
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-black text-[#0F2D5C] tracking-tight leading-[1.12]">
              Complete Textile <br className="hidden sm:block" />
              Business Management, <br />
              <span className="text-[#16A34A]">Made Simple.</span>
            </h1>

            <p className="text-slate-600 font-medium text-sm sm:text-base leading-relaxed max-w-lg">
              Manage your textile operations from raw materials to finished products with one integrated ERP platform. Simplify production, inventory, sales and business management.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm shadow-[0_10px_25px_rgba(22,163,74,0.28)] transition-all duration-300 hover:scale-[1.03]"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#core-features"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#F0FDF4] border border-[#16A34A]/45 text-[#0F2D5C] font-bold text-sm shadow-xs transition-all duration-300"
              >
                <PlayCircle className="w-4 h-4 text-[#16A34A]" />
                <span>Explore Features</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-[0_24px_60px_rgba(15,45,92,0.12)] bg-white">
              <Image
                src="/images/textile-erp-hero-dashboard.png"
                alt="Hanvrix Textile ERP Dashboard"
                width={1024}
                height={576}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Bottom-Right Floating Growth Badge */}
            <div className="hidden sm:flex absolute -bottom-4 -right-2 lg:-right-4 z-20 items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-[0_16px_40px_rgba(15,23,42,0.12)] border border-slate-100">
              <div className="w-10 h-10 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="text-left leading-tight">
                <div className="text-xs font-extrabold text-[#0F2D5C]">Grow Your</div>
                <div className="text-xs font-extrabold text-[#0F2D5C]">Textile Business</div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Common Challenges Strip */}
      <section className="pt-2 pb-4 md:pt-4 md:pb-5 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-[1360px] mx-auto bg-white rounded-[28px] border border-slate-200/70 shadow-[0_12px_36px_rgba(15,23,42,0.04)] px-6 py-7 sm:px-10 sm:py-8">
              <div className="flex flex-col xl:flex-row items-start xl:items-center gap-6 xl:gap-8">
                {/* Left Heading Block */}
                <div className="xl:w-[34%] shrink-0 xl:pr-8 xl:border-r xl:border-slate-200/80 text-left space-y-2.5 relative">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-[11px] tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                    <span>Common Challenges</span>
                  </span>
                  <h2 className="text-xl sm:text-[22px] font-black text-[#0F2D5C] leading-snug tracking-tight">
                    Textile Operations Are Complex. <br className="hidden sm:block" />
                    Managing Them Shouldn&apos;t Be.
                  </h2>
                </div>

                {/* Right 5 Challenge Items with Subtle Dividers */}
                <div className="flex-1 w-full grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-start lg:justify-between gap-5 lg:gap-2">
                  {[
                    {
                      label: "Difficulty tracking production",
                      icon: <Workflow className="w-5 h-5" />,
                      isGreen: true,
                    },
                    {
                      label: "Manual inventory and stock management",
                      icon: <ClipboardList className="w-5 h-5" />,
                      isGreen: false,
                    },
                    {
                      label: "Lack of real-time business visibility",
                      icon: <MonitorCheck className="w-5 h-5" />,
                      isGreen: true,
                    },
                    {
                      label: "Delays in order processing",
                      icon: <Clock className="w-5 h-5" />,
                      isGreen: false,
                    },
                    {
                      label: "Errors in manual records",
                      icon: <FileCheck2 className="w-5 h-5" />,
                      isGreen: true,
                    },
                  ].map((item, idx, arr) => (
                    <div key={idx} className="contents lg:flex lg:items-start lg:flex-1">
                      <div className="flex flex-col items-center text-center gap-2.5 px-1.5 flex-1">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                            item.isGreen
                              ? "bg-[#E7F8ED] text-[#16A34A]"
                              : "bg-[#E8F1FD] text-[#2563EB]"
                          }`}
                        >
                          {item.icon}
                        </div>
                        <p className="text-xs sm:text-[13px] font-semibold text-[#0F2D5C]/85 leading-snug max-w-[140px]">
                          {item.label}
                        </p>
                      </div>
                      {idx < arr.length - 1 && (
                        <span className="hidden lg:block w-1 h-1 rounded-full bg-slate-300 mt-5 shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Our Solution — 10-Module Grid */}
      <section className="pt-4 pb-5 md:pt-5 md:pb-6 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-[1360px] mx-auto">
              {/* Header */}
              <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10 space-y-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                  <span>Our Solution</span>
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-[#0F2D5C] tracking-tight leading-tight">
                  One Platform. Complete Business Control.
                </h2>
                <p className="text-slate-600 text-sm sm:text-base font-medium">
                  Streamline your entire textile workflow with Hanvrix Textile ERP.
                </p>
              </div>

              {/* 5-Column x 2-Row Module Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  {
                    title: "Master Management",
                    desc: "Products, Fabrics, Designs & Suppliers",
                    icon: <Layers className="w-6 h-6 text-[#16A34A]" />,
                    showArrow: true,
                  },
                  {
                    title: "Purchase Management",
                    desc: "Orders, GRN & Supplier Management",
                    icon: <ShoppingCart className="w-6 h-6 text-[#16A34A]" />,
                    showArrow: true,
                  },
                  {
                    title: "Inventory Management",
                    desc: "Stock, Rolls & Shade Management",
                    icon: <Box className="w-6 h-6 text-[#16A34A]" />,
                    showArrow: true,
                  },
                  {
                    title: "Production Management",
                    desc: "Planning, Loom & Production Tracking",
                    icon: <Factory className="w-6 h-6 text-[#16A34A]" />,
                    showArrow: true,
                  },
                  {
                    title: "Sales Management",
                    desc: "Enquiries, Orders & Invoicing",
                    icon: <BarChart2 className="w-6 h-6 text-[#16A34A]" />,
                    showArrow: true,
                  },
                  {
                    title: "Job Work Management",
                    desc: "Job Orders & Material Tracking",
                    icon: <Briefcase className="w-6 h-6 text-[#16A34A]" />,
                    showArrow: true,
                  },
                  {
                    title: "Quality Management",
                    desc: "Inspection & Defect Tracking",
                    icon: <ShieldCheck className="w-6 h-6 text-[#16A34A]" />,
                    showArrow: true,
                  },
                  {
                    title: "Finance & Accounts",
                    desc: "Payments, GST & Ledgers",
                    icon: <Calculator className="w-6 h-6 text-[#16A34A]" />,
                    showArrow: true,
                  },
                  {
                    title: "Reports & Analytics",
                    desc: "Business Insights at Your Fingertips",
                    icon: <BarChart3 className="w-6 h-6 text-[#16A34A]" />,
                    showArrow: false,
                  },
                  {
                    title: "& More Modules",
                    desc: "Customizable for Your Business",
                    icon: (
                      <span className="w-6 h-6 rounded-full bg-[#16A34A] text-white flex items-center justify-center">
                        <Plus className="w-4 h-4 stroke-[2.8]" />
                      </span>
                    ),
                    showArrow: false,
                  },
                ].map((mod, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_6px_20px_rgba(15,23,42,0.03)] hover:border-[#16A34A]/50 hover:shadow-[0_12px_28px_rgba(22,163,74,0.08)] p-4 sm:p-5 transition-all duration-300 group flex items-center justify-between gap-2.5 text-left"
                  >
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 mt-0.5">{mod.icon}</div>
                      <div>
                        <h3 className="text-[15px] font-extrabold text-[#0F2D5C] leading-snug tracking-tight mb-1 group-hover:text-[#16A34A] transition-colors">
                          {mod.title}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium leading-snug">
                          {mod.desc}
                        </p>
                      </div>
                    </div>
                    {mod.showArrow && (
                      <ArrowRight className="w-4 h-4 text-[#0F2D5C]/60 group-hover:text-[#16A34A] group-hover:translate-x-0.5 transition-all shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Advanced Textile-Specific Features & Key Benefits */}
      <section className="pt-2 pb-5 md:pt-3 md:pb-6 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left Card: Built for the Textile Industry */}
              <div
                className="lg:col-span-7 rounded-3xl border border-emerald-100/80 shadow-[0_12px_36px_rgba(15,23,42,0.04)] p-6 sm:p-8 relative overflow-hidden bg-cover bg-right bg-no-repeat flex flex-col justify-center"
                style={{ backgroundImage: "url('/images/textile-features-bg.png')" }}
              >
                <div className="absolute inset-0 bg-white/75 sm:bg-white/25 lg:bg-transparent pointer-events-none" />
                <div className="relative z-10 max-w-lg space-y-4 text-left">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                    <span>Built for the Textile Industry</span>
                  </span>

                  <h2 className="text-2xl sm:text-[28px] font-black text-[#0F2D5C] leading-tight tracking-tight">
                    Advanced Textile-Specific <br className="hidden sm:block" />
                    Features
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-1">
                    {[
                      "Yarn & Material Tracking",
                      "Design & Pattern Management",
                      "Loom Management",
                      "Production Costing",
                      "Fabric Roll Management",
                      "Quality Inspection",
                      "Shade Management",
                    ].map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span className="text-xs sm:text-[13.5px] font-bold text-[#0F2D5C]">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Card: Key Benefits */}
              <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 shadow-[0_12px_36px_rgba(15,23,42,0.04)] p-6 sm:p-8 flex flex-col justify-center text-left space-y-5">
                <div className="space-y-2.5">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                    <span>Key Benefits</span>
                  </span>

                  <h2 className="text-xl sm:text-[23px] font-black text-[#0F2D5C] leading-snug tracking-tight">
                    Work Smarter. Manage Better. Grow Faster.
                  </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-5 pt-1">
                  {[
                    {
                      label: "Centralized Business Management",
                      icon: <Settings className="w-6 h-6 text-[#16A34A]" />,
                    },
                    {
                      label: "Better Stock Visibility",
                      icon: <Box className="w-6 h-6 text-[#16A34A]" />,
                    },
                    {
                      label: "Improved Production Tracking",
                      icon: <TrendingUp className="w-6 h-6 text-[#16A34A]" />,
                    },
                    {
                      label: "Reduced Manual Work",
                      icon: <Clock className="w-6 h-6 text-[#16A34A]" />,
                    },
                    {
                      label: "Better Operational Control",
                      icon: <ShieldCheck className="w-6 h-6 text-[#16A34A]" />,
                    },
                    {
                      label: "Data-Driven Decisions",
                      icon: <BarChart3 className="w-6 h-6 text-[#16A34A]" />,
                    },
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <div className="shrink-0 mt-0.5">{benefit.icon}</div>
                      <span className="text-xs font-bold text-[#0F2D5C]/90 leading-snug">
                        {benefit.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Who Can Use This ERP + Weaving Photo + Ready CTA */}
      <section className="pt-2 pb-5 md:pt-3 md:pb-6 bg-white">
        <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="w-full">
            <div className="max-w-[1360px] w-full mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
              {/* Left Card: Who Can Use This ERP */}
              <div className="w-full min-w-0 bg-white rounded-3xl border border-slate-200/80 shadow-[0_12px_36px_rgba(15,23,42,0.04)] p-6 sm:p-7 flex flex-col justify-center text-left space-y-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] font-bold text-xs w-fit whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] shrink-0" />
                  <span>Who Can Use This ERP?</span>
                </span>

                <h2 className="text-xl sm:text-[23px] font-black text-[#0F2D5C] leading-snug tracking-tight">
                  Perfect for Every Textile Business
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 pt-1">
                  {[
                    "Textile Manufacturers",
                    "Saree Manufacturers",
                    "Handloom Businesses",
                    "Textile Wholesalers",
                    "Powerloom Industries",
                    "Fabric Trading Businesses",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 min-w-0">
                      <span className="w-4 h-4 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span className="text-xs font-bold text-[#0F2D5C] leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Center Card: Weaving Image */}
              <div className="w-full min-w-0 relative min-h-[240px] lg:min-h-[260px] rounded-3xl overflow-hidden border border-slate-200/80 shadow-[0_12px_36px_rgba(15,23,42,0.06)]">
                <Image
                  src="/images/weaving.jpg"
                  alt="Silk Weaving Handloom"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Right Card: Dark Navy CTA */}
              <div
                className="w-full min-w-0 rounded-3xl p-6 sm:p-7 shadow-[0_16px_40px_rgba(7,27,62,0.22)] flex flex-col justify-center text-left"
                style={{
                  background: "linear-gradient(135deg, #071B3E 0%, #0B2552 50%, #0F2D5C 100%)",
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: "rgba(22, 163, 74, 0.16)",
                      border: "1px solid rgba(22, 163, 74, 0.35)",
                      color: "#22C55E",
                    }}
                  >
                    <Headphones className="w-7 h-7" />
                  </div>

                  <div className="space-y-3 min-w-0">
                    <h2 className="text-xl sm:text-[22px] font-black text-white leading-snug tracking-tight">
                      Ready to Simplify Your Textile Business?
                    </h2>

                    <p className="text-slate-300 text-xs sm:text-[13px] font-medium leading-relaxed">
                      Discover how Hanvrix Textile ERP can help you streamline operations and grow faster.
                    </p>

                    <div className="pt-1">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs sm:text-sm shadow-[0_8px_20px_rgba(22,163,74,0.35)] transition-all duration-300 hover:scale-[1.03] whitespace-nowrap"
                      >
                        <span>Book Your Free Demo</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials, FAQs & Let's Grow Together CTA */}
      <TextileBottomSection />

      {/* CTA */}
      <section
        className="py-8 md:py-10 text-center text-white relative overflow-hidden border-t border-slate-800/60"
        style={{
          background: "linear-gradient(135deg, #071B3E 0%, #090D16 55%, #0B2552 100%)",
        }}
      >
        {/* Subtle Tech Grid & Ambient Green Glows */}
        <div className="hero-grid-bg absolute inset-0 pointer-events-none" />
        <div className="hero-orb-1 absolute -top-20 -left-20 w-72 h-72 bg-[#16A34A]/20 blur-[90px] rounded-full pointer-events-none" />
        <div className="hero-orb-2 absolute -bottom-20 -right-20 w-72 h-72 bg-[#16A34A]/15 blur-[90px] rounded-full pointer-events-none" />

        <FadeIn className="relative z-10">
          <div className="max-w-3xl mx-auto px-4 space-y-3.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#4ADE80] font-bold text-[11px] uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              <span>Hanvrix Textile ERP</span>
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight text-white">
              Ready to Modernize Your{" "}
              <span className="text-[#22C55E]">Silk Saree Factory?</span>
            </h2>

            <p className="text-sm sm:text-base font-medium text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Talk to our textile software engineers today and request a tailored demonstration for your weaving unit.
            </p>

            <div className="pt-1 flex justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm shadow-[0_10px_28px_rgba(22,163,74,0.35)] transition-all duration-300 hover:scale-[1.03]"
              >
                <span>Book Free Factory Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
