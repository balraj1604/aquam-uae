import { useState } from 'react';
export function Header({ count, onBag }: { count: number; onBag: () => void }) {
  const [menu, setMenu] = useState(false);
  return <header className="site-header">
    <a className="wordmark" href="#" aria-label="AQUAM home" onClick={() => setMenu(false)}>AQUAM<span>AIR DRIP WATER</span></a>
    <button className="menu-toggle" aria-expanded={menu} aria-controls="main-navigation" onClick={() => setMenu(!menu)}>{menu ? 'CLOSE' : 'MENU'}</button>
    <nav id="main-navigation" className={menu ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation" onKeyDown={event => { if (event.key === 'Escape') setMenu(false); }}>
      {[['Collection', '#collection'], ['The water', '#water'], ['Hospitality', '#hospitality'], ['Our story', '#heritage']].map(([name, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{name}</a>)}
    </nav>
    <div className="header-right"><span className="region">UAE / AED</span><button className="bag-button" onClick={() => { setMenu(false); onBag(); }} aria-label={`Open reservation bag, ${count} ${count === 1 ? 'unit' : 'units'}`}>BAG <span>({count})</span></button></div>
  </header>;
}
