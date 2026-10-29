import { siteTheme } from "./theme";

// Small UI fragment shown in Variant B. Deliberately shows the QUESTION being
// asked, not a resolved verdict — must never imply a guaranteed safety
// conclusion about an unknown product.
export function AssistantPeekCard() {
  return (
    <div
      style={{
        position: "absolute",
        left: -18,
        bottom: 28,
        width: 248,
        background: siteTheme.white,
        borderRadius: 16,
        padding: "16px 18px",
        boxShadow: "0 20px 44px rgba(28, 26, 24, 0.14)",
        border: `1px solid ${siteTheme.border}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: "50%",
            background: siteTheme.accentYellowSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 11,
            fontWeight: 700,
            color: siteTheme.textDark,
          }}
        >
          ✳
        </div>
        <span style={{ fontSize: 12.5, fontWeight: 600, color: siteTheme.textMuted }}>
          Ассистент Offgluten
        </span>
      </div>

      <div
        style={{
          background: siteTheme.bgAlt,
          borderRadius: 11,
          padding: "10px 13px",
          fontSize: 13.5,
          lineHeight: 1.45,
          color: siteTheme.textDark,
          marginBottom: 10,
        }}
      >
        А это мне можно?
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={dot(0)} />
        <span style={dot(0.15)} />
        <span style={dot(0.3)} />
        <span style={{ fontSize: 12, color: siteTheme.textMuted, marginLeft: 4 }}>
          проверяет состав…
        </span>
      </div>
    </div>
  );
}

function dot(delay: number): React.CSSProperties {
  return {
    width: 5,
    height: 5,
    borderRadius: "50%",
    background: "#c9c2b4",
    display: "inline-block",
    animation: `peekDotPulse 1.1s ${delay}s infinite ease-in-out`,
  };
}
