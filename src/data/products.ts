import { media } from '../lib/media';

// Specifications supplied for the AQUAM UAE executive review, 23 December 2026.
// Source: user-approved six-SKU specification list in session
// 01a2a3fb-88b8-7e92-ad9a-c7dd27814497. AQ-200 weight remains provisional.
// Never infer an unstated specification from another SKU.
export const ENGINEERING_CONFIRMATION = 'Confirmed on engineering spec sheet';
export const waterQuality = "Verified against Japan’s 51 tap-water quality criteria";
export const patent = 'Japan Patent No. 7525218';
export const filtrationStages = [
  { title: 'HEPA + Activated Carbon Air Intake', detail: 'Air intake filtration through HEPA and activated carbon.' },
  { title: 'Atmospheric Evaporator/Condenser', detail: 'Atmospheric moisture is condensed into water.' },
  { title: '3-Stage Water Filtration', detail: 'Sediment, UF Hollow-Fiber and Post-Carbon filtration.' },
  { title: 'Japanese Natural-Stone Bio-Mineral Filter', detail: 'Natural-stone bio-mineral filtration.' },
  { title: 'Patented UV-C Continuous Circulation Tank', detail: `Continuous UV-C circulation. ${patent}.` },
] as const;

export type Spec = readonly [string, string];
export interface Product {
  id: string; name: string; finish: string; cardDetail: string; use: string; output: number;
  price: number | null; image: string; dailyYield: string; chilled: string; dimensions: string;
  weight: string; tank: string; supply: string; power: string; sound: string; autoPause: string;
  people: string; description: string; specs: Spec[];
}

function defineProduct(product: Omit<Product, 'specs'>, extraSpecs: Spec[] = []): Product {
  return { ...product, specs: [
    ['Daily yield', product.dailyYield], ['Chilled water', product.chilled],
    ['Dimensions (W × D × H)', product.dimensions], ['Weight', product.weight],
    ['Internal tank', product.tank], ['Power supply', product.supply],
    ['Power consumption', product.power], ['Operating sound', product.sound],
    ['Finish', product.finish], ['Climate auto-pause', product.autoPause],
    ...extraSpecs,
    ['Ideal use', product.use], ['People served', `${product.people} people/day`],
    ['500 ml bottle equivalent', `~${(product.output * 2).toLocaleString('en')} bottles/day`],
    ['Filtration & sterilization', '5-stage air-to-glass system'],
    ['UV-C circulation', patent], ['Water quality', waterQuality],
  ] };
}

const residentialClimate = 'Auto-pause below 10°C / 35% RH';
const residentialPower = '35 W (eco standby) – 360–520 W (generation & cooling)';
const residentialSupply = 'UAE 230V / 50Hz Single Phase export build (Japan domestic 100V)';

export const products: Product[] = [
  defineProduct({
    id: 'aq-20x', name: 'AQ-20X', output: 20, price: 28900, image: media('products/aq20x.webp'),
    cardDetail: 'Brushed bronze · Chrome gooseneck',
    finish: 'Seamless architectural brushed-bronze melamine monolith, matte-black cap, chrome gooseneck',
    use: 'Private villas, luxury residences & executive suites', people: '~10–25',
    description: 'A seamless brushed-bronze melamine monolith with a matte-black cap and chrome gooseneck. Up to 20 liters a day for private residences and executive suites, with a 9-liter tank and continuous UV-C circulation.',
    dailyYield: 'Up to 20 L/day (at 27°C / 70% RH)', chilled: '4–10°C',
    dimensions: 'W485 × D390 × H1035 mm (H1335 mm incl. gooseneck faucet)', weight: '70 kg',
    tank: '9 L (continuous UV-C circulation)', supply: residentialSupply, power: residentialPower,
    sound: '<50 dB (reduced from 65 dB)', autoPause: residentialClimate,
  }),
  defineProduct({
    id: 'aq-20xr', name: 'AQ-20XR', output: 20, price: 21900, image: media('products/aq20xr.webp'),
    cardDetail: 'Compact architectural white', finish: 'Compact matte architectural white enclosure',
    use: 'Apartments, private offices & boutique studios', people: '~10–25',
    description: 'Up to 20 liters a day in a compact matte architectural white enclosure. Chilled water and continuous UV-C circulation for apartments, private offices and boutique studios.',
    dailyYield: 'Up to 20 L/day (at 27°C / 70% RH)', chilled: '4–10°C',
    dimensions: 'W455 × D333 × H923 mm', weight: '50 kg',
    tank: ENGINEERING_CONFIRMATION,
    supply: residentialSupply, power: residentialPower, sound: ENGINEERING_CONFIRMATION, autoPause: residentialClimate,
  }),
  defineProduct({
    id: 'aq-80', name: 'AQ-80', output: 80, price: 89000, image: media('products/aq80.webp'),
    cardDetail: 'Commercial monolith · Recessed dispensing bay',
    finish: 'Commercial architectural monolith with recessed dispensing bay',
    use: 'Corporate offices, large estates & private clinics', people: '~40–80',
    description: 'A commercial architectural monolith with a recessed dispensing bay. Up to 80 liters of water a day for corporate offices, large estates and private clinics.',
    dailyYield: 'Up to 80 L/day', chilled: '4–10°C', dimensions: ENGINEERING_CONFIRMATION,
    weight: ENGINEERING_CONFIRMATION, tank: ENGINEERING_CONFIRMATION,
    supply: 'UAE 230V / 50Hz export build (confirmed at site survey)',
    power: ENGINEERING_CONFIRMATION, sound: ENGINEERING_CONFIRMATION, autoPause: ENGINEERING_CONFIRMATION,
  }),
  defineProduct({
    id: 'aq-60v', name: 'AQ-60V', output: 60, price: 135000, image: media('products/aq60v.webp'),
    cardDetail: '27-inch vertical digital signage', finish: ENGINEERING_CONFIRMATION,
    use: 'Commercial towers, hotel lobbies, venues & campuses', people: '~30–60',
    description: 'Atmospheric drinking water with an integrated 27-inch vertical LCD display. A public touchpoint for towers, hotel lobbies, venues and campuses; 12 units deployed at Tokyo 2025 World Athletics.',
    dailyYield: 'Up to 60 L/day (at 30°C / 80% RH)', chilled: '4–10°C',
    dimensions: 'W740 × D660 × H1790 mm', weight: '165 kg', tank: '35 L',
    supply: '100V–220/230V Single Phase (UAE export ready)',
    power: '70–150 W (eco standby) – 870 W (generation & cooling)',
    sound: ENGINEERING_CONFIRMATION, autoPause: ENGINEERING_CONFIRMATION,
  }, [
    ['Integrated signage', '27-inch vertical LCD display (W336 × H597 mm)'],
    ['Smart telemetry', 'IoT monitoring (2026 release) — live output, storage, usage, CO₂ reduction & remote diagnostics'],
    ['Proven deployment', '12 units deployed at Tokyo 2025 World Athletics'],
  ]),
  defineProduct({
    id: 'aq-200', name: 'AQ-200', output: 200, price: 229000, image: media('products/aq200.webp'),
    cardDetail: 'Bronze & graphite · Commercial steel cabinet',
    finish: 'Heavy-duty commercial bronze-and-graphite steel cabinet',
    use: 'Luxury resorts, hospitals, estates & disaster-resilience hubs', people: '~100–200+',
    description: 'Up to 200 liters a day in a heavy-duty bronze-and-graphite steel cabinet. Designed for luxury resorts, hospitals, estates and disaster-resilience hubs, with 46 liters of total tank capacity.',
    dailyYield: 'Up to 200 L/day (at 27°C / 60% RH)', chilled: '4–10°C',
    dimensions: 'W1450 × D830 × H1945 mm', weight: '600 kg (provisional)',
    tank: '46 L total (16 L chilled tank + 30 L storage tank)',
    supply: 'UAE 400V 3-Phase export build (Japan domestic 200V 3-phase)', power: '5.7 kW rated input',
    sound: ENGINEERING_CONFIRMATION, autoPause: ENGINEERING_CONFIRMATION,
  }),
  defineProduct({
    id: 'aq-1000', name: 'AQ-1000', output: 1000, price: null, image: media('products/aq1000.webp'),
    cardDetail: 'Industrial & resort-scale water plant', finish: 'Industrial / resort-scale atmospheric water plant',
    use: 'Island resorts, off-grid eco-retreats & master communities', people: '~500–1,000+',
    description: 'Atmospheric water at resort and community scale. Up to 1,000 liters a day with custom UAE 400V 3-Phase / solar-renewable off-grid integration, specified by custom quote.',
    dailyYield: 'Up to 1,000 L/day', chilled: ENGINEERING_CONFIRMATION, dimensions: ENGINEERING_CONFIRMATION,
    weight: ENGINEERING_CONFIRMATION, tank: ENGINEERING_CONFIRMATION,
    supply: 'Custom UAE 400V 3-Phase / solar-renewable off-grid integration', power: ENGINEERING_CONFIRMATION,
    sound: ENGINEERING_CONFIRMATION, autoPause: ENGINEERING_CONFIRMATION,
  }),
];

export const addons = [
  { id: 'filters', name: 'Annual Filter Kit', price: 850, detail: 'Annual replacement · AED 850/yr per unit' },
  { id: 'warranty', name: '5-Year UAE Warranty', price: 2400, detail: 'Five-year cover per unit' },
] as const;
export type AddonId = typeof addons[number]['id'];
export const emirates = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ras Al Khaimah', 'Ajman', 'Fujairah', 'Umm Al Quwain'];
const numberFormat = new Intl.NumberFormat('en-AE', { maximumFractionDigits: 2 });
export const formatAED = (amount: number) => `AED ${numberFormat.format(amount)}`;
export const productById = (id: string) => products.find(product => product.id === id);
export interface BagItem { key: string; productId: string; addons: AddonId[]; quantity: number }
export const unitTotal = (item: BagItem) => (productById(item.productId)?.price ?? 0) + addons.reduce((sum, addon) => sum + (item.addons.includes(addon.id) ? addon.price : 0), 0);
export const bagTotal = (items: BagItem[]) => items.reduce((sum, item) => sum + unitTotal(item) * item.quantity, 0);
export const depositFor = (total: number) => Math.round(total * 25) / 100;
