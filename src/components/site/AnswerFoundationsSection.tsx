import { siteTheme } from "./theme";

// Fifth screen of the hero C page — not a new route. Four static cards
// explaining what an answer is grounded in, from a visual reference
// (.codex/visualizations/.../offgluten-answer-foundations.html), rebuilt as
// native components. Purely informational/trust copy — no interactivity, no
// real recognition/profile/chat data. The reference's decorative background
// ring (a ResizeObserver-positioned circle behind the cards) was
// intentionally left out here: it's a pure visual flourish layered on top of
// the content this task specified, not part of the explicit requirements.

type Card = {
  label: string;
  labelColor: string;
  heading: string;
  body: string;
  bodyColor: string;
  background: string;
  border: string;
  icon: () => React.ReactElement;
};

const CARDS: Card[] = [
  {
    label: "Основание ответа",
    labelColor: "#536f7c",
    heading: "Понятно, на что опирается ответ",
    body: "Используем материалы о глютеновых ограничениях, пояснения специалистов и сведения о продукте. Обозначаем, где речь о рекомендациях, практическом опыте или данных с этикетки.",
    bodyColor: "#526772",
    background: siteTheme.tileBlue,
    border: siteTheme.tileBlueBorder,
    icon: ScanTextIcon,
  },
  {
    label: "Ваша ситуация",
    labelColor: "#80708f",
    heading: "Понятно, что учтено именно для вас",
    body: "Показываем, какие ограничения из профиля использованы в разборе. Вы можете проверить и дополнить эти сведения.",
    bodyColor: "#6b6762",
    background: siteTheme.tileLavender,
    border: siteTheme.tileLavenderBorder,
    icon: UserRoundIcon,
  },
  {
    label: "Границы вывода",
    labelColor: "#887b61",
    heading: "Факты и предположения разделены",
    body: "Отмечаем, что подтверждено, а что требует уточнения. Если информации недостаточно, объясняем, какие сведения помогут продолжить разбор.",
    bodyColor: "#6b6762",
    background: siteTheme.white,
    border: siteTheme.border,
    icon: SearchIcon,
  },
  {
    label: "Продолжение диалога",
    labelColor: "#806529",
    heading: "Можно уточнить любой момент",
    body: "Если термин непонятен или нужны детали, попросите объяснить проще, разобрать отдельный пункт или задайте дополнительный вопрос.",
    bodyColor: "#6c5a37",
    background: siteTheme.tileYellow,
    border: siteTheme.tileYellowBorder,
    icon: MessagesSquareIcon,
  },
];

export function AnswerFoundationsSection() {
  return (
    <section className="foundations-root" style={{ maxWidth: 1360, margin: "0 auto" }}>
      <style>{`
        .foundations-root { padding: 0 64px 96px; }
        .foundations-inner { width: 100%; max-width: 1080px; margin-inline: auto; }

        .foundations-board {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        @media (max-width: 700px) {
          .foundations-root { padding: 0 24px 56px; }
        }

        @media (max-width: 620px) {
          .foundations-board { grid-template-columns: 1fr; }
        }

        @media (max-width: 420px) {
          .foundations-root { padding: 0 20px 48px; }
          .foundations-card { padding: 21px !important; }
        }
      `}</style>

      <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: siteTheme.textMuted, marginBottom: 13, lineHeight: 1.6 }}>
        Прозрачный подход
      </div>
      <h2 style={{ fontSize: 36, fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em", color: siteTheme.textDark, margin: 0, maxWidth: 640 }}>
        Ответ, в котором можно разобраться.
      </h2>
      <p style={{ fontSize: 14, lineHeight: 1.65, color: siteTheme.textMuted, marginTop: 13, maxWidth: 570 }}>
        Что лежит в основе ответа, какие ваши ограничения учтены и что ещё стоит уточнить.
      </p>

      <div className="foundations-inner" style={{ marginTop: 28 }}>
        <div className="foundations-board">
          {CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.label}
                className="foundations-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  background: card.background,
                  border: `1px solid ${card.border}`,
                  borderRadius: 24,
                  padding: 26,
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    fontSize: 11,
                    color: card.labelColor,
                    marginBottom: 14,
                    minHeight: 18,
                  }}
                >
                  <span>{card.label}</span>
                  <span aria-hidden="true" style={{ display: "inline-flex" }}>
                    <Icon />
                  </span>
                </div>
                <h3 style={{ fontSize: 23, fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.015em", color: siteTheme.textDark, margin: 0 }}>
                  {card.heading}
                </h3>
                <p style={{ fontSize: 13, lineHeight: 1.65, color: card.bodyColor, margin: "10px 0 0" }}>{card.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ScanTextIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7V5a1 1 0 0 1 1-1h2" />
      <path d="M17 4h2a1 1 0 0 1 1 1v2" />
      <path d="M20 17v2a1 1 0 0 1-1 1h-2" />
      <path d="M7 20H5a1 1 0 0 1-1-1v-2" />
      <line x1="8" y1="9" x2="16" y2="9" />
      <line x1="8" y1="13" x2="14" y2="13" />
    </svg>
  );
}

function UserRoundIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="9" r="4" />
      <path d="M5 20c1-4 4.5-6 7-6s6 2 7 6" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.2" y2="16.2" />
    </svg>
  );
}

function MessagesSquareIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4H5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h2v3l3.5-3H14a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1Z" />
      <path d="M18 8h1a1 1 0 0 1 1 1v9l-3-2h-6a1 1 0 0 1-1-1v-1" />
    </svg>
  );
}
