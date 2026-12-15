"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Check,
  LayoutGrid,
  Building2,
  Globe,
  TrendingUp,
  Smartphone,
  Code2,
  Headphones,
  Box,
  Shirt,
  Users,
  Layers,
  ShoppingCart,
} from "lucide-react";

export interface MegaMenuItem {
  name: string;
  desc: string;
  href: string;
  icon: React.ReactNode;
}

export interface MegaMenuTab {
  id: string;
  label: string;
  subtitle: string;
  icon: React.ReactNode;
  items: MegaMenuItem[];
}

export interface MegaMenuConfig {
  tabs: MegaMenuTab[];
  footerLink: { label: string; href: string };
  promo: {
    eyebrow: string;
    titleLight: string;
    titleBold: string;
    description: string;
    bullets: string[];
    ctaLabel: string;
    ctaHref: string;
  };
}

export const megaMenuConfigs: Record<"Services" | "Products", MegaMenuConfig> = {
  Services: {
    tabs: [
      {
        id: "by-service",
        label: "By Service",
        subtitle: "End-to-end digital & tech solutions",
        icon: <LayoutGrid className="w-4 h-4" />,
        items: [
          {
            name: "Website Development",
            desc: "Fast, responsive, conversion-focused websites built for your brand.",
            href: "/services/website-development",
            icon: <Globe className="w-4 h-4" />,
          },
          {
            name: "Digital Marketing & SEO",
            desc: "Search rankings, targeted campaigns, and measurable lead growth.",
            href: "/services/digital-marketing-seo",
            icon: <TrendingUp className="w-4 h-4" />,
          },
          {
            name: "Mobile App Development",
            desc: "Intuitive Android & iOS applications for teams and customers.",
            href: "/services/mobile-app-development",
            icon: <Smartphone className="w-4 h-4" />,
          },
          {
            name: "Custom Software",
            desc: "Tailored software systems built around your daily workflows.",
            href: "/services/custom-software",
            icon: <Code2 className="w-4 h-4" />,
          },
          {
            name: "BPO & 24/7 Support",
            desc: "Dedicated technical maintenance and round-the-clock support.",
            href: "/services/bpo-support",
            icon: <Headphones className="w-4 h-4" />,
          },
        ],
      },
      {
        id: "by-industry",
        label: "By Industry",
        subtitle: "Solutions tailored to your sector",
        icon: <Building2 className="w-4 h-4" />,
        items: [
          {
            name: "Textiles & Apparel",
            desc: "Spinning, weaving, dyeing, and mill management digital systems.",
            href: "/products/textile-erp",
            icon: <Layers className="w-4 h-4" />,
          },
          {
            name: "Garment Manufacturing",
            desc: "Cutting, stitching, finishing, and factory floor tracking.",
            href: "/products/garments-erp",
            icon: <Shirt className="w-4 h-4" />,
          },
          {
            name: "Startups & Small Business",
            desc: "Scalable websites, software, and growth marketing foundations.",
            href: "/services",
            icon: <Globe className="w-4 h-4" />,
          },
          {
            name: "E-Commerce & Retail",
            desc: "Online storefronts, inventory sync, and conversion optimization.",
            href: "/services",
            icon: <ShoppingCart className="w-4 h-4" />,
          },
        ],
      },
    ],
    footerLink: { label: "All Services", href: "/services" },
    promo: {
      eyebrow: "FREE · 30 MINUTES",
      titleLight: "Free tech",
      titleBold: "consultation",
      description:
        "Our team reviews your current website, software, and workflow — and maps out clear ways to save time and grow.",
      bullets: [
        "30 minutes on a video call",
        "No obligation",
        "Clear action plan",
      ],
      ctaLabel: "Book a Free Call",
      ctaHref: "/contact",
    },
  },
  Products: {
    tabs: [
      {
        id: "by-product",
        label: "By Product",
        subtitle: "Ready-to-deploy business platforms",
        icon: <LayoutGrid className="w-4 h-4" />,
        items: [
          {
            name: "Textiles ERP (Silks)",
            desc: "Complete yarn-to-fabric production, loom & inventory control.",
            href: "/products/textile-erp",
            icon: <Box className="w-4 h-4" />,
          },
          {
            name: "Garments ERP",
            desc: "End-to-end cutting, stitching, packing & order tracking.",
            href: "/products/garments-erp",
            icon: <Shirt className="w-4 h-4" />,
          },
          {
            name: "Lead Management CRM",
            desc: "Track inquiries, follow-ups, and close deals faster.",
            href: "/products/lead-management-crm",
            icon: <Users className="w-4 h-4" />,
          },
        ],
      },
      {
        id: "by-usecase",
        label: "By Business Need",
        subtitle: "Pick the system that fits your workflow",
        icon: <Building2 className="w-4 h-4" />,
        items: [
          {
            name: "Production & Mill Tracking",
            desc: "Real-time visibility across looms, dyeing, and stock.",
            href: "/products/textile-erp",
            icon: <Layers className="w-4 h-4" />,
          },
          {
            name: "Factory Order Management",
            desc: "Monitor garment batches from order confirmation to dispatch.",
            href: "/products/garments-erp",
            icon: <Shirt className="w-4 h-4" />,
          },
          {
            name: "Sales & Pipeline Automation",
            desc: "Centralize customer leads, reminders, and team performance.",
            href: "/products/lead-management-crm",
            icon: <TrendingUp className="w-4 h-4" />,
          },
        ],
      },
    ],
    footerLink: { label: "All Products", href: "/products" },
    promo: {
      eyebrow: "LIVE DEMO · FREE",
      titleLight: "Request a live",
      titleBold: "product demo",
      description:
        "See how our Textile ERP, Garments ERP, and CRM fit your exact business workflow in a personalized walkthrough.",
      bullets: [
        "Live 1-on-1 walkthrough",
        "Tailored to your workflow",
        "Quick setup & onboarding",
      ],
      ctaLabel: "Schedule a Demo",
      ctaHref: "/contact",
    },
  },
};

export function MegaMenuPanel({
  menuKey,
  onClose,
}: {
  menuKey: "Services" | "Products";
  onClose: () => void;
}) {
  const config = megaMenuConfigs[menuKey];
  const [activeTabId, setActiveTabId] = useState(config.tabs[0].id);

  // Reset to first tab whenever switching between Services <-> Products
  useEffect(() => {
    setActiveTabId(config.tabs[0].id);
  }, [menuKey, config.tabs]);

  const activeTab =
    config.tabs.find((t) => t.id === activeTabId) || config.tabs[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="hidden lg:block absolute top-full left-0 right-0 z-[95] bg-white border-t border-slate-100 shadow-[0_24px_60px_-15px_rgba(15,45,92,0.18)]"
    >
      <div className="max-w-[1280px] mx-auto px-8 py-8">
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Left Column: Category Tabs */}
          <div className="col-span-3 space-y-2 text-left">
            {config.tabs.map((tab) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onMouseEnter={() => setActiveTabId(tab.id)}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#F0FDF4] border border-primary-green/15"
                      : "bg-transparent border border-transparent hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-white text-primary-green shadow-2xs"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {tab.icon}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-bold leading-snug ${
                          isSelected ? "text-primary-green" : "text-[#0F2D5C]"
                        }`}
                      >
                        {tab.label}
                      </div>
                      <div className="text-xs text-slate-500 leading-snug mt-0.5">
                        {tab.subtitle}
                      </div>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-opacity ${
                      isSelected
                        ? "text-primary-green opacity-100"
                        : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Middle Column: Items List + Footer Link */}
          <div className="col-span-5 border-l border-slate-100 pl-8 text-left">
            <div className="space-y-1.5">
              {activeTab.items.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-start gap-3.5 p-2.5 -mx-2.5 rounded-xl hover:bg-slate-50/90 transition-colors"
                >
                  <span className="w-9 h-9 rounded-lg bg-[#DCFCE7]/70 text-primary-green group-hover:bg-primary-green group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[14.5px] font-bold text-[#0F2D5C] group-hover:text-primary-green transition-colors leading-snug">
                      {item.name}
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100">
              <Link
                href={config.footerLink.href}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2D5C] hover:text-primary-green transition-colors"
              >
                <span>{config.footerLink.label}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Featured Green Promo Card */}
          <div className="col-span-4">
            <div className="relative rounded-2xl bg-primary-green p-6 text-white overflow-hidden text-left shadow-lg shadow-primary-green/15">
              {/* Subtle Decorative Arcs */}
              <div
                aria-hidden="true"
                className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/10 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-14 -left-10 w-36 h-36 rounded-full bg-white/10 pointer-events-none"
              />

              <div className="relative z-10 space-y-4">
                <span className="inline-block font-mono text-[10.5px] tracking-widest uppercase text-white/85">
                  {config.promo.eyebrow}
                </span>

                <h3 className="text-2xl leading-tight tracking-tight text-white">
                  <span className="font-light">{config.promo.titleLight}</span>{" "}
                  <span className="font-bold">{config.promo.titleBold}</span>
                </h3>

                <p className="text-xs sm:text-[13px] text-white/90 leading-relaxed">
                  {config.promo.description}
                </p>

                <ul className="space-y-2 pt-1">
                  {config.promo.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2 text-xs sm:text-[13px] text-white/95"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.5] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href={config.promo.ctaHref}
                    onClick={onClose}
                    className="block w-full text-center py-2.5 px-5 rounded-full bg-white text-[#0F2D5C] hover:bg-[#0F2D5C] hover:text-white font-bold text-xs sm:text-sm transition-colors duration-200 shadow-xs"
                  >
                    {config.promo.ctaLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
