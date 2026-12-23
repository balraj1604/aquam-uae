import { useState } from 'react';
import { products } from '../data/products';
import { calculateImpact } from '../lib/impact';

const number = new Intl.NumberFormat('en-AE', { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat('en-AE', { maximumFractionDigits: 2 });
const proof = [
  ['2020', '6th Japan Resilience Award', 'Top Prize'],
  ['2024', 'Noto Peninsula emergency relief', 'Emergency water deployment'],
  ['2025', 'Tokyo World Athletics', '12 × AQ-60V units deployed'],
  ['NOV 2025', 'SusHi Tech Global · Abu Dhabi', 'UAE showcase'],
];
const readiness = [
  ['Coastal UAE Humidity Fit', 'Dubai, Abu Dhabi, Sharjah & RAK: coastal planning guidance of ~55–65% RH, with 70–85%+ during humid summer/evening spells. Produces above ~10–15°C and 35–40% RH; monthly and indoor conditions vary.'],
  ['Indoor AC & Placement Guidance', 'Runs in ventilated villas, offices, lobbies and shaded terraces. Sealed, heavily air-conditioned rooms below 40% RH reduce daily yield compared with rated maximums.'],
  ['Desert Dust Protection', 'Integrated HEPA + activated carbon air intake captures fine airborne dust and odors before condensation.'],
  ['Drinking Water Purity', 'Meets Japan’s 51 tap-water quality criteria with 3-stage filtration, natural-stone bio-mineralization, chilled 4–10°C output and patented UV-C circulation (Japan Patent No. 7525218).'],
  ['UAE Electrical Export Spec', 'Configured for UAE 220–240V / 50Hz Type G single-phase (AQ-20X/20XR/60V/80) and 400V 3-phase export builds (AQ-200/1000), upon order confirmation with Tokyo.'],
  ['UAE Regulatory & Fulfillment Pathway', 'Structured for MoIAT conformity (ECAS / G-Mark) under a UAE-licensed importer, with a ~3-month Tokyo build & export delivery pathway. Conformity and delivery confirmed for the order.'],
];

// NCM / FCSC UAE.Stat, Relative Humidity - Mean, 2024, airport stations.
// Do not replace observations with a summer-peaking RH marketing curve.
const climateSource = 'https://uaestat.fcsc.gov.ae/vis?df%5Bag%5D=FCSA&df%5Bds%5D=FCSC-RDS&df%5Bid%5D=DF_CLIMATE_HUMID&df%5Bvs%5D=3.7.0';
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dubaiRH = [56, 55, 57, 46, 45, 41, 50, 52, 53, 55, 59, 52];
const abuDhabiRH = [58, 62, 60, 52, 48, 44, 49, 53, 56, 54, 62, 57];
// A conceptual seasonal profile, NOT measured efficiency or a yield forecast.
// Kept separate from both the observed humidity series and the impact calculator.
const illustrativeYield = [48, 52, 60, 67, 76, 86, 94, 100, 93, 80, 65, 54];
const purification = [
  ['HEPA + Carbon', 'Intake', 'AIR FILTRATION'],
  ['Atmospheric', 'Condenser', 'CONDENSATION'],
  ['3-Stage Water', 'Filtration', 'SEDIMENT / UF / CARBON'],
  ['Natural-Stone', 'Bio-Mineral', 'MINERALIZATION'],
  ['Patented UV-C', 'Circulation', 'PATENT NO. 7525218'],
];

function ImpactScale({ plasticKg, co2Tonnes, units, years }: { plasticKg: number; co2Tonnes: number; units: number; years: number }) {
  // Both rows use the same 50 L/day benchmark, with separate physical units.
  // Keep the axis fixed between model selections; it scales only with units/years.
  const maxPlastic = 14600 * units * years;
  const maxCarbon = 146 * units * years;
  const treeYears = co2Tonnes * 1000 / 21;
  const rows = [
    { label: 'PLASTIC / KG', value: plasticKg, max: maxPlastic, benchmark: 730 * units * years, unit: 'kg' },
    { label: 'CO₂ / TONNES', value: co2Tonnes, max: maxCarbon, benchmark: 7.3 * units * years, unit: 't' },
  ];
  return <figure className="impact-scale" aria-labelledby="scale-title">
    <div className="visual-heading"><div><p className="eyebrow">01 / THE SCALE OF CHANGE</p><h3 id="scale-title">A lighter footprint.</h3></div><p>Selected capacity against the<br />50 L/day AQUAM benchmark.</p></div>
    <div className="diagram-scroll" role="region" aria-label="Plastic and carbon scale chart, scroll horizontally on small screens" tabIndex={0}>
      <svg className="scale-svg" viewBox="0 0 900 192" role="img" aria-labelledby="scale-svg-title scale-svg-desc">
        <title id="scale-svg-title">Plastic waste and carbon displacement at selected capacity</title>
        <desc id="scale-svg-desc">{decimal.format(plasticKg)} kilograms of plastic and {decimal.format(co2Tonnes)} tonnes of CO₂. Bronze bars show the selection; ivory markers show a 50-liter daily benchmark for the same unit count and time horizon.</desc>
        {rows.map((row, index) => {
          const y = 44 + index * 84;
          const width = row.value / row.max * 530;
          const benchmarkX = 190 + row.benchmark / row.max * 530;
          return <g key={row.label}>
            <text x="0" y={y + 6} className="svg-label">{row.label}</text>
            <path d={`M190 ${y} H720`} className="svg-rule" />
            <rect x="190" y={y - 6} width={width} height="12" className="svg-bronze-fill" />
            <path d={`M${benchmarkX} ${y - 15} V${y + 15}`} className="svg-ivory-line" />
            <text x="896" y={y + 6} textAnchor="end" className="svg-value">{decimal.format(row.value)} {row.unit}</text>
            <text x="190" y={y + 34} className="svg-small">0</text>
            <text x="720" y={y + 34} textAnchor="end" className="svg-small">{decimal.format(row.max)} {row.unit}</text>
          </g>;
        })}
      </svg>
    </div>
    <div className="chart-legend technical"><span><i className="legend-bronze" /> Selected configuration</span><span><i className="legend-ivory" /> 50 L/day × {units} {units === 1 ? 'unit' : 'units'} × {years} {years === 1 ? 'year' : 'years'}</span></div>
    <div className="equivalence-grid">
      <div><strong className="technical">{number.format(treeYears)}</strong><p>Mature tree-years of CO₂ absorption</p><small>21 kg CO₂ per tree per year</small></div>
      <div><strong className="technical">{decimal.format(co2Tonnes / 1.6)}</strong><p>Dubai–London return-flight equivalents</p><small>1.6 t CO₂ per round trip</small></div>
      <div><strong className="technical">0</strong><p>Water-delivery truck trips required</p><small>For the water generated on site</small></div>
    </div>
    <figcaption className="dark-note">Equivalences are illustrative. Tree-years express cumulative absorption over the selected horizon. On-site production needs no water delivery; service visits and backup water are excluded. Jug and bottle counts are alternative volume equivalents, not additive savings.</figcaption>
  </figure>;
}

function EnvironmentalCalculator() {
  const [productId, setProductId] = useState(products[0].id);
  const [units, setUnits] = useState(1);
  const [years, setYears] = useState(1);
  const product = products.find(item => item.id === productId)!;
  const { dailyLiters, bottles500ml, plasticKg, co2Tonnes, jugs5Gal } = calculateImpact(product.output, units, years);
  const metrics = [
    { label: '500 ml Bottles Eliminated', value: number.format(bottles500ml), unit: 'BOTTLES', key: 'bottles' },
    { label: 'Plastic Waste Avoided', value: number.format(plasticKg), unit: 'kg', key: 'plastic' },
    { label: 'CO₂ Emissions Prevented', value: decimal.format(co2Tonnes), unit: 't CO₂e', key: 'carbon' },
    { label: '18.9 L / 5-Gallon UAE Water Jugs Eliminated', value: number.format(jugs5Gal), unit: 'JUGS', key: 'jugs' },
  ];
  return <div className="environment section-shell" id="impact" aria-labelledby="impact-title">
    <div className="environment-intro"><p className="eyebrow">ENVIRONMENTAL IMPACT / YOUR CONFIGURATION</p><h2 id="impact-title">Less left behind.</h2><p className="technical">A SMALLER FOOTPRINT. EVERY DAY.</p></div>
    <p className="calculator-intro">Select your AQUAM, set the scale, see what changes.</p>
    <div className="impact-controls">
      <fieldset className="model-selector"><legend className="technical">01 / MODEL</legend><div className="impact-pills">{products.map(item => <button type="button" key={item.id} aria-pressed={productId === item.id} onClick={() => setProductId(item.id)}>{item.name}</button>)}</div></fieldset>
      <fieldset className="unit-selector"><legend className="technical">02 / UNITS</legend><div className="unit-stepper"><button type="button" aria-label="Decrease unit count" disabled={units === 1} onClick={() => setUnits(value => Math.max(1, value - 1))}>−</button><select aria-label="Unit count" value={units} onChange={event => setUnits(Number(event.target.value))}>{Array.from({ length: 20 }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1}</option>)}</select><button type="button" aria-label="Increase unit count" disabled={units === 20} onClick={() => setUnits(value => Math.min(20, value + 1))}>+</button></div></fieldset>
      <fieldset className="horizon-selector"><legend className="technical">03 / TIME HORIZON</legend><div className="impact-pills">{[1, 3, 5].map(year => <button type="button" key={year} aria-pressed={years === year} onClick={() => setYears(year)}>{year} {year === 1 ? 'Year' : 'Years'}</button>)}</div></fieldset>
    </div>
    <div className="calculation-summary technical"><span>{product.name} × {units} <span aria-hidden="true">/</span> {years} {years === 1 ? 'YEAR' : 'YEARS'}</span><span>UP TO {number.format(dailyLiters)} L / DAY · RATED-OUTPUT SCENARIO</span></div>
    <div className="impact-metrics" aria-live="polite" aria-atomic="true">{metrics.map((metric, index) => <article key={metric.key} data-metric={metric.key}><span className="metric-index technical">0{index + 1} / {metric.unit}</span><strong className="technical">{metric.value}</strong><h3>{metric.label}</h3></article>)}</div>
    <p className="dark-note impact-method">AQUAM benchmark: 200 g CO₂ lifecycle and 0.02 kg plastic per 500 ml bottle. At 50 L/day: 36,500 bottles / 730 kg plastic / 7.3 t CO₂ per year. Calculated as daily liters × 2 × 365 × years; jugs = daily liters × 365 × years ÷ 18.9, rounded to the nearest jug.</p>
    <p className="dark-note impact-disclaimer">Gross bottled-water displacement estimates at continuous rated output, not net lifecycle savings. Actual impact depends on local yield, utilization, electricity, filters and the water displaced. The bottle-based plastic factor is not applied to reusable jugs.</p>
    <ImpactScale plasticKg={plasticKg} co2Tonnes={co2Tonnes} units={units} years={years} />
  </div>;
}

function ClimateChart() {
  const x = (index: number) => 58 + index * 70;
  const y = (value: number) => 300 - value * 2.2;
  const line = (values: number[]) => values.map((value, index) => `${index === 0 ? 'M' : 'L'}${x(index)} ${y(value)}`).join(' ');
  return <figure className="climate-chart" aria-labelledby="climate-title">
    <div className="visual-heading"><div><p className="eyebrow">02 / UAE CLIMATE & HUMIDITY</p><h3 id="climate-title">The coast is a resource.</h3></div><p>Dubai & Abu Dhabi<br />Monthly humidity · Jan–Dec</p></div>
    <div className="chart-legend technical"><span><i className="legend-ivory" /> Dubai RH</span><span><i className="legend-dashed" /> Abu Dhabi RH</span><span><i className="legend-bronze" /> Illustrative yield index</span></div>
    <div className="diagram-scroll" role="region" aria-label="Monthly coastal humidity chart, scroll horizontally on small screens" tabIndex={0}>
      <svg className="climate-svg" viewBox="0 0 900 365" role="img" aria-labelledby="climate-svg-title climate-svg-desc">
        <title id="climate-svg-title">UAE coastal humidity and illustrative monthly yield potential</title>
        <desc id="climate-svg-desc">2024 monthly mean relative humidity at Dubai and Abu Dhabi airport stations. The bronze area is a conceptual seasonal yield index, not tested AQUAM efficiency. A dashed line marks the 35 percent relative humidity auto-pause threshold verified for AQ-20X and AQ-20XR. Summer peak potential is illustrative.</desc>
        <text x="58" y="24" className="svg-small">RELATIVE HUMIDITY / %</text><text x="828" y="24" textAnchor="end" className="svg-small">YIELD INDEX / ILLUSTRATIVE</text>
        <rect x={x(5) - 18} y="60" width="176" height="240" className="svg-summer" />
        {[0, 25, 50, 75, 100].map(tick => <g key={tick}><path d={`M58 ${y(tick)} H828`} className="svg-rule" /><text x="43" y={y(tick) + 4} textAnchor="end" className="svg-small">{tick}</text><text x="844" y={y(tick) + 4} className="svg-small">{tick}</text></g>)}
        <path d={`${line(illustrativeYield)} L828 300 L58 300 Z`} className="svg-yield-area" /><path d={line(illustrativeYield)} className="svg-bronze-line" />
        <path d={line(dubaiRH)} className="svg-ivory-line" /><path d={line(abuDhabiRH)} className="svg-ivory-line svg-dashed" />
        <path d={`M58 ${y(35)} H828`} className="svg-threshold" /><text x="65" y={y(35) + 17} className="svg-small">35% RH / AUTO-PAUSE¹</text>
        <path d={`M${x(7)} ${y(100) - 4} V47`} className="svg-bronze-line" /><text x={x(7)} y="40" textAnchor="middle" className="svg-small svg-bronze-text">PEAK SUMMER POTENTIAL²</text>
        {months.map((month, index) => <g key={month}><circle cx={x(index)} cy={y(dubaiRH[index])} r="3" className="svg-ivory-fill"><title>{`${month}: Dubai ${dubaiRH[index]}% RH; Abu Dhabi ${abuDhabiRH[index]}% RH`}</title></circle><text x={x(index)} y="329" textAnchor="middle" className="svg-small">{month}</text></g>)}
      </svg>
    </div>
    <figcaption className="climate-notes"><p>Humidity: <a href={climateSource} target="_blank" rel="noreferrer">NCM / UAE.Stat, 2024 airport monthly means ↗</a>. Airport observations differ from coastal evening peaks and indoor conditions.</p><p>¹ Below 10°C / 35% RH, AQ-20X and AQ-20XR auto-pause. Other models: operating limits confirmed on engineering spec sheet.</p><p>² The bronze curve is an illustrative seasonal yield-potential index, normalized to a summer peak of 100. It is not measured efficiency, a liters/day forecast or an input to the calculator. Temperature, airflow and humidity jointly affect actual output.</p></figcaption>
    <details className="climate-data"><summary className="technical">VIEW MONTHLY HUMIDITY DATA / 2024</summary><div className="diagram-scroll" tabIndex={0} role="region" aria-label="Monthly humidity data"><table><caption className="sr-only">Monthly mean relative humidity at NCM airport stations in 2024, percent</caption><thead><tr><th scope="col">Station / % RH</th>{months.map(month => <th scope="col" key={month}>{month}</th>)}</tr></thead><tbody>{[['Dubai', dubaiRH], ['Abu Dhabi', abuDhabiRH]].map(([city, values]) => <tr key={String(city)}><th scope="row">{String(city)}</th>{(values as number[]).map((value, index) => <td key={index}>{value}</td>)}</tr>)}</tbody></table></div></details>
  </figure>;
}

function PurificationSchematic() {
  return <figure className="purification section-shell" aria-labelledby="purification-title">
    <div className="visual-heading"><div><p className="eyebrow">03 / AIR TO GLASS</p><h3 id="purification-title">Five stages. One considered glass.</h3></div><p>Japan’s 51 tap-water quality criteria.<br />Continuous care, from intake to pour.</p></div>
    <div className="diagram-scroll" tabIndex={0} role="region" aria-label="Five-stage purification schematic, scroll horizontally to follow the flow">
      <svg className="purification-svg" viewBox="0 0 1200 252" role="img" aria-labelledby="purification-svg-title purification-svg-desc">
        <title id="purification-svg-title">Five-stage air-to-glass purification</title>
        <desc id="purification-svg-desc">Ambient air flows through HEPA and carbon intake, an atmospheric condenser, three-stage water filtration, natural-stone bio-mineralization and patented UV-C circulation, Japan Patent No. 7525218, to a 4–10°C chilled glass. Japan 51 standards. AQ-1000 chilled output is confirmed on its engineering spec sheet.</desc>
        <path d="M24 105 H1176" className="svg-rule" />
        <g className="svg-ivory-line"><path d="M25 88 H72 M15 105 H72 M25 122 H72 M64 98 L72 105 L64 112" /></g>
        <text x="45" y="170" textAnchor="middle" className="svg-label">Ambient</text><text x="45" y="190" textAnchor="middle" className="svg-label">Air</text>
        {purification.map(([first, second, detail], index) => <g key={first} transform={`translate(${116 + index * 188} 0)`}>
          <text x="76" y="31" textAnchor="middle" className="svg-small svg-bronze-text">0{index + 1}</text>
          <rect x="0" y="50" width="152" height="94" className="svg-stage" />
          <g className="svg-bronze-line" transform="translate(51 73)">
            {index === 0 ? <><rect x="0" y="0" width="50" height="48" />{[10, 20, 30, 40].map(offset => <path key={offset} d={`M${offset} 0 V48`} />)}<path d="M0 12 H50 M0 24 H50 M0 36 H50" /></> : null}
            {index === 1 ? <><path d="M0 4 H45 Q53 4 53 12 T45 20 H5 Q-3 20 -3 28 T5 36 H50 M10 0 V42 M25 0 V42 M40 0 V42" /><path d="M25 43 l-5 7 a5 5 0 0 0 10 0 Z" /></> : null}
            {index === 2 ? <>{[0, 19, 38].map(offset => <g key={offset}><rect x={offset} y="7" width="12" height="35" rx="2" /><path d={`M${offset + 2} 3 H${offset + 10} M${offset + 3} 15 H${offset + 9} M${offset + 3} 23 H${offset + 9} M${offset + 3} 31 H${offset + 9}`} /></g>)}</> : null}
            {index === 3 ? <><path d="M0 40 L8 28 L21 27 L28 40 Z M24 40 L34 23 L46 29 L51 40 Z M12 24 L17 10 L30 5 L39 19 L30 25 Z" /><path d="M5 47 H47" /></> : null}
            {index === 4 ? <><rect x="21" y="6" width="8" height="36" rx="4" /><path d="M11 8 A23 23 0 0 0 10 40 M0 35 L10 40 L13 30 M39 40 A23 23 0 0 0 40 8 M37 18 L40 8 L50 13 M9 24 H15 M35 24 H41" /></> : null}
          </g>
          <path d="M160 105 H180 M174 100 L180 105 L174 110" className="svg-ivory-line" />
          <text x="76" y="173" textAnchor="middle" className="svg-label">{first}</text><text x="76" y="194" textAnchor="middle" className="svg-label">{second}</text><text x="76" y="225" textAnchor="middle" className="svg-small">{detail}</text>
        </g>)}
        <g className="svg-ivory-line"><path d="M1104 77 H1154 L1147 133 H1111 Z M1108 102 H1150" /><path d="M1129 55 l-4 7 a4 4 0 0 0 8 0 Z" /></g>
        <text x="1129" y="173" textAnchor="middle" className="svg-label">4–10°C</text><text x="1129" y="194" textAnchor="middle" className="svg-label">Chilled Glass</text><text x="1129" y="225" textAnchor="middle" className="svg-small">JAPAN 51 STANDARDS</text>
      </svg>
    </div>
    <figcaption className="dark-note">Continuous UV-C circulation · Japan Patent No. 7525218. Chilled output is verified for AQ-20X, AQ-20XR, AQ-80, AQ-60V and AQ-200; AQ-1000 chilled output is confirmed on engineering spec sheet.</figcaption>
  </figure>;
}

export function Impact() {
  return <section className="impact-band">
    <div className="performance section-shell" id="performance"><div className="section-heading"><div><p className="eyebrow">04 / PERFORMANCE, WITH PURPOSE</p><h2>Made for the air.<br /><span>Considered for here.</span></h2></div><p className="heading-aside">Gulf humidity, reimagined as a resource.</p></div><div className="performance-grid"><article><span className="technical metric-number">4–10<span>°C</span></span><h3>Chilled. At the source.</h3><p>Mineralized water, chilled on demand. AQ-1000 temperature confirmed on engineering spec sheet.</p></article><article><span className="technical metric-number">51</span><h3>A Japanese standard of care.</h3><p>Water quality verified against Japan’s 51 tap-water standards.</p></article><article><span className="technical metric-number">35<span>% RH</span></span><h3>Intelligent by nature.</h3><p>AQ-20X / AQ-20XR auto-pause below 10°C or 35% RH. Other models: engineering confirmation.</p></article></div><p className="dark-note">Yield varies with temperature and humidity · Sheltered, ventilated installation.</p></div>
    <EnvironmentalCalculator />
    <div className="climate-readiness section-shell"><ClimateChart /><div className="readiness" aria-labelledby="readiness-title"><div className="readiness-heading"><p className="eyebrow">DESIGNED IN TOKYO / PLANNED FOR HERE</p><h3 id="readiness-title">UAE Readiness & Performance Checklist</h3></div><ol className="readiness-grid">{readiness.map(([title, copy], index) => <li key={title}><span className="readiness-number technical">0{index + 1}</span><div><h4>{title}</h4><p>{copy}</p></div><svg className="readiness-check" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10 L8 14 L16 5" /></svg></li>)}</ol><p className="dark-note">Coastal humidity ranges are planning guidance, not uniform year-round monthly averages. Verify the actual installation environment. AQ-1000 chilled-water specification and all export/conformity details are confirmed per order; the regulatory pathway does not imply certification already granted.</p></div></div>
    <PurificationSchematic />
    <div className="proof section-shell" id="proof"><div className="proof-intro"><p className="eyebrow">05 / PURPOSE, PROVEN</p><h2>Beyond<br />the everyday.</h2><p>From emergency relief to the world stage.</p><a className="text-link" href="#collection">Find your AQUAM</a></div><div className="proof-list">{proof.map(([date, title, detail]) => <article key={title}><span className="technical proof-date">{date}</span><div><h3>{title}</h3><p>{detail}</p></div></article>)}</div><div className="trusted-by"><span className="technical">TRUSTED BY</span><span>Mori Building</span><span>Nomura Real Estate</span><span>Tokyo Metropolitan Government</span></div></div>
    <div className="ownership section-shell"><div><p className="eyebrow">OWNERSHIP, CONSIDERED</p><h2>From Tokyo.<br />To your everyday.</h2></div><dl><div><dt>Built for you in Tokyo</dt><dd className="technical">~3 months</dd></div><div><dt>Refundable reservation deposit</dt><dd className="technical">25%</dd></div><div><dt>Annual Filter Kit · optional, per unit</dt><dd className="technical">AED 850</dd></div><div><dt>5-Year UAE Warranty · optional, per unit</dt><dd className="technical">AED 2,400</dd></div><div><dt>UAE export configuration · model dependent</dt><dd className="technical">230V / 50Hz or 400V 3-phase</dd></div></dl></div>
  </section>;
}
