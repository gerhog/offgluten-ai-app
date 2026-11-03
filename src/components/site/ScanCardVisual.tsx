import { ProductPackage } from "./ProductPackage";

// Small tilted package frame with a scan line + floating status chip.
// Reuses the real package photo — no new image generation. Sizing/height is
// owned by the parent .help-visual wrapper (see HelpCard), not this file.
export function ScanCardVisual() {
  return (
    <>
      <div
        style={{
          position: "relative",
          width: 117,
          height: 145,
          background: "#fffaf0",
          border: "1px solid #e5dbc6",
          borderRadius: 17,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: "rotate(-8deg)",
          boxShadow: "7px 11px 20px rgba(102, 80, 44, 0.07)",
          overflow: "hidden",
        }}
      >
        <div style={{ width: 95, height: 123 }}>
          <ProductPackage />
        </div>
        <div
          style={{
            position: "absolute",
            left: 10,
            right: 10,
            top: 73,
            height: 2,
            background: "#d7a534",
            boxShadow: "0 0 9px rgba(233, 199, 92, 0.4)",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          right: 14,
          bottom: 20,
          background: "#fff",
          border: "1px solid #e9e0d0",
          borderRadius: 9,
          padding: "9px 11px",
          fontSize: 10,
          boxShadow: "0 7px 16px rgba(108, 86, 58, 0.05)",
          transform: "rotate(3deg)",
          display: "flex",
          gap: 6,
          alignItems: "center",
          color: "#4a4335",
        }}
      >
        <ScanIcon />
        Проверяем маркировку
      </div>
    </>
  );
}

function ScanIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ba851a" strokeWidth={2.2}>
      <path d="M4 7V5a1 1 0 0 1 1-1h2" strokeLinecap="round" />
      <path d="M17 4h2a1 1 0 0 1 1 1v2" strokeLinecap="round" />
      <path d="M20 17v2a1 1 0 0 1-1 1h-2" strokeLinecap="round" />
      <path d="M7 20H5a1 1 0 0 1-1-1v-2" strokeLinecap="round" />
      <line x1="4" y1="12" x2="20" y2="12" strokeLinecap="round" />
    </svg>
  );
}
