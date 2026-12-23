import { useEffect, useState } from 'react';
import { addons, products, bagTotal, depositFor, type AddonId, type BagItem, type Product } from './data/products';
import { media } from './lib/media';
import { Header } from './components/Header';
import { ScrollShowcase } from './components/ScrollShowcase';
import { Collection } from './components/Collection';
import { Impact } from './components/Impact';
import { SpecificationModal } from './components/SpecificationModal';
import { ReservationBag, type Reservation } from './components/ReservationBag';
import { QuoteRequest } from './components/QuoteRequest';
import { Arrow } from './components/Icons';

const STORAGE_KEY = 'aquam-reservation-v2';
function loadBag(): BagItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    const result: BagItem[] = [];
    for (const item of saved.slice(0, 5)) {
      if (!item || typeof item !== 'object' || !products.some(product => product.id === item.productId && product.price !== null)) continue;
      if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99 || !Array.isArray(item.addons)) continue;
      if (result.some(row => row.productId === item.productId)) continue;
      const selected = [...new Set<AddonId>(item.addons.filter((id: unknown): id is AddonId => addons.some(addon => addon.id === id)))];
      result.push({ key: item.productId, productId: item.productId, addons: selected, quantity: item.quantity });
    }
    return result;
  } catch { return []; }
}
export default function App() {
  const [items, setItems] = useState<BagItem[]>(loadBag);
  const [product, setProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [confirmation, setConfirmation] = useState<Reservation | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch { /* The reservation remains usable with storage disabled. */ } }, [items]);
  const add = (selected: Product) => {
    if (selected.price === null) { setQuoteOpen(true); return; }
    setItems(previous => previous.some(item => item.productId === selected.id) ? previous.map(item => item.productId === selected.id ? { ...item, quantity: Math.min(99, item.quantity + 1) } : item) : [...previous, { key: selected.id, productId: selected.id, addons: [], quantity: 1 }]);
    setConfirmation(null); setProduct(null); setBagOpen(true); setAnnouncement(`${selected.name} added to your reservation.`);
  };
  const toggleAddon = (key: string, addon: AddonId) => setItems(previous => previous.map(item => item.key === key ? { ...item, addons: item.addons.includes(addon) ? item.addons.filter(id => id !== addon) : [...item.addons, addon] } : item));
  return <>
    <a className="skip-link" href="#collection">Skip to collection</a>
    <Header count={items.reduce((sum, item) => sum + item.quantity, 0)} deposit={depositFor(bagTotal(items))} onBag={() => setBagOpen(true)} />
    <main><ScrollShowcase />
      <section className="editorial section-shell" id="ritual"><div className="editorial-topline technical"><span>01 / THE EVERYDAY, RECONSIDERED</span><span>TOKYO → THE EMIRATES</span></div><div className="editorial-spread"><figure className="pour-image"><img src={media('editorial/pour-closeup-aq20x.webp')} alt="Chilled water flowing from the AQ-20X gooseneck into a glass, with bronze and warm desert light" loading="lazy" decoding="async" width={1280} height={720} /><figcaption className="technical"><span>THE SIMPLE PLEASURE OF PURE.</span><span>4–10°C ↗</span></figcaption></figure><div className="editorial-copy"><p className="eyebrow">PRECISION YOU CAN FEEL.</p><h2>Just air.<br />Just water.<br /><span className="muted">Quite extraordinary.</span></h2><p className="editorial-intro">The first cool sip. The quiet of the room. A daily ritual, elevated by everything you don’t see.</p><p>Drawn from the air, carefully filtered and infused with Japanese natural-stone minerals. Poured perfectly chilled from a sculptural gooseneck.</p><div className="sensory-specs"><div><strong className="technical">4–10°C</strong><span>Chilled dispense</span></div><div><strong className="technical">&lt;50 dB</strong><span>Quiet operation</span></div><div><strong className="technical">9 L</strong><span>Internal UV-C tank</span></div><div><strong className="technical">70 kg</strong><span>Solid Tokyo build</span></div></div><p className="quality-note technical">51 JAPANESE TAP-WATER STANDARDS VERIFIED</p><button className="text-link" onClick={() => setProduct(products[0])}>Discover the AQ-20X <Arrow diagonal /></button></div></div></section>
      <section className="desert-editorial" aria-label="AQUAM in the Arabian landscape"><img src={media('editorial/desert-hero-aq20x.webp')} alt="The bronze AQUAM monolith among golden Arabian dunes" width={1280} height={720} loading="lazy" decoding="async" /><div className="desert-editorial-caption"><p className="eyebrow">A NEW RELATIONSHIP WITH WATER.</p><h2>Essential by nature.</h2><span className="technical">JAPANESE PRECISION. ARABIAN POSSIBILITY.</span></div></section>
      <Collection onSelect={setProduct} onReserve={add} onQuote={() => setQuoteOpen(true)} /><Impact />
      <section className="closing section-shell"><p className="eyebrow">YOUR NEXT CHAPTER.</p><h2>A little closer<br />to the source.</h2><a className="button button-dark" href="#collection">Explore Collection <Arrow diagonal /></a><span className="closing-coordinate technical">35.6762° N / 139.6503° E<br />TOKYO, JAPAN</span></section>
    </main>
    <footer className="site-footer section-shell"><div className="footer-top"><a className="wordmark" href="#arrival">AQUAM<span className="country-tag technical">UAE</span></a><p>Tokyo Engineered Atmospheric Water</p><span>Dubai & Abu Dhabi Concierge</span></div><div className="footer-bottom technical"><span>© {new Date().getFullYear()} AQUAM UAE</span><span>UNITED ARAB EMIRATES / AED</span><a href="#arrival">BACK TO THE BEGINNING ↑</a></div></footer>
    <span className="sr-only" role="status">{announcement}</span>
    {product && <SpecificationModal key={product.id} product={product} onClose={() => setProduct(null)} onAdd={add} onQuote={() => { setProduct(null); setQuoteOpen(true); }} />}
    {bagOpen && <ReservationBag items={items} confirmation={confirmation} onClose={() => setBagOpen(false)} onQuantity={(key, quantity) => setItems(previous => previous.map(item => item.key === key ? { ...item, quantity: Math.max(1, Math.min(99, quantity)) } : item))} onRemove={key => setItems(previous => previous.filter(item => item.key !== key))} onAddon={toggleAddon} onConfirm={setConfirmation} onEdit={() => setConfirmation(null)} />}
    {quoteOpen && <QuoteRequest onClose={() => setQuoteOpen(false)} />}
  </>;
}
