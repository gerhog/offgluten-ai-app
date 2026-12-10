import Link from "next/link";
import { ProductPackage } from "./ProductPackage";
import { MINIAPP_CHAT_URL } from "./miniappLinks";

// "Scanner" hero composition (variant C, per docs/design/hero-scanner-handoff.md).
// A compact, slightly tilted phone with the package inside a scan frame,
// a neutral marker panel (color is supplemental, never a safety verdict),
// and one upright assistant card with the approved copy. No extra floating
// cards, halos, or a second dialogue panel. The card's "Обсудить с
// ассистентом" button is a real link (not a demo toggle), so it points at
// the real, already-deployed miniapp (see miniappLinks.ts) — same as every
// other genuine assistant link on this page.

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

// Wrapper width is the true visual bounding box (phone + card, accounting
// for their overlap) so the parent's centering is accurate and the card
// never overflows the viewport at narrower desktop widths (checked at 1280
// and 1440) — an extra-wide wrapper with off-center content was the earlier
// cause of horizontal overflow.
const PHONE_WIDTH = 236;
const CARD_WIDTH = 232;
const CARD_OVERLAP = 28;
const SCENE_WIDTH = PHONE_WIDTH + CARD_WIDTH - CARD_OVERLAP;

export function PhoneScanner() {
  return (
    <div style={{ position: "relative", width: SCENE_WIDTH }}>
      {/* Phone */}
      <div
        style={{
          width: PHONE_WIDTH,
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
        <div style={{ width: 72, height: 16, background: "#24231f", borderRadius: 20, margin: "6px auto 8px" }} />

        <div style={{ textAlign: "center", fontSize: 13, fontWeight: 600, margin: "0 10px 3px", color: "#282620" }}>
          Проверка продукта
        </div>
        <div style={{ textAlign: "center", fontSize: 11, color: "#797365", marginBottom: 8 }}>
          Рисовые хлебцы
        </div>

        {/* Viewfinder */}
        <div
          style={{
            height: 174,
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

          <div style={{ width: 150, height: 150, position: "relative" }}>
            <ProductPackage />
            {/* Patch over the illegible "Рис и немного соли" descriptor line only —
                PNG stays unedited. Gradient approximates the package's own soft
                shading at this spot (sampled from the source image) so it blends
                in rather than reading as a flat rectangle. */}
            <div
              style={{
                position: "absolute",
                left: "30.3%",
                top: "51.7%",
                width: "30.3%",
                height: "3.1%",
                background:
                  "linear-gradient(to right, #d3bb9c 0%, #ddc7ac 13%, #e1cdb3 24%, #e5d1b7 34%, #e4d1b8 45%, #e9d6be 55%, #e7d4ba 66%, #e9d7be 76%, #e8d4bc 87%, #e7d4bc 100%)",
              }}
            />
          </div>
        </div>

        {/* Markers */}
        <div
          style={{
            margin: "8px 12px 7px",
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
                  padding: "7px 0",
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

        <div style={{ width: 70, height: 4, borderRadius: 5, background: "#3c3932", margin: "14px auto 6px" }} />
      </div>

      {/* Assistant card — approved copy, upright, shifted right so it only
          grazes the phone's edge instead of covering the marker panel */}
      <div
        style={{
          position: "absolute",
          left: PHONE_WIDTH - CARD_OVERLAP,
          bottom: 56,
          width: CARD_WIDTH,
          background: "#fff",
          border: "1px solid #e4ddd0",
          borderRadius: 16,
          boxShadow: "0 14px 30px rgba(85,71,40,0.1)",
          padding: 16,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            fontSize: 10.5,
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

        <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.4, color: "#39352c", marginBottom: 8 }}>
          Рис и соль — но есть нюанс
        </div>
        <p style={{ fontSize: 12.5, lineHeight: 1.55, color: "#5f584a", margin: "0 0 12px" }}>
          На упаковке указаны возможные следы пшеницы. Разберём, что это значит с учётом ваших ограничений.
        </p>

        <Link
          href={MINIAPP_CHAT_URL}
          style={{
            display: "block",
            textAlign: "center",
            fontSize: 12,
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
