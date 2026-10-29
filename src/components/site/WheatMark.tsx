import { siteTheme } from "./theme";

// TEMPORARY placeholder for the final brand illustration.
// Spec for the real asset: an original, volumetric, matte gold/yellow
// crossed-out wheat ear — soft directional light + soft shadow, reading as
// a brand illustration (not an official certification mark, not a flat icon,
// not a stock photo). Likely delivered as a transparent PNG/WebP or a
// hand-tuned SVG once the illustration is generated separately.
export function WheatMark({ size = 320 }: { size?: number }) {
  const stage = size;
  const strokeW = size * 0.034;

  return (
    <div
      style={{
        position: "relative",
        width: stage,
        height: stage,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg
        width={stage * 0.62}
        height={stage * 0.62}
        viewBox="0 0 100 100"
        style={{ filter: "drop-shadow(0 18px 28px rgba(198, 150, 46, 0.35))" }}
      >
        <defs>
          <linearGradient id="wheatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffe9ad" />
            <stop offset="55%" stopColor={siteTheme.accentYellow} />
            <stop offset="100%" stopColor="#d9a63a" />
          </linearGradient>
        </defs>

        {/* Simplified wheat ear: a stalk with herringbone grain strokes */}
        <g stroke="url(#wheatGrad)" strokeWidth={strokeW} strokeLinecap="round" fill="none">
          <line x1="50" y1="14" x2="50" y2="90" />
          {[22, 30, 38, 46, 54, 62, 70].map((y) => (
            <g key={y}>
              <line x1="50" y1={y} x2="34" y2={y - 11} />
              <line x1="50" y1={y} x2="66" y2={y - 11} />
            </g>
          ))}
        </g>

        {/* Crossing slash */}
        <line
          x1="14"
          y1="86"
          x2="86"
          y2="14"
          stroke="#2a2016"
          strokeWidth={strokeW * 1.15}
          strokeLinecap="round"
          opacity={0.82}
        />
      </svg>

      <span
        style={{
          position: "absolute",
          bottom: 2,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 10.5,
          fontWeight: 600,
          letterSpacing: "0.03em",
          color: "rgba(42,32,22,0.55)",
          background: "rgba(255,255,255,0.75)",
          padding: "2px 8px",
          borderRadius: 999,
          whiteSpace: "nowrap",
        }}
      >
        временный ассет
      </span>
    </div>
  );
}
