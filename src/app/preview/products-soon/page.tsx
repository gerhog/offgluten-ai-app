import Link from "next/link";
import { siteTheme } from "@/components/site/theme";

export const metadata = { title: "Offgluten — Продукты (скоро)" };

// Clearly-marked stub target for the "Изучить продукты" CTA until the
// Products section is built. Not a real feature page.
export default function ProductsSoonPreview() {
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
        Раздел «Продукты» скоро появится
      </h1>
      <p style={{ fontSize: 15, color: siteTheme.textMuted, maxWidth: 420, margin: "0 0 24px" }}>
        В первой версии сайта здесь будет ограниченный список продуктов, без полноценной базы и сканера.
      </p>
      <Link
        href="/preview/hero-a"
        style={{ fontSize: 14, fontWeight: 600, color: siteTheme.textDark, textDecoration: "underline" }}
      >
        Вернуться на превью главной
      </Link>
    </div>
  );
}
