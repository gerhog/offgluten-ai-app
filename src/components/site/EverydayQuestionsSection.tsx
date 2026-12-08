"use client";

import { useState } from "react";
import { siteTheme } from "./theme";

// Fourth screen of the hero C page — not a new route. Demonstrates a set of
// everyday assistant questions and one draft example answer, from a visual
// reference (.codex/visualizations/.../offgluten-everyday-assistant.html),
// rebuilt as a native, self-contained interactive component. Purely a
// content/interaction demo: no real chat, AI, profile, or medical data is
// wired up. Answers are explicit drafts pending separate content review
// before any public launch.

type TopicKey = "kitchen" | "birthday" | "first" | "report";

type Topic = {
  label: string;
  question: string;
  heading: string;
  intro: string;
  steps: [string, string][];
  icon: () => React.ReactElement;
  source?: { label: string; href: string };
};

const TOPICS: Record<TopicKey, Topic> = {
  kitchen: {
    label: "Дома",
    question: "Все едят обычный хлеб. Как организовать общую кухню?",
    heading: "Начните с трёх привычек",
    intro: "В общей кухне важно учитывать не только ингредиенты, но и контакт с крошками и мукой.",
    steps: [
      ["Подготовьте чистое место.", "Перед готовкой очистите поверхности и вымойте посуду и приборы."],
      ["Разделите хранение.", "Храните безглютеновые продукты отдельно, чтобы на них не попадали крошки и мука."],
      ["Продумайте тостер.", "Используйте отдельный тостер или специальные пакеты для тостов."],
    ],
    icon: HouseIcon,
    source: {
      label: "Источник: Coeliac UK · кухня и приготовление пищи",
      href: "https://www.coeliac.org.uk/living-with-coeliac-disease/food-and-drink/cooking-at-home/",
    },
  },
  birthday: {
    label: "С ребёнком",
    question: "Ребёнок идёт на день рождения. Что обсудить с родителями?",
    heading: "Договоритесь заранее",
    intro: "Проще обсудить еду до праздника, чтобы ребёнок мог спокойно участвовать вместе со всеми.",
    steps: [
      ["Объясните ограничения.", "Расскажите принимающим родителям, что важно учесть именно для вашего ребёнка."],
      ["Уточните меню.", "Попросите составы блюд и обсудите, как их будут готовить и подавать."],
      ["Согласуйте запасной вариант.", "Обсудите, можно ли принести подходящее угощение, и кто поможет ребёнку на месте."],
    ],
    icon: GiftIcon,
  },
  first: {
    label: "Первые шаги",
    question: "Целиакию подтвердили. С чего начать?",
    heading: "Разложим задачи по порядку",
    intro: "Необязательно решать все бытовые вопросы за один день. Начните с понятного плана.",
    steps: [
      ["Соберите назначения.", "Запишите рекомендации врача и вопросы, которые остались после приёма."],
      ["Разберите привычный рацион.", "Составьте список продуктов, этикетки которых нужно проверить."],
      [
        "Подготовьте вопросы к следующему приёму.",
        "Уточните план наблюдения и возможность консультации специалиста по питанию.",
      ],
    ],
    icon: CompassIcon,
  },
  report: {
    label: "После приёма",
    question: "В заключении непонятные термины. Поможете разобраться?",
    heading: "Разберём документ по частям",
    intro: "Можно начать с непонятной фразы или чёткого фото нужного фрагмента заключения.",
    steps: [
      ["Объясним термины.", "Переведём формулировки на понятный язык с учётом контекста документа."],
      ["Отделим факты от вопросов.", "Покажем, что прямо написано в заключении, а что требует уточнения."],
      ["Подготовим вопросы врачу.", "Соберём короткий список по непонятным формулировкам и дальнейшим шагам."],
    ],
    icon: FileTextIcon,
  },
};

const TOPIC_ORDER: TopicKey[] = ["kitchen", "birthday", "first", "report"];

export function EverydayQuestionsSection() {
  const [activeTopic, setActiveTopic] = useState<TopicKey>("kitchen");
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const topic = TOPICS[activeTopic];

  function selectTopic(key: TopicKey) {
    setActiveTopic(key);
    setFeedbackOpen(false);
  }

  return (
    <section className="everyday-root" style={{ maxWidth: 1360, margin: "0 auto" }}>
      <style>{`
        .everyday-root { padding: 0 64px 96px; }
        .everyday-inner { width: 100%; max-width: 1080px; margin-inline: auto; }

        /* Unified lavender stage wrapping both columns — questions no
           longer carry their own background/border/padding, and both
           columns stretch to the same height as each other. */
        .everyday-layout {
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
          gap: 20px;
          align-items: stretch;
          background: ${siteTheme.tileLavender};
          border: 1px solid ${siteTheme.tileLavenderBorder};
          border-radius: 24px;
          padding: 18px;
        }
        .everyday-questions {
          align-self: stretch;
          grid-template-rows: repeat(4, minmax(0, 1fr));
        }

        .everyday-question:hover { background: #faf8fd; border-color: #d2c6df; }
        .everyday-question[aria-pressed="true"]:hover { background: #fbe6ac; }
        .everyday-action:hover { opacity: 0.85; }
        .everyday-source:hover { color: ${siteTheme.textDark}; }

        @media (max-width: 700px) {
          .everyday-root { padding: 0 24px 56px; }
        }

        @media (max-width: 620px) {
          .everyday-layout { grid-template-columns: 1fr; gap: 16px; padding: 12px; border-radius: 20px; }
          .everyday-questions { grid-template-rows: none; }
          .everyday-action { align-self: stretch !important; }
        }

        @media (max-width: 420px) {
          .everyday-root { padding: 0 20px 48px; }
          .everyday-layout { padding: 10px !important; }
          .everyday-dialog { padding: 16px !important; }
        }
      `}</style>

      <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: siteTheme.textMuted, marginBottom: 13, lineHeight: 1.6 }}>
        Персональный ассистент
      </div>
      <h2 style={{ fontSize: 36, fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em", color: siteTheme.textDark, margin: 0, maxWidth: 700 }}>
        Без глютена — вопросов меньше.
      </h2>
      <p style={{ fontSize: 14, lineHeight: 1.65, color: siteTheme.textMuted, marginTop: 13, marginBottom: 28, maxWidth: 600 }}>
        На кухне, в гостях и после приёма врача — разбирайтесь в повседневных ситуациях вместе с Offgluten.
      </p>

      <div className="everyday-inner">
        <div className="everyday-layout">
          <div
            className="everyday-questions"
            role="group"
            aria-label="Примеры вопросов ассистенту"
            style={{
              display: "grid",
              gap: 10,
            }}
          >
            {TOPIC_ORDER.map((key) => {
              const item = TOPICS[key];
              const pressed = key === activeTopic;
              const Icon = item.icon;
              return (
                <button
                  key={key}
                  type="button"
                  className="everyday-question"
                  aria-pressed={pressed}
                  onClick={() => selectTopic(key)}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "34px minmax(0, 1fr) 14px",
                    gap: 11,
                    alignItems: "center",
                    minHeight: 86,
                    padding: "15px 13px",
                    background: pressed ? "#fbe6ac" : siteTheme.white,
                    border: `1px solid ${pressed ? "#e8c66d" : "#e9e3ef"}`,
                    borderRadius: 14,
                    boxShadow: pressed ? "0 3px 9px rgba(141, 105, 32, 0.04)" : "none",
                    color: pressed ? "#625136" : "#625c67",
                    textAlign: "left",
                    fontSize: 14,
                    lineHeight: 1.45,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: "grid",
                      placeItems: "center",
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: pressed ? siteTheme.accentYellow : siteTheme.tileLavender,
                      color: pressed ? "#725111" : "#80708f",
                    }}
                  >
                    <Icon />
                  </span>
                  <span>
                    <span
                      style={{
                        display: "block",
                        fontSize: 14,
                        fontWeight: 600,
                        lineHeight: 1.35,
                        color: pressed ? "#493710" : "#493b58",
                        marginBottom: 7,
                      }}
                    >
                      {item.label}
                    </span>
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: pressed ? "#725111" : "#80708f",
                    }}
                  >
                    <ArrowUpRightIcon />
                  </span>
                </button>
              );
            })}
          </div>

          <article
            className="everyday-dialog"
            aria-label="Черновой пример ответа ассистента"
            style={{
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              background: siteTheme.white,
              border: "1px solid #e9e3ef",
              borderRadius: 22,
              padding: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                borderBottom: `1px solid ${siteTheme.border}`,
                paddingBottom: 14,
                marginBottom: 16,
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13, fontWeight: 600, color: siteTheme.textDark }}>
                <span
                  aria-hidden="true"
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: 27,
                    height: 27,
                    borderRadius: "50%",
                    background: siteTheme.accentYellowSoft,
                    color: "#67501c",
                    fontSize: 17,
                  }}
                >
                  ✳
                </span>
                Ассистент Offgluten
              </span>
              <span style={{ fontSize: 11, color: siteTheme.textMuted }}>Пример диалога</span>
            </div>

            <div
              style={{
                marginLeft: 36,
                background: siteTheme.bgAlt,
                color: "#39342d",
                padding: "11px 14px",
                borderRadius: "12px 12px 3px 12px",
                fontSize: 13,
                lineHeight: 1.5,
                marginBottom: 18,
              }}
            >
              {topic.question}
            </div>

            <div aria-live="polite" style={{ marginBottom: 18 }}>
              <h3 style={{ fontSize: 19, lineHeight: 1.3, fontWeight: 600, letterSpacing: "-0.015em", color: siteTheme.textDark, marginBottom: 8 }}>
                {topic.heading}
              </h3>
              <p style={{ fontSize: 13, lineHeight: 1.65, color: "#59534b", margin: 0 }}>{topic.intro}</p>

              <ol style={{ listStyle: "none", margin: "15px 0 0", padding: 0, display: "grid", gap: 12 }}>
                {topic.steps.map(([strong, rest], index) => (
                  <li
                    key={index}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "21px minmax(0, 1fr)",
                      gap: 9,
                      alignItems: "start",
                      fontSize: 12,
                      lineHeight: 1.6,
                      color: "#59534b",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        display: "grid",
                        placeItems: "center",
                        width: 21,
                        height: 21,
                        borderRadius: "50%",
                        background: siteTheme.tileLavender,
                        color: "#766484",
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      {index + 1}
                    </span>
                    <span>
                      <strong style={{ color: siteTheme.textDark, fontWeight: 600 }}>{strong} </strong>
                      {rest}
                    </span>
                  </li>
                ))}
              </ol>

              {topic.source && (
                <a
                  className="everyday-source"
                  href={topic.source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-block",
                    fontSize: 11,
                    color: "#70685b",
                    textDecoration: "underline",
                    textUnderlineOffset: 3,
                    marginTop: 15,
                  }}
                >
                  {topic.source.label}
                </a>
              )}
            </div>

            <button
              type="button"
              className="everyday-action"
              aria-expanded={feedbackOpen}
              onClick={() => setFeedbackOpen((open) => !open)}
              style={{
                alignSelf: "flex-start",
                marginTop: "auto",
                minHeight: 44,
                background: siteTheme.accentYellow,
                border: 0,
                borderRadius: 9,
                padding: "11px 16px",
                fontSize: 12,
                fontWeight: 600,
                color: siteTheme.textDark,
              }}
            >
              Обсудить свою ситуацию
            </button>

            {feedbackOpen && (
              <p role="status" style={{ marginTop: 12, color: siteTheme.textMuted, fontSize: 12, lineHeight: 1.6 }}>
                Это пример: в сервисе диалог продолжится с выбранным вопросом. Ассистент уточнит вашу ситуацию.
              </p>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}

function HouseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 11 12 4l8 7" />
      <path d="M6 10v9a1 1 0 0 0 1 1h3v-6h4v6h3a1 1 0 0 0 1-1v-9" />
    </svg>
  );
}

function GiftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="9" width="16" height="11" rx="1" />
      <path d="M4 9h16v3.5H4z" />
      <path d="M12 9v11" />
      <path d="M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9Z" />
      <path d="M12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9Z" />
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="m14.5 9.5-2 5-5 2 2-5z" />
    </svg>
  );
}

function FileTextIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 3h6l4 4v14a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v4h4" />
      <line x1="9" y1="13" x2="15" y2="13" />
      <line x1="9" y1="17" x2="15" y2="17" />
    </svg>
  );
}

// Matches the up-right arrow already established on the second screen's
// HelpCard action row, reused here instead of a plain "↗" glyph.
function ArrowUpRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
      <path d="M7 17 17 7" strokeLinecap="round" />
      <path d="M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
