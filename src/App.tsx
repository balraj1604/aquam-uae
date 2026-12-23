import { useEffect, useState } from 'react';
import { addons, products, type AddonId, type BagItem, type Product } from './data/products';
import { Header } from './components/Header';
import { ScrollShowcase } from './components/ScrollShowcase';
import { Collection } from './components/Collection';
import { Impact } from './components/Impact';
import { SpecificationModal } from './components/SpecificationModal';
import { ReservationBag, type Reservation } from './components/ReservationBag';
import { Invoice } from './components/Invoice';
import { QuoteRequest } from './components/QuoteRequest';
import { Arrow } from './components/Icons';

const STORAGE_KEY = 'aquam-reservation-v1';
function loadBag(): BagItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    const result: BagItem[] = [];
    for (const item of saved.slice(0, 100)) {
      if (!item || typeof item !== 'object') continue;
      if (!products.some(product => product.id === item.productId && product.price !== null)) continue;
      if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99 || !Array.isArray(item.addons)) continue;
      const selected = [...new Set<AddonId>(item.addons.filter((id: unknown): id is AddonId => addons.some(addon => addon.id === id)))].sort();
      const key = `${item.productId}:${selected.join(',')}`;
      const existing = result.find(row => row.key === key);
      if (existing) existing.quantity = Math.min(99, existing.quantity + item.quantity);
      else result.push({ key, productId: item.productId, addons: selected, quantity: item.quantity });
    }
    return result;
  } catch { return []; }
}
export default function App() {
  const [items, setItems] = useState<BagItem[]>(loadBag);
  const [product, setProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [invoice, setInvoice] = useState<Reservation | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch { /* Bag remains available in memory when storage is disabled. */ } }, [items]);
  const add = (selected: Product, selectedAddons: AddonId[]) => {
    if (selected.price === null) return;
    const sorted = [...selectedAddons].sort();
    const key = `${selected.id}:${sorted.join(',')}`;
    setItems(previous => previous.some(item => item.key === key) ? previous.map(item => item.key === key ? { ...item, quantity: Math.min(99, item.quantity + 1) } : item) : [...previous, { key, productId: selected.id, addons: sorted, quantity: 1 }]);
    setProduct(null); setBagOpen(true); setAnnouncement(`${selected.name} added to your reservation bag.`);
  };
  return <>
    <a className="skip-link" href="#collection">Skip to collection</a>
    <Header count={items.reduce((sum, item) => sum + item.quantity, 0)} onBag={() => setBagOpen(true)} />
    <main>
      <ScrollShowcase />
      <section className="editorial-hero section-shell" id="desert">
        <div className="editorial-image"><img src="./images/hero-desert-aq20x.jpg" alt="A brushed-bronze AQ-20X on a travertine plinth amid golden desert dunes, with a woman in crimson silk" loading="lazy" /><span className="image-caption technical">THE DESERT MONOLITH / UAE EDITION</span><span className="image-corner" aria-hidden="true">水</span></div>
        <div className="editorial-caption"><div><p className="eyebrow">01 / THE ART OF ATMOSPHERIC WATER</p><h2>Water, drawn<br />from <em>desert air.</em></h2></div><div className="editorial-copy"><span className="red-dash" /><p>Some luxuries are simply essential. A Japanese atmospheric water generator, dressed in brushed bronze. Drawing the humidity of the Gulf into cool, mineral drinking water.</p><p>No pipes. No bottles. Just the air around you.</p><div className="editorial-actions"><button className="text-link" onClick={() => setProduct(products[0])}>DISCOVER AQ-20X <Arrow diagonal /></button><button className="text-link crimson" onClick={() => add(products[0], [])}>RESERVE — 25% DEPOSIT <Arrow /></button></div></div></div>
      </section>
      <section className="engineering section-shell" id="engineering"><div className="engineering-copy"><p className="eyebrow">TOKYO PRECISION. GULF POSSIBILITY.</p><h2>From the air.<br /><em>For the senses.</em></h2><p>There is water in the air we move through. AQUAM gives it a new form: filtered, mineral-enriched and beautifully chilled, poured into the quiet of your day.</p><p>Designed around the humidity of the Gulf coast, with an intelligence that responds to its environment.</p><div className="climate-details"><div><strong>27°C / 60%</strong><span className="technical">OPTIMAL TEMPERATURE / RH</span></div><div><strong>4–10°C</strong><span className="technical">CHILLED TO YOUR RITUAL</span></div></div><p className="climate-note">Production varies with local conditions. The system enters automatic standby below approximately 10–15°C or 35–40% relative humidity. A sheltered, ventilated installation is recommended; the desert setting is an artistic expression.</p><a className="text-link" href="#mechanism">EXPLORE THE ENGINEERING <Arrow diagonal /></a></div><figure className="pour-image"><img src="./images/pour-closeup-aq20x.jpg" alt="Cool water pouring from the AQ-20X chrome gooseneck faucet into a glass, framed by a crimson silk sleeve and desert landscape" loading="lazy" /><figcaption className="technical">A QUIETER KIND OF ABUNDANCE.</figcaption></figure></section>
      <Collection onSelect={setProduct} />
      <Impact />
      <section className="hospitality section-shell" id="hospitality"><div className="hospitality-heading"><p className="eyebrow">04 / THE ART OF WELCOMING</p><h2>For places<br />that stay <em>with you.</em></h2><span className="hospitality-mark" aria-hidden="true">水</span></div><div className="hospitality-body"><p>A private villa. A remarkable lobby. A resort beyond the ordinary. Make the everyday act of offering water a reflection of the place itself.</p><div className="hospitality-services"><span>PRIVATE RESIDENCES</span><span>BOUTIQUE HOSPITALITY</span><span>RESORTS & ESTATES</span><span>PUBLIC SPACES</span></div><button className="button button-light" onClick={() => setQuoteOpen(true)}>BEGIN A BESPOKE CONVERSATION <Arrow diagonal /></button></div></section>
      <section className="heritage section-shell" id="heritage"><div className="section-heading"><div><p className="eyebrow">05 / PURPOSE, WITH PROVENANCE</p><h2>Born in Tokyo.<br /><em>Built for a changing world.</em></h2></div><p>Established in 2019, AQUAM, Inc. brings Japanese engineering to one of our most essential relationships: the one we have with water.</p></div><div className="credential-grid"><article><span className="technical">01 / RECOGNITION</span><h3>A resilient<br />way forward.</h3><p>Grand Prize at the 6th Japan Resilience Award. Technology with a purpose beyond the everyday.</p></article><article><span className="technical">02 / ON THE WORLD STAGE</span><h3>Tokyo 2025.<br />Water in motion.</h3><p>Twelve AQ-60V units deployed at the Tokyo 2025 World Athletics, bringing atmospheric water into public life.</p></article><article><span className="technical">03 / A SHARED FUTURE</span><h3>From Japan<br />to the Emirates.</h3><p>Showcased at SusHi Tech Global Abu Dhabi in November 2025. Proven purpose in Noto Peninsula earthquake relief.</p></article></div><div className="quality-strip"><span>51 JAPANESE WATER QUALITY STANDARDS</span><span>JAPAN PATENT NO. 7525218</span><span>ENGINEERED IN TOKYO</span></div><div className="institutional"><span className="technical">IN THE COMPANY OF</span><span>MORI BUILDING</span><span>NOMURA REAL ESTATE</span><span>TOKYO METROPOLITAN GOVERNMENT</span></div></section>
      <section className="closing-note"><span className="eyebrow">THE ESSENTIAL, REIMAGINED.</span><p>A new relationship<br />with <em>water.</em></p><button className="text-link" onClick={() => setProduct(products[0])}>FIND YOUR AQUAM <Arrow diagonal /></button></section>
    </main>
    <footer className="site-footer"><div className="footer-top"><a className="wordmark" href="#">AQUAM<span>AIR DRIP WATER</span></a><p>Engineered in Tokyo.<br />Considered for the Emirates.</p><a className="text-link" href="#collection">THE COLLECTION <Arrow diagonal /></a></div><div className="footer-bottom technical"><span>© {new Date().getFullYear()} AQUAM / UNITED ARAB EMIRATES</span><span>UAE · AED</span><a href="#">BACK TO THE BEGINNING ↑</a></div></footer>
    <span className="sr-only" role="status">{announcement}</span>
    {product && <SpecificationModal key={product.id} product={product} onClose={() => setProduct(null)} onAdd={add} onQuote={() => { setProduct(null); setQuoteOpen(true); }} />}
    {bagOpen && <ReservationBag items={items} onClose={() => setBagOpen(false)} onQuantity={(key, quantity) => setItems(previous => previous.map(item => item.key === key ? { ...item, quantity: Math.max(1, Math.min(99, quantity)) } : item))} onRemove={key => setItems(previous => previous.filter(item => item.key !== key))} onInvoice={reservation => { setBagOpen(false); setInvoice(reservation); }} />}
    {invoice && <Invoice reservation={invoice} onClose={() => setInvoice(null)} />}
    {quoteOpen && <QuoteRequest onClose={() => setQuoteOpen(false)} />}
  </>;
}
