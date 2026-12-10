import { siteTheme } from "./theme";
import { HelpCard } from "./HelpCard";
import { ScanCardVisual } from "./ScanCardVisual";
import { AssistCardVisual } from "./AssistCardVisual";
import { LearnCardVisual } from "./LearnCardVisual";
import { MINIAPP_CHAT_URL } from "./miniappLinks";

// Second screen of the hero C page — not a separate route. Three equal-height
// tiles, bottom-aligned actions, pale cream/lavender/blue tones from the
// shared palette. Responsive rules are scoped under .help-cards-root so they
// can't leak into other pages. The assistant tile's action points at the
// real, already-deployed miniapp (see miniappLinks.ts); scanner/knowledge
// base stay on their local preview stubs.
export function HelpCardsSection() {
  return (
    <section className="help-cards-root" style={{ maxWidth: 1360, margin: "0 auto" }}>
      <style>{`
        .help-cards-root {
          padding: 0 64px 96px;
        }
        .help-cards-root .help-visual {
          position: relative;
          height: 178px;
          padding: 18px 18px 0;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .help-cards-root .help-go:hover { opacity: 0.75; }

        @media (max-width: 860px) {
          .help-cards-root .tiles { grid-template-columns: 1fr !important; }
        }

        @media (max-width: 700px) {
          .help-cards-root { padding: 0 24px 56px; }
          .help-cards-root .help-article { display: grid !important; grid-template-columns: 130px 1fr !important; }
          .help-cards-root .help-visual { height: auto; min-height: 230px; padding: 10px; }
          .help-cards-root .help-copy { padding: 22px 16px !important; }
          .help-cards-root .help-title { min-height: 0 !important; }
        }

        @media (max-width: 420px) {
          .help-cards-root { padding: 0 20px 48px; }
          .help-cards-root .help-article { grid-template-columns: 1fr !important; }
          .help-cards-root .help-visual { height: 165px; min-height: 0; }
        }
      `}</style>

      <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: siteTheme.textMuted, marginBottom: 13 }}>
        Offgluten рядом в повседневных вопросах
      </div>
      <h2 style={{ fontSize: 36, lineHeight: 1.15, letterSpacing: "-0.02em", margin: "0 0 13px", fontWeight: 600, color: siteTheme.textDark }}>
        С чем вам помочь?
      </h2>
      <p style={{ fontSize: 14, lineHeight: 1.65, color: siteTheme.textMuted, margin: "0 0 29px", maxWidth: 500 }}>
        У полки магазина, после приёма врача или дома на кухне — начните с того, что важно сейчас.
      </p>

      <div className="tiles" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 20 }}>
        <HelpCard
          tone="cream"
          tagColor="#887b61"
          tag="Сканер упаковки"
          title={<>«А это мне<br />можно?»</>}
          description="Разобраться в составе, маркировке и предупреждениях на упаковке."
          actionLabel="Проверить продукт"
          actionHref="/preview/scanner-soon"
          visual={<ScanCardVisual />}
        />
        <HelpCard
          tone="lavender"
          tagColor="#80708f"
          tag="Персональный ассистент"
          title={<>«Не понимаю,<br />с чего начать»</>}
          description="Подготовить вопросы врачу, разобраться в терминах и организации питания."
          actionLabel="Спросить ассистента"
          actionHref={MINIAPP_CHAT_URL}
          visual={<AssistCardVisual />}
        />
        <HelpCard
          tone="blue"
          tagColor="#6c8490"
          tag="База знаний"
          title={<>«Хочу разобраться<br />подробнее»</>}
          description="Найти материалы о целиакии, питании и повседневной жизни без глютена."
          actionLabel="Открыть базу знаний"
          actionHref="/preview/knowledge-soon"
          visual={<LearnCardVisual />}
        />
      </div>
    </section>
  );
}
