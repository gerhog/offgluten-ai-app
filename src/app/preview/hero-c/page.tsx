import { SiteHeader } from "@/components/site/SiteHeader";
import { HeroSection } from "@/components/site/HeroSection";
import { siteTheme } from "@/components/site/theme";

export const metadata = { title: "Offgluten — Hero C (превью)" };

export default function HeroCPreview() {
  return (
    <div style={{ background: siteTheme.bg, minHeight: "100vh" }}>
      <SiteHeader />
      <HeroSection variant="c" />
    </div>
  );
}
