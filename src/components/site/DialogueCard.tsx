import { siteTheme } from "./theme";

// Two-bubble demo dialogue: a question, and the assistant committing only to
// checking composition/labeling — not a conclusion.
export function DialogueCard() {
  return (
    <div
      style={{
        width: 216,
        background: siteTheme.white,
        borderRadius: 16,
        padding: "14px 16px",
        boxShadow: "0 18px 34px rgba(28,26,24,0.14)",
        border: `1px solid ${siteTheme.border}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <div
          style={{
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: siteTheme.accentYellowSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
            fontWeight: 700,
            color: siteTheme.textDark,
          }}
        >
          ✳
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, color: siteTheme.textMuted }}>
          Ассистент Offgluten
        </span>
      </div>

      <div
        style={{
          alignSelf: "flex-end",
          marginLeft: "auto",
          background: siteTheme.textDark,
          color: siteTheme.white,
          borderRadius: "11px 11px 3px 11px",
          padding: "8px 12px",
          fontSize: 13,
          lineHeight: 1.4,
          marginBottom: 8,
          maxWidth: "80%",
          width: "fit-content",
        }}
      >
        А это мне можно?
      </div>

      <div
        style={{
          background: siteTheme.bgAlt,
          color: siteTheme.textDark,
          borderRadius: "11px 11px 11px 3px",
          padding: "8px 12px",
          fontSize: 13,
          lineHeight: 1.4,
          maxWidth: "85%",
          width: "fit-content",
        }}
      >
        Уточним состав и маркировку.
      </div>
    </div>
  );
}
