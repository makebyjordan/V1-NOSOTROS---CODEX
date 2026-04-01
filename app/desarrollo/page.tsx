import { ServicePageTemplate } from "@/components/sections/service-page-template";
import { servicePages } from "@/lib/site-data";

export default function DesarrolloPage() {
  return <ServicePageTemplate content={servicePages.desarrollo} />;
}
