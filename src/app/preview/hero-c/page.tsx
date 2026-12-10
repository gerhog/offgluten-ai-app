import { SiteHeader } from "@/components/site/SiteHeader";
import { HeroSection } from "@/components/site/HeroSection";
import { HelpCardsSection } from "@/components/site/HelpCardsSection";
import { PersonalScanSection } from "@/components/site/PersonalScanSection";
import { EverydayQuestionsSection } from "@/components/site/EverydayQuestionsSection";
import { AnswerFoundationsSection } from "@/components/site/AnswerFoundationsSection";
import { ProductCatalogSection } from "@/components/site/ProductCatalogSection";
import { FaqSection } from "@/components/site/FaqSection";
import { FinalCtaSection } from "@/components/site/FinalCtaSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { siteTheme } from "@/components/site/theme";

export const metadata = { title: "Offgluten — Hero C (превью)" };

export default function HeroCPreview() {
  return (
    <div style={{ background: siteTheme.bg, minHeight: "100vh" }}>
      <SiteHeader />
      <HeroSection variant="c" />
      <HelpCardsSection />
      <PersonalScanSection />
      <EverydayQuestionsSection />
      <AnswerFoundationsSection />
      <ProductCatalogSection />
      <FaqSection />
      <FinalCtaSection />
      <SiteFooter />
    </div>
  );
}
