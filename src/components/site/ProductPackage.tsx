// Real product-package illustration (fictional brand "Здоровое утро",
// generated asset, transparent background). Square source (1254x1254) with
// transparent margins around the pouch — rendered at its native aspect
// ratio so nothing is stretched or cropped. Brand/product name and
// descriptor live inside the top ~55% of the image; keep overlay UI below
// that band so the name is never covered.
export function ProductPackage() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/hero-products/zdorovoe-utro-rice-cakes-v1.png"
      alt="Здоровое утро — рисовые хлебцы (демонстрационная упаковка)"
      width={1254}
      height={1254}
      style={{
        width: 320,
        height: 320,
        objectFit: "contain",
        filter: "drop-shadow(0 26px 34px rgba(60, 45, 20, 0.22))",
        display: "block",
      }}
    />
  );
}
