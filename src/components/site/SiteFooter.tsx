import Link from "next/link";
import { siteTheme } from "./theme";
import { MINIAPP_CHAT_URL } from "./miniappLinks";

// Footer for the hero C page — not a new route. Built from a visual
// reference (.codex/visualizations/.../offgluten-footer.html), rebuilt as
// native components, no iframe, no visualization-tooling scripts. The
// reference's own mockup also showed a copy of the final CTA above the
// footer for context — that block already exists as `FinalCtaSection`, so
// only the `<footer>` itself was ported here, not a second/duplicate CTA.
//
// Plain server component — no interactivity. "Ассистент" points at the
// real, already-deployed miniapp (see miniappLinks.ts); scanner/products/
// knowledge base stay on their local preview stubs. "О проекте", "Написать
// нам", and the two legal links have no agreed target yet and render as
// plain (muted) text, not `href="#"` dead links or invented pages, matching
// the same convention `SiteHeader` already uses for its own not-yet-built
// nav items.

const SERVICE_LINKS: Array<{ label: string; href?: string }> = [
  { label: "Ассистент", href: MINIAPP_CHAT_URL },
  { label: "Сканер упаковки", href: "/preview/scanner-soon" },
  { label: "БГ продукты", href: "/preview/products-soon" },
  { label: "База знаний", href: "/preview/knowledge-soon" },
];

const COMPANY_LINKS: Array<{ label: string; href?: string }> = [
  { label: "О проекте" },
  { label: "Написать нам" },
];

const LEGAL_LINKS: Array<{ label: string; href?: string }> = [
  { label: "Политика конфиденциальности" },
  { label: "Условия использования" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer-root" style={{ maxWidth: 1360, margin: "0 auto" }} aria-label="Футер Offgluten">
      <style>{`
        .site-footer-root { padding: 0 64px 48px; }

        .site-footer-main {
          border-top: 1px solid #e3dccf;
          padding: 43px 0 35px;
          display: grid;
          grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr) minmax(0, 0.9fr);
          gap: 50px;
        }
        .site-footer-brand img { display: block; width: 158px; height: auto; margin-left: -4.4px; }
        .site-footer-tagline {
          font-size: 14px;
          line-height: 1.7;
          color: ${siteTheme.textMuted};
          max-width: 255px;
          margin: 14px 0 0;
        }
        .site-footer-heading {
          font-size: 12px;
          line-height: 1.5;
          font-weight: 600;
          color: ${siteTheme.textMuted};
          margin: 6px 0 20px;
        }
        .site-footer-nav { display: flex; flex-direction: column; gap: 14px; }
        .site-footer-nav a, .site-footer-nav span {
          font-size: 14px;
          line-height: 1.5;
          width: fit-content;
        }
        .site-footer-nav a { color: ${siteTheme.textDark}; }
        .site-footer-nav span { color: ${siteTheme.textMuted}; }

        .site-footer-bottom {
          border-top: 1px solid #e3dccf;
          padding: 22px 0 20px;
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 18px 40px;
        }
        .site-footer-copyright { font-size: 12px; line-height: 1.6; color: ${siteTheme.textMuted}; margin: 0; }
        .site-footer-legal {
          display: flex;
          flex-wrap: wrap;
          gap: 12px 25px;
          font-size: 12px;
          line-height: 1.6;
          color: ${siteTheme.textMuted};
        }
        .site-footer-note {
          margin: 0;
          padding-bottom: 29px;
          font-size: 12px;
          line-height: 1.7;
          color: ${siteTheme.textMuted};
          max-width: 760px;
        }

        @media (max-width: 900px) {
          .site-footer-main { grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) minmax(0, 0.8fr); gap: 28px; }
        }

        @media (max-width: 700px) {
          .site-footer-root { padding: 0 24px 24px; }
        }

        @media (max-width: 600px) {
          .site-footer-main { padding: 30px 0; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 30px 24px; }
          .site-footer-brand { grid-column: 1 / -1; }
          .site-footer-heading { margin-top: 0; margin-bottom: 15px; }
          .site-footer-nav { gap: 13px; }
          .site-footer-bottom { flex-direction: column; gap: 14px; padding-top: 21px; }
          .site-footer-legal { flex-direction: column; gap: 9px; }
        }

        @media (max-width: 420px) {
          .site-footer-root { padding: 0 20px 20px; }
        }
      `}</style>

      <div className="site-footer-main">
        <div className="site-footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/LOGO.png" alt="Offgluten" />
          <p className="site-footer-tagline">
            Помогаем разобраться
            <br />в жизни без глютена.
          </p>
        </div>

        <div>
          <h3 className="site-footer-heading">Сервис</h3>
          <nav className="site-footer-nav" aria-label="Разделы сервиса">
            {SERVICE_LINKS.map((item) =>
              item.href ? (
                <Link key={item.label} href={item.href}>
                  {item.label}
                </Link>
              ) : (
                <span key={item.label} title="Раздел ещё не реализован">
                  {item.label}
                </span>
              )
            )}
          </nav>
        </div>

        <div>
          <h3 className="site-footer-heading">Offgluten</h3>
          <div className="site-footer-nav">
            {COMPANY_LINKS.map((item) => (
              <span key={item.label} title="Страница ещё не согласована">
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        <p className="site-footer-copyright">© 2026 Offgluten</p>
        <div className="site-footer-legal">
          {LEGAL_LINKS.map((item) => (
            <span key={item.label} title="Документ ещё не согласован">
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <p className="site-footer-note">
        Offgluten — информационный сервис. Он не ставит диагнозы и не заменяет консультацию врача.
      </p>
    </footer>
  );
}
