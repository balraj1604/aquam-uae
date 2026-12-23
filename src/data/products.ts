import { media } from "../lib/media";

// UAE brief, 23 Dec 2026, reconciled with the supplied aquam.jp audit.
export const waterQuality =
  "Verified against Japan’s 51 Water Supply Act criteria (MHLW)";
export const patent = "Japan Patent No. 7525218";
export const climateLimit = "Generation may pause at ≤15°C or ≤40% RH";
export const filtrationStages = [
  {
    title: "HEPA + Carbon intake",
    detail: "Captures airborne particles and odours.",
  },
  {
    title: "Evaporator / Condenser",
    detail: "Cools air to collect water vapour.",
  },
  {
    title: "AF-1 / AF-2 / AF-3",
    detail:
      "Sediment carbon, UF hollow-fiber membrane and post-carbon filtration.",
  },
  {
    title: "Japanese natural mineral-stone filter",
    detail: "Adds minerals for a mellow taste.",
  },
  {
    title: "UV-C circulation sterilization",
    detail:
      "Circulates and treats stored water. AQ-80V cycles every two hours.",
  },
] as const;
export type Spec = readonly [string, string];
export interface Product {
  id: string;
  name: string;
  finish: string;
  cardDetail: string;
  use: string;
  output: number;
  typicalOutput: number | null;
  price: number | null;
  image?: string;
  elevation?: "aq-80v" | "aq-200" | "aq-1000";
  datasheet: string;
  dailyYield: string;
  chilled: string;
  dimensions: string;
  weight: string;
  tank: string;
  supply: string;
  power: string;
  autoPause: string;
  description: string;
  filterMonths: number | null;
  filtration: string;
  concept?: string;
  specs: Spec[];
  // Only published active input is used for cost calculations; no kW inference from amperage.
  activeKw: number | null;
}
const annualFilters = "Annual AF-1 / AF-2 / AF-3 replacement";
export const filterInterval = (p: Product) =>
  p.filterMonths === null
    ? "Site-specific service schedule"
    : p.filterMonths === 12
      ? annualFilters
      : "AF-1 / AF-2 / AF-3 every 6 months";
export const typicalYield = (p: Product) =>
  p.typicalOutput === null
    ? "Indoor yield requires site measurement"
    : `~${p.typicalOutput} L/day typical indoor AC (25°C / 50% RH)`;
function defineProduct(
  p: Omit<Product, "specs" | "autoPause">,
  extras: Spec[] = [],
): Product {
  return {
    ...p,
    autoPause: climateLimit,
    specs: [
      ["Maximum yield", p.dailyYield],
      ["Typical indoor yield", typicalYield(p as Product)],
      ["Dispense", p.chilled],
      ["Dimensions (W × D × H)", p.dimensions],
      ["Weight", p.weight],
      ["Tank", p.tank],
      ["Electrical supply", p.supply],
      ["Input power", p.power],
      ["Finish / configuration", p.finish],
      ["Filters", filterInterval(p as Product)],
      ["Climate", climateLimit],
      ...extras,
    ],
  };
}
const residentialSupply =
  "UAE 230V/50Hz Type G export build, confirmed per order with AQUAM Tokyo; JP domestic 100V";
export const products: Product[] = [
  defineProduct({
    id: "aq-20x",
    name: "AQ-20X",
    output: 22,
    typicalOutput: 12,
    price: 28900,
    image: media("products/aq20x.webp"),
    datasheet: "datasheets/AQUAM-AQ-20X-UAE.pdf",
    cardDetail: "Architectural residential system",
    finish:
      "UAE Brushed-Bronze Concept Finish · Official Japan edition features wood-panel finishing",
    concept:
      "UAE Brushed-Bronze Concept Finish · Official Japan edition features wood-panel finishing",
    use: "Villas, studios & executive suites",
    description:
      "Residential chilled water with no plumbing or bottle exchange. Allow for indoor humidity when sizing.",
    dailyYield: "Up to 22 L/day (27°C / 60% RH)",
    chilled: "4–10°C chilled",
    dimensions: "W480 × D390 × H1,035 mm (H1,335 mm incl. faucet)",
    weight: "70 kg",
    tank: "9 L",
    supply: residentialSupply,
    power: "35 W eco / 520 W (50Hz) · 640 W (60Hz)",
    activeKw: 0.52,
    filterMonths: 12,
    filtration: "HEPA + carbon · AF-1/2/3 · mineral stone · UV-C",
  }),
  defineProduct({
    id: "aq-20xr",
    name: "AQ-20XR",
    output: 22,
    typicalOutput: 12,
    price: 21900,
    image: media("products/aq20xr.webp"),
    datasheet: "datasheets/AQUAM-AQ-20XR-UAE.pdf",
    cardDetail: "Compact footprint · Made in Japan",
    finish: "White enclosure · Made in Japan",
    use: "Apartments, offices & clinics",
    description:
      "Made in Japan. A compact system delivering the same documented residential output as AQ-20X.",
    dailyYield: "Up to 22 L/day (27°C / 60% RH)",
    chilled: "4–10°C chilled",
    dimensions: "W455 × D333 × H923 mm",
    weight: "45 kg",
    tank: "9 L",
    supply: residentialSupply,
    power: "35 W eco / 520 W (50Hz)",
    activeKw: 0.52,
    filterMonths: 12,
    filtration: "HEPA + carbon · AF-1/2/3 · mineral stone · UV-C",
  }),
  defineProduct(
    {
      id: "aq-80v",
      name: "AQ-80V",
      output: 80,
      typicalOutput: null,
      price: 89000,
      elevation: "aq-80v",
      datasheet: "datasheets/AQUAM-AQ-80V-UAE.pdf",
      cardDetail: "Indoor & outdoor stand model",
      finish: "Stand unit with recessed dispense",
      use: "Estates, sheltered outdoor areas & workplaces",
      description:
        "Room-temperature water for indoor and outdoor installations, with a 40-litre tank.",
      dailyYield: "Up to 80 L/day (30°C / 80% RH)",
      chilled: "Room-temperature dispense",
      dimensions: "W531 × D587 × H1,160 mm",
      weight: "102 kg",
      tank: "40 L",
      supply:
        "AC 100V/220V single-phase 50/60Hz; UAE 230V/50Hz export confirmed per order",
      power: "1,250 W",
      activeKw: 1.25,
      filterMonths: 6,
      filtration: "3-stage water + ceramic filter · UV every 2 hours",
    },
    [["UV lamp circulation", "Automatic circulation every 2 hours"]],
  ),
  defineProduct(
    {
      id: "aq-60v",
      name: "AQ-60V",
      output: 60,
      typicalOutput: 24,
      price: 135000,
      image: media("products/aq60v.webp"),
      datasheet: "datasheets/AQUAM-AQ-60V-UAE.pdf",
      cardDetail: "Chilled water + 27-inch digital signage",
      finish: "Vertical LCD signage stand",
      use: "Hotel lobbies, venues & campuses",
      description:
        "A chilled-water station with a 27-inch vertical LCD. Size installations around its 24 L/day typical indoor yield.",
      dailyYield: "Up to 60 L/day (30°C / 80% RH)",
      chilled: "4–10°C chilled",
      dimensions: "W740 × D660 × H1,798 mm",
      weight: "165 kg dry / ~200 kg full",
      tank: "35 L",
      supply: "AC 100V/200–230V single-phase",
      power: "70–150 W eco / 870 W active",
      activeKw: 0.87,
      filterMonths: 6,
      filtration: "AF-1/2/3 replacement · UV circulation",
    },
    [["Digital signage", "27-inch vertical LCD · W336 × H597 mm"]],
  ),
  defineProduct({
    id: "aq-200",
    name: "AQ-200",
    output: 200,
    typicalOutput: null,
    price: 229000,
    elevation: "aq-200",
    datasheet: "datasheets/AQUAM-AQ-200-UAE.pdf",
    cardDetail: "Commercial dispense · Three-phase",
    finish: "Commercial cabinet",
    use: "Resorts, facilities & resilience hubs",
    description:
      "Commercial production with separate chilled and storage tanks. Export electrical design requires factory confirmation.",
    dailyYield: "Up to 200 L/day (8 L/hr at 27°C / 60% RH)",
    chilled: "4–10°C chilled & commercial dispense",
    dimensions: "W1,250 × D900 × H1,600 mm",
    weight: "380 kg",
    tank: "46 L (16 L chilled + 30 L storage)",
    supply:
      "Japan 200V 3-phase (18.5 A) · UAE 400V 3-phase export build subject to factory confirmation",
    power: "18.5 A rated input at Japan 200V 3-phase; kW requires factory data",
    activeKw: null,
    filterMonths: null,
    filtration: "Commercial treatment and service specified per project",
  }),
  defineProduct({
    id: "aq-1000",
    name: "AQ-1000",
    output: 1000,
    typicalOutput: null,
    price: null,
    elevation: "aq-1000",
    datasheet: "datasheets/AQUAM-AQ-1000-UAE.pdf",
    cardDetail: "10–20 ft containerized architecture",
    finish: "Container module with external potable storage",
    use: "Resorts, communities & off-grid projects",
    description:
      "A site-engineered container system. External potable storage and a designed electrical supply are required.",
    dailyYield: "Up to 1,000 L/day (40 L/hr at 27°C / 60% RH)",
    chilled: "Dispense specified with external potable storage",
    dimensions: "10–20 ft containerized architecture",
    weight: "~3.5 t provisional",
    tank: "External potable storage tank required",
    supply:
      "Japan 200V 3-phase · custom UAE 400V 3-phase / solar-renewable off-grid integration",
    power: "~24 kW provisional",
    activeKw: 24,
    filterMonths: null,
    filtration: "Industrial treatment and service specified per project",
  }),
];
export const addons = [
  {
    id: "filters",
    name: "Annual Filter Kit",
    price: 850,
    detail:
      "AED 850/yr · Complimentary 1st-year Dubai filter pack included at launch; paid kit for subsequent service.",
  },
  {
    id: "warranty",
    name: "5-Year Extended UAE Warranty",
    price: 2400,
    detail: "Extend the 1-year standard warranty to 5 years total.",
  },
] as const;
export type AddonId = (typeof addons)[number]["id"];
export const emirates = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ras Al Khaimah",
  "Ajman",
  "Fujairah",
  "Umm Al Quwain",
];
const numberFormat = new Intl.NumberFormat("en-AE", {
  maximumFractionDigits: 2,
});
export const formatAED = (amount: number) =>
  `AED ${numberFormat.format(amount)}`;
export const productById = (id: string) =>
  products.find((product) => product.id === id);
export interface BagItem {
  key: string;
  productId: string;
  addons: AddonId[];
  quantity: number;
}
export const unitTotal = (item: BagItem) =>
  (productById(item.productId)?.price ?? 0) +
  addons.reduce(
    (sum, addon) => sum + (item.addons.includes(addon.id) ? addon.price : 0),
    0,
  );
export const bagTotal = (items: BagItem[]) =>
  items.reduce((sum, item) => sum + unitTotal(item) * item.quantity, 0);
export const depositFor = (total: number) => Math.round(total * 25) / 100;
