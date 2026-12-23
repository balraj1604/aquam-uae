import { useState, type FormEvent } from 'react';
import { Dialog } from './Dialog';
import { ClientFields, newReference, readClient, type ClientDetails } from './ReservationBag';
import { Arrow } from './Icons';
export function QuoteRequest({ onClose }: { onClose: () => void }) {
  const [request, setRequest] = useState<{ reference: string; client: ClientDetails } | null>(null);
  const prepare = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setRequest({ reference: newReference(), client: readClient(event.currentTarget) }); event.currentTarget.closest('dialog')?.scrollTo(0, 0); };
  const download = () => {
    if (!request) return;
    const { client, reference } = request;
    const text = `AQUAM UAE — AQ-1000 CUSTOM QUOTE BRIEF\n${reference}\n\nName: ${client.name}\nEmail: ${client.email}\nUAE Phone: ${client.mobile}\nEmirate: ${client.emirate}\n\nRequirements:\n${client.notes || 'To be discussed.'}\n\nAQ-1000: up to 1,000 L/day. Industrial & Resort Micro-Utility.\nOutput is condition-dependent. Pricing and installation require a site-specific proposal.\n\nPrepared locally; not yet submitted to AQUAM.\n`;
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = `${reference}-quote-brief.txt`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <Dialog titleId="quote-title" className="quote-dialog" onClose={onClose}><p className="eyebrow">AQ-1000 / BESPOKE ENGINEERING</p><h2 id="quote-title">{request ? 'A new possibility.' : 'Think at a different scale.'}</h2>{request ? <div className="quote-ready" role="status"><p>Your custom quote brief is ready to share with your AQUAM concierge. It has been prepared locally and has not been sent.</p><span className="technical">{request.reference}</span><dl className="spec-sheet"><div><dt>Prepared for</dt><dd>{request.client.name}</dd></div><div><dt>Location</dt><dd>{request.client.emirate}</dd></div><div><dt>System</dt><dd className="technical">AQ-1000 / custom quote</dd></div></dl><button className="button button-dark full-width" onClick={download}>Download quote brief <Arrow /></button></div> : <><p>From resort to micro-utility. Tell us about your project and prepare a brief for a bespoke atmospheric water system.</p><form onSubmit={prepare}><ClientFields quote /><p className="small-note form-privacy">Your details stay in this session. Download your brief to share with your concierge.</p><button className="button button-dark full-width" type="submit">Prepare custom quote request <Arrow /></button></form></>}</Dialog>;
}
