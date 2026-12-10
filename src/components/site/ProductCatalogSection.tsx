import { siteTheme } from "./theme";
import {
  CATALOG_CARD_TONES,
  CATALOG_CHECK_DATE,
  CATALOG_PRODUCTS,
  type CatalogProduct,
} from "./productCatalogData";

// Sixth screen of the hero C page — not a new route. Eight-product catalog
// grid below the fifth (answer-foundations) screen. Built from two visual
// references (.codex/visualizations/.../offgluten-product-selection-styled.html
// for the grid, offgluten-product-card-information.html for the expanded
// "Состав и сведения" disclosure), rebuilt as native components, no iframe,
// no visualization-tooling scripts. Plain server component: the disclosure
// uses native <details>/<summary>, no client state needed.
//
// Disclosure expansion must not stretch closed neighbors in the same grid
// row — `.catalog-board` uses `align-items: start` (overriding grid's default
// stretch) so an opened card grows on its own; only the following row shifts
// down, matching the task's explicit requirement.

export function ProductCatalogSection() {
  return (
    <section className="catalog-root" style={{ maxWidth: 1360, margin: "0 auto" }}>
      <style>{`
        .catalog-root { padding: 0 64px 96px; }
        .catalog-inner { width: 100%; max-width: 1080px; margin-inline: auto; margin-top: 28px; }

        .catalog-board {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          align-items: start;
        }

        .product-card {
          background: ${siteTheme.white};
          border: 1px solid ${siteTheme.border};
          border-radius: 19px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .product-photo {
          position: relative;
          isolation: isolate;
          height: 220px;
          padding: 28px 12px 10px;
          display: grid;
          place-items: center;
        }
        .product-photo::before {
          content: "";
          position: absolute;
          width: 160px;
          height: 160px;
          border-radius: 50%;
          left: calc(50% - 80px);
          top: 34px;
          z-index: -1;
          background: var(--og-circle);
        }
        .product-photo-top {
          position: absolute;
          top: 13px;
          left: 14px;
          right: 14px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          color: #635f51;
        }
        .product-category {
          padding: 4px 8px;
          border-radius: 7px;
          border: 1px solid rgba(255, 255, 255, 0.6);
          background: rgba(255, 255, 255, 0.72);
        }
        .product-photo-weight { color: #69675e; }
        .product-photo img {
          height: 170px;
          max-height: 170px;
          width: 100%;
          object-fit: contain;
          mix-blend-mode: multiply;
          display: block;
        }

        .product-copy {
          padding: 17px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .product-brand {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: #7a6e59;
          margin-bottom: 7px;
        }
        .product-heading {
          font-size: 17px;
          line-height: 1.3;
          letter-spacing: -0.015em;
          font-weight: 600;
          min-height: 44px;
          margin: 0;
          color: ${siteTheme.textDark};
        }
        .product-description {
          font-size: 12px;
          line-height: 1.65;
          color: ${siteTheme.textMuted};
          margin-top: 9px;
          min-height: 58px;
        }
        .product-spacer { margin-top: auto; }

        .product-details {
          margin-top: 12px;
          padding-top: 11px;
          border-top: 1px solid ${siteTheme.tileCreamBorder};
          font-size: 12px;
          line-height: 1.6;
        }
        .product-summary {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          padding: 4px 0;
          color: #504839;
          cursor: pointer;
          list-style: none;
        }
        .product-summary::-webkit-details-marker { display: none; }
        .product-plus { font-size: 18px; font-weight: 400; color: #8b806e; line-height: 1; }
        details[open] .product-plus { transform: rotate(45deg); }

        .product-fact { padding: 10px 0; border-bottom: 1px solid #eee9df; }
        .product-fact:first-child { padding-top: 9px; }
        .product-fact:last-child { border-bottom: 0; padding-bottom: 0; }
        .product-fact-heading {
          display: flex;
          align-items: flex-start;
          gap: 7px;
          font-size: 12px;
          font-weight: 600;
          line-height: 1.5;
          color: #39352c;
          margin-bottom: 6px;
        }
        .product-fact-heading svg { flex: none; margin-top: 1px; color: #85795f; }
        .product-fact p { font-size: 12px; line-height: 1.6; color: ${siteTheme.textMuted}; margin: 0; }
        .product-license-status {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: #f2f0ea;
          color: #756b59;
          border-radius: 6px;
          padding: 4px 6px;
          font-size: 11px;
          line-height: 1.5;
          margin: 1px 0 7px;
        }
        .product-license-status::before {
          content: "";
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #9d9381;
          flex: none;
        }
        .product-license-status--confirmed {
          background: #e3f3e8;
          color: #2f6e46;
        }
        .product-license-status--confirmed::before {
          background: #3fa86a;
        }
        .product-wheat-mark {
          width: 22px;
          height: 22px;
          flex: none;
          display: block;
        }
        .product-fact a {
          display: inline-block;
          color: #626b55;
          font-size: 12px;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .product-check-date { font-size: 11px; color: #887d6b; margin-top: 6px; }

        .product-buy {
          margin-top: 14px;
          border: 1px solid #efdfa9;
          background: #fff1c9;
          border-radius: 10px;
          min-height: 42px;
          padding: 9px 12px;
          font: inherit;
          font-size: 12px;
          font-weight: 600;
          color: #8c7646;
          width: 100%;
          cursor: not-allowed;
        }

        @media (max-width: 900px) {
          .catalog-board { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }

        @media (max-width: 700px) {
          .catalog-root { padding: 0 24px 56px; }
        }

        @media (max-width: 560px) {
          .catalog-board { grid-template-columns: 1fr; }
          .product-heading, .product-description { min-height: 0; }
        }

        @media (max-width: 420px) {
          .catalog-root { padding: 0 20px 48px; }
          .product-copy { padding: 15px !important; }
        }
      `}</style>

      <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: siteTheme.textMuted, marginBottom: 13, lineHeight: 1.6 }}>
        БГ-продукты
      </div>
      <h2 style={{ fontSize: 36, fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em", color: siteTheme.textDark, margin: 0, maxWidth: 650 }}>
        Безглютеновые продукты
      </h2>
      <p style={{ fontSize: 14, lineHeight: 1.65, color: siteTheme.textMuted, marginTop: 13, maxWidth: 600 }}>
        Мука, хлебцы и паста — знакомьтесь с продуктами и изучайте их состав.
      </p>

      <div className="catalog-inner">
        <div className="catalog-board">
          {CATALOG_PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} tone={CATALOG_CARD_TONES[index]} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  tone,
}: {
  product: CatalogProduct;
  tone: { gradient: string; circle: string };
}) {
  const photoStyle = {
    background: tone.gradient,
    "--og-circle": tone.circle,
  } as React.CSSProperties;

  return (
    <article className="product-card">
      <div className="product-photo" style={photoStyle}>
        <div className="product-photo-top">
          <span className="product-category">{product.category}</span>
          <span className="product-photo-weight">{product.weightG} г</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.photo} alt={product.photoAlt} />
      </div>
      <div className="product-copy">
        <div className="product-brand">{product.brand}</div>
        <h3 className="product-heading">{product.shortName}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-spacer" />
        <details className="product-details">
          <summary className="product-summary">
            Состав и сведения
            <span className="product-plus" aria-hidden="true">+</span>
          </summary>

          <section className="product-fact" aria-label="Состав продукта">
            <div className="product-fact-heading">
              <ListIcon />
              <span>Состав</span>
            </div>
            <p>{product.ingredients}</p>
          </section>

          <section className="product-fact" aria-label="Безглютеновая маркировка">
            <div className="product-fact-heading">
              <img className="product-wheat-mark" src="/brand/marks/wheat-off-mark.png" alt="" width={22} height={22} />
              <span>«Перечёркнутый колос»</span>
            </div>
            {product.marking.verified ? (
              <>
                <span className="product-license-status product-license-status--confirmed">Маркировка подтверждена</span>
                <p>Знак указан на упаковке; производитель представлен в каталоге лицензирования.</p>
                <a href={product.marking.directoryUrl} target="_blank" rel="noopener noreferrer">
                  {product.marking.directoryLabel}
                </a>
              </>
            ) : (
              <>
                <span className="product-license-status">Лицензия не проверена</span>
                <p>{product.marking.reason}</p>
              </>
            )}
          </section>

          <section className="product-fact" aria-label="Дополнительные ограничения">
            <div className="product-fact-heading">
              <InfoIcon />
              <span>Другие аллергены и следы</span>
            </div>
            <p>В собранных данных не указаны. Отсутствие сведений не означает отсутствие аллергенов в продукте.</p>
          </section>

          <section className="product-fact" aria-label="Происхождение сведений">
            <div className="product-fact-heading">
              <FileTextIcon />
              <span>Источник данных</span>
            </div>
            <a href={product.sourceUrl} target="_blank" rel="noopener noreferrer">
              Сайт производителя
            </a>
            <p className="product-check-date">Состав сверён {CATALOG_CHECK_DATE}</p>
          </section>
        </details>
        <button className="product-buy" type="button" disabled>
          Где купить
        </button>
      </div>
    </article>
  );
}

function ListIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="16" x2="12" y2="11" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

function FileTextIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 3h6l4 4v14a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v4h4" />
      <line x1="9" y1="13" x2="15" y2="13" />
      <line x1="9" y1="17" x2="15" y2="17" />
    </svg>
  );
}
