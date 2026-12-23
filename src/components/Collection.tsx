import { products, formatAED, depositFor, type Product } from '../data/products';

export function Collection({ onSelect, onReserve, onQuote }: { onSelect: (product: Product) => void; onReserve: (product: Product) => void; onQuote: () => void }) {
  return <section className="collection section-shell" id="collection">
    <div className="section-heading"><div><p className="eyebrow">03 / THE COLLECTION</p><h2>One essential idea.<br /><span className="muted">Six expressions.</span></h2></div><div className="heading-aside"><p>For private homes, workplaces and resorts.</p><span className="technical">TOKYO BUILT · UAE CONFIGURED</span></div></div>
    <div className="product-grid">{products.map((product, index) => <article className="product-card" key={product.id}>
      <button className="product-image" onClick={() => onSelect(product)} aria-label={`Explore ${product.name} specifications`}><img src={product.image} alt={product.name} width={864} height={1152} loading="lazy" decoding="async" /><span className="product-badge technical">{product.name}</span><span className="image-index technical">0{index + 1} / 06</span></button>
      <div className="product-heading"><h3>{product.name}</h3><span className="technical">Up to {product.output.toLocaleString('en')} L/day</span></div>
      <p className="product-finish">{product.cardDetail}</p><p className="product-use">{product.use}</p>
      <p className="product-capacity technical">{product.people} people/day · ~{(product.output * 2).toLocaleString('en')} × 500 ml bottles/day</p>
      <div className="product-price"><strong className="technical">{product.price === null ? 'Custom Quote' : formatAED(product.price)}</strong><span className="technical">{product.price === null ? 'SPECIFIED AROUND YOUR SITE' : `25% deposit ${formatAED(depositFor(product.price))}`}</span></div>
      <div className="product-actions"><button className="text-link specs-button" onClick={() => onSelect(product)} aria-label={`Full Datasheet for ${product.name}`}>Full Datasheet</button><button className="button button-dark product-reserve" onClick={() => product.price === null ? onQuote() : onReserve(product)} aria-label={product.price === null ? 'Reserve AQ-1000 · Request Custom Quote' : `Reserve ${product.name} · 25% Deposit`}>Reserve</button></div>
    </article>)}</div>

    <div className="model-comparison" aria-labelledby="compare-title">
      <div className="comparison-heading"><div><p className="eyebrow">THE COLLECTION / AT A GLANCE</p><h3 id="compare-title">Compare All 6 Models</h3></div><p id="compare-help">Select a model to open its full datasheet.<br /><span className="technical">SCROLL TO COMPARE →</span></p></div>
      <div className="comparison-scroll" role="region" aria-labelledby="compare-title" aria-describedby="compare-help" tabIndex={0}>
        <table className="comparison-table">
          <caption className="sr-only">AQUAM UAE model comparison. Maximum daily yield varies with temperature and humidity.</caption>
          <thead><tr>{['Model', 'Daily Yield', 'Chilled Temp', 'Dimensions', 'Weight', 'Tank', 'Power', 'Ideal Use', 'Price (AED)', '25% Deposit'].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>{products.map(product => <tr key={product.id} onClick={event => { event.currentTarget.querySelector('button')?.focus({ preventScroll: true }); onSelect(product); }}>
            <th scope="row"><button type="button" className="comparison-model" aria-haspopup="dialog" aria-label={`Open ${product.name} full datasheet`}>{product.name}<span aria-hidden="true">↗</span></button></th>
            <td>{product.dailyYield}</td><td>{product.chilled}</td><td>{product.dimensions}</td><td>{product.weight}</td><td>{product.tank}</td>
            <td><span>{product.supply}</span><span className="comparison-consumption">Consumption: {product.power}</span></td><td className="comparison-use">{product.use}<small className="technical">{product.people} people/day</small></td>
            <td className="comparison-price">{product.price === null ? 'Custom Quote' : formatAED(product.price)}</td><td className="comparison-price">{product.price === null ? '25% of custom quote' : formatAED(depositFor(product.price))}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <p className="comparison-note">Daily yields are maxima, with test conditions shown where supplied. Capacity figures are approximate. AQ-200 weight is provisional; unstated specifications remain subject to the engineering spec sheet.</p>
    </div>
    <div className="collection-note"><span className="technical">CONSIDERED OWNERSHIP</span><p>25% refundable deposit · Balance prior to UAE delivery<br />~3-month Tokyo build & export lead time · Annual Filter Kit AED 850/yr · 5-Year UAE Warranty AED 2,400</p></div>
  </section>;
}
