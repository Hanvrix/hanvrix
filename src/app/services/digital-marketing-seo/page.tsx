import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ui/ServiceDetailTemplate";
import DigitalMarketingServicesList from "@/components/ui/DigitalMarketingServicesList";
import { servicesData } from "@/data/servicesData";

const data = servicesData["digital-marketing-seo"];

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
};

export default function DigitalMarketingSeoPage() {
  return (
    <ServiceDetailTemplate
      service={data}
      extraSection={<DigitalMarketingServicesList />}
    />
  );
}
