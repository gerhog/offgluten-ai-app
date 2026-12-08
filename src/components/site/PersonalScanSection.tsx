"use client";

import { useEffect, useRef, useState } from "react";
import { ProductPackage } from "./ProductPackage";
import { siteTheme } from "./theme";

// Third screen of the hero C page — not a new route. Demonstrates the
// intended "scan + personal profile" result screen from a visual reference
// (.codex/visualizations/.../offgluten-demo-check.html), rebuilt as a
// native, self-contained interactive component. Everything here is a local
// demo state: no recognition, profile, memory, or chat is actually wired up.
// The "Обсудить с ассистентом" and "Дополнить/Заполнить профиль" actions
// reveal inline demo text, matching the reference, rather than navigating —
// there is nothing real yet to navigate to.
//
// Layout: the outer section matches the page's standard shell (max-width
// 1360px, 64px side padding), so the heading/description start on the same
// left edge as the hero and "С чем вам помочь?" sections above — 104px from
// the viewport edge at 1440px. The blue demo stage is deliberately narrower
// than that: max-width:1080px, centered via margin-inline:auto within the
// same padded area, which lands it at 180px from the viewport edge at
// 1440px — an intentional width difference from the heading, not a bug. The
// result card's own body grid (380px photo column / flexible result column)
// is independent of that outer alignment. No fixed height or label tilt
// anywhere.

type ProfileState = "filled" | "empty";

const PROFILE_COPY: Record<
  ProfileState,
  {
    basis: string;
    answer: string;
    hintVisible: boolean;
    profileButton: string;
    feedback: string;
    chipLabel: string;
    popoverRestrictions: string;
  }
> = {
  filled: {
    basis: "состав и предупреждения на этикетке · целиакия из вашего профиля",
    answer:
      "В составе — рис и соль, но есть предупреждение о следах пшеницы. С учётом целиакии в вашем профиле важно уточнить сведения о контроле глютена при производстве.",
    hintVisible: false,
    profileButton: "Дополнить профиль",
    feedback: "Это пример: в сервисе здесь откроется диалог с результатом проверки и ограничениями из вашего профиля.",
    chipLabel: "Демо-профиль: Анна",
    popoverRestrictions: "Учтено ограничение из профиля: целиакия.",
  },
  empty: {
    basis: "состав и предупреждения на этикетке",
    answer:
      "В составе — рис и соль, но производитель предупреждает о возможных следах пшеницы. Для выбора важны ваши ограничения и сведения о контроле глютена при производстве.",
    hintVisible: true,
    profileButton: "Заполнить профиль",
    feedback: "Это пример: в сервисе здесь откроется диалог с результатом проверки. Ассистент уточнит ваши ограничения.",
    chipLabel: "Указать ограничения",
    popoverRestrictions: "Ограничения не указаны. Добавьте их для персонального разбора.",
  },
};

export function PersonalScanSection() {
  const [activeTab, setActiveTab] = useState<"package" | "label">("label");
  const [profileState, setProfileState] = useState<ProfileState>("filled");
  const [profileEditorOpen, setProfileEditorOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [profilePopoverOpen, setProfilePopoverOpen] = useState(false);

  const copy = PROFILE_COPY[profileState];

  const profileControlRef = useRef<HTMLDivElement>(null);
  const profileChipRef = useRef<HTMLButtonElement>(null);
  const profileSelectRef = useRef<HTMLSelectElement>(null);
  const focusSelectOnOpenRef = useRef(false);

  // The select only exists in the DOM once profileEditorOpen flips to true,
  // so focusing it has to happen after that render, not in the click handler
  // that triggers it.
  useEffect(() => {
    if (profileEditorOpen && focusSelectOnOpenRef.current) {
      profileSelectRef.current?.focus();
      focusSelectOnOpenRef.current = false;
    }
  }, [profileEditorOpen]);

  // Close the profile popover on outside click or Escape — it's a transient
  // disclosure, not a modal, so both dismissal paths are expected.
  useEffect(() => {
    if (!profilePopoverOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (!profileControlRef.current?.contains(event.target as Node)) {
        setProfilePopoverOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProfilePopoverOpen(false);
        profileChipRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [profilePopoverOpen]);

  return (
    <section className="personal-scan-root" style={{ maxWidth: 1360, margin: "0 auto" }}>
      <style>{`
        .personal-scan-root { padding: 0 64px 96px; }

        .personal-scan-tab:hover { background: rgba(255,255,255,0.6); }
        .personal-scan-capture { position: relative; }
        .personal-scan-capture::before,
        .personal-scan-capture::after {
          content: "";
          position: absolute;
          width: 22px;
          height: 22px;
          pointer-events: none;
          border: solid #a88a43;
        }
        .personal-scan-capture::before { top: 10px; left: 10px; border-width: 2px 0 0 2px; border-radius: 7px 0 0 0; }
        .personal-scan-capture::after { bottom: 10px; right: 10px; border-width: 0 2px 2px 0; border-radius: 0 0 7px 0; }
        .personal-scan-profile-link:hover,
        .personal-scan-primary:hover { opacity: 0.85; }
        .personal-scan-details summary:hover { color: ${siteTheme.textDark}; }
        .personal-scan-chip:hover { background: #f3efe4; }
        .personal-scan-popover-edit:hover { opacity: 0.85; }

        .personal-scan-check-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 18px;
        }
        .personal-scan-profile-control { position: relative; flex: none; }
        .personal-scan-popover {
          position: absolute;
          right: 0;
          top: calc(100% + 8px);
          width: 250px;
          max-width: calc(100vw - 88px);
          z-index: 2;
          background: ${siteTheme.white};
          border: 1px solid ${siteTheme.border};
          border-radius: 12px;
          padding: 14px;
          box-shadow: 0 12px 28px rgba(56, 44, 22, 0.12);
          font-size: 12px;
          line-height: 1.6;
        }

        @media (max-width: 620px) {
          .personal-scan-check-header { flex-wrap: wrap; }
          .personal-scan-popover { right: auto; left: 0; }
        }

        .personal-scan-body {
          display: grid;
          grid-template-columns: 380px minmax(0, 1fr);
          gap: 32px;
          align-items: start;
        }

        @media (max-width: 900px) {
          .personal-scan-root { padding: 0 24px 64px; }
          .personal-scan-body { grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 24px; }
        }

        @media (max-width: 700px) {
          .personal-scan-root { padding: 0 24px 56px; }
        }

        @media (max-width: 620px) {
          .personal-scan-body { grid-template-columns: 1fr; gap: 18px; }
          .personal-scan-caption { flex-direction: column; align-items: flex-start !important; }
        }

        @media (max-width: 420px) {
          .personal-scan-root { padding: 0 20px 48px; }
          .personal-scan-stage { padding: 12px !important; border-radius: 18px !important; }
          .personal-scan-card { padding: 16px !important; }
        }
      `}</style>

      <div className="personal-scan-inner">
        <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: siteTheme.textMuted, marginBottom: 13, lineHeight: 1.6 }}>
          Сканер упаковки и состава
        </div>
        <h2 style={{ fontSize: 36, fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em", color: siteTheme.textDark, margin: 0, maxWidth: 620 }}>
          Важное в составе — с понятным объяснением.
        </h2>
        <p style={{ fontSize: 14, lineHeight: 1.65, color: siteTheme.textMuted, marginTop: 13, marginBottom: 24, maxWidth: 600 }}>
          Сфотографируйте упаковку или состав крупным планом. Разберём, что требует внимания и как это связано с вашими ограничениями.
        </p>

        <div
          className="personal-scan-stage"
          aria-label="Демонстрация сервиса"
          style={{
            width: "100%",
            maxWidth: 1080,
            marginInline: "auto",
            background: "#edf3f5",
            border: "1px solid #dce6eb",
            borderRadius: 24,
            padding: 18,
          }}
        >
          <div
            className="personal-scan-caption"
            style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8, margin: "0 3px 14px" }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12, fontWeight: 600, color: "#35596a" }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#608598", display: "inline-block" }} />
              Пример проверки
            </span>
            <span style={{ fontSize: 11, color: "#526b78" }}>Демонстрационный продукт и профиль</span>
          </div>

          <article
            className="personal-scan-card"
            aria-label="Пример результата с учётом профиля"
            style={{
              background: siteTheme.white,
              border: "1px solid #e1e7e8",
              borderRadius: 21,
              boxShadow: "0 8px 22px rgba(54, 82, 99, 0.04)",
              padding: 22,
            }}
          >
            <div className="personal-scan-check-header">
              <div>
                <h3 style={{ fontSize: 23, fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.015em", color: siteTheme.textDark, margin: "0 0 4px" }}>
                  Рисовые хлебцы
                </h3>
                <p style={{ fontSize: 11, color: siteTheme.textMuted, margin: 0 }}>Здоровое утро</p>
              </div>

              <div className="personal-scan-profile-control" ref={profileControlRef}>
                <button
                  type="button"
                  ref={profileChipRef}
                  className="personal-scan-chip"
                  aria-expanded={profilePopoverOpen}
                  aria-controls="personal-scan-profile-popover"
                  onClick={() => setProfilePopoverOpen((open) => !open)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    minHeight: 40,
                    padding: "7px 10px",
                    background: "#f8f5ed",
                    border: `1px solid ${siteTheme.border}`,
                    borderRadius: 10,
                    color: "#39352c",
                    fontSize: 12,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: "grid",
                      placeItems: "center",
                      width: 25,
                      height: 25,
                      borderRadius: "50%",
                      background: siteTheme.accentYellowSoft,
                      color: "#594616",
                      fontWeight: 600,
                      fontSize: 12,
                      flex: "none",
                    }}
                  >
                    А
                  </span>
                  <span style={{ lineHeight: "20px" }}>{copy.chipLabel}</span>
                  <span
                    aria-hidden="true"
                    style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none", color: "#6b6762" }}
                  >
                    <ChevronDownIcon />
                  </span>
                </button>

                {profilePopoverOpen && (
                  <div id="personal-scan-profile-popover" className="personal-scan-popover">
                    <strong style={{ fontWeight: 600, display: "block", marginBottom: 5 }}>Проверяем для Анны</strong>
                    <p style={{ margin: 0, color: siteTheme.textDark }}>{copy.popoverRestrictions}</p>
                    <button
                      type="button"
                      className="personal-scan-popover-edit"
                      onClick={() => {
                        setProfilePopoverOpen(false);
                        setProfileEditorOpen(true);
                        focusSelectOnOpenRef.current = true;
                      }}
                      style={{
                        display: "inline-block",
                        marginTop: 8,
                        padding: 0,
                        border: 0,
                        background: "transparent",
                        textDecoration: "underline",
                        textUnderlineOffset: 3,
                        fontSize: 12,
                        color: "#655016",
                      }}
                    >
                      {copy.profileButton}
                    </button>
                    <p style={{ color: siteTheme.textMuted, fontSize: 11, marginTop: 8, marginBottom: 0 }}>Демонстрационные данные</p>
                  </div>
                )}
              </div>
            </div>

            <div className="personal-scan-body">
              <div>
                <div role="group" aria-label="Ракурс фотографии" style={{ display: "flex", gap: 6, marginBottom: 12 }}>
                  <button
                    type="button"
                    className="personal-scan-tab"
                    aria-pressed={activeTab === "package"}
                    onClick={() => setActiveTab("package")}
                    style={{
                      fontSize: 12,
                      padding: "7px 5px",
                      border: `1px solid ${activeTab === "package" ? "#c9bfae" : siteTheme.border}`,
                      borderRadius: 9,
                      color: activeTab === "package" ? siteTheme.textDark : "#635b50",
                      background: activeTab === "package" ? siteTheme.white : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 6,
                      minHeight: 40,
                      flex: 1,
                    }}
                  >
                    <PackageIcon />
                    Упаковка
                  </button>
                  <button
                    type="button"
                    className="personal-scan-tab"
                    aria-pressed={activeTab === "label"}
                    onClick={() => setActiveTab("label")}
                    style={{
                      fontSize: 12,
                      padding: "7px 5px",
                      border: `1px solid ${activeTab === "label" ? "#c9bfae" : siteTheme.border}`,
                      borderRadius: 9,
                      color: activeTab === "label" ? siteTheme.textDark : "#635b50",
                      background: activeTab === "label" ? siteTheme.white : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 6,
                      minHeight: 40,
                      flex: 1,
                    }}
                  >
                    <ScanTextIcon />
                    Состав
                  </button>
                </div>

                <div
                  className="personal-scan-capture"
                  style={{
                    minHeight: 214,
                    display: "grid",
                    placeItems: "center",
                    background: "#f1eadb",
                    borderRadius: 17,
                    padding: "24px 16px",
                  }}
                >
                  {activeTab === "package" ? (
                    <div style={{ width: 150, height: 180, maxWidth: "100%" }}>
                      <ProductPackage />
                    </div>
                  ) : (
                    <div
                      style={{
                        background: "#fffdf7",
                        padding: "16px 12px",
                        border: "1px solid #e4dac6",
                        boxShadow: "0 7px 15px rgba(75, 52, 20, 0.07)",
                        fontSize: 13,
                        lineHeight: 1.65,
                        width: "100%",
                        color: siteTheme.textDark,
                      }}
                    >
                      <strong style={{ fontSize: 11, letterSpacing: "1px", display: "block", marginBottom: 5 }}>СОСТАВ</strong>
                      Рисовая крупа, соль.
                      <br />
                      <mark style={{ background: "#ffe2a0", color: "#64470c", padding: "2px 3px", borderRadius: 3 }}>
                        Может содержать следы пшеницы.
                      </mark>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <Finding tone="neutral" title="Глютен в составе не указан" text="В списке ингредиентов — рисовая крупа и соль." />
                <Finding
                  tone="warning"
                  title="Есть предупреждение о следах"
                  text="Производитель указывает на возможное попадание пшеницы при производстве. Простой состав сам по себе не исключает этот риск."
                />

                <section
                  aria-label="Персональный вывод"
                  style={{
                    background: "#fff7e6",
                    border: "1px solid #edce8c",
                    borderRadius: 13,
                    padding: 15,
                    marginTop: 18,
                  }}
                >
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", justifyContent: "space-between" }}>
                    <strong style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.2px", color: siteTheme.textDark }}>Мне это можно?</strong>
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        background: "#ffe8b4",
                        color: "#73500b",
                        borderRadius: 7,
                        padding: "5px 8px",
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#b77a0a", display: "inline-block" }} />
                      Стоит уточнить
                    </span>
                  </div>

                  <p style={{ fontSize: 12, lineHeight: 1.65, marginTop: 10, color: "#514636" }}>{copy.answer}</p>

                  <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid #ead7af", fontSize: 11, lineHeight: 1.65, color: "#675b46" }}>
                    <strong style={{ fontWeight: 600 }}>Учтено:</strong> {copy.basis}
                  </div>

                  {copy.hintVisible && (
                    <p style={{ fontSize: 12, lineHeight: 1.6, marginTop: 8, color: "#675b46" }}>
                      Добавьте ваши ограничения, чтобы получить персональный разбор.
                    </p>
                  )}

                  <button
                    type="button"
                    className="personal-scan-profile-link"
                    aria-expanded={profileEditorOpen}
                    onClick={() => setProfileEditorOpen((open) => !open)}
                    style={{
                      padding: "7px 0",
                      marginTop: 2,
                      border: 0,
                      background: "transparent",
                      textDecoration: "underline",
                      textUnderlineOffset: 3,
                      fontSize: 12,
                      color: "#655016",
                      minHeight: 36,
                    }}
                  >
                    {copy.profileButton}
                  </button>

                  {profileEditorOpen && (
                    <div style={{ marginTop: 10, borderTop: "1px solid #ead7af", paddingTop: 10 }}>
                      <label htmlFor="personal-scan-demo-profile" style={{ display: "block", fontSize: 12, marginBottom: 7, color: siteTheme.textDark }}>
                        Профиль · демонстрационное состояние
                      </label>
                      <select
                        id="personal-scan-demo-profile"
                        ref={profileSelectRef}
                        value={profileState}
                        onChange={(e) => setProfileState(e.target.value as ProfileState)}
                        style={{
                          width: "100%",
                          maxWidth: "100%",
                          padding: 10,
                          background: siteTheme.white,
                          border: "1px solid #ccbc9d",
                          borderRadius: 7,
                          color: siteTheme.textDark,
                          fontSize: 13,
                        }}
                      >
                        <option value="filled">Целиакия указана</option>
                        <option value="empty">Ограничения не указаны</option>
                      </select>
                    </div>
                  )}
                </section>

                <button
                  type="button"
                  className="personal-scan-primary"
                  aria-expanded={assistantOpen}
                  onClick={() => setAssistantOpen((open) => !open)}
                  style={{
                    width: "auto",
                    marginTop: 16,
                    padding: "11px 17px",
                    background: siteTheme.accentYellow,
                    color: siteTheme.textDark,
                    border: 0,
                    borderRadius: 9,
                    fontSize: 12,
                    fontWeight: 600,
                    minHeight: 44,
                  }}
                >
                  Обсудить с ассистентом
                </button>

                {assistantOpen && (
                  <p
                    role="status"
                    style={{
                      marginTop: 10,
                      fontSize: 12,
                      lineHeight: 1.6,
                      color: "#355363",
                      background: "#edf3f5",
                      borderRadius: 8,
                      padding: "10px 12px",
                    }}
                  >
                    {copy.feedback}
                  </p>
                )}

                <details className="personal-scan-details" style={{ marginTop: 14, fontSize: 11, color: siteTheme.textMuted }}>
                  <summary style={{ cursor: "pointer", padding: "6px 0" }}>Источники и сведения о сертификации</summary>
                  <p style={{ lineHeight: 1.6, marginTop: 7 }}>
                    Основа примера — демонстрационная этикетка. У Offgluten нет подтверждённых сведений о БГ-сертификации этого вымышленного товара.
                    Отсутствие данных у сервиса не означает отсутствие сертификата у продукта.
                  </p>
                </details>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Finding({ tone, title, text }: { tone: "neutral" | "warning"; title: string; text: string }) {
  const dot =
    tone === "neutral"
      ? { background: "#54916a", boxShadow: "0 0 0 4px #eaf3ed" }
      : { background: "#d09820", boxShadow: "0 0 0 4px #fff2d5" };

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 23, fontSize: 13, fontWeight: 600, color: siteTheme.textDark }}>
        <span style={{ flex: "none", width: 10, height: 10, borderRadius: "50%", ...dot }} />
        {title}
      </div>
      <p style={{ fontSize: 12, color: "#625c53", lineHeight: 1.6, margin: "5px 0 0 20px" }}>{text}</p>
    </div>
  );
}

function PackageIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M21 8 12 3 3 8l9 5 9-5Z" strokeLinejoin="round" />
      <path d="M3 8v8l9 5 9-5V8" strokeLinejoin="round" />
      <path d="M12 13v8" />
    </svg>
  );
}

function ScanTextIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M4 7V5a1 1 0 0 1 1-1h2" strokeLinecap="round" />
      <path d="M17 4h2a1 1 0 0 1 1 1v2" strokeLinecap="round" />
      <path d="M20 17v2a1 1 0 0 1-1 1h-2" strokeLinecap="round" />
      <path d="M7 20H5a1 1 0 0 1-1-1v-2" strokeLinecap="round" />
      <line x1="8" y1="9" x2="16" y2="9" strokeLinecap="round" />
      <line x1="8" y1="13" x2="14" y2="13" strokeLinecap="round" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
