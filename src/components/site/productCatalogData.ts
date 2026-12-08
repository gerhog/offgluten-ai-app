// Shortlist data for the sixth hero C screen ("Безглютеновые продукты").
// Sourced from docs/research/product-shortlist-2026-12-08.json (separate
// research checkout) — these are eight researched candidates for a prototype
// catalog, not a published certification register. Ingredients, weights,
// sources and the per-brand historical AOECS license evidence below are
// copied verbatim per product; none are invented or reused across products.
//
// The crossed-wheat mark ("Перечёркнутый колос") was independently confirmed
// present on all eight package photos before writing the copy below — see
// public/brand/products/*.jpg. Its presence on packaging is not the same as
// a verified current license: the shortlist's own certification_review notes
// that the historical AOECS register (dated January 2021) does not establish
// a valid-until date for any present-day package or recipe, so every card
// states the same neutral "Лицензия не проверена" status rather than
// asserting current validity.

export type ProductCategory = "Мука" | "Хлебцы" | "Паста";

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
};

export const CATALOG_CHECK_DATE = "08.12.2026";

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
