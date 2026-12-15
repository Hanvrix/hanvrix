import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ui/ServiceDetailTemplate";
import { ServiceCapabilitiesDarkGrid } from "@/components/ui/DigitalMarketingServicesList";
import { servicesData } from "@/data/servicesData";

const data = servicesData["custom-software"];

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
};

const CUSTOM_SOFTWARE_SERVICES = [
  {
    num: "01",
    title: "Business Workflow Software",
    desc: "Purpose-built internal tools designed around your exact approvals, task handoffs, and daily operational rules.",
  },
  {
    num: "02",
    title: "Inventory & Billing Systems",
    desc: "Automated stock tracking, GST-ready invoicing, purchase orders, and supplier management in one unified dashboard.",
  },
  {
    num: "03",
    title: "CRM & Lead Portals",
    desc: "Centralized customer tracking, follow-up reminders, and sales pipeline visibility tailored to your sales team.",
  },
  {
    num: "04",
    title: "Analytics & Reporting",
    desc: "Live executive dashboards turning raw daily entries into clear revenue, production, and expense insights.",
  },
  {
    num: "05",
    title: "Legacy Data Migration",
    desc: "Smooth, zero-loss transition from scattered Excel sheets or older desktop tools into a modern cloud platform.",
  },
  {
    num: "06",
    title: "Third-Party Integrations",
    desc: "Seamless connections with WhatsApp alerts, payment gateways, barcode scanners, and accounting software.",
  },
];

export default function CustomSoftwarePage() {
  return (
    <ServiceDetailTemplate
      service={data}
      extraSection={
        <ServiceCapabilitiesDarkGrid
          eyebrow="Our Custom Software Services"
          titleLight="Tailored Software Systems"
          titleBold="for Growing Businesses"
          items={CUSTOM_SOFTWARE_SERVICES}
        />
      }
    />
  );
}
