import { ServicePageTemplate } from "@/components/sections/service-page-template";
import { servicePages } from "@/lib/site-data";

export default function ConsultoriaPage() {
  return <ServicePageTemplate content={servicePages.consultoria} />;
}
