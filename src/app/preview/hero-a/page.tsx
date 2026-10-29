import { SiteHeader } from "@/components/site/SiteHeader";
import { HeroSection } from "@/components/site/HeroSection";
import { VariantSwitcher } from "@/components/site/VariantSwitcher";
import { siteTheme } from "@/components/site/theme";

export const metadata = { title: "Offgluten — Hero A (превью)" };

export default function HeroAPreview() {
  return (
    <div style={{ background: siteTheme.bg, minHeight: "100vh" }}>
      <VariantSwitcher active="a" />
      <SiteHeader />
      <HeroSection variant="a" />
    </div>
  );
}
