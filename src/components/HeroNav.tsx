"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, X, ChevronDown,
  Box, Code2, Sparkles, Monitor, Smartphone, Headset, ShoppingCart, Shirt, Users,
  Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Clock
} from "lucide-react";
import Image from "next/image";
import Button from "./ui/Button";
import { MegaMenuPanel } from "./MegaMenu";

/* ─── shared data ─── */
export const menuData: Record<string, { name: string; icon: React.ReactNode; href?: string }[]> = {
  Products: [
    { name: "Textiles ERP (Silks)", icon: <Box className="w-4 h-4" />, href: "/products/textile-erp" },
    { name: "Garments ERP", icon: <Shirt className="w-4 h-4" />, href: "/products/garments-erp" },
    { name: "Lead Management CRM", icon: <Users className="w-4 h-4" />, href: "/products/lead-management-crm" },
  ],
};

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Products", href: "/products" },
  // { name: "Blog", href: "#" },
  // { name: "Careers", href: "/careers" },
  { name: "Contact Us", href: "/contact" },
];

/* ─── helper to build item path ─── */
export function itemPath(title: string, item: { name: string; href?: string }) {
  return (
    item.href ||
    `/${title.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}/${item.name
      .toLowerCase()
      .replace(/ & /g, "-")
      .replace(/ /g, "-")}`
  );
}

/* ══════════════════════════════════════════════════════════
   NavDropdowns — shared dropdown menus for both dark & light navbars
══════════════════════════════════════════════════════════ */
export function NavDropdowns({
  activeDropdown,
  setActiveDropdown,
  pathname,
  dark,
}: {
  activeDropdown: string | null;
  setActiveDropdown: (v: string | null) => void;
  pathname: string;
  dark: boolean;
}) {
  return (
    <>
      {Object.entries(menuData).map(([title, items]) => {
        const isActive = items.some((item) => pathname === itemPath(title, item));
        return (
          <div
            key={title}
            className="relative group py-3"
            onMouseEnter={() => setActiveDropdown(title)}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/products"
              className={`relative overflow-hidden group/pill flex items-center gap-1 font-semibold text-[13px] tracking-wide px-4 py-1.5 rounded-full border transition-colors duration-300 ${
                dark
                  ? isActive || pathname === "/products"
                    ? "border-brand-primary text-brand-primary bg-brand-primary/10"
                    : "border-white/15 text-white/80 hover:border-brand-primary hover:text-white"
                  : isActive || pathname === "/products"
                  ? "border-brand-primary text-brand-primary"
                  : "border-border-light text-text-secondary hover:border-brand-primary hover:text-brand-primary"
              }`}
            >
              {dark && !(isActive || pathname === "/products") && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full group-hover/pill:translate-x-0 bg-brand-primary/20 transition-transform duration-300 ease-out rounded-full pointer-events-none"
                />
              )}
              <span className="relative z-10">{title}</span>
              <ChevronDown
                className={`relative z-10 w-3 h-3 transition-transform duration-300 ${activeDropdown === title ? "rotate-180" : ""}`}
              />
            </Link>

            <AnimatePresence>
              {activeDropdown === title && (
                <motion.div
                  initial={{ opacity: 0, scaleY: 0.85, y: -4 }}
                  animate={{ opacity: 1, scaleY: 1, y: 0 }}
                  exit={{ opacity: 0, scaleY: 0.85, y: -4 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute top-full left-1/2 -translate-x-1/2 w-[280px] bg-white rounded-2xl shadow-2xl border border-gray-200/80 py-3 z-50 origin-top overflow-hidden"
                >
                  <div className="grid grid-cols-1 gap-1 px-2">
                    {items.map((item) => {
                      const p = itemPath(title, item);
                      const isItemActive = pathname === p;
                      return (
                        <Link
                          key={item.name}
                          href={p}
                          className={`flex items-center gap-3 px-4 py-2.5 text-[14px] rounded-xl transition-all group ${
                            isItemActive
                              ? "bg-primary-green text-white shadow-md shadow-primary-green/20 font-bold"
                              : "text-gray-800 hover:bg-[#DCFCE7]/70 hover:text-navy-blue font-semibold"
                          }`}
                          onClick={() => setActiveDropdown(null)}
                        >
                          <span
                            className={`transition-transform duration-200 group-hover:scale-110 ${
                              isItemActive ? "text-white" : "text-primary-green"
                            }`}
                          >
                            {item.icon}
                          </span>
                          <span>{item.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </>
  );
}

/* ══════════════════════════════════════════════════════════
   NavDropdownsPlain — plain text dropdowns for the sticky nav (no pill borders)
══════════════════════════════════════════════════════════ */
export function NavDropdownsPlain({
  activeDropdown,
  setActiveDropdown,
  pathname,
}: {
  activeDropdown: string | null;
  setActiveDropdown: (v: string | null) => void;
  pathname: string;
}) {
  return (
    <>
      {Object.entries(menuData).map(([title, items]) => {
        const isActive = items.some((item) => pathname === itemPath(title, item));
        return (
          <div
            key={title}
            className="relative group py-3"
            onMouseEnter={() => setActiveDropdown(title)}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/products"
              className={`flex items-center gap-1 font-semibold text-[13px] tracking-wide px-3 py-1.5 transition-all duration-300 ${
                isActive || pathname === "/products" ? "text-brand-primary" : "text-text-secondary hover:text-brand-primary"
              }`}
            >
              {title}
              <ChevronDown
                className={`w-3 h-3 transition-transform duration-300 ${activeDropdown === title ? "rotate-180" : ""}`}
              />
            </Link>

            <AnimatePresence>
              {activeDropdown === title && (
                <motion.div
                  initial={{ opacity: 0, scaleY: 0.85, y: -4 }}
                  animate={{ opacity: 1, scaleY: 1, y: 0 }}
                  exit={{ opacity: 0, scaleY: 0.85, y: -4 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute top-full left-1/2 -translate-x-1/2 w-[280px] bg-white rounded-2xl shadow-2xl border border-gray-200/80 py-3 z-50 origin-top overflow-hidden"
                >
                  <div className="grid grid-cols-1 gap-1 px-2">
                    {items.map((item) => {
                      const p = itemPath(title, item);
                      const isItemActive = pathname === p;
                      return (
                        <Link
                          key={item.name}
                          href={p}
                          className={`flex items-center gap-3 px-4 py-2.5 text-[14px] rounded-xl transition-all group ${
                            isItemActive
                              ? "bg-primary-green text-white shadow-md shadow-primary-green/20 font-bold"
                              : "text-gray-800 hover:bg-[#DCFCE7]/70 hover:text-navy-blue font-semibold"
                          }`}
                          onClick={() => setActiveDropdown(null)}
                        >
                          <span
                            className={`transition-transform duration-200 group-hover:scale-110 ${
                              isItemActive ? "text-white" : "text-primary-green"
                            }`}
                          >
                            {item.icon}
                          </span>
                          <span>{item.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </>
  );
}

/* ══════════════════════════════════════════════════════════
   MobileDrawer — shared mobile off-canvas drawer
══════════════════════════════════════════════════════════ */
export function MobileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[120] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
          />

          {/* Right Slide-Over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            data-lenis-prevent
            className="relative z-10 w-full max-w-[380px] sm:max-w-[400px] bg-white h-full shadow-2xl p-7 sm:p-8 flex flex-col overflow-y-auto border-l-2 border-[#0F2D5C]"
          >
            {/* Top Brand + Close Circle */}
            <div className="flex items-start justify-between gap-4 mb-7">
              <Link href="/" className="flex items-center gap-3 group" onClick={onClose}>
                <Image
                  src="/logo.png"
                  alt="Hanvrix Logo"
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain"
                />
                <div className="flex flex-col text-left">
                  <span className="text-xl font-black tracking-tight text-[#0F2D5C] leading-none">
                    HANVRIX<span className="text-primary-green">.</span>
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.18em] text-slate-500 uppercase mt-1">
                    EVERYDAY IS YOURS
                  </span>
                </div>
              </Link>

              <button
                onClick={onClose}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full bg-[#0F2D5C] hover:bg-primary-green text-white flex items-center justify-center shadow-md transition-colors duration-300 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Mobile & Tablet Navigation Links (hidden on desktop) */}
            <div className="lg:hidden mb-6 pb-6 border-b border-slate-200/80 space-y-2 text-left">
              {navLinks.map((link) => {
                if (link.name === "Products") {
                  return Object.entries(menuData).map(([title, items]) => {
                    const isExpanded = expandedSection === title;
                    return (
                      <div key={title} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Link
                            href="/products"
                            onClick={onClose}
                            className={`text-base font-extrabold py-1 transition-colors ${
                              pathname === "/products" ? "text-primary-green" : "text-[#0F2D5C] hover:text-primary-green"
                            }`}
                          >
                            {title}
                          </Link>
                          <button
                            onClick={() => setExpandedSection(isExpanded ? null : title)}
                            className="p-1.5 text-[#0F2D5C] hover:text-primary-green"
                          >
                            <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                          </button>
                        </div>
                        {isExpanded && (
                          <div className="pl-3 space-y-1.5 border-l-2 border-primary-green/30">
                            {items.map((item) => {
                              const p = itemPath(title, item);
                              return (
                                <Link
                                  key={item.name}
                                  href={p}
                                  onClick={onClose}
                                  className={`flex items-center gap-2.5 py-1 text-sm font-bold ${
                                    pathname === p ? "text-primary-green" : "text-slate-600 hover:text-[#0F2D5C]"
                                  }`}
                                >
                                  <span className="text-primary-green">{item.icon}</span>
                                  <span>{item.name}</span>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  });
                }
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={onClose}
                    className={`block text-base font-extrabold py-1 transition-colors ${
                      pathname === link.href ? "text-primary-green" : "text-[#0F2D5C] hover:text-primary-green"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Company Description (Desktop only) */}
            <p className="hidden lg:block text-slate-900 text-base sm:text-[17px] leading-relaxed font-medium text-left mb-7">
              <span className="text-[#0F2D5C] font-bold">Hanvrix</span> is a technology and digital solutions company helping startups,
              small businesses, and growing companies improve their business with websites,
              software, ERP solutions, and digital marketing. We help businesses{" "}
              <span className="text-[#0F2D5C] font-semibold">
                work smarter, save time, and grow faster
              </span>{" "}
              with the right technology.
            </p>

            {/* Contact Info */}
            <div className="text-left space-y-4 mb-7">
              <div>
                <h3 className="text-lg font-black text-[#0F2D5C] tracking-tight">
                  Contact Info
                </h3>
                <div
                  aria-hidden="true"
                  className="h-[2.5px] w-24 rounded-full mt-1.5"
                  style={{
                    background: "linear-gradient(90deg, #0F2D5C 0%, #1E3A8A 45%, transparent 100%)",
                    boxShadow: "0 0 8px rgba(15, 45, 92, 0.25)",
                  }}
                />
              </div>

              <div className="space-y-3.5 text-sm text-slate-700 font-medium">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary-green mt-1 shrink-0" />
                  <span>Salem, Tamil Nadu, India</span>
                </div>

                <a
                  href="mailto:hanvrix@gmail.com"
                  className="flex items-center gap-3 hover:text-primary-green transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary-green shrink-0" />
                  <span>hanvrix@gmail.com</span>
                </a>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-primary-green shrink-0" />
                  <span>Monday – Friday, 9:00 AM – 6:00 PM</span>
                </div>

                <a
                  href="tel:+918838213390"
                  className="flex items-center gap-3 hover:text-primary-green transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary-green shrink-0" />
                  <span>+91 8838213390</span>
                </a>
              </div>
            </div>

            {/* Social Media Square Buttons */}
            <div className="flex items-center gap-2.5">
              {[
                { name: "Facebook", icon: <Facebook className="w-4 h-4" />, href: "https://www.facebook.com/hanvrix" },
                { name: "Instagram", icon: <Instagram className="w-4 h-4" />, href: "https://www.instagram.com/hanvrix?stkn=NnB1MXFqZWQ3NHlq" },
                { name: "Twitter", icon: <Twitter className="w-4 h-4" />, href: "https://x.com/hanvrix_tech" },
                { name: "LinkedIn", icon: <Linkedin className="w-4 h-4" />, href: "https://www.linkedin.com/company/hanvrix/" },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="w-10 h-10 rounded-lg bg-white border border-[#0F2D5C] text-primary-green hover:bg-primary-green hover:border-primary-green hover:text-[#0F2D5C] flex items-center justify-center transition-all duration-300"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ══════════════════════════════════════════════════════════
   EmbeddedNav — nav INSIDE any hero section/card
   Used by: HeroNav (homepage) and BreadcrumbHeader (inner pages)
══════════════════════════════════════════════════════════ */
export function EmbeddedNav() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <nav
        onMouseLeave={() => setActiveDropdown(null)}
        className="relative z-50 flex items-center justify-between px-6 sm:px-8 lg:px-12 py-3"
      >
        {/* Left: Logo + Vertical Divider + Nav Menus */}
        <div className="flex items-center gap-5 lg:gap-7 min-w-0">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group shrink-0">
            <div className="relative transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Hanvrix Logo"
                width={56}
                height={56}
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
              />
            </div>
            <span className="relative inline-flex flex-col text-2xl font-black tracking-tighter text-white leading-none">
              <span>
                HANVRIX<span className="text-brand-primary">.</span>
              </span>
              <span
                aria-hidden="true"
                className="h-[2.5px] rounded-full mt-1"
                style={{
                  width: "56%",
                  marginLeft: "44%",
                  background: "linear-gradient(90deg, #15803D 0%, #22C55E 40%, transparent 100%)",
                  boxShadow: "0 0 8px rgba(34, 197, 94, 0.45)",
                }}
              />
            </span>
          </Link>

          {/* Vertical Divider Line */}
          <span
            aria-hidden="true"
            className="hidden lg:block h-7 w-px bg-white/20 shrink-0"
          />

          {/* Nav Menus */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isMega = link.name === "Services" || link.name === "Products";
              const isOpen = activeDropdown === link.name;
              const isActive = pathname === link.href || (isMega && pathname.startsWith(link.href));
              if (isMega) {
                return (
                  <div
                    key={link.name}
                    onMouseEnter={() => setActiveDropdown(link.name)}
                    className="py-2"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setActiveDropdown(null)}
                      className={`relative overflow-hidden group/pill flex items-center gap-1 font-semibold text-[13px] tracking-wide px-4 py-1.5 rounded-full border transition-colors duration-300 ${
                        isActive || isOpen
                          ? "border-brand-primary text-brand-primary bg-brand-primary/10"
                          : "border-white/15 text-white/80 hover:border-brand-primary hover:text-white"
                      }`}
                    >
                      {!(isActive || isOpen) && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 -translate-x-full group-hover/pill:translate-x-0 bg-brand-primary/20 transition-transform duration-300 ease-out rounded-full pointer-events-none"
                        />
                      )}
                      <span className="relative z-10">{link.name}</span>
                      <ChevronDown
                        className={`relative z-10 w-3 h-3 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </Link>
                  </div>
                );
              }
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setActiveDropdown(null)}
                  className={`relative overflow-hidden group font-semibold text-[13px] tracking-wide px-4 py-1.5 rounded-full border transition-colors duration-300 ${
                    isActive
                      ? "border-brand-primary text-brand-primary bg-brand-primary/10"
                      : "border-white/15 text-white/80 hover:border-brand-primary hover:text-white"
                  }`}
                >
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-brand-primary/20 transition-transform duration-300 ease-out rounded-full pointer-events-none"
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="w-11 h-11 rounded-full bg-primary-green hover:bg-[#0F2D5C] border border-white/15 text-white flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group"
          >
            <div className="flex flex-col gap-[4.5px] w-[18px]">
              <span className="h-[2px] w-[11px] ml-auto rounded-full bg-white transition-all duration-300 group-hover:w-full" />
              <span className="h-[2px] w-full rounded-full bg-white" />
              <span className="h-[2px] w-[11px] mr-auto rounded-full bg-white transition-all duration-300 group-hover:w-full" />
            </div>
          </button>
        </div>

        {/* Full-Width Mega Menu for Services & Products */}
        <AnimatePresence>
          {(activeDropdown === "Services" || activeDropdown === "Products") && (
            <MegaMenuPanel
              menuKey={activeDropdown}
              onClose={() => setActiveDropdown(null)}
            />
          )}
        </AnimatePresence>
      </nav>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

/* ══════════════════════════════════════════════════════════
   StickyNav — fixed top bar that slides in when user scrolls.
   Rendered globally in layout.tsx for ALL pages.
══════════════════════════════════════════════════════════ */
export function StickyNav() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {scrolled && (
          <motion.nav
            initial={{ y: -70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -70, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            onMouseLeave={() => setActiveDropdown(null)}
            className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 sm:px-8 lg:px-12 py-2.5 bg-white/95 backdrop-blur-md shadow-md border-b border-border-light/60"
          >
            {/* Left: Logo + Vertical Divider + Nav Menus */}
            <div className="flex items-center gap-5 lg:gap-7 min-w-0">
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-2 group shrink-0">
                <div className="relative transition-transform duration-300 group-hover:scale-105">
                  <Image src="/logo.png" alt="Hanvrix Logo" width={48} height={48} className="w-11 h-11 sm:w-12 sm:h-12 object-contain" />
                </div>
                <span className="relative inline-flex flex-col text-xl font-black tracking-tighter text-brand-secondary leading-none">
                  <span>
                    HANVRIX<span className="text-brand-primary">.</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-[2.5px] rounded-full mt-1"
                    style={{
                      width: "56%",
                      marginLeft: "44%",
                      background: "linear-gradient(90deg, #15803D 0%, #22C55E 40%, transparent 100%)",
                      boxShadow: "0 0 8px rgba(34, 197, 94, 0.4)",
                    }}
                  />
                </span>
              </Link>

              {/* Vertical Divider Line */}
              <span
                aria-hidden="true"
                className="hidden lg:block h-6 w-px bg-slate-200 shrink-0"
              />

              {/* Nav Menus (light style) */}
              <div className="hidden lg:flex items-center gap-1">
                {navLinks.map((link) => {
                  const isMega = link.name === "Services" || link.name === "Products";
                  const isOpen = activeDropdown === link.name;
                  const isActive = pathname === link.href || (isMega && pathname.startsWith(link.href));
                  if (isMega) {
                    return (
                      <div
                        key={link.name}
                        onMouseEnter={() => setActiveDropdown(link.name)}
                        className="py-2"
                      >
                        <Link
                          href={link.href}
                          onClick={() => setActiveDropdown(null)}
                          className={`inline-flex items-center gap-1 font-semibold text-[13px] tracking-wide px-4 py-1.5 transition-all duration-300 ${
                            isActive || isOpen
                              ? "text-brand-primary"
                              : "text-text-secondary hover:text-brand-primary"
                          }`}
                        >
                          <span>{link.name}</span>
                          <ChevronDown
                            className={`w-3 h-3 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                          />
                        </Link>
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onMouseEnter={() => setActiveDropdown(null)}
                      className={`font-semibold text-[13px] tracking-wide px-4 py-1.5 transition-all duration-300 ${
                        isActive
                          ? "text-brand-primary"
                          : "text-text-secondary hover:text-brand-primary"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="w-10 h-10 rounded-full bg-primary-green hover:bg-[#0F2D5C] border border-primary-green/10 text-white flex items-center justify-center shadow-md transition-all duration-300 hover:scale-105 cursor-pointer group"
              >
                <div className="flex flex-col gap-[4px] w-[16px]">
                  <span className="h-[2px] w-[10px] ml-auto rounded-full bg-white transition-all duration-300 group-hover:w-full" />
                  <span className="h-[2px] w-full rounded-full bg-white" />
                  <span className="h-[2px] w-[10px] mr-auto rounded-full bg-white transition-all duration-300 group-hover:w-full" />
                </div>
              </button>
            </div>

            {/* Full-Width Mega Menu for Services & Products */}
            <AnimatePresence>
              {(activeDropdown === "Services" || activeDropdown === "Products") && (
                <MegaMenuPanel
                  menuKey={activeDropdown}
                  onClose={() => setActiveDropdown(null)}
                />
              )}
            </AnimatePresence>
          </motion.nav>
        )}
      </AnimatePresence>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

/* ══════════════════════════════════════════════════════════
   HeroNav — default export used in homepage page.tsx
   Renders EmbeddedNav (inside hero) + StickyNav (on scroll)
══════════════════════════════════════════════════════════ */
export default function HeroNav() {
  return (
    <>
      <EmbeddedNav />
      <StickyNav />
    </>
  );
}
