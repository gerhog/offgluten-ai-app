// Real product-package illustration (fictional brand "Здоровое утро",
// generated asset, transparent background). Square source (1254x1254),
// not edited here. Default (`zoom=1`) fills its parent box at the image's
// native framing. Pass `zoom`/`focusX`/`focusY` to pan-and-zoom into a
// specific region — e.g. the product photo band, skipping the small
// "Рис и немного соли" descriptor line, which reads as illegible noise at
// the phone-viewfinder display size rather than making it bigger.
type Props = {
  zoom?: number;
  focusX?: number; // 0-100, % across the source image
  focusY?: number; // 0-100, % down the source image
};

export function ProductPackage({ zoom = 1, focusX = 50, focusY = 50 }: Props) {
  const sizePct = zoom * 100;
  const leftPct = 100 * (0.5 - (focusX / 100) * zoom);
  const topPct = 100 * (0.5 - (focusY / 100) * zoom);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/hero-products/zdorovoe-utro-rice-cakes-v1.png"
        alt="Здоровое утро — рисовые хлебцы (демонстрационная упаковка)"
        width={1254}
        height={1254}
        style={{
          position: "absolute",
          width: `${sizePct}%`,
          height: `${sizePct}%`,
          left: `${leftPct}%`,
          top: `${topPct}%`,
          filter: "drop-shadow(0 20px 26px rgba(60, 45, 20, 0.22))",
          display: "block",
        }}
      />
    </div>
  );
}
