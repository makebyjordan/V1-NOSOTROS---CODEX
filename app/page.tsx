import { AuditSpotlight } from "@/components/home/audit-spotlight";
import { BrandManifesto } from "@/components/home/brand-manifesto";
import { BusinessBenefits } from "@/components/home/business-benefits";
import { FinalCta } from "@/components/home/final-cta";
import { HomeHero } from "@/components/home/home-hero";
import { HowWeHelp } from "@/components/home/how-we-help";
import { PillarsPreview } from "@/components/home/pillars-preview";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <BrandManifesto />
      <HowWeHelp />
      <PillarsPreview />
      <AuditSpotlight />
      <BusinessBenefits />
      <FinalCta />
    </>
  );
}
