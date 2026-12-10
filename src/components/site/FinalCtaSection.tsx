import Link from "next/link";
import { siteTheme } from "./theme";
import { MINIAPP_CHAT_URL } from "./miniappLinks";

// Eighth (final) screen of the hero C page — not a new route. Closing CTA
// below the seventh (FAQ) screen. Built from a visual reference
// (.codex/visualizations/.../offgluten-final-cta.html), rebuilt as native
// components, no iframe, no visualization-tooling scripts. The reference
// offered three variants behind a carousel (`viz-carousel`) plus a `Tweak`
// gradient-saturation slider and a `window.openai`-adjacent feedback-text
// mechanism — only the approved first variant ("Мягкое свечение") was
// carried over; the variant switcher, Tweak, and the "В рабочей версии
// здесь откроется…" feedback paragraph were all deliberately dropped.
//
// "Проверить продукт" stays on the hero's own preview stub
// (/preview/scanner-soon) — the scanner isn't built anywhere yet. "Спросить
// ассистента" points at the real, already-deployed miniapp (see
// miniappLinks.ts), not a stub. No request, signup, or trial-limit copy is
// wired or implied.

export function FinalCtaSection() {
  return (
    <section className="final-cta-root" style={{ maxWidth: 1360, margin: "0 auto" }}>
      <style>{`
        .final-cta-root { padding: 0 64px 96px; }
        .final-cta-inner { width: 100%; }

        .final-cta-surface {
          position: relative;
          isolation: isolate;
          border-radius: 30px;
          overflow: hidden;
          background: #f9f3ea;
          padding: 63px 48px 34px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .final-cta-surface::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          filter: saturate(0.9);
          background:
            radial-gradient(ellipse at 10% 85%, #efdbb1 0, transparent 48%),
            radial-gradient(ellipse at 83% 15%, #d5e9ed 0, transparent 51%),
            radial-gradient(ellipse at 65% 95%, #e3d8f1 0, transparent 60%),
            #f9f3ea;
        }

        .final-cta-eyebrow {
          font-size: 12px;
          letter-spacing: 0.04em;
          font-weight: 500;
          margin: 0 0 21px;
          color: #5e5a54;
        }
        .final-cta-heading {
          margin: 0;
          font-size: 40px;
          font-weight: 600;
          line-height: 1.12;
          letter-spacing: -0.025em;
          text-wrap: balance;
          max-width: 660px;
          color: ${siteTheme.textDark};
        }
        .final-cta-copy {
          margin: 19px 0 0;
          font-size: 15px;
          line-height: 1.7;
          color: ${siteTheme.textMuted};
          max-width: 490px;
        }

        .final-cta-actions {
          margin-top: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 22px;
        }
        .final-cta-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          min-height: 54px;
          padding: 16px 23px;
          background: ${siteTheme.accentYellow};
          color: ${siteTheme.textDark};
          border-radius: 13px;
          font-size: 14px;
          font-weight: 600;
        }
        .final-cta-primary:hover { background: #edc24e; }
        .final-cta-secondary {
          display: inline-flex;
          align-items: center;
          min-height: 48px;
          padding: 12px 4px;
          color: ${siteTheme.textDark};
          font-size: 14px;
          font-weight: 600;
          text-decoration: underline;
          text-underline-offset: 5px;
          text-decoration-color: #9e978b;
        }

        .final-cta-break { }

        @media (max-width: 700px) {
          .final-cta-root { padding: 0 24px 56px; }
          .final-cta-surface { border-radius: 24px; padding: 40px 23px 25px; }
          .final-cta-heading { font-size: 32px; }
          .final-cta-break { display: none; }
          .final-cta-copy { font-size: 14px; }
          .final-cta-actions { flex-direction: column; gap: 10px; align-items: stretch; width: 100%; }
          .final-cta-eyebrow { margin-bottom: 19px; }
        }

        @media (max-width: 420px) {
          .final-cta-root { padding: 0 20px 48px; }
        }
      `}</style>

      <div className="final-cta-inner">
        <div className="final-cta-surface">
          <p className="final-cta-eyebrow">Меньше сомнений в повседневных решениях</p>
          <h2 className="final-cta-heading">
            {"Начните с того,"}
            <br className="final-cta-break" />
            {" что волнует сейчас."}
          </h2>
          <p className="final-cta-copy">Проверьте состав продукта или задайте вопрос о жизни без глютена.</p>
          <div className="final-cta-actions">
            <Link href="/preview/scanner-soon" className="final-cta-primary">
              Проверить продукт
              <ArrowUpRightIcon />
            </Link>
            <Link href={MINIAPP_CHAT_URL} className="final-cta-secondary">
              Спросить ассистента
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
      <path d="M7 17 17 7" strokeLinecap="round" />
      <path d="M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
