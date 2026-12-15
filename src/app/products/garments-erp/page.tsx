import BreadcrumbHeader from "@/components/ui/BreadcrumbHeader";
import {
  Box,
  ClipboardCheck,
  Coins,
  Zap,
  Scissors,
  Shirt,
  Truck,
  Phone,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { ServiceCapabilitiesDarkGrid } from "@/components/ui/DigitalMarketingServicesList";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Garments ERP Software | Apparel Factory Management | Hanvrix Salem",
  description:
    "End-to-end Garments & Apparel Manufacturing ERP. Track cut-to-pack operations, worker piece-rate payroll, tech packs, buyer export orders, and quality control.",
};

export default function GarmentsERP() {
  const highlights = [
    { label: "Fabric Savings", value: "8-10%" },
    { label: "Line Output", value: "+28%" },
    { label: "Piece Payroll", value: "Auto" },
    { label: "Export On-Time", value: "99%" },
  ];

  const features = [
    {
      num: "01",
      title: "Style Master & Tech Pack Management",
      description:
        "Centralized repository for garment style specs, measurement sheets, trim cards, colorways, and multi-level BOM costing.",
      icon: Shirt,
    },
    {
      num: "02",
      title: "Cut-to-Pack Bundle Production Tracking",
      description:
        "Barcode & QR bundle tracking across laying, cutting, panel numbering, sewing lines, washing, pressing, and final packing.",
      icon: Scissors,
    },
    {
      num: "03",
      title: "Worker Piece-Rate Payroll Automation",
      description:
        "Automated calculation of operator piece-rate wages, daily production logs, line efficiency scores, and overtime allowances.",
      icon: Coins,
    },
    {
      num: "04",
      title: "Buyer Export Orders & Shipment Status",
      description:
        "Manage buyer POs, target delivery dates, container stuffing lists, commercial export invoicing, and shipping status.",
      icon: Truck,
    },
    {
      num: "05",
      title: "In-line & Final Quality Control (AQL)",
      description:
        "Mobile tablet QC audits at cutting, sewing, and packing stages. Track defect counts, top defect types, and supplier ratings.",
      icon: ClipboardCheck,
    },
    {
      num: "06",
      title: "Fabric Roll & Trim Inventory Control",
      description:
        "Track fabric rolls by shade batch and GSM, manage trims/accessory stocks, auto-calculate marker efficiency and wastage.",
      icon: Box,
    },
  ];

  const modules = [
    {
      num: "01",
      title: "Style & Tech Pack",
      desc: "Manage style masters, measurement charts, BOM costing, and buyer approval trims in one place.",
    },
    {
      num: "02",
      title: "Cutting & Bundles",
      desc: "Generate QR bundle tickets, track lay plans, and eliminate missing panels on the cutting floor.",
    },
    {
      num: "03",
      title: "Sewing Line Balancing",
      desc: "Monitor hourly operator output, bottleneck stations, and live line efficiency percentages.",
    },
    {
      num: "04",
      title: "Piece-Rate Payroll",
      desc: "Auto-calculate operator wages directly from scanned bundle completions with zero manual errors.",
    },
    {
      num: "05",
      title: "AQL Quality Control",
      desc: "Capture in-line and final inspection defects on tablets and track DHU across every style.",
    },
    {
      num: "06",
      title: "Export & Shipping",
      desc: "Track packing lists, carton barcodes, commercial invoices, and buyer delivery milestones.",
    },
  ];

  const timeline = [
    {
      num: "01",
      title: "Factory Audit",
      desc: "Mapping cutting floor, sewing lines, and buyer order requirements.",
    },
    {
      num: "02",
      title: "System Setup",
      desc: "Configuring style masters, BOM templates, and piece-rate wage slabs.",
    },
    {
      num: "03",
      title: "Floor Training",
      desc: "Hands-on training for supervisors and barcode scanning operators.",
    },
    {
      num: "04",
      title: "Go Live & Support",
      desc: "Live cut-to-pack tracking backed by 24/7 dedicated engineering support.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BreadcrumbHeader
        title="Garments ERP Software"
        pageName="Garments ERP"
        parentLink={{ name: "Products", href: "/products" }}
      />

      {/* 1. Hero Showcase Section */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6 text-left">
              <FadeIn direction="up">
                <div>
                  <span className="inline-block font-mono text-xs font-semibold text-primary-green tracking-wider uppercase">
                    For Apparel &amp; Knitwear Factories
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

                <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.2vw,3.25rem)] text-[#0F2D5C] tracking-[-0.02em] leading-[1.08]">
                  <span className="block font-light">Streamline Your</span>
                  <span className="block font-bold text-primary-green">
                    Garment Factory Operations.
                  </span>
                </h1>

                <p className="mt-4 text-slate-600 font-normal text-sm sm:text-base leading-relaxed max-w-xl">
                  Designed for garment manufacturers, knitwear units, and
                  apparel exporters. Gain 100% floor visibility from fabric
                  cutting bundles to piece-rate operator payroll and buyer
                  export shipments.
                </p>

                {/* Crisp 4-Metric Hairline Strip */}
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-slate-200 py-5">
                  {highlights.map((h) => (
                    <div key={h.label}>
                      <div className="font-mono text-2xl font-extrabold text-[#0F2D5C] tracking-tight">
                        {h.value}
                      </div>
                      <div className="text-xs font-semibold text-slate-500 mt-0.5">
                        {h.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6 flex flex-wrap items-center gap-4">
                  <Link href="/contact">
                    <Button variant="primary" showArrow={true}>
                      Request Factory Demo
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

            <div className="lg:col-span-6">
              <FadeIn direction="up" delay={0.1}>
                <div className="relative rounded-xl overflow-hidden border border-slate-200/90 shadow-lg bg-slate-900 aspect-video">
                  <Image
                    src="/images/garments_erp.png"
                    alt="Garments Manufacturing ERP Dashboard"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute bottom-0 right-0 w-10 h-12 bg-[#0F2D5C] z-10 pointer-events-none"
                  />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Features Section (Soft Tinted Surface) */}
      <section className="py-12 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/70">
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-10">
          <FadeIn direction="up">
            <div className="text-left max-w-3xl mb-10 lg:mb-12">
              <span className="inline-block font-mono text-xs font-semibold text-primary-green tracking-wider uppercase mb-3">
                Factory Capabilities
              </span>
              <h2 className="text-[clamp(1.875rem,1.35rem+2vw,2.875rem)] text-[#0F2D5C] tracking-[-0.02em] leading-[1.08]">
                <span className="block font-light">Built for Apparel</span>
                <span className="block font-bold">Manufacturing Precision.</span>
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                Eliminate production bottlenecks, control fabric wastage, and
                automate piece-rate worker payouts.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {features.map((feature, index) => {
              const IconComp = feature.icon;
              return (
                <FadeIn key={feature.num} direction="up" delay={index * 0.05}>
                  <div className="h-full bg-white rounded-xl border border-slate-200/80 p-6 sm:p-7 shadow-2xs hover:border-primary-green/40 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <IconComp className="w-6 h-6 stroke-[1.7] text-primary-green" />
                        <span className="font-mono text-xs font-semibold text-slate-400">
                          {feature.num}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-[#0F2D5C] tracking-tight">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Dark Contrast Interactive Modules Grid */}
      <ServiceCapabilitiesDarkGrid
        eyebrow="Factory Suite"
        titleLight="Complete Garment"
        titleBold="ERP Modules"
        items={modules}
      />

      {/* 4. Fast Deployment Architectural Workflow */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-10">
          <FadeIn direction="up">
            <div className="text-left max-w-3xl mb-10">
              <span className="inline-block font-mono text-xs font-semibold text-primary-green tracking-wider uppercase mb-3">
                Fast Deployment
              </span>
              <h2 className="text-[clamp(1.875rem,1.35rem+2vw,2.75rem)] text-[#0F2D5C] tracking-[-0.02em] leading-[1.08]">
                <span className="font-light">How We Setup Your</span>{" "}
                <span className="font-bold">Garment ERP</span>
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-y border-slate-200 text-left">
            {timeline.map((step, idx) => (
              <FadeIn key={step.num} direction="up" delay={idx * 0.06}>
                <div className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                  <span className="block font-mono text-2xl font-extrabold text-primary-green mb-3">
                    {step.num}
                  </span>
                  <h3 className="text-lg font-bold text-[#0F2D5C] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="py-10 lg:py-14 bg-[#090D16] relative overflow-hidden text-center border-t border-slate-800/60">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10 space-y-4">
          <FadeIn direction="up">
            <span className="inline-block font-mono text-xs font-semibold text-primary-green tracking-widest uppercase">
              Live Factory Walkthrough
            </span>
            <h2 className="mt-2 text-[clamp(1.875rem,1.35rem+1.8vw,2.75rem)] text-white tracking-[-0.02em] leading-[1.08]">
              <span className="font-light">Ready to Upgrade Your</span>{" "}
              <span className="font-bold text-primary-green">
                Garment Production?
              </span>
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Schedule a live demonstration with our apparel software experts
              and see how Garments ERP transforms factory efficiency.
            </p>
            <div className="pt-5 flex flex-wrap items-center justify-center gap-3.5">
              <Link href="/contact">
                <Button
                  variant="white"
                  showArrow={true}
                  className="!h-[44px] !py-0.5 !pl-5 !pr-1 text-sm font-bold rounded-xl shadow-lg"
                >
                  Book Free Demo
                </Button>
              </Link>
              <a
                href="tel:+918838213390"
                className="inline-flex items-center space-x-2 h-[44px] px-5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-sm transition-all"
              >
                <Zap className="w-4 h-4 text-primary-green" />
                <span>+91 88382 13390</span>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
