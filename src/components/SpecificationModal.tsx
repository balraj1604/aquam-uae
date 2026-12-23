import { useRef, useState, type KeyboardEvent } from 'react';
import { type Product, type Spec, formatAED, depositFor, filtrationStages, patent, waterQuality, ENGINEERING_CONFIRMATION } from '../data/products';
import { Dialog } from './Dialog';

const tabs = ['Overview & Capacity', 'Technical Datasheet', 'Filtration & Maintenance', 'UAE Fulfillment & Pricing'];

function SpecTable({ rows }: { rows: Spec[] }) {
  return <dl className="spec-sheet">{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd className="technical">{value}</dd></div>)}</dl>;
}

export function SpecificationModal({ product, onClose, onAdd, onQuote }: { product: Product; onClose: () => void; onAdd: (product: Product) => void; onQuote: () => void }) {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const price = product.price === null ? 'Custom Quote' : formatAED(product.price);
  const deposit = product.price === null ? '25% of custom quote' : formatAED(depositFor(product.price));
  const activateTab = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault(); setActiveTab(next); tabRefs.current[next]?.focus();
  };
  return <Dialog titleId="spec-title" className="spec-dialog" onClose={onClose}>
    <header className="spec-header"><p className="eyebrow">TOKYO ENGINEERING / UAE COLLECTION</p><h2 id="spec-title">{product.name}</h2><p>{product.cardDetail}</p></header>
    <div className="spec-tabs" role="tablist" aria-label={`${product.name} datasheet sections`}>
      {tabs.map((label, index) => <button key={label} ref={element => { tabRefs.current[index] = element; }} id={`spec-tab-${index}`} role="tab" aria-selected={activeTab === index} aria-controls={`spec-panel-${index}`} tabIndex={activeTab === index ? 0 : -1} onClick={() => setActiveTab(index)} onKeyDown={event => activateTab(event, index)}><span className="technical">0{index + 1}</span>{label}</button>)}
    </div>
    <div className="spec-panel" id="spec-panel-0" role="tabpanel" aria-labelledby="spec-tab-0" hidden={activeTab !== 0} tabIndex={0}>
      <div className="spec-overview"><figure className="spec-overview-art"><img src={product.image} alt={product.name} width={864} height={1152} /><figcaption className="technical">{product.name} / UAE COLLECTION</figcaption></figure>
        <div className="spec-overview-copy"><p className="eyebrow">OVERVIEW & CAPACITY</p><h3>Water for your everyday.</h3><p>{product.description}</p><div className="spec-use"><span className="technical">IDEAL USE</span><p>{product.use}</p></div><p className="spec-capacity-note">~{(product.output * 2).toLocaleString('en')} × 500 ml bottles/day. People served is an approximate capacity guide; actual yield varies with ambient conditions.</p></div>
      </div>
      <dl className="spec-metrics"><div><dt>Daily Yield</dt><dd className="technical">Up to {product.output.toLocaleString('en')}<small>L/day</small></dd></div><div><dt>People Served</dt><dd className="technical">{product.people}<small>people/day</small></dd></div><div><dt>Internal Tank</dt><dd className="technical spec-metric-detail">{product.tank}</dd></div><div><dt>Price / 25% Deposit</dt><dd className="technical spec-metric-price">{price}<small>{deposit} deposit</small></dd></div></dl>
      <p className="spec-footnote">{product.dailyYield}. {product.autoPause !== ENGINEERING_CONFIRMATION ? `${product.autoPause}.` : 'Climate operating limits: ' + ENGINEERING_CONFIRMATION + '.'}</p>
    </div>
    <div className="spec-panel" id="spec-panel-1" role="tabpanel" aria-labelledby="spec-tab-1" hidden={activeTab !== 1} tabIndex={0}>
      <div className="spec-panel-heading"><p className="eyebrow">ENGINEERING / {product.name}</p><h3>Technical Datasheet</h3><p>Model-specific details, including test conditions and provisional values where applicable.</p></div>
      <SpecTable rows={product.specs} />
    </div>
    <div className="spec-panel" id="spec-panel-2" role="tabpanel" aria-labelledby="spec-tab-2" hidden={activeTab !== 2} tabIndex={0}>
      <div className="spec-panel-heading"><p className="eyebrow">AIR TO GLASS / FIVE STAGES</p><h3>Filtration & Maintenance</h3><p>{waterQuality}.</p></div>
      <ol className="filtration-stages">{filtrationStages.map((stage, index) => <li key={stage.title}><span className="technical">0{index + 1}</span><div><h4>{stage.title}</h4><p>{stage.detail}</p></div></li>)}</ol>
      <div className="spec-care-grid"><div className="operating-note"><h3>Climate-aware operation.</h3><p>{product.autoPause === ENGINEERING_CONFIRMATION ? `Climate auto-pause for ${product.name}: ${ENGINEERING_CONFIRMATION}. The below-10°C / 35% RH threshold is verified for AQ-20X and AQ-20XR.` : `${product.autoPause}. Rated yield is measured at 27°C / 70% RH.`}</p><p>Daily output varies with temperature and relative humidity.</p></div><div className="operating-note"><h3>Annual filter replacement.</h3><p>Annual Filter Kit · AED 850/yr per unit.</p><p>Continuous UV-C circulation · {patent}. 5-Year UAE Warranty available at AED 2,400 per unit.</p></div></div>
    </div>
    <div className="spec-panel" id="spec-panel-3" role="tabpanel" aria-labelledby="spec-tab-3" hidden={activeTab !== 3} tabIndex={0}>
      <div className="spec-panel-heading"><p className="eyebrow">TOKYO → THE EMIRATES</p><h3>UAE Fulfillment & Pricing</h3><p>A refundable reservation, followed by Tokyo build and export.</p></div>
      <SpecTable rows={[
        ['Model price', price], ['25% refundable reservation deposit', deposit],
        ['Balance prior to UAE delivery', product.price === null ? '75% of custom quote' : formatAED(product.price - depositFor(product.price))],
        ['Annual Filter Kit', 'AED 850/yr per unit'], ['5-Year UAE Warranty', 'AED 2,400 per unit'],
        ['Tokyo build & export lead time', '~3 months'], ['UAE electrical configuration', product.supply],
      ]} />
      <p className="spec-footnote">Model price, deposit and balance shown above exclude optional filter and warranty additions. AQ-1000 pricing is established by custom quote.</p>
    </div>
    <footer className="spec-purchase"><div><strong className="technical">{price}</strong><span className="technical">25% refundable reservation · {deposit}</span></div><button className="button button-dark" onClick={() => product.price === null ? onQuote() : onAdd(product)}>{product.price === null ? 'Request Custom Quote' : 'Reserve · 25% Deposit'}</button></footer>
  </Dialog>;
}
