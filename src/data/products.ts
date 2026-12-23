export type Spec = readonly [string, string];
export interface Product {
  id: string;
  name: string;
  finish: string;
  use: string;
  output: number;
  price: number | null;
  image?: string;
  description: string;
  specs: Spec[];
}
export const products: Product[] = [
  { id: 'aq-20x', name: 'AQ-20X', finish: 'Luxury Brushed Bronze / Matte Black', use: 'THE PRIVATE RESIDENCE', output: 20, price: 28900, image: './images/aq-20x.png', description: 'An architectural object with an extraordinary purpose. Brushed bronze, an obsidian crown and a sculptural gooseneck tap bring atmospheric water into your everyday ritual.', specs: [['Daily production¹', 'Up to 20 L'], ['Chilled tank', '9 L / stainless steel'], ['Water temperature', '4–10°C'], ['Finish', 'Brushed bronze / matte black'], ['Filtration', '3-stage + natural-stone mineral'], ['Sterilization', 'Patented UV circulation'], ['Connection', 'Electrical power / no plumbing']] },
  { id: 'aq-20xr', name: 'AQ-20XR', finish: 'Architectural White', use: 'THE QUIET ESSENTIAL', output: 20, price: 21900, image: './images/aq-20xr-clean.png', description: 'The essentials of atmospheric water, expressed in architectural white. A quiet presence for considered homes and intimate working spaces.', specs: [['Daily production¹', 'Up to 20 L'], ['Finish', 'Architectural white'], ['Application', 'Residential / private office'], ['Water source', 'Atmospheric humidity'], ['Installation', 'No plumbing required']] },
  { id: 'aq-80', name: 'AQ-80', finish: 'Villa & Boutique Hospitality', use: 'THE GENEROUS HOST', output: 80, price: 89000, description: 'A generous daily supply for villas and boutique hospitality. Scaled to the rhythm of guests, gatherings and shared spaces.', specs: [['Daily production¹', 'Up to 80 L'], ['Application', 'Villa / boutique hospitality'], ['Water source', 'Atmospheric humidity'], ['Installation', 'Site assessment required'], ['Finish & dimensions', 'Confirmed at specification']] },
  { id: 'aq-60v', name: 'AQ-60V', finish: 'Commercial Signage Edition', use: 'THE PUBLIC EXPRESSION', output: 60, price: 135000, image: './images/aq-60v.png', description: 'Water with a public presence. An integrated 27-inch display introduces a new hospitality touchpoint, demonstrated by 12 units at Tokyo 2025 World Athletics.', specs: [['Daily production¹', 'Up to 60 L'], ['Digital display', '27 inches'], ['Application', 'Commercial / public spaces'], ['Deployment', 'Tokyo 2025 World Athletics'], ['Installation', 'Site assessment required']] },
  { id: 'aq-200', name: 'AQ-200', finish: 'Resort & Estate Scale', use: 'THE ESTATE STANDARD', output: 200, price: 229000, image: './images/aq-200.png', description: 'A considered water source at estate scale. Designed for resorts, larger properties and spaces where thoughtful hospitality happens every day.', specs: [['Daily production¹', 'Up to 200 L'], ['Power supply', '200 V / 3-phase'], ['Application', 'Resort / estate'], ['Installation', 'Electrical & site assessment'], ['Water source', 'Atmospheric humidity']] },
  { id: 'aq-1000', name: 'AQ-1000', finish: 'Containerized Infrastructure', use: 'THE WIDER POSSIBILITY', output: 1000, price: null, description: 'Atmospheric water at infrastructure scale. A bespoke containerized system for remote destinations and ambitious developments, specified around your site.', specs: [['Daily production¹', 'Up to 1,000 L'], ['Configuration', 'Containerized infrastructure'], ['Approximate mass', '3.5 tonnes'], ['Installation', 'Bespoke engineering / site survey'], ['Pricing', 'Custom proposal']] },
];
export const addons = [
  { id: 'filters', name: 'Annual Filter Kit', price: 850, detail: 'One annual replacement kit' },
  { id: 'warranty', name: '5-Year UAE Extended Warranty', price: 2400, detail: 'Extended cover for your unit' },
] as const;
export type AddonId = typeof addons[number]['id'];
export const emirates = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ras Al Khaimah', 'Ajman', 'Fujairah', 'Umm Al Quwain'];
export const formatAED = (amount: number) => `AED ${new Intl.NumberFormat('en-AE', { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2 }).format(amount)}`;
export const productById = (id: string) => products.find(product => product.id === id);
export interface BagItem { key: string; productId: string; addons: AddonId[]; quantity: number }
export const unitTotal = (item: BagItem) => (productById(item.productId)?.price ?? 0) + addons.reduce((sum, addon) => sum + (item.addons.includes(addon.id) ? addon.price : 0), 0);
export const bagTotal = (items: BagItem[]) => items.reduce((sum, item) => sum + unitTotal(item) * item.quantity, 0);
export const depositFor = (total: number) => Math.round(total * 25) / 100;
