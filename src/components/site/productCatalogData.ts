// Shortlist data for the sixth hero C screen ("Безглютеновые продукты").
// Sourced from docs/research/product-shortlist-2026-12-08.json (separate
// research checkout) — these are eight researched candidates for a prototype
// catalog, not a published certification register. Ingredients, weights,
// sources and the per-brand historical AOECS license evidence below are
// copied verbatim per product; none are invented or reused across products.
//
// Crossed-wheat mark ("Перечёркнутый колос") verification, 2026-12-10:
// two independent checks per product, both required for `marking.verified`:
//   1. The mark is visually present on that product's own package photo
//      (public/brand/products/*.jpg) — confirmed for all eight in an earlier
//      session.
//   2. The brand is listed in the current official licensing directory at
//      перечеркнутыйколос.рф (fetched 2026-12-10; each brand's page shows
//      the brand name under "Российские производители безглютеновых
//      продуктов" with a brand-level code — RU-001-000 / RU-003-000 /
//      RU-008-000 — not a per-SKU code).
// `marking.verified` therefore means "mark on package + producer listed in
// the licensing directory", NOT "this exact SKU currently holds a valid
// license". No per-SKU validity document or date was found anywhere (the
// directory pages only expose a brand-level stub; the deeper product
// catalog loads dynamically and wasn't reachable by static fetch). The
// historical AOECS register (dated January 2021) is evidence of a past
// license, not a current one, and is never used to back-fill a validity
// date here. Every product in this shortlist resolved to `verified: true`
// on both checks; the `verified: false` shape below exists so a future
// product that fails either check degrades to a neutral status instead of
// silently inheriting "confirmed" copy.

export type ProductCategory = "Мука" | "Хлебцы" | "Паста";

export type ProductMarking =
  | {
      verified: true;
      directoryUrl: string;
      directoryLabel: string;
    }
  | {
      verified: false;
      reason: string;
    };

export type CatalogProduct = {
  id: string;
  brand: string;
  category: ProductCategory;
  shortName: string;
  weightG: number;
  description: string;
  ingredients: string;
  sourceUrl: string;
  photo: string;
  photoAlt: string;
  marking: ProductMarking;
};

export const CATALOG_CHECK_DATE = "08.12.2026";

// Official licensing directory for the crossed-wheat mark in Russia.
// Checked 2026-12-10; ASCII (punycode) form used for the href, matching the
// display domain перечеркнутыйколос.рф.
const GARNEC_MARKING: ProductMarking = {
  verified: true,
  directoryUrl: "https://xn--e1aaaqebhnlbbncvjp7d4d.xn--p1ai/garnec",
  directoryLabel: "Гарнец — каталог лицензирования",
};
const DRKORNER_MARKING: ProductMarking = {
  verified: true,
  directoryUrl: "https://xn--e1aaaqebhnlbbncvjp7d4d.xn--p1ai/dr-korner",
  directoryLabel: "Dr.Körner — каталог лицензирования",
};
const FEDERICI_MARKING: ProductMarking = {
  verified: true,
  directoryUrl: "https://xn--e1aaaqebhnlbbncvjp7d4d.xn--p1ai/ameria",
  directoryLabel: "Federici — каталог лицензирования",
};

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "garnec-corn-flour-500",
    brand: "Garnec",
    category: "Мука",
    shortName: "Мука кукурузная",
    weightG: 500,
    description: "Кукурузная мука для лепёшек, поленты и домашней выпечки.",
    ingredients: "Мука кукурузная.",
    sourceUrl:
      "https://www.garnec.com/catalog/muka_kukuruznaya/muka_kukuruznaya_garnec_bez_glyutena_500_g/",
    photo: "/brand/products/garnec-corn-flour-500.jpg",
    photoAlt: "Упаковка кукурузной муки без глютена Garnec, 500 г",
    marking: GARNEC_MARKING,
  },
  {
    id: "garnec-green-buckwheat-flour-500",
    brand: "Garnec",
    category: "Мука",
    shortName: "Мука из зелёной гречки",
    weightG: 500,
    description: "Мука из зелёной гречки для хлеба, блинов и оладий.",
    ingredients: "Мука из непропаренной гречневой крупы.",
    sourceUrl:
      "https://garnec.com/catalog/muka_grechnevaya/muka_grechnevaya_iz_neproparennoy_krupy_garnec_bez_glyutena_500_g/",
    photo: "/brand/products/garnec-green-buckwheat-flour-500.jpg",
    photoAlt: "Упаковка муки из зелёной гречки без глютена Garnec, 500 г",
    marking: GARNEC_MARKING,
  },
  {
    id: "garnec-universal-flour-600",
    brand: "Garnec",
    category: "Мука",
    shortName: "Мука универсальная",
    weightG: 600,
    description: "Мучная смесь для хлеба, пирогов, блинов и других домашних блюд.",
    ingredients:
      "Мука рисовая, мука льняная, крахмал кукурузный, мука амарантовая, крахмал картофельный, крахмал тапиоковый, загуститель — ксантановая камедь.",
    sourceUrl:
      "https://www.garnec.com/catalog/universalnaya_muka/muka_universalnaya_bez_glyutena_garnec_600_g/",
    photo: "/brand/products/garnec-universal-flour-600.jpg",
    photoAlt: "Упаковка универсальной муки без глютена Garnec, 600 г",
    marking: GARNEC_MARKING,
  },
  {
    id: "drkorner-buckwheat-vitamins-100",
    brand: "Dr.Körner",
    category: "Хлебцы",
    shortName: "Хлебцы гречневые с витаминами",
    weightG: 100,
    description: "Гречневые хлебцы для перекуса и бутербродов.",
    ingredients:
      "Крупа гречневая ядрица, смесь витаминно-минеральная (В1, В2, В6, РР, фолиевая кислота, железо, антиокислитель: аскорбиновая кислота, мальтодекстрин).",
    sourceUrl: "https://drkorner.ru/",
    photo: "/brand/products/drkorner-buckwheat-vitamins-100.jpg",
    photoAlt: "Упаковка гречневых хлебцев с витаминами Dr.Körner, 100 г",
    marking: DRKORNER_MARKING,
  },
  {
    id: "drkorner-brown-rice-seasalt-100",
    brand: "Dr.Körner",
    category: "Хлебцы",
    shortName: "Хлебцы рисовые с морской солью",
    weightG: 100,
    description: "Хрустящие хлебцы из бурого риса с морской солью.",
    ingredients: "Крупа рисовая нешлифованная: рис бурый, соль морская.",
    sourceUrl: "https://drkorner.ru/",
    photo: "/brand/products/drkorner-brown-rice-seasalt-100.jpg",
    photoAlt: "Упаковка рисовых хлебцев с морской солью Dr.Körner, 100 г",
    marking: DRKORNER_MARKING,
  },
  {
    id: "federici-spaghetti-corn-rice-400",
    brand: "Federici",
    category: "Паста",
    shortName: "Спагетти из кукурузы и риса",
    weightG: 400,
    description: "Кукурузно-рисовая паста для блюд с овощами и соусами.",
    ingredients:
      "Мука кукурузная, мука рисовая, эмульгатор: моно- и диглицериды жирных кислот, вода.",
    sourceUrl:
      "https://myfederici.ru/en/prod/federici-3-spaghetti-bez-gljutena-iz-kukuruzy-i-risa-400-g/",
    photo: "/brand/products/federici-spaghetti-corn-rice-400.jpg",
    photoAlt: "Упаковка спагетти без глютена из кукурузы и риса Federici, 400 г",
    marking: FEDERICI_MARKING,
  },
  {
    id: "federici-spaghetti-redlentil-250",
    brand: "Federici",
    category: "Паста",
    shortName: "Спагетти из красной чечевицы",
    weightG: 250,
    description: "Паста из чечевичной муки с характерным вкусом бобовых.",
    ingredients: "Мука из красной чечевицы, вода.",
    sourceUrl:
      "https://myfederici.ru/en/prod/federici-3-spaghetti-bez-gljutena-iz-krasnoj-chechevicy-250-g/",
    photo: "/brand/products/federici-spaghetti-redlentil-250.jpg",
    photoAlt: "Упаковка спагетти без глютена из красной чечевицы Federici, 250 г",
    marking: FEDERICI_MARKING,
  },
  {
    id: "federici-spaghetti-brownrice-amaranth-quinoa-250",
    brand: "Federici",
    category: "Паста",
    shortName: "Спагетти из бурого риса с амарантом и киноа",
    weightG: 250,
    description: "Паста из трёх видов муки для гарниров и основных блюд.",
    ingredients:
      "Мука из бурого риса, мука амарантовая, мука киноа, эмульгатор: моно- и диглицериды жирных кислот, вода.",
    sourceUrl:
      "https://myfederici.ru/en/prod/federici-3-spaghetti-bez-gljutena-iz-burogo-risa-s-amarantom-i-kinoa-250-g/",
    photo:
      "/brand/products/federici-spaghetti-brownrice-amaranth-quinoa-250.jpg",
    photoAlt:
      "Упаковка спагетти без глютена из бурого риса с амарантом и киноа Federici, 250 г",
    marking: FEDERICI_MARKING,
  },
];

// Manual background assignment per card position, matching the approved
// reference exactly (cream / mint / lavender / blue / mint / blue / peach /
// lavender) — not derived automatically from category or brand.
export const CATALOG_CARD_TONES: { gradient: string; circle: string }[] = [
  { gradient: "linear-gradient(145deg,#faf3e5,#f3e6c9)", circle: "#fff9ee" }, // 0 cream
  { gradient: "linear-gradient(145deg,#edf4e9,#deeeea)", circle: "#f6f8ed" }, // 1 mint
  { gradient: "linear-gradient(145deg,#f4f0f9,#e8e1f0)", circle: "#faf7fc" }, // 2 lavender
  { gradient: "linear-gradient(145deg,#edf5f8,#dceaf0)", circle: "#f5fafb" }, // 3 blue
  { gradient: "linear-gradient(145deg,#edf4e9,#deeeea)", circle: "#f6f8ed" }, // 4 mint
  { gradient: "linear-gradient(145deg,#edf5f8,#dceaf0)", circle: "#f5fafb" }, // 5 blue
  { gradient: "linear-gradient(145deg,#fbf0e9,#f2dfd0)", circle: "#fff8f1" }, // 6 peach
  { gradient: "linear-gradient(145deg,#f4f0f9,#e8e1f0)", circle: "#faf7fc" }, // 7 lavender
];
