import { useState } from 'react';
import { formatAED } from '../data/products';
const links = [['Mechanism', '#mechanism'], ['Desert', '#desert'], ['Collection', '#collection'], ['Performance', '#performance'], ['Proof', '#proof']];
export function Header({ count, deposit, onBag }: { count: number; deposit: number; onBag: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header">
    <a className="wordmark" href="#arrival" aria-label="AQUAM UAE home">AQUAM<span className="country-tag technical">UAE</span></a>
    <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} id="main-navigation" aria-label="Main navigation">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
    <div className="nav-actions"><button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button><button className="reserve-pill" onClick={() => { setMenuOpen(false); onBag(); }}>Reserve <span className="technical">({count})</span>{count > 0 && <span className="nav-deposit technical">{formatAED(deposit)}</span>}<span aria-hidden="true">↗</span></button></div>
  </header>;
}
