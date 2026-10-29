import { siteTheme } from "./theme";

// CSS/SVG product-package mockup — a generic crispbread ("хлебцы") pouch.
// Fictional brand, no real product implied. Built entirely with shapes/
// typography so it reads as a tidy product shot, not a grey placeholder.
export function ProductPackage() {
  return (
    <div
      style={{
        width: 236,
        height: 318,
        borderRadius: "26px 26px 34px 34px",
        background: "linear-gradient(170deg, #fffaf0 0%, #faf3e2 100%)",
        border: `1px solid ${siteTheme.border}`,
        boxShadow: "0 28px 46px rgba(60, 45, 20, 0.16), 0 2px 6px rgba(60, 45, 20, 0.06)",
        position: "relative",
        padding: "22px 20px 18px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Fold crease */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          bottom: 0,
          width: 1,
          background: "rgba(60, 45, 20, 0.07)",
        }}
      />

      {/* Brand mark */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
        <span
          style={{
            width: 18,
            height: 18,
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
        </span>
        <span
          style={{
            fontSize: 12.5,
            fontWeight: 700,
            letterSpacing: "0.04em",
            color: siteTheme.textDark,
          }}
        >
          ПРОСТО·ЗЛАКИ
        </span>
      </div>
      <span style={{ fontSize: 10.5, color: siteTheme.textMuted, marginBottom: 14 }}>
        условный бренд
      </span>

      {/* Window with product contents */}
      <div
        style={{
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: "#fffdf8",
          border: `1.5px solid ${siteTheme.border}`,
          boxShadow: "inset 0 2px 10px rgba(60,45,20,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 16,
        }}
      >
        <svg width="118" height="118" viewBox="0 0 118 118">
          {[
            [40, 38, 24],
            [78, 42, 21],
            [36, 76, 22],
            [76, 80, 19],
            [58, 58, 18],
          ].map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r} fill="#f1e2b8" stroke="#e3cf93" strokeWidth={1.5} />
              <circle cx={cx} cy={cy} r={r * 0.62} fill="none" stroke="#e8d7a4" strokeWidth={1} />
              <circle cx={cx} cy={cy} r={r * 0.3} fill="none" stroke="#e8d7a4" strokeWidth={1} />
            </g>
          ))}
        </svg>
      </div>

      <span
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: siteTheme.textDark,
          marginBottom: 2,
        }}
      >
        Рисовые хлебцы
      </span>
      <span style={{ fontSize: 10.5, color: siteTheme.textMuted }}>без глютена в рецептуре</span>
    </div>
  );
}
