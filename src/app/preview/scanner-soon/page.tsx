import Link from "next/link";
import { siteTheme } from "@/components/site/theme";

export const metadata = { title: "Offgluten — Сканер упаковки (скоро)" };

// Clearly-marked stub target for the "Сканер упаковки" nav item and the
// hero C "Проверить продукт" CTA until the real scanner is built. The hero C
// phone composition is an illustration of the intended flow, not a working
// scanner — this page makes that explicit when a button is actually pressed.
export default function ScannerSoonPreview() {
  return (
    <div
      style={{
        background: siteTheme.bg,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        textAlign: "center",
      }}
    >
      <p style={{ fontSize: 13, fontWeight: 600, color: siteTheme.textMuted, marginBottom: 10 }}>
        ПРЕВЬЮ — РАЗДЕЛ В РАЗРАБОТКЕ
      </p>
      <h1 style={{ fontSize: 28, color: siteTheme.textDark, margin: "0 0 12px" }}>
        Сканер упаковки скоро появится
      </h1>
      <p style={{ fontSize: 15, color: siteTheme.textMuted, maxWidth: 420, margin: "0 0 24px" }}>
        В будущем здесь можно будет проверить состав по фото или штрихкоду. Сейчас это только иллюстрация сценария.
      </p>
      <Link
        href="/preview/hero-c"
        style={{ fontSize: 14, fontWeight: 600, color: siteTheme.textDark, textDecoration: "underline" }}
      >
        Вернуться на превью главной
      </Link>
    </div>
  );
}
