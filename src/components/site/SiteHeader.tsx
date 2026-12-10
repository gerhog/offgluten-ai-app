import Link from "next/link";
import { siteTheme } from "./theme";
import { MINIAPP_CHAT_URL, MINIAPP_LOGIN_URL } from "./miniappLinks";

// Compact header per composition reference: logo + nav + auth entry, lots of
// breathing room, no heavy border. Nav items without a real destination yet
// are rendered as plain text, not dead links. Scanner and catalog are
// separate not-yet-built sections, each with its own clearly-marked preview
// stub — not grouped under one generic "soon" page.
//
// "Ассистент" and "Войти" point at the real, already-deployed miniapp
// (see miniappLinks.ts) — a temporary bridge from this static preview to the
// live app, not a merge of the two. Scanner/products stay on their local
// preview stubs; they aren't built in the real app yet either.
const NAV_ITEMS: Array<{ label: string; href?: string }> = [
  { label: "Ассистент", href: MINIAPP_CHAT_URL },
  { label: "Сканер упаковки", href: "/preview/scanner-soon" },
  { label: "Безглютеновые продукты", href: "/preview/products-soon" },
  { label: "База знаний" },
];

// Logo target is a stand-in for the future public "/" homepage — "/" itself
// is still the authenticated-app redirect route and not part of this preview.
const HOME_HREF = "/preview/hero-a";

export function SiteHeader() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "28px 64px",
        maxWidth: 1360,
        margin: "0 auto",
      }}
    >
      <Link href={HOME_HREF}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/LOGO.png" alt="Offgluten" style={{ height: 22 }} />
      </Link>

      <nav style={{ display: "flex", alignItems: "center", gap: 36 }}>
        {NAV_ITEMS.map((item) =>
          item.href ? (
            <Link
              key={item.label}
              href={item.href}
              style={{ fontSize: 15, color: siteTheme.textDark, fontWeight: 500 }}
            >
              {item.label}
            </Link>
          ) : (
            <span
              key={item.label}
              style={{ fontSize: 15, color: siteTheme.textMuted, fontWeight: 500 }}
              title="Раздел ещё не реализован"
            >
              {item.label}
            </span>
          )
        )}
      </nav>

      <Link
        href={MINIAPP_LOGIN_URL}
        style={{
          fontSize: 14.5,
          fontWeight: 600,
          color: siteTheme.textDark,
          padding: "10px 22px",
          borderRadius: 9,
          border: `1.5px solid ${siteTheme.border}`,
          background: siteTheme.white,
        }}
      >
        Войти
      </Link>
    </header>
  );
}
