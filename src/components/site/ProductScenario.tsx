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
          height: 480,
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
            right: 10,
            top: 20,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: siteTheme.accentBlue,
            opacity: 0.32,
            filter: "blur(2px)",
            zIndex: 0,
          }}
        />

        {/* Package — brand/product name sits in the top ~55% of the image;
            overlay cards below are positioned to stay clear of it. */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 26,
            transform: "translateX(-50%) rotate(-4deg)",
            zIndex: 1,
          }}
        >
          <ProductPackage />
        </div>

        {/* Label fragment — overlaps only the lower product-photo area */}
        <div style={{ position: "absolute", left: 6, top: 300, transform: "rotate(4deg)", zIndex: 2 }}>
          <LabelFragment />
        </div>

        {/* Dialogue card — overlaps only the lower-right product-photo area */}
        <div style={{ position: "absolute", right: -8, top: 215, transform: "rotate(-2deg)", zIndex: 2 }}>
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
