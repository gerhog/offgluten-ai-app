// Stylized "article" mockup — a stacked paper card with a tag, a real
// headline, and placeholder text bars. No new image generation. Sizing/
// height is owned by the parent .help-visual wrapper (see HelpCard).
export function LearnCardVisual() {
  return (
    <div style={{ width: "100%", maxWidth: 220, transform: "rotate(-4deg)", position: "relative" }}>
      <div
        style={{
          position: "absolute",
          inset: "9px -5px -8px 8px",
          background: "#dce7ec",
          border: "1px solid #d3dfe5",
          borderRadius: 12,
          transform: "rotate(9deg)",
        }}
      />
      <div
        style={{
          position: "relative",
          background: "#fff",
          border: "1px solid #dce5e9",
          borderRadius: 12,
          padding: 15,
          boxShadow: "0 6px 17px rgba(64, 82, 94, 0.04)",
        }}
      >
        <div style={{ fontSize: 9, letterSpacing: "1px", textTransform: "uppercase", color: "#6e8792", marginBottom: 12 }}>
          База знаний · питание
        </div>
        <div style={{ fontSize: 13, lineHeight: 1.4, fontWeight: 600, marginBottom: 12, color: "#28251f" }}>
          Где может скрываться глютен?
        </div>
        <div style={{ height: 4, background: "#e8edef", borderRadius: 4, marginBottom: 6 }} />
        <div style={{ height: 4, background: "#e8edef", borderRadius: 4, marginBottom: 6 }} />
        <div style={{ height: 4, width: "67%", background: "#e8edef", borderRadius: 4 }} />
      </div>
    </div>
  );
}
