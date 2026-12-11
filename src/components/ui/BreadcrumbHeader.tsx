"use client";

import Link from "next/link";
import { FadeIn } from "./FadeIn";
import { EmbeddedNav } from "@/components/HeroNav";
import HeroGridBg from "@/components/ui/HeroGridBg";

interface BreadcrumbHeaderProps {
  title: string;
  pageName: string;
  parentLink?: {
    name: string;
    href: string;
  };
}

export default function BreadcrumbHeader({ title, pageName, parentLink }: BreadcrumbHeaderProps) {
  return (
    <section className="relative w-full pb-10 md:pb-14 overflow-hidden bg-[#060807]">
      {/* Separate Vertical-Rectangle Grid & Organic Fade Background — same as Home Hero */}
      <HeroGridBg />

      {/* Embedded nav — same as homepage */}
      <EmbeddedNav />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pb-4 pt-4">
        <FadeIn direction="up">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase leading-tight mb-6">
            {title}
          </h1>
          <div className="flex items-center justify-center space-x-2 text-[14px] font-bold text-gray-300">
            <Link href="/" className="hover:text-primary-green transition-colors">
              Home
            </Link>
            <span className="text-white/30">/</span>
            {parentLink && (
              <>
                <Link href={parentLink.href} className="hover:text-primary-green transition-colors">
                  {parentLink.name}
                </Link>
                <span className="text-white/30">/</span>
              </>
            )}
            <span className="text-primary-green">{pageName}</span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
