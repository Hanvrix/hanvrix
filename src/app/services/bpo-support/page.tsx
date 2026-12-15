import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ui/ServiceDetailTemplate";
import { ServiceCapabilitiesDarkGrid } from "@/components/ui/DigitalMarketingServicesList";
import { servicesData } from "@/data/servicesData";

const data = servicesData["bpo-support"];

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
};

const BPO_SUPPORT_SERVICES = [
  {
    num: "01",
    title: "24/7 Uptime Monitoring",
    desc: "Round-the-clock server, website, and application health checks with instant alerts and rapid issue resolution.",
  },
  {
    num: "02",
    title: "Website Maintenance",
    desc: "Regular content updates, UI refinements, broken-link checks, and continuous speed optimization.",
  },
  {
    num: "03",
    title: "Security & Cloud Backups",
    desc: "Scheduled encrypted backups, SSL management, vulnerability patching, and proactive malware protection.",
  },
  {
    num: "04",
    title: "Dedicated Helpdesk",
    desc: "Responsive technical and customer support via phone, WhatsApp, email, and ticket tracking.",
  },
  {
    num: "05",
    title: "Data & Back-Office Ops",
    desc: "Accurate catalog updates, order processing, reporting, and structured back-office operational support.",
  },
  {
    num: "06",
    title: "Performance Scaling",
    desc: "Database tuning, caching improvements, and server upgrades so your systems stay fast as traffic grows.",
  },
];

export default function BpoSupportPage() {
  return (
    <ServiceDetailTemplate
      service={data}
      extraSection={
        <ServiceCapabilitiesDarkGrid
          eyebrow="Our Support & BPO Services"
          titleLight="Always-On Technical Care"
          titleBold="& Operations Support"
          items={BPO_SUPPORT_SERVICES}
        />
      }
    />
  );
}
