"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/types/contact";
import { Loader2, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import Button from "./ui/Button";

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactInput) => {
    setIsSubmitting(true);
    setStatus("idle");
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to submit form");
      }

      setStatus("success");
      setMessage("Message sent successfully. We'll be in touch soon.");
      reset();
    } catch (error: any) {
      setStatus("error");
      setMessage(error.message || "Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl p-6 sm:p-10 border border-slate-200/80 shadow-[0_24px_60px_-20px_rgba(15,45,92,0.16)]">
      <div className="mb-6 pb-5 border-b border-slate-200/70 text-left">
        <h2 className="text-[clamp(1.625rem,1.3rem+1vw,2.125rem)] text-[#0F2D5C] tracking-[-0.025em] leading-tight">
          <span className="font-light">Send us</span>{" "}
          <span className="font-bold text-primary-green">a message</span>
        </h2>
        <p className="mt-1.5 text-slate-500 font-normal text-sm">
          Fields marked <span className="text-red-500">*</span> are required.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2 text-left">
            <label className="text-[13px] font-bold text-brand-secondary  tracking-wider">Name *</label>
            <input
              {...register("name")}
              placeholder="John Doe"
              className={`w-full px-5 h-12 rounded-[10px] bg-slate-50 border ${errors.name ? "border-red-500" : "border-border-light"} focus:border-brand-primary focus:bg-white focus:outline-none transition-all duration-300 placeholder:text-gray-400 text-brand-secondary text-[14px] font-medium`}
            />
          </div>

          <div className="space-y-2 text-left">
            <label className="text-[13px] font-bold text-brand-secondary  tracking-wider">Email *</label>
            <input
              {...register("email")}
              type="email"
              placeholder="john@company.com"
              className={`w-full px-5 h-12 rounded-[10px] bg-slate-50 border ${errors.email ? "border-red-500" : "border-border-light"} focus:border-brand-primary focus:bg-white focus:outline-none transition-all duration-300 placeholder:text-gray-400 text-brand-secondary text-[14px] font-medium`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className="space-y-2 text-left">
            <label className="text-[13px] font-bold text-brand-secondary  tracking-wider">Company *</label>
            <input
              {...register("company")}
              placeholder="Your Company Inc."
              className={`w-full px-5 h-12 rounded-[10px] bg-slate-50 border ${errors.company ? "border-red-500" : "border-border-light"} focus:border-brand-primary focus:bg-white focus:outline-none transition-all duration-300 placeholder:text-gray-400 text-brand-secondary text-[14px] font-medium`}
            />
          </div>

          <div className="space-y-2 text-left">
            <label className="text-[13px] font-bold text-brand-secondary  tracking-wider">Job Title *</label>
            <input
              {...register("jobTitle")}
              placeholder="e.g. CTO, Director"
              className={`w-full px-5 h-12 rounded-[10px] bg-slate-50 border ${errors.jobTitle ? "border-red-500" : "border-border-light"} focus:border-brand-primary focus:bg-white focus:outline-none transition-all duration-300 placeholder:text-gray-400 text-brand-secondary text-[14px] font-medium`}
            />
          </div>
        </div>

        <div className="space-y-2 mt-6 text-left">
          <label className="text-[13px] font-bold text-brand-secondary  tracking-wider">Phone Number *</label>
          <input
            {...register("phone")}
            placeholder="+91 98765 43210"
            className={`w-full px-5 h-12 rounded-[10px] bg-slate-50 border ${errors.phone ? "border-red-500" : "border-border-light"} focus:border-brand-primary focus:bg-white focus:outline-none transition-all duration-300 placeholder:text-gray-400 text-brand-secondary text-[14px] font-medium`}
          />
        </div>

        <div className="space-y-2 mt-6 text-left">
          <label className="text-[13px] font-bold text-brand-secondary  tracking-wider">Message *</label>
          <textarea
            {...register("message")}
            rows={4}
            placeholder="Tell us about your specific needs..."
            className={`w-full px-5 py-3 rounded-[10px] bg-slate-50 border ${errors.message ? "border-red-500" : "border-border-light"} focus:border-brand-primary focus:bg-white focus:outline-none transition-all duration-300 resize-none placeholder:text-gray-400 text-brand-secondary text-[14px] font-medium`}
          />
        </div>

        <div className="space-y-2 mt-6 mb-8 text-left">
          <label className="text-[13px] font-bold text-brand-secondary  tracking-wider">Additional Details</label>
          <input
            {...register("details")}
            placeholder="Any additional software specs or scale details..."
            className="w-full px-5 h-12 rounded-[10px] bg-slate-50 border border-border-light focus:border-brand-primary focus:bg-white focus:outline-none transition-all duration-300 placeholder:text-gray-400 text-brand-secondary text-[14px] font-medium"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="m-0 text-xs sm:text-sm text-slate-500 font-normal">
            We reply within one business day.
          </p>
          <Button
            type="submit"
            disabled={isSubmitting}
            variant="primary"
            showArrow={true}
            className="px-7 !h-[46px]"
          >
            {isSubmitting ? "Sending Message..." : "Send Message"}
          </Button>
        </div>

        {status === "success" && (
          <div className="mt-6 flex items-center space-x-3 text-emerald-700 bg-emerald-50 p-4 rounded-[10px] border border-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <p className="font-semibold text-[13px]">{message}</p>
          </div>
        )}

        {status === "error" && (
          <div className="mt-6 flex items-center space-x-3 text-red-700 bg-red-50 p-4 rounded-[10px] border border-red-200">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <p className="font-semibold text-[13px]">{message}</p>
          </div>
        )}
      </form>
    </div>
  );
};

export default ContactForm;
