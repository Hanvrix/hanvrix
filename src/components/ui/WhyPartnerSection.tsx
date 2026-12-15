"use client";

import { motion } from "framer-motion";
import {
  Compass,
  Target,
  Layers,
  MessageSquare,
  Globe,
  Headphones,
} from "lucide-react";

const PARTNER_REASONS = [
  {
    title: "We Understand Your Business",
    icon: Compass,
    description:
      "Every business is different. We take time to understand your needs, challenges, and goals before suggesting the right solutions.",
  },
  {
    title: "Your Goals Come First",
    icon: Target,
    description:
      "Your business growth is our priority. We focus on creating solutions that match your needs and help you achieve your goals.",
  },
  {
    title: "Solutions Made for Your Needs",
    icon: Layers,
    description:
      "We don't believe in one solution for everyone. We create websites, software, and business solutions that fit the way you work.",
  },
  {
    title: "Simple & Clear Communication",
    icon: MessageSquare,
    description:
      "We keep things clear and straightforward. From the first discussion to project delivery, we make sure you understand every step.",
  },
  {
    title: "One Partner for Multiple Needs",
    icon: Globe,
    description:
      "From websites and software to business management and digital marketing, we bring different solutions together under one roof.",
  },
  {
    title: "Support Beyond Delivery",
    icon: Headphones,
    description:
      "Our relationship doesn't end when a project is completed. We stay connected, provide support, and help improve your solutions as your business grows.",
  },
];

export default function WhyPartnerSection() {
  return (
    <div className="mt-8 lg:mt-10 pt-2 max-w-[1360px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Column: Sticky Editorial Statement (locks at top while right side scrolls through all 6 items) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 self-start text-left">
          <div className="mb-4">
            <span className="inline-block text-xs sm:text-[13px] font-semibold text-primary-green tracking-wide">
              Why partner with us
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

          <h2 className="text-[clamp(1.75rem,1.25rem+1.6vw,2.5rem)] font-light text-[#0F2D5C] tracking-[-0.02em] leading-[1.16]">
            At Hanvrix, we bring ideas and solutions together to make everyday business easier,{" "}
            <span className="font-bold">help businesses reach more customers, and create better opportunities for growth.</span>
          </h2>
        </div>

        {/* Right Column: 6 Stacked Editorial Items with 1px Hairlines */}
        <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200 text-left">
          {PARTNER_REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="py-8 sm:py-10"
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 stroke-[1.6] text-primary-green shrink-0" />
                  <h3 className="text-2xl sm:text-[26px] font-medium text-[#0F2D5C] tracking-tight leading-snug">
                    {item.title}
                  </h3>
                </div>

                <p className="text-[14px] sm:text-[15px] text-slate-600 leading-[1.7] font-normal max-w-2xl">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
