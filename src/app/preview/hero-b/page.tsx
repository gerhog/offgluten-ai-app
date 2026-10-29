import { SiteHeader } from "@/components/site/SiteHeader";
import { HeroSection } from "@/components/site/HeroSection";
import { VariantSwitcher } from "@/components/site/VariantSwitcher";
import { siteTheme } from "@/components/site/theme";

export const metadata = { title: "Offgluten — Hero B (превью)" };

export default function HeroBPreview() {
  return (
    <div style={{ background: siteTheme.bg, minHeight: "100vh" }}>
      <style>{`
        @keyframes peekDotPulse {
          0%, 80%, 100% { opacity: 0.35; transform: scale(0.85); }
          40% { opacity: 1; transform: scale(1); }
        }
      `}</style>
      <VariantSwitcher active="b" />
      <SiteHeader />
      <HeroSection variant="b" />
    </div>
  );
}
