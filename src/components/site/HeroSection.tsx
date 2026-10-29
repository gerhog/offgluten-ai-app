import Link from "next/link";
import { siteTheme } from "./theme";
import { WheatMark } from "./WheatMark";
import { AssistantPeekCard } from "./AssistantPeekCard";
import { ProductScenario } from "./ProductScenario";

type Props = {
  variant: "a" | "b" | "c";
};

// Shared copy for both variants — only the right-side visual differs.
const HEADLINE = "Жизнь без глютена — понятнее каждый день";
const SUBTEXT =
  "Помогаем разобраться в составе продуктов, питании и вопросах о глютене — для себя и ребёнка.";

export function HeroSection({ variant }: Props) {
  return (
    <section
      style={{
        maxWidth: 1360,
        margin: "0 auto",
        padding: "64px 64px 120px",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        alignItems: "center",
        gap: 48,
      }}
    >
      <div style={{ maxWidth: 560 }}>
        <h1
          style={{
            fontSize: 58,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: siteTheme.textDark,
            margin: "0 0 24px",
          }}
        >
          {HEADLINE}
        </h1>
        <p
          style={{
            fontSize: 18,
            lineHeight: 1.6,
            color: siteTheme.textMuted,
            margin: "0 0 36px",
            maxWidth: 440,
          }}
        >
          {SUBTEXT}
        </p>
        <div style={{ display: "flex", gap: 14 }}>
          <Link
            href="/chat"
            style={{
              fontSize: 15.5,
              fontWeight: 600,
              color: siteTheme.textDark,
              background: siteTheme.accentYellow,
              padding: "15px 28px",
              borderRadius: 11,
            }}
          >
            Спросить ассистента
          </Link>
          <Link
            href="/preview/products-soon"
            style={{
              fontSize: 15.5,
              fontWeight: 600,
              color: siteTheme.textDark,
              background: "transparent",
              border: `1.5px solid ${siteTheme.border}`,
              padding: "15px 28px",
              borderRadius: 11,
            }}
          >
            Изучить продукты
          </Link>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {variant === "c" ? (
          <ProductScenario />
        ) : (
          <>
            <div
              style={{
                width: 460,
                height: 460,
                borderRadius: "50%",
                background: `radial-gradient(circle at 32% 28%, ${siteTheme.accentBlue} 0%, ${siteTheme.accentLavender} 55%, ${siteTheme.bgAlt} 100%)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <WheatMark size={340} />
            </div>

            {variant === "b" && <AssistantPeekCard />}
          </>
        )}
      </div>
    </section>
  );
}
