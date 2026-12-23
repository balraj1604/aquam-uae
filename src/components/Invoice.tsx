import { addons, depositFor, formatAED, productById } from '../data/products';
import type { Reservation } from './ReservationBag';
import { Dialog } from './Dialog';
import { Arrow } from './Icons';
export function Invoice({ reservation, onClose }: { reservation: Reservation; onClose: () => void }) {
  const deposit = depositFor(reservation.total);
  const date = new Date(reservation.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
  return <Dialog className="invoice-dialog" titleId="invoice-title" onClose={onClose}>
    <div className="invoice-paper">
      <div className="invoice-brand"><div className="wordmark">AQUAM<span>AIR DRIP WATER / UNITED ARAB EMIRATES</span></div><span className="technical">PRIVATE RESERVATION<br />TOKYO → UAE</span></div>
      <div className="invoice-heading"><div><p className="eyebrow">A CONSIDERED BEGINNING</p><h2 id="invoice-title">Pro-forma invoice.</h2></div><div className="technical">{reservation.reference}<br />{date}</div></div>
      <div className="invoice-client"><div><span className="technical">PREPARED FOR</span><strong>{reservation.client.name}</strong>{reservation.client.company && <span>{reservation.client.company}</span>}<span>{reservation.client.email}</span><span>{reservation.client.mobile}</span></div><div><span className="technical">DELIVER TO</span><p>{reservation.client.address}</p><span>{reservation.client.emirate}, United Arab Emirates</span></div></div>
      <div className="invoice-table-wrap"><table className="invoice-table"><thead><tr><th>DESCRIPTION</th><th>QTY</th><th>UNIT / AED</th><th>TOTAL / AED</th></tr></thead><tbody>{reservation.items.flatMap(item => {
        const product = productById(item.productId)!;
        return [<tr key={item.key}><td><strong>{product.name}</strong><span>{product.finish}</span></td><td>{item.quantity}</td><td>{formatAED(product.price!).replace('AED ', '')}</td><td>{formatAED(product.price! * item.quantity).replace('AED ', '')}</td></tr>, ...item.addons.map(id => { const addon = addons.find(option => option.id === id)!; return <tr key={`${item.key}-${id}`} className="invoice-addon"><td>{addon.name}<span>For {product.name}</span></td><td>{item.quantity}</td><td>{formatAED(addon.price).replace('AED ', '')}</td><td>{formatAED(addon.price * item.quantity).replace('AED ', '')}</td></tr>; })];
      })}</tbody></table></div>
      <div className="invoice-summary"><div><span>UAE landed total</span><strong>{formatAED(reservation.total)}</strong></div><div className="invoice-deposit"><span>25% reservation deposit due today</span><strong>{formatAED(deposit)}</strong></div><div><span>75% balance on delivery</span><strong>{formatAED(reservation.total - deposit)}</strong></div></div>
      {reservation.client.notes && <div className="invoice-notes"><span className="technical">CLIENT NOTES</span><p>{reservation.client.notes}</p></div>}
      <div className="invoice-terms"><span className="technical">TOKYO-TO-UAE FULFILMENT</span><p>25% reservation deposit, with the remaining 75% payable on delivery. Estimated lead time: approximately three months from confirmed reservation, subject to availability and final specification. Site suitability, electrical requirements and any site-specific works must be agreed before fulfilment. Tax treatment is confirmed on the final commercial invoice.</p><p>This locally prepared pro-forma is for review. It is not a tax invoice, payment receipt or confirmed order. Share it with your AQUAM representative to confirm availability, payment instructions and delivery.</p></div>
      <div className="invoice-footer technical"><span>ENGINEERED IN TOKYO. CONSIDERED FOR THE EMIRATES.</span><span>AQUAM / UAE</span></div>
    </div>
    <div className="invoice-actions no-print"><button className="button button-dark" onClick={() => window.print()}>PRINT / SAVE PDF <Arrow /></button><button className="text-link" onClick={onClose}>CONTINUE EXPLORING</button></div>
  </Dialog>;
}
