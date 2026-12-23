import { products, formatAED, depositFor, type Product } from '../data/products';
export function Collection({ onSelect, onReserve, onQuote }: { onSelect: (product: Product) => void; onReserve: (product: Product) => void; onQuote: () => void }) {
  return <section className="collection section-shell" id="collection">
    <div className="section-heading"><div><p className="eyebrow">03 / THE COLLECTION</p><h2>One essential idea.<br /><span className="muted">Six expressions.</span></h2></div><div className="heading-aside"><p>For private homes, workplaces and resorts.</p><span className="technical">TOKYO BUILT · UAE CONFIGURED</span></div></div>
    <div className="product-grid">{products.map((product, index) => <article className="product-card" key={product.id}>
      <button className="product-image" onClick={() => onSelect(product)} aria-label={`Explore ${product.name} specifications`}><img src={product.image} alt={`${product.name}, ${product.finish}, standing directly on warm travertine`} width={864} height={1152} loading="lazy" decoding="async" /><span className="product-badge technical">{product.name}</span><span className="image-index technical">0{index + 1} / 06</span></button>
      <div className="product-heading"><h3>{product.name}</h3><span className="technical">{product.output.toLocaleString('en')} L/day</span></div><p className="product-finish">{product.finish}</p><p className="product-use">{product.use}</p>
      <p className="product-tech technical">{product.dimensions}<br />{product.id === 'aq-20x' ? '70 kg · ' : product.id === 'aq-20xr' ? '50 kg · ' : ''}{product.power}</p>
      <div className="product-price"><strong className="technical">{product.price === null ? 'Custom Quote' : formatAED(product.price)}</strong><span className="technical">{product.price === null ? 'SPECIFIED AROUND YOUR SITE' : `25% deposit ${formatAED(depositFor(product.price))}`}</span></div>
      <div className="product-actions"><button className="text-link specs-button" onClick={() => onSelect(product)} aria-label={`Specs for ${product.name}`}>Specs</button><button className="button button-dark product-reserve" onClick={() => product.price === null ? onQuote() : onReserve(product)} aria-label={product.price === null ? 'Request Custom Quote for AQ-1000' : `Reserve ${product.name} · 25% Deposit`}>{product.price === null ? 'Request Quote' : 'Reserve'}</button></div>
    </article>)}</div>
    <div className="collection-note"><span className="technical">CONSIDERED OWNERSHIP</span><p>25% refundable deposit · Tokyo-built · ~3 months<br />Maximum daily yields vary with temperature and humidity.</p></div>
  </section>;
}
