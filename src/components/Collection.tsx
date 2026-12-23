import { useState } from 'react';
import { products, formatAED, type Product } from '../data/products';
import { ProductVisual } from './ProductVisual';
import { Arrow } from './Icons';
const filters = ['All pieces', 'For the home', 'Hospitality & beyond'] as const;
export function Collection({ onSelect }: { onSelect: (product: Product) => void }) {
  const [filter, setFilter] = useState<typeof filters[number]>('All pieces');
  const visible = products.filter(product => filter === 'All pieces' || (filter === 'For the home' ? product.output <= 20 : product.output > 20));
  return <section className="collection section-shell" id="collection">
    <div className="section-heading"><div><p className="eyebrow">02 / THE COLLECTION</p><h2>A source for<br /><em>every setting.</em></h2></div><p>From the private residence to the remarkable resort. One philosophy, expressed in six considered forms.</p></div>
    <div className="collection-toolbar"><div role="group" aria-label="Filter collection">{filters.map(item => <button key={item} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}</div><span className="technical">UAE LANDED PRICING / AED</span></div>
    <div className="product-grid">{visible.map((product, index) => <article className={`product-card product-${product.id}`} key={product.id}>
      <button className="product-open" onClick={() => onSelect(product)} aria-label={`Discover ${product.name}`}>
        <div className="product-image-wrap"><span className="product-index technical">N° {String(products.indexOf(product) + 1).padStart(2, '0')}</span>{product.id === 'aq-20x' && <span className="product-edition technical">SIGNATURE PIECE</span>}<ProductVisual product={product} /><span className="product-view">VIEW SPECIFICATION <Arrow diagonal /></span></div>
        <div className="product-meta"><span className="technical">{product.use}</span><span className="technical">{product.output.toLocaleString()} L / DAY¹</span></div>
        <div className="product-title"><h3>{product.name}</h3><Arrow diagonal /></div><p className="product-finish">{product.finish}</p>
        <div className="product-price"><span>{product.price === null ? 'Custom quote' : formatAED(product.price)}</span><span>{product.price === null ? 'SPECIFIED FOR YOUR SITE' : `RESERVE ${formatAED(product.price * 0.25)}`}</span></div>
      </button><span className="sr-only">Collection item {index + 1} of {visible.length}</span>
    </article>)}</div>
    <p className="collection-footnote technical">¹ Output varies with temperature and humidity. Reference conditions: approximately 27°C / 60% RH. Reserve with a 25% deposit; balance on delivery.</p>
  </section>;
}
