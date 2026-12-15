import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ui/ServiceDetailTemplate";
import IndustryVerticalsSection from "@/components/ui/IndustryVerticalsSection";
import { servicesData } from "@/data/servicesData";

const data = servicesData["website-development"];

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
};

export default function WebsiteDevelopmentPage() {
  return (
    <ServiceDetailTemplate
      service={data}
      extraSection={<IndustryVerticalsSection />}
    />
  );
}
