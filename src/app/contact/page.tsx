import ContactForm from "@/components/ContactForm";
import { Mail, Phone, MapPin, Clock, Navigation } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { Metadata } from "next";
import BreadcrumbHeader from "@/components/ui/BreadcrumbHeader";

export const metadata: Metadata = {
  title: "Contact Hanvrix | Best Software Company in Salem for IT Support",
  description:
    "Get in touch with Hanvrix, the top software company in Salem. Contact us for Salem IT services, Textile software development, and SaaS solutions.",
};

export default function ContactPage() {
  const nextSteps = [
    {
      num: "01",
      title: "We review your message",
      desc: "Our engineering team reads your requirements and checks the right technical approach.",
    },
    {
      num: "02",
      title: "30-minute discovery call",
      desc: "A specialist walks through your daily workflow, goals, and recommended solution.",
    },
    {
      num: "03",
      title: "Clear roadmap & quote",
      desc: "You receive a transparent scope, timeline, and estimate with zero obligation.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Dark Hero Header */}
      <BreadcrumbHeader title="Contact Us" pageName="Contact" />

      {/* Dark Extension Band so the Form Card Straddles Cleanly */}
      <div aria-hidden="true" className="bg-[#060807] h-16 md:h-20 w-full" />

      {/* 2. Straddling Form Card + Direct Contact & Next Steps */}
      <section className="relative z-20 -mt-16 md:-mt-20 pb-14 lg:pb-20">
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Straddling Contact Form */}
            <div className="lg:col-span-7">
              <FadeIn direction="up">
                <ContactForm />
              </FadeIn>
            </div>

            {/* Right Column: Direct Contact Info + What Happens Next */}
            <div className="lg:col-span-5 lg:pt-24 space-y-10 text-left">
              {/* Direct Contact Rows */}
              <FadeIn direction="up" delay={0.08}>
                <ul className="space-y-6">
                  <li className="flex items-center gap-4">
                    <span className="w-11 h-11 rounded-xl bg-[#DCFCE7]/80 text-primary-green flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 stroke-[1.8]" />
                    </span>
                    <div>
                      <span className="block text-xs sm:text-[13px] text-slate-500">
                        Call our Salem office
                      </span>
                      <a
                        href="tel:+918838213390"
                        className="text-lg sm:text-xl font-bold text-[#0F2D5C] hover:text-primary-green transition-colors tabular-nums"
                      >
                        +91 88382 13390
                      </a>
                    </div>
                  </li>

                  <li className="flex items-center gap-4">
                    <span className="w-11 h-11 rounded-xl bg-[#DCFCE7]/80 text-primary-green flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 stroke-[1.8]" />
                    </span>
                    <div>
                      <span className="block text-xs sm:text-[13px] text-slate-500">
                        Write to our team
                      </span>
                      <a
                        href="mailto:hanvrix@gmail.com"
                        className="text-lg sm:text-xl font-bold text-[#0F2D5C] hover:text-primary-green transition-colors break-all"
                      >
                        hanvrix@gmail.com
                      </a>
                    </div>
                  </li>

                  <li className="flex items-center gap-4">
                    <span className="w-11 h-11 rounded-xl bg-[#DCFCE7]/80 text-primary-green flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 stroke-[1.8]" />
                    </span>
                    <div>
                      <span className="block text-xs sm:text-[13px] text-slate-500">
                        Office location
                      </span>
                      <span className="text-lg sm:text-xl font-bold text-[#0F2D5C]">
                        Salem, Tamil Nadu, India
                      </span>
                    </div>
                  </li>
                </ul>
              </FadeIn>

              {/* What Happens Next Timeline */}
              <FadeIn direction="up" delay={0.14}>
                <div className="pt-8 border-t border-slate-200">
                  <span className="block font-mono text-xs font-semibold text-primary-green tracking-wider uppercase mb-5">
                    What happens next
                  </span>

                  <div className="relative space-y-6 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
                    {nextSteps.map((step) => (
                      <div key={step.num} className="relative pl-11">
                        <span className="absolute left-0 top-0.5 w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center font-mono text-xs font-bold text-primary-green">
                          {step.num}
                        </span>
                        <h3 className="text-[16px] font-bold text-[#0F2D5C] leading-snug">
                          {step.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mt-1">
                          {step.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Offices & Map Locator Section (Soft Surface) */}
      <section className="py-14 lg:py-20 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 lg:px-10">
          <FadeIn direction="up">
            <div className="text-left max-w-3xl mb-10 lg:mb-12">
              <span className="inline-block font-mono text-xs font-semibold text-primary-green tracking-wider uppercase mb-3">
                Our Presence
              </span>
              <h2 className="text-[clamp(2rem,1.4rem+2.2vw,3.125rem)] text-[#0F2D5C] tracking-[-0.02em] leading-[1.08]">
                <span className="block font-light">Salem, Tamil Nadu.</span>
                <span className="block font-bold text-primary-green">
                  And on video everywhere.
                </span>
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Office Info Card */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs text-left space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="font-mono text-xs font-semibold text-primary-green uppercase tracking-wider">
                      Headquarters
                    </span>
                    <h3 className="text-2xl font-bold text-[#0F2D5C] mt-1">
                      Salem Office
                    </h3>
                  </div>
                  <span className="w-10 h-10 rounded-xl bg-[#DCFCE7]/80 text-primary-green flex items-center justify-center">
                    <Navigation className="w-5 h-5" />
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  Serving businesses across Salem, Erode, Tiruppur, Coimbatore,
                  and Chennai — plus remote video consultations for clients
                  worldwide.
                </p>

                <div className="space-y-3 pt-2 text-sm text-[#0F2D5C]">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-primary-green shrink-0" />
                    <span className="font-medium">
                      Salem, Tamil Nadu 636001, India
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-primary-green shrink-0" />
                    <span className="font-medium">
                      Mon – Sat, 9:30 AM – 6:30 PM IST
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-primary-green shrink-0" />
                    <a
                      href="tel:+918838213390"
                      className="font-bold hover:text-primary-green transition-colors"
                    >
                      +91 88382 13390
                    </a>
                  </div>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Salem,Tamil+Nadu,India"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F2D5C] hover:bg-primary-green text-white text-sm font-semibold transition-colors w-full sm:w-fit"
              >
                <Navigation className="w-4 h-4" />
                <span>Open in Google Maps</span>
              </a>
            </div>

            {/* Right Interactive Map */}
            <div className="lg:col-span-7 min-h-[340px] sm:min-h-[400px] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm bg-slate-100">
              <iframe
                title="Hanvrix Salem Office Location"
                src="https://www.google.com/maps?q=Salem,Tamil+Nadu,India&output=embed"
                className="w-full h-full min-h-[340px] sm:min-h-[400px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
