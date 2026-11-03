import Link from "next/link";
import { ProductPackage } from "./ProductPackage";

// "Scanner" hero composition (variant C, per docs/design/hero-scanner-handoff.md).
// A compact, slightly tilted phone with the package inside a scan frame,
// a neutral marker panel (color is supplemental, never a safety verdict),
// and one assistant card with the approved copy. No extra floating cards,
// halos, or a second dialogue panel.

type Marker = {
  label: string;
  status: string;
  tone: "neutral" | "warning" | "unknown";
};

const MARKERS: Marker[] = [
  { label: "Глютен в составе", status: "Не указан", tone: "neutral" },
  { label: "Следы пшеницы", status: "Есть предупреждение", tone: "warning" },
  { label: "Сертификация", status: "Нет данных", tone: "unknown" },
];

const TONE_COLORS: Record<Marker["tone"], { dot: string; ring: string; pillBg: string; pillText: string }> = {
  neutral: { dot: "#54916a", ring: "#eaf3ed", pillBg: "#e9f2ec", pillText: "#37644a" },
  warning: { dot: "#d09820", ring: "#fff2d5", pillBg: "#fff0cf", pillText: "#875e0a" },
  unknown: { dot: "#9e978c", ring: "#f0ede7", pillBg: "#eeece8", pillText: "#777064" },
};

export function PhoneScanner() {
  return (
    <div style={{ position: "relative", width: 480, display: "flex", justifyContent: "center" }}>
      {/* Demo-state label */}
      <span
        style={{
          position: "absolute",
          top: -4,
          left: 36,
          fontSize: 11.5,
          color: "#8a8171",
          fontWeight: 500,
        }}
      >
        Пример работы сервиса
      </span>

      {/* Phone */}
      <div
        style={{
          width: 236,
          marginTop: 24,
          border: "6px solid #292824",
          borderRadius: 36,
          background: "#f6f2e9",
          boxShadow: "0 0 0 2px #827e73, 14px 24px 40px rgba(81,68,35,0.14)",
          transform: "rotate(-5deg)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Notch */}
        <div style={{ width: 72, height: 18, background: "#24231f", borderRadius: 20, margin: "9px auto 12px" }} />

        <div style={{ textAlign: "center", fontSize: 13, fontWeight: 600, margin: "0 10px 4px", color: "#282620" }}>
          Проверка продукта
        </div>
        <div style={{ textAlign: "center", fontSize: 11, color: "#797365", marginBottom: 12 }}>
          Рисовые хлебцы
        </div>

        {/* Viewfinder */}
        <div
          style={{
            height: 190,
            margin: "0 14px",
            position: "relative",
            background: "#eee8da",
            borderRadius: 16,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {[
            { top: 8, left: 8, borderWidth: "2px 0 0 2px", radius: "10px 0 0 0" },
            { top: 8, right: 8, borderWidth: "2px 2px 0 0", radius: "0 10px 0 0" },
            { bottom: 8, left: 8, borderWidth: "0 0 2px 2px", radius: "0 0 0 10px" },
            { bottom: 8, right: 8, borderWidth: "0 2px 2px 0", radius: "0 0 10px 0" },
          ].map((corner, i) => (
            <span
              key={i}
              style={{
                position: "absolute",
                width: 22,
                height: 22,
                borderColor: "#fff",
                borderStyle: "solid",
                borderWidth: corner.borderWidth,
                borderRadius: corner.radius,
                top: corner.top,
                left: corner.left,
                right: corner.right,
                bottom: corner.bottom,
                zIndex: 1,
              }}
            />
          ))}

          <div style={{ width: 150, height: 175, position: "relative" }}>
            <ProductPackage fit="cover" />
          </div>
        </div>

        {/* Markers */}
        <div
          style={{
            margin: "11px 12px 9px",
            background: "#fffdf9",
            border: "1px solid #e8e3d8",
            borderRadius: 12,
            padding: "2px 10px",
          }}
        >
          {MARKERS.map((marker, i) => {
            const tone = TONE_COLORS[marker.tone];
            return (
              <div
                key={marker.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "9px 0",
                  borderBottom: i < MARKERS.length - 1 ? "1px solid #eee9df" : "none",
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: tone.dot,
                    boxShadow: `0 0 0 3px ${tone.ring}`,
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <strong style={{ display: "block", fontSize: 11, fontWeight: 500, color: "#403c33", marginBottom: 3 }}>
                    {marker.label}
                  </strong>
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: 10,
                      background: tone.pillBg,
                      color: tone.pillText,
                      padding: "3px 6px",
                      borderRadius: 5,
                    }}
                  >
                    {marker.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 9, color: "#8a8171", textAlign: "center", padding: "0 0 10px" }}>
          Демонстрационный продукт
        </div>
        <div style={{ width: 70, height: 4, borderRadius: 5, background: "#3c3932", margin: "0 auto 8px" }} />
      </div>

      {/* Assistant card — approved copy, overlaps only the lower-right phone edge */}
      <div
        style={{
          position: "absolute",
          left: 336,
          bottom: 60,
          width: 212,
          background: "#fff",
          border: "1px solid #e4ddd0",
          borderRadius: 16,
          boxShadow: "0 14px 30px rgba(85,71,40,0.07)",
          padding: 14,
          transform: "rotate(3deg)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            fontSize: 10,
            color: "#777061",
            borderBottom: "1px solid #f0ebe2",
            paddingBottom: 8,
            marginBottom: 10,
          }}
        >
          <span
            style={{
              width: 20,
              height: 20,
              borderRadius: "50%",
              background: "#ffe8a7",
              color: "#5b4c24",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
            }}
          >
            ✳
          </span>
          Ассистент Offgluten
        </div>

        <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.4, color: "#39352c", marginBottom: 8 }}>
          Рис и соль — но есть нюанс
        </div>
        <p style={{ fontSize: 11.5, lineHeight: 1.5, color: "#5f584a", margin: "0 0 12px" }}>
          На упаковке указаны возможные следы пшеницы. Разберём, что это значит с учётом ваших ограничений.
        </p>

        <Link
          href="/chat"
          style={{
            display: "block",
            textAlign: "center",
            fontSize: 11,
            fontWeight: 600,
            color: "#302a1c",
            background: "#f7d36a",
            borderRadius: 8,
            padding: "10px 8px",
          }}
        >
          Обсудить с ассистентом
        </Link>
      </div>
    </div>
  );
}
