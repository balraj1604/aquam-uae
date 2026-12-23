import { useState } from 'react';
import { Droplet } from './Icons';
const number = (value: number) => new Intl.NumberFormat('en-AE', { maximumFractionDigits: 1 }).format(value);
export function Impact() {
  const [litres, setLitres] = useState(20);
  const [units, setUnits] = useState(1);
  const factor = litres * units / 50;
  return <section id="water" className="impact section-shell">
    <div className="impact-intro"><p className="eyebrow">03 / A LIGHTER WAY TO LIVE</p><Droplet /><h2>One small ritual.<br /><em>A remarkable difference.</em></h2><p>The finest things leave a lasting impression.<br />Your water needn’t leave a lasting footprint.</p></div>
    <div className="impact-calculator"><div className="impact-controls"><div className="output-control"><label htmlFor="daily-output">DAILY OUTPUT <span>{litres} <small>L / DAY</small></span></label><input id="daily-output" type="range" min="10" max="200" step="10" value={litres} onChange={event => setLitres(Number(event.target.value))} style={{ '--range-progress': `${(litres - 10) / 190 * 100}%` } as React.CSSProperties} /><div className="range-labels technical"><span>10 L</span><span>200 L</span></div></div><div className="unit-control"><label htmlFor="unit-count">NUMBER OF UNITS</label><div className="quantity"><button onClick={() => setUnits(Math.max(1, units - 1))} disabled={units === 1} aria-label="Decrease impact units">−</button><input id="unit-count" type="number" min="1" max="100" value={units} onChange={event => setUnits(Math.min(100, Math.max(1, Number(event.target.value) || 1)))} /><button onClick={() => setUnits(Math.min(100, units + 1))} disabled={units === 100} aria-label="Increase impact units">+</button></div></div></div>
      <div className="impact-results" aria-live="polite"><div><span className="technical">01 / BOTTLES AVOIDED</span><strong>{number(36500 * factor)}</strong><span>half-litre bottles / year</span></div><div><span className="technical">02 / LESS PLASTIC</span><strong>{number(730 * factor)}<small> kg</small></strong><span>plastic avoided / year</span></div><div><span className="technical">03 / LIGHTER FOOTPRINT</span><strong>{number(7.3 * factor)}<small> t</small></strong><span>estimated CO₂ avoided / year</span></div></div>
      <p className="impact-disclaimer">Illustrative estimates, scaled from AQUAM’s benchmark: 50 L/day ≈ 36,500 half-litre bottles, 730 kg plastic and 7.3 t CO₂ per year. Assumes daily production replaces bottled water throughout the year. Actual output and net environmental impact depend on climate, usage and electricity supply.</p>
    </div>
  </section>;
}
