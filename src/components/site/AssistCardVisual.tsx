// Two-bubble chat demo — a question and a settling-in assistant reply.
// Different copy from the hero's own dialogue card; this one is scoped to
// "where do I even start," not product composition. Sizing/height is owned
// by the parent .help-visual wrapper (see HelpCard), not this file.
export function AssistCardVisual() {
  return (
    <div style={{ width: "100%", maxWidth: 225, transform: "rotate(3deg)" }}>
      <div
        style={{
          background: "#e6dfef",
          border: "1px solid #e6dfef",
          fontSize: 11,
          lineHeight: 1.5,
          padding: "12px 14px",
          borderRadius: 13,
          marginLeft: 17,
          marginBottom: 10,
          color: "#352f45",
        }}
      >
        С чего начать после диагноза?
      </div>
      <div
        style={{
          background: "#fff",
          border: "1px solid #e6dfed",
          fontSize: 11,
          lineHeight: 1.5,
          padding: "12px 14px",
          borderRadius: 13,
          marginRight: 14,
          boxShadow: "0 5px 14px rgba(73, 56, 83, 0.03)",
          color: "#3a3530",
        }}
      >
        <div style={{ fontSize: 9, color: "#8b7c9c", marginBottom: 5, display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 15, color: "#7f6e94" }}>✳</span>
          Offgluten
        </div>
        Давайте разберём ваши вопросы по порядку.
      </div>
    </div>
  );
}
