import { siteTheme } from "./theme";

// Seventh screen of the hero C page — not a new route. FAQ board below the
// sixth (product catalog) screen. Built from a visual reference
// (.codex/visualizations/.../offgluten-faq.html), rebuilt as native
// components, no iframe, no visualization-tooling scripts. The reference's
// `Tweak` design-tool widget and `window.openai` widget-state sync were not
// carried over — neither is part of this site.
//
// Plain server component: the reference used a JS click handler to force
// mutual exclusivity across <details> (open one, close the rest) plus
// preventDefault + manual toggling. That's unnecessary here — modern
// browsers support a native `name` attribute on <details> that makes a
// group of them an exclusive accordion (opening one auto-closes the others)
// while preserving the normal click-to-close-the-open-one and full keyboard
// behavior for free, so no client JS is needed at all.
//
// The small asterisk next to "Offgluten · FAQ" is a crop of the project's
// own wordmark (public/brand/LOGO.png), not a generic asterisk glyph —
// confirmed pixel-identical to the reference's own embedded crop source, so
// the same crop geometry (scale + offset) is reused here, just pointed at
// our own asset instead of an inlined copy.

const FAQ_ITEMS: { question: string; answer: string[] }[] = [
  {
    question: "Чем Offgluten отличается от обычного AI-чата?",
    answer: [
      "Offgluten специализируется на вопросах о глютене, питании и жизни с ограничениями. В основе ответов — тематическая база, собранная из клинических рекомендаций и исследований доказательной медицины, специализированной литературы и материалов практикующих врачей-гастроэнтерологов.",
      "Мы разделяем научные рекомендации и практический опыт специалистов, а в персональном разборе учитываем ограничения из вашего профиля.",
    ],
  },
  {
    question: "Может ли ассистент поставить диагноз или заменить врача?",
    answer: [
      "Ассистент помогает разобраться в информации, объяснить термины и подготовить вопросы к приёму. Диагностику, назначения и изменение лечения нужно обсуждать с врачом.",
    ],
  },
  {
    question: "Достаточно ли фотографии упаковки для проверки продукта?",
    answer: [
      "Важно, чтобы были хорошо видны состав и предупреждения производителя. Если на общем фото их не разобрать, понадобится отдельный снимок этикетки крупным планом.",
    ],
  },
  {
    question: "Если в составе нет глютена, значит продукт мне подходит?",
    answer: [
      "Состав — одна часть проверки. Значение также имеют предупреждения о следах, сведения о производстве и ваши ограничения. В разборе показываем найденные сведения и то, что ещё требует уточнения.",
    ],
  },
  {
    question: "Зачем заполнять профиль?",
    answer: [
      "Чтобы не объяснять свои ограничения заново при каждой проверке. В персональном выводе видно, какие сведения учтены; их можно проверить и дополнить.",
    ],
  },
  {
    question: "Можно ли попробовать Offgluten бесплатно?",
    answer: [
      "Планируем пробный доступ для знакомства с сервисом. Условия и лимиты опубликуем перед запуском.",
    ],
  },
];

export function FaqSection() {
  return (
    <section className="faq-root" style={{ maxWidth: 1360, margin: "0 auto" }}>
      <style>{`
        .faq-root { padding: 0 64px 96px; }
        .faq-inner { width: 100%; max-width: 1080px; margin-inline: auto; margin-top: 28px; }

        .faq-board {
          display: grid;
          grid-template-columns: 260px minmax(0, 1fr);
          gap: 26px;
          background: ${siteTheme.tileBlue};
          border: 1px solid ${siteTheme.tileBlueBorder};
          border-radius: 26px;
          padding: 14px;
        }

        .faq-aside {
          background: ${siteTheme.white};
          border-radius: 18px;
          padding: 28px 24px 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-width: 0;
          position: relative;
          overflow: hidden;
        }
        .faq-aside-label {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.02em;
          margin: 0;
          display: flex;
          gap: 9px;
          align-items: center;
          color: ${siteTheme.textDark};
        }
        .faq-brand-dot {
          width: 14px;
          height: 14.56px;
          display: block;
          position: relative;
          overflow: hidden;
          flex-shrink: 0;
        }
        .faq-brand-dot img {
          position: absolute;
          width: 110.88px;
          max-width: none;
          height: 23.52px;
          left: -3.08px;
          top: -3.92px;
        }

        .faq-art {
          position: relative;
          height: 220px;
          margin: 18px 0 10px;
          display: grid;
          grid-template-columns: 1fr 0.8fr;
          gap: 18px;
          align-items: center;
          user-select: none;
          pointer-events: none;
        }
        .faq-bubble {
          position: relative;
          border-radius: 24px 24px 7px 24px;
          width: 100%;
          aspect-ratio: 1;
          display: grid;
          place-items: center;
          font-weight: 500;
          font-size: 76px;
          line-height: 1;
        }
        .faq-bubble-back { background: #f2c75a; color: #3d3520; transform: rotate(-9deg); z-index: 1; }
        .faq-bubble-front {
          background: ${siteTheme.white};
          color: ${siteTheme.textDark};
          transform: translateY(35px) rotate(9deg);
          font-size: 64px;
          border: 1px solid #e4dfd5;
          box-shadow: 0 9px 20px #6c55200d;
          z-index: 2;
        }
        .faq-bubble-front span { display: inline-block; transform: rotate(-9deg); }

        .faq-aside-copy { position: relative; z-index: 1; }
        .faq-aside-copy p:first-child {
          font-size: 27px;
          line-height: 1.15;
          letter-spacing: -0.025em;
          font-weight: 600;
          margin: 0 0 16px;
          color: ${siteTheme.textDark};
        }
        .faq-aside-copy p:last-child {
          font-size: 13px;
          line-height: 1.65;
          color: #65593e;
          margin: 0;
          max-width: 190px;
        }

        .faq-list { min-width: 0; padding: 6px 12px 6px 0; }
        .faq-list details { margin: 0; border-bottom: 1px solid #d9e2e5; }
        .faq-list details:last-child { border-bottom: 0; }
        .faq-summary {
          list-style: none;
          cursor: pointer;
          display: grid;
          grid-template-columns: 30px minmax(0, 1fr) 32px;
          align-items: center;
          gap: 12px;
          padding: 21px 6px;
          border-radius: 12px;
        }
        .faq-summary::-webkit-details-marker { display: none; }
        .faq-count { font-size: 11px; color: #737c80; font-variant-numeric: tabular-nums; }
        .faq-question {
          font-size: 16px;
          font-weight: 600;
          line-height: 1.4;
          letter-spacing: -0.01em;
          color: ${siteTheme.textDark};
        }
        .faq-summary:hover .faq-question { text-decoration: underline; text-decoration-color: #aeb9bd; text-underline-offset: 4px; }
        .faq-toggle {
          display: grid;
          place-items: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: ${siteTheme.white};
          color: ${siteTheme.textDark};
        }
        .faq-toggle svg { transition: transform 0.15s ease; }
        .faq-list details[open] .faq-toggle { background: ${siteTheme.textDark}; color: ${siteTheme.white}; }
        .faq-list details[open] .faq-toggle svg { transform: rotate(45deg); }

        .faq-answer {
          margin: 0 6px 20px 48px;
          padding: 19px 20px;
          border-radius: 3px 16px 16px 16px;
          background: ${siteTheme.white};
          font-size: 14px;
          line-height: 1.7;
          color: #57534e;
        }
        .faq-answer p { margin: 0 0 12px; }
        .faq-answer p:last-child { margin-bottom: 0; }

        @media (max-width: 900px) {
          .faq-board { grid-template-columns: 200px minmax(0, 1fr); gap: 18px; }
          .faq-aside { padding: 24px 18px; }
          .faq-aside-copy p:first-child { font-size: 24px; }
          .faq-summary { gap: 8px; grid-template-columns: 22px minmax(0, 1fr) 32px; }
          .faq-answer { margin-left: 36px; }
        }

        @media (max-width: 700px) {
          .faq-root { padding: 0 24px 56px; }
        }

        @media (max-width: 650px) {
          .faq-inner { margin-top: 26px; }
          .faq-board { grid-template-columns: minmax(0, 1fr); gap: 10px; padding: 10px; border-radius: 23px; }
          .faq-aside { padding: 21px; min-height: 150px; }
          .faq-aside-label { display: none; }
          .faq-aside-copy { max-width: 65%; }
          .faq-aside-copy p:first-child { font-size: 23px; margin-bottom: 10px; }
          .faq-aside-copy p:last-child { font-size: 12px; }
          .faq-art { position: absolute; right: 12px; top: 22px; width: 90px; height: 110px; margin: 0; gap: 8px; }
          .faq-bubble { border-radius: 14px 14px 4px 14px; }
          .faq-bubble-back { font-size: 40px; }
          .faq-bubble-front { font-size: 32px; transform: translateY(20px) rotate(9deg); }
          .faq-list { padding: 0 6px; }
          .faq-summary { padding: 18px 0; grid-template-columns: minmax(0, 1fr) 32px; gap: 12px; }
          .faq-count { display: none; }
          .faq-question { font-size: 15px; }
          .faq-answer { margin: 0 0 18px; padding: 17px; font-size: 14px; }
        }

        @media (max-width: 420px) {
          .faq-root { padding: 0 20px 48px; }
        }

        @media (max-width: 360px) {
          .faq-aside-copy { max-width: 54%; }
          .faq-art { width: 72px; height: 94px; right: 10px; top: 20px; }
          .faq-bubble-back { font-size: 32px; }
          .faq-bubble-front { font-size: 26px; }
        }
      `}</style>

      <h2 style={{ fontSize: 36, fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em", color: siteTheme.textDark, margin: 0, maxWidth: 650 }}>
        Перед тем как начать
      </h2>
      <p style={{ fontSize: 14, lineHeight: 1.65, color: siteTheme.textMuted, marginTop: 13, maxWidth: 600 }}>
        О сервисе, проверке продуктов и вашем профиле.
      </p>

      <div className="faq-inner">
        <div className="faq-board">
          <aside className="faq-aside">
            <p className="faq-aside-label">
              <span className="faq-brand-dot" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/LOGO.png" alt="" />
              </span>
              Offgluten · FAQ
            </p>
            <div className="faq-art" aria-hidden="true">
              <div className="faq-bubble faq-bubble-back">?</div>
              <div className="faq-bubble faq-bubble-front">
                <span>!</span>
              </div>
            </div>
            <div className="faq-aside-copy">
              <p>
                Хороший вопрос.
                <br />
                Понятный ответ.
              </p>
              <p>Разберёмся, чем сервис поможет в вашей ситуации.</p>
            </div>
          </aside>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, index) => (
              <details key={item.question} name="offgluten-faq" open={index === 0}>
                <summary className="faq-summary">
                  <span className="faq-count">{String(index + 1).padStart(2, "0")}</span>
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-toggle">
                    <PlusIcon />
                  </span>
                </summary>
                <div className="faq-answer">
                  {item.answer.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
