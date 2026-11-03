import Link from "next/link";
import { siteTheme } from "./theme";

type Tone = "cream" | "lavender" | "blue";

const TONE_COLORS: Record<Tone, { bg: string; border: string }> = {
  cream: { bg: siteTheme.tileCream, border: siteTheme.tileCreamBorder },
  lavender: { bg: siteTheme.tileLavender, border: siteTheme.tileLavenderBorder },
  blue: { bg: siteTheme.tileBlue, border: siteTheme.tileBlueBorder },
};

type Props = {
  tone: Tone;
  tagColor: string;
  tag: string;
  title: React.ReactNode;
  description: string;
  actionLabel: string;
  actionHref: string;
  visual: React.ReactNode;
};

// Shared card shell for the "С чем вам помочь?" tiles. Equal card height and
// bottom-aligned actions come from the flex column + margin-top:auto on the
// action row, same approach regardless of how much title/description text
// each tone has.
export function HelpCard({ tone, tagColor, tag, title, description, actionLabel, actionHref, visual }: Props) {
  const colors = TONE_COLORS[tone];

  return (
    <article
      className="help-article"
      style={{
        borderRadius: 22,
        background: colors.bg,
        border: `1px solid ${colors.border}`,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
      }}
    >
      <div className="help-visual">{visual}</div>

      <div className="help-copy" style={{ padding: "20px 22px 22px", display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ fontSize: 10, color: tagColor, marginBottom: 12 }}>{tag}</div>
        <h3 className="help-title" style={{ fontSize: 23, lineHeight: 1.2, letterSpacing: "-0.015em", fontWeight: 600, margin: "0 0 13px", color: siteTheme.textDark }}>
          {title}
        </h3>
        <p style={{ fontSize: 12, lineHeight: 1.7, color: siteTheme.textMuted, margin: "0 0 23px" }}>{description}</p>

        <Link
          href={actionHref}
          className="help-go"
          style={{
            borderTop: `1px solid ${colors.border}`,
            color: siteTheme.textDark,
            fontSize: 11,
            fontWeight: 600,
            padding: "10px 0 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            width: "100%",
            marginTop: "auto",
          }}
        >
          {actionLabel}
          <ArrowIcon />
        </Link>
      </div>
    </article>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
      <path d="M7 17 17 7" strokeLinecap="round" />
      <path d="M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
