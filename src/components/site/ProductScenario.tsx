import { siteTheme } from "./theme";
import { ProductPackage } from "./ProductPackage";
import { LabelFragment } from "./LabelFragment";
import { DialogueCard } from "./DialogueCard";

// "Product + question" hero composition (variant C). Illustrates the
// scenario end to end: package → label detail → assistant reasoning about
// what's known/missing. Must never read as a real verdict or certification.
export function ProductScenario() {
  return (
    <div>
      <div
        style={{
          position: "relative",
          width: 480,
          height: 440,
          margin: "0 auto",
        }}
      >
        {/* "Пример разбора" tag */}
        <span
          style={{
            position: "absolute",
            top: 4,
            left: 4,
            zIndex: 3,
            fontSize: 11.5,
            fontWeight: 600,
            color: siteTheme.textMuted,
            background: siteTheme.white,
            border: `1px solid ${siteTheme.border}`,
            padding: "4px 10px",
            borderRadius: 999,
          }}
        >
          Пример разбора
        </span>

        {/* Soft background accent — small, not dominant */}
        <div
          style={{
            position: "absolute",
            right: 20,
            top: 30,
            width: 280,
            height: 280,
            borderRadius: "50%",
            background: siteTheme.accentBlue,
            opacity: 0.35,
            filter: "blur(2px)",
            zIndex: 0,
          }}
        />

        {/* Package */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 46,
            transform: "translateX(-50%) rotate(-5deg)",
            zIndex: 1,
          }}
        >
          <ProductPackage />
        </div>

        {/* Label fragment — overlaps bottom-left of the package */}
        <div style={{ position: "absolute", left: 4, bottom: 70, transform: "rotate(4deg)", zIndex: 2 }}>
          <LabelFragment />
        </div>

        {/* Dialogue card — overlaps top-right of the package */}
        <div style={{ position: "absolute", right: -6, top: 8, transform: "rotate(-2deg)", zIndex: 2 }}>
          <DialogueCard />
        </div>
      </div>

      <p
        style={{
          maxWidth: 420,
          margin: "18px auto 0",
          textAlign: "center",
          fontSize: 13,
          lineHeight: 1.5,
          color: siteTheme.textMuted,
        }}
      >
        Глютеновых ингредиентов в составе нет, но есть предупреждение о возможных следах пшеницы.
      </p>
    </div>
  );
}
