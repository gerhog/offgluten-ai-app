import { siteTheme } from "./theme";

// Overlapping "torn label" fragment — shows composition text and a calm
// (not alarming) highlight on the trace-warning line. No verdict, no icon
// implying certification or a pass/fail result.
export function LabelFragment() {
  return (
    <div
      style={{
        width: 196,
        background: siteTheme.white,
        borderRadius: 14,
        padding: "14px 16px",
        boxShadow: "0 16px 30px rgba(28,26,24,0.12)",
        border: `1px solid ${siteTheme.border}`,
      }}
    >
      <p style={{ fontSize: 10.5, fontWeight: 700, color: siteTheme.textMuted, margin: "0 0 8px", letterSpacing: "0.04em" }}>
        СОСТАВ
      </p>
      <p style={{ fontSize: 13, color: siteTheme.textDark, margin: "0 0 10px", lineHeight: 1.45 }}>
        Рисовая крупа, соль.
      </p>
      <p
        style={{
          fontSize: 12,
          color: siteTheme.textDark,
          lineHeight: 1.4,
          margin: 0,
          background: siteTheme.accentYellowSoft,
          display: "inline-block",
          padding: "3px 8px",
          borderRadius: 6,
        }}
      >
        Может содержать следы пшеницы
      </p>
    </div>
  );
}
