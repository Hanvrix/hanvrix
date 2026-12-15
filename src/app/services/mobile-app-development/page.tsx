import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ui/ServiceDetailTemplate";
import { ServiceCapabilitiesDarkGrid } from "@/components/ui/DigitalMarketingServicesList";
import { servicesData } from "@/data/servicesData";

const data = servicesData["mobile-app-development"];

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
};

const MOBILE_APP_SERVICES = [
  {
    num: "01",
    title: "Android App Development",
    desc: "Clean, fast Android applications engineered for smooth performance across smartphones and tablets used by your customers and staff.",
  },
  {
    num: "02",
    title: "iOS App Development",
    desc: "Refined iPhone and iPad experiences built to Apple usability guidelines with crisp animations and dependable stability.",
  },
  {
    num: "03",
    title: "Cross-Platform Apps",
    desc: "Single-codebase React Native & Flutter apps that ship faster on both Android and iOS without sacrificing native speed.",
  },
  {
    num: "04",
    title: "Field & Operations Apps",
    desc: "Offline-ready mobile tools for sales reps, delivery teams, and factory floor supervisors with instant cloud sync.",
  },
  {
    num: "05",
    title: "API & ERP Integration",
    desc: "Real-time connection with your existing website, billing software, CRM, or Textile & Garment ERP backend.",
  },
  {
    num: "06",
    title: "App Store Deployment",
    desc: "End-to-end Google Play Store & Apple App Store publishing, compliance setup, and ongoing OS version updates.",
  },
];

export default function MobileAppDevelopmentPage() {
  return (
    <ServiceDetailTemplate
      service={data}
      extraSection={
        <ServiceCapabilitiesDarkGrid
          eyebrow="Our Mobile App Services"
          titleLight="Mobile App Solutions"
          titleBold="Built for Daily Reliability"
          items={MOBILE_APP_SERVICES}
        />
      }
    />
  );
}
