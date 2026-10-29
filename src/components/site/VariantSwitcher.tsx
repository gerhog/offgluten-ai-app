import Link from "next/link";
import { siteTheme } from "./theme";

export function VariantSwitcher({ active }: { active: "a" | "b" | "c" }) {
  const tab = (key: "a" | "b" | "c", label: string) => {
    const isActive = active === key;
    return (
      <Link
        key={key}
        href={`/preview/hero-${key}`}
        style={{
          fontSize: 13.5,
          fontWeight: 600,
          padding: "7px 16px",
          borderRadius: 999,
          background: isActive ? siteTheme.textDark : "transparent",
          color: isActive ? siteTheme.white : siteTheme.textMuted,
        }}
      >
        {label}
      </Link>
    );
  };

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        display: "flex",
        justifyContent: "center",
        gap: 8,
        padding: "10px 0",
        background: "rgba(251, 247, 238, 0.9)",
        backdropFilter: "blur(6px)",
        borderBottom: `1px solid ${siteTheme.border}`,
      }}
    >
      <span style={{ fontSize: 12.5, color: siteTheme.textMuted, marginRight: 4, alignSelf: "center" }}>
        Превью, не прод:
      </span>
      {tab("a", "Вариант A — только символ")}
      {tab("b", "Вариант B — символ + ассистент")}
      {tab("c", "Вариант C — продукт + вопрос")}
    </div>
  );
}
