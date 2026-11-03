// Real product-package illustration (fictional brand "Здоровое утро",
// generated asset, transparent background). Square source (1254x1254) with
// transparent margins around the pouch. Fills its parent box — the parent
// controls the displayed aspect ratio via width/height, and `fit` decides
// whether the square source is letterboxed ("contain") or cropped to match
// ("cover"). Brand/product name and descriptor live inside the top ~55% of
// the image, so avoid tight vertical crops that could cut into that band.
type Props = {
  fit?: "contain" | "cover";
};

export function ProductPackage({ fit = "contain" }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/hero-products/zdorovoe-utro-rice-cakes-v1.png"
      alt="Здоровое утро — рисовые хлебцы (демонстрационная упаковка)"
      width={1254}
      height={1254}
      style={{
        width: "100%",
        height: "100%",
        objectFit: fit,
        filter: "drop-shadow(0 26px 34px rgba(60, 45, 20, 0.22))",
        display: "block",
      }}
    />
  );
}
