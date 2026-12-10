import Link from "next/link";
import { siteTheme } from "./theme";
import { WheatMark } from "./WheatMark";
import { AssistantPeekCard } from "./AssistantPeekCard";
import { PhoneScanner } from "./PhoneScanner";
import { MINIAPP_CHAT_URL } from "./miniappLinks";

type Props = {
  variant: "a" | "b" | "c";
};

// A/B keep their original single-line headline/description untouched — only
// C's text styling was revised (two forced lines, smaller size, tighter
// spacing to the actions row).
const HEADLINE_AB = "Жизнь без глютена — понятнее каждый день";
const HEADLINE_C_LINES = ["Жизнь без глютена —", "понятнее каждый день."];
const SUBTEXT =
  "Помогаем разобраться в составе продуктов, питании и вопросах о глютене — для себя и ребёнка.";

// Variant C (scanner concept) uses its own action pair per
// docs/design/hero-scanner-handoff.md — the scanner isn't built yet, so its
// primary action routes to a clearly-marked preview stub, not a real feature.
// "Спросить ассистента" in both variants points at the real, already-deployed
// miniapp (see miniappLinks.ts) — the assistant already exists there.
const ACTIONS = {
  ab: {
    primary: { label: "Спросить ассистента", href: MINIAPP_CHAT_URL },
    secondary: { label: "Изучить продукты", href: "/preview/products-soon" },
  },
  c: {
    primary: { label: "Проверить продукт", href: "/preview/scanner-soon" },
    secondary: { label: "Спросить ассистента", href: MINIAPP_CHAT_URL },
  },
};

export function HeroSection({ variant }: Props) {
  const isC = variant === "c";
  const actions = isC ? ACTIONS.c : ACTIONS.ab;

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
            fontSize: isC ? 50 : 58,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: siteTheme.textDark,
            margin: "0 0 24px",
            maxWidth: isC ? 560 : undefined,
          }}
        >
          {isC ? (
            <>
              {HEADLINE_C_LINES[0]}
              <br />
              {HEADLINE_C_LINES[1]}
            </>
          ) : (
            HEADLINE_AB
          )}
        </h1>
        <p
          style={{
            fontSize: 18,
            lineHeight: 1.6,
            color: siteTheme.textMuted,
            margin: isC ? "0 0 20px" : "0 0 36px",
            maxWidth: 440,
          }}
        >
          {SUBTEXT}
        </p>
        <div style={{ display: "flex", gap: 14 }}>
          <Link
            href={actions.primary.href}
            style={{
              fontSize: 15.5,
              fontWeight: 600,
              color: siteTheme.textDark,
              background: siteTheme.accentYellow,
              padding: "15px 28px",
              borderRadius: 11,
            }}
          >
            {actions.primary.label}
          </Link>
          <Link
            href={actions.secondary.href}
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
            {actions.secondary.label}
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
        {isC ? (
          <PhoneScanner />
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
