const care = [
  [
    "Filters",
    "Annual for AQ-20X / 20XR; every 6 months for AQ-60V / 80V. User-replaceable AF-1/2/3 set: ¥24,200 in Japan / AED 850 in the UAE. Industrial service is site-specific.",
  ],
  [
    "UAE launch bonus",
    "Complimentary First-Year Dubai Filter Pack with every residential / commercial unit, for dusty Gulf conditions.",
  ],
  [
    "Warranty & service life",
    "1-year standard warranty, extendable to 5 years total for AED 2,400. Published service-life guideline: 7 years.",
  ],
  [
    "First installation",
    "Allow 48 hours for initial priming and chilling; discard the first litre. Leave 20 cm wall clearance. Check floor load and delivery access.",
  ],
  [
    "Daily care",
    "Keep power on for circulation. After one hour without dispensing, discard the first 100 mL. After 10 days unused, drain and restart per the manual.",
  ],
  [
    "Placement & power",
    "AQ-20X / 20XR: indoors only; AQ-80V supports outdoor use. Residential units have no hot water or drip tray. JP electricity benchmark: ~¥1,095/month at 22 L/day; not a UAE forecast.",
  ],
];
export function OwnershipAndBcp() {
  return (
    <section
      id="ownership"
      className="ownership section-shell"
      aria-labelledby="ownership-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">06 / OWNERSHIP & UAE READINESS</p>
          <h2 id="ownership-title">Built into your routine.</h2>
        </div>
        <p className="heading-aside">
          Confirm the site, electrical supply
          <br />
          and maintenance plan before ordering.
        </p>
      </div>
      <div className="care-grid">
        {care.map(([title, copy]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
      <div className="bcp-block">
        <p className="eyebrow">CORPORATE BCP / EMERGENCY RESILIENCE</p>
        <h3>
          An extra water source.
          <br />
          Alongside stored reserves.
        </h3>
        <div className="bcp-columns">
          <p>
            Plan around Tokyo’s business guideline: 3 days × 3 L/person/day in
            stored water. Generation requires electricity; size backup power or
            a generator and retain emergency reserves.
          </p>
          <p>
            <strong>RO-2500 · separate emergency system.</strong> A 10.5 kg
            portable purifier providing up to 2,500 L/day from pools, rivers or
            tanks for handwashing and sanitation. Non-potable: not for drinking
            or seawater.
          </p>
        </div>
      </div>
      <p className="small-note">
        UAE 230V/50Hz Type G and industrial 400V builds require model-specific
        factory confirmation. Export conformity, delivery and installation are
        defined in the final quotation.
      </p>
      <a
        className="text-link"
        href="https://aquam.jp/faq/"
        target="_blank"
        rel="noreferrer"
      >
        Official ownership guidance ↗
      </a>
    </section>
  );
}
