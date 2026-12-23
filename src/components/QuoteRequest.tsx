import { useState, type FormEvent } from 'react';
import { Dialog } from './Dialog';
import { ClientFields, newReference, readClient, type ClientDetails } from './ReservationBag';
import { Arrow } from './Icons';
export function QuoteRequest({ onClose }: { onClose: () => void }) {
  const [request, setRequest] = useState<{ reference: string; client: ClientDetails } | null>(null);
  const prepare = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setRequest({ reference: newReference(), client: readClient(event.currentTarget) }); };
  const download = () => {
    if (!request) return;
    const { client, reference } = request;
    const text = `AQUAM UAE — AQ-1000 BESPOKE ENQUIRY\n${reference}\n\nClient: ${client.name}\nCompany / residence: ${client.company}\nEmail: ${client.email}\nMobile: ${client.mobile}\nEmirate: ${client.emirate}\nProject location: ${client.address}\n\nRequirements:\n${client.notes || 'To be discussed.'}\n\nAQ-1000: up to 1,000 L/day, containerized system, approximately 3.5 tonnes. Output is condition dependent. Pricing and installation require a site-specific proposal.\n\nPrepared locally; not yet submitted to AQUAM.\n`;
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = `${reference}-bespoke-enquiry.txt`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <Dialog titleId="quote-title" className="quote-dialog" onClose={onClose}>
    <p className="eyebrow">AQ-1000 / BESPOKE INFRASTRUCTURE</p><h2 id="quote-title">{request ? 'A beginning, prepared.' : 'Think beyond the ordinary.'}</h2>
    {request ? <div className="quote-ready"><p>Your project brief is ready to share with your AQUAM representative. It has been prepared locally and has not been sent.</p><span className="technical">{request.reference}</span><dl className="spec-sheet"><div><dt>Client</dt><dd>{request.client.name}</dd></div><div><dt>Location</dt><dd>{request.client.emirate}</dd></div><div><dt>System</dt><dd>AQ-1000 / custom quotation</dd></div></dl><button className="button button-dark full-width" onClick={download}>DOWNLOAD ENQUIRY BRIEF <Arrow /></button></div> : <><p>Tell us about the place you have in mind. Prepare a bespoke enquiry for an atmospheric water system at infrastructure scale.</p><form onSubmit={prepare}><ClientFields quote /><p className="small-note form-privacy">Your details stay in this browser. Prepare and download the brief to share with your representative.</p><button className="button button-dark full-width" type="submit">PREPARE BESPOKE ENQUIRY <Arrow /></button></form></>}
  </Dialog>;
}
