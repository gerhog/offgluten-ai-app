"use client";

import { useEffect, useRef } from "react";
import { siteTheme } from "./theme";

// Fifth screen of the hero C page — not a new route. Four static cards
// explaining what an answer is grounded in, from a visual reference
// (.codex/visualizations/.../offgluten-answer-foundations.html), rebuilt as
// native components. Purely informational/trust copy — no interactivity, no
// real recognition/profile/chat data. Client component only because of the
// decorative ring below: its on-screen position depends on measured card
// geometry (grid gaps, content-driven row heights), so it's recomputed via
// ResizeObserver rather than expressed in CSS alone.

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
  const boardRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const board = boardRef.current;
    const cards = cardRefs.current.filter((card): card is HTMLElement => card !== null);
    if (!board || cards.length < 4) return;

    // Positions one shared ring behind the 2x2 grid: the crossing point of
    // the column gap (between cards 0/1) and row gap (between cards 1/2),
    // expressed per-card as an offset so each card's clipped ::before slice
    // lines up into a single circle. Must re-run after layout changes
    // (e.g. min-height making a row taller) since the crossing point moves.
    function alignRing() {
      const a = cards[0].getBoundingClientRect();
      const b = cards[1].getBoundingClientRect();
      const c = cards[2].getBoundingClientRect();
      const x = (a.right + b.left) / 2;
      const y = (b.bottom + c.top) / 2;
      cards.forEach((card) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--og-ring-left", `${x - r.left - 170}px`);
        card.style.setProperty("--og-ring-top", `${y - r.top - 170}px`);
      });
    }

    alignRing();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(alignRing);
    observer.observe(board);
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="foundations-root" style={{ maxWidth: 1360, margin: "0 auto" }}>
      <style>{`
        .foundations-root { padding: 0 64px 96px; }
        .foundations-inner { width: 100%; max-width: 1080px; margin-inline: auto; }

        .foundations-board {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
          align-items: stretch;
        }

        .foundations-card {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          min-height: 260px;
        }

        .foundations-card::before {
          content: "";
          position: absolute;
          left: var(--og-ring-left, 0px);
          top: var(--og-ring-top, 0px);
          width: 340px;
          height: 340px;
          box-sizing: border-box;
          border: 28px solid #dce3eb;
          border-radius: 50%;
          opacity: 0.65;
          pointer-events: none;
          z-index: -1;
        }

        @media (max-width: 700px) {
          .foundations-root { padding: 0 24px 56px; }
        }

        @media (max-width: 620px) {
          .foundations-board { grid-template-columns: 1fr; }
          .foundations-card { min-height: 0; }
          .foundations-card::before { display: none; }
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
        <div className="foundations-board" ref={boardRef}>
          {CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <article
                key={card.label}
                className="foundations-card"
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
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
