import { useState } from 'react';
import { addons, formatAED, type AddonId, type Product } from '../data/products';
import { Dialog } from './Dialog';
import { ProductVisual } from './ProductVisual';
import { Arrow } from './Icons';
export function SpecificationModal({ product, onClose, onAdd, onQuote }: { product: Product; onClose: () => void; onAdd: (product: Product, selected: AddonId[]) => void; onQuote: () => void }) {
  const [selected, setSelected] = useState<AddonId[]>([]);
  const total = (product.price ?? 0) + addons.reduce((sum, item) => sum + (selected.includes(item.id) ? item.price : 0), 0);
  return <Dialog titleId="spec-title" onClose={onClose} className="spec-dialog">
    <div className="spec-art"><span className="technical">AQUAM / COLLECTION SPECIFICATION</span><ProductVisual product={product} /><span className="technical">ENGINEERED IN TOKYO, JAPAN</span></div>
    <div className="spec-content"><p className="eyebrow">{product.use}</p><h2 id="spec-title">{product.name}</h2><p className="spec-finish">{product.finish}</p><p>{product.description}</p>
      <dl className="spec-sheet">{product.specs.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}<div><dt>UAE lead time</dt><dd>Approximately 3 months</dd></div></dl>
      <p className="technical spec-note">¹ Production depends on local conditions. Final dimensions, electrical requirements and site suitability are confirmed before fulfilment.</p>
      {product.price !== null && <fieldset className="addon-options"><legend>COMPLETE YOUR PIECE</legend>{addons.map(addon => <label key={addon.id}><input type="checkbox" checked={selected.includes(addon.id)} onChange={event => setSelected(previous => event.target.checked ? [...previous, addon.id] : previous.filter(id => id !== addon.id))} /><span>{addon.name}<small>{addon.detail}</small></span><strong>{formatAED(addon.price)}</strong></label>)}</fieldset>}
      <div className="spec-total"><span>{product.price === null ? 'Bespoke specification' : 'UAE landed total'}<strong>{product.price === null ? 'Custom quote' : formatAED(total)}</strong></span>{product.price !== null && <span>25% reservation deposit<strong>{formatAED(total * 0.25)}</strong></span>}</div>
      <button className="button button-dark full-width" onClick={() => product.price === null ? onQuote() : onAdd(product, selected)}>{product.price === null ? 'REQUEST BESPOKE QUOTE' : 'ADD TO RESERVATION BAG'}<Arrow /></button>
      <p className="small-note">{product.price === null ? 'Prepare an enquiry tailored to your location and project.' : 'Tokyo to the Emirates. 25% to reserve, 75% on delivery.'}</p>
    </div>
  </Dialog>;
}
