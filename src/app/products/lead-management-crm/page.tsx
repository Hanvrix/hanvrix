import BreadcrumbHeader from "@/components/ui/BreadcrumbHeader";
import {
  BarChart3,
  Zap,
  FileText,
  Users,
  MessageSquare,
  Target,
  Sparkles,
  Phone,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { ServiceCapabilitiesDarkGrid } from "@/components/ui/DigitalMarketingServicesList";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lead Management CRM Software | Hanvrix Salem",
  description:
    "Boost your sales conversions with Hanvrix Lead Management CRM. WhatsApp lead auto-capture, visual Kanban deal pipeline, smart follow-up reminders, and sales team analytics.",
};

export default function LeadManagementCRM() {
  const highlights = [
    { label: "Lead Response Time", value: "< 5 Min" },
    { label: "Conversion Rate", value: "+35%" },
    { label: "Follow-up Rate", value: "100%" },
    { label: "Pipeline Visibility", value: "Realtime" },
  ];

  const features = [
    {
      num: "01",
      title: "Instant WhatsApp & Web Lead Capture",
      description:
        "Automatically capture leads from WhatsApp Business, Facebook Ads, Google Ads, and website forms directly into your central CRM pipeline.",
      icon: MessageSquare,
    },
    {
      num: "02",
      title: "Visual Kanban Drag-and-Drop Pipeline",
      description:
        "Track deal stages seamlessly (New Lead → Initial Call → Demo Scheduled → Proposal Sent → Closed Deal) with intuitive Kanban boards.",
      icon: Target,
    },
    {
      num: "03",
      title: "Smart Lead Scoring & Task Follow-ups",
      description:
        "Prioritize hot prospects with smart lead scoring. Never miss a follow-up with automated WhatsApp & email task reminders.",
      icon: Sparkles,
    },
    {
      num: "04",
      title: "Quotation & Proposal Management",
      description:
        "Generate professional GST quotations and client PDF proposals in under 60 seconds with automated discount logic.",
      icon: FileText,
    },
    {
      num: "05",
      title: "Sales Team Performance Analytics",
      description:
        "Monitor agent call logs, response velocity, lead conversion rates, and revenue forecasts with executive analytics dashboards.",
      icon: BarChart3,
    },
    {
      num: "06",
      title: "Multi-Channel Activity Timeline",
      description:
        "View complete interaction histories for every client, including call notes, WhatsApp chats, email exchanges, and meeting logs.",
      icon: Users,
    },
  ];

  const modules = [
    {
      num: "01",
      title: "WhatsApp Sync",
      desc: "Capture WhatsApp inquiries automatically and trigger instant welcome messages & follow-up reminders.",
    },
    {
      num: "02",
      title: "Kanban Pipeline",
      desc: "Move deals visually across custom sales stages so managers see bottlenecks at a glance.",
    },
    {
      num: "03",
      title: "Lead Scoring",
      desc: "Rank incoming prospects by intent and budget so your team focuses on high-converting deals first.",
    },
    {
      num: "04",
      title: "GST Proposals",
      desc: "Create branded PDF quotations with automated tax calculations and one-click WhatsApp sharing.",
    },
    {
      num: "05",
      title: "Team Analytics",
      desc: "Track daily call volume, response speed, and closed revenue per sales representative.",
    },
    {
      num: "06",
      title: "Automated Follow-ups",
      desc: "Schedule smart reminders and drip notifications so zero leads slip through the cracks.",
    },
  ];

  const timeline = [
    {
      num: "01",
      title: "Pipeline Audit",
      desc: "Understanding your sales stages, channels, and team roles.",
    },
    {
      num: "02",
      title: "CRM Setup",
      desc: "Connecting Meta Ads, website forms, and WhatsApp Business API.",
    },
    {
      num: "03",
      title: "Sales Team Onboarding",
      desc: "Training sales reps and managers on fast, consistent lead follow-ups.",
    },
    {
      num: "04",
      title: "Go Live & Analytics",
      desc: "Live lead tracking with weekly conversion and pipeline insights.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <BreadcrumbHeader
        title="Lead Management CRM"
        pageName="Lead Management CRM"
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
                    Sales Automation &amp; Lead Conversion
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
                  <span className="block font-light">Convert Every Lead</span>
                  <span className="block font-bold text-primary-green">
                    Into a Paying Customer.
                  </span>
                </h1>

                <p className="mt-4 text-slate-600 font-normal text-sm sm:text-base leading-relaxed max-w-xl">
                  Stop losing leads to delayed follow-ups. Capture inquiries
                  instantly from WhatsApp, Meta Ads, and web forms into a visual
                  Kanban deal pipeline built to supercharge your sales team.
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
                      Try Lead CRM Demo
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
                    src="/images/lead_crm.png"
                    alt="Lead Management CRM Sales Pipeline Dashboard"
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
                Sales Capabilities
              </span>
              <h2 className="text-[clamp(1.875rem,1.35rem+2vw,2.875rem)] text-[#0F2D5C] tracking-[-0.02em] leading-[1.08]">
                <span className="block font-light">Engineered to Maximize</span>
                <span className="block font-bold">Sales Productivity.</span>
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                Everything your sales team needs to respond faster, manage
                prospects, and close more deals.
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
        eyebrow="Sales Engine"
        titleLight="Powerful Sales"
        titleBold="Automation Features"
        items={modules}
      />

      {/* 4. Quick Onboarding Architectural Workflow */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-10">
          <FadeIn direction="up">
            <div className="text-left max-w-3xl mb-10">
              <span className="inline-block font-mono text-xs font-semibold text-primary-green tracking-wider uppercase mb-3">
                Quick Onboarding
              </span>
              <h2 className="text-[clamp(1.875rem,1.35rem+2vw,2.75rem)] text-[#0F2D5C] tracking-[-0.02em] leading-[1.08]">
                <span className="font-light">How We Set Up Your</span>{" "}
                <span className="font-bold">Lead CRM</span>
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
              Automated Sales Pipeline
            </span>
            <h2 className="mt-2 text-[clamp(1.875rem,1.35rem+1.8vw,2.75rem)] text-white tracking-[-0.02em] leading-[1.08]">
              <span className="font-light">Ready to Double Your</span>{" "}
              <span className="font-bold text-primary-green">
                Sales Team Efficiency?
              </span>
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Experience the power of automated lead management. Request a live
              CRM demo with custom WhatsApp integration.
            </p>
            <div className="pt-5 flex flex-wrap items-center justify-center gap-3.5">
              <Link href="/contact">
                <Button
                  variant="white"
                  showArrow={true}
                  className="!h-[44px] !py-0.5 !pl-5 !pr-1 text-sm font-bold rounded-xl shadow-lg"
                >
                  Get Free CRM Demo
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
