import { useState, type FormEvent } from 'react';
import { addons, bagTotal, depositFor, emirates, formatAED, productById, unitTotal, type BagItem } from '../data/products';
import { Dialog } from './Dialog';
import { Arrow } from './Icons';
export interface ClientDetails { name: string; company: string; email: string; mobile: string; emirate: string; address: string; notes: string }
export interface Reservation { reference: string; date: string; items: BagItem[]; client: ClientDetails; total: number }
export function newReference() {
  const bytes = new Uint8Array(4); crypto.getRandomValues(bytes);
  return `AQM-UAE-${new Date().getFullYear()}-${Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}
export function readClient(form: HTMLFormElement): ClientDetails {
  const data = new FormData(form);
  const field = (name: string) => String(data.get(name) ?? '').trim();
  return { name: field('name'), company: field('company'), email: field('email'), mobile: field('mobile'), emirate: field('emirate'), address: field('address'), notes: field('notes') };
}
export function ClientFields({ quote = false }: { quote?: boolean }) {
  return <div className="client-fields">
    <label>Client name <span>*</span><input name="name" required autoComplete="name" maxLength={120} /></label>
    <label>Company / residence<input name="company" autoComplete="organization" maxLength={160} /></label>
    <label>Email <span>*</span><input name="email" type="email" required autoComplete="email" maxLength={180} /></label>
    <label>UAE mobile <span>*</span><input name="mobile" type="tel" required autoComplete="tel" placeholder="+971" pattern={'\\+?[0-9][0-9\\s\\-\\(\\)]{6,20}'} title="Enter a phone number with 7–22 characters, including country code." /></label>
    <label className="field-wide">Emirate <span>*</span><select name="emirate" required defaultValue=""><option value="" disabled>Select emirate</option>{emirates.map(emirate => <option key={emirate}>{emirate}</option>)}</select></label>
    <label className="field-wide">{quote ? 'Project location' : 'Delivery address'} <span>*</span><textarea name="address" required autoComplete="street-address" rows={2} maxLength={600} /></label>
    <label className="field-wide">{quote ? 'Project requirements / expected daily demand' : 'Notes / installation requirements'}<textarea name="notes" rows={3} maxLength={1500} /></label>
  </div>;
}
export function ReservationBag({ items, onClose, onQuantity, onRemove, onInvoice }: { items: BagItem[]; onClose: () => void; onQuantity: (key: string, quantity: number) => void; onRemove: (key: string) => void; onInvoice: (reservation: Reservation) => void }) {
  const [checkout, setCheckout] = useState(false);
  const total = bagTotal(items), deposit = depositFor(total);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!items.length) return;
    onInvoice({ reference: newReference(), date: new Date().toISOString(), items: items.map(item => ({ ...item, addons: [...item.addons] })), client: readClient(event.currentTarget), total });
  };
  return <Dialog titleId="bag-title" onClose={onClose} className="bag-dialog">
    <div className="bag-header"><p className="eyebrow">A CONSIDERED BEGINNING</p><h2 id="bag-title">Your reservation<span>({items.reduce((count, item) => count + item.quantity, 0)})</span></h2></div>
    {!items.length ? <div className="empty-bag"><span className="empty-symbol">水</span><h3>A little space for<br /><em>the extraordinary.</em></h3><p>Your reservation bag is waiting for its first piece.</p><button className="button button-dark" onClick={() => { onClose(); document.getElementById('collection')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }}>EXPLORE THE COLLECTION <Arrow /></button></div> : <>
      <div className="bag-items">{items.map(item => {
        const product = productById(item.productId)!;
        return <article key={item.key} className="bag-item"><div className="bag-item-art">{product.image && <img src={product.image} alt={product.name} />}</div><div className="bag-item-content"><div className="bag-item-heading"><h3>{product.name}</h3><button className="remove-button" onClick={() => onRemove(item.key)} aria-label={`Remove ${product.name}`}>REMOVE</button></div><p>{product.finish}</p><span className="bag-item-base">{formatAED(product.price!)}</span>{item.addons.map(id => { const addon = addons.find(option => option.id === id)!; return <div className="bag-addon" key={id}><span>+ {addon.name}</span><span>{formatAED(addon.price)}</span></div>; })}<div className="bag-item-bottom"><div className="quantity"><button aria-label={`Decrease ${product.name} quantity`} disabled={item.quantity <= 1} onClick={() => onQuantity(item.key, item.quantity - 1)}>−</button><output aria-label={`${product.name} quantity`}>{item.quantity}</output><button aria-label={`Increase ${product.name} quantity`} disabled={item.quantity >= 99} onClick={() => onQuantity(item.key, item.quantity + 1)}>+</button></div><strong>{formatAED(unitTotal(item) * item.quantity)}</strong></div></div></article>;
      })}</div>
      <div className="bag-totals"><div><span>UAE landed total</span><strong>{formatAED(total)}</strong></div><div className="deposit-total"><span>25% reservation deposit<small>DUE TODAY</small></span><strong>{formatAED(deposit)}</strong></div><div><span>75% balance on delivery</span><strong>{formatAED(total - deposit)}</strong></div></div>
      <p className="fulfilment-note"><span className="red-dash" />From Tokyo to your door. Approximately 3 months.</p>
      {!checkout ? <><button className="button button-dark full-width" onClick={() => setCheckout(true)}>PREPARE YOUR RESERVATION <Arrow /></button><p className="small-note">Create your printable pro-forma. No payment collected online.</p></> : <form onSubmit={submit} className="checkout-form"><div className="form-heading"><h3>The details.</h3><span className="technical">* REQUIRED</span></div><ClientFields /><p className="small-note form-privacy">Your details stay in this browser session and appear on your pro-forma. Nothing is submitted or charged online.</p><button className="button button-dark full-width" type="submit">GENERATE PRO-FORMA INVOICE <Arrow /></button></form>}
    </>}
  </Dialog>;
}
